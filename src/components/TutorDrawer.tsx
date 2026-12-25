import { useEffect, useRef, useState, type FormEvent } from "react";
import { streamTutor } from "../api";
import { useApp } from "../state/AppState";
import { useTutor, type TutorMode } from "../state/Tutor";
import { Markdown } from "./Markdown";

interface Msg { role: "user" | "assistant"; content: string; mode: TutorMode }

const MODES: { id: TutorMode; label: string; hint: string }[] = [
  { id: "explain", label: "Explica-me", hint: "Explicação conceptual" },
  { id: "help", label: "Ajuda-me", hint: "Orientação passo a passo" },
  { id: "fix", label: "Corrige comigo", hint: "Perceber e corrigir erros" },
];

const QUICK: Record<TutorMode, string[]> = {
  explain: ["Explica-me o meu código linha a linha.", "O que é um dicionário e para que serve na investigação?", "Qual a diferença entre média e mediana?"],
  help: ["Por onde começo este exercício?", "Dá-me uma pista.", "Como transformo a minha pergunta de investigação num problema computacional?"],
  fix: ["Porque é que o meu código dá erro?", "O código corre mas o resultado está errado. Como investigo?"],
};

export function TutorDrawer() {
  const { user, aiEnabled } = useApp();
  const t = useTutor();
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [offline, setOffline] = useState(!aiEnabled);
  const abortRef = useRef<AbortController | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => setOffline(!aiEnabled), [aiEnabled]);
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages]);
  useEffect(() => {
    if (t.open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [t.open]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && t.open && t.setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [t]);

  const send = async (text: string, mode: TutorMode) => {
    if (!text.trim() || busy) return;
    const history = [...messages, { role: "user" as const, content: text.trim(), mode }];
    setMessages([...history, { role: "assistant", content: "", mode }]);
    setInput("");
    setBusy(true);
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    try {
      await streamTutor(
        {
          mode,
          messages: history.map(({ role, content }) => ({ role, content })),
          context: {
            ...t.context,
            userArea: user?.profile.area,
            userLevel: user?.profile.level,
          },
        },
        (delta) =>
          setMessages((m) => {
            const copy = [...m];
            copy[copy.length - 1] = { ...copy[copy.length - 1], content: copy[copy.length - 1].content + delta };
            return copy;
          }),
        (meta) => setOffline(meta.offline),
        ctrl.signal
      );
    } catch (e) {
      if ((e as Error).name !== "AbortError")
        setMessages((m) => {
          const copy = [...m];
          copy[copy.length - 1] = { ...copy[copy.length - 1], content: `_Não foi possível contactar o tutor: ${(e as Error).message}_` };
          return copy;
        });
    } finally {
      setBusy(false);
      abortRef.current = null;
    }
  };

  // Perguntas enviadas a partir de botões noutras partes da app.
  useEffect(() => {
    if (t.pendingQuestion && user) {
      const q = t.pendingQuestion;
      t.consumePending();
      send(q.question, q.mode);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t.pendingQuestion, user]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(input, t.mode);
  };

  const ctx = t.context;
  const ctxLabel = [ctx.lessonTitle ?? ctx.where, ctx.exercisePrompt ? "exercício atual" : null, ctx.code ? "o teu código" : null, ctx.error ? "último erro" : null]
    .filter(Boolean)
    .join(" · ");

  return (
    <>
      <button
        className={`tutor-fab ${t.open ? "hidden" : ""}`}
        onClick={() => t.setOpen(true)}
        aria-label="Abrir o tutor de IA"
      >
        <span className="tutor-fab-icon" aria-hidden>✦</span> Tutor
      </button>
      <aside className={`tutor ${t.open ? "open" : ""}`} aria-label="Tutor de IA" aria-hidden={!t.open}>
        <header className="tutor-head">
          <div>
            <p className="tutor-title">Tutor HumanCode</p>
            <p className="tutor-sub">{offline ? "Modo offline (regras pedagógicas)" : "IA · orienta antes de responder"}</p>
          </div>
          <div className="tutor-head-actions">
            {messages.length > 0 && (
              <button className="btn btn-ghost btn-small" onClick={() => { abortRef.current?.abort(); setMessages([]); }}>
                Nova conversa
              </button>
            )}
            <button className="icon-btn" onClick={() => t.setOpen(false)} aria-label="Fechar o tutor">✕</button>
          </div>
        </header>
        <div className="tutor-modes" role="tablist" aria-label="Modo de ajuda">
          {MODES.map((m) => (
            <button
              key={m.id}
              role="tab"
              aria-selected={t.mode === m.id}
              className={`tutor-mode ${t.mode === m.id ? "active" : ""}`}
              onClick={() => t.setMode(m.id)}
              title={m.hint}
            >
              {m.label}
            </button>
          ))}
        </div>
        {ctxLabel && <p className="tutor-ctx">Contexto partilhado: {ctxLabel}</p>}
        <div className="tutor-messages" ref={listRef}>
          {!user && <p className="tutor-empty">Entra na tua conta para conversar com o tutor.</p>}
          {user && messages.length === 0 && (
            <div className="tutor-empty">
              <p>
                Pergunta o que quiseres sobre programação, o teu código ou a tua investigação. O tutor
                <strong> orienta o raciocínio</strong> em vez de dar logo a resposta.
              </p>
              <div className="quick">
                {QUICK[t.mode].map((q) => (
                  <button key={q} className="chip" onClick={() => send(q, t.mode)}>{q}</button>
                ))}
              </div>
            </div>
          )}
          {messages.map((m, i) => (
            <div key={i} className={`msg msg-${m.role}`}>
              {m.role === "assistant" ? (
                m.content ? <Markdown text={m.content} /> : <p className="typing"><span /><span /><span /></p>
              ) : (
                <>
                  <span className="msg-mode">{MODES.find((x) => x.id === m.mode)?.label}</span>
                  <p>{m.content}</p>
                </>
              )}
            </div>
          ))}
        </div>
        {user && (
          <form className="tutor-input" onSubmit={onSubmit}>
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send(input, t.mode);
                }
              }}
              placeholder={`${MODES.find((m) => m.id === t.mode)?.label}: escreve a tua pergunta…`}
              rows={2}
              aria-label="Mensagem para o tutor"
            />
            {busy ? (
              <button type="button" className="btn btn-secondary btn-small" onClick={() => abortRef.current?.abort()}>Parar</button>
            ) : (
              <button type="submit" className="btn btn-primary btn-small" disabled={!input.trim()}>Enviar</button>
            )}
          </form>
        )}
      </aside>
    </>
  );
}
