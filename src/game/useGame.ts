// Liga as regras do jogo (shared/game.ts) ao progresso guardado.
import { useCallback, useEffect, useMemo, useState } from "react";
import { useApp } from "../state/AppState";
import {
  addToDay, currentHearts, dailyQuests, dayKey, dayRecord, FREEZE_COST, gainHeart, gameState, loseHeart, MAX_FREEZES, MAX_HEARTS,
  REFILL_COST, reviewItem, sessionXp, streak, totalXp, xpLevel, type GameState, type Quest, type SessionKind, type SrsItem,
} from "../../shared/game";

export interface SessionResult { kind: SessionKind; mistakes: number; correct: number; combo: number }
export interface SessionReward {
  xp: ReturnType<typeof sessionXp>;
  streakDays: number;
  /** Primeira atividade do dia: a série aumentou agora. */
  streakGrew: boolean;
  goalReached: boolean;
  quests: Quest[];
  gems: number;
  levelUp: number | null;
}

/** Pequeno aviso no fundo do ecrã (ver <Toasts/>). */
export const toast = (text: string) => window.dispatchEvent(new CustomEvent("hc-toast", { detail: text }));

/** Volta a desenhar de tempos a tempos, para a contagem das vidas. */
export function useNow(ms = 20_000) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), ms);
    return () => clearInterval(t);
  }, [ms]);
  return now;
}

export function useGame() {
  const { progress, saveProgress } = useApp();
  const state = useMemo(() => gameState(progress), [progress]);
  const patch = useCallback((data: Partial<GameState> & { course?: string }) => saveProgress("game", "state", data), [saveProgress]);

  /** Regista uma sessão terminada: XP, missões cumpridas, cristais e série. */
  const finish = useCallback(
    (s: SessionResult, extra: { course?: string; heart?: boolean; gems?: number } = {}): SessionReward => {
      const today = dayKey();
      const before = dayRecord(progress, today);
      const xp = sessionXp(s.kind, s.mistakes, s.combo);
      const day = addToDay(before, { ...s, xp: xp.total });
      const quests = dailyQuests(today).filter((q) => day[q.metric] >= q.target && !before.claimed.includes(q.id));
      day.claimed = [...before.claimed, ...quests.map((q) => q.id)];
      const gems = quests.reduce((n, q) => n + q.gems, 0) + (extra.gems ?? 0);
      const total = totalXp(progress);
      const [l0, l1] = [xpLevel(total).level, xpLevel(total + xp.total).level];
      const old = streak(progress, today);
      saveProgress("day", today, { ...day });
      patch({
        gems: state.gems + gems,
        ...(extra.course ? { course: extra.course } : {}),
        ...(extra.heart ? gainHeart(state) : {}),
      });
      return {
        xp,
        streakDays: old.doneToday ? old.days : old.days + 1,
        streakGrew: !old.doneToday,
        goalReached: before.xp < state.goal && day.xp >= state.goal,
        quests,
        gems,
        levelUp: l1 > l0 ? l1 : null,
      };
    },
    [progress, saveProgress, patch, state]
  );

  /** Guarda o resultado de cada exercício para a revisão espaçada. */
  const review = useCallback(
    (results: { id: string; correct: boolean }[]) => {
      const byLesson = new Map<string, Record<string, SrsItem>>();
      for (const r of results) {
        const cut = r.id.lastIndexOf("/");
        const lesson = r.id.slice(0, cut);
        const key = r.id.slice(cut + 1);
        const items = byLesson.get(lesson) ?? { ...((progress.srs?.[lesson]?.items as Record<string, SrsItem>) ?? {}) };
        items[key] = reviewItem(items[key], r.correct);
        byLesson.set(lesson, items);
      }
      for (const [lesson, items] of byLesson) saveProgress("srs", lesson, { items });
    },
    [progress, saveProgress]
  );

  /** Um exercício de código resolvido pela primeira vez. */
  const codeSolved = useCallback(() => {
    const r = finish({ kind: "code", mistakes: 0, correct: 1, combo: 0 });
    toast(`+${r.xp.total} XP${r.gems ? ` · missão cumprida: +${r.gems} cristais` : ""}`);
  }, [finish]);

  const miss = useCallback(() => patch(loseHeart(state)), [patch, state]);
  const hearts = currentHearts(state).hearts;
  const canRefill = !state.calm && hearts < MAX_HEARTS && state.gems >= REFILL_COST;
  const refill = useCallback(() => patch({ gems: state.gems - REFILL_COST, hearts: MAX_HEARTS, heartsAt: 0 }), [patch, state.gems]);
  const canFreeze = state.freezes < MAX_FREEZES && state.gems >= FREEZE_COST;
  const buyFreeze = useCallback(() => patch({ gems: state.gems - FREEZE_COST, freezes: state.freezes + 1 }), [patch, state]);

  return { state, hearts, patch, finish, review, codeSolved, miss, canRefill, refill, canFreeze, buyFreeze };
}
