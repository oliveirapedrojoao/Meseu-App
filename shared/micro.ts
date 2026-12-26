// Exercícios curtos das sessões: converte o formato compacto de content/micro/*.yaml
// em passos (um por ecrã) e verifica respostas. Usado pelo cliente e pelos testes.
import type { Runtime } from "./langRunner";

type Obj = Record<string, any>;
export type StepRuntime = Runtime | "text";

interface Base {
  id: string;
  prompt: string;
  explain?: string;
  rt: StepRuntime;
  database?: string;
  document?: string;
  /** Exercício da lição (apply) que este passo resolve, se existir. */
  exerciseId?: string;
}
export interface LearnStep extends Base { kind: "learn"; md: string; code?: string }
export interface ChoiceStep extends Base {
  kind: "choice";
  variant: "question" | "output" | "fill" | "truefalse";
  code?: string;
  options: { text: string; correct: boolean; feedback?: string }[];
}
export interface BuildStep extends Base { kind: "build"; code?: string; tokens: string[]; answers: string[][] }
export interface TypeStep extends Base { kind: "type"; code: string; accept: string[] }
export interface OrderStep extends Base { kind: "order"; items: string[]; accept: number[][]; text: boolean }
export interface MatchStep extends Base { kind: "match"; pairs: [string, string][] }
export interface BugStep extends Base { kind: "bug"; lines: string[]; line: number; fix: string }
export type Step = LearnStep | ChoiceStep | BuildStep | TypeStep | OrderStep | MatchStep | BugStep;

export const GAP = "___";
const split = (s: string) => s.split("|");
const PROMPT = {
  out: "O que mostra este código?",
  fill: "Completa o código.",
  type: "Escreve o que falta.",
  order: "Põe por ordem.",
  match: "Liga os pares.",
  bug: "Que linha tem o erro?",
  tf: "Verdadeiro ou falso?",
};

/** Converte uma entrada compacta num passo. */
export function parseStep(raw: Obj, id: string, spec: Obj = {}): Step {
  const base = {
    id,
    explain: raw.e as string | undefined,
    rt: (raw.rt ?? spec.runtime ?? "python") as StepRuntime,
    database: spec.database as string | undefined,
    document: spec.document as string | undefined,
  };
  const options = (a: unknown, x: unknown[]) => [
    { text: String(a), correct: true },
    ...x.map((t) => ({ text: String(t), correct: false })),
  ];
  if ("learn" in raw) return { ...base, kind: "learn", prompt: raw.learn, md: raw.md, code: raw.code };
  if ("q" in raw) return { ...base, kind: "choice", variant: "question", prompt: raw.q, code: raw.code, options: options(raw.a, raw.x) };
  if ("tf" in raw)
    return {
      ...base,
      kind: "choice",
      variant: "truefalse",
      prompt: raw.tf,
      options: [
        { text: "Verdadeiro", correct: raw.a === true },
        { text: "Falso", correct: raw.a === false },
      ],
    };
  if ("out" in raw)
    return { ...base, kind: "choice", variant: "output", prompt: raw.p ?? PROMPT.out, code: raw.out, options: options(raw.a, raw.x) };
  if ("fill" in raw)
    return { ...base, kind: "choice", variant: "fill", prompt: raw.p ?? PROMPT.fill, code: raw.fill, options: options(raw.a, raw.x) };
  if ("build" in raw)
    return {
      ...base,
      kind: "build",
      prompt: raw.build,
      code: raw.code,
      tokens: [...split(raw.a), ...(raw.x ?? [])],
      answers: [raw.a, ...(raw.alt ?? [])].map(split),
    };
  if ("type" in raw) return { ...base, kind: "type", prompt: raw.p ?? PROMPT.type, code: raw.type, accept: raw.a };
  if ("order" in raw) {
    const items = raw.order as string[];
    return {
      ...base,
      kind: "order",
      prompt: raw.p ?? PROMPT.order,
      items,
      text: Boolean(raw.text),
      accept: [items.map((_, i) => i), ...((raw.alt as number[][]) ?? [])],
    };
  }
  if ("match" in raw) return { ...base, kind: "match", prompt: raw.p ?? PROMPT.match, pairs: Object.entries(raw.match).map(([k, v]) => [k, String(v)]) };
  if ("bug" in raw) return { ...base, kind: "bug", prompt: raw.p ?? PROMPT.bug, lines: (raw.bug as string).split("\n"), line: raw.line, fix: raw.fix };
  throw new Error(`Exercício curto desconhecido em ${id}: ${Object.keys(raw).join(", ")}`);
}

/** Perguntas e ordenações já existentes na secção "Aplicar" da lição, no mesmo formato. */
export function stepFromExercise(ex: Obj, id: string): Step | null {
  const base = { id, exerciseId: ex.id as string, rt: "text" as const };
  if (ex.type === "quiz")
    return {
      ...base,
      kind: "choice",
      variant: "question",
      prompt: ex.question,
      options: ex.options.map((o: Obj) => ({ text: o.text, correct: Boolean(o.correct), feedback: o.feedback })),
      explain: ex.options.find((o: Obj) => o.correct)?.feedback,
    };
  if (ex.type === "order")
    return { ...base, kind: "order", prompt: ex.prompt, items: ex.items, text: true, accept: [ex.items.map((_: string, i: number) => i)], explain: ex.explanation };
  return null;
}

/** Todos os passos de uma lição: exercícios curtos seguidos das perguntas de aplicação. */
export function lessonSteps(courseId: string, lesson: Obj, spec: Obj = {}): Step[] {
  const s = {
    runtime: lesson.runtime ?? spec.runtime,
    database: lesson.database ?? spec.database,
    document: lesson.document ?? spec.document,
  };
  const micro = ((lesson.micro as Obj[]) ?? []).map((r, i) => parseStep(r, `${courseId}/${lesson.id}/m${i}`, s));
  const apply = ((lesson.apply as Obj[]) ?? [])
    .map((e) => stepFromExercise(e, `${courseId}/${lesson.id}/${e.id}`))
    .filter((x): x is Step => x !== null);
  return [...micro, ...apply];
}

export const isQuestion = (s: Step) => s.kind !== "learn";

// ---------- Verificação das respostas ----------
const same = (a: string[], b: string[]) => a.length === b.length && a.every((x, i) => x === b[i]);
export const checkBuild = (s: BuildStep, given: string[]) => s.answers.some((a) => same(a, given));
export const checkOrder = (s: OrderStep, given: string[]) => s.accept.some((o) => same(o.map((i) => s.items[i]), given));
/** Os teclados móveis trocam aspas direitas por curvas; não é isso que está a ser avaliado. */
export const normalizeTyped = (t: string) => t.trim().replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/\s+/g, " ");
export const checkType = (s: TypeStep, given: string) => s.accept.some((a) => normalizeTyped(a) === normalizeTyped(given));

/** Junta blocos de código como uma pessoa os escreveria, sem espaços a mais. */
export function joinTokens(tokens: string[]): string {
  return tokens.reduce((out, t) => {
    if (!out) return t;
    const glued = /^[.,)\]}:;]/.test(t) || /[([{]$/.test(out) || (/^[([]/.test(t) && /[\w\])]$/.test(out) && !/\b(in|if|and|or|not|return|print|IN|VALUES)$/.test(out));
    return out + (glued ? "" : " ") + t;
  }, "");
}

/** Texto da resposta certa, para mostrar depois de um erro. */
export function answerText(s: Step): string {
  switch (s.kind) {
    case "choice":
      return s.options.find((o) => o.correct)?.text ?? "";
    case "build":
      return joinTokens(s.answers[0]);
    case "type":
      return s.accept[0];
    case "order":
      return s.items.join("\n");
    case "bug":
      return s.fix.trim();
    default:
      return "";
  }
}

export function shuffle<T>(arr: T[], rnd: () => number = Math.random): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
