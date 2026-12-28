import { Link } from "react-router-dom";
import { ResearchBox } from "../components/ResearchBox";
import { useApp } from "../state/AppState";
import { useTutorPageContext } from "../state/Tutor";

export default function Explore() {
  const { courses, projects } = useApp();
  useTutorPageContext({ where: "Explorar" }, []);
  const methods = courses.reduce((n, c) => n + c.lessons.filter((l) => l.method).length, 0);
  const lessons = courses.reduce((n, c) => n + c.lessons.length, 0);
  const guided = projects.filter((p) => p.status === "available").length;
  const items = [
    ["/cursos", "Cursos e guias", `${courses.length} unidades e ${lessons} lições completas, com teoria, código e reflexão`],
    ["/cursos#metodologias", "Metodologias", `${methods} métodos de investigação, do text mining aos SIG históricos`],
    ["/bibliografia", "Bibliografia", "As fontes de todas as lições: artigos, livros, teses e cursos universitários"],
    ["/projetos", "Projetos", `${guided} ${guided === 1 ? "investigação guiada" : "investigações guiadas"}, do problema ao resultado`],
    ["/laboratorio", "Laboratório", "Editor livre com Python, SQL, XML/TEI, XPath e JavaScript"],
    ["/desafio?tipo=semanal", "Desafio da semana", "Um problema maior, para resolver com código"],
  ];
  return (
    <div className="page narrow">
      <header className="page-head">
        <p className="eyebrow">Explorar</p>
        <h1>Segue a tua curiosidade</h1>
        <p className="muted">Aqui nada está bloqueado.</p>
      </header>
      <ul className="prac">
        {items.map(([to, t, d]) => (
          <li key={to}><Link to={to}><span className="prac-t">{t}</span><span className="prac-d">{d}</span><span className="prac-a" aria-hidden>→</span></Link></li>
        ))}
      </ul>
      <ResearchBox compact />
    </div>
  );
}
