// Motor de execução de Python partilhado: usado pelo Web Worker no navegador e
// pelos testes automáticos em Node. Recebe uma instância do Pyodide já carregada.

export interface ChartSpec {
  kind: "bar" | "line" | "table" | "html";
  title: string;
  unit?: string;
  data?: [string, number][];
  series?: Record<string, [string | number, number][]>;
  columns?: string[];
  rows?: string[][];
  truncated?: number;
  html?: string;
  pos?: number | null;
}

export interface RunResult {
  stdout: string;
  error: string | null;
  test: { passed: boolean; message?: string } | null;
  charts: ChartSpec[];
  durationMs: number;
}

export const HUMANCODE_MODULE = String.raw`
"""Módulo de visualização do HumanCode (gráficos e tabelas no navegador)."""
import sys

_historico = []

def _pos():
    try:
        return sys.stdout.tell()
    except Exception:
        return None

def _num(v):
    try:
        return float(v)
    except (TypeError, ValueError):
        raise TypeError(f"Os valores de um gráfico têm de ser números; recebi {v!r}.") from None

def _x(v):
    return v if isinstance(v, (int, float)) and not isinstance(v, bool) else str(v)

def grafico_barras(dados, titulo="", unidade="", ordenar=True):
    """Gráfico de barras. dados: {categoria: valor} ou lista de pares (categoria, valor)."""
    itens = list(dados.items()) if hasattr(dados, "items") else list(dados)
    pares = []
    for item in itens:
        try:
            k, v = item
        except (TypeError, ValueError):
            raise TypeError("grafico_barras espera um dicionário {categoria: valor} ou uma lista de pares (categoria, valor).") from None
        pares.append([str(k), _num(v)])
    if ordenar:
        pares.sort(key=lambda p: -p[1])
    _historico.append({"kind": "bar", "title": str(titulo), "unit": str(unidade), "data": pares[:60], "pos": _pos()})

def grafico_linhas(dados, titulo="", unidade=""):
    """Gráfico de linhas. dados: {x: y} ou {serie: {x: y}}."""
    if not hasattr(dados, "items"):
        raise TypeError("grafico_linhas espera um dicionário {x: y} ou {serie: {x: y}}.")
    if dados and all(hasattr(v, "items") for v in dados.values()):
        series = {str(s): sorted([[_x(x), _num(y)] for x, y in d.items()], key=lambda p: p[0]) for s, d in dados.items()}
    else:
        series = {"": sorted([[_x(x), _num(y)] for x, y in dados.items()], key=lambda p: p[0])}
    _historico.append({"kind": "line", "title": str(titulo), "unit": str(unidade), "series": series, "pos": _pos()})

def tabela(linhas, colunas=None, titulo=""):
    """Mostra uma tabela. linhas: lista de dicionários ou lista de listas."""
    linhas = list(linhas.items()) if hasattr(linhas, "items") else list(linhas)
    if linhas and hasattr(linhas[0], "keys"):
        colunas = list(colunas or linhas[0].keys())
        rows = [[str(l.get(c, "")) for c in colunas] for l in linhas]
    else:
        rows = [[str(x) for x in (l if isinstance(l, (list, tuple)) else [l])] for l in linhas]
        colunas = list(colunas or [f"col{i + 1}" for i in range(max((len(r) for r in rows), default=0))])
    _historico.append({"kind": "table", "title": str(titulo), "columns": [str(c) for c in colunas],
                       "rows": rows[:200], "truncated": max(0, len(rows) - 200), "pos": _pos()})
`;

const HARNESS = String.raw`
import sys, io, json, traceback, builtins

def _hc_input(*a, **k):
    raise RuntimeError("A função input() não está disponível neste ambiente. Define os valores diretamente no código.")
builtins.input = _hc_input

def _hc_format_error(e):
    if isinstance(e, SyntaxError):
        linhas = traceback.format_exception_only(type(e), e)
        return "".join(linhas)
    tb = traceback.extract_tb(e.__traceback__)
    frames = [f for f in tb if f.filename == "<exec>" and not f.name.startswith("_hc_")]
    out = ["Traceback (most recent call last):\n"]
    for f in frames:
        out.append(f'  File "<exec>", line {f.lineno}, in {f.name}\n')
        if f.line:
            out.append(f"    {f.line.strip()}\n")
    out.extend(traceback.format_exception_only(type(e), e))
    return "".join(out)

def _hc_run(code, tests):
    import humancode
    humancode._historico.clear()
    buf = io.StringIO()
    ns = {"__name__": "__main__"}
    old_out, old_err = sys.stdout, sys.stderr
    sys.stdout = sys.stderr = buf
    error = None
    try:
        exec(compile(code, "<exec>", "exec"), ns)
    except BaseException as e:
        error = _hc_format_error(e)
    finally:
        sys.stdout, sys.stderr = old_out, old_err
    out = buf.getvalue()
    if len(out) > 100000:
        out = out[:100000] + "\n… (saída truncada)"
    result = None
    if tests is not None and error is None:
        ns["__saida__"] = out
        ns["__codigo__"] = code
        sys.stdout = sys.stderr = io.StringIO()
        try:
            exec(compile(tests, "<tests>", "exec"), ns)
            result = {"passed": True}
        except AssertionError as e:
            result = {"passed": False, "message": str(e) or "O resultado ainda não corresponde ao pedido."}
        except NameError as e:
            nome = getattr(e, "name", None) or str(e)
            result = {"passed": False, "message": f"Falta definir '{nome}'. Confirma o nome da variável ou função pedida no enunciado."}
        except Exception as e:
            result = {"passed": False, "message": f"A verificação encontrou um erro ({type(e).__name__}: {e}). Confirma que o resultado tem o tipo pedido."}
        finally:
            sys.stdout, sys.stderr = old_out, old_err
    elif tests is not None:
        result = {"passed": False, "message": "O código tem um erro — corrige-o antes da verificação."}
    return json.dumps({"stdout": out, "error": error, "test": result, "charts": list(humancode._historico)})
`;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Pyodide = any;

export const HOME = "/home/pyodide";

export function setupPyodide(py: Pyodide) {
  py.FS.mkdirTree(`${HOME}/dados`);
  py.FS.writeFile(`${HOME}/humancode.py`, HUMANCODE_MODULE);
  py.runPython(`import os, sys\nos.chdir("${HOME}")\nif "${HOME}" not in sys.path: sys.path.insert(0, "${HOME}")`);
  py.runPython(HARNESS);
}

/** (Re)escreve os ficheiros de dados no sistema de ficheiros virtual. */
export function writeDataFiles(py: Pyodide, files: Record<string, string>) {
  for (const [name, content] of Object.entries(files)) {
    py.FS.writeFile(`${HOME}/dados/${name}`, content);
  }
}

export function runPython(py: Pyodide, code: string, tests: string | null = null): RunResult {
  const t0 = Date.now();
  const fn = py.globals.get("_hc_run");
  try {
    // null em JS torna-se jsnull no Python; undefined torna-se None.
    const json = fn(code, tests ?? undefined) as string;
    const parsed = JSON.parse(json);
    return { ...parsed, durationMs: Date.now() - t0 };
  } finally {
    fn.destroy?.();
  }
}
