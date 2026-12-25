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
  return entries;
}
