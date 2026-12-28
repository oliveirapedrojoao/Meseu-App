// Confirma que o AAB está pronto para a Google Play: versão, API de destino, permissões, conteúdos e tamanho.
// Uso, depois de ./gradlew bundleRelease: node scripts/verificar-aab.mjs
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const build = "android/app/build";
const aab = `${build}/outputs/bundle/release/app-release.aab`;
const API_MINIMA = 36; // exigida pela Google Play para apps novas e atualizações desde 31 de agosto de 2026
const LIMITE_MB = 200;
const PERMISSOES = [
  "android.permission.INTERNET",
  "android.permission.POST_NOTIFICATIONS", // lembrete diário opcional
  "android.permission.RECEIVE_BOOT_COMPLETED",
  "android.permission.WAKE_LOCK",
  "android.permission.VIBRATE",
];
const CONTEUDOS = ["index.html", "dados/manifest.json", "privacidade.html", "suporte.html", "apagar-conta.html"]
  .concat(["pyodide.mjs", "pyodide.asm.mjs", "pyodide.asm.wasm", "python_stdlib.zip", "pyodide-lock.json"].map((f) => `pyodide/${f}`));

const erros = [];
const confirma = (ok, texto) => (console.log(`${ok ? "✓" : "✗"} ${texto}`), ok || erros.push(texto));

// O manifesto final, já com o que os plugins acrescentam, fica em texto nas pastas intermédias do Gradle.
const procura = (dir) =>
  existsSync(dir)
    ? readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? procura(join(dir, e.name)) : e.name === "AndroidManifest.xml" ? [join(dir, e.name)] : []))
    : [];
const [manifesto] = ["bundle_manifest", "merged_manifests", "merged_manifest"].flatMap((p) => procura(`${build}/intermediates/${p}/release`));
if (!manifesto) throw new Error("Não encontrei o manifesto final: corre primeiro ./gradlew bundleRelease");
const xml = readFileSync(manifesto, "utf8");
const valor = (nome) => xml.match(new RegExp(`android:${nome}="([^"]+)"`))?.[1];
const id = xml.match(/package="([^"]+)"/)?.[1];

const { version } = JSON.parse(readFileSync("package.json", "utf8"));
const { appId } = JSON.parse(readFileSync("capacitor.config.json", "utf8"));
confirma(id === appId, `identificador ${id}`);
confirma(valor("versionName") === version, `versão ${valor("versionName")} (package.json: ${version})`);
confirma(Number(valor("versionCode")) >= 1, `número de compilação ${valor("versionCode")}`);
confirma(Number(valor("targetSdkVersion")) >= API_MINIMA, `API de destino ${valor("targetSdkVersion")} (mínimo ${API_MINIMA})`);
confirma(!/android:(debuggable|testOnly)="true"/.test(xml), "não é uma versão de testes do programador");

// A biblioteca AndroidX declara uma permissão interna com o nome da própria app; não é pedida a ninguém.
const pedidas = [...xml.matchAll(/<uses-permission[^>]*android:name="([^"]+)"/g)].map((m) => m[1]).filter((p) => !p.startsWith(`${appId}.`));
const amais = pedidas.filter((p) => !PERMISSOES.includes(p));
confirma(!amais.length, amais.length ? `permissões por declarar em SUBMISSAO.md: ${amais.join(", ")}` : `permissões: ${pedidas.map((p) => p.split(".").pop()).join(", ")}`);

const ficheiros = new Set(execFileSync("unzip", ["-Z1", aab], { encoding: "utf8", maxBuffer: 1e8 }).split("\n"));
const faltam = CONTEUDOS.filter((f) => !ficheiros.has(`base/assets/public/${f}`));
const wheels = [...ficheiros].filter((f) => f.startsWith("base/assets/public/pyodide/") && f.endsWith(".whl")).length;
confirma(!faltam.length, faltam.length ? `faltam conteúdos: ${faltam.join(", ")}` : "Python, dados e páginas incluídos");
confirma(wheels > 0, `${wheels} bibliotecas de Python incluídas`);
const mb = statSync(aab).size / 1e6;
confirma(mb < LIMITE_MB, `tamanho ${mb.toFixed(1)} MB (limite ${LIMITE_MB} MB)`);
const assinado = [...ficheiros].some((f) => /^META-INF\/.+\.(RSA|EC|DSA)$/.test(f));
console.log(assinado ? "✓ assinado" : "– sem assinatura: serve para verificar, mas a Google Play não o aceita (ver SUBMISSAO.md, 2.1)");

if (erros.length) process.exit(1);
