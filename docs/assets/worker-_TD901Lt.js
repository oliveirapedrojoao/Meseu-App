var e={numpy:[`numpy`],pandas:[`numpy`,`python-dateutil`,`pytz`,`six`,`pandas`],networkx:[`networkx`],bs4:[`soupsieve`,`typing-extensions`,`beautifulsoup4`]};const t=String.raw`
"""requests (versão da HumanCode): a mesma forma de usar, sobre uma web simulada sem rede."""
import csv as _csv
import json as _json
import time as _time
from urllib.parse import parse_qs as _parse_qs, urlencode as _urlencode, urljoin as _urljoin, urlsplit as _urlsplit, urlunsplit as _urlunsplit

__version__ = "simulada"
_CHAVE = "chave-de-aula"
_LIMITE = 10        # pedidos à API da Praça…
_JANELA = 60        # …por cada 60 segundos
_registo = []       # (instante, url, estado) de cada pedido desta execução
_dados = {}


class RequestException(IOError):
    pass

class HTTPError(RequestException):
    def __init__(self, mensagem="", response=None):
        super().__init__(mensagem)
        self.response = response

class ConnectionError(RequestException):
    pass

class Timeout(RequestException):
    pass

class JSONDecodeError(RequestException, ValueError):
    pass


class _Exceptions:
    RequestException, HTTPError, ConnectionError, Timeout, JSONDecodeError = RequestException, HTTPError, ConnectionError, Timeout, JSONDecodeError

exceptions = _Exceptions()
_RAZOES = {200: "OK", 400: "Bad Request", 401: "Unauthorized", 403: "Forbidden", 404: "Not Found", 429: "Too Many Requests"}


class _Cabecalhos(dict):
    """Dicionário que ignora maiúsculas, como na biblioteca real."""
    def __init__(self, d=()):
        super().__init__()
        for k, v in dict(d).items():
            self[k] = v
    def __setitem__(self, k, v):
        super().__setitem__(str(k).lower(), str(v))
    def __getitem__(self, k):
        return super().__getitem__(str(k).lower())
    def __contains__(self, k):
        return super().__contains__(str(k).lower())
    def get(self, k, d=None):
        return super().get(str(k).lower(), d)


class Response:
    def __init__(self, url, status_code, text, content_type, headers=None):
        self.url, self.status_code, self.text = url, status_code, text
        self.headers = _Cabecalhos({"Content-Type": content_type, **(headers or {})})
        self.reason = _RAZOES.get(status_code, "")
        self.encoding = "utf-8"
        self.content = text.encode("utf-8")

    @property
    def ok(self):
        return self.status_code < 400

    def json(self):
        try:
            return _json.loads(self.text)
        except ValueError:
            raise JSONDecodeError("Esta resposta não é JSON. Vê resposta.headers['Content-Type'].") from None

    def raise_for_status(self):
        if not self.ok:
            raise HTTPError(f"{self.status_code} {self.reason} for url: {self.url}", self)

    def __bool__(self):
        return self.ok

    def __repr__(self):
        return f"<Response [{self.status_code}]>"


def _reiniciar():
    _registo.clear()
    _dados.clear()

def _tabela(nome):
    if nome not in _dados:
        with open(f"/home/pyodide/dados/{nome}", encoding="utf-8") as f:
            _dados[nome] = list(_csv.DictReader(f))
    return _dados[nome]

def _site():
    if "site" not in _dados:
        with open("/home/pyodide/dados/jornal_site.json", encoding="utf-8") as f:
            _dados["site"] = _json.load(f)
    return _dados["site"]

def _em_json(url, estado, corpo, cabecalhos=None):
    return Response(url, estado, _json.dumps(corpo, ensure_ascii=False), "application/json; charset=utf-8", cabecalhos)

def _inteiro(q, nome, omissao, minimo, maximo):
    try:
        v = int(q.get(nome, omissao))
    except ValueError:
        return None
    return max(minimo, min(maximo, v))

def _praca(url, caminho, q, cabecalhos):
    if not caminho.startswith("/api/v1"):
        return Response(url, 200, "<!doctype html><title>Praça</title><h1>Praça</h1><p>Rede social fictícia. A API está em /api/v1.</p>", "text/html; charset=utf-8")
    recurso = caminho[len("/api/v1"):].strip("/")
    if recurso in ("", "estado"):
        return _em_json(url, 200, {"servico": "Praça", "versao": "1", "limite_por_minuto": _LIMITE})
    if cabecalhos.get("Authorization") != f"Bearer {_CHAVE}":
        return _em_json(url, 401, {"erro": "Falta uma chave de acesso válida no cabeçalho Authorization."})
    agora = _time.monotonic()
    recentes = [t for t, u, e in _registo if e != 429 and u.startswith("https://praca.example/api/v1/") and agora - t < _JANELA]
    if len(recentes) >= _LIMITE:
        espera = int(_JANELA - (agora - min(recentes))) + 1
        return _em_json(url, 429, {"erro": "Demasiados pedidos. Espera e tenta de novo."}, {"Retry-After": espera, "X-RateLimit-Remaining": 0})
    resta = {"X-RateLimit-Limit": _LIMITE, "X-RateLimit-Remaining": _LIMITE - len(recentes) - 1}
    contas = {c["conta"]: c for c in _tabela("praca_contas.csv")}
    if recurso.startswith("contas/"):
        c = contas.get(recurso.split("/", 1)[1].lstrip("@"))
        if not c:
            return _em_json(url, 404, {"erro": "Conta não encontrada."}, resta)
        return _em_json(url, 200, {"conta": c["conta"], "tipo": c["tipo"], "bairro": c["bairro"], "seguidores": int(c["seguidores"]), "criada_em": c["criada_em"]}, resta)
    if recurso == "publicacoes":
        limite, inicio = _inteiro(q, "limite", 20, 1, 50), _inteiro(q, "cursor", 0, 0, 10**6)
        if limite is None or inicio is None:
            return _em_json(url, 400, {"erro": "limite e cursor têm de ser números."}, resta)
        termo = q.get("pesquisa", "").lower()
        linhas = [p for p in _tabela("praca_publicacoes.csv")
                  if termo in p["texto"].lower() and q.get("desde", "") <= p["data"][:10] <= q.get("ate", "9999")
                  and q.get("conta", p["conta"]) == p["conta"]]
        pagina = [{"id": int(p["id"]), "conta": p["conta"], "data": p["data"], "texto": p["texto"],
                   "metricas": {"gostos": int(p["gostos"]), "partilhas": int(p["partilhas"])}} for p in linhas[inicio:inicio + limite]]
        proximo = str(inicio + limite) if inicio + limite < len(linhas) else None
        return _em_json(url, 200, {"dados": pagina, "meta": {"total": len(linhas), "proximo": proximo}}, resta)
    return _em_json(url, 404, {"erro": "Recurso não encontrado."}, resta)

def _jornal(url, caminho, q):
    paginas = _site()
    p = paginas.get(f"{caminho}?pagina={q.get('pagina', '1')}") or paginas.get(caminho)
    if not p:
        return Response(url, 404, "<!doctype html><title>404</title><h1>Página não encontrada</h1>", "text/html; charset=utf-8")
    return Response(url, 200, p["corpo"], p["tipo"] + "; charset=utf-8")

def request(method, url, params=None, headers=None, timeout=None, **_):
    if str(method).upper() not in ("GET", "HEAD"):
        raise NotImplementedError("A web simulada da HumanCode só aceita pedidos GET.")
    partes = _urlsplit(str(url))
    if not partes.scheme:
        raise RequestException(f"URL inválido: {url!r}. Tem de começar por https://")
    pares = [(k, v) for k, v in dict(params or {}).items() if v is not None]
    consulta = "&".join(x for x in (partes.query, _urlencode(pares, doseq=True)) if x)
    final = _urlunsplit((partes.scheme, partes.netloc, partes.path or "/", consulta, ""))
    q = {k: v[-1] for k, v in _parse_qs(consulta).items()}
    instante = _time.monotonic()
    if partes.netloc == "praca.example":
        r = _praca(final, partes.path or "/", q, _Cabecalhos(headers or {}))
    elif partes.netloc == "jornal.example":
        r = _jornal(final, partes.path or "/", q)
    else:
        raise ConnectionError(f"A web simulada não tem o site {partes.netloc!r}. Aqui existem https://praca.example e https://jornal.example. No teu computador, o mesmo código funciona com sites reais.")
    _registo.append((instante, final, r.status_code))
    return r

def get(url, params=None, **kw):
    return request("GET", url, params=params, **kw)

def head(url, **kw):
    return request("HEAD", url, **kw)


class Session:
    """Partilha cabeçalhos entre pedidos."""
    def __init__(self):
        self.headers = {}
    def get(self, url, params=None, headers=None, **kw):
        return request("GET", url, params=params, headers={**self.headers, **(headers or {})}, **kw)
    def close(self):
        pass
    def __enter__(self):
        return self
    def __exit__(self, *a):
        return False
`,n=String.raw`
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
`,r=String.raw`
import sys, io, json, traceback, builtins, time

# As pausas (time.sleep) são instantâneas: em vez de esperar, avançam um relógio virtual.
_hc_relogio = [0.0]
def _hc_sleep(segundos):
    if segundos < 0:
        raise ValueError("a duração da pausa não pode ser negativa")
    _hc_relogio[0] += segundos
time.sleep = _hc_sleep
for _hc_nome in ("time", "monotonic", "perf_counter"):
    setattr(time, _hc_nome, (lambda real: lambda: real() + _hc_relogio[0])(getattr(time, _hc_nome)))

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
    _hc_relogio[0] = 0.0
    if "requests" in sys.modules:
        sys.modules["requests"]._reiniciar()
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
`,i=`/home/pyodide`,a=e;async function o(e,t,n,r){let i=e.__humancodeLibs??=/* @__PURE__ */ new Set,o=function(e){let t=/* @__PURE__ */ new Set;for(let n of e.matchAll(/^[ \t]*(?:from[ \t]+(\w+)|import[ \t]+([^\n#]+))/gm))if(n[1])t.add(n[1]);else for(let e of n[2].split(`,`))t.add(e.trim().split(/[.\s]/)[0]);return[...t].filter(e=>Object.hasOwn(a,e))}(t).filter(e=>!i.has(e));if(!o.length)return;r?.(o);let s=e.lockfile.packages,c=[...new Set(o.flatMap(e=>a[e]))].filter(e=>!i.has(`pkg:${e}`));await e.loadPackage(c.map(e=>n(s[e].file_name)),{messageCallback:()=>{},errorCallback:()=>{}});for(let t of o)e.runPython(`import ${t}`),i.add(t);c.forEach(e=>i.add(`pkg:${e}`))}function s(e,t){for(let[n,r]of Object.entries(t))e.FS.writeFile(`${i}/dados/${n}`,r)}function c(e,t,n=null){let r=Date.now(),i=e.globals.get(`_hc_run`);try{let e=i(t,n??void 0);return{...JSON.parse(e),durationMs:Date.now()-r}}finally{i.destroy?.()}}let l=null,u=``,d={};const f=async function(){self.postMessage({type:`status`,text:`A carregar o Python…`}),u=`https://cdn.jsdelivr.net/pyodide/v314.0.8/full/`;let e=new URL(`../dados/`,self.location.href).href;l=await(await import(
/* @vite-ignore */
`${u}pyodide.mjs`)).loadPyodide({indexURL:u}),function(e){e.FS.mkdirTree(`${i}/dados`),e.FS.writeFile(`${i}/humancode.py`,n),e.FS.writeFile(`${i}/requests.py`,t),e.runPython(`import os, sys
os.chdir("${i}")
if "${i}" not in sys.path: sys.path.insert(0, "${i}")`),e.runPython(r)}(l),self.postMessage({type:`status`,text:`A preparar os dados…`});try{let t=await(await fetch(`${e}manifest.json`)).json(),n=await Promise.all(t.files.map(async t=>[t,await(await fetch(`${e}${t}`)).text()]));d=Object.fromEntries(n)}catch{d={}}self.postMessage({type:`ready`})}().catch(e=>{throw self.postMessage({type:`fatal`,error:String(e)}),e});self.onmessage=async e=>{let t=e.data;if(t.type===`run`){await f;try{let e=`${t.code}
${t.tests??``}`;await(t=>o(l,e,e=>t+e,e=>self.postMessage({type:`status`,text:`A carregar ${e.join(`, `)}…`})))(u).catch(e=>{throw e}),self.postMessage({type:`started`,id:t.id}),s(l,d);let n=c(l,t.code,t.tests??null);self.postMessage({type:`result`,id:t.id,result:n})}catch(e){self.postMessage({type:`result`,id:t.id,result:{stdout:``,error:`Não foi possível executar: ${e instanceof Error?e.message:String(e)}`,test:null,charts:[],durationMs:0}})}}};