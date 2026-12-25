import { useEffect, useState } from "react";

interface Frame { line: number; vars: Record<string, unknown>; out?: string; note?: string }

export function Animation({ title, code, frames }: { title?: string; code: string; frames: Frame[] }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const lines = code.replace(/\n$/, "").split("\n");
  const frame = frames[i];
  const output = frames.slice(0, i + 1).map((f) => f.out).filter(Boolean);

  useEffect(() => {
    if (!playing) return;
    if (i >= frames.length - 1) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setI((x) => x + 1), 1400);
    return () => clearTimeout(t);
  }, [playing, i, frames.length]);

  return (
    <figure className="animation">
      <figcaption>
        <span className="anim-kicker">Animação</span> {title}
      </figcaption>
      <div className="anim-grid">
        <pre className="anim-code" aria-label="Código">
          {lines.map((l, n) => (
            <div key={n} className={`anim-line ${frame?.line === n + 1 ? "active" : ""}`}>
              <span className="anim-ln">{n + 1}</span>
              {l || " "}
            </div>
          ))}
        </pre>
        <div className="anim-state">
          <p className="anim-label">Variáveis</p>
          {Object.keys(frame?.vars ?? {}).length === 0 ? (
            <p className="anim-empty">(nenhuma)</p>
          ) : (
            <table className="anim-vars">
              <tbody>
                {Object.entries(frame.vars).map(([k, v]) => (
                  <tr key={k}>
                    <th scope="row">{k}</th>
                    <td>{String(v)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <p className="anim-label">Saída</p>
          <pre className="anim-out">{output.join("\n") || " "}</pre>
        </div>
      </div>
      <p className="anim-note" aria-live="polite">{frame?.note ?? " "}</p>
      <div className="anim-controls">
        <button className="btn btn-ghost btn-small" onClick={() => { setPlaying(false); setI(0); }} disabled={i === 0}>⟲ Início</button>
        <button className="btn btn-ghost btn-small" onClick={() => setI((x) => Math.max(0, x - 1))} disabled={i === 0}>← Anterior</button>
        <button className="btn btn-secondary btn-small" onClick={() => setPlaying((p) => !p)}>
          {playing ? "❚❚ Pausa" : "▶ Reproduzir"}
        </button>
        <button className="btn btn-ghost btn-small" onClick={() => setI((x) => Math.min(frames.length - 1, x + 1))} disabled={i === frames.length - 1}>Seguinte →</button>
        <span className="anim-step">Passo {i + 1} de {frames.length}</span>
      </div>
    </figure>
  );
}
