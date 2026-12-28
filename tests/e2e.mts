// Teste de ponta a ponta na compilação da app: npm run build:app && npm run test:e2e
// Para correr por partes, ao mesmo tempo: E2E_PART=fluxo, E2E_PART=licoes E2E_SLICE=0/3, E2E_PART=guias E2E_SLICE=0/2 …
// Entra como convidado, responde às perguntas iniciais e faz a primeira lição até ao fim,
// errando uma vez de propósito, a partir das respostas de content/micro.
import assert from "node:assert/strict";
import { createReadStream, existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import http from "node:http";
import { createRequire } from "node:module";
import { extname, join } from "node:path";
import YAML from "yaml";
import { lessonSteps, type Step } from "../shared/micro.ts";

const { chromium } = createRequire(import.meta.url)("playwright");
const root = join(import.meta.dirname, "..", process.env.E2E_DIST ?? "dist-app");
const shots = process.env.E2E_SHOTS;
const part = (name: string) => !process.env.E2E_PART || process.env.E2E_PART === name;
const types: Record<string, string> = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".wasm": "application/wasm" };
const server = http.createServer((req, res) => {
  let f = join(root, decodeURIComponent(req.url!.split("?")[0]));
  if (!f.startsWith(root) || !existsSync(f) || statSync(f).isDirectory()) f = join(root, "index.html");
  res.writeHead(200, { "Content-Type": types[extname(f)] ?? "application/octet-stream" });
  createReadStream(f).pipe(res);
});
await new Promise<void>((r) => server.listen(0, r));
const base = `http://localhost:${(server.address() as { port: number }).port}/`;

const yaml = (p: string) => YAML.parse(readFileSync(join(import.meta.dirname, "..", "content", p), "utf-8"));
const course = yaml("courses/01-pensamento-computacional.yaml");
const micro = yaml("micro/01-pensamento-computacional.yaml");
course.lessons.forEach((l: any) => (l.micro = micro.lessons[l.id]));

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: Number(process.env.E2E_WIDTH ?? 360), height: 740 }, isMobile: true, hasTouch: true, locale: "pt-PT" });
const page = await ctx.newPage();
page.setDefaultTimeout(6000);
const problems: string[] = [];
page.on("pageerror", (e: Error) => problems.push(`exceção: ${e.message}`));
page.on("console", (m: any) => m.type() === "error" && problems.push(`consola: ${m.text()}`));
const first = course.lessons[0];
const pool = course.lessons.flatMap((l: any) => lessonSteps(course.id, l, course));
let n = 0;
let quiet = false;
const snap = async (name: string) => {
  if (!shots || quiet) return;
  await page.waitForTimeout(350);
  await page.screenshot({ path: join(shots, `${String(++n).padStart(2, "0")}-${name}.png`) });
};
const overflow = async (where: string, p = page) => {
  const w = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  if (w > 0) problems.push(`${where}: transborda ${w}px na horizontal`);
};
const squash = (s: string) => s.replace(/[`*]/g, "").replace(/\s+/g, " ").trim();

async function solve(page: any, steps: Step[], wrongOnce = -1, fail = false) {
  const seen = new Set<string>();
  let asked = 0;
  for (let guard = 0; guard < 60; guard++) {
    if (await page.locator(".play-end h1").count()) return;
    const id = await page.locator(".play-col").getAttribute("data-step");
    const step = steps.find((s) => s.id === id);
    assert.ok(step, `exercício inesperado: ${id}`);
    if (!seen.has(step.id)) await snap(step.kind);
    seen.add(step.id);
    if (step.kind === "learn") {
      await page.click(".play-go");
      continue;
    }
    const wrong = fail || asked++ === wrongOnce;
    if (step.kind === "choice") {
      const want = step.options.find((o) => o.correct !== wrong)!.text;
      const opts = page.locator(".opt");
      for (let i = 0; i < (await opts.count()); i++)
        if (squash((await opts.nth(i).innerText()).replace(/^\d\s/, "")) === squash(want)) await opts.nth(i).click();
    } else if (step.kind === "build" || step.kind === "order") {
      const seq = step.kind === "build" ? step.answers[0] : step.items;
      for (const t of wrong ? seq.slice(1).concat(seq[0]) : seq) {
        const bank = page.locator(".bank .blk:not([disabled])");
        for (let i = 0; i < (await bank.count()); i++)
          if ((await bank.nth(i).locator("span").last().textContent()) === t) {
            await bank.nth(i).click();
            break;
          }
      }
    } else if (step.kind === "type") await page.fill(".type-in input", wrong ? "???" : step.accept[0]);
    else if (step.kind === "bug") await page.locator(".bug-l").nth(wrong ? step.line % step.lines.length : step.line - 1).click();
    else if (step.kind === "match") for (const [l, r] of [...(wrong ? Array(3).fill([step.pairs[0][0], step.pairs[1][1]]) : []), ...step.pairs]) {
      await page.locator(".match > div").nth(0).getByText(l, { exact: true }).click();
      await page.locator(".match > div").nth(1).getByText(r, { exact: true }).click();
    }
    if (step.kind !== "match") await page.click(".play-go");
    await page.waitForSelector(wrong ? ".play-foot.ko" : ".play-foot.ok", { timeout: 3000 });
    if (wrong || asked < 3) await snap(wrong ? "errado" : "certo");
    await overflow(step.id, page);
    await page.click(".play-go");
  }
  throw new Error("a sessão não terminou");
}

process.on("uncaughtException", async (e) => {
  console.error(e.message, "\n", problems.join("\n"));
  if (shots) await page.screenshot({ path: join(shots, "falha.png") }).catch(() => undefined);
  process.exit(1);
});
if (part("fluxo")) {
await page.goto(base);
await page.waitForSelector(".welcome");
await snap("entrada");
await page.click("button:has-text('Começar agora')");
await page.click("text=Inquéritos e estatísticas");
await snap("arranque");
await page.click(".play-go");
await page.click("text=Sociologia");
await page.click(".play-go");
await page.click("text=Nunca programei");
await page.click(".play-go");
await page.click("text=Tranquilo");
await page.click(".play-go");
await page.click(".play-go");

await page.waitForSelector(".step");
await solve(page, lessonSteps(course.id, first, course), 1);
await snap("fim");
assert.match(await page.locator(".end-stats").innerText(), /\+\d+/);
await page.click(".end-actions .btn-blue");

await page.waitForSelector(".trail");
await page.waitForTimeout(300);
await snap("percurso");
await overflow("percurso");
assert.equal(await page.locator(".lnode.done").count(), 1);
assert.match(await page.locator(".stat.life").innerText(), /4/);
assert.match(await page.locator(".stat.hot").innerText(), /1/);
await page.locator(".lnode.locked").first().click();
await page.waitForSelector("dialog[open]");
await snap("bloqueada");
await page.keyboard.press("Escape");
assert.equal(await page.locator("dialog[open]").count(), 0);

for (const [tab, name] of [["Praticar", "praticar"], ["Missões", "missoes"], ["Explorar", "explorar"], ["Perfil", "perfil"]]) {
  await page.click(`.tabnav >> text=${tab}`);
  await page.waitForSelector(".page h1");
  await snap(name);
  await overflow(name);
}
await page.click(".tabnav >> text=Praticar");
await page.click("text=Os teus erros");
await page.waitForSelector(".step");
await solve(page, lessonSteps(course.id, first, course));
await page.click(".end-actions .btn-blue");
await page.waitForSelector(".trail");
assert.match(await page.locator(".stat.life").innerText(), /5/);

quiet = true;
// Saltar: falhar o teste não muda nada; passá-lo abre as lições.
const jumpTo = course.lessons[3];
for (const fail of [true, false]) {
  await page.locator(".lnode.locked").nth(1).click();
  await page.click("text=Fazer teste para saltar");
  await page.waitForSelector(".step");
  await solve(page, pool, -1, fail);
  assert.match(await page.locator(".play-end h1").innerText(), fail ? /ainda não/i : /sem um único erro|passaste/i);
  await page.locator(".play-end .btn-blue").click();
  await page.waitForSelector(".trail");
  assert.equal(await page.locator(".lnode.done").count(), fail ? 1 : 3, jumpTo.id);
}
// O progresso sobrevive a fechar a app; sair e voltar a entrar retoma o mesmo perfil.
await page.reload();
await page.waitForSelector(".lnode.done");
await page.click(".tabnav >> text=Perfil");
await page.click("button:has-text('Sair')");
await page.click("button:has-text('Começar agora')");
await page.waitForSelector(".lnode.done");

// Apagar o perfil limpa tudo.
await page.click(".tabnav >> text=Perfil");
await page.click("text=Apagar a minha conta");
await page.click("text=Sim, apagar definitivamente");
await page.waitForSelector(".welcome");
await page.click("button:has-text('Começar agora')");
await page.waitForSelector(".say");

}

// Cenários preparados: um perfil com tudo feito exceto o que se vai testar.
const courses = readdirSync(join(import.meta.dirname, "..", "content", "courses")).map((f) => {
  const c = yaml(`courses/${f}`);
  const m = yaml(`micro/${f}`);
  c.lessons.forEach((l: any) => (l.micro = m.lessons[l.id]));
  return c;
});
/** As lições desta fatia (E2E_SLICE=0/2 é a primeira metade). */
function lessonJobs() {
  const [slice, slices] = (process.env.E2E_SLICE ?? "0/1").split("/").map(Number);
  return courses.flatMap((c) => c.lessons.map((l: any) => ({ c, l }))).filter((_, i) => i % slices === slice);
}
async function open(route: string, undone: string, game: object) {
  const c = await browser.newContext({ viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true, reducedMotion: "reduce" });
  const lesson = Object.fromEntries(courses.flatMap((x) => x.lessons.map((l: any) => `${x.id}/${l.id}`)).filter((k) => k !== undone).map((k) => [k, { data: { status: "completed" }, updatedAt: "" }]));
  const store = { users: [{ id: 1, email: "a@b.pt", name: "Teste", passHash: "", profile: { onboarded: true }, createdAt: "" }], progress: { 1: { lesson, game: { state: { data: { sound: false, ...game }, updatedAt: "" } } } }, session: 1, nextId: 2 };
  await c.addInitScript(([s, r]: string[]) => {
    localStorage.setItem("humancode-demo-v1", s);
    if (!sessionStorage.getItem("humancode-route")) sessionStorage.setItem("humancode-route", r);
  }, [JSON.stringify(store), route]);
  const p = await c.newPage();
  p.setDefaultTimeout(8000);
  p.on("pageerror", (e: Error) => problems.push(`${route}: ${e.message}`));
  await p.goto(base);
  return { p, close: () => c.close() };
}

if (part("fluxo")) {
  const { p, close } = await open(`/jogar/${course.id}/algoritmos`, `${course.id}/algoritmos`, { hearts: 0, heartsAt: Date.now() });
  await p.waitForSelector("dialog[open]");
  assert.match(await p.locator("dialog[open]").innerText(), /sem vidas/i);
  await p.click("text=Ligar o modo calmo");
  await p.waitForSelector(".play-lives.calm");
  assert.equal(await p.locator("dialog[open]").count(), 0);
  await close();
}
if (part("fluxo")) {
  const { p, close } = await open(`/jogar/${course.id}/prova`, "", {});
  await p.waitForSelector(".step");
  await solve(p, pool);
  assert.match(await p.locator(".end-stats").innerText(), /\+3\d/);
  await close();
}

// Todas as lições, resolvidas até ao fim no próprio ecrã.
if (part("licoes")) {
const jobs = lessonJobs();
const total = jobs.length;
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let j = jobs.shift(); j; j = jobs.shift()) {
      const key = `${j.c.id}/${j.l.id}`;
      const { p, close } = await open(`/jogar/${key}`, key, {});
      try {
        await p.waitForSelector(".step");
        await solve(p, lessonSteps(j.c.id, j.l, j.c));
        if ((await p.locator(".end-stats").count()) !== 1) problems.push(`${key}: não chegou ao fim`);
      } catch (e) {
        problems.push(`${key}: ${(e as Error).message.split("\n")[0]}`);
      }
      await close();
    }
  })
);
console.log(`✓ ${total} lições resolvidas`);
}

// Os guias: cabem no ecrã nos quatro separadores e, onde há bibliotecas, o código corre na app.
if (part("guias")) {
  const jobs = lessonJobs();
  const total = jobs.length;
  let ran = 0;
  await Promise.all(
    Array.from({ length: 3 }, async () => {
      const { p, close } = await open("/explorar", "", {});
      p.setDefaultTimeout(40000);
      for (let j = jobs.shift(); j; j = jobs.shift()) {
        const key = `${j.c.id}/${j.l.id}`;
        try {
          await p.evaluate((r: string) => sessionStorage.setItem("humancode-route", r), `/cursos/${key}`);
          await p.goto(base);
          for (const tab of ["aprender", "experimentar", "aplicar", "aprofundar"]) {
            if (tab === "experimentar" && !j.l.experiment) continue;
            await p.click(`#tab-${tab}`);
            await p.waitForSelector(tab === "aprofundar" ? "#sec-refs li" : `#panel-${tab} > *`);
            await overflow(`${key} ${tab}`, p);
            if (tab === "aprofundar") {
              if ((await p.locator(".method-card").count()) !== (j.l.method ? 1 : 0)) problems.push(`${key}: ficha metodológica`);
              const missing = await p.evaluate(() => [...document.querySelectorAll<HTMLAnchorElement>('.deepen a[href^="#"]')].map((a) => a.getAttribute("href")!.slice(1)).filter((id) => !document.getElementById(id)));
              if (missing.length) problems.push(`${key}: ligações sem destino ${missing.slice(0, 3)}`);
            }
            if (tab === "aplicar" || (tab !== "aprofundar" && !/import (pandas|networkx|numpy|requests)|from bs4/.test(JSON.stringify([j.l.learn, j.l.experiment])))) continue;
            for (const box of await p.locator(tab === "aprofundar" ? ".deepen .runnable" : ".runnable").all()) {
              await box.locator("button:has-text('Executar')").click();
              await box.locator("button:has-text('Executar'):not([disabled])").waitFor();
              if (await box.locator(".error-box").count()) problems.push(`${key} ${tab}: ${(await box.innerText()).slice(-200)}`);
              ran++;
            }
            await overflow(`${key} ${tab}, com resultados`, p);
          }
        } catch (e) {
          problems.push(`${key}: ${(e as Error).message.split("\n")[0]}`);
        }
      }
      await close();
    })
  );
  console.log(`✓ ${total} guias abertos e ${ran} exemplos com bibliotecas executados`);
}
if (part("fluxo")) {
  const { p, close } = await open("/bibliografia", "", {});
  await p.waitForSelector(".bib-list li");
  const all = await p.locator(".bib-list li").count();
  await p.fill(".bib-filters input", "granovetter");
  await p.waitForFunction((n: number) => document.querySelectorAll(".bib-list li").length < n, all);
  assert.match(await p.locator(".bib-list li").first().innerText(), /weak ties/);
  await overflow("bibliografia", p);
  await close();
  console.log(`✓ bibliografia com ${all} referências`);
}

await browser.close();
server.close();
assert.deepEqual(problems, []);
console.log("✓ sem erros");
