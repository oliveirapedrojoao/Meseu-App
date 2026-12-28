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

interface Record_ { titles: string[]; authors: string[]; years: number[]; volume?: string; issue?: string; pages?: string; container?: string }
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
const fromCsl = (m: any): Record_ => ({
  titles: [m.title, m["original-title"], m.subtitle && [].concat(m.title).map((t: string) => `${t}: ${[].concat(m.subtitle).join(" ")}`)].flat(2).filter(Boolean),
  authors: [...(m.author ?? []), ...(m.editor ?? [])].map((a: any) => a.family ?? a.name ?? a.literal ?? "").filter(Boolean),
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

function compare(ref: Reference, rec: Record_): string[] {
  const out: string[] = [];
  const best = Math.max(0, ...rec.titles.map((t) => similar(ref.titulo, t)));
  if (best < 0.75) out.push(`título: "${rec.titles[0]}"`);
  const first = norm(ref.autores.split(";")[0].split(",")[0]);
  if (rec.authors.length && !rec.authors.some((a) => norm(a) === first || norm(a).includes(first) || first.includes(norm(a)))) out.push(`autores: ${rec.authors.slice(0, 4).join("; ")}`);
  if (rec.authors.length && !ref.autores.includes("et al.")) {
    const mine = ref.autores.split(";").map((a) => norm(a.split(",")[0]));
    const theirs = [...new Set(rec.authors.map(norm))];
    if (!ref.livro && Math.abs(mine.length - theirs.length) > 0) out.push(`n.º de autores: ${mine.length} aqui, ${theirs.length} no registo (${rec.authors.join("; ")})`);
  }
  if (rec.years.length && !rec.years.includes(Number(ref.ano))) out.push(`ano: ${[...new Set(rec.years)].join("/")}`);
  if (!ref.livro && ref.em) {
    const vol = ref.em.match(/, \*(\d+)\*/)?.[1];
    if (vol && rec.volume && vol !== rec.volume) out.push(`volume: ${rec.volume}`);
    const page = ref.em.match(/([A-Za-z]?\d+)[–-][A-Za-z]?\d+\)?\.?(?: .*)?$/)?.[1];
    const theirs = rec.pages?.split(/[-–]/)[0];
    if (page && theirs && /\d/.test(theirs) && page !== theirs) out.push(`páginas: ${rec.pages}`);
  }
  return out;
}

const list = Object.entries(bib).filter(([k, r]) => r.doi && (!only.length || only.includes(k)));
const report: Record<string, string[]> = {};
let missing = 0;
await Promise.all(
  Array.from({ length: 6 }, async () => {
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
