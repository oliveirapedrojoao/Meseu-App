import { db, upsertProgress } from "./db.ts";
import { hashPassword } from "./auth.ts";
import { DEMO_EMAIL, DEMO_NAME, DEMO_PASSWORD, DEMO_PROFILE, demoProgress } from "../shared/demoSeed.ts";

/** Cria uma conta de demonstração com algum progresso, para explorar a plataforma. */
export function seedDemo() {
  const exists = db.prepare("SELECT id FROM users WHERE email = ?").get(DEMO_EMAIL) as { id: number } | undefined;
  if (exists) return;
  const info = db
    .prepare("INSERT INTO users (email, name, password_hash, profile) VALUES (?, ?, ?, ?)")
    .run(DEMO_EMAIL, DEMO_NAME, hashPassword(DEMO_PASSWORD), JSON.stringify(DEMO_PROFILE));
  const id = Number(info.lastInsertRowid);
  for (const e of demoProgress()) upsertProgress(id, e.kind, e.key, e.data);
}
