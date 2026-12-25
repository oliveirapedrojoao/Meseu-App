import { useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { api } from "../api";
import { useApp } from "../state/AppState";

export function Login() {
  const { user, setUser } = useApp();
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  if (user) return <Navigate to="/painel" replace />;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const { user } = await api.login(email, password);
      setUser(user);
      nav(user.profile.onboarded ? "/painel" : "/diagnostico");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth">
      <form className="auth-card" onSubmit={submit}>
        <h1>Entrar</h1>
        <p className="muted">Continua o teu percurso.</p>
        <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" /></label>
        <label>Palavra-passe<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" /></label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="btn btn-primary btn-block" disabled={busy}>{busy ? "A entrar…" : "Entrar"}</button>
        <p className="auth-alt">Ainda não tens conta? <Link to="/registar">Regista-te</Link></p>
        <p className="auth-demo muted">Conta de demonstração: <code>demo@humancode.app</code> / <code>humancode</code></p>
      </form>
    </div>
  );
}

export function Register() {
  const { user, setUser } = useApp();
  const nav = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  if (user) return <Navigate to="/painel" replace />;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const { user } = await api.register(name, email, password);
      setUser(user);
      nav("/diagnostico");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth">
      <form className="auth-card" onSubmit={submit}>
        <h1>Criar conta</h1>
        <p className="muted">Depois, um diagnóstico de 3 minutos adapta o percurso aos teus interesses.</p>
        <label>Nome<input value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" /></label>
        <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" /></label>
        <label>
          Palavra-passe
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} autoComplete="new-password" />
          <span className="field-hint">Pelo menos 8 caracteres.</span>
        </label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="btn btn-primary btn-block" disabled={busy}>{busy ? "A criar…" : "Criar conta"}</button>
        <p className="auth-alt">Já tens conta? <Link to="/entrar">Entra</Link></p>
      </form>
    </div>
  );
}
