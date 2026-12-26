import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { runCode, type RunResult } from "../py/runner";
import type { Runtime } from "../types";
import { InlineMarkdown } from "../components/Markdown";
import { OutputPanel } from "../components/OutputPanel";
import { usePythonStatus } from "../components/usePythonStatus";
import { GAP, type Step, type StepRuntime } from "../../shared/micro";

// ---------- Ícones ----------
const PATHS = {
  serie: "M12 2 L17 9 L20 15 L16 22 H8 L4 15 L7 10 L10 12 Z",
  cristal: "M7 3 H17 L22 9 L12 22 L2 9 Z",
  vida: "M3 4 H10 L12 6 L14 4 H21 V12 L12 21 L3 12 Z",
  percurso: "M3 3 H11 V11 H3 Z M13 13 H21 V21 H13 Z M7 11 V17 H13",
  praticar: "M4 9 V15 M8 6 V18 M8 12 H16 M16 6 V18 M20 9 V15",
  missoes: "M5 3 V21 M5 4 H19 L15 9 L19 14 H5",
  explorar: "M10 3 L17 10 L10 17 L3 10 Z M14 14 L21 21",
  perfil: "M8 3 H16 V11 H8 Z M4 21 V15 H20 V21",
  cadeado: "M5 11 H19 V21 H5 Z M8 11 V4 H16 V11",
  trofeu: "M7 3 H17 V10 L12 15 L7 10 Z M12 15 V20 M7 21 H17 M7 5 H3 V9 H7 M17 5 H21 V9 H17",
  codigo: "M8 6 L2 12 L8 18 M16 6 L22 12 L16 18",
  certo: "M4 12 L10 18 L20 6",
  fechar: "M5 5 L19 19 M19 5 L5 19",
  escudo: "M4 3 H20 V12 L12 21 L4 12 Z",
};
export type IconName = keyof typeof PATHS;
export function Icon({ name, size = 22, solid = false }: { name: IconName; size?: number; solid?: boolean }) {
  return (
    <svg className={`gi gi-${name}`} width={size} height={size} viewBox="0 0 24 24" fill={solid ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="miter" aria-hidden="true" focusable="false">
      <path d={PATHS[name]} />
    </svg>
  );
}

/** Janela que sobe do fundo (telemóvel) ou aparece ao centro (computador). */
export function Sheet({ open, onClose, label, children }: { open: boolean; onClose: () => void; label: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-label={label}
      onClose={() => open && onClose()}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      {open && <div className="sheet-in">{children}</div>}
    </dialog>
  );
}

export function Toasts() {
  const [text, setText] = useState("");
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const on = (e: Event) => {
      setText((e as CustomEvent<string>).detail);
      clearTimeout(t);
      t = setTimeout(() => setText(""), 3500);
    };
    window.addEventListener("hc-toast", on);
    return () => {
      window.removeEventListener("hc-toast", on);
      clearTimeout(t);
    };
  }, []);
  return <div className={`toast ${text ? "on" : ""}`} role="status">{text}</div>;
}

/** Texto curto com negrito e `código`. As etiquetas (<del>, <sic>…) são conteúdo: mostram-se, não se interpretam. */
export function Rich({ text }: { text: string }) {
  return <InlineMarkdown text={text.split(/(`[^`]*`)/).map((p) => (p.startsWith("`") ? p : p.replace(/</g, "&lt;"))).join("")} />;
}

// ---------- Código ----------
const KEYWORDS =
  /^(def|return|if|elif|else|for|while|in|not|and|or|is|import|from|as|with|print|len|True|False|None|assert|const|let|function|new|SELECT|FROM|WHERE|GROUP|BY|ORDER|JOIN|LEFT|ON|AS|AND|OR|NOT|IN|LIKE|COUNT|SUM|AVG|MIN|MAX|DISTINCT|LIMIT|HAVING|DESC|ASC|NULL|IS|BETWEEN)$/;
const TOKEN = /(#.*$|\/\/ .*$|--.*$|<!--.*?-->)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`[^`]*`)|(<\/?[\w:-]+|\/?>)|(\b\d+(?:\.\d+)?\b)|([A-Za-zÀ-ÿ_]\w*)/gm;

/** Realce simples, sem editor: comentários, textos, etiquetas, números e palavras reservadas. */
export function Highlight({ code, rt }: { code: string; rt: StepRuntime }) {
  const parts = useMemo(() => {
    const out: ReactNode[] = [];
    let last = 0;
    for (const m of code.matchAll(TOKEN)) {
      const [t, com, str, tag, num, word] = m;
      const cls = com ? (com.startsWith("#") && rt !== "python" ? "" : "com") : str ? "str" : tag ? (rt === "xml" || rt === "javascript" ? "tag" : "") : num ? "num" : word && KEYWORDS.test(word) && rt !== "xml" && rt !== "text" ? "kw" : "";
      if (!cls) continue;
      if (m.index > last) out.push(code.slice(last, m.index));
      out.push(<span key={m.index} className={`tk-${cls}`}>{t}</span>);
      last = m.index + t.length;
    }
    out.push(code.slice(last));
    return out;
  }, [code, rt]);
  return <>{parts}</>;
}

export function CodeCard({ code, rt, gap }: { code: string; rt: StepRuntime; gap?: ReactNode }) {
  const [a, ...b] = gap === undefined ? [code] : code.split(GAP);
  return (
    <pre className="ccard" tabIndex={0} aria-label="Código"><code><Highlight code={a} rt={rt} />{gap !== undefined && <>{gap}<Highlight code={b.join(GAP)} rt={rt} /></>}</code></pre>
  );
}

/** Executa mesmo o código do exercício e mostra o resultado. */
export function RunInline({ code, step }: { code: string; step: Step }) {
  const [result, setResult] = useState<RunResult | null>(null);
  const [running, setRunning] = useState(false);
  const runtime = step.rt as Runtime;
  const status = usePythonStatus(false, runtime);
  if (step.rt === "text") return null;
  const run = async () => {
    setRunning(true);
    setResult(await runCode(runtime, code, null, { database: step.database, document: step.document }));
    setRunning(false);
  };
  return (
    <div className="run-inline">
      <button type="button" className="btn btn-secondary btn-small" onClick={run} disabled={running}>▶ Executar o código</button>
      {(running || result) && <OutputPanel result={result} running={running} status={status.status === "loading" ? status.text : undefined} code={code} runtime={runtime} />}
    </div>
  );
}
