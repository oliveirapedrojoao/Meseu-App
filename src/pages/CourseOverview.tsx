import { Link, useParams } from "react-router-dom";
import { useApp } from "../state/AppState";
import { certificateStatus, courseProgress, isLessonDone, lessonExercisesDone } from "../lib/progress";
import { ProgressRing } from "../components/ProgressRing";
import { useTutorPageContext } from "../state/Tutor";
import { SKILLS } from "../lib/progress";

export default function CourseOverview() {
  const { courseId } = useParams();
  const { courses, progress } = useApp();
  const course = courses.find((c) => c.id === courseId);
  useTutorPageContext({ where: `Curso ${course?.title ?? ""}`, courseTitle: course?.title }, [course?.id]);
  if (!course) return <div className="page"><h1>Curso não encontrado</h1><Link to="/cursos">Voltar à biblioteca</Link></div>;
  const cp = courseProgress(progress, course);
  const prereq = course.prerequisite ? courses.find((c) => c.id === course.prerequisite) : null;
  const cert = certificateStatus(progress, course);

  return (
    <div className="page course">
      <nav className="crumbs" aria-label="Localização"><Link to="/cursos">Cursos</Link> / <span>{course.title}</span></nav>
      <header className="course-head">
        <div>
          <p className="eyebrow">{course.stage} · {course.language} · {course.level} · cerca de {course.hours} h</p>
          <h1>{course.title}</h1>
          <p className="lead">{course.subtitle}</p>
          <p>{course.description}</p>
          {prereq && <p className="muted small">Recomendado depois de: <Link to={`/cursos/${prereq.id}`}>{prereq.title}</Link></p>}
        </div>
        <div className="course-ring">
          <ProgressRing value={cp.pct} size={110} stroke={9} />
          <p className="small muted">{cp.done} de {cp.total} lições</p>
          {course.certificate && (cert.earned
            ? <Link className="btn btn-primary btn-small" to={`/certificado/${course.id}`}>Ver certificado</Link>
            : cp.done === cp.total && <p className="small muted">Certificado: {cert.crowned}/{cert.total} lições com o código resolvido</p>)}
          <Link className="btn btn-blue btn-small" to={`/aprender#unidade-${course.id}`}>Ver no percurso</Link>
        </div>
      </header>
      <ol className="lesson-list">
        {course.lessons.map((l, i) => {
          const done = isLessonDone(progress, course.id, l.id);
          const started = progress.lesson?.[`${course.id}/${l.id}`]?.status === "started";
          const exDone = lessonExercisesDone(progress, course.id, l);
          return (
            <li key={l.id} className={`lesson-item ${done ? "done" : ""}`}>
              <span className="lesson-num" aria-hidden>{done ? "✓" : i + 1}</span>
              <div className="lesson-info">
                <Link to={`/cursos/${course.id}/${l.id}`} className="lesson-title">{l.title}</Link>
                {l.method && <span className="method-chip">{l.method}</span>}
                <p className="lesson-q">{l.question}</p>
                <p className="small muted">
                  {l.duration} min · {exDone}/{l.exerciseIds.length} atividades · {l.skills.map((s) => SKILLS[s]?.label).filter(Boolean).join(", ")}
                </p>
              </div>
              <Link className={`btn btn-small ${done ? "btn-ghost" : "btn-secondary"}`} to={`/cursos/${course.id}/${l.id}`}>
                {done ? "Rever" : started ? "Retomar" : "Abrir"}
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
