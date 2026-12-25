import type { RunResult } from "../py/runner";
import { ChartView } from "./Charts";
import { explainError, parseTraceback } from "../../shared/pyErrors";
import { useTutor } from "../state/Tutor";
import { Markdown } from "./Markdown";
import type { Runtime } from "../types";

const SHOW_HINT: Record<Runtime, string> = {
  python: "Usa print() para ver valores.",
  javascript: "Usa console.log() para ver valores.",
  sql: "Usa SELECT para ver registos.",
  xml: "",
  xpath: "",
};

interface Props {
  result: RunResult | null;
  running?: boolean;
  status?: string;
  code?: string;
  emptyText?: string;
  runtime?: Runtime;
}

/** Intercala texto e gráficos pela ordem em que foram produzidos. */
function segments(result: RunResult) {
  const out: ({ type: "text"; text: string } | { type: "chart"; index: number })[] = [];
  const charts = result.charts.map((c, i) => ({ ...c, i })).sort((a, b) => (a.pos ?? 1e12) - (b.pos ?? 1e12));
  let cursor = 0;
  for (const c of charts) {
    const pos = c.pos ?? result.stdout.length;
    if (pos > cursor) out.push({ type: "text", text: result.stdout.slice(cursor, pos) });
    out.push({ type: "chart", index: c.i });
    cursor = Math.max(cursor, pos);
  }
  if (cursor < result.stdout.length) out.push({ type: "text", text: result.stdout.slice(cursor) });
  return out;
}

export function OutputPanel({ result, running, status, code, emptyText = "Executa o código para ver o resultado aqui.", runtime = "python" }: Props) {
  const tutor = useTutor();
  const err = result?.error ? parseTraceback(result.error) : null;
  const ex = err ? explainError(err.type, runtime) : null;
  return (
    <div className="output" aria-live="polite" aria-busy={running}>
      <div className="output-head">
        <span>Resultado</span>
        {result && !running && <span className="output-meta">{result.durationMs} ms</span>}
      </div>
      <div className="output-body">
        {running && <p className="output-status"><span className="spinner" aria-hidden /> {status || "A executar…"}</p>}
        {!running && !result && <p className="output-empty">{emptyText}</p>}
        {!running && result && (
          <>
            {segments(result).map((s, i) =>
              s.type === "text" ? (
                s.text.trim() || s.text.includes("\n") ? <pre key={i} className="stdout">{s.text}</pre> : null
              ) : (
                <ChartView key={i} spec={result.charts[s.index]} />
              )
            )}
            {!result.stdout && !result.charts.length && !result.error && (
              <p className="output-empty">O código executou sem erros, mas não mostrou nada. {SHOW_HINT[runtime]}</p>
            )}
            {result.error && ex && err && (
              <div className="error-box" role="alert">
                <div className="error-title">
                  <strong>{ex.title}</strong>
                  {err.line ? <span> · linha {err.line}</span> : null}
                </div>
                <Markdown text={ex.explanation} />
                <pre className="stderr">{result.error.trim()}</pre>
                <button
                  className="btn btn-small btn-ghost"
                  onClick={() =>
                    tutor.ask("fix", "Ajuda-me a perceber e corrigir este erro.", { code, error: result.error ?? undefined, output: result.stdout, language: runtime })
                  }
                >
                  Corrige comigo
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
