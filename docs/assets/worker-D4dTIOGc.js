const e=String.raw`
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

def grafico_pontos(pontos, titulo="", eixo_x="", eixo_y="", mapa=False):
    """Gráfico de pontos. pontos: lista de (x, y), (x, y, rótulo) ou (x, y, rótulo, grupo),
    ou de dicionários com x, y, rotulo e grupo. Com mapa=True, x é a longitude e y a latitude."""
    out = []
    for p in list(pontos)[:2000]:
        if hasattr(p, "get"):
            x, y, r, g = p.get("x"), p.get("y"), p.get("rotulo", ""), p.get("grupo", "")
        else:
            p = list(p)
            if len(p) < 2:
                raise TypeError("Cada ponto precisa de pelo menos x e y.")
            x, y = p[0], p[1]
            r = p[2] if len(p) > 2 else ""
            g = p[3] if len(p) > 3 else ""
        out.append([_num(x), _num(y), str(r), str(g)])
    _historico.append({"kind": "scatter", "title": str(titulo), "points": out, "xLabel": str(eixo_x),
                       "yLabel": str(eixo_y), "map": bool(mapa), "pos": _pos()})

def grafico_mapa(lugares, titulo=""):
    """Mapa de pontos. lugares: lista de (longitude, latitude, nome[, grupo])."""
    grafico_pontos(lugares, titulo, "longitude", "latitude", mapa=True)

def grafico_rede(arestas, titulo="", dirigida=False, grupos=None):
    """Rede. arestas: lista de (origem, destino) ou (origem, destino, peso).
    grupos (opcional): {nó: grupo} para colorir os nós."""
    grau = {}
    lista = []
    for a in list(arestas)[:600]:
        a = list(a)
        if len(a) < 2:
            raise TypeError("Cada aresta precisa de origem e destino.")
        o, d = str(a[0]), str(a[1])
        w = _num(a[2]) if len(a) > 2 else 1.0
        lista.append([o, d, w])
        grau[o] = grau.get(o, 0) + w
        grau[d] = grau.get(d, 0) + w
    grupos = grupos or {}
    nos = [{"id": n, "size": g, "group": str(grupos.get(n, ""))} for n, g in grau.items()]
    _historico.append({"kind": "network", "title": str(titulo), "nodes": nos[:150], "edges": lista,
                       "directed": bool(dirigida), "pos": _pos()})

def mostrar_imagem(matriz, titulo=""):
    """Mostra uma imagem em tons de cinzento: lista de linhas com valores de 0 (preto) a 255 (branco)."""
    linhas = [[max(0, min(255, int(round(_num(v))))) for v in linha][:96] for linha in list(matriz)[:96]]
    _historico.append({"kind": "image", "title": str(titulo), "pixels": linhas, "pos": _pos()})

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
`,t=String.raw`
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
`,n=`/home/pyodide`;function r(e,t){for(let[r,i]of Object.entries(t))e.FS.writeFile(`${n}/dados/${r}`,i)}function i(e,t,n=null){let r=Date.now(),i=e.globals.get(`_hc_run`);try{let e=i(t,n??void 0);return{...JSON.parse(e),durationMs:Date.now()-r}}finally{i.destroy?.()}}let a=null,o={};const s=async function(){self.postMessage({type:`status`,text:`A carregar o Python…`});let r=`https://cdn.jsdelivr.net/pyodide/v314.0.8/full/`,i=new URL(`../dados/`,self.location.href).href;a=await(await import(
/* @vite-ignore */
`${r}pyodide.mjs`)).loadPyodide({indexURL:r}),function(r){r.FS.mkdirTree(`${n}/dados`),r.FS.writeFile(`${n}/humancode.py`,e),r.runPython(`import os, sys
os.chdir("${n}")
if "${n}" not in sys.path: sys.path.insert(0, "${n}")`),r.runPython(t)}(a),self.postMessage({type:`status`,text:`A preparar os dados…`});try{let e=await(await fetch(`${i}manifest.json`)).json(),t=await Promise.all(e.files.map(async e=>[e,await(await fetch(`${i}${e}`)).text()]));o=Object.fromEntries(t)}catch{o={}}self.postMessage({type:`ready`})}().catch(e=>{throw self.postMessage({type:`fatal`,error:String(e)}),e});self.onmessage=async e=>{let t=e.data;if(t.type===`run`){await s;try{r(a,o);let e=i(a,t.code,t.tests??null);self.postMessage({type:`result`,id:t.id,result:e})}catch(e){self.postMessage({type:`result`,id:t.id,result:{stdout:``,error:String(e),test:null,charts:[],durationMs:0}})}}};