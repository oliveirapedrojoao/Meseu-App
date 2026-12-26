// Um exercício por ecrã. Cada tipo trata da sua resposta e comunica-a ao ecrã de sessão.
import { useEffect, useMemo, useState } from "react";
import { Markdown } from "../components/Markdown";
import {
  checkBuild, checkOrder, checkType, GAP, shuffle,
  type BuildStep, type BugStep, type ChoiceStep, type LearnStep, type MatchStep, type OrderStep, type Step, type TypeStep,
} from "../../shared/micro";
import { CodeCard, Rich, RunInline } from "./ui";

export interface Answer { correct: boolean; note?: string }
interface Common {
  /** Resposta pronta a verificar (null = ainda incompleta). */
  onAnswer: (a: Answer | null) => void;
  /** Já verificado: a resposta fica bloqueada. */
  locked: boolean;
}

export function StepView({ step, ...rest }: { step: Step; onAutoCheck: (a: Answer) => void } & Common) {
  switch (step.kind) {
    case "learn": return <Learn step={step} />;
    case "choice": return <Choice step={step} {...rest} />;
    case "build": return <Assemble step={step} {...rest} />;
    case "order": return <Assemble step={step} {...rest} />;
    case "type": return <Type step={step} {...rest} />;
    case "match": return <Match step={step} {...rest} />;
    case "bug": return <Bug step={step} {...rest} />;
  }
}

const KICKER: Record<Step["kind"], string> = {
  learn: "Aprende", choice: "Escolhe", build: "Constrói", type: "Escreve", order: "Ordena", match: "Liga", bug: "Caça ao erro",
};
function Head({ step }: { step: Step }) {
  return (
    <>
      <p className="step-kicker">{KICKER[step.kind]}</p>
      <h1 className="step-prompt" tabIndex={-1}><Rich text={step.prompt} /></h1>
    </>
  );
}

function Learn({ step }: { step: LearnStep }) {
  return (
    <div className="step step-learn">
      <Head step={step} />
      <Markdown text={step.md} className="step-md" />
      {step.code && <CodeCard code={step.code} rt={step.rt} />}
      {step.code && <RunInline code={step.code} step={step} />}
    </div>
  );
}

function Choice({ step, onAnswer, locked }: { step: ChoiceStep } & Common) {
  const options = useMemo(() => (step.variant === "truefalse" ? step.options : shuffle(step.options)), [step]);
  const [sel, setSel] = useState<number | null>(null);
  const pick = (i: number) => {
    if (locked) return;
    setSel(i);
    onAnswer({ correct: options[i].correct, note: options[i].feedback });
  };
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      const i = Number(e.key) - 1;
      if (i >= 0 && i < options.length && !e.ctrlKey && !e.metaKey && !e.altKey) pick(i);
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  });
  const mono = step.variant === "output" || step.variant === "fill";
  return (
    <div className="step">
      <Head step={step} />
      {step.code && (
        <CodeCard
          code={step.code}
          rt={step.rt}
          gap={step.variant === "fill" ? <span className={`gap ${sel === null ? "" : "full"}`}>{sel === null ? "   ?   " : options[sel].text}</span> : undefined}
        />
      )}
      <div className={`opts ${step.variant === "truefalse" ? "opts-2" : ""}`} role="radiogroup" aria-label="Respostas">
        {options.map((o, i) => {
          const cls = locked ? (o.correct ? "right" : sel === i ? "wrong" : "off") : sel === i ? "sel" : "";
          return (
            <button key={i} type="button" role="radio" aria-checked={sel === i} aria-disabled={locked} className={`opt ${cls} ${mono ? "mono" : ""}`} onClick={() => pick(i)}>
              <span className="opt-n" aria-hidden>{i + 1}</span>
              {mono ? <span className="opt-t">{o.text}</span> : <Rich text={o.text} />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Tocar em blocos: uma linha de código (build) ou uma lista de linhas/passos (order). */
function Assemble({ step, onAnswer, locked }: { step: BuildStep | OrderStep } & Common) {
  const vertical = step.kind === "order";
  const pool = useMemo(() => {
    const items = vertical ? (step as OrderStep).items : (step as BuildStep).tokens;
    let mixed = shuffle(items);
    // Não apresentar os blocos já na ordem certa.
    for (let i = 0; i < 5 && mixed.every((x, k) => x === items[k]); i++) mixed = shuffle(items);
    return mixed;
  }, [step, vertical]);
  const [chosen, setChosen] = useState<number[]>([]);
  const set = (next: number[]) => {
    if (locked) return;
    setChosen(next);
    const given = next.map((i) => pool[i]);
    const ready = vertical ? given.length === pool.length : given.length > 0;
    onAnswer(ready ? { correct: vertical ? checkOrder(step as OrderStep, given) : checkBuild(step as BuildStep, given) } : null);
  };
  const plain = step.kind === "order" ? step.text : step.rt === "text";
  return (
    <div className="step">
      <Head step={step} />
      {step.kind === "build" && step.code && <CodeCard code={step.code} rt={step.rt} gap={<span className="gap">   ?   </span>} />}
      <div className={`answer ${vertical ? "col" : ""} ${plain ? "" : "mono"}`} role="group" aria-label="A tua resposta">
        {chosen.length === 0 && <span className="answer-hint">Toca nos blocos pela ordem certa</span>}
        {chosen.map((i, k) => (
          <button key={i} type="button" className="blk on" aria-disabled={locked} aria-label={`Retirar ${pool[i]}`} onClick={() => set(chosen.filter((x) => x !== i))}>
            {vertical && <span className="blk-n" aria-hidden>{k + 1}</span>}
            <span>{pool[i]}</span>
          </button>
        ))}
      </div>
      <div className={`bank ${vertical ? "col" : ""} ${plain ? "" : "mono"}`} role="group" aria-label="Blocos disponíveis">
        {pool.map((t, i) => {
          const used = chosen.includes(i);
          return (
            <button key={i} type="button" className={`blk ${used ? "used" : ""}`} disabled={used} onClick={() => set([...chosen, i])}><span>{t}</span></button>
          );
        })}
      </div>
    </div>
  );
}

function Type({ step, onAnswer, locked }: { step: TypeStep } & Common) {
  const [text, setText] = useState("");
  return (
    <div className="step">
      <Head step={step} />
      <CodeCard code={step.code} rt={step.rt} gap={<span className={`gap ${text ? "full" : ""}`}>{text || "   ?   "}</span>} />
      <label className="type-in">
        <span>O teu código</span>
        <input
          value={text}
          readOnly={locked}
          autoCapitalize="off"
          autoCorrect="off"
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="done"
          onChange={(e) => {
            setText(e.target.value);
            onAnswer(e.target.value.trim() ? { correct: checkType(step, e.target.value) } : null);
          }}
        />
      </label>
    </div>
  );
}

function Match({ step, onAutoCheck, locked }: { step: MatchStep; onAutoCheck: (a: Answer) => void } & Common) {
  const right = useMemo(() => shuffle(step.pairs.map((_, i) => i)), [step]);
  const [done, setDone] = useState<number[]>([]);
  const [l, setL] = useState<number | null>(null);
  const [r, setR] = useState<number | null>(null);
  const [bad, setBad] = useState<[number, number] | null>(null);
  const [misses, setMisses] = useState(0);
  const pick = (side: "l" | "r", i: number) => {
    if (locked || done.includes(i)) return;
    const [nl, nr] = side === "l" ? [i, r] : [l, i];
    if (nl === null || nr === null) {
      setL(nl);
      setR(nr);
      return;
    }
    setL(null);
    setR(null);
    if (nl === nr) {
      const next = [...done, nl];
      setDone(next);
      // Um engano ou dois fazem parte; a partir daí o exercício volta mais tarde.
      if (next.length === step.pairs.length) onAutoCheck({ correct: misses < 3 });
    } else {
      setMisses((m) => m + 1);
      setBad([nl, nr]);
      setTimeout(() => setBad(null), 450);
    }
  };
  const cls = (i: number, sel: number | null, side: 0 | 1) => (done.includes(i) ? "right" : bad?.[side] === i ? "wrong" : sel === i ? "sel" : "");
  return (
    <div className="step">
      <Head step={step} />
      <div className="match">
        <div>{step.pairs.map((p, i) => <button key={i} type="button" aria-pressed={l === i} disabled={done.includes(i)} className={`opt mono ${cls(i, l, 0)}`} onClick={() => pick("l", i)}>{p[0]}</button>)}</div>
        <div>{right.map((i) => <button key={i} type="button" aria-pressed={r === i} disabled={done.includes(i)} className={`opt ${cls(i, r, 1)}`} onClick={() => pick("r", i)}>{step.pairs[i][1]}</button>)}</div>
      </div>
      <p className="sr-only" role="status">{done.length} de {step.pairs.length} pares ligados</p>
    </div>
  );
}

function Bug({ step, onAnswer, locked }: { step: BugStep } & Common) {
  const [sel, setSel] = useState<number | null>(null);
  return (
    <div className="step">
      <Head step={step} />
      <div className="bug" role="radiogroup" aria-label="Linhas de código">
        {step.lines.map((line, i) => {
          const n = i + 1;
          const cls = locked ? (n === step.line ? "right" : sel === n ? "wrong" : "") : sel === n ? "sel" : "";
          return (
            <button
              key={i}
              type="button"
              role="radio"
              aria-checked={sel === n}
              aria-disabled={locked}
              className={`bug-l ${cls}`}
              onClick={() => {
                if (locked) return;
                setSel(n);
                onAnswer({ correct: n === step.line });
              }}
            >
              <span aria-hidden>{n}</span><code>{line}</code>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Código completo e correto de um passo, para o executar depois de responder. */
export function solvedCode(step: Step): string | null {
  if (step.rt === "text") return null;
  switch (step.kind) {
    case "choice":
      if (!step.code) return null;
      return step.variant === "fill" ? step.code.replace(GAP, () => step.options.find((o) => o.correct)!.text) : step.code;
    case "build": {
      const line = step.answers[0].join(step.rt === "xpath" ? "" : " ");
      return step.code ? step.code.replace(GAP, () => line) : line;
    }
    case "type":
      return step.code.replace(GAP, () => step.accept[0]);
    case "order":
      return step.text ? null : step.items.join("\n");
    case "bug":
      return step.lines.map((l, i) => (i === step.line - 1 ? step.fix : l)).join("\n");
    default:
      return null;
  }
}
