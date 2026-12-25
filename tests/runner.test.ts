import { test } from "node:test";
import assert from "node:assert/strict";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { loadPyodide } from "pyodide";
import { setupPyodide, runPython } from "../shared/pyRunner.ts";
import { parseTraceback } from "../shared/pyErrors.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const py = await loadPyodide({ indexURL: join(root, "node_modules", "pyodide") + "/" });
setupPyodide(py);

test("execução sem testes não devolve verificação", () => {
  const r = runPython(py, "print('olá')", null);
  assert.equal(r.stdout, "olá\n");
  assert.equal(r.test, null);
});

test("traceback mostra só as linhas do utilizador", () => {
  const r = runPython(py, "x = 1\ny = '2' + x\n");
  assert.ok(r.error);
  assert.ok(!r.error!.includes("_hc_run"), r.error!);
  const tb = parseTraceback(r.error!);
  assert.equal(tb.type, "TypeError");
  assert.equal(tb.line, 2);
});

test("erro de sintaxe é reportado com linha", () => {
  const r = runPython(py, "print('a'\n");
  const tb = parseTraceback(r.error!);
  assert.equal(tb.type, "SyntaxError");
});

test("gráficos ficam registados e intercalados com a saída", () => {
  const r = runPython(py, "from humancode import grafico_barras\nprint('antes')\ngrafico_barras({'a': 2, 'b': 5}, titulo='t')\nprint('depois')");
  assert.equal(r.charts.length, 1);
  assert.deepEqual(r.charts[0].data, [["b", 5], ["a", 2]]);
  assert.equal(r.charts[0].pos, "antes\n".length);
});

test("input() explica que não está disponível", () => {
  const r = runPython(py, "input('?')");
  assert.match(r.error!, /input\(\) não está disponível/);
});

test("teste falhado devolve mensagem", () => {
  const r = runPython(py, "x = 1", "assert x == 2, 'x devia ser 2'");
  assert.deepEqual(r.test, { passed: false, message: "x devia ser 2" });
});
