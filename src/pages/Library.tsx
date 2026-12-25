import { Link } from "react-router-dom";
import { useApp } from "../state/AppState";
import { courseProgress } from "../lib/progress";
import { Bar } from "../components/ProgressRing";
import { useTutorPageContext } from "../state/Tutor";

export default function Library() {
  const { catalog, courses, progress, user } = useApp();
  useTutorPageContext({ where: "Biblioteca de cursos" }, []);
  return (
    <div className="page library">
      <header className="page-head">
        <p className="eyebrow">Biblioteca</p>
        <h1>Percursos de aprendizagem</h1>
        <p className="lead">
          Organizados por linguagens, competências e problemas de investigação.{" "}
          {catalog ? `${catalog.paths.filter((p) => courses.some((c) => c.id === p.course)).length} percursos completos já disponíveis — Python, SQL, XML/TEI e JavaScript; os restantes estão em preparação.` : ""}
        </p>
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
