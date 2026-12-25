import { db, upsertProgress } from "./db.ts";
import { hashPassword } from "./auth.ts";

/** Cria uma conta de demonstração com algum progresso, para explorar a plataforma. */
export function seedDemo() {
  const email = "demo@humancode.app";
  const exists = db.prepare("SELECT id FROM users WHERE email = ?").get(email) as { id: number } | undefined;
  if (exists) return;
  const profile = {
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
  const info = db
    .prepare("INSERT INTO users (email, name, password_hash, profile) VALUES (?, ?, ?, ?)")
    .run(email, "Inês Demo", hashPassword("humancode"), JSON.stringify(profile));
  const id = Number(info.lastInsertRowid);
  const done = (lesson: string, exercises: string[]) => {
    for (const ex of exercises)
      upsertProgress(id, "exercise", `pensamento-computacional/${lesson}/${ex}`, { passed: true });
    upsertProgress(id, "lesson", `pensamento-computacional/${lesson}`, { status: "completed", completedAt: new Date().toISOString() });
  };
  done("o-que-e-programar", ["quiz-programar", "primeiro-print"]);
  done("pensar-como-programador", ["decompor", "ordem-passos"]);
  upsertProgress(id, "reflection", "pensamento-computacional/o-que-e-programar", {
    text: "Programar obriga-me a tornar explícitas decisões que normalmente ficam implícitas na minha análise.",
  });
  upsertProgress(id, "lesson", "pensamento-computacional/algoritmos", { status: "started" });
}
