import { useState } from "react";
import type { QuizExercise } from "../types";
import { Markdown } from "./Markdown";

export function Quiz({ ex, passed, onPass }: { ex: QuizExercise; passed: boolean; onPass: () => void }) {
  const [chosen, setChosen] = useState<number | null>(null);
  const choice = chosen !== null ? ex.options[chosen] : null;
  return (
    <fieldset className="exercise quiz">
      <legend className="exercise-kicker">Pergunta {passed && <span className="badge-ok">✓ respondida</span>}</legend>
      <Markdown text={ex.question} className="exercise-question" />
      <div className="quiz-options" role="radiogroup">
        {ex.options.map((o, i) => {
          const state = chosen === i ? (o.correct ? "correct" : "wrong") : "";
          return (
            <button
              key={i}
              role="radio"
              aria-checked={chosen === i}
              className={`quiz-option ${state}`}
              onClick={() => {
                setChosen(i);
                if (o.correct) onPass();
              }}
            >
              <span className="quiz-letter">{String.fromCharCode(65 + i)}</span>
              <span>{o.text}</span>
            </button>
          );
        })}
      </div>
      {choice && (
        <div className={`feedback ${choice.correct ? "ok" : "ko"}`} role="status">
          <strong>{choice.correct ? "Certo." : "Ainda não."}</strong> {choice.feedback}
        </div>
      )}
    </fieldset>
  );
}
