// Prepara as sessões: lição, revisão de lição, teste para saltar, prova da unidade e prática.
import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useParams, useSearchParams } from "react-router-dom";
import { api } from "../api";
import { usePythonStatus } from "../components/usePythonStatus";
import { Session, type Outcome } from "../game/Session";
import { useGame } from "../game/useGame";
import { exerciseKey, isLessonDone, lessonKey, lessonUnlocked } from "../lib/progress";
import { useApp } from "../state/AppState";
import type { Course } from "../types";
import { dueSteps, mistakeSteps } from "../../shared/game";
import { isQuestion, lessonSteps, shuffle, type Step } from "../../shared/micro";

const TEST_SIZE = 12;
const PRACTICE_SIZE = 12;
export const MAX_TEST_MISTAKES = 3;

/** Escolhe perguntas repartidas por igual pelas lições dadas. */
function pickAcross(course: Course, lessonIds: string[], n: number): Step[] {
  const pools = lessonIds.map((id) => shuffle(lessonSteps(course.id, course.lessons.find((l) => l.id === id)!, course).filter(isQuestion)));
  const out: Step[] = [];
  for (let i = 0; out.length < n && pools.some((p) => p.length > i); i++) for (const p of pools) if (p[i] && out.length < n) out.push(p[i]);
  return shuffle(out);
}

const Loading = () => <div className="play play-end"><p className="muted">A preparar a sessão…</p></div>;

export function PlayLesson() {
  const { courseId = "", lessonId = "" } = useParams();
  const [params] = useSearchParams();
  const { progress, courses, saveProgress } = useApp();
  const { finish, review } = useGame();
  const [course, setCourse] = useState<Course | null>(null);
  const [error, setError] = useState("");
  const meta = courses.find((c) => c.id === courseId);
  const trophy = lessonId === "prova";
  const jump = params.get("modo") === "saltar";

  // O tipo de sessão fica decidido à entrada: guardar o progresso no fim não o pode mudar.
  const [plan] = useState(() => {
    if (!meta) return null;
    const idx = meta.lessons.findIndex((l) => l.id === lessonId);
    if (!trophy && idx < 0) return null;
    const pending = meta.lessons.slice(0, Math.max(0, idx)).filter((l) => !isLessonDone(progress, courseId, l.id)).map((l) => l.id);
    if (trophy) return { kind: "trophy" as const, lessons: meta.lessons.map((l) => l.id), open: meta.lessons.every((l) => isLessonDone(progress, courseId, l.id)) };
    if (jump) return { kind: "test" as const, lessons: pending, open: pending.length > 0 };
    return { kind: isLessonDone(progress, courseId, lessonId) ? ("practice" as const) : ("lesson" as const), lessons: [lessonId], open: lessonUnlocked(progress, meta, idx) };
  });

  useEffect(() => {
    api.course(courseId).then(setCourse).catch((e) => setError((e as Error).message));
  }, [courseId]);
  usePythonStatus(Boolean(course), course?.lessons.find((l) => l.id === lessonId)?.runtime ?? course?.runtime ?? "python");

  const steps = useMemo(() => {
    if (!course || !plan) return null;
    if (plan.kind === "trophy" || plan.kind === "test") return pickAcross(course, plan.lessons, TEST_SIZE);
    const all = lessonSteps(courseId, course.lessons.find((l) => l.id === lessonId)!, course);
    return plan.kind === "practice" ? shuffle(all.filter(isQuestion)) : all;
  }, [course, plan, courseId, lessonId]);

  if (error) return <div className="play play-end"><h1>Não foi possível abrir a lição</h1><p>{error}</p><Link className="btn btn-primary" to="/aprender">Voltar ao percurso</Link></div>;
  if (!plan || !plan.open) return <Navigate to="/aprender" replace />;
  if (!steps || !course) return <Loading />;

  const lesson = course.lessons.find((l) => l.id === lessonId);
  const complete = (id: string, extra: object = {}) =>
    saveProgress("lesson", lessonKey(courseId, id), { status: "completed", completedAt: new Date().toISOString(), ...extra });

  const onFinish = (o: Outcome) => {
    review(o.results);
    // As perguntas da secção "Aplicar" respondidas aqui contam como resolvidas na lição completa.
    for (const s of steps) if (s.exerciseId && plan.kind !== "test") saveProgress("exercise", exerciseKey(courseId, s.id.split("/")[1], s.exerciseId), { passed: true });
    if (plan.kind === "lesson") complete(lessonId);
    if (plan.kind === "test") for (const id of plan.lessons) complete(id, { skipped: true });
    const first = !progress.unit?.[courseId]?.trophy;
    if (plan.kind === "trophy") saveProgress("unit", courseId, { trophy: true, at: new Date().toISOString() });
    const kind = plan.kind === "trophy" && !first ? "practice" : plan.kind;
    return finish({ kind, ...o }, { course: courseId, heart: plan.kind === "practice", gems: plan.kind === "trophy" && first ? 30 : 0 });
  };
  const code = lesson?.apply.some((e) => e.type === "code" && !progress.exercise?.[exerciseKey(courseId, lessonId, e.id)]?.passed);
  const testing = plan.kind === "trophy" || plan.kind === "test";

  return (
    <Session
      steps={steps}
      title={trophy ? `Prova: ${course.title}` : plan.kind === "test" ? `Teste até «${lesson?.title}»` : lesson!.title}
      useHearts={plan.kind === "lesson"}
      maxMistakes={testing ? MAX_TEST_MISTAKES : undefined}
      onFinish={onFinish}
      doneTitle={trophy ? "Unidade conquistada!" : plan.kind === "test" ? "Passaste no teste!" : plan.kind === "practice" ? "Revisão feita!" : "Lição completa!"}
      extra={!testing && code ? <Link className="btn btn-secondary btn-large" to={`/cursos/${courseId}/${lessonId}?aba=aplicar`} replace>Desafio de código (+20 XP)</Link> : undefined}
    />
  );
}

export function PlayPractice() {
  const [params] = useSearchParams();
  const mode = params.get("modo") ?? "misto";
  const { progress, courses } = useApp();
  const { finish, review } = useGame();
  const [steps, setSteps] = useState<Step[] | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      const loaded = new Map<string, Course>();
      const load = async (id: string) => {
        if (!loaded.has(id)) loaded.set(id, await api.course(id));
        return loaded.get(id)!;
      };
      let out: Step[] = [];
      if (mode === "misto") {
        const done = shuffle(courses.flatMap((c) => c.lessons.filter((l) => isLessonDone(progress, c.id, l.id)).map((l) => [c.id, l.id] as const))).slice(0, 6);
        const pools: Step[][] = [];
        for (const [cid, lid] of done) pools.push(pickAcross(await load(cid), [lid], PRACTICE_SIZE));
        for (let i = 0; out.length < PRACTICE_SIZE && pools.some((p) => p.length > i); i++) for (const p of pools) if (p[i] && out.length < PRACTICE_SIZE) out.push(p[i]);
      } else {
        const wanted = (mode === "erros" ? mistakeSteps(progress) : dueSteps(progress)).map((x) => x.id);
        for (const id of wanted) {
          if (out.length >= PRACTICE_SIZE) break;
          const [cid, lid] = id.split("/");
          const course = await load(cid).catch(() => null);
          const lesson = course?.lessons.find((l) => l.id === lid);
          const step = lesson && lessonSteps(cid, lesson, course!).find((s) => s.id === id);
          if (step && isQuestion(step)) out.push(step);
        }
        out = shuffle(out);
      }
      if (alive) setSteps(out);
    })();
    return () => {
      alive = false;
    };
    // Os exercícios escolhem-se uma vez, à entrada.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  if (!steps) return <Loading />;
  if (!steps.length) return <Navigate to="/praticar" replace />;
  return (
    <Session
      steps={steps}
      title={mode === "erros" ? "Rever os erros" : mode === "revisao" ? "Revisão do dia" : "Treino misto"}
      doneTitle="Boa prática!"
      onFinish={(o) => {
        review(o.results);
        return finish({ kind: "practice", ...o }, { heart: true });
      }}
    />
  );
}
