import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api";
import { useApp } from "../state/AppState";
import { useTutorPageContext } from "../state/Tutor";
import { certificateStatus, computeLevel, computeSkills, LEVELS, SKILLS } from "../lib/progress";
import { Bar } from "../components/ProgressRing";
import { NATIVE_APP } from "../lib/mode";
import { toast, useGame } from "../game/useGame";
import { feel } from "../game/feel";
import { GOALS, longestStreak, streak, totalXp, xpLevel } from "../../shared/game";

const SITE = "https://oliveirapedrojoao.github.io/Meseu-App/";
declare const __APP_VERSION__: string;

export default function Profile() {
  const { user, setUser, progress, courses, projects, deleteAccount, logout } = useApp();
  const { state, patch } = useGame();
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
  const xp = totalXp(progress);
  const xl = xpLevel(xp);
  const st = streak(progress);
  const guest = !user.email.includes(".");
  const reflections = Object.entries(progress.reflection ?? {}).filter(([, r]) => (r.text as string)?.trim());
  const portfolio = projects.filter((p) => progress.project?.[p.id]?.status === "completed");
  const certificates = courses.filter((c) => c.certificate && certificateStatus(progress, c).earned);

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
          <p>Nível {xl.level} · {level.name}</p>
        </div>
      </header>

      <dl className="end-stats prof-stats">
        <div><dt>XP total</dt><dd>{xp}</dd></div>
        <div><dt>Série atual</dt><dd>{st.days}</dd></div>
        <div><dt>Recorde</dt><dd>{longestStreak(progress)}</dd></div>
        <div><dt>Nível {xl.level + 1}</dt><dd>{xl.need - xl.into}<small> XP</small></dd></div>
      </dl>

      <section className="section-block" aria-labelledby="def-t">
        <h2 id="def-t">Como queres aprender</h2>
        <div className="prefs">
          <fieldset>
            <legend>Objetivo diário</legend>
            <div className="goal-opts">
              {GOALS.map((g) => (
                <label key={g.xp} className={state.goal === g.xp ? "on" : ""}>
                  <input type="radio" name="objetivo" checked={state.goal === g.xp} onChange={() => patch({ goal: g.xp })} />
                  <strong>{g.label}</strong><span>{g.xp} XP</span>
                </label>
              ))}
            </div>
          </fieldset>
          <Toggle label="Modo calmo" text="Sem vidas: os erros não interrompem as lições." on={state.calm} set={(v) => patch({ calm: v })} />
          <Toggle label="Sons" text="Um som curto quando acertas ou falhas." on={state.sound} set={(v) => { patch({ sound: v }); if (v) feel("certo", { sound: true, haptics: false }); }} />
          <Toggle label="Vibração" text="Um toque leve ao verificar, em telemóveis." on={state.haptics} set={(v) => { patch({ haptics: v }); if (v) feel("certo", { sound: false, haptics: true }); }} />
          {NATIVE_APP && (
            <label className="toggle">
              <span><strong>Lembrete diário</strong><span>Uma notificação por dia, criada no teu telemóvel.</span></span>
              <select
                value={state.reminder ?? ""}
                onChange={async (e) => {
                  const hour = e.target.value === "" ? null : Number(e.target.value);
                  const { setReminder } = await import("../native/reminder");
                  const ok = await setReminder(hour).catch(() => false);
                  if (ok) patch({ reminder: hour });
                  else toast("Autoriza as notificações da HumanCode nas definições do telemóvel");
                }}
              >
                <option value="">Desligado</option>
                {[8, 9, 12, 13, 18, 19, 20, 21, 22].map((h) => <option key={h} value={h}>{h}:00</option>)}
              </select>
            </label>
          )}
        </div>
      </section>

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
        <h2>Certificados</h2>
        {certificates.length ? (
          <ul className="plain">{certificates.map((c) => <li key={c.id}><Link to={`/certificado/${c.id}`}>{c.title}</Link></li>)}</ul>
        ) : (
          <p className="muted">Completa todas as lições de um curso, incluindo os desafios de código, para obteres o certificado.</p>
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
          {guest && " Estás a usar a app sem registo; ao sair, podes voltar ao mesmo ponto com «Começar agora»."}
        </p>
        <button className="btn btn-secondary btn-small" onClick={async () => { await logout(); navigate("/"); }}>Sair</button>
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
            <p id="apagar-conta-aviso"><strong>Tens a certeza?</strong> {guest ? "O teu perfil neste dispositivo" : `A conta ${user.email}`} e todos os dados associados serão apagados definitivamente.</p>
            <div className="runnable-actions">
              <button
                className="btn btn-primary btn-small btn-danger-solid"
                onClick={async () => {
                  try {
                    if (NATIVE_APP) await import("../native/reminder").then((m) => m.setReminder(null)).catch(() => undefined);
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

function Toggle({ label, text, on, set }: { label: string; text: string; on: boolean; set: (v: boolean) => void }) {
  return (
    <label className="toggle">
      <span><strong>{label}</strong><span>{text}</span></span>
      <input type="checkbox" role="switch" checked={on} onChange={(e) => set(e.target.checked)} />
    </label>
  );
}
