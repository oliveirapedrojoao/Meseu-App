// Valida todos os exercícios de código: cada solução tem de passar nos testes
// e cada código inicial tem de falhar (para garantir que os testes verificam algo).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import YAML from "yaml";
import { loadPyodide } from "pyodide";
import { setupPyodide, writeDataFiles, runPython } from "../shared/pyRunner.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dataDir = join(root, "public", "dados");
const files = Object.fromEntries(readdirSync(dataDir).map((f) => [f, readFileSync(join(dataDir, f), "utf-8")]));

interface Ex { id: string; type?: string; starter?: string; tests?: string; solution?: string; code?: string }
const cases: { name: string; ex: Ex }[] = [];
const load = (p: string) => YAML.parse(readFileSync(join(root, "content", p), "utf-8"));

for (const f of readdirSync(join(root, "content", "courses"))) {
  const c = load(`courses/${f}`);
  for (const l of c.lessons) {
    for (const e of l.apply ?? []) if (e.type === "code") cases.push({ name: `${c.id}/${l.id}/${e.id}`, ex: e });
    for (const b of l.learn ?? []) if (b.type === "code" && b.runnable) cases.push({ name: `${c.id}/${l.id}/learn`, ex: { id: "learn", code: b.code } });
    if (l.experiment?.code) cases.push({ name: `${c.id}/${l.id}/experiment`, ex: { id: "exp", code: l.experiment.code } });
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

for (const { name, ex } of cases) {
  test(name, () => {
    writeDataFiles(py, files);
    if (ex.code) {
      const r = runPython(py, ex.code);
      assert.equal(r.error, null, `Exemplo com erro:\n${r.error}`);
      return;
    }
    assert.ok(ex.tests, "exercício sem testes");
    assert.ok(ex.solution, "exercício sem solução");
    const ok = runPython(py, ex.solution!, ex.tests!);
    assert.equal(ok.error, null, `A solução dá erro:\n${ok.error}`);
    assert.ok(ok.test?.passed, `A solução não passa: ${ok.test?.message}`);
    const bad = runPython(py, ex.starter ?? "", ex.tests!);
    assert.ok(!bad.test?.passed, "O código inicial já passa nos testes");
  });
}
