/// <reference lib="webworker" />
// Web Worker que executa Python (Pyodide) isolado da interface.
import { setupPyodide, writeDataFiles, runPython } from "../../shared/pyRunner";

declare const self: DedicatedWorkerGlobalScope;

let py: any = null;
let dataFiles: Record<string, string> = {};

async function init() {
  self.postMessage({ type: "status", text: "A carregar o Python…" });
  const base = new URL("/pyodide/", self.location.origin).href;
  const mod = await import(/* @vite-ignore */ `${base}pyodide.mjs`);
  py = await mod.loadPyodide({ indexURL: base });
  setupPyodide(py);
  self.postMessage({ type: "status", text: "A preparar os dados…" });
  try {
    const manifest = await (await fetch("/dados/manifest.json")).json();
    const entries = await Promise.all(
      (manifest.files as string[]).map(async (f) => [f, await (await fetch(`/dados/${f}`)).text()] as const)
    );
    dataFiles = Object.fromEntries(entries);
  } catch {
    dataFiles = {};
  }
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
  try {
    writeDataFiles(py, dataFiles);
    const result = runPython(py, msg.code, msg.tests ?? null);
    self.postMessage({ type: "result", id: msg.id, result });
  } catch (e) {
    self.postMessage({
      type: "result",
      id: msg.id,
      result: { stdout: "", error: String(e), test: null, charts: [], durationMs: 0 },
    });
  }
};
