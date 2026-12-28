// Confirma na Crossref (e, em falta, na DataCite e em doi.org) que cada DOI de
// content/bibliografia.yaml existe e corresponde ao título, ao primeiro autor, ao ano, ao volume
// e às páginas indicadas.
//   npm run bibliografia              → todas as referências
//   npm run bibliografia -- burt1992  → só as chaves indicadas
// Guarda as respostas em node_modules/.cache/humancode-bib, para não repetir pedidos.
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import YAML from "yaml";
import type { Bibliography, Reference } from "../shared/academic.ts";

const root = join(import.meta.dirname, "..");
const cache = join(root, "node_modules", ".cache", "humancode-bib");
mkdirSync(cache, { recursive: true });
const bib: Bibliography = YAML.parse(readFileSync(join(root, "content", "bibliografia.yaml"), "utf-8"));
const only = process.argv.slice(2);

interface Record_ { titles: string[]; authors: string[]; editors?: string[]; years: number[]; volume?: string; issue?: string; pages?: string; container?: string }
const headers = { "User-Agent": "humancode-bibliografia/1.0", Accept: "application/json" };

async function get(url: string, accept?: string): Promise<any | null> {
  for (let i = 0; ; i++) {
    const res = await fetch(url, { headers: accept ? { ...headers, Accept: accept } : headers }).catch((e) => ({ status: 0, ok: false, error: e }) as any);
    if (res.ok) return res.json();
    if (res.status === 404) return null;
    if (i >= 4) throw new Error(`${url}: ${res.status || res.error?.message}`);
    await new Promise((r) => setTimeout(r, 1000 * 2 ** i));
  }
}

const yearsOf = (m: any) =>
  ["published-print", "published-online", "published", "issued", "content-created"].map((k) => m[k]?.["date-parts"]?.[0]?.[0]).filter(Boolean);
const names = (l: any[] | undefined): string[] => (l ?? []).map((a) => a.family ?? a.name ?? a.literal ?? "").filter(Boolean);
const fromCsl = (m: any): Record_ => ({
  titles: [m.title, m["original-title"], m.subtitle && [].concat(m.title).map((t: string) => `${t}: ${[].concat(m.subtitle).join(" ")}`)].flat(2).filter(Boolean),
  authors: names(m.author),
  editors: names(m.editor),
  years: yearsOf(m),
  volume: m.volume, issue: m.issue, pages: m.page ?? m["article-number"], container: [].concat(m["container-title"] ?? [])[0],
});

async function lookup(doi: string): Promise<Record_ | null> {
  const file = join(cache, encodeURIComponent(doi.toLowerCase()) + ".json");
  if (existsSync(file)) return JSON.parse(readFileSync(file, "utf-8"));
  const id = encodeURIComponent(doi).replace(/%2F/g, "/");
  let rec: Record_ | null = null;
  const cr = await get(`https://api.crossref.org/works/${id}`);
  if (cr) rec = fromCsl(cr.message);
  if (!rec) {
    const dc = (await get(`https://api.datacite.org/dois/${id}`))?.data?.attributes;
    if (dc) rec = { titles: dc.titles.map((t: any) => t.title), authors: dc.creators.map((a: any) => a.familyName ?? a.name), years: [dc.publicationYear], container: dc.publisher?.name ?? dc.publisher };
  }
  if (!rec) {
    const csl = await get(`https://doi.org/${id}`, "application/vnd.citationstyles.csl+json").catch(() => null);
    if (csl) rec = fromCsl(csl);
  }
  if (rec) writeFileSync(file, JSON.stringify(rec));
  return rec;
}

const norm = (s: string) =>
  s.replace(/<[^>]+>/g, " ").replace(/&[a-z]+;/g, " ").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/ß/g, "ss").replace(/ø/g, "o").replace(/ł/g, "l").replace(/[^a-z0-9]+/g, " ").trim();
const words = (s: string) => new Set(norm(s).split(" ").filter((w) => w.length > 2));
/** Parte das palavras do título mais curto que aparecem no outro. */
function similar(a: string, b: string) {
  const [x, y] = [words(a), words(b)].sort((p, q) => p.size - q.size);
  return x.size ? [...x].filter((w) => y.has(w)).length / x.size : 0;
}

/** "Suppl. 1" e "suppl_1", "1–2" e "1-2", "04" e "4" são o mesmo número. */
const issueId = (s: string) => s.toLowerCase().replace(/suppl(ement)?\.?/g, "s").replace(/[–/-]/g, "-").replace(/\b0+(?=\d)/g, "").replace(/[^a-z0-9-]/g, "");

function compare(ref: Reference, rec: Record_): string[] {
  const out: string[] = [];
  const best = Math.max(0, ...rec.titles.map((t) => similar(ref.titulo, t)));
  if (best < 0.75) out.push(`título: "${rec.titles[0]}"`);
  // Livros organizados: a Crossref regista os organizadores em "editor".
  const theirs = rec.authors.length ? rec.authors : rec.editors ?? [];
  const mine = ref.autores.split(";").map((x) => x.trim()).filter((x) => x && x !== "et al.").map((x) => x.split(",")[0]);
  if (theirs.length) {
    const has = (x: string) => theirs.some((t) => norm(t) === norm(x) || norm(t).includes(norm(x)) || norm(x).includes(norm(t)));
    const wrong = mine.filter((x) => !has(x));
    if (wrong.length) out.push(`autores que não estão no registo: ${wrong.join("; ")} (registo: ${theirs.slice(0, 8).join("; ")})`);
    else if (norm(theirs[0]) !== norm(mine[0]) && !norm(theirs[0]).includes(norm(mine[0])) && !norm(mine[0]).includes(norm(theirs[0]))) out.push(`ordem dos autores: ${theirs.slice(0, 5).join("; ")}`);
    if (!ref.autores.includes("et al.") && mine.length !== theirs.length) out.push(`n.º de autores: ${mine.length} aqui, ${theirs.length} no registo (${theirs.join("; ")})`);
    if (ref.autores.includes("et al.") && theirs.length <= mine.length) out.push(`"et al." a mais: ${theirs.join("; ")}`);
  }
  // Um ano de diferença é a publicação antecipada em linha; muito depois é uma reedição digital.
  if (rec.years.length && rec.years.every((y) => Math.abs(y - Number(ref.ano)) > 1)) out.push(`ano: ${[...new Set(rec.years)].join("/")}`);
  if (!ref.livro && ref.em) {
    const vol = ref.em.match(/, \*(\d+)\*/)?.[1];
    if (vol && rec.volume && vol !== rec.volume) out.push(`volume: ${rec.volume}`);
    const issue = ref.em.match(/, \*\d+\*\(([^)]+)\)/)?.[1];
    if (issue && rec.issue && issueId(issue) !== issueId(rec.issue)) out.push(`número: ${rec.issue}`);
    const page = ref.em.match(/([A-Za-z]?\d+)[–-][A-Za-z]?\d+\)?\.?(?: .*)?$/)?.[1];
    const start = rec.pages?.split(/[-–]/)[0];
    if (page && start && /\d/.test(start) && page !== start) out.push(`páginas: ${rec.pages}`);
  }
  return out;
}

const list = Object.entries(bib).filter(([k, r]) => r.doi && (!only.length || only.includes(k)));
const report: Record<string, string[]> = {};
let missing = 0;
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let job = list.shift(); job; job = list.shift()) {
      const [key, ref] = job;
      try {
        const rec = await lookup(ref.doi!);
        const diff = rec ? compare(ref, rec) : ["DOI sem registo"];
        if (!rec) missing++;
        if (diff.length) report[key] = diff;
      } catch (e) {
        report[key] = [`não foi possível verificar: ${(e as Error).message}`];
      }
    }
  })
);
const total = Object.values(bib).filter((r) => r.doi).length;
for (const [k, d] of Object.entries(report).sort()) console.log(`${k} (${bib[k].autores.split(",")[0]}, ${bib[k].ano}; ${bib[k].doi})\n   ${d.join("\n   ")}`);
console.log(`\n${only.length || total} DOI vistos, ${Object.keys(report).length} com diferenças a rever, ${missing} sem registo.`);
console.log(`Sem DOI (a confirmar à mão): ${Object.values(bib).length - total}`);
