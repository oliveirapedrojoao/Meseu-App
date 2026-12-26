import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { api } from "../api";
import type { Challenge } from "../types";
import { useApp } from "../state/AppState";
import { useGame } from "../game/useGame";
import { useTutorPageContext } from "../state/Tutor";
import { CodeExerciseView } from "../components/CodeExerciseView";
import { usePythonStatus } from "../components/usePythonStatus";

export default function ChallengePage() {
  const [params, setParams] = useSearchParams();
  const { progress, saveProgress } = useApp();
  const [data, setData] = useState<{ date: string; week: string; daily: Challenge | null; weekly: Challenge | null } | null>(null);
  usePythonStatus(true);
  const kind = params.get("tipo") === "semanal" ? "weekly" : "daily";
  useEffect(() => {
    api.challenges().then(setData).catch(() => undefined);
  }, []);
  const ch = data ? data[kind] : null;
  const game = useGame();
  const key = data && ch ? `${kind === "daily" ? data.date : data.week}:${ch.id}` : "";
  useTutorPageContext(ch ? { where: `Desafio: ${ch.title}` } : { where: "Desafios" }, [ch?.id]);
  const solved = Object.entries(progress.challenge ?? {}).filter(([, v]) => v.passed);

  return (
    <div className="page challenge">
      <header className="page-head">
        <p className="eyebrow">Desafios</p>
        <h1>{kind === "daily" ? "Desafio do dia" : "Desafio da semana"}</h1>
        <p className="lead">Pequenos problemas para manter a prática — sempre com um contexto de investigação.</p>
        <div className="tabs small-tabs" role="tablist">
          <button role="tab" aria-selected={kind === "daily"} className={`tab ${kind === "daily" ? "active" : ""}`} onClick={() => setParams({})}>Diário</button>
          <button role="tab" aria-selected={kind === "weekly"} className={`tab ${kind === "weekly" ? "active" : ""}`} onClick={() => setParams({ tipo: "semanal" })}>Semanal</button>
        </div>
      </header>
      {!ch && <p className="muted">A carregar…</p>}
      {ch && (
        <>
          <p className="tag">{ch.context}</p>
          <CodeExerciseView
            key={key}
            kicker={kind === "daily" ? `Desafio de ${data!.date}` : `Semana ${data!.week}`}
            title={ch.title}
            prompt={ch.prompt}
            starter={ch.starter}
            tests={ch.tests}
            hints={ch.hints}
            solution={ch.solution}
            spec={ch}
            savedCode={progress.challenge?.[key]?.code as string | undefined}
            passed={Boolean(progress.challenge?.[key]?.passed)}
            onResult={(ok, code) => {
              if (ok && !progress.challenge?.[key]?.passed) game.codeSolved();
              saveProgress("challenge", key, ok ? { passed: true, code, title: ch.title } : { code, title: ch.title });
            }}
          />
        </>
      )}
      <p className="muted small">Desafios resolvidos até agora: {solved.length}. Três desafios desbloqueiam a conquista “Constância”.</p>
    </div>
  );
}
