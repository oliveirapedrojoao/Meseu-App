import { useEffect, useState } from "react";
import { Markdown } from "./Markdown";

interface Props {
  question: string;
  prompts?: string[];
  saved?: string;
  onSave: (text: string) => Promise<void> | void;
  kicker?: string;
}

export function Reflection({ question, prompts, saved = "", onSave, kicker = "Reflexão metodológica" }: Props) {
  const [text, setText] = useState(saved);
  const [state, setState] = useState<"idle" | "saving" | "saved">(saved ? "saved" : "idle");
  useEffect(() => {
    setText(saved);
    setState(saved ? "saved" : "idle");
  }, [saved]);
  const dirty = text !== saved;
  return (
    <section className="reflection">
      <p className="exercise-kicker">{kicker}</p>
      <Markdown text={question} className="reflection-q" />
      {prompts && prompts.length > 0 && (
        <ul className="reflection-prompts">{prompts.map((p) => <li key={p}>{p}</li>)}</ul>
      )}
      <label className="sr-only" htmlFor={`refl-${question.length}`}>A tua reflexão</label>
      <textarea
        id={`refl-${question.length}`}
        value={text}
        onChange={(e) => { setText(e.target.value); setState("idle"); }}
        rows={4}
        placeholder="Escreve livremente. Não há respostas certas — o objetivo é tornar o teu raciocínio explícito."
      />
      <div className="runnable-actions">
        <button
          className="btn btn-secondary btn-small"
          disabled={!text.trim() || !dirty || state === "saving"}
          onClick={async () => { setState("saving"); await onSave(text); setState("saved"); }}
        >
          Guardar reflexão
        </button>
        {state === "saved" && !dirty && <span className="ok-text small">✓ Guardada no teu diário metodológico</span>}
      </div>
    </section>
  );
}
