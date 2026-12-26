import type { CourseMeta, LessonSummary, ProgressMap, ProjectMeta, User } from "../types";
import { longestStreak, totalXp } from "../../shared/game";

export const SKILLS: Record<string, { label: string; description: string }> = {
  logica: { label: "Lógica computacional", description: "Algoritmos, condições, ciclos, funções" },
  dados: { label: "Dados e inquéritos", description: "Tabelas, limpeza, frequências, estatística" },
  texto: { label: "Análise de texto", description: "Normalização, contagens, codificação, concordâncias" },
  visualizacao: { label: "Visualização", description: "Gráficos honestos e legíveis" },
  metodo: { label: "Reflexão metodológica", description: "Pressupostos, limites, validação e ética" },
  arquivos: { label: "Bases de dados e arquivos", description: "Tabelas, consultas SQL, cruzamentos, redes" },
  edicao: { label: "Edição digital", description: "XML, TEI, metadados e XPath" },
  web: { label: "Interfaces web", description: "JavaScript, JSON, HTML acessível" },
  imagem: { label: "Imagem e reconhecimento", description: "OCR, HTR, visão computacional, análise visual" },
  modelacao: { label: "Modelação e IA", description: "Simulação, agentes, aprendizagem automática" },
  espaco: { label: "Espaço e mapas", description: "SIG histórico, georreferenciação, análise espacial" },
};

export const LEVELS = [
  { min: 0, name: "Iniciação", text: "Primeiros passos na literacia computacional." },
  { min: 3, name: "Exploração", text: "Já lês e modificas código com confiança." },
  { min: 8, name: "Prática", text: "Escreves programas para pequenos problemas de investigação." },
  { min: 14, name: "Autonomia", text: "Decompões perguntas de investigação em problemas computacionais." },
  { min: 17, name: "Investigação computacional", text: "Integras métodos computacionais com sentido crítico." },
];

export const lessonKey = (courseId: string, lessonId: string) => `${courseId}/${lessonId}`;
export const exerciseKey = (courseId: string, lessonId: string, exId: string) => `${courseId}/${lessonId}/${exId}`;

export function isLessonDone(p: ProgressMap, courseId: string, lessonId: string) {
  return p.lesson?.[lessonKey(courseId, lessonId)]?.status === "completed";
}

export function lessonExercisesDone(p: ProgressMap, courseId: string, lesson: { id: string; exerciseIds: string[] }) {
  return lesson.exerciseIds.filter((e) => p.exercise?.[exerciseKey(courseId, lesson.id, e)]?.passed).length;
}

export function courseProgress(p: ProgressMap, course: CourseMeta) {
  const done = course.lessons.filter((l) => isLessonDone(p, course.id, l.id)).length;
  return { done, total: course.lessons.length, pct: course.lessons.length ? done / course.lessons.length : 0 };
}

export function projectProgress(p: ProgressMap, project: ProjectMeta) {
  const ids = project.stepIds ?? [];
  const done = ids.filter((s) => p.project_step?.[`${project.id}/${s}`]?.passed).length;
  const completed = p.project?.[project.id]?.status === "completed";
  return { done, total: ids.length, completed, started: done > 0 || Boolean(p.project?.[project.id]) };
}

export function totalCompletedLessons(p: ProgressMap, courses: CourseMeta[]) {
  return courses.reduce((n, c) => n + courseProgress(p, c).done, 0);
}

export function computeLevel(p: ProgressMap, courses: CourseMeta[], projects: ProjectMeta[]) {
  let score = totalCompletedLessons(p, courses);
  score += projects.filter((pr) => p.project?.[pr.id]?.status === "completed").length;
  let level = LEVELS[0];
  for (const l of LEVELS) if (score >= l.min) level = l;
  const idx = LEVELS.indexOf(level);
  const next = LEVELS[idx + 1];
  return { ...level, score, next, toNext: next ? next.min - score : 0, index: idx };
}

export function computeSkills(p: ProgressMap, courses: CourseMeta[]) {
  const out: Record<string, { done: number; total: number; pct: number }> = {};
  for (const k of Object.keys(SKILLS)) out[k] = { done: 0, total: 0, pct: 0 };
  for (const c of courses)
    for (const l of c.lessons)
      for (const s of l.skills) {
        if (!out[s]) continue;
        out[s].total++;
        if (isLessonDone(p, c.id, l.id)) out[s].done++;
      }
  // As reflexões escritas também contam para a reflexão metodológica.
  const refl = Object.values(p.reflection ?? {}).filter((r) => (r.text as string)?.trim()).length;
  out.metodo.done = Math.min(out.metodo.total, out.metodo.done + Math.floor(refl / 2));
  for (const k of Object.keys(out)) out[k].pct = out[k].total ? out[k].done / out[k].total : 0;
  return out;
}

/** Uma lição abre quando a anterior está feita; a primeira de cada unidade está sempre aberta. */
export function lessonUnlocked(p: ProgressMap, course: CourseMeta, idx: number) {
  return idx === 0 || isLessonDone(p, course.id, course.lessons[idx].id) || isLessonDone(p, course.id, course.lessons[idx - 1].id);
}

/** Coroa: todas as atividades da lição resolvidas, incluindo o código escrito de raiz. */
export const lessonCrowned = (p: ProgressMap, courseId: string, lesson: LessonSummary) =>
  isLessonDone(p, courseId, lesson.id) && lessonExercisesDone(p, courseId, lesson) === lesson.exerciseIds.length;

/** O certificado exige todas as lições e todos os exercícios de código do curso. */
export function certificateStatus(p: ProgressMap, course: CourseMeta) {
  const crowned = course.lessons.filter((l) => lessonCrowned(p, course.id, l)).length;
  return { crowned, total: course.lessons.length, earned: crowned === course.lessons.length };
}

/** Onde continuar o percurso: a primeira lição por fazer da unidade em curso, ou a prova da unidade. */
export function currentNode(p: ProgressMap, courses: CourseMeta[], preferred?: string): { course: CourseMeta; lesson: LessonSummary | null } | null {
  const start = (p.game?.state?.course as string) ?? preferred;
  const ordered = [...courses].sort((a, b) => (a.id === start ? -1 : b.id === start ? 1 : a.order - b.order));
  for (const course of ordered) {
    const lesson = course.lessons.find((l) => !isLessonDone(p, course.id, l.id));
    if (lesson) return { course, lesson };
    if (!p.unit?.[course.id]?.trophy) return { course, lesson: null };
  }
  return null;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  earned: boolean;
}

export function computeAchievements(p: ProgressMap, courses: CourseMeta[], projects: ProjectMeta[], user: User | null) {
  const ev = (k: string) => (p.event?.[k]?.count as number) ?? 0;
  const anyPassed = Object.values(p.exercise ?? {}).some((e) => e.passed);
  const reflections = Object.values(p.reflection ?? {}).filter((r) => (r.text as string)?.trim()).length;
  const challenges = Object.values(p.challenge ?? {}).filter((c) => c.passed).length;
  const courseDone = (id: string) => {
    const c = courses.find((x) => x.id === id);
    return c ? courseProgress(p, c).done === c.lessons.length : false;
  };
  const best = longestStreak(p);
  const xp = totalXp(p);
  const trophies = Object.values(p.unit ?? {}).filter((u) => u.trophy).length;
  const perfect = Object.values(p.day ?? {}).some((d) => ((d.perfect as number) ?? 0) > 0);
  const list: Achievement[] = [
    { id: "serie-3", title: "Três dias seguidos", description: "Mantiveste a série durante três dias.", earned: best >= 3 },
    { id: "serie-7", title: "Uma semana inteira", description: "Mantiveste a série durante sete dias.", earned: best >= 7 },
    { id: "serie-30", title: "Um mês de código", description: "Mantiveste a série durante trinta dias.", earned: best >= 30 },
    { id: "perfeita", title: "Sem falhas", description: "Terminaste uma sessão sem erros.", earned: perfect },
    { id: "xp-500", title: "500 XP", description: "Somaste 500 pontos de experiência.", earned: xp >= 500 },
    { id: "xp-2500", title: "2500 XP", description: "Somaste 2500 pontos de experiência.", earned: xp >= 2500 },
    { id: "trofeu", title: "Primeiro troféu", description: "Passaste a prova de uma unidade.", earned: trophies >= 1 },
    { id: "diagnostico", title: "Ponto de partida", description: "Completaste o diagnóstico inicial.", earned: Boolean(user?.profile.onboarded) },
    { id: "primeira-linha", title: "Primeira linha", description: "Resolveste o teu primeiro exercício.", earned: anyPassed },
    { id: "reflexao", title: "Pensamento crítico", description: "Escreveste a tua primeira reflexão metodológica.", earned: reflections >= 1 },
    { id: "reflexao-5", title: "Diário metodológico", description: "Escreveste cinco reflexões.", earned: reflections >= 5 },
    { id: "pergunta", title: "Começar pela pergunta", description: "Transformaste uma pergunta de investigação num percurso.", earned: ev("recommend") > 0 },
    { id: "tutor", title: "Em diálogo", description: "Conversaste com o tutor.", earned: ev("tutor_explain") + ev("tutor_help") + ev("tutor_fix") > 0 },
    { id: "erros", title: "Ler os erros", description: "Usaste o modo “Corrige comigo”.", earned: ev("tutor_fix") > 0 },
    { id: "constancia", title: "Constância", description: "Resolveste três desafios.", earned: challenges >= 3 },
    { id: "curso-pc", title: "Pensamento Computacional", description: "Concluíste o percurso de Pensamento Computacional.", earned: courseDone("pensamento-computacional") },
    { id: "curso-py", title: "Python para CSH", description: "Concluíste o curso de Python para Ciências Sociais e Humanidades.", earned: courseDone("python-csh") },
    {
      id: "projeto",
      title: "Investigação aplicada",
      description: "Concluíste um projeto de investigação.",
      earned: projects.some((pr) => p.project?.[pr.id]?.status === "completed"),
    },
  ];
  return list;
}
