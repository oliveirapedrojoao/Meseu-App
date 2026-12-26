import { test } from "node:test";
import assert from "node:assert/strict";
import * as G from "../shared/game.ts";
import { checkBuild, checkOrder, checkType, parseStep, type BuildStep, type OrderStep, type TypeStep } from "../shared/micro.ts";

const days = (o: Record<string, Record<string, unknown>>) => ({ day: o }) as G.Progress;

test("datas: soma dias através de meses, anos e mudança da hora", () => {
  assert.equal(G.addDays("2026-12-31", 1), "2027-01-01");
  assert.equal(G.addDays("2026-03-01", -1), "2026-02-28");
  assert.equal(G.addDays("2026-03-28", 2), "2026-03-30");
});

test("vidas: perdem-se, recuperam com o tempo e não passam do máximo", () => {
  const t = 1_000_000_000;
  const min = 60_000;
  let g = { ...G.DEFAULT_GAME, ...G.loseHeart(G.DEFAULT_GAME, t) };
  assert.equal(g.hearts, 4);
  g = { ...g, ...G.loseHeart(g, t + 5 * min) };
  assert.equal(g.hearts, 3);
  // a contagem começou na primeira perda
  assert.equal(G.currentHearts(g, t + 20 * min).hearts, 4);
  assert.equal(G.currentHearts(g, t + 19 * min).hearts, 3);
  assert.equal(G.currentHearts(g, t + 500 * min).hearts, 5);
  assert.equal(G.gainHeart(g, 9, t).hearts, 5);
  const zero = { ...g, hearts: 0, heartsAt: t };
  assert.equal(G.loseHeart(zero, t).hearts, 0);
  assert.equal(G.currentHearts({ ...zero, calm: true }, t).hearts, 5);
});

test("série: conta dias seguidos, aguenta até ao fim do dia e usa proteções", () => {
  const p = days({ "2026-05-01": { xp: 20 }, "2026-05-02": { xp: 15 }, "2026-05-03": { xp: 10 } });
  assert.deepEqual(G.streak(p, "2026-05-03"), { days: 3, doneToday: true });
  assert.deepEqual(G.streak(p, "2026-05-04"), { days: 3, doneToday: false });
  assert.equal(G.streak(p, "2026-05-05").days, 0);
  assert.deepEqual(G.daysToFreeze(p, 1, "2026-05-05"), ["2026-05-04"]);
  assert.deepEqual(G.daysToFreeze(p, 1, "2026-05-06"), []);
  assert.deepEqual(G.daysToFreeze(p, 1, "2026-05-04"), []);
  p.day["2026-05-04"] = { frozen: true };
  assert.equal(G.streak(p, "2026-05-05").days, 3);
  p.day["2026-05-05"] = { xp: 5 };
  assert.equal(G.streak(p, "2026-05-05").days, 4);
  assert.equal(G.longestStreak(p), 4);
  // conta nova: nada a proteger e nenhum ciclo sem fim
  assert.deepEqual(G.daysToFreeze({}, 2, "2026-05-05"), []);
});

test("XP, níveis e registo do dia", () => {
  assert.equal(G.sessionXp("lesson", 0, 9).total, 15 + 5 + 3);
  assert.equal(G.sessionXp("lesson", 2, 1).total, 15);
  assert.equal(G.xpLevel(0).level, 1);
  assert.equal(G.xpLevel(49).level, 1);
  assert.equal(G.xpLevel(50).level, 2);
  assert.equal(G.xpLevel(125).level, 3);
  const d = G.addToDay(G.dayRecord({}), { kind: "lesson", xp: 20, mistakes: 0, correct: 8, combo: 8 });
  assert.deepEqual([d.xp, d.lessons, d.perfect, d.correct, d.combo], [20, 1, 1, 8, 8]);
});

test("missões: três por dia, estáveis e com medidas diferentes", () => {
  for (let i = 0; i < 400; i++) {
    const k = G.addDays("2026-01-01", i);
    const q = G.dailyQuests(k);
    assert.equal(new Set(q.map((x) => x.metric)).size, 3);
    assert.deepEqual(q, G.dailyQuests(k));
  }
});

test("revisão espaçada: errar volta já, acertar afasta, antecipar não conta", () => {
  const today = "2026-05-10";
  const wrong = G.reviewItem(undefined, false, today);
  assert.deepEqual(wrong, { b: 0, d: today });
  const one = G.reviewItem(wrong, true, today);
  assert.deepEqual(one, { b: 1, d: "2026-05-11" });
  assert.deepEqual(G.reviewItem(one, true, today), one);
  assert.deepEqual(G.reviewItem(one, true, "2026-05-11"), { b: 2, d: "2026-05-14" });
  const p = { srs: { "c/l": { items: { m1: wrong, m2: one } } } } as G.Progress;
  assert.deepEqual(G.dueSteps(p, today).map((x) => x.id), ["c/l/m1"]);
  assert.equal(G.dueSteps(p, "2026-05-11").length, 2);
});

test("respostas: blocos, ordem e texto escrito", () => {
  const b = parseStep({ build: "x", a: "a|.strip()|.lower()", alt: ["a|.lower()|.strip()"], x: ["b"] }, "1") as BuildStep;
  assert.ok(checkBuild(b, ["a", ".lower()", ".strip()"]));
  assert.ok(!checkBuild(b, ["a", ".strip()"]));
  const o = parseStep({ order: ["a", "b", "c"], alt: [[1, 0, 2]] }, "2") as OrderStep;
  assert.ok(checkOrder(o, ["b", "a", "c"]) && !checkOrder(o, ["c", "b", "a"]));
  const t = parseStep({ type: "___", a: ['"x"'] }, "3") as TypeStep;
  assert.ok(checkType(t, " “x” ") && !checkType(t, "X"));
});
