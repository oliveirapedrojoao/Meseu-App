// Integração com a app móvel (Capacitor): botão "voltar" do Android e ecrã inicial.
// Só é carregado na compilação "app" (ver src/main.tsx).
import { useEffect, useRef } from "react";
import { useLocation, useNavigate, useNavigationType } from "react-router-dom";
import { App } from "@capacitor/app";
import { SplashScreen } from "@capacitor/splash-screen";

export default function NativeBridge() {
  const navigate = useNavigate();
  const location = useLocation();
  const navType = useNavigationType();
  // Profundidade do histórico em memória: o MemoryRouter não expõe se há página anterior.
  const depth = useRef(0);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (navType === "PUSH") depth.current += 1;
    else if (navType === "POP") depth.current = Math.max(0, depth.current - 1);
  }, [location.key, navType]);

  useEffect(() => {
    document.documentElement.classList.add("native-app");
    SplashScreen.hide().catch(() => undefined);
    const sub = App.addListener("backButton", () => {
      // Fecha primeiro o painel do tutor, se estiver aberto.
      const closeTutor = document.querySelector<HTMLButtonElement>(".tutor.open button[aria-label=\"Fechar o tutor\"]");
      if (closeTutor) return closeTutor.click();
      // Janela aberta: fecha-a. Numa sessão: pergunta antes de sair.
      const sheet = document.querySelector<HTMLDialogElement>("dialog[open]");
      if (sheet) return sheet.close();
      const quit = document.querySelector<HTMLButtonElement>(".play-close");
      if (quit) return quit.click();
      if (location.pathname === "/aprender") return void App.minimizeApp().catch(() => App.exitApp());
      if (depth.current > 0) navigate(-1);
      else if (location.pathname !== "/" && location.pathname !== "/aprender") navigate("/", { replace: true });
      else App.minimizeApp().catch(() => App.exitApp());
    });
    return () => {
      sub.then((s) => s.remove()).catch(() => undefined);
    };
  }, [navigate, location.pathname]);

  return null;
}
