// O percurso: uma linha de lições por unidade, com a prova no fim.
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Glifo } from "../game/Glifo";
import { Icon, Sheet } from "../game/ui";
import { useGame } from "../game/useGame";
import { certificateStatus, courseProgress, currentNode, isLessonDone, lessonCrowned, lessonUnlocked } from "../lib/progress";
import { useApp } from "../state/AppState";
import { useTutorPageContext } from "../state/Tutor";
import type { CourseMeta } from "../types";
import { BASE_XP, dayRecord } from "../../shared/game";
import { MAX_TEST_MISTAKES } from "./Play";

/** Ondulação do caminho, em unidades de largura do passo. */
const WAVE = [0, 1, 1.6, 1, 0, -1, -1.6, -1];

/** Junta unidades seguidas da mesma etapa. */
function groupByStage(courses: CourseMeta[]) {
  const out: { name: string; units: CourseMeta[] }[] = [];
  for (const c of courses) {
    const last = out[out.length - 1];
    if (last?.name === c.stage) last.units.push(c);
    else out.push({ name: c.stage, units: [c] });
  }
  return out;
}

export default function Learn() {
  const { user, courses, progress } = useApp();
  const { state } = useGame();
  const nav = useNavigate();
  const { hash } = useLocation();
  const [open, setOpen] = useState<{ course: CourseMeta; idx: number } | null>(null);
  const hereRef = useRef<HTMLLIElement>(null);
  useTutorPageContext({ where: "Percurso" }, []);
  const here = useMemo(() => currentNode(progress, courses, user?.profile.recommendedStart), [progress, courses, user]);
  const today = dayRecord(progress);
  const stages = useMemo(() => groupByStage(courses), [courses]);

  useEffect(() => {
    const target = hash.startsWith("#unidade-") ? document.getElementById(hash.slice(1)) : hereRef.current;
    if (!target) return;
    const t = setTimeout(() => target.scrollIntoView({ block: hash ? "start" : "center" }), 30);
    return () => clearTimeout(t);
    // À entrada e quando o progresso acaba de carregar; depois, quem usa a app decide onde está.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hash, here?.course.id, here?.lesson?.id]);

  const sel = open && { ...open, lesson: open.course.lessons[open.idx] ?? null };
  const close = () => setOpen(null);

  return (
    <div className="path-page">
      <h1 className="sr-only">O teu percurso</h1>
      <div className="goal-strip">
        <div>
          <span>Objetivo de hoje</span>
          <b>{Math.min(today.xp, state.goal)}/{state.goal} XP</b>
        </div>
        <div className="goal-bar" role="progressbar" aria-label="Objetivo de hoje" aria-valuemin={0} aria-valuemax={state.goal} aria-valuenow={Math.min(today.xp, state.goal)}>
          <span style={{ width: `${Math.min(100, (100 * today.xp) / state.goal)}%` }} />
        </div>
        <label className="unit-jump">
          <span className="sr-only">Ir para a unidade</span>
          <select value="" onChange={(e) => document.getElementById(`unidade-${e.target.value}`)?.scrollIntoView({ block: "start" })}>
            <option value="">Unidades</option>
            {stages.map((s) => (
              <optgroup key={s.name} label={s.name}>
                {s.units.map((c) => <option key={c.id} value={c.id}>{courses.indexOf(c) + 1}. {c.title}</option>)}
              </optgroup>
            ))}
          </select>
        </label>
      </div>

      {courses.map((course, ci) => {
        const cp = courseProgress(progress, course);
        const allDone = cp.done === cp.total;
        const trophy = Boolean(progress.unit?.[course.id]?.trophy);
        const si = stages.findIndex((s) => s.units[0] === course);
        return (
          <Fragment key={course.id}>
          {si >= 0 && (
            <header className="stage-head">
              <p>Etapa {si + 1} de {stages.length}</p>
              <h2>{stages[si].name}</h2>
              <p>{stages[si].units.length} unidades · {stages[si].units.reduce((n, c) => n + c.lessons.length, 0)} lições</p>
            </header>
          )}
          <section id={`unidade-${course.id}`} className={`unit u${ci % 4}`} aria-labelledby={`t-${course.id}`}>
            <header className="unit-head">
              <div>
                <p>Unidade {ci + 1} · {course.language}</p>
                <h3 id={`t-${course.id}`}>{course.title}</h3>
                <p className="unit-n">{cp.done}/{cp.total} lições{certificateStatus(progress, course).earned && course.certificate ? " · certificado disponível" : ""}</p>
              </div>
              <Link to={`/cursos/${course.id}`} className="unit-guide">Guia</Link>
            </header>
            <ol className="trail">
              {course.lessons.map((l, i) => {
                const done = isLessonDone(progress, course.id, l.id);
                const isHere = here?.course.id === course.id && here.lesson?.id === l.id;
                const unlocked = lessonUnlocked(progress, course, i);
                const crowned = lessonCrowned(progress, course.id, l);
                return (
                  <li key={l.id} ref={isHere ? hereRef : undefined} style={{ "--x": WAVE[i % 8] } as React.CSSProperties} className={isHere ? "here" : ""}>
                    {isHere && <span className="here-tag" aria-hidden>{done || cp.done > 0 ? "Continuar" : "Começar"}</span>}
                    <button
                      className={`lnode ${done ? "done" : unlocked ? "open" : "locked"} ${crowned ? "crowned" : ""}`}
                      aria-label={`Lição ${i + 1}: ${l.title} — ${crowned ? "completa, com desafio de código" : done ? "completa" : unlocked ? "disponível" : "bloqueada"}`}
                      onClick={() => setOpen({ course, idx: i })}
                    >
                      {done ? <Icon name={crowned ? "codigo" : "certo"} size={30} /> : unlocked ? <span className="lnode-n">{i + 1}</span> : <Icon name="cadeado" size={26} />}
                    </button>
                    <span className="lnode-t" aria-hidden>{l.title}</span>
                    {isHere && <Glifo className={`here-glifo ${WAVE[i % 8] > 0 ? "left" : ""}`} size={84} mood={today.xp > 0 ? "festa" : "feliz"} />}
                  </li>
                );
              })}
              <li ref={here?.course.id === course.id && !here.lesson ? hereRef : undefined} style={{ "--x": WAVE[course.lessons.length % 8] } as React.CSSProperties} className={here?.course.id === course.id && !here.lesson ? "here" : ""}>
                {here?.course.id === course.id && !here.lesson && <span className="here-tag" aria-hidden>Prova</span>}
                <button
                  className={`lnode lnode-trophy ${trophy ? "done" : allDone ? "open" : "locked"}`}
                  aria-label={`Prova da unidade ${course.title} — ${trophy ? "conquistada" : allDone ? "disponível" : "bloqueada"}`}
                  onClick={() => setOpen({ course, idx: -1 })}
                >
                  <Icon name="trofeu" size={34} solid={trophy} />
                </button>
                <span className="lnode-t" aria-hidden>Prova da unidade</span>
              </li>
            </ol>
          </section>
          </Fragment>
        );
      })}

      <Sheet open={open !== null} onClose={close} label={sel?.lesson?.title ?? "Prova da unidade"}>
        {sel?.lesson && <LessonSheet course={sel.course} idx={sel.idx} go={(to) => { close(); nav(to); }} />}
        {sel && !sel.lesson && (
          <>
            <Icon name="trofeu" size={46} />
            <h2>Prova da unidade</h2>
            <p>12 exercícios de toda a unidade {sel.course.title}, com um máximo de {MAX_TEST_MISTAKES} erros.</p>
            {courseProgress(progress, sel.course).pct === 1 ? (
              <button className="btn btn-blue btn-block" onClick={() => { close(); nav(`/jogar/${sel.course.id}/prova`); }}>
                {progress.unit?.[sel.course.id]?.trophy ? `Repetir a prova (+${BASE_XP.practice} XP)` : `Fazer a prova (+${BASE_XP.trophy} XP e 30 cristais)`}
              </button>
            ) : (
              <p className="sheet-note"><Icon name="cadeado" size={18} /> Completa as lições da unidade para abrir a prova.</p>
            )}
          </>
        )}
      </Sheet>
    </div>
  );
}

function LessonSheet({ course, idx, go }: { course: CourseMeta; idx: number; go: (to: string) => void }) {
  const { progress } = useApp();
  const l = course.lessons[idx];
  const done = isLessonDone(progress, course.id, l.id);
  const unlocked = lessonUnlocked(progress, course, idx);
  const crowned = lessonCrowned(progress, course.id, l);
  const base = `${course.id}/${l.id}`;
  return (
    <>
      <p className="sheet-k">Lição {idx + 1} de {course.lessons.length}{l.method ? ` · ${l.method}` : ""}</p>
      <h2>{l.title}</h2>
      <p>{l.question}</p>
      {unlocked ? (
        <>
          <button className="btn btn-blue btn-block" onClick={() => go(`/jogar/${base}`)}>
            {done ? `Rever (+${BASE_XP.practice} XP e 1 vida)` : `Começar (+${BASE_XP.lesson} XP)`}
          </button>
          {done && (
            <button className="btn btn-primary btn-block" onClick={() => go(`/cursos/${base}?aba=aplicar`)}>
              {crowned ? "Rever o desafio de código" : `Desafio de código (+${BASE_XP.code} XP)`}
            </button>
          )}
        </>
      ) : (
        <>
          <p className="sheet-note"><Icon name="cadeado" size={18} /> Completa a lição anterior, ou mostra que já sabes: {MAX_TEST_MISTAKES} erros no máximo.</p>
          <button className="btn btn-blue btn-block" onClick={() => go(`/jogar/${base}?modo=saltar`)}>Fazer teste para saltar (+{BASE_XP.test} XP)</button>
        </>
      )}
      <button className="btn btn-ghost btn-block" onClick={() => go(`/cursos/${base}`)}>Ler o guia da lição</button>
    </>
  );
}
