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
import { setupPyodide, writeDataFiles, runPython, type RunResult } from "../shared/pyRunner.ts";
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
for (const f of readdirSync(join(root, "content", "projects"))) {
  const p = load(`projects/${f}`);
  for (const s of p.steps ?? []) cases.push({ name: `projeto ${p.id}/${s.id}`, ex: { ...s, type: "code" } });
}
const ch = load("challenges.yaml");
for (const e of [...ch.daily, ...ch.weekly]) cases.push({ name: `desafio ${e.id}`, ex: { ...e, type: "code" } });

const py = await loadPyodide({ indexURL: join(root, "node_modules", "pyodide") + "/" });
setupPyodide(py);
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
