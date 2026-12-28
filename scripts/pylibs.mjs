// Bibliotecas de Python (NumPy, pandas, NetworkX, Beautiful Soup) usadas nas lições de
// ciências sociais computacionais. Não vêm no pacote npm do Pyodide: são descarregadas da
// distribuição oficial (jsDelivr), verificadas com o SHA-256 do pyodide-lock.json e
// guardadas em node_modules/.cache/humancode-pylibs.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pyodideDir = join(root, "node_modules", "pyodide");
export const PYLIBS_DIR = join(root, "node_modules", ".cache", "humancode-pylibs");

const readJson = (f) => JSON.parse(readFileSync(f, "utf-8"));

/** Ficheiros .whl necessários, com a soma de verificação esperada. */
export function pyLibFiles() {
  const libs = readJson(join(root, "shared", "pyLibs.json"));
  const { packages } = readJson(join(pyodideDir, "pyodide-lock.json"));
  return [...new Set(Object.values(libs).flat())].map((name) => ({ name, file: packages[name].file_name, sha256: packages[name].sha256 }));
}

const sha256 = (buf) => createHash("sha256").update(buf).digest("hex");
const valid = (f) => existsSync(join(PYLIBS_DIR, f.file)) && sha256(readFileSync(join(PYLIBS_DIR, f.file))) === f.sha256;

/** Garante que todas as bibliotecas estão na cache; devolve os ficheiros. */
export async function ensurePyLibs() {
  const { version } = readJson(join(pyodideDir, "package.json"));
  const files = pyLibFiles();
  mkdirSync(PYLIBS_DIR, { recursive: true });
  await Promise.all(
    files.filter((f) => !valid(f)).map(async (f) => {
      const url = `https://cdn.jsdelivr.net/pyodide/v${version}/full/${f.file}`;
      let error;
      for (let attempt = 0; attempt < 4; attempt++) {
        if (attempt) await new Promise((r) => setTimeout(r, 1000 * 2 ** attempt));
        try {
          const res = await fetch(url);
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const buf = Buffer.from(await res.arrayBuffer());
          if (sha256(buf) !== f.sha256) throw new Error("soma de verificação errada");
          writeFileSync(join(PYLIBS_DIR, f.file), buf);
          return;
        } catch (e) {
          error = e;
        }
      }
      throw new Error(`${f.file}: ${error?.message}`);
    })
  );
  return files.map((f) => f.file);
}
