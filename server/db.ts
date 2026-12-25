import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dbPath = process.env.HUMANCODE_DB ?? join(root, "data", "humancode.db");
if (dbPath !== ":memory:") mkdirSync(dirname(dbPath), { recursive: true });

export const db = new DatabaseSync(dbPath);
db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    profile TEXT NOT NULL DEFAULT '{}',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS sessions (
    token TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    expires_at TEXT NOT NULL
  );
  -- Progresso genérico: exercícios, lições, reflexões, passos de projeto, desafios, eventos.
  CREATE TABLE IF NOT EXISTS progress (
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    kind TEXT NOT NULL,
    key TEXT NOT NULL,
    data TEXT NOT NULL DEFAULT '{}',
    updated_at TEXT NOT NULL DEFAULT (datetime('now')),
    PRIMARY KEY (user_id, kind, key)
  );
`);

export interface UserRow {
  id: number;
  email: string;
  name: string;
  password_hash: string;
  profile: string;
  created_at: string;
}

export function publicUser(u: UserRow) {
  return {
    id: u.id,
    email: u.email,
    name: u.name,
    profile: JSON.parse(u.profile || "{}"),
    createdAt: u.created_at,
  };
}

export function getProgress(userId: number) {
  const rows = db
    .prepare("SELECT kind, key, data, updated_at FROM progress WHERE user_id = ?")
    .all(userId) as { kind: string; key: string; data: string; updated_at: string }[];
  const out: Record<string, Record<string, unknown>> = {};
  for (const r of rows) {
    out[r.kind] ??= {};
    out[r.kind][r.key] = { ...JSON.parse(r.data), updatedAt: r.updated_at };
  }
  return out;
}

export function upsertProgress(userId: number, kind: string, key: string, data: object, merge = true) {
  let final = data;
  if (merge) {
    const prev = db
      .prepare("SELECT data FROM progress WHERE user_id = ? AND kind = ? AND key = ?")
      .get(userId, kind, key) as { data: string } | undefined;
    if (prev) final = { ...JSON.parse(prev.data), ...data };
  }
  db.prepare(
    `INSERT INTO progress (user_id, kind, key, data, updated_at) VALUES (?, ?, ?, ?, datetime('now'))
     ON CONFLICT(user_id, kind, key) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at`
  ).run(userId, kind, key, JSON.stringify(final));
  return final;
}

export function bumpCounter(userId: number, name: string) {
  const prev = db
    .prepare("SELECT data FROM progress WHERE user_id = ? AND kind = 'event' AND key = ?")
    .get(userId, name) as { data: string } | undefined;
  const count = (prev ? (JSON.parse(prev.data).count as number) : 0) + 1;
  upsertProgress(userId, "event", name, { count }, false);
  return count;
}
