import { marked } from "marked";
import DOMPurify from "dompurify";
import { useMemo } from "react";

marked.setOptions({ gfm: true, breaks: false });

export function Markdown({ text, className = "" }: { text: string; className?: string }) {
  const html = useMemo(() => DOMPurify.sanitize(marked.parse(text ?? "", { async: false }) as string), [text]);
  return <div className={`prose ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}

/** Markdown numa só linha (negrito, itálico, código), sem parágrafos: para introduções e perguntas. */
export function InlineMarkdown({ text, as: Tag = "span", className = "" }: { text: string; as?: "span" | "p"; className?: string }) {
  const html = useMemo(() => DOMPurify.sanitize(marked.parseInline(text ?? "", { async: false }) as string), [text]);
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
