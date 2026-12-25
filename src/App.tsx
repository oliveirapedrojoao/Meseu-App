import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import type { ReactNode } from "react";
import { Layout } from "./components/Layout";
import { useApp } from "./state/AppState";
import Landing from "./pages/Landing";
import { Login, Register } from "./pages/Auth";
import Onboarding from "./pages/Onboarding";
import Dashboard from "./pages/Dashboard";
import Library from "./pages/Library";
import CourseOverview from "./pages/CourseOverview";
import Lesson from "./pages/Lesson";
import Projects from "./pages/Projects";
import ProjectPage from "./pages/ProjectPage";
import Lab from "./pages/Lab";
import Investigate from "./pages/Investigate";
import ChallengePage from "./pages/ChallengePage";
import Profile from "./pages/Profile";
import Certificate from "./pages/Certificate";
import NotFound from "./pages/NotFound";

function Private({ children, allowNotOnboarded = false }: { children: ReactNode; allowNotOnboarded?: boolean }) {
  const { user, loading } = useApp();
  const loc = useLocation();
  if (loading) return <div className="page"><p className="muted">A carregar…</p></div>;
  if (!user) return <Navigate to="/entrar" replace state={{ from: loc.pathname }} />;
  if (!allowNotOnboarded && !user.profile.onboarded) return <Navigate to="/diagnostico" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/entrar" element={<Login />} />
        <Route path="/registar" element={<Register />} />
        <Route path="/investigar" element={<Investigate />} />
        <Route path="/cursos" element={<Library />} />
        <Route path="/diagnostico" element={<Private allowNotOnboarded><Onboarding /></Private>} />
        <Route path="/painel" element={<Private><Dashboard /></Private>} />
        <Route path="/cursos/:courseId" element={<Private><CourseOverview /></Private>} />
        <Route path="/cursos/:courseId/:lessonId" element={<Private><Lesson /></Private>} />
        <Route path="/projetos" element={<Private><Projects /></Private>} />
        <Route path="/projetos/:projectId" element={<Private><ProjectPage /></Private>} />
        <Route path="/laboratorio" element={<Private><Lab /></Private>} />
        <Route path="/desafio" element={<Private><ChallengePage /></Private>} />
        <Route path="/perfil" element={<Private><Profile /></Private>} />
        <Route path="/certificado/:courseId" element={<Private><Certificate /></Private>} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
