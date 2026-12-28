export interface Profile {
  onboarded?: boolean;
  area?: string;
  role?: string;
  experience?: "none" | "tools" | "some";
  mathComfort?: number;
  interests?: string[];
  goal?: string;
  diagnosticScore?: number;
  recommendedStart?: string;
  level?: string;
}

export interface User {
  id: number;
  email: string;
  name: string;
  profile: Profile;
  createdAt: string;
}

export type ProgressMap = Record<string, Record<string, Record<string, any>>>;

export type Runtime = "python" | "javascript" | "sql" | "xml" | "xpath";
/** Onde e como executar código: linguagem, base de dados (SQL) e documento (XPath). */
export interface RunSpec {
  runtime?: Runtime;
  database?: string;
  document?: string;
}

export interface QuizOption { text: string; correct?: boolean; feedback?: string }

export interface QuizExercise { id: string; type: "quiz"; question: string; options: QuizOption[] }
export interface OrderExercise { id: string; type: "order"; prompt: string; items: string[]; explanation?: string }
export interface CodeExercise extends RunSpec {
  id: string;
  type: "code";
  title?: string;
  prompt: string;
  starter?: string;
  tests: string;
  hints?: string[];
  solution?: string;
}
export type Exercise = QuizExercise | OrderExercise | CodeExercise;

export type LearnBlock =
  | { type: "text"; md: string }
  | ({ type: "code"; code: string; caption?: string; runnable?: boolean } & RunSpec)
  | { type: "callout"; variant: "method" | "ethics" | "tip"; title: string; md: string }
  | {
      type: "animation";
      title?: string;
      code: string;
      frames: { line: number; vars: Record<string, unknown>; out?: string; note?: string }[];
    };

export interface Lesson extends RunSpec {
  id: string;
  title: string;
  /** Metodologia de investigação que a lição ensina (ex. "Text Mining (Mineração de Texto)"). */
  method?: string;
  duration: number;
  skills: string[];
  question: string;
  /** O que a pessoa consegue fazer no fim (2 ou 3 frases curtas, com verbo no infinitivo). */
  objectives: string[];
  /** Leituras para continuar, em Markdown, com referência verificada (DOI sempre que exista). */
  readings?: string[];
  intro?: string;
  learn: LearnBlock[];
  experiment?: { md: string; code: string; suggestions?: string[] } & RunSpec;
  /** Exercícios curtos em formato compacto (content/micro); ver shared/micro.ts. */
  micro?: Record<string, unknown>[];
  apply: Exercise[];
  reflection?: { question: string; prompts?: string[] };
}

export interface LessonSummary {
  id: string;
  title: string;
  method?: string;
  question: string;
  duration: number;
  skills: string[];
  exerciseIds: string[];
}

export interface CourseMeta extends RunSpec {
  id: string;
  order: number;
  /** Etapa do percurso: agrupa unidades seguidas (ex. "Ciências sociais computacionais"). */
  stage: string;
  title: string;
  subtitle: string;
  description: string;
  level: string;
  language: string;
  hours: number;
  prerequisite?: string;
  certificate?: boolean;
  lessons: LessonSummary[];
}

export interface Course extends Omit<CourseMeta, "lessons"> {
  lessons: Lesson[];
}

export interface CatalogPath {
  id: string;
  number: number;
  title: string;
  course?: string;
  summary: string;
  language?: string;
  modules: string[];
}

export interface Catalog {
  paths: CatalogPath[];
  research_questions: string[];
}

export interface ProjectStep {
  id: string;
  title: string;
  instructions: string;
  starter: string;
  tests: string;
  hints?: string[];
  expected?: string;
  solution?: string;
}

export interface ProjectMeta {
  id: string;
  order: number;
  status: "available" | "catalog";
  title: string;
  subtitle?: string;
  area?: string;
  duration?: string;
  level?: string;
  problem?: string;
  skills?: string[];
  stepIds?: string[];
  items?: { id: string; title: string; area: string; problem: string; skills: string[] }[];
}

export interface Project extends ProjectMeta {
  data: { file: string; description: string }[];
  prerequisites?: string[];
  expected_result: string;
  steps: ProjectStep[];
  reflection: { question: string }[];
}

export interface Challenge extends RunSpec {
  id: string;
  title: string;
  context: string;
  prompt: string;
  starter: string;
  tests: string;
  hints?: string[];
  solution?: string;
}

export interface Recommendation {
  question: string;
  generic: boolean;
  methods: { id: string; label: string; matched: string[]; reframing: string }[];
  scale: string | null;
  languages: string[];
  tools: string[];
  paths: { id: string; title: string; available: boolean }[];
  steps: string[];
  cautions: string[];
  firstStep?: { id: string; title: string; available: boolean };
}
