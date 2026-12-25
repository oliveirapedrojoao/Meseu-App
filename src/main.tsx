import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/source-serif-4/500.css";
import "@fontsource/source-serif-4/600.css";
import "@fontsource/source-serif-4/400-italic.css";
import "@fontsource/jetbrains-mono/400.css";
import "./styles.css";
import App from "./App";
import { AppStateProvider } from "./state/AppState";
import { TutorProvider } from "./state/Tutor";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AppStateProvider>
        <TutorProvider>
          <App />
        </TutorProvider>
      </AppStateProvider>
    </BrowserRouter>
  </StrictMode>
);
