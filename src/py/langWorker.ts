/// <reference lib="webworker" />
// Web Worker para JavaScript, SQL, XML e XPath (isolado da interface; pode ser
// terminado se uma execução demorar demasiado).
import initSqlJs, { type SqlJsStatic } from "sql.js";
import wasmUrl from "sql.js/dist/sql-wasm.wasm?url";
import { runLang } from "../../shared/langRunner";
import { STATIC } from "../lib/mode";

declare const self: DedicatedWorkerGlobalScope;

let SQL: SqlJsStatic | undefined;
let files: Record<string, string> = {};

async function init() {
  self.postMessage({ type: "status", text: "A preparar o ambiente…" });
  const isStatic = STATIC;
  const dados = isStatic ? new URL("../dados/", self.location.href).href : new URL("/dados/", self.location.origin).href;
  const [sql] = await Promise.all([
    initSqlJs({ locateFile: () => wasmUrl }),
    (async () => {
      try {
        const manifest = await (await fetch(`${dados}manifest.json`)).json();
        const entries = await Promise.all(
          (manifest.files as string[]).map(async (f) => [f, await (await fetch(`${dados}${f}`)).text()] as const)
        );
        files = Object.fromEntries(entries);
      } catch {
        files = {};
      }
    })(),
  ]);
  SQL = sql;
  self.postMessage({ type: "ready" });
}

const ready = init().catch((e) => {
  self.postMessage({ type: "fatal", error: String(e) });
  throw e;
});

self.onmessage = async (ev: MessageEvent) => {
  const msg = ev.data;
  if (msg.type !== "run") return;
  await ready;
  self.postMessage({ type: "started", id: msg.id });
  try {
    const result = runLang(msg.runtime, msg.code, msg.tests ?? null, { files, SQL, database: msg.database, document: msg.document });
    self.postMessage({ type: "result", id: msg.id, result });
  } catch (e) {
    self.postMessage({ type: "result", id: msg.id, result: { stdout: "", error: String(e), test: null, charts: [], durationMs: 0 } });
  }
};
