import { readdirSync, readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import YAML from "yaml";

// Os conteúdos (cursos, projetos, desafios) vivem em ficheiros YAML na pasta content/.
// São lidos em cada pedido (com cache invalidada por data de modificação em produção
// seria possível), por isso adicionar um curso não exige reconstruir a aplicação.
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const contentDir = process.env.HUMANCODE_CONTENT ?? join(root, "content");

function readYaml<T>(file: string): T {
  return YAML.parse(readFileSync(file, "utf-8")) as T;
}

function readDir<T>(sub: string): T[] {
  const dir = join(contentDir, sub);
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith(".yaml") || f.endsWith(".yml"))
    .sort()
    .map((f) => readYaml<T>(join(dir, f)));
}

type Obj = Record<string, any>;

export function listCourses() {
  return readDir<Obj>("courses")
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
    .map(({ lessons, ...meta }) => ({
      ...meta,
      lessons: (lessons ?? []).map((l: Obj) => ({
        id: l.id,
        title: l.title,
        question: l.question,
        duration: l.duration,
        skills: l.skills ?? [],
        exerciseIds: (l.apply ?? []).map((e: Obj) => e.id),
      })),
    }));
}

export function getCourse(id: string) {
  return readDir<Obj>("courses").find((c) => c.id === id);
}

export function listProjects() {
  return readDir<Obj>("projects")
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
    .map(({ steps, ...meta }) => ({
      ...meta,
      stepIds: (steps ?? []).map((s: Obj) => s.id),
    }));
}

export function getProject(id: string) {
  return readDir<Obj>("projects").find((p) => p.id === id);
}

export function getChallenges() {
  const file = join(contentDir, "challenges.yaml");
  return existsSync(file) ? readYaml<{ daily: Obj[]; weekly: Obj[] }>(file) : { daily: [], weekly: [] };
}

export function getCatalog() {
  const file = join(contentDir, "catalog.yaml");
  return existsSync(file) ? readYaml<Obj>(file) : { paths: [] };
}

function dayOfYear(d: Date) {
  const start = Date.UTC(d.getUTCFullYear(), 0, 0);
  return Math.floor((d.getTime() - start) / 864e5);
}

export function challengesFor(date = new Date()) {
  const { daily, weekly } = getChallenges();
  const doy = dayOfYear(date);
  const week = Math.floor(doy / 7);
  return {
    date: date.toISOString().slice(0, 10),
    week: `${date.getUTCFullYear()}-S${String(week).padStart(2, "0")}`,
    daily: daily.length ? daily[doy % daily.length] : null,
    weekly: weekly.length ? weekly[week % weekly.length] : null,
  };
}
