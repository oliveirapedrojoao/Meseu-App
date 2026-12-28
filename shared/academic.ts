// Área "Aprofundar": citações, referências e bibliografia. Sem dependências, para servir
// o servidor, a versão estática, os testes e scripts/verificar_bibliografia.ts.
//
// Nos textos, cita-se pela chave de content/bibliografia.yaml:
//   @granovetter1973            → Granovetter (1973)
//   [@granovetter1973]          → (Granovetter, 1973)
//   [@burt2005, cap. 2; @coleman1988] → (Burt, 2005, cap. 2; Coleman, 1988)

export const REF_TYPES = {
  classica: "Literatura consolidada",
  atual: "Investigação contemporânea",
  ensino: "Recursos pedagógicos universitários",
  tecnica: "Documentação técnica e metodológica",
  digital: "Recursos digitais complementares",
} as const;
export type RefType = keyof typeof REF_TYPES;

export interface Reference {
  tipo: RefType;
  /** Autores em APA, separados por ponto e vírgula: "Borgatti, S. P.; Everett, M. G.". */
  autores: string;
  /** Ano, ou "s.d." em recursos sem data. */
  ano: number | string;
  titulo: string;
  /** Obra autónoma (livro, tese, relatório, sítio): o título vai em itálico. */
  livro?: boolean;
  /** O que vem depois do título: revista, volume e páginas, editora, universidade. */
  em?: string;
  doi?: string;
  isbn?: string;
  url?: string;
}
export type Bibliography = Record<string, Reference>;

export const SECTION_KINDS = {
  historia: "Enquadramento histórico",
  teoria: "Fundamentos teóricos",
  metodo: "O método em profundidade",
  debate: "Debates e críticas",
  caso: "Estudo de caso",
  relacoes: "Ligações entre disciplinas",
  tendencias: "Investigação atual",
} as const;
export type SectionKind = keyof typeof SECTION_KINDS;

export interface MethodCard {
  fundamentos: string;
  objetivos: string;
  pressupostos: string[];
  procedimento: string[];
  ferramentas: string;
  vantagens: string[];
  limites: string[];
  escolher: string;
  avaliar: string[];
}

export interface Deepening {
  seccoes: { tipo: SectionKind; titulo: string; md: string }[];
  codigo?: { titulo: string; md: string; code: string; runtime?: string; database?: string; document?: string };
  ficha?: MethodCard;
  termos: { termo: string; def: string }[];
  seminario: string[];
  /** Referências a acrescentar às que o texto já cita. */
  leituras?: string[];
}

const surname = (a: string) => a.split(",")[0].trim();

function authorList(autores: string) {
  return autores.split(";").map((a) => a.trim()).filter(Boolean);
}

/** "Granovetter", "Borgatti e Everett", "Lazer et al." (com "&" dentro de parênteses). */
export function shortAuthors(ref: Reference, joiner = "e") {
  const all = authorList(ref.autores);
  const names = all.filter((a) => a !== "et al.").map(surname);
  if (names.length === 1) return all.length > 1 ? `${names[0]} et al.` : names[0];
  if (names.length === 2 && all.length === 2) return `${names[0]} ${joiner} ${names[1]}`;
  return `${names[0]} et al.`;
}

/** Referência completa em Markdown, segundo a APA (7.ª edição). */
export function formatRef(ref: Reference) {
  const all = authorList(ref.autores).map((a) => (/[.)]$/.test(a) ? a : `${a}.`));
  const authors = all.length === 1 ? all[0]
    : all.at(-1) === "et al." ? `${all.slice(0, -1).join(", ")}, et al.`
    : `${all.slice(0, -1).join(", ")}, & ${all.at(-1)}`;
  const end = /[?!.]$/.test(ref.titulo) ? "" : ".";
  const title = ref.livro ? `*${ref.titulo}*${end}` : `${ref.titulo}${end}`;
  const link = ref.doi ? `https://doi.org/${ref.doi}` : ref.url;
  const isbn = !link && ref.isbn ? `ISBN ${ref.isbn}.` : "";
  return [authors, `(${ref.ano}).`, title, ref.em ? `${ref.em}.` : "", isbn, link ? `[${link.replace(/^https?:\/\//, "")}](${link})` : ""]
    .filter(Boolean)
    .join(" ");
}

const KEY = "[a-z][a-z0-9-]*[0-9a-z]";
const PAREN = new RegExp(`\\[(@${KEY}(?:, [^;\\]]+)?(?:; ?@${KEY}(?:, [^;\\]]+)?)*)\\]`, "g");
const NARRATIVE = new RegExp(`(^|[\\s(«"“—])@(${KEY})`, "g");

/** Aplica uma função ao texto fora de blocos e de fragmentos de código. */
function outsideCode(md: string, fn: (s: string) => string) {
  return md.split(/(```[\s\S]*?```|`[^`\n]*`)/).map((part, i) => (i % 2 ? part : fn(part))).join("");
}

export function citedKeys(md: string): string[] {
  const keys: string[] = [];
  outsideCode(md, (s) => {
    for (const m of s.matchAll(PAREN)) for (const c of m[1].split(";")) keys.push(c.trim().slice(1).split(",")[0]);
    for (const m of s.replace(PAREN, "").matchAll(NARRATIVE)) keys.push(m[2]);
    return s;
  });
  return keys;
}

/** Troca as chaves de citação por ligações para a lista de referências da lição. */
export function resolveCitations(md: string, bib: Bibliography) {
  const link = (key: string, label: string) => (bib[key] ? `[${label}](#ref-${key})` : `**[referência em falta: ${key}]**`);
  return outsideCode(md, (s) =>
    s
      .replace(PAREN, (_, inner: string) => {
        const parts = inner.split(";").map((c) => {
          const [key, ...loc] = c.trim().slice(1).split(",");
          const ref = bib[key];
          return link(key, ref ? [shortAuthors(ref, "&"), ref.ano, ...loc.map((l) => l.trim())].join(", ") : key);
        });
        return `(${parts.join("; ")})`;
      })
      .replace(NARRATIVE, (_, before: string, key: string) => `${before}${link(key, bib[key] ? `${shortAuthors(bib[key])} (${bib[key].ano})` : key)}`)
  );
}

/** Todo o texto de uma lição onde pode haver citações. */
export function deepeningTexts(d: Deepening): string[] {
  const f = d.ficha;
  return [
    ...d.seccoes.map((s) => s.md),
    d.codigo?.md ?? "",
    ...(f ? [f.fundamentos, f.objetivos, f.ferramentas, f.escolher, ...f.pressupostos, ...f.procedimento, ...f.vantagens, ...f.limites, ...f.avaliar] : []),
    ...d.termos.map((t) => t.def),
    ...d.seminario,
  ];
}

export function lessonKeys(d: Deepening): string[] {
  return [...new Set([...deepeningTexts(d).flatMap(citedKeys), ...(d.leituras ?? [])])];
}

/** Referências de uma lição agrupadas por tipo e por ordem alfabética. */
export function groupRefs(keys: string[], bib: Bibliography) {
  return (Object.keys(REF_TYPES) as RefType[])
    .map((tipo) => ({
      tipo,
      label: REF_TYPES[tipo],
      refs: keys
        .filter((k) => bib[k]?.tipo === tipo)
        .sort((a, b) => bib[a].autores.localeCompare(bib[b].autores, "pt") || String(bib[a].ano).localeCompare(String(bib[b].ano))),
    }))
    .filter((g) => g.refs.length);
}

export function readingMinutes(d: Deepening) {
  const words = deepeningTexts(d).join(" ").split(/\s+/).length;
  return Math.max(1, Math.round(words / 180));
}

/** Área "Aprofundar" de um curso, só com as referências que as suas lições usam. */
export function deepeningOf(file: { course: string; lessons: Record<string, Deepening> } | undefined, bib: Bibliography) {
  const lessons = file?.lessons ?? {};
  const keys = new Set(Object.values(lessons).flatMap(lessonKeys));
  return { lessons, refs: Object.fromEntries([...keys].filter((k) => bib[k]).map((k) => [k, bib[k]])) };
}

export interface BibliographyEntry { key: string; ref: Reference; usedIn: { course: string; lesson: string }[] }

export function bibliographyIndex(files: { course: string; lessons: Record<string, Deepening> }[], bib: Bibliography): BibliographyEntry[] {
  const used = new Map<string, { course: string; lesson: string }[]>();
  for (const f of files)
    for (const [lesson, d] of Object.entries(f.lessons))
      for (const k of lessonKeys(d)) used.set(k, [...(used.get(k) ?? []), { course: f.course, lesson }]);
  return Object.entries(bib)
    .map(([key, ref]) => ({ key, ref, usedIn: used.get(key) ?? [] }))
    .sort((a, b) => a.ref.autores.localeCompare(b.ref.autores, "pt") || String(a.ref.ano).localeCompare(String(b.ref.ano)));
}
