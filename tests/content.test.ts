// Valida todos os exercícios de código: cada solução tem de passar nos testes
// e cada código inicial tem de falhar (para garantir que os testes verificam algo).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import YAML from "yaml";
import { loadPyodide } from "pyodide";
import initSqlJs from "sql.js";
import { loadLibs, setupPyodide, writeDataFiles, runPython, type RunResult } from "../shared/pyRunner.ts";
import { runLang, type Runtime } from "../shared/langRunner.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dataDir = join(root, "public", "dados");
const files = Object.fromEntries(readdirSync(dataDir).map((f) => [f, readFileSync(join(dataDir, f), "utf-8")]));

interface Spec { runtime?: Runtime; database?: string; document?: string }
interface Ex extends Spec { id: string; type?: string; starter?: string; tests?: string; solution?: string; code?: string }
const merge = (...specs: (Spec | undefined)[]): Spec =>
  Object.assign({}, ...specs.map((s) => Object.fromEntries(Object.entries({ runtime: s?.runtime, database: s?.database, document: s?.document }).filter(([, v]) => v))));
const cases: { name: string; ex: Ex }[] = [];
const load = (p: string) => YAML.parse(readFileSync(join(root, "content", p), "utf-8"));

for (const f of readdirSync(join(root, "content", "courses"))) {
  const c = load(`courses/${f}`);
  for (const l of c.lessons) {
    const base = merge(c, l);
    for (const e of l.apply ?? []) if (e.type === "code") cases.push({ name: `${c.id}/${l.id}/${e.id}`, ex: { ...e, ...merge(base, e) } });
    l.learn?.forEach((b: Ex & { runnable?: boolean }, i: number) => {
      if (b.type === "code" && b.runnable) cases.push({ name: `${c.id}/${l.id}/learn-${i}`, ex: { id: "learn", code: b.code, ...merge(base, b) } });
    });
    if (l.experiment?.code) cases.push({ name: `${c.id}/${l.id}/experiment`, ex: { id: "exp", code: l.experiment.code, ...merge(base, l.experiment) } });
  }
}
// Laboratórios avançados da área "Aprofundar".
for (const f of readdirSync(join(root, "content", "aprofundar"))) {
  const c = load(`courses/${f}`);
  const { lessons } = load(`aprofundar/${f}`) as { lessons: Record<string, { codigo?: Ex & { code: string } }> };
  for (const l of c.lessons) {
    const e = lessons[l.id]?.codigo;
    if (e) cases.push({ name: `${c.id}/${l.id}/aprofundar`, ex: { id: "aprofundar", code: e.code, ...merge(c, l, e) } });
  }
}
for (const f of readdirSync(join(root, "content", "projects"))) {
  const p = load(`projects/${f}`);
  for (const s of p.steps ?? []) cases.push({ name: `projeto ${p.id}/${s.id}`, ex: { ...s, type: "code" } });
}
const ch = load("challenges.yaml");
for (const e of [...ch.daily, ...ch.weekly]) cases.push({ name: `desafio ${e.id}`, ex: { ...e, type: "code" } });

const courses = readdirSync(join(root, "content", "courses")).map((f) => load(`courses/${f}`));

test("cada unidade tem etapa e cada lição diz o que se consegue fazer no fim", () => {
  const ordered = [...courses].sort((a, b) => a.order - b.order);
  assert.deepEqual(ordered.map((c) => c.order), ordered.map((_, i) => i + 1));
  // As unidades de uma etapa são seguidas: cada etapa abre uma só vez no percurso.
  const stages = ordered.map((c) => c.stage).filter((s, i, all) => s !== all[i - 1]);
  assert.ok(stages.every(Boolean) && new Set(stages).size === stages.length, stages.join(" | "));
  const ids = new Set(courses.map((c) => c.id));
  for (const c of courses) {
    assert.ok(!c.prerequisite || ids.has(c.prerequisite), `${c.id}: pré-requisito desconhecido`);
    for (const l of c.lessons) {
      const o = l.objectives ?? [];
      assert.ok(o.length >= 2 && o.length <= 3 && o.every((x: unknown) => typeof x === "string"), `${c.id}/${l.id}: 2 ou 3 objetivos`);
      for (const r of l.readings ?? []) assert.match(r, /\(\d{4}\)/, `${c.id}/${l.id}: leitura sem ano`);
    }
  }
});

test("o catálogo e as recomendações só apontam para cursos que existem", () => {
  const paths = load("catalog.yaml").paths as { id: string; number: number; course?: string }[];
  const ids = new Set(courses.map((c) => c.id));
  for (const p of paths) assert.ok(!p.course || ids.has(p.course), `percurso ${p.id}: curso ${p.course} não existe`);
  for (const id of ids) assert.ok(paths.some((p) => p.course === id), `o curso ${id} não está no catálogo`);
  assert.deepEqual(paths.map((p) => p.number), paths.map((_, i) => i + 1));
});

const py = await loadPyodide({ indexURL: join(root, "node_modules", "pyodide") + "/" });
setupPyodide(py);
// Bibliotecas externas das lições (descarregadas e verificadas por scripts/copy-pyodide.mjs).
await loadLibs(py, "import pandas, networkx, bs4, numpy", (f) => join(root, "node_modules", ".cache", "humancode-pylibs", f));
const SQL = await initSqlJs();

function run(ex: Ex, code: string, tests: string | null = null): RunResult {
  const runtime = ex.runtime ?? "python";
  if (runtime === "python") {
    writeDataFiles(py, files);
    return runPython(py, code, tests);
  }
  return runLang(runtime, code, tests, { files, SQL, database: ex.database, document: ex.document });
}

for (const { name, ex } of cases) {
  test(name, () => {
    if (ex.code) {
      const r = run(ex, ex.code);
      assert.equal(r.error, null, `Exemplo com erro:\n${r.error}`);
      return;
    }
    assert.ok(ex.tests, "exercício sem testes");
    assert.ok(ex.solution, "exercício sem solução");
    const ok = run(ex, ex.solution!, ex.tests!);
    assert.equal(ok.error, null, `A solução dá erro:\n${ok.error}`);
    assert.ok(ok.test?.passed, `A solução não passa: ${ok.test?.message}`);
    const bad = run(ex, ex.starter ?? "", ex.tests!);
    assert.ok(!bad.test?.passed, "O código inicial já passa nos testes");
  });
}
