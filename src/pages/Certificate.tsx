import { Link, useParams } from "react-router-dom";
import { useApp } from "../state/AppState";
import { courseProgress } from "../lib/progress";
import { Logo } from "../components/Logo";

export default function Certificate() {
  const { courseId } = useParams();
  const { user, courses, progress } = useApp();
  const course = courses.find((c) => c.id === courseId);
  if (!user || !course) return <div className="page"><p>Certificado indisponível.</p></div>;
  const cp = courseProgress(progress, course);
  if (cp.done < cp.total)
    return (
      <div className="page">
        <h1>Certificado ainda não disponível</h1>
        <p>Concluíste {cp.done} de {cp.total} lições de {course.title}.</p>
        <Link to={`/cursos/${course.id}`} className="btn btn-primary">Continuar o curso</Link>
      </div>
    );
  const dates = course.lessons.map((l) => progress.lesson?.[`${course.id}/${l.id}`]?.completedAt as string).filter(Boolean).sort();
  const date = dates.length ? new Date(dates[dates.length - 1]) : new Date();
  return (
    <div className="page certificate-page">
      <div className="certificate">
        <Logo />
        <p className="cert-kicker">Certificado de conclusão</p>
        <p>Certifica-se que</p>
        <p className="cert-name">{user.name}</p>
        <p>concluiu o percurso</p>
        <p className="cert-course">{course.title}</p>
        <p className="cert-desc">{course.subtitle} — {course.lessons.length} lições, cerca de {course.hours} horas de trabalho, com exercícios práticos e reflexão metodológica.</p>
        <p className="cert-date">{date.toLocaleDateString("pt-PT", { day: "numeric", month: "long", year: "numeric" })}</p>
        <p className="cert-sign">HumanCode — Programming for the Human Sciences</p>
      </div>
      <div className="cert-actions no-print">
        <button className="btn btn-primary" onClick={() => window.print()}>Imprimir / guardar em PDF</button>
        <Link className="btn btn-ghost" to="/perfil">Voltar ao perfil</Link>
      </div>
    </div>
  );
}
