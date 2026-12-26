// Motor de execução das linguagens além do Python: JavaScript, SQL, XML (TEI) e XPath.
// Partilhado entre o Web Worker do navegador e os testes automáticos em Node.
// Nada aqui usa eval: o JavaScript corre num interpretador isolado (Sval), o SQL no
// SQLite compilado para WebAssembly (sql.js) e o XML/XPath em bibliotecas JS puras.
import Sval from "sval";
import { DOMParser } from "@xmldom/xmldom";
import * as xpath from "xpath";
import type { SqlJsStatic, QueryExecResult } from "sql.js";
import type { ChartSpec, RunResult } from "./pyRunner";

export type Runtime = "python" | "javascript" | "sql" | "xml" | "xpath";
export const RUNTIMES: Runtime[] = ["python", "javascript", "sql", "xml", "xpath"];
export const TEI_NS = "http://www.tei-c.org/ns/1.0";

export interface LangContext {
  files: Record<string, string>;
  SQL?: SqlJsStatic;
  /** Ficheiro .sql que cria a base de dados (SQL). */
  database?: string;
  /** Documento XML consultado (XPath). */
  document?: string;
}

const MAX_OUT = 20_000;
const now = () => (typeof performance !== "undefined" ? performance.now() : Date.now());

// ---------------------------------------------------------------------------
// Saída partilhada (texto + gráficos intercalados pela posição no texto)
// ---------------------------------------------------------------------------
function fmt(v: unknown): string {
  if (typeof v === "string") return v;
  if (v === undefined) return "undefined";
  if (v === null || typeof v !== "object") return String(v);
  if (v instanceof Map) return fmt(Object.fromEntries(v));
  if (v instanceof Set) return fmt([...v]);
  try {
    return JSON.stringify(v);
  } catch {
    return String(v);
  }
}

class Output {
  text = "";
  charts: ChartSpec[] = [];
  log = (...args: unknown[]) => {
    if (this.text.length > MAX_OUT) return;
    this.text += args.map(fmt).join(" ") + "\n";
    if (this.text.length > MAX_OUT) this.text += "… (saída truncada)\n";
  };
  chart(c: ChartSpec) {
    if (this.charts.length < 30) this.charts.push({ ...c, pos: this.text.length });
  }
}

const cell = (v: unknown) => (v === null || v === undefined ? "NULL" : typeof v === "object" ? fmt(v) : String(v));

function toPairs(dados: unknown): [string, number][] {
  if (Array.isArray(dados)) return dados.map((p) => (Array.isArray(p) ? [String(p[0]), Number(p[1])] : [String(p), 1]));
  if (dados instanceof Map) return [...dados].map(([k, v]) => [String(k), Number(v)]);
  if (dados && typeof dados === "object") return Object.entries(dados).map(([k, v]) => [k, Number(v)]);
  throw new TypeError("grafico.barras espera um objeto {categoria: valor} ou uma lista de pares [categoria, valor].");
}

function tableFrom(linhas: unknown[], colunas?: string[], titulo = ""): ChartSpec {
  const rows = Array.isArray(linhas) ? linhas : [];
  let cols = colunas;
  if (!cols) cols = rows.length && !Array.isArray(rows[0]) && typeof rows[0] === "object" ? Object.keys(rows[0] as object) : [];
  const body = rows.slice(0, 200).map((r) =>
    Array.isArray(r) ? r.map(cell) : cols!.map((c) => cell((r as Record<string, unknown>)?.[c]))
  );
  if (!cols.length && body.length) cols = body[0].map((_, i) => `col${i + 1}`);
  return { kind: "table", title: String(titulo), columns: cols, rows: body, truncated: Math.max(0, rows.length - 200) };
}

// ---------------------------------------------------------------------------
// Testes: escritos em JavaScript, com assert() e variáveis de contexto
// ---------------------------------------------------------------------------
class AssertionFailure extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AssertionError";
  }
}

const assertFn = (cond: unknown, msg = "A verificação falhou.") => {
  if (!cond) throw new AssertionFailure(String(msg));
};

/** Nomes do ambiente do worker que o código do aluno não deve alcançar. */
const BLOCKED = Object.fromEntries(
  ["fetch", "XMLHttpRequest", "WebSocket", "importScripts", "postMessage", "close", "indexedDB", "caches", "Worker"].map((k) => [k, undefined])
);

function newInterpreter() {
  const it = new Sval({ ecmaVer: "latest", sourceType: "script", sandBox: true });
  it.import(BLOCKED);
  return it;
}

function testFailure(e: unknown): { passed: false; message: string } {
  const err = e as Error;
  if (err?.name === "AssertionError") return { passed: false, message: err.message };
  if (err?.name === "ReferenceError") {
    const name = /(\S+) is not defined/.exec(err.message)?.[1];
    return { passed: false, message: name ? `Ainda não definiste \`${name}\` (ou o nome está escrito de outra forma).` : err.message };
  }
  return { passed: false, message: `Não foi possível verificar o resultado: ${err?.name ?? "Erro"}: ${err?.message ?? String(e)}` };
}

function runTests(tests: string, scope: Record<string, unknown>, it = newInterpreter()) {
  try {
    it.import({ assert: assertFn, ...scope });
    // Num bloco próprio: as variáveis auxiliares dos testes não colidem com as do aluno.
    it.run(`{\n${tests}\n}`);
    return { passed: true };
  } catch (e) {
    return testFailure(e);
  }
}

function errorText(e: unknown, prefix?: string): string {
  const err = e as Error & { loc?: { line: number; column: number } };
  const name = prefix ?? err?.name ?? "Error";
  let msg = String(err?.message ?? e);
  let where = "";
  if (err?.loc?.line) {
    msg = msg.replace(/\s*\(\d+:\d+\)\s*$/, "");
    where = `Linha ${err.loc.line}\n`;
  }
  return `${where}${name}: ${msg}`;
}

const result = (out: Output, error: string | null, test: RunResult["test"], t0: number): RunResult => ({
  stdout: out.text,
  error,
  test,
  charts: out.charts,
  durationMs: Math.round(now() - t0),
});

// ---------------------------------------------------------------------------
// JavaScript
// ---------------------------------------------------------------------------
function parseCsv(text: string): Record<string, string>[] {
  const rows: string[][] = [];
  let row: string[] = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (ch === '"') quoted = false;
      else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") { row.push(field); field = ""; }
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (row.some((c) => c !== "")) rows.push(row);
      row = [];
    } else field += ch;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  const [head = [], ...body] = rows;
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ""])));
}

export function runJavaScript(code: string, tests: string | null, ctx: LangContext): RunResult {
  const t0 = now();
  const out = new Output();
  const file = (nome: string) => {
    const key = String(nome).replace(/^\.?\/?(dados\/)?/, "");
    if (!(key in ctx.files)) throw new Error(`O ficheiro "${nome}" não existe. Ficheiros disponíveis: ${Object.keys(ctx.files).join(", ")}`);
    return ctx.files[key];
  };
  const api = {
    console: { log: out.log, info: out.log, warn: out.log, error: out.log, table: (l: unknown[]) => out.chart(tableFrom(l)) },
    grafico: {
      barras: (dados: unknown, titulo = "", unidade = "") => out.chart({ kind: "bar", title: String(titulo), unit: String(unidade), data: toPairs(dados).slice(0, 60) }),
      pontos: (pontos: unknown[], titulo = "", eixoX = "", eixoY = "", mapa = false) =>
        out.chart({
          kind: "scatter",
          title: String(titulo),
          xLabel: String(eixoX),
          yLabel: String(eixoY),
          map: Boolean(mapa),
          points: (pontos as unknown[]).slice(0, 2000).map((p) => {
            if (Array.isArray(p)) return [Number(p[0]), Number(p[1]), String(p[2] ?? ""), String(p[3] ?? "")];
            const o = p as Record<string, unknown>;
            return [Number(o.x), Number(o.y), String(o.rotulo ?? ""), String(o.grupo ?? "")];
          }) as [number, number, string, string][],
        }),
      mapa: (lugares: unknown[], titulo = "") =>
        out.chart({
          kind: "scatter",
          title: String(titulo),
          xLabel: "longitude",
          yLabel: "latitude",
          map: true,
          points: (lugares as unknown[][]).slice(0, 2000).map((p) => [Number(p[0]), Number(p[1]), String(p[2] ?? ""), String(p[3] ?? "")]) as [number, number, string, string][],
        }),
      rede: (arestas: unknown[][], titulo = "", dirigida = false) => {
        const grau = new Map<string, number>();
        const edges = arestas.slice(0, 600).map((a) => {
          const w = a.length > 2 ? Number(a[2]) : 1;
          grau.set(String(a[0]), (grau.get(String(a[0])) ?? 0) + w);
          grau.set(String(a[1]), (grau.get(String(a[1])) ?? 0) + w);
          return [String(a[0]), String(a[1]), w] as [string, string, number];
        });
        out.chart({ kind: "network", title: String(titulo), directed: Boolean(dirigida), edges, nodes: [...grau].slice(0, 150).map(([id, size]) => ({ id, size })) });
      },
      linhas: (series: unknown, titulo = "", unidade = "") => {
        const s: Record<string, [string | number, number][]> =
          Array.isArray(series) ? { série: series as [string | number, number][] } : (series as Record<string, [string | number, number][]>);
        out.chart({ kind: "line", title: String(titulo), unit: String(unidade), series: s });
      },
    },
    tabela: (linhas: unknown[], colunas?: string[], titulo = "") => out.chart(tableFrom(linhas, colunas, titulo)),
    imagem: (matriz: number[][], titulo = "") =>
      out.chart({ kind: "image", title: String(titulo), pixels: matriz.slice(0, 96).map((l) => l.slice(0, 96).map((v) => Math.max(0, Math.min(255, Math.round(Number(v)))))) }),
    html: (markup: string, titulo = "Pré-visualização") => out.chart({ kind: "html", title: String(titulo), html: String(markup).slice(0, 50_000) }),
    dados: { texto: file, json: (n: string) => JSON.parse(file(n)), csv: (n: string) => parseCsv(file(n)), ficheiros: () => Object.keys(ctx.files) },
  };
  const it = newInterpreter();
  it.import(api);
  let error: string | null = null;
  try {
    it.run(code);
  } catch (e) {
    error = errorText(e);
  }
  const test = !error && tests ? runTests(tests, { __saida__: out.text, __graficos__: out.charts, __codigo__: code }, it) : null;
  return result(out, error, test, t0);
}

// ---------------------------------------------------------------------------
// SQL (SQLite via sql.js)
// ---------------------------------------------------------------------------
const norm = (rows: unknown[][]) => JSON.stringify(rows.map((r) => r.map((v) => (typeof v === "number" ? Math.round(v * 1e6) / 1e6 : v))));

export function runSql(code: string, tests: string | null, ctx: LangContext): RunResult {
  const t0 = now();
  const out = new Output();
  if (!ctx.SQL) return result(out, "Error: o motor SQL não está disponível.", null, t0);
  const db = new ctx.SQL.Database();
  try {
    const setupFile = ctx.database ?? "arquivo.sql";
    if (ctx.files[setupFile]) db.exec(ctx.files[setupFile]);
    let results: QueryExecResult[] = [];
    let error: string | null = null;
    try {
      results = db.exec(code);
    } catch (e) {
      error = `SQLError: ${(e as Error).message}`;
    }
    if (!error) {
      if (!results.length) {
        const changed = db.getRowsModified();
        out.log(code.replace(/--.*$/gm, "").trim() ? `Instrução executada. Linhas alteradas: ${changed}.` : "Escreve uma consulta SQL e executa-a.");
      }
      results.forEach((r, i) => {
        out.log(`${results.length > 1 ? `Consulta ${i + 1}: ` : ""}${r.values.length} linha${r.values.length === 1 ? "" : "s"} · ${r.columns.length} coluna${r.columns.length === 1 ? "" : "s"}`);
        out.chart(tableFrom(r.values, r.columns, ""));
      });
    }
    const last = results[results.length - 1];
    const linhas = (last?.values ?? []) as unknown[][];
    const colunas = last?.columns ?? [];
    const executar = (sql: string) => {
      const r = db.exec(sql);
      const l = r[r.length - 1];
      return { colunas: l?.columns ?? [], linhas: (l?.values ?? []) as unknown[][] };
    };
    const test =
      !error && tests
        ? runTests(tests, {
            linhas,
            colunas,
            registos: linhas.map((r) => Object.fromEntries(colunas.map((c, i) => [c, r[i]]))),
            resultados: results.map((r) => ({ colunas: r.columns, linhas: r.values })),
            consulta: code,
            executar,
            mesmoResultado: (sql: string, opcoes: { ordem?: boolean } = {}) => {
              const ref = executar(sql).linhas;
              if (opcoes.ordem === false) {
                const sort = (rows: unknown[][]) => rows.map((r) => JSON.stringify(r)).sort();
                return JSON.stringify(sort(ref)) === JSON.stringify(sort(linhas));
              }
              return norm(ref) === norm(linhas);
            },
          })
        : null;
    return result(out, error, test, t0);
  } finally {
    db.close();
  }
}

// ---------------------------------------------------------------------------
// XML e XPath
// ---------------------------------------------------------------------------
const select = xpath.useNamespaces({ tei: TEI_NS, xml: "http://www.w3.org/XML/1998/namespace" });

function nodeText(n: unknown): string {
  const node = n as { nodeType?: number; value?: string; textContent?: string | null; nodeValue?: string | null };
  if (node && typeof node === "object" && "nodeType" in node) {
    if (node.nodeType === 2) return String(node.value ?? node.nodeValue ?? "");
    return String(node.textContent ?? node.nodeValue ?? "").replace(/\s+/g, " ").trim();
  }
  return String(n);
}

export function evalXPath(expr: string, doc: unknown): string[] {
  const r = select(expr, doc as Node);
  if (Array.isArray(r)) return r.map(nodeText);
  return [String(r)];
}

export function parseXml(text: string): { doc: Document | null; error: string | null } {
  const problems: string[] = [];
  let firstLine: number | null = null;
  let doc: Document | null = null;
  try {
    doc = new DOMParser({
      onError: (level: string, msg: string, context?: { locator?: { lineNumber?: number } }) => {
        if (level === "warning") return;
        problems.push(msg);
        firstLine ??= context?.locator?.lineNumber ?? null;
      },
    }).parseFromString(text, "text/xml") as unknown as Document;
  } catch (e) {
    problems.push((e as Error).message);
  }
  if (problems.length || !doc?.documentElement) {
    const msg = (problems[0] ?? "documento vazio").replace(/^\[xmldom [^\]]*\]\s*/, "");
    const line = firstLine ?? /line:(\d+)/.exec(msg)?.[1];
    const clean = msg.replace(/\s*@#\[line:\d+,col:\d+\]/g, "").replace(/\s*\n.*$/s, "").trim();
    return { doc: null, error: `${line ? `Linha ${line}\n` : ""}XMLError: ${clean}` };
  }
  return { doc, error: null };
}

function xmlHelpers(doc: unknown) {
  return {
    doc,
    xpath: (e: string) => evalXPath(e, doc),
    contar: (e: string) => {
      const r = select(e, doc as Node);
      return Array.isArray(r) ? r.length : Number(r);
    },
    texto: (e: string) => evalXPath(e, doc)[0] ?? "",
    existe: (e: string) => {
      const r = select(e, doc as Node);
      return Array.isArray(r) ? r.length > 0 : Boolean(r);
    },
  };
}

export function runXml(code: string, tests: string | null, _ctx: LangContext): RunResult {
  const t0 = now();
  const out = new Output();
  const { doc, error } = parseXml(code);
  if (error || !doc) return result(out, error, tests ? { passed: false, message: "O documento tem de estar bem-formado antes de ser verificado." } : null, t0);
  const counts = new Map<string, number>();
  const walk = (n: Node) => {
    for (let c = n.firstChild; c; c = c.nextSibling) {
      if (c.nodeType === 1) {
        const name = (c as Element).nodeName;
        counts.set(name, (counts.get(name) ?? 0) + 1);
        walk(c);
      }
    }
  };
  walk(doc);
  const total = [...counts.values()].reduce((a, b) => a + b, 0);
  out.log(`Documento bem-formado ✓ — elemento raiz <${doc.documentElement.nodeName}>, ${total} elementos.`);
  const top = [...counts].sort((a, b) => b[1] - a[1]).slice(0, 14);
  out.chart(tableFrom(top, ["elemento", "ocorrências"], "Elementos no documento"));
  const test = tests ? runTests(tests, { ...xmlHelpers(doc), __codigo__: code }) : null;
  return result(out, null, test, t0);
}

export function runXPath(code: string, tests: string | null, ctx: LangContext): RunResult {
  const t0 = now();
  const out = new Output();
  const name = ctx.document ?? "carta_tei.xml";
  const parsed = parseXml(ctx.files[name] ?? "");
  if (!parsed.doc) return result(out, `Error: não foi possível ler o documento ${name}.`, null, t0);
  const exprs = code
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#") && !l.startsWith("(:"));
  const todos: string[][] = [];
  let error: string | null = null;
  for (const [i, expr] of exprs.entries()) {
    try {
      const r = evalXPath(expr, parsed.doc);
      todos.push(r);
      out.log(`${expr}\n→ ${r.length} resultado${r.length === 1 ? "" : "s"}`);
      out.chart(tableFrom(r.map((v, j) => [String(j + 1), v]), ["#", "valor"], ""));
    } catch (e) {
      error = `Linha ${code.split("\n").findIndex((l) => l.trim() === expr) + 1 || i + 1}\nXPathError: ${(e as Error).message}`;
      break;
    }
  }
  if (!exprs.length && !error) out.log(`Escreve uma expressão XPath para consultar ${name}.`);
  const test =
    !error && tests
      ? runTests(tests, { ...xmlHelpers(parsed.doc), resultados: todos[todos.length - 1] ?? [], todos, expressao: exprs[exprs.length - 1] ?? "", __codigo__: code })
      : null;
  return result(out, error, test, t0);
}

// ---------------------------------------------------------------------------
export function runLang(runtime: Exclude<Runtime, "python">, code: string, tests: string | null, ctx: LangContext): RunResult {
  if (runtime === "javascript") return runJavaScript(code, tests, ctx);
  if (runtime === "sql") return runSql(code, tests, ctx);
  if (runtime === "xml") return runXml(code, tests, ctx);
  return runXPath(code, tests, ctx);
}
