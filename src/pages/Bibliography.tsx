import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import { InlineMarkdown } from "../components/Markdown";
import { useApp } from "../state/AppState";
import { useTutorPageContext } from "../state/Tutor";
import { formatRef, REF_TYPES, type BibliographyEntry, type RefType } from "../../shared/academic";

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export default function Bibliography() {
  const { courses, user } = useApp();
  useTutorPageContext({ where: "Bibliografia" }, []);
  const [entries, setEntries] = useState<BibliographyEntry[] | null>(null);
  const [error, setError] = useState("");
  const [q, setQ] = useState("");
  const [tipo, setTipo] = useState<RefType | "">("");
  const [curso, setCurso] = useState("");
  useEffect(() => {
    api.bibliography().then(setEntries).catch((e) => setError(e.message));
  }, []);

  const lessonTitle = useMemo(
    () => new Map(courses.flatMap((c) => c.lessons.map((l) => [`${c.id}/${l.id}`, l.title] as const))),
    [courses]
  );
  const shown = (entries ?? []).filter(
    (e) =>
      (!tipo || e.ref.tipo === tipo) &&
      (!curso || e.usedIn.some((u) => u.course === curso)) &&
      (!q || norm(`${e.ref.autores} ${e.ref.titulo} ${e.ref.em ?? ""} ${e.ref.ano}`).includes(norm(q)))
  );

  return (
    <div className="page library">
      <header className="page-head">
        <p className="eyebrow">Bibliografia</p>
        <h1>As fontes das lições</h1>
        <p className="lead">
          {entries ? `${entries.length} referências citadas na área Aprofundar, segundo a APA (7.ª edição).` : "As referências citadas na área Aprofundar."}{" "}
          Cada uma indica as lições onde é usada.
        </p>
      </header>
      <div className="bib-filters">
        <label><span>Procurar</span><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="autor, título, revista…" /></label>
        <label><span>Tipo</span>
          <select value={tipo} onChange={(e) => setTipo(e.target.value as RefType | "")}>
            <option value="">Todos</option>
            {Object.entries(REF_TYPES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </label>
        <label><span>Unidade</span>
          <select value={curso} onChange={(e) => setCurso(e.target.value)}>
            <option value="">Todas</option>
            {courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
          </select>
        </label>
      </div>
      {error && <p className="ko-text">{error}</p>}
      {!entries && !error && <p className="muted">A carregar a bibliografia…</p>}
      {entries && <p className="small muted" aria-live="polite">{shown.length} de {entries.length}</p>}
      <ul className="bib-list">
        {shown.map((e) => (
          <li key={e.key}>
            <InlineMarkdown as="p" text={formatRef(e.ref)} />
            <p className="bib-used">
              <span>{REF_TYPES[e.ref.tipo]}</span>
              {e.usedIn.map((u) => (
                <Link key={`${u.course}/${u.lesson}`} to={user ? `/cursos/${u.course}/${u.lesson}?aba=aprofundar` : "/registar"}>{lessonTitle.get(`${u.course}/${u.lesson}`) ?? u.lesson}</Link>
              ))}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
