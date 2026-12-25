import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../api";
import type { Project } from "../types";
import { useApp } from "../state/AppState";
import { useTutorPageContext } from "../state/Tutor";
import { Markdown } from "../components/Markdown";
import { CodeExerciseView } from "../components/CodeExerciseView";
import { Reflection } from "../components/Reflection";
import { Bar } from "../components/ProgressRing";
import { usePythonStatus } from "../components/usePythonStatus";

export default function ProjectPage() {
  const { projectId = "" } = useParams();
  const { progress, saveProgress } = useApp();
  const [project, setProject] = useState<Project | null>(null);
  const [active, setActive] = useState(0);
  const [error, setError] = useState("");
  usePythonStatus(true);

  useEffect(() => {
    api.project(projectId).then((p) => {
      setProject(p);
      const firstOpen = p.steps.findIndex((s) => !progress.project_step?.[`${p.id}/${s.id}`]?.passed);
      setActive(firstOpen < 0 ? p.steps.length : firstOpen);
    }).catch((e) => setError(e.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId]);

  const step = project && active < project.steps.length ? project.steps[active] : null;
  useTutorPageContext(
    project ? { where: `Projeto: ${project.title}${step ? ` — ${step.title}` : " — reflexão final"}`, lessonTitle: project.title, lessonQuestion: project.problem } : {},
    [project?.id, step?.id]
  );

  if (error) return <div className="page"><h1>Erro</h1><p>{error}</p></div>;
  if (!project) return <div className="page"><p className="muted">A carregar o projeto…</p></div>;

  const stepDone = (id: string) => Boolean(progress.project_step?.[`${project.id}/${id}`]?.passed);
  const nDone = project.steps.filter((s) => stepDone(s.id)).length;
  const allSteps = nDone === project.steps.length;
  const pdata = progress.project?.[project.id] ?? {};
  const reflections = (pdata.reflections as Record<string, string>) ?? {};
  const nRefl = project.reflection.filter((_, i) => reflections[i]?.trim()).length;
  const completed = pdata.status === "completed";

  return (
    <div className="page project">
      <nav className="crumbs" aria-label="Localização"><Link to="/projetos">Projetos</Link> / <span>{project.title}</span></nav>
      <header className="project-head">
        <p className="eyebrow">{project.area} · {project.duration} · {project.level}</p>
        <h1>{project.title}</h1>
        <blockquote className="research-question">
          <span className="rq-label">Problema de investigação</span>
          {project.problem}
        </blockquote>
        <div className="project-meta">
          <div>
            <h3>Dados de exemplo</h3>
            <ul className="plain">{project.data.map((d) => <li key={d.file}><code>{d.file}</code> — {d.description}</li>)}</ul>
          </div>
          <div>
            <h3>Competências</h3>
            <ul className="tags">{project.skills?.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
          <div>
            <h3>Resultado esperado</h3>
            <p className="small">{project.expected_result}</p>
          </div>
        </div>
        <div className="path-progress"><Bar value={(nDone + (completed ? 1 : 0)) / (project.steps.length + 1)} /><span className="small muted">{nDone}/{project.steps.length} passos{completed ? " · concluído" : ""}</span></div>
      </header>

      <div className="project-layout">
        <ol className="step-nav" aria-label="Passos do projeto">
          {project.steps.map((s, i) => (
            <li key={s.id}>
              <button className={`step-btn ${i === active ? "active" : ""} ${stepDone(s.id) ? "done" : ""}`} onClick={() => setActive(i)} aria-current={i === active ? "step" : undefined}>
                <span className="step-dot">{stepDone(s.id) ? "✓" : i + 1}</span>{s.title.replace(/^\d+\.\s*/, "")}
              </button>
            </li>
          ))}
          <li>
            <button className={`step-btn ${active === project.steps.length ? "active" : ""} ${completed ? "done" : ""}`} onClick={() => setActive(project.steps.length)}>
              <span className="step-dot">{completed ? "✓" : "★"}</span>Reflexão crítica
            </button>
          </li>
        </ol>

        <div className="step-body">
          {step ? (
            <>
              <h2>{step.title}</h2>
              <CodeExerciseView
                key={step.id}
                kicker="Passo do projeto"
                prompt={step.instructions}
                starter={step.starter}
                tests={step.tests}
                hints={step.hints}
                solution={step.solution}
                savedCode={progress.project_step?.[`${project.id}/${step.id}`]?.code as string | undefined}
                passed={stepDone(step.id)}
                onResult={(ok, code) => {
                  saveProgress("project_step", `${project.id}/${step.id}`, ok ? { passed: true, code } : { code });
                  if (!pdata.status) saveProgress("project", project.id, { status: "started" });
                }}
              />
              {step.expected && <p className="caption">Resultado esperado: {step.expected}</p>}
              <div className="lesson-nav">
                {active > 0 ? <button className="btn btn-ghost" onClick={() => setActive(active - 1)}>← Passo anterior</button> : <span />}
                <button className={`btn ${stepDone(step.id) ? "btn-primary" : "btn-ghost"}`} onClick={() => setActive(active + 1)}>
                  {active === project.steps.length - 1 ? "Reflexão crítica →" : "Passo seguinte →"}
                </button>
              </div>
            </>
          ) : (
            <>
              <h2>Reflexão crítica sobre os resultados</h2>
              <Markdown text="O código funciona. Mas **o que significam estes resultados?** Responde às perguntas abaixo: são a parte mais importante do projeto e ficam no teu portefólio." />
              {project.reflection.map((r, i) => (
                <Reflection
                  key={i}
                  kicker={`Pergunta ${i + 1} de ${project.reflection.length}`}
                  question={r.question}
                  saved={reflections[i]}
                  onSave={(text) => saveProgress("project", project.id, { reflections: { ...reflections, [i]: text } })}
                />
              ))}
              <div className={`completion ${completed ? "done" : ""}`}>
                {completed ? (
                  <>
                    <p className="completion-title">Projeto concluído e adicionado ao portefólio.</p>
                    <Link to="/perfil" className="btn btn-secondary btn-small">Ver portefólio</Link>
                  </>
                ) : (
                  <>
                    <p>Para concluir: resolve todos os passos ({nDone}/{project.steps.length}) e responde a pelo menos 3 perguntas de reflexão ({nRefl}/3).</p>
                    <button
                      className="btn btn-primary"
                      disabled={!allSteps || nRefl < 3}
                      onClick={() => saveProgress("project", project.id, { status: "completed", completedAt: new Date().toISOString(), title: project.title })}
                    >
                      Concluir projeto
                    </button>
                  </>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
