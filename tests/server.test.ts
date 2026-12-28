import { test } from "node:test";
import assert from "node:assert/strict";
process.env.HUMANCODE_DB = ":memory:";
const { createApp } = await import("../server/app.ts");
const { recommend } = await import("../server/recommend.ts");
const { offlineTutor } = await import("../server/tutor.ts");

const server = createApp().listen(0);
const port = (server.address() as { port: number }).port;
const base = `http://localhost:${port}/api`;
let cookie = "";
async function call(path: string, method = "GET", body?: unknown) {
  const res = await fetch(base + path, {
    method,
    headers: { "Content-Type": "application/json", cookie },
    body: body ? JSON.stringify(body) : undefined,
  });
  const set = res.headers.get("set-cookie");
  if (set) cookie = set.split(";")[0];
  return { status: res.status, body: res.headers.get("content-type")?.includes("json") ? await res.json() : await res.text() };
}

test("registo, sessão, perfil e progresso", async () => {
  let r = await call("/auth/register", "POST", { name: "Ana", email: "ana@exemplo.pt", password: "curta" });
  assert.equal(r.status, 400);
  r = await call("/auth/register", "POST", { name: "Ana", email: "ana@exemplo.pt", password: "palavrapasse" });
  assert.equal(r.status, 201);
  r = await call("/auth/me");
  assert.equal(r.body.user.email, "ana@exemplo.pt");
  r = await call("/profile", "PUT", { profile: { area: "História", onboarded: true } });
  assert.equal(r.body.user.profile.area, "História");
  r = await call("/progress", "POST", { kind: "exercise", key: "c/l/e", data: { passed: true } });
  assert.equal(r.status, 200);
  r = await call("/progress", "POST", { kind: "inventado", key: "x", data: {} });
  assert.equal(r.status, 400);
  r = await call("/progress");
  assert.equal(r.body.exercise["c/l/e"].passed, true);
  await call("/auth/logout", "POST", {});
  r = await call("/progress");
  assert.equal(r.status, 401);
  r = await call("/auth/login", "POST", { email: "ana@exemplo.pt", password: "errada!!" });
  assert.equal(r.status, 401);
  r = await call("/auth/login", "POST", { email: "ANA@exemplo.pt", password: "palavrapasse" });
  assert.equal(r.status, 200);
});

test("conteúdos são servidos", async () => {
  const cs = await call("/courses");
  assert.equal(cs.body.length, 17);
  assert.equal(cs.body[0].lessons.length, 8);
  assert.deepEqual(
    cs.body.map((c: { runtime?: string }) => c.runtime ?? "python"),
    ["python", "python", "sql", "xml", "javascript", ...Array(12).fill("python")]
  );
  // 76 metodologias, cada uma com a sua lição
  const metodos = cs.body.flatMap((c: { lessons: { method?: string }[] }) => c.lessons.map((l) => l.method).filter(Boolean));
  assert.equal(metodos.length, 76);
  assert.equal(new Set(metodos).size, 76);
  const tei = await call("/courses/edicao-digital-tei");
  assert.equal(tei.body.lessons.find((l: { id: string }) => l.id === "interrogar-xpath").runtime, "xpath");
  const c = await call("/courses/python-csh");
  assert.ok(c.body.lessons[0].learn.length > 0);
  assert.equal((await call("/courses/nao-existe")).status, 404);
  const ch = await call("/challenges/today");
  assert.ok(ch.body.daily.id && ch.body.weekly.id);
});

test("o aprofundamento e a bibliografia são servidos", async () => {
  const a = await call("/courses/redes-estrutura-social/aprofundar");
  assert.equal(a.status, 200);
  assert.equal(Object.keys(a.body.lessons).length, 7);
  assert.ok(a.body.lessons.centralidades.ficha.procedimento.length >= 4);
  assert.ok(a.body.refs.freeman1978.doi, "o curso leva só as referências que usa");
  assert.equal(a.body.refs.propp1968, undefined);
  assert.equal((await call("/courses/nao-existe/aprofundar")).status, 404);
  const b = await call("/bibliography");
  assert.ok(b.body.length > 700);
  assert.ok(b.body.every((e: { usedIn: unknown[] }) => e.usedIn.length > 0));
});

test("apagar conta remove a conta, a sessão e o progresso", async () => {
  let r = await call("/auth/register", "POST", { name: "Rui", email: "rui@exemplo.pt", password: "palavrapasse" });
  assert.equal(r.status, 201);
  await call("/progress", "POST", { kind: "exercise", key: "c/l/e", data: { passed: true } });
  r = await call("/auth/account", "DELETE");
  assert.equal(r.status, 200);
  r = await call("/auth/me");
  assert.equal(r.body.user, null);
  r = await call("/auth/login", "POST", { email: "rui@exemplo.pt", password: "palavrapasse" });
  assert.equal(r.status, 401);
  assert.equal((await call("/auth/account", "DELETE")).status, 401);
  // repõe a sessão da conta usada nos testes seguintes
  r = await call("/auth/login", "POST", { email: "ana@exemplo.pt", password: "palavrapasse" });
  assert.equal(r.status, 200);
});

test("tutor offline responde por SSE", async () => {
  const r = await call("/tutor", "POST", { mode: "explain", messages: [{ role: "user", content: "O que é uma lista?" }] });
  assert.equal(r.status, 200);
  assert.match(r.body as string, /event: delta/);
  assert.match(r.body as string, /event: done/);
});

test("recomendação parte da pergunta", () => {
  const r = recommend("Quero analisar 200 entrevistas sobre habitação");
  assert.equal(r.methods[0].id, "texto");
  assert.match(r.scale!, /200 entrevistas/);
  assert.ok(r.paths.some((p) => p.id === "python-csh" && p.available));
  const a = recommend("Organizar registos paroquiais do século XIX num arquivo");
  assert.equal(a.methods[0].id, "arquivo");
  assert.ok(a.paths.some((p) => p.id === "sql-bases-dados" && p.available));
  const e = recommend("Fazer a edição digital de um epistolário manuscrito em TEI");
  assert.equal(e.methods[0].id, "edicao");
  assert.ok(e.paths.some((p) => p.id === "edicao-digital" && p.available));
  const m = recommend("Mapa das desigualdades de rendimento por freguesia");
  assert.ok(m.methods.some((x) => x.id === "espaco"));
  const o = recommend("Fazer OCR de jornais digitalizados do século XIX");
  assert.equal(o.methods[0].id, "imagem");
  assert.ok(o.paths.some((p) => p.id === "imagem-reconhecimento" && p.available));
  const w = recommend("Ligar o nosso inventário ao Wikidata como dados abertos ligados");
  assert.equal(w.methods[0].id, "conhecimento");
});

test("tutor offline: corrige, ajuda com pistas e explica linha a linha", () => {
  const fix = offlineTutor({ mode: "fix", messages: [{ role: "user", content: "?" }], context: { code: "x = '1' + 2", error: 'Traceback (most recent call last):\n  File "<exec>", line 1, in <module>\nTypeError: can only concatenate str (not "int") to str' } });
  assert.match(fix, /Tipos incompatíveis/);
  assert.match(fix, /linha 1/);
  const help = offlineTutor({ mode: "help", messages: [{ role: "user", content: "?" }], context: { hints: ["primeira", "segunda"] } });
  assert.match(help, /Pista 1 de 2/);
  const exp = offlineTutor({ mode: "explain", messages: [{ role: "user", content: "explica o código" }], context: { code: "for r in respostas:\n    print(r)" } });
  assert.match(exp, /Ciclo/);
});

test.after(() => server.close());
