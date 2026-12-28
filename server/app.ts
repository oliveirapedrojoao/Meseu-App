import express, { type Request, type Response } from "express";
import cookieParser from "cookie-parser";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { db, publicUser, getProgress, upsertProgress, bumpCounter, type UserRow } from "./db.ts";
import { createSession, destroySession, hashPassword, requireAuth, verifyPassword, userFromRequest } from "./auth.ts";
import { listCourses, getCourse, listProjects, getProject, challengesFor, getCatalog, getDeepening, getBibliography } from "./content.ts";
import { recommend } from "./recommend.ts";
import { aiEnabled, streamTutor, type TutorRequest } from "./tutor.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const KEY_RE = /^[\w\-:./]{1,200}$/;
const KINDS = new Set(["exercise", "lesson", "reflection", "project_step", "project", "challenge", "playground", "game", "day", "srs", "unit"]);

export function createApp() {
  const app = express();
  app.disable("x-powered-by");
  app.use(express.json({ limit: "512kb" }));
  app.use(cookieParser());

  const api = express.Router();

  api.get("/config", (_req, res) => {
    res.json({ aiEnabled: aiEnabled() });
  });

  // ---------- Autenticação ----------
  api.post("/auth/register", (req, res) => {
    const { name, email, password } = req.body ?? {};
    if (typeof name !== "string" || name.trim().length < 2)
      return void res.status(400).json({ error: "Indica o teu nome (pelo menos 2 caracteres)." });
    if (typeof email !== "string" || !EMAIL_RE.test(email))
      return void res.status(400).json({ error: "Indica um email válido." });
    if (typeof password !== "string" || password.length < 8)
      return void res.status(400).json({ error: "A palavra-passe deve ter pelo menos 8 caracteres." });
    const exists = db.prepare("SELECT id FROM users WHERE email = ?").get(email.toLowerCase());
    if (exists) return void res.status(409).json({ error: "Já existe uma conta com este email." });
    const info = db
      .prepare("INSERT INTO users (email, name, password_hash) VALUES (?, ?, ?)")
      .run(email.toLowerCase(), name.trim(), hashPassword(password));
    const user = db.prepare("SELECT * FROM users WHERE id = ?").get(info.lastInsertRowid) as unknown as UserRow;
    createSession(res, user.id);
    res.status(201).json({ user: publicUser(user) });
  });

  api.post("/auth/login", (req, res) => {
    const { email, password } = req.body ?? {};
    const user = db
      .prepare("SELECT * FROM users WHERE email = ?")
      .get(String(email ?? "").toLowerCase()) as UserRow | undefined;
    if (!user || !verifyPassword(String(password ?? ""), user.password_hash))
      return void res.status(401).json({ error: "Email ou palavra-passe incorretos." });
    createSession(res, user.id);
    res.json({ user: publicUser(user) });
  });

  api.post("/auth/logout", (req, res) => {
    destroySession(req, res);
    res.json({ ok: true });
  });

  // Apagar a conta e todos os dados associados (sessões e progresso, por ON DELETE CASCADE).
  api.delete("/auth/account", requireAuth, (req, res) => {
    db.prepare("DELETE FROM users WHERE id = ?").run(req.user!.id);
    destroySession(req, res);
    res.json({ ok: true });
  });

  api.get("/auth/me", (req, res) => {
    const user = userFromRequest(req);
    res.json({ user: user ? publicUser(user) : null });
  });

  // ---------- Perfil ----------
  api.put("/profile", requireAuth, (req, res) => {
    const user = req.user!;
    const { name, profile } = req.body ?? {};
    const current = JSON.parse(user.profile || "{}");
    const merged = { ...current, ...(profile && typeof profile === "object" ? profile : {}) };
    const newName = typeof name === "string" && name.trim().length >= 2 ? name.trim() : user.name;
    db.prepare("UPDATE users SET name = ?, profile = ? WHERE id = ?").run(newName, JSON.stringify(merged), user.id);
    const updated = db.prepare("SELECT * FROM users WHERE id = ?").get(user.id) as unknown as UserRow;
    res.json({ user: publicUser(updated) });
  });

  // ---------- Conteúdos ----------
  api.get("/catalog", (_req, res) => res.json(getCatalog()));
  api.get("/courses", (_req, res) => res.json(listCourses()));
  api.get("/courses/:id", (req, res) => {
    const c = getCourse(req.params.id);
    if (!c) return void res.status(404).json({ error: "Curso não encontrado." });
    res.json(c);
  });
  api.get("/courses/:id/aprofundar", (req, res) => {
    if (!listCourses().some((c) => (c as { id?: string }).id === req.params.id)) return void res.status(404).json({ error: "Curso não encontrado." });
    res.json(getDeepening(req.params.id));
  });
  api.get("/bibliography", (_req, res) => res.json(getBibliography()));
  api.get("/projects", (_req, res) => res.json(listProjects()));
  api.get("/projects/:id", (req, res) => {
    const p = getProject(req.params.id);
    if (!p) return void res.status(404).json({ error: "Projeto não encontrado." });
    res.json(p);
  });
  api.get("/challenges/today", (_req, res) => res.json(challengesFor()));

  // ---------- Progresso ----------
  api.get("/progress", requireAuth, (req, res) => res.json(getProgress(req.user!.id)));

  api.post("/progress", requireAuth, (req, res) => {
    const { kind, key, data } = req.body ?? {};
    if (!KINDS.has(kind) || typeof key !== "string" || !KEY_RE.test(key) || typeof data !== "object" || !data)
      return void res.status(400).json({ error: "Pedido de progresso inválido." });
    const json = JSON.stringify(data);
    if (json.length > 100_000) return void res.status(413).json({ error: "Dados demasiado grandes." });
    const saved = upsertProgress(req.user!.id, kind, key, data);
    res.json({ kind, key, data: saved });
  });

  // ---------- Recomendação e tutor ----------
  api.post("/recommend", (req, res) => {
    const q = String(req.body?.question ?? "").trim();
    if (q.length < 8) return void res.status(400).json({ error: "Descreve a tua pergunta com um pouco mais de detalhe." });
    const user = userFromRequest(req);
    if (user) {
      bumpCounter(user.id, "recommend");
      upsertProgress(user.id, "event", "last_question", { question: q.slice(0, 500) }, false);
    }
    res.json(recommend(q.slice(0, 2000)));
  });

  api.post("/tutor", requireAuth, async (req: Request, res: Response) => {
    const body = req.body as TutorRequest;
    if (!body || !["explain", "help", "fix"].includes(body.mode) || !Array.isArray(body.messages) || !body.messages.length)
      return void res.status(400).json({ error: "Pedido inválido ao tutor." });
    const messages = body.messages
      .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
      .map((m) => ({ role: m.role, content: m.content.slice(0, 8000) }));
    if (!messages.length || messages[messages.length - 1].role !== "user")
      return void res.status(400).json({ error: "A última mensagem deve ser do utilizador." });
    bumpCounter(req.user!.id, `tutor_${body.mode}`);
    const ctx = body.context ?? {};
    for (const k of Object.keys(ctx) as (keyof typeof ctx)[]) {
      const v = ctx[k];
      if (typeof v === "string") (ctx as Record<string, unknown>)[k] = v.slice(0, 12000);
    }
    await streamTutor({ mode: body.mode, messages, context: ctx }, res);
  });

  app.use("/api", api);
  app.use("/api", (_req, res) => res.status(404).json({ error: "Rota inexistente." }));

  // ---------- Cliente (produção) ----------
  const dist = join(root, "dist");
  if (process.env.NODE_ENV === "production" && existsSync(dist)) {
    app.use(
      express.static(dist, {
        setHeaders(res, path) {
          if (path.includes("/pyodide/") || path.includes("/assets/")) res.setHeader("Cache-Control", "public, max-age=604800");
        },
      })
    );
    app.get(/^\/(?!api\/).*/, (_req, res) => res.sendFile(join(dist, "index.html")));
  }
  return app;
}
