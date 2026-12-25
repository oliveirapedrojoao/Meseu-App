import { useCallback, useEffect, useState } from "react";
import { runCode, type RunResult } from "../py/runner";
import type { RunSpec } from "../types";
import { CodeEditor } from "./CodeEditor";
import { OutputPanel } from "./OutputPanel";
import { usePythonStatus } from "./usePythonStatus";
import { useTutor } from "../state/Tutor";

interface Props {
  initialCode: string;
  caption?: string;
  editable?: boolean;
  onRun?: (code: string, result: RunResult) => void;
  storageKey?: string;
  minHeight?: string;
  showReset?: boolean;
  layout?: "stack" | "split";
  spec?: RunSpec;
}

export function RunnableCode({ initialCode, caption, editable = true, onRun, minHeight, showReset = true, layout = "stack", spec = {} }: Props) {
  const runtime = spec.runtime ?? "python";
  const [code, setCode] = useState(initialCode);
  const [result, setResult] = useState<RunResult | null>(null);
  const [running, setRunning] = useState(false);
  const status = usePythonStatus(false, runtime);
  const tutor = useTutor();

  useEffect(() => setCode(initialCode), [initialCode]);

  const run = useCallback(async () => {
    setRunning(true);
    const r = await runCode(runtime, code, null, { database: spec.database, document: spec.document });
    setResult(r);
    setRunning(false);
    tutor.patchContext({ code, output: r.stdout, error: r.error ?? undefined, language: runtime });
    onRun?.(code, r);
  }, [code, onRun, tutor, runtime, spec.database, spec.document]);

  return (
    <div className={`runnable ${layout === "split" ? "runnable-split" : ""}`}>
      <div className="runnable-editor">
        <CodeEditor value={code} onChange={editable ? setCode : undefined} readOnly={!editable} onRun={run} minHeight={minHeight} runtime={runtime} />
        <div className="runnable-actions">
          <button className="btn btn-primary btn-small" onClick={run} disabled={running}>
            ▶ Executar
          </button>
          <span className="kbd-hint">Ctrl/⌘ + Enter</span>
          {showReset && editable && code !== initialCode && (
            <button className="btn btn-ghost btn-small" onClick={() => setCode(initialCode)}>
              Repor
            </button>
          )}
          <button
            className="btn btn-ghost btn-small push-right"
            onClick={() => tutor.ask("explain", "Explica-me este código linha a linha.", { code, language: runtime })}
          >
            Explica-me
          </button>
        </div>
        {caption && <p className="caption">{caption}</p>}
      </div>
      {(result || running || layout === "split") && (
        <OutputPanel result={result} running={running} status={status.status === "loading" ? status.text : undefined} code={code} runtime={runtime} />
      )}
    </div>
  );
}
