// Lógica de conteúdos independente da origem dos ficheiros YAML: usada pelo servidor
// (lê content/ do disco) e pela versão estática (YAML incluído no bundle).
type Obj = Record<string, any>;

/** Junta a cada lição os seus exercícios curtos (content/micro). */
export function attachMicro(courses: Obj[], micros: Obj[]) {
  const byCourse = new Map(micros.map((m) => [m.course, m.lessons as Obj]));
  return courses.map((c) => ({
    ...c,
    lessons: (c.lessons ?? []).map((l: Obj) => ({ ...l, micro: byCourse.get(c.id)?.[l.id] ?? [] })),
  }));
}

export function summarizeCourses(courses: Obj[]) {
  return [...courses]
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
    .map(({ lessons, ...meta }) => ({
      ...meta,
      lessons: (lessons ?? []).map((l: Obj) => ({
        id: l.id,
        title: l.title,
        method: l.method,
        question: l.question,
        duration: l.duration,
        skills: l.skills ?? [],
        exerciseIds: (l.apply ?? []).map((e: Obj) => e.id),
      })),
    }));
}

export function summarizeProjects(projects: Obj[]) {
  return [...projects]
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
    .map(({ steps, ...meta }) => ({
      ...meta,
      stepIds: (steps ?? []).map((s: Obj) => s.id),
    }));
}

function dayOfYear(d: Date) {
  const start = Date.UTC(d.getUTCFullYear(), 0, 0);
  return Math.floor((d.getTime() - start) / 864e5);
}

export function pickChallenges({ daily, weekly }: { daily: Obj[]; weekly: Obj[] }, date = new Date()) {
  const doy = dayOfYear(date);
  const week = Math.floor(doy / 7);
  return {
    date: date.toISOString().slice(0, 10),
    week: `${date.getUTCFullYear()}-S${String(week).padStart(2, "0")}`,
    daily: daily.length ? daily[doy % daily.length] : null,
    weekly: weekly.length ? weekly[week % weekly.length] : null,
  };
}
