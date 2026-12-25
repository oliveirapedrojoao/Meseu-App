import type { CourseMeta, ProgressMap, ProjectMeta, User } from "../types";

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

/** Próxima lição a fazer: uma iniciada e não concluída, ou a primeira por fazer. */
export function nextLesson(p: ProgressMap, courses: CourseMeta[], preferredCourse?: string) {
  const ordered = [...courses].sort((a, b) =>
    a.id === preferredCourse ? -1 : b.id === preferredCourse ? 1 : a.order - b.order
  );
  for (const c of ordered)
    for (const l of c.lessons)
      if (p.lesson?.[lessonKey(c.id, l.id)]?.status === "started") return { course: c, lesson: l };
  for (const c of ordered)
    for (const l of c.lessons) if (!isLessonDone(p, c.id, l.id)) return { course: c, lesson: l };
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
  const list: Achievement[] = [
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

export function greeting(date = new Date()) {
  const h = date.getHours();
  return h < 6 ? "Boa noite" : h < 13 ? "Bom dia" : h < 20 ? "Boa tarde" : "Boa noite";
}
