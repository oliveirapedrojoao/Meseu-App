import { marked } from "marked";
import DOMPurify from "dompurify";
import { useMemo } from "react";

marked.setOptions({ gfm: true, breaks: false });

// Ligações para fora abrem noutro separador, para não se perder a lição em curso.
const clean = (html: string) =>
  DOMPurify.sanitize(html.replace(/<a (?=href="https?:)/g, '<a target="_blank" rel="noreferrer" '), { ADD_ATTR: ["target"] });

export function Markdown({ text, className = "" }: { text: string; className?: string }) {
  const html = useMemo(() => clean(marked.parse(text ?? "", { async: false }) as string), [text]);
  return <div className={`prose ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}

/** Markdown numa só linha (negrito, itálico, código), sem parágrafos: para introduções e perguntas. */
export function InlineMarkdown({ text, as: Tag = "span", className = "" }: { text: string; as?: "span" | "p" | "li"; className?: string }) {
  const html = useMemo(() => clean(marked.parseInline(text ?? "", { async: false }) as string), [text]);
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
