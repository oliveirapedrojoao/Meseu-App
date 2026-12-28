import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { api } from "../api";
import type { Course, Exercise } from "../types";
import { useApp } from "../state/AppState";
import { useTutorPageContext } from "../state/Tutor";
import { exerciseKey, lessonKey, SKILLS } from "../lib/progress";
import { InlineMarkdown, Markdown } from "../components/Markdown";
import { Callout } from "../components/Callout";
import { Animation } from "../components/Animation";
import { RunnableCode } from "../components/RunnableCode";
import { CodeEditor } from "../components/CodeEditor";
import { Quiz } from "../components/Quiz";
import { OrderExercise } from "../components/OrderExercise";
import { CodeExerciseView } from "../components/CodeExerciseView";
import { Reflection } from "../components/Reflection";
import { usePythonStatus } from "../components/usePythonStatus";
import { mergeSpec } from "../lib/runtime";
import { Deepen } from "../components/Deepen";
import { useGame } from "../game/useGame";

const TABS = [
  { id: "aprender", label: "Aprender", letter: "A" },
  { id: "experimentar", label: "Experimentar", letter: "B" },
  { id: "aplicar", label: "Aplicar", letter: "C" },
  { id: "aprofundar", label: "Aprofundar", letter: "D" },
] as const;
type Tab = (typeof TABS)[number]["id"];

export default function Lesson() {
  const { courseId = "", lessonId = "" } = useParams();
  const [params, setParams] = useSearchParams();
  const { progress, saveProgress } = useApp();
  const game = useGame();
  const [course, setCourse] = useState<Course | null>(null);
  const [error, setError] = useState("");
  const tab = (params.get("aba") as Tab) || "aprender";
  const setTab = (t: Tab) => {
    setParams(t === "aprender" ? {} : { aba: t }, { replace: true });
    document.getElementById("lesson-tabs")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    setCourse(null);
    api.course(courseId).then(setCourse).catch((e) => setError(e.message));
  }, [courseId]);

  const idx = course?.lessons.findIndex((l) => l.id === lessonId) ?? -1;
  const lesson = course && idx >= 0 ? course.lessons[idx] : null;
  const prev = course && idx > 0 ? course.lessons[idx - 1] : null;
  const next = course && idx >= 0 && idx < course.lessons.length - 1 ? course.lessons[idx + 1] : null;
  // Em ecrãs estreitos a barra de separadores desliza: o separador aberto fica sempre à vista.
  const ready = Boolean(lesson);
  useEffect(() => {
    const bar = document.getElementById("lesson-tabs");
    const open = document.getElementById(`tab-${tab}`);
    if (bar && open) bar.scrollLeft = open.offsetLeft - (bar.clientWidth - open.offsetWidth) / 2;
  }, [tab, ready]);
  const baseSpec = mergeSpec(course, lesson);
  usePythonStatus(Boolean(course), baseSpec.runtime ?? "python"); // aquece o ambiente em segundo plano
  const lk = lessonKey(courseId, lessonId);
  const status = progress.lesson?.[lk]?.status;

  useTutorPageContext(
    lesson ? { where: `Lição: ${lesson.title}`, courseTitle: course?.title, lessonTitle: lesson.title, lessonQuestion: lesson.question } : {},
    [lesson?.id]
  );

  // Marca a lição como iniciada.
  useEffect(() => {
    if (lesson && !status) saveProgress("lesson", lk, { status: "started" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson?.id]);

  const passed = useCallback((ex: Exercise) => Boolean(progress.exercise?.[exerciseKey(courseId, lessonId, ex.id)]?.passed), [progress, courseId, lessonId]);
  const allPassed = lesson ? lesson.apply.every(passed) : false;
  const nPassed = lesson ? lesson.apply.filter(passed).length : 0;

  // Conclui a lição automaticamente quando todas as atividades estão resolvidas.
  const completing = useRef(false);
  useEffect(() => {
    if (lesson && allPassed && status !== "completed" && !completing.current) {
      completing.current = true;
      saveProgress("lesson", lk, { status: "completed", completedAt: new Date().toISOString() }).finally(() => (completing.current = false));
    }
  }, [allPassed, status, lesson, lk, saveProgress]);

  const markPassed = useCallback(
    (ex: Exercise, extra: Record<string, unknown> = {}) => saveProgress("exercise", exerciseKey(courseId, lessonId, ex.id), { passed: true, ...extra }),
    [saveProgress, courseId, lessonId]
  );

  const tabCounts = useMemo(() => ({ aplicar: lesson ? `${nPassed}/${lesson.apply.length}` : "" }), [lesson, nPassed]);

  if (error) return <div className="page"><h1>Erro</h1><p>{error}</p></div>;
  if (!course) return <div className="page"><p className="muted">A carregar a lição…</p></div>;
  if (!lesson) return <div className="page"><h1>Lição não encontrada</h1><Link to={`/cursos/${courseId}`}>Voltar ao curso</Link></div>;

  return (
    <div className="page lesson">
      <nav className="crumbs" aria-label="Localização">
        <Link to="/aprender">Percurso</Link> / <Link to={`/cursos/${course.id}`}>{course.title}</Link> / <span>Lição {idx + 1}</span>
      </nav>
      <header className="lesson-head">
        <p className="eyebrow">Lição {idx + 1} de {course.lessons.length} · {lesson.duration} min · {lesson.skills.map((s) => SKILLS[s]?.label).join(" · ")}</p>
        <h1>{lesson.title}</h1>
        {lesson.method && <p className="method-tag"><span>Metodologia</span>{lesson.method}</p>}
        <blockquote className="research-question">
          <span className="rq-label">Pergunta de investigação</span>
          {lesson.question}
        </blockquote>
        {lesson.intro && <InlineMarkdown as="p" className="lead" text={lesson.intro} />}
        <section className="objectives" aria-labelledby="objetivos">
          <h2 id="objetivos">No fim, consegues</h2>
          <ul>{lesson.objectives.map((o) => <InlineMarkdown key={o} as="li" text={o} />)}</ul>
        </section>
        {status === "completed" && <p className="ok-text">✓ Lição concluída</p>}
        <p><Link className="btn btn-blue btn-small" to={`/jogar/${course.id}/${lesson.id}`}>{status === "completed" ? "Rever em exercícios curtos" : "Fazer em exercícios curtos"} →</Link></p>
      </header>

      <div className="tabs" role="tablist" id="lesson-tabs" aria-label="Áreas da lição">
        {TABS.map((t, i) => (
          <button
            key={t.id}
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls={`panel-${t.id}`}
            tabIndex={tab === t.id ? 0 : -1}
            className={`tab ${tab === t.id ? "active" : ""}`}
            onClick={() => setTab(t.id)}
            onKeyDown={(e) => {
              const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
              if (!step) return;
              const to = TABS[(i + step + TABS.length) % TABS.length].id;
              setTab(to);
              document.getElementById(`tab-${to}`)?.focus();
            }}
          >
            <span className="tab-letter">{t.letter}</span> {t.label}
            {t.id === "aplicar" && <span className="tab-count">{tabCounts.aplicar}</span>}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className="tabpanel">
        {tab === "aprender" && (
          <div className="learn">
            {lesson.learn.map((b, i) => {
              if (b.type === "text") return <Markdown key={i} text={b.md} />;
              if (b.type === "callout") return <Callout key={i} variant={b.variant} title={b.title} md={b.md} />;
              if (b.type === "animation") return <Animation key={i} title={b.title} code={b.code} frames={b.frames} />;
              if (b.type === "code")
                return b.runnable ? (
                  <RunnableCode key={i} initialCode={b.code} caption={b.caption} spec={mergeSpec(baseSpec, b)} />
                ) : (
                  <div key={i}><CodeEditor value={b.code} readOnly minHeight="40px" runtime={mergeSpec(baseSpec, b).runtime} />{b.caption && <p className="caption">{b.caption}</p>}</div>
                );
              return null;
            })}
            <div className="tab-next">
              <button className="btn btn-primary" onClick={() => setTab(lesson.experiment ? "experimentar" : "aplicar")}>
                Continuar para {lesson.experiment ? "Experimentar" : "Aplicar"} →
              </button>
            </div>
          </div>
        )}

        {tab === "experimentar" && lesson.experiment && (
          <div className="experiment">
            <Markdown text={lesson.experiment.md} />
            <RunnableCode initialCode={lesson.experiment.code} layout="split" minHeight="260px" spec={mergeSpec(baseSpec, lesson.experiment)} />
            {lesson.experiment.suggestions && (
              <div className="suggestions">
                <p className="exercise-kicker">Experimenta</p>
                <ul>{lesson.experiment.suggestions.map((s) => <li key={s}><Markdown text={s} /></li>)}</ul>
              </div>
            )}
            <div className="tab-next">
              <button className="btn btn-primary" onClick={() => setTab("aplicar")}>Continuar para Aplicar →</button>
            </div>
          </div>
        )}

        {tab === "aplicar" && (
          <div className="apply">
            {lesson.apply.map((ex) => {
              const p = passed(ex);
              if (ex.type === "quiz") return <Quiz key={ex.id} ex={ex} passed={p} onPass={() => markPassed(ex)} />;
              if (ex.type === "order") return <OrderExercise key={ex.id} ex={ex} passed={p} onPass={() => markPassed(ex)} />;
              const saved = progress.exercise?.[exerciseKey(courseId, lessonId, ex.id)];
              return (
                <CodeExerciseView
                  key={ex.id}
                  title={ex.title}
                  prompt={ex.prompt}
                  starter={ex.starter ?? ""}
                  tests={ex.tests}
                  hints={ex.hints}
                  solution={ex.solution}
                  spec={mergeSpec(baseSpec, ex)}
                  savedCode={saved?.code as string | undefined}
                  passed={p}
                  onResult={(ok, code) => {
                    if (ok) {
                      markPassed(ex, { code });
                      if (!p) game.codeSolved();
                    } else saveProgress("exercise", exerciseKey(courseId, lessonId, ex.id), { code, attempts: ((saved?.attempts as number) ?? 0) + 1 });
                  }}
                />
              );
            })}
            {lesson.reflection && (
              <Reflection
                question={lesson.reflection.question}
                prompts={lesson.reflection.prompts}
                saved={progress.reflection?.[lk]?.text as string | undefined}
                onSave={(text) => saveProgress("reflection", lk, { text, lesson: lesson.title, course: course.title })}
              />
            )}
            <div className={`completion ${allPassed ? "done" : ""}`}>
              {allPassed ? (
                <>
                  <p className="completion-title">Lição concluída.</p>
                  <p>Resolveste todas as atividades. {lesson.reflection && !progress.reflection?.[lk]?.text ? "Antes de avançar, considera escrever a tua reflexão — é aí que o código encontra o método." : ""}</p>
                </>
              ) : (
                <p>Resolve as {lesson.apply.length} atividades para concluir a lição ({nPassed} feitas).</p>
              )}
            </div>
            <div className="tab-next">
              <button className="btn btn-secondary" onClick={() => setTab("aprofundar")}>Aprofundar: teoria, debates e bibliografia →</button>
            </div>
          </div>
        )}

        {tab === "aprofundar" && <Deepen courseId={courseId} lesson={lesson} baseSpec={baseSpec} />}
      </div>

      {lesson.readings && tab !== "aprofundar" && (
        <section className="readings" aria-labelledby="leituras">
          <h2 id="leituras">Para continuar a ler</h2>
          <ul>{lesson.readings.map((r) => <InlineMarkdown key={r} as="li" text={r} />)}</ul>
        </section>
      )}

      <nav className="lesson-nav" aria-label="Navegação entre lições">
        {prev ? <Link to={`/cursos/${course.id}/${prev.id}`} className="btn btn-ghost">← {prev.title}</Link> : <span />}
        {next ? (
          <Link to={`/cursos/${course.id}/${next.id}`} className={`btn ${allPassed ? "btn-primary" : "btn-ghost"}`}>{next.title} →</Link>
        ) : (
          <Link to={`/cursos/${course.id}`} className="btn btn-ghost">Voltar ao curso</Link>
        )}
      </nav>
    </div>
  );
}
