import { useCallback, useEffect, useState } from "react";
import { runCode, type RunResult } from "../py/runner";
import type { RunSpec } from "../types";
import { CodeEditor } from "./CodeEditor";
import { OutputPanel } from "./OutputPanel";
import { Markdown } from "./Markdown";
import { usePythonStatus } from "./usePythonStatus";
import { useTutor } from "../state/Tutor";

interface Props {
  title?: string;
  kicker?: string;
  prompt: string;
  starter: string;
  tests: string;
  hints?: string[];
  solution?: string;
  savedCode?: string;
  passed: boolean;
  onResult: (passed: boolean, code: string) => void;
  spec?: RunSpec;
}

export function CodeExerciseView({ title, kicker = "Exercício de código", prompt, starter, tests, hints = [], solution, savedCode, passed, onResult, spec = {} }: Props) {
  const runtime = spec.runtime ?? "python";
  const [code, setCode] = useState(savedCode ?? starter);
  const [result, setResult] = useState<RunResult | null>(null);
  const [running, setRunning] = useState(false);
  const [hintsShown, setHintsShown] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const status = usePythonStatus(false, runtime);
  const tutor = useTutor();

  useEffect(() => {
    setCode(savedCode ?? starter);
    setResult(null);
    setHintsShown(0);
    setShowSolution(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [starter, tests]);

  const exerciseText = `${title ? title + "\n" : ""}${prompt}`;
  useEffect(() => {
    tutor.patchContext({ exercisePrompt: exerciseText, hints, language: runtime });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exerciseText]);

  const run = useCallback(
    async (withTests: boolean) => {
      setRunning(true);
      const r = await runCode(runtime, code, withTests ? tests : null, { database: spec.database, document: spec.document });
      setResult(r);
      setRunning(false);
      tutor.patchContext({ code, output: r.stdout, error: r.error ?? undefined, exercisePrompt: exerciseText, hints, language: runtime });
      if (withTests) {
        setAttempts((a) => a + 1);
        onResult(Boolean(r.test?.passed), code);
      }
    },
    [code, tests, onResult, tutor, exerciseText, hints, runtime, spec.database, spec.document]
  );

  return (
    <div className="exercise code-exercise">
      <p className="exercise-kicker">
        {kicker} {passed && <span className="badge-ok">✓ resolvido</span>}
      </p>
      {title && <h4 className="exercise-title">{title}</h4>}
      <Markdown text={prompt} className="exercise-question" />
      <CodeEditor value={code} onChange={setCode} onRun={() => run(true)} minHeight="140px" runtime={runtime} />
      <div className="runnable-actions">
        <button className="btn btn-primary btn-small" onClick={() => run(true)} disabled={running}>
          ✓ Verificar
        </button>
        <button className="btn btn-secondary btn-small" onClick={() => run(false)} disabled={running}>
          ▶ Só executar
        </button>
        {code !== starter && (
          <button className="btn btn-ghost btn-small" onClick={() => setCode(starter)}>
            Recomeçar
          </button>
        )}
        <span className="push-right" />
        <button
          className="btn btn-ghost btn-small"
          onClick={() => tutor.ask("help", "Estou com dificuldades neste exercício. Por onde começo?", { code, exercisePrompt: exerciseText, hints, language: runtime })}
        >
          Ajuda-me
        </button>
      </div>

      {result?.test && !running && (
        <div className={`feedback ${result.test.passed ? "ok" : "ko"}`} role="status">
          {result.test.passed ? (
            <><strong>Muito bem!</strong> O teu código cumpre o que foi pedido.</>
          ) : (
            <><strong>Ainda não.</strong> {result.test.message}</>
          )}
        </div>
      )}
      {(result || running) && (
        <OutputPanel result={result} running={running} status={status.status === "loading" ? status.text : undefined} code={code} runtime={runtime} />
      )}

      {hints.length > 0 && (
        <div className="hints">
          {hints.slice(0, hintsShown).map((h, i) => (
            <div key={i} className="hint">
              <span className="hint-label">Pista {i + 1}</span> <Markdown text={h} />
            </div>
          ))}
          {hintsShown < hints.length && (
            <button className="link-btn" onClick={() => setHintsShown((n) => n + 1)}>
              {hintsShown === 0 ? "Mostrar uma pista" : "Mostrar outra pista"} ({hintsShown}/{hints.length})
            </button>
          )}
        </div>
      )}
      {solution && (attempts >= 3 || passed) && (
        <div className="solution">
          {!showSolution ? (
            <button className="link-btn" onClick={() => setShowSolution(true)}>
              {passed ? "Comparar com uma solução possível" : "Ver uma solução possível"}
            </button>
          ) : (
            <>
              <p className="caption">Uma solução possível — há sempre várias. Compara-a com a tua.</p>
              <CodeEditor value={solution} readOnly minHeight="60px" runtime={runtime} />
              {!passed && (
                <button className="btn btn-ghost btn-small" onClick={() => setCode(solution)}>
                  Copiar para o editor
                </button>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
