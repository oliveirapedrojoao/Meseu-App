import { useMemo, useState } from "react";
import type { OrderExercise as OrderEx } from "../types";

function shuffle<T>(arr: T[], seed: number) {
  const a = [...arr];
  let s = seed;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  // garante que não começa já ordenado
  if (a.every((x, i) => x === arr[i])) a.push(a.shift()!);
  return a;
}

export function OrderExercise({ ex, passed, onPass }: { ex: OrderEx; passed: boolean; onPass: () => void }) {
  const initial = useMemo(() => shuffle(ex.items, ex.items.join("").length), [ex.items]);
  const [items, setItems] = useState(initial);
  const [checked, setChecked] = useState<boolean | null>(null);

  const move = (i: number, d: -1 | 1) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    setItems(next);
    setChecked(null);
  };
  const check = () => {
    const ok = items.every((x, i) => x === ex.items[i]);
    setChecked(ok);
    if (ok) onPass();
  };

  return (
    <div className="exercise order">
      <p className="exercise-kicker">Ordenar {passed && <span className="badge-ok">✓ concluído</span>}</p>
      <p className="exercise-question">{ex.prompt}</p>
      <ol className="order-list">
        {items.map((it, i) => {
          const correctPos = checked !== null && it === ex.items[i];
          return (
            <li key={it} className={checked === null ? "" : correctPos ? "ok" : "ko"}>
              <span className="order-num">{i + 1}</span>
              <span className="order-text">{it}</span>
              <span className="order-btns">
                <button className="icon-btn" onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Subir: ${it}`}>↑</button>
                <button className="icon-btn" onClick={() => move(i, 1)} disabled={i === items.length - 1} aria-label={`Descer: ${it}`}>↓</button>
              </span>
            </li>
          );
        })}
      </ol>
      <button className="btn btn-primary btn-small" onClick={check}>Verificar ordem</button>
      {checked === false && <div className="feedback ko" role="status">Alguns passos ainda não estão no lugar certo (assinalados a vermelho).</div>}
      {checked && <div className="feedback ok" role="status"><strong>Certo.</strong> {ex.explanation}</div>}
    </div>
  );
}
