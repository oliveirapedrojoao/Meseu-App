import { Link } from "react-router-dom";
import { useApp } from "../state/AppState";
import { projectProgress } from "../lib/progress";
import { Bar } from "../components/ProgressRing";
import { useTutorPageContext } from "../state/Tutor";

export default function Projects() {
  const { projects, progress } = useApp();
  useTutorPageContext({ where: "Projetos" }, []);
  const available = projects.filter((p) => p.status === "available");
  const catalog = projects.find((p) => p.status === "catalog");
  const portfolio = available.filter((p) => progress.project?.[p.id]?.status === "completed");
  return (
    <div className="page projects">
      <header className="page-head">
        <p className="eyebrow">Aprendizagem por projetos</p>
        <h1>Projetos de investigação</h1>
        <p className="lead">Cada projeto parte de um problema de investigação, inclui dados de exemplo, código inicial, instruções passo a passo e termina com uma reflexão crítica sobre os resultados.</p>
      </header>
      <div className="grid-2">
        {available.map((p) => {
          const pp = projectProgress(progress, p);
          return (
            <article key={p.id} className="card project-card big">
              <p className="card-kicker">{p.area} · {p.duration} · {p.level}</p>
              <h2>{p.title}</h2>
              <p className="muted">{p.subtitle}</p>
              <p>{p.problem}</p>
              <ul className="tags">{p.skills?.map((s) => <li key={s}>{s}</li>)}</ul>
              <div className="skill-row"><span className="small">{pp.completed ? "✓ Concluído — no teu portefólio" : pp.started ? "Em desenvolvimento" : "Por iniciar"}</span><span className="small muted">{pp.done}/{pp.total} passos</span></div>
              <Bar value={pp.total ? pp.done / pp.total : 0} />
              <Link className="btn btn-primary" to={`/projetos/${p.id}`}>{pp.started ? "Continuar projeto" : "Começar projeto"}</Link>
            </article>
          );
        })}
      </div>
      {portfolio.length > 0 && <p className="muted">Os projetos concluídos aparecem no teu <Link to="/perfil">portefólio</Link>.</p>}
      {catalog?.items && (
        <section className="section-block">
          <h2>Em preparação</h2>
          <div className="grid-3">
            {catalog.items.map((i) => (
              <article key={i.id} className="card soon-card">
                <p className="card-kicker">{i.area}</p>
                <h3>{i.title}</h3>
                <p className="small">{i.problem}</p>
                <ul className="tags small-tags">{i.skills.map((s) => <li key={s}>{s}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
