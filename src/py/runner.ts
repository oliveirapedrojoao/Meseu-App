import type { RunResult } from "../../shared/pyRunner";
import type { Runtime } from "../../shared/langRunner";

export interface RunOptions {
  database?: string;
  document?: string;
}

type Status = "idle" | "loading" | "ready" | "error";
type Listener = (status: Status, text?: string) => void;

const TIMEOUT_MS = 10_000;
/** Tempo máximo para carregar bibliotecas (pandas, networkx…) antes de a execução começar. */
const LOAD_TIMEOUT_MS = 90_000;

class WorkerRunner {
  constructor(private makeWorker: () => Worker, private label: string) {}

  private worker: Worker | null = null;
  private status: Status = "idle";
  private statusText = "";
  private listeners = new Set<Listener>();
  private pending = new Map<number, { resolve: (r: RunResult) => void; timer?: number; startTimer: (ms: number) => void }>();
  private nextId = 1;
  private readyPromise: Promise<void> | null = null;
  private queue: Promise<unknown> = Promise.resolve();

  subscribe(l: Listener) {
    this.listeners.add(l);
    l(this.status, this.statusText);
    return () => {
      this.listeners.delete(l);
    };
  }

  private setStatus(s: Status, text = "") {
    this.status = s;
    this.statusText = text;
    this.listeners.forEach((l) => l(s, text));
  }

  /** Arranca o worker (pode ser chamado antecipadamente para "aquecer"). */
  warmup() {
    if (this.readyPromise) return this.readyPromise;
    this.setStatus("loading", `A carregar ${this.label}…`);
    this.worker = this.makeWorker();
    this.readyPromise = new Promise<void>((resolve, reject) => {
      this.worker!.onmessage = (ev) => {
        const m = ev.data;
        if (m.type === "status") this.setStatus("loading", m.text);
        else if (m.type === "ready") {
          this.setStatus("ready");
          resolve();
        } else if (m.type === "fatal") {
          this.setStatus("error", `Não foi possível carregar ${this.label}.`);
          reject(new Error(m.error));
        } else if (m.type === "started") {
          this.setStatus("ready");
          this.pending.get(m.id)?.startTimer(TIMEOUT_MS);
        } else if (m.type === "result") {
          const p = this.pending.get(m.id);
          if (p) {
            this.setStatus("ready");
            clearTimeout(p.timer);
            this.pending.delete(m.id);
            p.resolve(m.result);
          }
        }
      };
      this.worker!.onerror = () => {
        this.setStatus("error", `Não foi possível carregar ${this.label}.`);
        reject(new Error("worker error"));
      };
    });
    return this.readyPromise;
  }

  private reset() {
    this.worker?.terminate();
    this.worker = null;
    this.readyPromise = null;
    this.setStatus("idle");
  }

  run(code: string, tests: string | null = null, extra: Record<string, unknown> = {}): Promise<RunResult> {
    // Execuções em série: uma de cada vez.
    const job = this.queue.then(() => this.runNow(code, tests, extra));
    this.queue = job.catch(() => undefined);
    return job;
  }

  private async runNow(code: string, tests: string | null, extra: Record<string, unknown>): Promise<RunResult> {
    try {
      await this.warmup();
    } catch {
      return {
        stdout: "",
        error: `Não foi possível carregar ${this.label}. Verifica a ligação e recarrega a página.`,
        test: null,
        charts: [],
        durationMs: 0,
      };
    }
    const id = this.nextId++;
    return new Promise<RunResult>((resolve) => {
      const startTimer = (ms: number) => {
        const p = this.pending.get(id);
        if (!p) return;
        clearTimeout(p.timer);
        p.timer = window.setTimeout(() => {
          this.pending.delete(id);
          this.reset();
          resolve({
            stdout: "",
            error:
              ms === TIMEOUT_MS
                ? `TimeoutError: a execução excedeu ${TIMEOUT_MS / 1000} segundos e foi interrompida (ciclo infinito?).`
                : "Não foi possível carregar as bibliotecas necessárias. Verifica a ligação e tenta de novo.",
            test: tests ? { passed: false, message: "A execução foi interrompida por demorar demasiado." } : null,
            charts: [],
            durationMs: ms,
          });
          this.warmup().catch(() => undefined);
        }, ms);
      };
      this.pending.set(id, { resolve, startTimer });
      startTimer(LOAD_TIMEOUT_MS);
      this.worker!.postMessage({ type: "run", id, code, tests, ...extra });
    });
  }
}

export const python = new WorkerRunner(() => new Worker(new URL("./worker.ts", import.meta.url), { type: "module" }), "o Python");
/** JavaScript, SQL, XML e XPath partilham um worker leve. */
export const languages = new WorkerRunner(
  () => new Worker(new URL("./langWorker.ts", import.meta.url), { type: "module" }),
  "o ambiente de execução"
);

export function runnerFor(runtime: Runtime = "python") {
  return runtime === "python" ? python : languages;
}

export function runCode(runtime: Runtime = "python", code: string, tests: string | null = null, opts: RunOptions = {}) {
  if (runtime === "python") return python.run(code, tests);
  return languages.run(code, tests, { runtime, ...opts });
}
export type { RunResult };
