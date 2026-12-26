import { createRoot } from "react-dom/client";
import { BrowserRouter, MemoryRouter, useLocation } from "react-router-dom";
import { StrictMode, Suspense, lazy, useEffect, type ReactNode } from "react";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "./styles.css";
import "./theme.css";
import "./game.css";
import App from "./App";
import { AppStateProvider } from "./state/AppState";
import { TutorProvider } from "./state/Tutor";

// Na versão estática (página publicada num frame) as rotas vivem em memória;
// a rota atual é lembrada na sessão para sobreviver a um recarregamento.
import { NATIVE_APP, STATIC } from "./lib/mode";

// Só a app móvel carrega o código do Capacitor.
const NativeBridge = NATIVE_APP ? lazy(() => import("./native/NativeBridge")) : null;
const ROUTE_KEY = "humancode-route";

function savedRoute() {
  try {
    return sessionStorage.getItem(ROUTE_KEY) || "/";
  } catch {
    return "/";
  }
}

function RememberRoute() {
  const loc = useLocation();
  useEffect(() => {
    try {
      sessionStorage.setItem(ROUTE_KEY, loc.pathname + loc.search);
    } catch {
      /* ignora */
    }
  }, [loc]);
  return null;
}

function Router({ children }: { children: ReactNode }) {
  if (!STATIC) return <BrowserRouter>{children}</BrowserRouter>;
  return (
    <MemoryRouter initialEntries={[savedRoute()]}>
      <RememberRoute />
      {NativeBridge && (
        <Suspense fallback={null}>
          <NativeBridge />
        </Suspense>
      )}
      {children}
    </MemoryRouter>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Router>
      <AppStateProvider>
        <TutorProvider>
          <App />
        </TutorProvider>
      </AppStateProvider>
    </Router>
  </StrictMode>
);
