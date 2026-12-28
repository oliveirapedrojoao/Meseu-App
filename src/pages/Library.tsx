import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../state/AppState";
import { courseProgress } from "../lib/progress";
import { Bar } from "../components/ProgressRing";
import { useTutorPageContext } from "../state/Tutor";

export default function Library() {
  const { catalog, courses, progress, user } = useApp();
  useTutorPageContext({ where: "Biblioteca de cursos" }, []);
  const [filtro, setFiltro] = useState("");
  const metodos = useMemo(
    () =>
      courses
        .flatMap((c) => c.lessons.filter((l) => l.method).map((l) => ({ method: l.method!, lesson: l, course: c })))
        .sort((a, b) => a.method.localeCompare(b.method, "pt")),
    [courses]
  );
  const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const visiveis = metodos.filter((m) => !filtro || norm(`${m.method} ${m.lesson.title} ${m.course.title}`).includes(norm(filtro)));
  return (
    <div className="page library">
      <header className="page-head">
        <p className="eyebrow">Biblioteca</p>
        <h1>Percursos de aprendizagem</h1>
        <p className="lead">
          Organizados por linguagens, competências e problemas de investigação.{" "}
          {catalog ? `${catalog.paths.filter((p) => courses.some((c) => c.id === p.course)).length} percursos completos já disponíveis — Python, SQL, XML/TEI e JavaScript — com ${metodos.length} metodologias de investigação, cada uma com a sua lição; os restantes percursos estão em preparação.` : ""}
        </p>
        {metodos.length > 0 && <p><a className="btn btn-secondary btn-small" href="#metodologias">Ver o índice de metodologias ↓</a></p>}
      </header>
      <div className="paths">
        {catalog?.paths.map((p) => {
          const c = courses.find((x) => x.id === p.course);
          const cp = c && user ? courseProgress(progress, c) : null;
          return (
            <article key={p.id} className={`card path-row ${c ? "" : "path-soon"}`}>
              <div className="path-row-main">
                <span className="path-num">Percurso {p.number}{p.language ? ` · ${p.language}` : c ? ` · ${c.language}` : ""}</span>
                <h2>{p.title}</h2>
                <p>{p.summary}</p>
                {c && <p className="muted small">{c.lessons.length} lições · cerca de {c.hours} h · {c.level}{c.certificate ? " · com certificado" : ""}</p>}
                {cp && (
                  <div className="path-progress"><Bar value={cp.pct} /><span className="small muted">{cp.done}/{cp.total}</span></div>
                )}
                <div className="path-actions">
                  {c ? (
                    <Link className="btn btn-primary btn-small" to={user ? `/cursos/${c.id}` : "/registar"}>
                      {cp && cp.done > 0 ? "Continuar" : "Ver curso"}
                    </Link>
                  ) : (
                    <span className="soon">Em preparação</span>
                  )}
                </div>
              </div>
              <ol className="path-modules">
                {p.modules.map((m) => <li key={m}>{m}</li>)}
              </ol>
            </article>
          );
        })}
      </div>
      {metodos.length > 0 && (
        <section className="section-block method-index" id="metodologias" aria-labelledby="metodologias-titulo">
          <h2 id="metodologias-titulo">Índice de metodologias</h2>
          <p className="muted">
            {metodos.length} metodologias das Humanidades Digitais e das Ciências Sociais computacionais, cada uma com uma lição
            prática e uma ficha com pressupostos, procedimento, limites e critérios de escolha.
          </p>
          <label className="method-search">
            <span>Procurar metodologia</span>
            <input type="search" value={filtro} onChange={(e) => setFiltro(e.target.value)} placeholder="ex. redes, OCR, tópicos, mapas…" />
          </label>
          <p className="small muted" aria-live="polite">{visiveis.length} de {metodos.length}</p>
          <ul className="method-list">
            {visiveis.map(({ method, lesson, course }) => (
              <li key={`${course.id}/${lesson.id}`}>
                <Link to={user ? `/cursos/${course.id}/${lesson.id}` : "/registar"}>
                  <strong>{method}</strong>
                  <span className="small muted">{lesson.title} · {course.title}</span>
                </Link>
                {user && (
                  <Link className="method-card-link" to={`/cursos/${course.id}/${lesson.id}?aba=aprofundar#sec-ficha`} aria-label={`Ficha metodológica: ${method}`}>
                    Ficha metodológica
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
      {catalog?.research_questions && (
        <section className="section-block">
          <h2>Perguntas que vais aprender a responder</h2>
          <ul className="rq-list">
            {catalog.research_questions.map((q) => <li key={q}>{q}</li>)}
          </ul>
        </section>
      )}
    </div>
  );
}
