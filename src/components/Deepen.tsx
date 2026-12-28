import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { api } from "../api";
import { mergeSpec } from "../lib/runtime";
import type { Lesson, RunSpec } from "../types";
import {
  formatRef, groupRefs, lessonKeys, readingMinutes, resolveCitations, SECTION_KINDS,
  type Bibliography, type Deepening,
} from "../../shared/academic";
import { InlineMarkdown, Markdown } from "./Markdown";
import { RunnableCode } from "./RunnableCode";

type Data = { lessons: Record<string, Deepening>; refs: Bibliography };

/** Área D da lição: enquadramento, teoria, método, debates, ficha metodológica e bibliografia. */
export function Deepen({ courseId, lesson, baseSpec }: { courseId: string; lesson: Lesson; baseSpec: RunSpec }) {
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    let alive = true;
    setData(null);
    api.deepening(courseId).then((d) => alive && setData(d)).catch((e) => alive && setError(e.message));
    return () => void (alive = false);
  }, [courseId]);

  const d = data?.lessons[lesson.id];
  // Quem vem da Biblioteca chega logo à ficha metodológica. Os editores e as letras ainda mudam a altura
  // da página nos primeiros instantes, por isso volta-se a alinhar até a pessoa mexer.
  const { hash } = useLocation();
  useEffect(() => {
    if (!d || !hash) return;
    const align = () => document.getElementById(hash.slice(1))?.scrollIntoView();
    const frame = requestAnimationFrame(align);
    const resized = new ResizeObserver(align);
    resized.observe(document.body);
    const moves = ["wheel", "touchstart", "pointerdown", "keydown"];
    const stop = () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      resized.disconnect();
      moves.forEach((m) => removeEventListener(m, stop));
    };
    const timer = setTimeout(stop, 5000);
    moves.forEach((m) => addEventListener(m, stop, { passive: true }));
    return stop;
  }, [d, hash]);
  const refs = data?.refs ?? {};
  const keys = useMemo(() => (d ? lessonKeys(d) : []), [d]);
  if (error) return <p className="ko-text">{error}</p>;
  if (!data) return <p className="muted">A carregar o aprofundamento…</p>;
  if (!d) return <p className="muted">Esta lição ainda não tem aprofundamento.</p>;

  const cite = (md: string) => resolveCitations(md, refs);
  const f = d.ficha;
  const toc: [string, string][] = [
    ...d.seccoes.map((s, i): [string, string] => [`sec-${i}`, s.titulo]),
    ...(d.codigo ? [["sec-codigo", d.codigo.titulo] as [string, string]] : []),
    ...(f ? [["sec-ficha", "Ficha metodológica"] as [string, string]] : []),
    ["sec-termos", "Terminologia"],
    ["sec-seminario", "Perguntas para seminário"],
    ["sec-refs", "Referências"],
  ];
  const list = (items: string[], ordered = false) => {
    const Tag = ordered ? "ol" : "ul";
    return <Tag>{items.map((x) => <InlineMarkdown key={x} as="li" text={cite(x)} />)}</Tag>;
  };

  return (
    <div className="deepen">
      <p className="deepen-meta">Nível avançado · {readingMinutes(d)} min de leitura · {keys.length} referências</p>
      <nav className="deepen-toc" aria-label="Nesta página">
        <ol>{toc.map(([id, t]) => <li key={id}><a href={`#${id}`}>{t}</a></li>)}</ol>
      </nav>

      {d.seccoes.map((s, i) => (
        <section key={s.titulo} id={`sec-${i}`} className="deepen-sec">
          <p className="deepen-kind">{SECTION_KINDS[s.tipo]}</p>
          <h2>{s.titulo}</h2>
          <Markdown text={cite(s.md)} />
        </section>
      ))}

      {d.codigo && (
        <section id="sec-codigo" className="deepen-sec">
          <p className="deepen-kind">Laboratório avançado</p>
          <h2>{d.codigo.titulo}</h2>
          <Markdown text={cite(d.codigo.md)} />
          <RunnableCode initialCode={d.codigo.code} spec={mergeSpec(baseSpec, d.codigo as RunSpec)} />
        </section>
      )}

      {f && (
        <section id="sec-ficha" className="deepen-sec method-card">
          <p className="deepen-kind">Ficha metodológica</p>
          <h2>{lesson.method}</h2>
          <dl>
            <div><dt>Fundamentos</dt><dd><InlineMarkdown text={cite(f.fundamentos)} /></dd></div>
            <div><dt>Objetivos e domínios</dt><dd><InlineMarkdown text={cite(f.objetivos)} /></dd></div>
            <div><dt>Pressupostos</dt><dd>{list(f.pressupostos)}</dd></div>
            <div><dt>Procedimento</dt><dd>{list(f.procedimento, true)}</dd></div>
            <div><dt>Ferramentas</dt><dd><InlineMarkdown text={cite(f.ferramentas)} /></dd></div>
            <div><dt>Vantagens</dt><dd>{list(f.vantagens)}</dd></div>
            <div><dt>Limitações</dt><dd>{list(f.limites)}</dd></div>
            <div><dt>Quando escolher</dt><dd><InlineMarkdown text={cite(f.escolher)} /></dd></div>
            <div><dt>Como avaliar</dt><dd>{list(f.avaliar)}</dd></div>
          </dl>
        </section>
      )}

      <section id="sec-termos" className="deepen-sec deepen-terms">
        <h2>Terminologia</h2>
        <dl>{d.termos.map((t) => <div key={t.termo}><dt>{t.termo}</dt><dd><InlineMarkdown text={cite(t.def)} /></dd></div>)}</dl>
      </section>

      <section id="sec-seminario" className="deepen-sec">
        <h2>Perguntas para seminário</h2>
        <div className="prose">{list(d.seminario, true)}</div>
      </section>

      <section id="sec-refs" className="deepen-sec deepen-refs">
        <h2>Referências</h2>
        {groupRefs(keys, refs).map((g) => (
          <div key={g.tipo}>
            <h3>{g.label}</h3>
            <ul>{g.refs.map((k) => <li key={k} id={`ref-${k}`}><InlineMarkdown text={formatRef(refs[k])} /></li>)}</ul>
          </div>
        ))}
      </section>
    </div>
  );
}
