import { Markdown } from "./Markdown";

const LABELS = { method: "Nota metodológica", ethics: "Ética e limites", tip: "Dica" } as const;

export function Callout({ variant, title, md }: { variant: keyof typeof LABELS; title: string; md: string }) {
  return (
    <aside className={`callout callout-${variant}`}>
      <p className="callout-kicker">{LABELS[variant]}</p>
      <p className="callout-title">{title}</p>
      <Markdown text={md} />
    </aside>
  );
}
