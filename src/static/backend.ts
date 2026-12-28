// "Servidor" da versão estática (demonstração publicada como página única).
// Implementa as mesmas rotas que server/app.ts, mas guarda contas e progresso no
// localStorage do próprio navegador. Nada sai do dispositivo de quem usa a página.
import YAML from "yaml";
import { bibliographyIndex, deepeningOf, type Bibliography, type Deepening } from "../../shared/academic";
import { attachMicro, pickChallenges, summarizeCourses, summarizeProjects } from "../../shared/contentCore";
import { DEMO_EMAIL, DEMO_NAME, DEMO_PASSWORD, DEMO_PROFILE, demoProgress } from "../../shared/demoSeed";
import { offlineTutor, type TutorRequest } from "../../shared/tutorOffline";
import { recommend } from "../../server/recommend";
import { NATIVE_APP } from "../lib/mode";

type Obj = Record<string, any>;

// ---------- Conteúdos (YAML incluído no bundle) ----------
const parseAll = (files: Record<string, string>) =>
  Object.keys(files)
    .sort()
    .map((k) => YAML.parse(files[k]) as Obj);

const courses: Obj[] = attachMicro(
  parseAll(import.meta.glob("/content/courses/*.yaml", { query: "?raw", import: "default", eager: true })),
  parseAll(import.meta.glob("/content/micro/*.yaml", { query: "?raw", import: "default", eager: true }))
);
const projects = parseAll(import.meta.glob("/content/projects/*.yaml", { query: "?raw", import: "default", eager: true }));
const single = import.meta.glob(["/content/catalog.yaml", "/content/challenges.yaml"], {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;
const catalog = YAML.parse(single["/content/catalog.yaml"] ?? "paths: []") as Obj;
const challenges = YAML.parse(single["/content/challenges.yaml"] ?? "{daily: [], weekly: []}") as {
  daily: Obj[];
  weekly: Obj[];
};

// A área "Aprofundar" é extensa: cada curso só é carregado quando alguém a abre.
type DeepeningFile = { course: string; lessons: Record<string, Deepening> };
const deepeningFiles = import.meta.glob("/content/aprofundar/*.yaml", { query: "?raw", import: "default" }) as Record<string, () => Promise<string>>;
const bibliographyFile = import.meta.glob("/content/bibliografia.yaml", { query: "?raw", import: "default" }) as Record<string, () => Promise<string>>;
const readDeepening = async (path: string) => YAML.parse(await deepeningFiles[path]()) as DeepeningFile;
const readBibliography = async () => YAML.parse((await bibliographyFile["/content/bibliografia.yaml"]?.()) ?? "{}") as Bibliography;

/** O ficheiro de um curso tem o mesmo número de ordem em content/courses e em content/aprofundar. */
async function deepening(courseId: string) {
  const path = Object.keys(deepeningFiles).find((p) => p.endsWith(`-${courseId}.yaml`));
  return deepeningOf(path ? await readDeepening(path) : undefined, await readBibliography());
}

// ---------- Armazenamento local ----------
interface StoredUser {
  id: number;
  email: string;
  name: string;
  passHash: string;
  profile: Obj;
  createdAt: string;
}
interface Store {
  users: StoredUser[];
  progress: Record<string, Record<string, Record<string, Obj>>>;
  session: number | null;
  nextId: number;
}

const KEY = "humancode-demo-v1";
export const GUEST_EMAIL = "convidado@neste-dispositivo";
let memory: Store | null = null;

function load(): Store {
  if (memory) return memory;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) memory = JSON.parse(raw) as Store;
  } catch {
    /* sem localStorage: fica só em memória */
  }
  memory ??= { users: [], progress: {}, session: null, nextId: 1 };
  return memory;
}

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(memory));
  } catch {
    /* ignora */
  }
}

const sqlNow = () => new Date().toISOString().replace("T", " ").slice(0, 19);

async function hash(password: string, email: string) {
  const data = new TextEncoder().encode(`humancode:${email}:${password}`);
  try {
    const buf = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
  } catch {
    return `plain:${password}`;
  }
}

function publicUser(u: StoredUser) {
  return { id: u.id, email: u.email, name: u.name, profile: u.profile, createdAt: u.createdAt };
}

function upsert(userId: number, kind: string, key: string, data: Obj, merge = true) {
  const s = load();
  const byKind = ((s.progress[userId] ??= {})[kind] ??= {});
  const prev = byKind[key];
  const final = merge && prev ? { ...prev.data, ...data } : data;
  byKind[key] = { data: final, updatedAt: sqlNow() };
  return final;
}

function bump(userId: number, name: string) {
  const prev = load().progress[userId]?.event?.[name]?.data?.count ?? 0;
  upsert(userId, "event", name, { count: prev + 1 }, false);
}

let seeded: Promise<void> | null = null;
function seed() {
  seeded ??= (async () => {
    const s = load();
    if (s.users.some((u) => u.email === DEMO_EMAIL)) return;
    const user: StoredUser = {
      id: s.nextId++,
      email: DEMO_EMAIL,
      name: DEMO_NAME,
      passHash: await hash(DEMO_PASSWORD, DEMO_EMAIL),
      profile: { ...DEMO_PROFILE },
      createdAt: sqlNow(),
    };
    s.users.push(user);
    for (const e of demoProgress()) upsert(user.id, e.kind, e.key, e.data);
    save();
  })();
  return seeded;
}

function currentUser() {
  const s = load();
  return s.users.find((u) => u.id === s.session) ?? null;
}

// ---------- Rotas ----------
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const KEY_RE = /^[\w\-:./]{1,200}$/;
const KINDS = new Set(["exercise", "lesson", "reflection", "project_step", "project", "challenge", "playground", "game", "day", "srs", "unit"]);

export interface StaticResponse {
  status: number;
  body: unknown;
}

const ok = (body: unknown, status = 200): StaticResponse => ({ status, body });
const fail = (status: number, error: string): StaticResponse => ({ status, body: { error } });

export async function staticApi(method: string, path: string, body: Obj = {}): Promise<StaticResponse> {
  await seed();
  const s = load();
  const user = currentUser();
  const route = `${method} ${path.split("?")[0]}`;
  let m: RegExpMatchArray | null;

  switch (route) {
    case "GET /config":
      return ok({ aiEnabled: false, staticDemo: true });
    case "GET /auth/me":
      return ok({ user: user ? publicUser(user) : null });
    case "POST /auth/register": {
      const { name, email, password } = body;
      if (typeof name !== "string" || name.trim().length < 2) return fail(400, "Indica o teu nome (pelo menos 2 caracteres).");
      if (typeof email !== "string" || !EMAIL_RE.test(email)) return fail(400, "Indica um email válido.");
      if (typeof password !== "string" || password.length < 8)
        return fail(400, "A palavra-passe deve ter pelo menos 8 caracteres.");
      const lower = email.toLowerCase();
      if (s.users.some((u) => u.email === lower)) return fail(409, "Já existe uma conta com este email.");
      const created: StoredUser = {
        id: s.nextId++,
        email: lower,
        name: name.trim(),
        passHash: await hash(password, lower),
        profile: {},
        createdAt: sqlNow(),
      };
      s.users.push(created);
      s.session = created.id;
      save();
      return ok({ user: publicUser(created) }, 201);
    }
    // Começar sem registo: um perfil de convidado, só deste dispositivo. Voltar a entrar retoma-o.
    case "POST /auth/guest": {
      let guest = s.users.find((u) => u.email === GUEST_EMAIL);
      if (!guest) {
        guest = { id: s.nextId++, email: GUEST_EMAIL, name: "Convidado", passHash: "convidado", profile: {}, createdAt: sqlNow() };
        s.users.push(guest);
      }
      s.session = guest.id;
      save();
      return ok({ user: publicUser(guest) });
    }
    case "POST /auth/login": {
      const lower = String(body.email ?? "").toLowerCase();
      const found = s.users.find((u) => u.email === lower);
      if (!found || found.passHash !== (await hash(String(body.password ?? ""), lower)))
        return fail(401, "Email ou palavra-passe incorretos.");
      s.session = found.id;
      save();
      return ok({ user: publicUser(found) });
    }
    case "POST /auth/logout":
      s.session = null;
      save();
      return ok({ ok: true });
    case "DELETE /auth/account": {
      if (!user) return fail(401, "Precisas de iniciar sessão.");
      s.users = s.users.filter((u) => u.id !== user.id);
      delete s.progress[user.id];
      s.session = null;
      save();
      return ok({ ok: true });
    }
    case "PUT /profile": {
      if (!user) return fail(401, "Precisas de iniciar sessão.");
      if (body.profile && typeof body.profile === "object") user.profile = { ...user.profile, ...body.profile };
      if (typeof body.name === "string" && body.name.trim().length >= 2) user.name = body.name.trim();
      save();
      return ok({ user: publicUser(user) });
    }
    case "GET /catalog":
      return ok(catalog);
    case "GET /bibliography":
      return ok(bibliographyIndex(await Promise.all(Object.keys(deepeningFiles).sort().map(readDeepening)), await readBibliography()));
    case "GET /courses":
      return ok(summarizeCourses(courses));
    case "GET /projects":
      return ok(summarizeProjects(projects));
    case "GET /challenges/today":
      return ok(pickChallenges(challenges));
    case "GET /progress": {
      if (!user) return fail(401, "Precisas de iniciar sessão.");
      const out: Record<string, Record<string, Obj>> = {};
      for (const [kind, entries] of Object.entries(s.progress[user.id] ?? {})) {
        out[kind] = {};
        for (const [key, v] of Object.entries(entries)) out[kind][key] = { ...v.data, updatedAt: v.updatedAt };
      }
      return ok(out);
    }
    case "POST /progress": {
      if (!user) return fail(401, "Precisas de iniciar sessão.");
      const { kind, key, data } = body;
      if (!KINDS.has(kind) || typeof key !== "string" || !KEY_RE.test(key) || typeof data !== "object" || !data)
        return fail(400, "Pedido de progresso inválido.");
      if (JSON.stringify(data).length > 100_000) return fail(413, "Dados demasiado grandes.");
      const saved = upsert(user.id, kind, key, data);
      save();
      return ok({ kind, key, data: saved });
    }
    case "POST /recommend": {
      const q = String(body.question ?? "").trim();
      if (q.length < 8) return fail(400, "Descreve a tua pergunta com um pouco mais de detalhe.");
      if (user) {
        bump(user.id, "recommend");
        upsert(user.id, "event", "last_question", { question: q.slice(0, 500) }, false);
        save();
      }
      return ok(recommend(q.slice(0, 2000)));
    }
  }

  if (method === "GET" && (m = path.match(/^\/courses\/([^/?]+)\/aprofundar$/))) {
    const id = decodeURIComponent(m[1]);
    return courses.some((c) => c.id === id) ? ok(await deepening(id)) : fail(404, "Curso não encontrado.");
  }
  if (method === "GET" && (m = path.match(/^\/courses\/([^/?]+)$/))) {
    const c = courses.find((x) => x.id === decodeURIComponent(m![1]));
    return c ? ok(c) : fail(404, "Curso não encontrado.");
  }
  if (method === "GET" && (m = path.match(/^\/projects\/([^/?]+)$/))) {
    const p = projects.find((x) => x.id === decodeURIComponent(m![1]));
    return p ? ok(p) : fail(404, "Projeto não encontrado.");
  }
  return fail(404, "Rota inexistente.");
}

const STATIC_NOTE = NATIVE_APP
  ? "\n\n---\n_O tutor funciona no dispositivo, sem rede: responde com regras pedagógicas, sem IA._"
  : "\n\n---\n_Versão de demonstração: o tutor responde com regras pedagógicas, sem IA. Na aplicação instalada com uma chave da API, o tutor usa o Claude._";

/** Tutor da versão estática: resposta offline, entregue aos poucos como um stream. */
export async function staticTutor(
  req: TutorRequest,
  onDelta: (text: string) => void,
  onMeta: (meta: { offline: boolean }) => void,
  signal?: AbortSignal
) {
  await seed();
  if (!currentUser()) throw Object.assign(new Error("Precisas de iniciar sessão."), { status: 401 });
  if (!req || !["explain", "help", "fix"].includes(req.mode) || !req.messages?.length)
    throw Object.assign(new Error("Pedido inválido ao tutor."), { status: 400 });
  const user = currentUser()!;
  bump(user.id, `tutor_${req.mode}`);
  save();
  onMeta({ offline: true });
  const text = offlineTutor(req, STATIC_NOTE);
  const parts = text.match(/\S+\s*/g) ?? [text];
  for (let i = 0; i < parts.length; i += 4) {
    if (signal?.aborted) return;
    onDelta(parts.slice(i, i + 4).join(""));
    await new Promise((r) => setTimeout(r, 12));
  }
}
