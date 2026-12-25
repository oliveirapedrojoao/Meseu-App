import { NavLink, Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useApp } from "../state/AppState";
import { TutorDrawer } from "./TutorDrawer";
import { Logo } from "./Logo";

export function Layout() {
  const { user, logout } = useApp();
  const nav = useNavigate();
  const loc = useLocation();
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    setMenu(false);
    window.scrollTo(0, 0);
  }, [loc.pathname]);

  return (
    <div className="app">
      <a href="#conteudo" className="skip-link">Saltar para o conteúdo</a>
      <header className="topbar">
        <div className="topbar-inner">
          <Link to={user ? "/painel" : "/"} className="brand" aria-label="HumanCode — início">
            <Logo />
          </Link>
          <button className="menu-toggle icon-btn" onClick={() => setMenu((m) => !m)} aria-expanded={menu} aria-controls="nav-principal" aria-label="Menu">
            ☰
          </button>
          <nav id="nav-principal" className={`mainnav ${menu ? "open" : ""}`} aria-label="Navegação principal">
            {user ? (
              <>
                <NavLink to="/painel">Painel</NavLink>
                <NavLink to="/cursos">Cursos</NavLink>
                <NavLink to="/projetos">Projetos</NavLink>
                <NavLink to="/laboratorio">Laboratório</NavLink>
                <NavLink to="/investigar">Investigar</NavLink>
                <NavLink to="/desafio">Desafios</NavLink>
                <NavLink to="/perfil" className="nav-profile">
                  <span className="avatar" aria-hidden>{user.name.slice(0, 1).toUpperCase()}</span>
                  <span className="nav-profile-name">{user.name.split(" ")[0]}</span>
                </NavLink>
                <button className="btn btn-ghost btn-small" onClick={async () => { await logout(); nav("/"); }}>Sair</button>
              </>
            ) : (
              <>
                <NavLink to="/cursos">Cursos</NavLink>
                <NavLink to="/investigar">O que queres investigar?</NavLink>
                <NavLink to="/entrar">Entrar</NavLink>
                <Link to="/registar" className="btn btn-primary btn-small">Começar</Link>
              </>
            )}
          </nav>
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
      <TutorDrawer />
    </div>
  );
}
