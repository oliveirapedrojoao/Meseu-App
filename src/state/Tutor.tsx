import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

export type TutorMode = "explain" | "help" | "fix";

export interface TutorContextData {
  where?: string;
  courseTitle?: string;
  lessonTitle?: string;
  lessonQuestion?: string;
  exercisePrompt?: string;
  hints?: string[];
  code?: string;
  output?: string;
  error?: string;
  /** Linguagem do código atual: python, javascript, sql, xml ou xpath. */
  language?: string;
}

interface TutorApi {
  open: boolean;
  setOpen: (o: boolean) => void;
  mode: TutorMode;
  setMode: (m: TutorMode) => void;
  context: TutorContextData;
  /** Contexto da página (substituído quando a página muda). */
  setPageContext: (c: TutorContextData) => void;
  /** Atualiza parcialmente o contexto (código, erro…). */
  patchContext: (c: Partial<TutorContextData>) => void;
  /** Abre o tutor e envia automaticamente uma pergunta. */
  ask: (mode: TutorMode, question: string, extra?: Partial<TutorContextData>) => void;
  pendingQuestion: { mode: TutorMode; question: string; nonce: number } | null;
  consumePending: () => void;
}

const Ctx = createContext<TutorApi | null>(null);

export function TutorProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<TutorMode>("explain");
  const [context, setContext] = useState<TutorContextData>({});
  const [pendingQuestion, setPending] = useState<TutorApi["pendingQuestion"]>(null);
  const nonce = useRef(0);

  const setPageContext = useCallback((c: TutorContextData) => setContext(c), []);
  const patchContext = useCallback((c: Partial<TutorContextData>) => setContext((prev) => ({ ...prev, ...c })), []);
  const ask = useCallback((m: TutorMode, question: string, extra?: Partial<TutorContextData>) => {
    if (extra) setContext((prev) => ({ ...prev, ...extra }));
    setMode(m);
    setOpen(true);
    setPending({ mode: m, question, nonce: ++nonce.current });
  }, []);
  const consumePending = useCallback(() => setPending(null), []);

  const value = useMemo(
    () => ({ open, setOpen, mode, setMode, context, setPageContext, patchContext, ask, pendingQuestion, consumePending }),
    [open, mode, context, setPageContext, patchContext, ask, pendingQuestion, consumePending]
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useTutor() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useTutor fora do TutorProvider");
  return v;
}

/** Define o contexto do tutor para a página atual. */
export function useTutorPageContext(ctx: TutorContextData, deps: unknown[]) {
  const { setPageContext } = useTutor();
  useEffect(() => {
    setPageContext(ctx);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
