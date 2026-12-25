import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { cpSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const pyodideVersion = JSON.parse(readFileSync("node_modules/pyodide/package.json", "utf-8")).version as string;

// `vite build --mode artifact` gera uma versão estática (sem servidor) para publicar
// como página única: API no navegador, Pyodide do CDN, caminhos relativos.
function artifact(): Plugin {
  let outDir = "dist-artifact";
  return {
    name: "humancode-artifact",
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    transformIndexHtml(html) {
      return html
        .replace('href="/favicon.svg"', 'href="./favicon.svg"')
        .replace(
          "</title>",
          `</title>\n    <meta name="claude:search" content="Demonstração interativa da HumanCode, uma plataforma para aprender programação a partir das Ciências Sociais e Humanidades. Inclui cursos com lições, exercícios de Python, SQL, XML/TEI, XPath e JavaScript executados no navegador, um tutor, um projeto de análise de inquérito e um painel de progresso. Parecida com uma plataforma de cursos online ou um caderno de código interativo." />`
        );
    },
    closeBundle() {
      cpSync("public/dados", `${outDir}/dados`, { recursive: true });
      cpSync("public/favicon.svg", `${outDir}/favicon.svg`);
      // GitHub Pages: servir os ficheiros tal como estão (sem processamento Jekyll).
      writeFileSync(`${outDir}/.nojekyll`, "");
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
