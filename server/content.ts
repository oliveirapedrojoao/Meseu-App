import { readdirSync, readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import YAML from "yaml";
import { bibliographyIndex, deepeningOf, type Bibliography, type Deepening } from "../shared/academic.ts";
import { attachMicro, pickChallenges, summarizeCourses, summarizeProjects } from "../shared/contentCore.ts";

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
  return summarizeCourses(readDir<Obj>("courses"));
}

export function getCourse(id: string) {
  const course = readDir<Obj>("courses").find((c) => c.id === id);
  return course && attachMicro([course], readDir<Obj>("micro"))[0];
}

type DeepeningFile = { course: string; lessons: Record<string, Deepening> };

function readBibliography() {
  const file = join(contentDir, "bibliografia.yaml");
  return existsSync(file) ? readYaml<Bibliography>(file) : {};
}

/** Área "Aprofundar" das lições de um curso, com as referências citadas. */
export function getDeepening(id: string) {
  return deepeningOf(readDir<DeepeningFile>("aprofundar").find((f) => f.course === id), readBibliography());
}

export function getBibliography() {
  return bibliographyIndex(readDir<DeepeningFile>("aprofundar"), readBibliography());
}

export function listProjects() {
  return summarizeProjects(readDir<Obj>("projects"));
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

export function challengesFor(date = new Date()) {
  return pickChallenges(getChallenges(), date);
}
