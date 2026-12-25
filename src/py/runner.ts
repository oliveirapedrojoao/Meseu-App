import type { RunResult } from "../../shared/pyRunner";

type Status = "idle" | "loading" | "ready" | "error";
type Listener = (status: Status, text?: string) => void;

const TIMEOUT_MS = 10_000;

class PythonRunner {
  private worker: Worker | null = null;
  private status: Status = "idle";
  private statusText = "";
  private listeners = new Set<Listener>();
  private pending = new Map<number, { resolve: (r: RunResult) => void; timer?: number }>();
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
    this.setStatus("loading", "A carregar o Python…");
    this.worker = new Worker(new URL("./worker.ts", import.meta.url), { type: "module" });
    this.readyPromise = new Promise<void>((resolve, reject) => {
      this.worker!.onmessage = (ev) => {
        const m = ev.data;
        if (m.type === "status") this.setStatus("loading", m.text);
        else if (m.type === "ready") {
          this.setStatus("ready");
          resolve();
        } else if (m.type === "fatal") {
          this.setStatus("error", "Não foi possível carregar o Python.");
          reject(new Error(m.error));
        } else if (m.type === "result") {
          const p = this.pending.get(m.id);
          if (p) {
            clearTimeout(p.timer);
            this.pending.delete(m.id);
            p.resolve(m.result);
          }
        }
      };
      this.worker!.onerror = () => {
        this.setStatus("error", "Não foi possível carregar o Python.");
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

  run(code: string, tests: string | null = null): Promise<RunResult> {
    // Execuções em série: uma de cada vez.
    const job = this.queue.then(() => this.runNow(code, tests));
    this.queue = job.catch(() => undefined);
    return job;
  }

  private async runNow(code: string, tests: string | null): Promise<RunResult> {
    try {
      await this.warmup();
    } catch {
      return {
        stdout: "",
        error: "Não foi possível carregar o ambiente Python. Verifica a ligação e recarrega a página.",
        test: null,
        charts: [],
        durationMs: 0,
      };
    }
    const id = this.nextId++;
    return new Promise<RunResult>((resolve) => {
      const timer = window.setTimeout(() => {
        this.pending.delete(id);
        this.reset();
        resolve({
          stdout: "",
          error: `TimeoutError: a execução excedeu ${TIMEOUT_MS / 1000} segundos e foi interrompida (ciclo infinito?).`,
          test: tests ? { passed: false, message: "A execução foi interrompida por demorar demasiado." } : null,
          charts: [],
          durationMs: TIMEOUT_MS,
        });
        this.warmup().catch(() => undefined);
      }, TIMEOUT_MS);
      this.pending.set(id, { resolve, timer });
      this.worker!.postMessage({ type: "run", id, code, tests });
    });
  }
}

export const python = new PythonRunner();
export type { RunResult };
