import { NavLink, Link, Outlet, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { useApp } from "../state/AppState";
import { TutorDrawer } from "./TutorDrawer";
import { Logo } from "./Logo";
import { Icon, Toasts, type IconName } from "../game/ui";
import { toast, useGame, useNow } from "../game/useGame";
import { currentHearts, dayKey, daysToFreeze, streak } from "../../shared/game";

const TABS: [to: string, label: string, icon: IconName][] = [
  ["/aprender", "Percurso", "percurso"],
  ["/praticar", "Praticar", "praticar"],
  ["/missoes", "Missões", "missoes"],
  ["/explorar", "Explorar", "explorar"],
  ["/perfil", "Perfil", "perfil"],
];
/** Páginas que pertencem a cada separador, para o manter assinalado. */
const UNDER: Record<string, string[]> = { "/explorar": ["/cursos", "/projetos", "/investigar"], "/praticar": ["/desafio", "/laboratorio"], "/perfil": ["/certificado"] };

function Stats() {
  const { progress } = useApp();
  const { state } = useGame();
  const h = currentHearts(state, useNow());
  const s = streak(progress);
  return (
    <div className="stats">
      <Link to="/missoes" className={`stat ${s.doneToday ? "hot" : ""}`} aria-label={`Série de ${s.days} dias`}><Icon name="serie" size={20} solid /> {s.days}</Link>
      <Link to="/missoes" className="stat gem" aria-label={`${state.gems} cristais`}><Icon name="cristal" size={20} solid /> {state.gems}</Link>
      <Link to="/praticar" className="stat life" aria-label={state.calm ? "Modo calmo, sem limite de vidas" : `${h.hearts} vidas`}><Icon name="vida" size={20} solid={!state.calm} /> {state.calm ? "∞" : h.hearts}</Link>
    </div>
  );
}

/** Se faltou um dia e há proteções guardadas, usa-as sozinha para manter a série. */
function StreakGuard() {
  const { progress, saveProgress } = useApp();
  const { state, patch } = useGame();
  const missing = daysToFreeze(progress, state.freezes, dayKey());
  const key = missing.join();
  useEffect(() => {
    if (!key) return;
    const days = key.split(",");
    for (const d of days) saveProgress("day", d, { frozen: true });
    patch({ freezes: state.freezes - days.length });
    toast(days.length === 1 ? "A tua série foi protegida" : `Série protegida em ${days.length} dias`);
    // Depende só dos dias em falta: gravar as proteções não pode voltar a disparar.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return null;
}

export function Layout() {
  const { user } = useApp();
  const loc = useLocation();
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    setMenu(false);
    if (!loc.hash) {
      window.scrollTo(0, 0);
      return;
    }
    const t = setTimeout(() => document.getElementById(loc.hash.slice(1))?.scrollIntoView(), 60);
    return () => clearTimeout(t);
  }, [loc.pathname, loc.hash]);

  const tabs = Boolean(user?.profile.onboarded);
  const isActive = (to: string) => [to, ...(UNDER[to] ?? [])].some((p) => loc.pathname === p || loc.pathname.startsWith(`${p}/`));

  return (
    <div className={`app ${tabs ? "has-tabs" : ""}`}>
      <a href="#conteudo" className="skip-link">Saltar para o conteúdo</a>
      <header className="topbar">
        <div className="topbar-inner">
          <Link to={user ? "/aprender" : "/"} className="brand" aria-label="HumanCode — início">
            <Logo />
          </Link>
          {tabs ? (
            <>
              <nav className="mainnav tabnav" aria-label="Navegação principal">
                {TABS.map(([to, label, icon]) => (
                  <Link key={to} to={to} className={isActive(to) ? "active" : ""} aria-current={isActive(to) ? "page" : undefined}>
                    <Icon name={icon} size={24} />
                    <span>{label}</span>
                  </Link>
                ))}
              </nav>
              <Stats />
              <StreakGuard />
            </>
          ) : (
            <>
              <button className="menu-toggle icon-btn" onClick={() => setMenu((m) => !m)} aria-expanded={menu} aria-controls="nav-principal" aria-label="Menu">
                ☰
              </button>
              <nav id="nav-principal" className={`mainnav ${menu ? "open" : ""}`} aria-label="Navegação principal">
                <NavLink to="/cursos">Cursos</NavLink>
                <NavLink to="/investigar">O que queres investigar?</NavLink>
                {!user && <NavLink to="/entrar">Entrar</NavLink>}
                {!user && <Link to="/registar" className="btn btn-primary btn-small">Começar</Link>}
              </nav>
            </>
          )}
        </div>
      </header>
      <main id="conteudo" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <Logo small />
            <p className="footer-tag">Learn to code.<br />Learn to investigate differently.</p>
          </div>
          <dl className="footer-meta">
            <dt>Sistema</dt><dd>Literacia computacional / CSH</dd>
            <dt>Ambiente</dt><dd>Python, SQL, XML/TEI e JavaScript no navegador</dd>
            <dt>Dados</dt><dd>Fictícios, para fins pedagógicos</dd>
          </dl>
          <span className="footer-hatch" aria-hidden />
        </div>
      </footer>
      <Toasts />
      <TutorDrawer />
    </div>
  );
}
