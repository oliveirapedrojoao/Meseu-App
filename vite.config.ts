import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { cpSync, readFileSync } from "node:fs";

const pyodideVersion = JSON.parse(readFileSync("node_modules/pyodide/package.json", "utf-8")).version as string;

// `vite build --mode artifact` gera uma versão estática (sem servidor) para publicar
// como página única: API no navegador, Pyodide do CDN, caminhos relativos.
function artifact(): Plugin {
  return {
    name: "humancode-artifact",
    transformIndexHtml(html) {
      return html
        .replace('href="/favicon.svg"', 'href="./favicon.svg"')
        .replace(
          "</title>",
          `</title>\n    <meta name="claude:search" content="Demonstração interativa da HumanCode, uma plataforma para aprender programação a partir das Ciências Sociais e Humanidades. Inclui cursos com lições, exercícios de Python executados no navegador, um tutor, um projeto de análise de inquérito e um painel de progresso. Parecida com uma plataforma de cursos online ou um caderno de código interativo." />`
        );
    },
    closeBundle() {
      cpSync("public/dados", "dist-artifact/dados", { recursive: true });
      cpSync("public/favicon.svg", "dist-artifact/favicon.svg");
    },
  };
}

export default defineConfig(({ mode }) => {
  const isArtifact = mode === "artifact";
  return {
    plugins: [react(), ...(isArtifact ? [artifact()] : [])],
    base: isArtifact ? "./" : "/",
    publicDir: isArtifact ? false : "public",
    define: { __PYODIDE_VERSION__: JSON.stringify(pyodideVersion) },
    server: {
      port: 5173,
      proxy: { "/api": "http://localhost:3001" },
    },
    worker: { format: "es" },
    build: { outDir: isArtifact ? "dist-artifact" : "dist", chunkSizeWarningLimit: 1200 },
  };
});
