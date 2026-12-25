import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import type { Recommendation } from "../types";
import { useApp } from "../state/AppState";
import { useTutor } from "../state/Tutor";

const EXAMPLES = [
  "Quero analisar 200 entrevistas sobre habitação",
  "Como mudou o discurso parlamentar sobre a Europa desde 1986?",
  "Quero organizar registos paroquiais do século XIX",
  "Como visualizar desigualdades de rendimento por freguesia em Lisboa?",
];

export function ResearchBox({ compact = false, initial = "" }: { compact?: boolean; initial?: string }) {
  const { user, refreshProgress } = useApp();
  const tutor = useTutor();
  const [q, setQ] = useState(initial);
  const [rec, setRec] = useState<Recommendation | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e?: FormEvent, text = q) => {
    e?.preventDefault();
    setError("");
    setLoading(true);
    try {
      setRec(await api.recommend(text));
      if (user) refreshProgress();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={`research ${compact ? "research-compact" : ""}`} aria-labelledby="research-title">
      <h2 id="research-title" className="research-title">O que gostarias de investigar?</h2>
      <p className="research-sub">Começa pela pergunta, não pela linguagem. Descreve o teu problema de investigação e sugerimos um percurso.</p>
      <form onSubmit={submit} className="research-form">
        <label htmlFor="rq" className="sr-only">A tua pergunta de investigação</label>
        <textarea
          id="rq"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Ex.: Quero analisar 200 entrevistas sobre habitação"
          rows={compact ? 2 : 3}
        />
        <button className="btn btn-primary" disabled={loading || q.trim().length < 8}>
          {loading ? "A pensar…" : "Sugerir percurso"}
        </button>
      </form>
      {!rec && (
        <div className="chips">
          {EXAMPLES.map((ex) => (
            <button key={ex} className="chip" onClick={() => { setQ(ex); submit(undefined, ex); }}>{ex}</button>
          ))}
        </div>
      )}
      {error && <p className="form-error">{error}</p>}
      {rec && (
        <div className="rec">
          {rec.generic && (
            <p className="rec-generic">Não identificámos um método específico na tua descrição — experimenta mencionar o tipo de dados (entrevistas, inquérito, arquivo, mapa…). Eis um ponto de partida geral:</p>
          )}
          <div className="rec-methods">
            {rec.methods.map((m) => (
              <div key={m.id} className="rec-method">
                <p className="rec-kicker">Abordagem sugerida</p>
                <h3>{m.label}</h3>
                <p>{m.reframing}</p>
                {m.matched.length > 0 && <p className="rec-matched">Pistas na tua pergunta: {m.matched.map((w) => `“${w}”`).join(", ")}</p>}
              </div>
            ))}
          </div>
          {rec.scale && <p className="rec-scale"><strong>Escala.</strong> {rec.scale}</p>}
          <div className="rec-grid">
            <div>
              <h4>Linguagens</h4>
              <ul className="tags">{rec.languages.map((l) => <li key={l}>{l}</li>)}</ul>
              <h4>Ferramentas</h4>
              <ul className="plain">{rec.tools.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
            <div>
              <h4>Do problema ao código</h4>
              <ol className="plain">{rec.steps.map((s) => <li key={s}>{s}</li>)}</ol>
            </div>
            <div>
              <h4>Percurso de aprendizagem</h4>
              <ol className="plain">
                {rec.paths.map((p) => (
                  <li key={p.id}>
                    {p.available ? <Link to={`/cursos/${p.id}`}>{p.title}</Link> : <span>{p.title}</span>}
                    {!p.available && <span className="soon"> em preparação</span>}
                  </li>
                ))}
              </ol>
              <h4>Cuidados metodológicos</h4>
              <ul className="plain cautions">{rec.cautions.map((c) => <li key={c}>{c}</li>)}</ul>
            </div>
          </div>
          <div className="rec-actions">
            {rec.firstStep?.available && (
              <Link className="btn btn-primary" to={user ? `/cursos/${rec.firstStep.id}` : "/registar"}>
                Começar: {rec.firstStep.title}
              </Link>
            )}
            {user && (
              <button
                className="btn btn-secondary"
                onClick={() =>
                  tutor.ask("help", `Quero investigar o seguinte: "${rec.question}". Ajuda-me a transformar esta pergunta num problema computacional, passo a passo.`, {
                    where: "O que gostarias de investigar?",
                  })
                }
              >
                Aprofundar com o tutor
              </button>
            )}
            <button className="btn btn-ghost" onClick={() => { setRec(null); setQ(""); }}>Nova pergunta</button>
          </div>
        </div>
      )}
    </section>
  );
}
