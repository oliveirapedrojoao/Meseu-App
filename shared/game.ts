// Regras do jogo (puras, sem interface): XP, vidas, série de dias, missões e revisão espaçada.
type Obj = Record<string, any>;
export type Progress = Record<string, Record<string, Obj>>;

export const MAX_HEARTS = 5;
export const HEART_MINUTES = 20;
export const MAX_FREEZES = 2;
export const FREEZE_COST = 100;
export const REFILL_COST = 50;
export const GOALS = [
  { xp: 15, label: "Tranquilo", text: "1 lição por dia" },
  { xp: 30, label: "Regular", text: "2 lições por dia" },
  { xp: 50, label: "Sério", text: "3 lições por dia" },
  { xp: 80, label: "Intenso", text: "5 lições por dia" },
];

// ---------- Datas (dia local de quem usa a app) ----------
const p2 = (n: number) => String(n).padStart(2, "0");
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
/** Meio-dia evita saltos com a mudança da hora. */
export const addDays = (key: string, n: number) => {
  const [y, m, d] = key.split("-").map(Number);
  return dayKey(new Date(y, m - 1, d + n, 12));
};

// ---------- Estado ----------
export interface GameState {
  hearts: number;
  /** Instante (ms) a partir do qual se conta a recuperação da próxima vida. */
  heartsAt: number;
  gems: number;
  freezes: number;
  goal: number;
  sound: boolean;
  haptics: boolean;
  /** Modo calmo: sem vidas; os erros não interrompem a lição. */
  calm: boolean;
  /** Hora do lembrete diário (0–23) ou null. */
  reminder: number | null;
}
export const DEFAULT_GAME: GameState = {
  hearts: MAX_HEARTS,
  heartsAt: 0,
  gems: 50,
  freezes: 1,
  goal: 30,
  sound: true,
  haptics: true,
  calm: false,
  reminder: null,
};
export const gameState = (p: Progress): GameState => ({ ...DEFAULT_GAME, ...(p.game?.state ?? {}) });

/** Vidas atuais, contando as que entretanto recuperaram. */
export function currentHearts(g: GameState, now = Date.now()) {
  if (g.calm) return { hearts: MAX_HEARTS, heartsAt: 0, nextInMs: 0 };
  if (g.hearts >= MAX_HEARTS) return { hearts: MAX_HEARTS, heartsAt: 0, nextInMs: 0 };
  const step = HEART_MINUTES * 60_000;
  const since = Math.max(0, now - g.heartsAt);
  const hearts = Math.min(MAX_HEARTS, g.hearts + Math.floor(since / step));
  if (hearts >= MAX_HEARTS) return { hearts, heartsAt: 0, nextInMs: 0 };
  const heartsAt = g.heartsAt + (hearts - g.hearts) * step;
  return { hearts, heartsAt, nextInMs: step - (now - heartsAt) };
}
export function loseHeart(g: GameState, now = Date.now()): Pick<GameState, "hearts" | "heartsAt"> {
  const cur = currentHearts(g, now);
  if (g.calm) return { hearts: g.hearts, heartsAt: g.heartsAt };
  return { hearts: Math.max(0, cur.hearts - 1), heartsAt: cur.hearts >= MAX_HEARTS ? now : cur.heartsAt };
}
export function gainHeart(g: GameState, n = 1, now = Date.now()): Pick<GameState, "hearts" | "heartsAt"> {
  const cur = currentHearts(g, now);
  const hearts = Math.min(MAX_HEARTS, cur.hearts + n);
  return { hearts, heartsAt: hearts >= MAX_HEARTS ? 0 : cur.heartsAt };
}

// ---------- XP e níveis ----------
export type SessionKind = "lesson" | "practice" | "test" | "trophy" | "code";
export const BASE_XP: Record<SessionKind, number> = { lesson: 15, practice: 10, test: 20, trophy: 30, code: 20 };
export function sessionXp(kind: SessionKind, mistakes: number, bestCombo: number) {
  const base = BASE_XP[kind];
  const perfect = mistakes === 0 && kind !== "code" ? 5 : 0;
  const combo = kind === "code" ? 0 : Math.min(5, Math.floor(bestCombo / 3));
  return { base, perfect, combo, total: base + perfect + combo };
}
/** Chegar ao nível n exige 50 + 75 + 100 + … XP. */
export function xpLevel(xp: number) {
  let level = 1;
  let floor = 0;
  let need = 50;
  while (xp >= floor + need) {
    floor += need;
    need += 25;
    level++;
  }
  return { level, into: xp - floor, need, pct: (xp - floor) / need };
}

// ---------- Registo diário ----------
export interface DayRecord {
  xp: number;
  lessons: number;
  perfect: number;
  correct: number;
  practice: number;
  code: number;
  combo: number;
  frozen?: boolean;
  claimed: string[];
}
const EMPTY_DAY: DayRecord = { xp: 0, lessons: 0, perfect: 0, correct: 0, practice: 0, code: 0, combo: 0, claimed: [] };
export const dayRecord = (p: Progress, key = dayKey()): DayRecord => ({ ...EMPTY_DAY, ...(p.day?.[key] ?? {}) });
export const totalXp = (p: Progress) => Object.values(p.day ?? {}).reduce((n, d) => n + ((d.xp as number) ?? 0), 0);

export function addToDay(prev: DayRecord, s: { kind: SessionKind; xp: number; mistakes: number; correct: number; combo: number }): DayRecord {
  return {
    ...prev,
    xp: prev.xp + s.xp,
    lessons: prev.lessons + (s.kind === "lesson" || s.kind === "trophy" || s.kind === "test" ? 1 : 0),
    perfect: prev.perfect + (s.mistakes === 0 && s.kind !== "code" ? 1 : 0),
    correct: prev.correct + s.correct,
    practice: prev.practice + (s.kind === "practice" ? 1 : 0),
    code: prev.code + (s.kind === "code" ? 1 : 0),
    combo: Math.max(prev.combo, s.combo),
  };
}

const active = (p: Progress, k: string) => ((p.day?.[k]?.xp as number) ?? 0) > 0;
const frozen = (p: Progress, k: string) => Boolean(p.day?.[k]?.frozen);

/** Dias seguidos com atividade. Um dia protegido mantém a série mas não a aumenta. */
export function streak(p: Progress, today = dayKey()) {
  const doneToday = active(p, today);
  let key = doneToday ? today : addDays(today, -1);
  let days = 0;
  while (active(p, key) || frozen(p, key)) {
    if (active(p, key)) days++;
    key = addDays(key, -1);
  }
  return { days, doneToday };
}
export function longestStreak(p: Progress) {
  const keys = Object.keys(p.day ?? {}).sort();
  let best = 0;
  let run = 0;
  let prev = "";
  for (const k of keys) {
    if (!active(p, k) && !frozen(p, k)) continue;
    if (prev && addDays(prev, 1) !== k) run = 0;
    if (active(p, k)) run++;
    best = Math.max(best, run);
    prev = k;
  }
  return best;
}
/** Dias em falta que as proteções disponíveis ainda conseguem salvar (ou lista vazia). */
export function daysToFreeze(p: Progress, freezes: number, today = dayKey()): string[] {
  const missing: string[] = [];
  let key = addDays(today, -1);
  while (!active(p, key) && !frozen(p, key)) {
    missing.push(key);
    if (missing.length > freezes) return [];
    key = addDays(key, -1);
  }
  return missing;
}
export const lastDays = (p: Progress, n = 7, today = dayKey()) =>
  Array.from({ length: n }, (_, i) => {
    const key = addDays(today, i - n + 1);
    return { key, xp: (p.day?.[key]?.xp as number) ?? 0, frozen: frozen(p, key) };
  });

// ---------- Missões ----------
type Metric = "xp" | "lessons" | "perfect" | "correct" | "practice" | "code" | "combo";
export interface Quest { id: string; label: string; metric: Metric; target: number; gems: number }
const QUESTS: Quest[] = [
  { id: "xp40", label: "Ganha 40 XP", metric: "xp", target: 40, gems: 10 },
  { id: "xp60", label: "Ganha 60 XP", metric: "xp", target: 60, gems: 15 },
  { id: "licoes2", label: "Completa 2 lições", metric: "lessons", target: 2, gems: 10 },
  { id: "licoes3", label: "Completa 3 lições", metric: "lessons", target: 3, gems: 15 },
  { id: "perfeita1", label: "Termina uma sessão sem erros", metric: "perfect", target: 1, gems: 10 },
  { id: "certas20", label: "Acerta em 20 exercícios", metric: "correct", target: 20, gems: 10 },
  { id: "certas35", label: "Acerta em 35 exercícios", metric: "correct", target: 35, gems: 15 },
  { id: "pratica1", label: "Faz uma sessão de prática", metric: "practice", target: 1, gems: 10 },
  { id: "codigo1", label: "Resolve um desafio de código", metric: "code", target: 1, gems: 15 },
  { id: "combo8", label: "Acerta 8 vezes seguidas", metric: "combo", target: 8, gems: 10 },
];
/** Três missões por dia, iguais para o mesmo dia, sempre com medidas diferentes. */
export function dailyQuests(key = dayKey()): Quest[] {
  let h = 2166136261;
  for (const c of key) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  const out: Quest[] = [];
  const pool = [...QUESTS];
  while (out.length < 3) {
    h = (Math.imul(h, 1664525) + 1013904223) >>> 0;
    const q = pool.splice((h >>> 8) % pool.length, 1)[0];
    if (!out.some((o) => o.metric === q.metric)) out.push(q);
  }
  return out;
}

// ---------- Revisão espaçada ----------
/** Dias até à próxima revisão, por caixa (0 = errou, volta já). */
export const INTERVALS = [0, 1, 3, 7, 16, 35];
export interface SrsItem { b: number; d: string }
export function reviewItem(prev: SrsItem | undefined, correct: boolean, today = dayKey()): SrsItem {
  if (!correct) return { b: 0, d: today };
  // Rever antes do tempo não faz avançar a caixa.
  if (prev && prev.b > 0 && prev.d > today) return prev;
  const b = Math.min((prev?.b ?? 0) + 1, INTERVALS.length - 1);
  return { b, d: addDays(today, INTERVALS[b]) };
}
/** Identificadores dos exercícios a rever, dos mais atrasados e difíceis para os restantes. */
export function dueSteps(p: Progress, today = dayKey()) {
  const out: { id: string; b: number; d: string }[] = [];
  for (const [lesson, rec] of Object.entries(p.srs ?? {}))
    for (const [k, it] of Object.entries((rec.items ?? {}) as Record<string, SrsItem>)) if (it.d <= today) out.push({ id: `${lesson}/${k}`, ...it });
  return out.sort((a, b) => a.b - b.b || a.d.localeCompare(b.d));
}
export const mistakeSteps = (p: Progress) => dueSteps(p).filter((x) => x.b === 0);
