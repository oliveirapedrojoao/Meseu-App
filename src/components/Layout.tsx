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
          <Logo small />
          <p>Learn to code. Learn to investigate differently.</p>
          <p className="footer-note">Literacia computacional para as Ciências Sociais e Humanidades. Os dados de exemplo são fictícios e destinam-se a fins pedagógicos.</p>
        </div>
      </footer>
      <TutorDrawer />
    </div>
  );
}
