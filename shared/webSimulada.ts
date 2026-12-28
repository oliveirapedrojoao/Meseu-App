// Módulo `requests` da HumanCode: tem a mesma forma de usar da biblioteca real, mas responde
// a partir de uma web simulada (sites fictícios em .example, dados em public/dados). Assim, as
// lições de recolha funcionam sem rede, e nenhum pedido chega a um servidor verdadeiro.
export const WEB_MODULE = String.raw`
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
`;
