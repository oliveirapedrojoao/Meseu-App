import { Link, useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { api } from "../api";
import { useApp } from "../state/AppState";
import { useTutor, useTutorPageContext } from "../state/Tutor";
import { computeLevel, computeSkills, courseProgress, greeting, nextLesson, projectProgress, SKILLS } from "../lib/progress";
import { Bar, ProgressRing } from "../components/ProgressRing";
import { ResearchBox } from "../components/ResearchBox";
import type { Challenge } from "../types";

const INTEREST_TO_PATH: Record<string, string[]> = {
  texto: ["python-csh", "humanidades-digitais"],
  inqueritos: ["python-csh", "r-investigacao-social"],
  arquivos: ["sql-bases-dados", "humanidades-digitais"],
  mapas: ["humanidades-digitais"],
  redes: ["humanidades-digitais"],
  web: ["python-csh"],
  ia: ["ia-metodos-computacionais"],
  narrativas: ["humanidades-digitais"],
};

export default function Dashboard() {
  const { user, progress, courses, projects, catalog } = useApp();
  const tutor = useTutor();
  const [params] = useSearchParams();
  const [challenges, setChallenges] = useState<{ date: string; week: string; daily: Challenge | null; weekly: Challenge | null } | null>(null);
  useTutorPageContext({ where: "Painel" }, []);
  useEffect(() => {
    api.challenges().then(setChallenges).catch(() => undefined);
  }, []);
  if (!user) return null;

  const level = computeLevel(progress, courses, projects);
  const skills = computeSkills(progress, courses);
  const next = nextLesson(progress, courses, user.profile.recommendedStart);
  const totalLessons = courses.reduce((n, c) => n + c.lessons.length, 0);
  const done = courses.reduce((n, c) => n + courseProgress(progress, c).done, 0);
  const welcome = params.get("bemvindo");

  const recommendedIds = new Set<string>([user.profile.recommendedStart ?? "pensamento-computacional"]);
  for (const i of user.profile.interests ?? []) for (const p of INTEREST_TO_PATH[i] ?? []) recommendedIds.add(p);
  const recommended = (catalog?.paths ?? []).filter((p) => recommendedIds.has(p.id)).slice(0, 4);
  const activeProjects = projects.filter((p) => p.status === "available");
  const dailyDone = challenges?.daily && progress.challenge?.[`${challenges.date}:${challenges.daily.id}`]?.passed;
  const weeklyDone = challenges?.weekly && progress.challenge?.[`${challenges.week}:${challenges.weekly.id}`]?.passed;

  return (
    <div className="page dashboard">
      {welcome && (
        <div className="welcome-banner" role="status">
          <strong>Bem-vindo/a ao HumanCode.</strong> Com base no diagnóstico, sugerimos começar por{" "}
          <em>{courses.find((c) => c.id === user.profile.recommendedStart)?.title ?? "Pensamento Computacional"}</em>.
        </div>
      )}
      <header className="dash-head">
        <div>
          <p className="eyebrow">{greeting()}, {user.name.split(" ")[0]}</p>
          <h1>O teu percurso</h1>
          <p className="muted">
            Nível <strong>{level.name}</strong> — {level.text}
            {level.next && <> {level.toNext === 1 ? "Falta 1 etapa" : `Faltam ${level.toNext} etapas`} para <em>{level.next.name}</em>.</>}
          </p>
        </div>
        <div className="dash-ring">
          <ProgressRing value={totalLessons ? done / totalLessons : 0} size={96} stroke={8} />
          <p className="muted small">{done} de {totalLessons} lições</p>
        </div>
      </header>

      <div className="dash-grid">
        <section className="card continue" aria-labelledby="cont-t">
          <p className="card-kicker" id="cont-t">Continuar a aprender</p>
          {next ? (
            <>
              <p className="muted small">{next.course.title}</p>
              <h2>{next.lesson.title}</h2>
              <p className="question-quote">“{next.lesson.question.trim()}”</p>
              <Link className="btn btn-primary" to={`/cursos/${next.course.id}/${next.lesson.id}`}>
                {progress.lesson?.[`${next.course.id}/${next.lesson.id}`]?.status === "started" ? "Retomar lição" : "Começar lição"} →
              </Link>
            </>
          ) : (
            <>
              <h2>Concluíste todas as lições disponíveis!</h2>
              <p>Aplica o que aprendeste num projeto ou no laboratório.</p>
              <Link className="btn btn-primary" to="/projetos">Ver projetos</Link>
            </>
          )}
        </section>

        <section className="card skills" aria-labelledby="sk-t">
          <p className="card-kicker" id="sk-t">Competências</p>
          <ul className="skill-list">
            {Object.entries(SKILLS).map(([k, s]) => (
              <li key={k}>
                <div className="skill-row"><span>{s.label}</span><span className="muted small">{Math.round(skills[k].pct * 100)}%</span></div>
                <Bar value={skills[k].pct} label={s.label} />
              </li>
            ))}
          </ul>
        </section>

        <section className="card challenge-card" aria-labelledby="ch-t">
          <p className="card-kicker" id="ch-t">Desafios</p>
          {challenges?.daily && (
            <div className="mini-challenge">
              <span className="tag">Diário · {challenges.daily.context}</span>
              <h3>{challenges.daily.title}</h3>
              {dailyDone ? <p className="ok-text">✓ Resolvido hoje</p> : <Link to="/desafio">Resolver →</Link>}
            </div>
          )}
          {challenges?.weekly && (
            <div className="mini-challenge">
              <span className="tag tag-yellow">Desafio da semana · {challenges.weekly.context}</span>
              <h3>{challenges.weekly.title}</h3>
              {weeklyDone ? <p className="ok-text">✓ Resolvido</p> : <Link to="/desafio?tipo=semanal">Aceitar o desafio →</Link>}
            </div>
          )}
        </section>

        <section className="card tutor-card" aria-labelledby="tu-t">
          <p className="card-kicker" id="tu-t">Tutor de IA</p>
          <p>Tens uma dúvida sobre código, um erro, ou uma pergunta de investigação para transformar em problema computacional?</p>
          <div className="tutor-quick">
            <button className="btn btn-secondary btn-small" onClick={() => tutor.ask("explain", "O que é, afinal, programar — e para que me serve na investigação?")}>Explica-me</button>
            <button className="btn btn-secondary btn-small" onClick={() => { tutor.setMode("help"); tutor.setOpen(true); }}>Ajuda-me</button>
            <button className="btn btn-secondary btn-small" onClick={() => { tutor.setMode("fix"); tutor.setOpen(true); }}>Corrige comigo</button>
          </div>
        </section>
      </div>

      <ResearchBox compact />

      <section className="section-block">
        <div className="block-head">
          <h2>Projetos</h2>
          <Link to="/projetos">Todos os projetos →</Link>
        </div>
        <div className="grid-2">
          {activeProjects.map((p) => {
            const pp = projectProgress(progress, p);
            return (
              <Link key={p.id} to={`/projetos/${p.id}`} className="card project-card link-card">
                <p className="card-kicker">{p.area}</p>
                <h3>{p.title}</h3>
                <p className="muted">{p.subtitle}</p>
                <div className="skill-row"><span className="small">{pp.completed ? "Concluído" : pp.started ? "Em desenvolvimento" : "Por iniciar"}</span><span className="small muted">{pp.done}/{pp.total} passos</span></div>
                <Bar value={pp.total ? pp.done / pp.total : 0} />
              </Link>
            );
          })}
        </div>
      </section>

      <section className="section-block">
        <div className="block-head">
          <h2>Percursos recomendados para ti</h2>
          <Link to="/cursos">Biblioteca de cursos →</Link>
        </div>
        <div className="grid-4">
          {recommended.map((p) => {
            const c = courses.find((x) => x.id === p.course);
            const cp = c ? courseProgress(progress, c) : null;
            return (
              <Link key={p.id} to={c ? `/cursos/${c.id}` : "/cursos"} className="card path-card link-card">
                <span className="path-num">Percurso {p.number}</span>
                <h3>{p.title}</h3>
                <p className="muted small">{p.summary}</p>
                {cp ? (
                  <><Bar value={cp.pct} /><span className="small muted">{cp.done}/{cp.total} lições</span></>
                ) : (
                  <span className="soon">Em preparação</span>
                )}
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
