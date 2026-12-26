import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api";
import { useApp } from "../state/AppState";
import { useTutorPageContext } from "../state/Tutor";
import { computeAchievements, computeLevel, computeSkills, courseProgress, LEVELS, SKILLS } from "../lib/progress";
import { Bar } from "../components/ProgressRing";

const SITE = "https://oliveirapedrojoao.github.io/Meseu-App/";
declare const __APP_VERSION__: string;

export default function Profile() {
  const { user, setUser, progress, courses, projects, deleteAccount } = useApp();
  const navigate = useNavigate();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  useTutorPageContext({ where: "Perfil" }, []);
  const [name, setName] = useState(user?.name ?? "");
  const [goal, setGoal] = useState(user?.profile.goal ?? "");
  const [saved, setSaved] = useState(false);
  if (!user) return null;
  const level = computeLevel(progress, courses, projects);
  const skills = computeSkills(progress, courses);
  const achievements = computeAchievements(progress, courses, projects, user);
  const reflections = Object.entries(progress.reflection ?? {}).filter(([, r]) => (r.text as string)?.trim());
  const portfolio = projects.filter((p) => progress.project?.[p.id]?.status === "completed");
  const certificates = courses.filter((c) => c.certificate && courseProgress(progress, c).done === c.lessons.length);

  const save = async () => {
    const { user: u } = await api.updateProfile({ name, profile: { goal } });
    setUser(u);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="page profile">
      <header className="page-head profile-head">
        <span className="avatar avatar-big" aria-hidden>{user.name.slice(0, 1).toUpperCase()}</span>
        <div>
          <h1>{user.name}</h1>
          <p className="muted">{[user.profile.role, user.profile.area].filter(Boolean).join(" · ")}</p>
          <p>Nível: <strong>{level.name}</strong></p>
        </div>
      </header>

      <section className="section-block">
        <h2>Níveis de competência</h2>
        <ol className="levels">
          {LEVELS.map((l, i) => (
            <li key={l.name} className={i <= level.index ? "reached" : ""}>
              <span className="level-dot">{i + 1}</span>
              <div><strong>{l.name}</strong><p className="small muted">{l.text}</p></div>
            </li>
          ))}
        </ol>
        <div className="grid-2">
          {Object.entries(SKILLS).map(([k, s]) => (
            <div key={k} className="skill-detail">
              <div className="skill-row"><strong>{s.label}</strong><span className="small muted">{skills[k].done}/{skills[k].total}</span></div>
              <Bar value={skills[k].pct} label={s.label} />
              <p className="small muted">{s.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-block">
        <h2>Conquistas</h2>
        <ul className="achievements">
          {achievements.map((a) => (
            <li key={a.id} className={a.earned ? "earned" : ""}>
              <span className="ach-icon" aria-hidden>{a.earned ? "◆" : "◇"}</span>
              <div><strong>{a.title}</strong><p className="small muted">{a.description}</p></div>
              <span className="sr-only">{a.earned ? "obtida" : "por obter"}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section-block">
        <h2>Certificados</h2>
        {certificates.length ? (
          <ul className="plain">{certificates.map((c) => <li key={c.id}><Link to={`/certificado/${c.id}`}>{c.title}</Link></li>)}</ul>
        ) : (
          <p className="muted">Conclui todas as lições de um curso para obteres o certificado.</p>
        )}
      </section>

      <section className="section-block">
        <h2>Portefólio de projetos</h2>
        {portfolio.length ? (
          <div className="grid-2">
            {portfolio.map((p) => {
              const refl = (progress.project?.[p.id]?.reflections ?? {}) as Record<string, string>;
              return (
                <article key={p.id} className="card">
                  <p className="card-kicker">{p.area}</p>
                  <h3><Link to={`/projetos/${p.id}`}>{p.title}</Link></h3>
                  <p className="small muted">Concluído em {new Date(progress.project?.[p.id]?.completedAt as string).toLocaleDateString("pt-PT")}</p>
                  {refl[0] && <blockquote className="small">“{refl[0]}”</blockquote>}
                </article>
              );
            })}
          </div>
        ) : (
          <p className="muted">Ainda sem projetos concluídos. <Link to="/projetos">Começa um projeto</Link>.</p>
        )}
      </section>

      <section className="section-block">
        <h2>Diário metodológico</h2>
        {reflections.length ? (
          <ul className="journal">
            {reflections.map(([k, r]) => (
              <li key={k}>
                <p className="small muted">{(r.course as string) ?? ""} — {(r.lesson as string) ?? k}</p>
                <p>{r.text as string}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="muted">As reflexões que escreves no fim de cada lição aparecem aqui.</p>
        )}
      </section>

      <section className="section-block">
        <h2>Dados do perfil</h2>
        <div className="profile-form">
          <label>Nome<input value={name} onChange={(e) => setName(e.target.value)} /></label>
          <label>Pergunta ou projeto de investigação<textarea rows={3} value={goal} onChange={(e) => setGoal(e.target.value)} /></label>
          <div className="runnable-actions">
            <button className="btn btn-primary btn-small" onClick={save}>Guardar</button>
            <Link className="btn btn-ghost btn-small" to="/diagnostico">Refazer o diagnóstico</Link>
            {saved && <span className="ok-text small">✓ Guardado</span>}
          </div>
        </div>
      </section>

      <section className="section-block">
        <h2>Privacidade e suporte</h2>
        <p className="muted">
          A tua conta e o teu progresso ficam apenas neste dispositivo: a HumanCode não envia nem partilha dados.
        </p>
        <ul className="plain-links">
          <li><a href={`${SITE}privacidade.html`} target="_blank" rel="noopener noreferrer">Política de privacidade ↗</a></li>
          <li><a href={`${SITE}suporte.html`} target="_blank" rel="noopener noreferrer">Suporte e perguntas frequentes ↗</a></li>
        </ul>
        <p className="small muted">HumanCode {__APP_VERSION__}</p>
      </section>

      <section className="section-block danger-zone" aria-labelledby="apagar-conta">
        <h2 id="apagar-conta">Apagar conta</h2>
        <p className="muted">
          Apaga a tua conta e todo o teu progresso, reflexões e projetos. Esta ação não pode ser desfeita.
        </p>
        {!confirmDelete ? (
          <button className="btn btn-ghost btn-small btn-danger" onClick={() => setConfirmDelete(true)}>Apagar a minha conta…</button>
        ) : (
          <div className="confirm-delete" role="alertdialog" aria-labelledby="apagar-conta" aria-describedby="apagar-conta-aviso">
            <p id="apagar-conta-aviso"><strong>Tens a certeza?</strong> A conta {user.email} e todos os dados associados serão apagados definitivamente.</p>
            <div className="runnable-actions">
              <button
                className="btn btn-primary btn-small btn-danger-solid"
                onClick={async () => {
                  try {
                    await deleteAccount();
                    navigate("/");
                  } catch (e) {
                    setDeleteError(e instanceof Error ? e.message : "Não foi possível apagar a conta.");
                  }
                }}
              >
                Sim, apagar definitivamente
              </button>
              <button className="btn btn-ghost btn-small" onClick={() => setConfirmDelete(false)}>Cancelar</button>
            </div>
            {deleteError && <p className="error-text small" role="alert">{deleteError}</p>}
          </div>
        )}
      </section>
    </div>
  );
}
