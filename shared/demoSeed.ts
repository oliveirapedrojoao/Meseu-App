import { addDays, dayKey } from "./game.ts";

// Conta de demonstração: perfil e progresso iniciais (servidor e versão estática).
export const DEMO_EMAIL = "demo@humancode.app";
export const DEMO_PASSWORD = "humancode";
export const DEMO_NAME = "Inês Demo";

export const DEMO_PROFILE = {
  onboarded: true,
  area: "Sociologia",
  role: "Investigador/a",
  experience: "none",
  mathComfort: 2,
  interests: ["texto", "inqueritos"],
  goal: "Analisar respostas abertas de um inquérito sobre habitação",
  diagnosticScore: 2,
  recommendedStart: "pensamento-computacional",
  level: "Iniciação",
};

export function demoProgress(now = new Date().toISOString()) {
  const entries: { kind: string; key: string; data: Record<string, unknown> }[] = [];
  const done = (lesson: string, exercises: string[]) => {
    for (const ex of exercises)
      entries.push({ kind: "exercise", key: `pensamento-computacional/${lesson}/${ex}`, data: { passed: true } });
    entries.push({ kind: "lesson", key: `pensamento-computacional/${lesson}`, data: { status: "completed", completedAt: now } });
  };
  done("o-que-e-programar", ["quiz-programar", "primeiro-print"]);
  done("pensar-como-programador", ["decompor", "ordem-passos"]);
  entries.push({
    kind: "reflection",
    key: "pensamento-computacional/o-que-e-programar",
    data: { text: "Programar obriga-me a tornar explícitas decisões que normalmente ficam implícitas na minha análise." },
  });
  entries.push({ kind: "lesson", key: "pensamento-computacional/algoritmos", data: { status: "started" } });
  // Jogo: uma série de quatro dias (hoje por fazer), XP e dois exercícios para rever.
  const today = dayKey(new Date(now));
  [35, 20, 45, 30, 0, 15, 40].forEach((xp, i) => {
    if (xp)
      entries.push({
        kind: "day",
        key: addDays(today, -1 - (i > 3 ? i + 1 : i)),
        data: { xp, lessons: Math.ceil(xp / 20), perfect: xp > 30 ? 1 : 0, correct: xp / 2, practice: 1, code: 0, combo: 6, claimed: [] },
      });
  });
  entries.push({ kind: "game", key: "state", data: { gems: 140, freezes: 1, goal: 30, course: "pensamento-computacional" } });
  entries.push({
    kind: "srs",
    key: "pensamento-computacional/o-que-e-programar",
    data: { items: { m2: { b: 0, d: today }, m3: { b: 1, d: today }, m4: { b: 1, d: today } } },
  });
  return entries;
}
