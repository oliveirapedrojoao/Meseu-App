// Área "Aprofundar": estrutura completa, citações que existem e código que corre.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import YAML from "yaml";
import {
  citedKeys, deepeningTexts, formatRef, lessonKeys, REF_TYPES, resolveCitations, SECTION_KINDS, shortAuthors,
  type Bibliography, type Deepening,
} from "../shared/academic.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "content");
const load = (p: string) => YAML.parse(readFileSync(join(root, p), "utf-8"));
const bib: Bibliography = load("bibliografia.yaml");
const only = process.env.APROFUNDAR; // ex.: APROFUNDAR=redes-estrutura-social, para rever uma unidade

const REQUIRED = ["historia", "teoria", "metodo", "debate", "caso", "tendencias"];

const bibTexts = Object.entries(bib);
test("cada referência tem os dados mínimos e uma forma de ser encontrada", () => {
  for (const [key, r] of bibTexts) {
    assert.ok(r.tipo in REF_TYPES, `${key}: tipo ${r.tipo}`);
    assert.ok(r.autores && r.titulo && r.ano, `${key}: faltam dados`);
    assert.ok(typeof r.ano === "number" ? r.ano > 1600 && r.ano < 2030 : r.ano === "s.d.", `${key}: ano ${r.ano}`);
    assert.ok(r.doi || r.isbn || r.url, `${key}: sem DOI, ISBN nem URL`);
    if (r.doi) assert.match(r.doi, /^10\.\d{4,9}\/\S+$/, `${key}: DOI`);
    if (r.url) assert.match(r.url, /^https?:\/\//, `${key}: URL`);
    if (r.isbn) assert.ok(validIsbn(r.isbn), `${key}: ISBN ${r.isbn} não é válido`);
  }
});

function validIsbn(isbn: string) {
  const d = isbn.replace(/[- ]/g, "");
  if (!/^\d{13}$/.test(d)) return false;
  return [...d].reduce((s, c, i) => s + Number(c) * (i % 2 ? 3 : 1), 0) % 10 === 0;
}

test("a bibliografia não repete obras nem guarda referências por citar", () => {
  const seen = new Map<string, string>();
  for (const [key, r] of bibTexts) {
    const id = (r.doi ?? r.url ?? r.isbn)!.toLowerCase();
    // Capítulos do mesmo livro podem partilhar o DOI do volume.
    const dup = seen.get(id);
    assert.ok(!dup || bib[dup].titulo !== r.titulo, `${key} e ${dup} são a mesma obra`);
    seen.set(id, key);
  }
  if (only) return;
  const cited = new Set(readdirSync(join(root, "aprofundar")).flatMap((f) => Object.values(load(`aprofundar/${f}`).lessons as Record<string, Deepening>).flatMap(lessonKeys)));
  assert.deepEqual(bibTexts.map(([k]) => k).filter((k) => !cited.has(k)), [], "referências que nenhuma lição usa");
});

for (const f of readdirSync(join(root, "courses")).sort()) {
  const course = load(`courses/${f}`) as { id: string; lessons: { id: string; method?: string }[] };
  if (only && !only.split(",").includes(course.id)) continue;
  test(`aprofundar: ${course.id}`, () => {
    const file = join(root, "aprofundar", f);
    assert.ok(existsSync(file), `falta content/aprofundar/${f}`);
    const data = load(`aprofundar/${f}`) as { course: string; lessons: Record<string, Deepening> };
    assert.equal(data.course, course.id);
    assert.deepEqual(Object.keys(data.lessons), course.lessons.map((l) => l.id));
    const problems: string[] = [];
    for (const l of course.lessons) {
      const d = data.lessons[l.id];
      const say = (m: string) => problems.push(`${l.id}: ${m}`);
      const kinds = d.seccoes.map((s) => s.tipo);
      for (const k of kinds) if (!(k in SECTION_KINDS)) say(`secção desconhecida ${k}`);
      for (const k of REQUIRED) if (!kinds.includes(k as never)) say(`falta a secção ${k}`);
      for (const s of d.seccoes) if (s.md.split(/\s+/).length < 60) say(`secção curta: ${s.titulo}`);
      const words = deepeningTexts(d).join(" ").split(/\s+/).length;
      if (words < 800) say(`só ${words} palavras`);
      if (d.termos.length < 4 || d.termos.some((t) => !t.termo || !t.def)) say("terminologia incompleta");
      if (d.seminario.length < 3) say("menos de 3 perguntas de seminário");
      if (Boolean(l.method) !== Boolean(d.ficha)) say(l.method ? "falta a ficha metodológica" : "ficha sem metodologia");
      if (d.ficha) for (const k of ["pressupostos", "procedimento", "vantagens", "limites", "avaliar"] as const) if (d.ficha[k].length < 2) say(`ficha: ${k}`);
      const keys = lessonKeys(d);
      for (const k of keys) if (!bib[k]) say(`referência em falta: ${k}`);
      const types = keys.map((k) => bib[k]?.tipo);
      if (keys.length < 6) say(`só ${keys.length} referências`);
      if (types.filter((t) => t === "classica").length < 2) say("menos de 2 obras consolidadas");
      if (!types.includes("atual")) say("sem investigação contemporânea");
      if (!types.some((t) => t === "ensino" || t === "tecnica" || t === "digital")) say("sem recursos de ensino, técnicos ou digitais");
      // Quase tudo o que está na bibliografia da lição tem de estar no texto, a fundamentar alguma coisa.
      const inText = new Set(deepeningTexts(d).flatMap(citedKeys));
      if (inText.size < keys.length * 0.6) say(`só ${inText.size} de ${keys.length} referências citadas no texto`);
    }
    assert.deepEqual(problems, []);
  });
}

test("citações e referências em APA", () => {
  const b: Bibliography = {
    a1990: { tipo: "classica", autores: "Silva, A. B.", ano: 1990, titulo: "Um título", em: "*Revista*, *1*(2), 3–4", doi: "10.1000/x" },
    b2001: { tipo: "atual", autores: "Silva, A.; Costa, B.", ano: 2001, titulo: "Livro", livro: true, em: "Editora", isbn: "9780306406157" },
    c2020: { tipo: "atual", autores: "Um, A.; Dois, B.; Três, C.", ano: 2020, titulo: "Porquê?", url: "https://exemplo.pt" },
  };
  assert.equal(resolveCitations("Como diz @a1990, sim [@b2001, cap. 2; @c2020].", b),
    "Como diz [Silva (1990)](#ref-a1990), sim ([Silva & Costa, 2001, cap. 2](#ref-b2001); [Um et al., 2020](#ref-c2020)).");
  assert.equal(resolveCitations("`@a1990` e ana@exemplo.pt", b), "`@a1990` e ana@exemplo.pt");
  assert.deepEqual(citedKeys("x [@a1990; @b2001] e @c2020."), ["a1990", "b2001", "c2020"]);
  assert.equal(shortAuthors(b.b2001), "Silva e Costa");
  assert.equal(formatRef(b.a1990), "Silva, A. B. (1990). Um título. *Revista*, *1*(2), 3–4. [doi.org/10.1000/x](https://doi.org/10.1000/x)");
  assert.equal(formatRef(b.b2001), "Silva, A., & Costa, B. (2001). *Livro*. Editora. ISBN 9780306406157.");
  assert.equal(formatRef(b.c2020), "Um, A., Dois, B., & Três, C. (2020). Porquê? [exemplo.pt](https://exemplo.pt)");
});
