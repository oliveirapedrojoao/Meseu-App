// Copia os ficheiros do Pyodide (Python em WebAssembly) para public/pyodide,
// para que a execução de código funcione sem depender de uma CDN externa.
import { cpSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ensurePyLibs, PYLIBS_DIR } from "./pylibs.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "node_modules", "pyodide");
const dest = join(root, "public", "pyodide");

if (!existsSync(src)) {
  console.warn("[copy-pyodide] pacote pyodide não encontrado; a ignorar.");
  process.exit(0);
}
mkdirSync(dest, { recursive: true });
const wanted = /\.(js|mjs|wasm|zip|json|tar)$/;
let n = 0;
for (const f of readdirSync(src)) {
  if (wanted.test(f) && !f.endsWith(".d.ts")) {
    cpSync(join(src, f), join(dest, f));
    n++;
  }
}
console.log(`[copy-pyodide] ${n} ficheiros copiados para public/pyodide`);

// Bibliotecas carregadas a pedido. Sem rede, a instalação continua: em desenvolvimento o
// worker vai buscá-las ao CDN; os testes e a app móvel precisam delas em disco.
try {
  const libs = await ensurePyLibs();
  for (const f of libs) cpSync(join(PYLIBS_DIR, f), join(dest, f));
  console.log(`[copy-pyodide] ${libs.length} bibliotecas de Python prontas`);
} catch (e) {
  console.warn(`[copy-pyodide] bibliotecas de Python por descarregar (${e.message}). Repete: node scripts/copy-pyodide.mjs`);
}
