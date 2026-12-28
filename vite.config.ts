import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
// @ts-expect-error módulo JavaScript sem tipos
import { ensurePyLibs, PYLIBS_DIR } from "./scripts/pylibs.mjs";

const pyodideVersion = JSON.parse(readFileSync("node_modules/pyodide/package.json", "utf-8")).version as string;
const appVersion = JSON.parse(readFileSync("package.json", "utf-8")).version as string;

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
      for (const page of ["privacidade.html", "suporte.html", "apagar-conta.html"]) cpSync(`public/${page}`, `${outDir}/${page}`);
      // GitHub Pages: servir os ficheiros tal como estão (sem processamento Jekyll).
      writeFileSync(`${outDir}/.nojekyll`, "");
    },
  };
}

// `vite build --mode app` gera a aplicação móvel (Capacitor, Android/iOS): como a versão
// estática, mas com o Pyodide incluído (funciona sem rede) e o ecrã ajustado ao telemóvel.
const PYODIDE_FILES = ["pyodide.mjs", "pyodide.asm.mjs", "pyodide.asm.wasm", "python_stdlib.zip", "pyodide-lock.json"];
function mobileApp(): Plugin {
  let outDir = "dist-app";
  return {
    name: "humancode-app",
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    transformIndexHtml(html) {
      return html
        .replace('href="/favicon.svg"', 'href="./favicon.svg"')
        .replace(
          '<meta name="viewport" content="width=device-width, initial-scale=1.0" />',
          '<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />\n    <meta name="format-detection" content="telephone=no" />'
        )
        .replace('<meta name="theme-color" content="#1d3557" />', '<meta name="theme-color" content="#1530e8" />');
    },
    async closeBundle() {
      cpSync("public/dados", `${outDir}/dados`, { recursive: true });
      cpSync("public/favicon.svg", `${outDir}/favicon.svg`);
      for (const page of ["privacidade.html", "suporte.html", "apagar-conta.html"]) cpSync(`public/${page}`, `${outDir}/${page}`);
      mkdirSync(`${outDir}/pyodide`, { recursive: true });
      for (const f of PYODIDE_FILES) cpSync(`node_modules/pyodide/${f}`, `${outDir}/pyodide/${f}`);
      // Bibliotecas das lições (pandas, NetworkX…), para a app funcionar toda sem rede.
      for (const f of (await ensurePyLibs()) as string[]) cpSync(`${PYLIBS_DIR}/${f}`, `${outDir}/pyodide/${f}`);
    },
  };
}

export default defineConfig(({ mode }) => {
  const isArtifact = mode === "artifact";
  const isApp = mode === "app";
  const isStatic = isArtifact || isApp;
  return {
    plugins: [react(), ...(isArtifact ? [artifact()] : []), ...(isApp ? [mobileApp()] : [])],
    base: isStatic ? "./" : "/",
    publicDir: isStatic ? false : "public",
    define: { __PYODIDE_VERSION__: JSON.stringify(pyodideVersion), __APP_VERSION__: JSON.stringify(appVersion) },
    server: {
      port: 5173,
      proxy: { "/api": "http://localhost:3001" },
    },
    worker: { format: "es" },
    build: { outDir: isArtifact ? "dist-artifact" : isApp ? "dist-app" : "dist", chunkSizeWarningLimit: 1200 },
  };
});
