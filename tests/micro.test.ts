// Verifica todos os exercícios curtos (content/micro) executando o código:
// a resposta certa tem de funcionar e nenhuma alternativa pode dar o mesmo resultado.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import YAML from "yaml";
import { loadPyodide } from "pyodide";
import initSqlJs from "sql.js";
import { loadLibs, runPython, setupPyodide, writeDataFiles, type RunResult } from "../shared/pyRunner.ts";
import { runLang, type Runtime } from "../shared/langRunner.ts";
import { GAP, lessonSteps, parseStep, type Step } from "../shared/micro.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dataDir = join(root, "public", "dados");
const files = Object.fromEntries(readdirSync(dataDir).map((f) => [f, readFileSync(join(dataDir, f), "utf-8")]));
const load = (dir: string) =>
  readdirSync(join(root, "content", dir)).map((f) => YAML.parse(readFileSync(join(root, "content", dir, f), "utf-8")));
const courses = load("courses");
const micros = load("micro");

const py = await loadPyodide({ indexURL: join(root, "node_modules", "pyodide") + "/" });
setupPyodide(py);
// Bibliotecas externas das lições (descarregadas e verificadas por scripts/copy-pyodide.mjs).
await loadLibs(py, "import pandas, networkx, bs4, numpy", (f) => join(root, "node_modules", ".cache", "humancode-pylibs", f));
writeDataFiles(py, files);
const SQL = await initSqlJs();

function run(s: Step, code: string): RunResult {
  if (s.rt === "python") return runPython(py, code, null);
  return runLang(s.rt as Exclude<Runtime, "python">, code, null, { files, SQL, database: s.database, document: s.document });
}
/** Resultado comparável: texto (Python/JS) ou células da tabela (SQL/XPath). */
function result(s: Step, code: string): string {
  const r = run(s, code);
  if (r.error) return `ERRO ${r.error.split("\n").at(-1)}`;
  if (s.rt === "sql" || s.rt === "xpath") {
    const t = r.charts[0] as unknown as { rows: string[][] } | undefined;
    return (t?.rows ?? []).map((row) => (s.rt === "xpath" ? row.slice(1) : row).join(" | ")).join("\n");
  }
  return r.stdout.trimEnd() + (r.charts.length && s.rt !== "xml" ? `[${r.charts.length} gráfico]` : "");
}
const failed = (out: string) => out.startsWith("ERRO");
const fillGap = (code: string | undefined, text: string) => (code ? code.replace(GAP, () => text) : text);

test("todas as lições têm exercícios curtos e nenhum fica órfão", () => {
  const expected = courses.flatMap((c) => c.lessons.map((l: { id: string }) => `${c.id}/${l.id}`)).sort();
  const got = micros.flatMap((m) => Object.keys(m.lessons).map((l) => `${m.course}/${l}`)).sort();
  assert.deepEqual(got, expected);
});

for (const m of micros) {
  const course = courses.find((c) => c.id === m.course);
  for (const [lessonId, raws] of Object.entries(m.lessons as Record<string, Record<string, any>[]>)) {
    const lesson = course.lessons.find((l: { id: string }) => l.id === lessonId);
    test(`${m.course}/${lessonId}`, () => {
      const steps = lessonSteps(course.id, { ...lesson, micro: raws }, course);
      const questions = steps.filter((s) => s.kind !== "learn");
      assert.ok(questions.length >= 6, `só ${questions.length} perguntas`);
      const problems: string[] = [];
      raws.forEach((raw, i) => {
        const s = parseStep(raw, `m${i}`, {
          runtime: lesson.runtime ?? course.runtime,
          database: lesson.database ?? course.database,
          document: lesson.document ?? course.document,
        });
        const bad = (msg: string) => problems.push(`#${i} (${Object.keys(raw)[0]}): ${msg}`);
        const code = s.rt !== "text" && raw.check !== false;
        if (s.kind === "learn" && s.code && code) {
          const out = result(s, s.code);
          if (failed(out)) bad(out);
        }
        if (s.kind === "choice") {
          const texts = s.options.map((o) => o.text);
          if (new Set(texts).size !== texts.length) bad("opções repetidas");
          if (s.options.filter((o) => o.correct).length !== 1) bad("tem de haver exatamente uma opção certa");
          const right = s.options[0].text;
          if (s.variant === "output" && code) {
            const out = result(s, s.code!);
            if (out !== right) bad(`esperava «${right}», obtive «${out}»`);
          }
          if (s.variant === "fill") {
            if (!s.code!.includes(GAP)) bad("falta a lacuna ___");
            if (code) {
              const out = result(s, fillGap(s.code, right));
              if (failed(out)) bad(out);
              if (raw.r !== undefined && out !== raw.r) bad(`esperava «${raw.r}», obtive «${out}»`);
              for (const o of s.options.slice(1)) if (result(s, fillGap(s.code, o.text)) === out) bad(`a alternativa «${o.text}» dá o mesmo resultado`);
            }
          }
        }
        if (s.kind === "type") {
          if (!s.code.includes(GAP)) bad("falta a lacuna ___");
          if (code)
            for (const a of s.accept) {
              const out = result(s, fillGap(s.code, a));
              if (failed(out)) bad(`«${a}»: ${out}`);
              if (raw.r !== undefined && out !== raw.r) bad(`«${a}»: esperava «${raw.r}», obtive «${out}»`);
            }
        }
        if (s.kind === "build") {
          if (s.code && !s.code.includes(GAP)) bad("falta a lacuna ___");
          if (code) {
            const sep = s.rt === "xpath" ? "" : " ";
            const outs = s.answers.map((a) => result(s, fillGap(s.code, a.join(sep))));
            outs.forEach((o, k) => {
              if (failed(o)) bad(`resposta ${k}: ${o}`);
              if (o !== outs[0]) bad("as respostas alternativas dão resultados diferentes");
            });
          }
        }
        if (s.kind === "order" && !s.text && code) {
          const n = s.items.length;
          const out = result(s, s.items.join("\n"));
          if (failed(out)) bad(out);
          if (raw.r !== undefined && out !== raw.r) bad(`esperava «${raw.r}», obtive «${out}»`);
          const accepted = new Set(s.accept.map((o) => o.join()));
          for (const o of s.accept) if (result(s, o.map((x) => s.items[x]).join("\n")) !== out) bad(`a ordem ${o} não dá o mesmo resultado`);
          if (!raw.swap)
            for (let k = 0; k < n - 1; k++) {
              const o = s.items.map((_, x) => x);
              [o[k], o[k + 1]] = [o[k + 1], o[k]];
              if (!accepted.has(o.join()) && result(s, o.map((x) => s.items[x]).join("\n")) === out) bad(`trocar as linhas ${k + 1} e ${k + 2} dá o mesmo resultado`);
            }
        }
        if (s.kind === "match") {
          if (s.pairs.length < 3 || s.pairs.length > 5) bad("usa 3 a 5 pares");
          if (new Set(s.pairs.map((p) => p[1])).size !== s.pairs.length) bad("pares com a mesma resposta");
        }
        if (s.kind === "bug" && code) {
          const before = result(s, s.lines.join("\n"));
          const after = result(s, s.lines.map((l, k) => (k === s.line - 1 ? s.fix : l)).join("\n"));
          if (failed(after)) bad(`a correção dá erro: ${after}`);
          if (before === after) bad("a correção não muda o resultado");
        }
      });
      assert.deepEqual(problems, []);
    });
  }
}
