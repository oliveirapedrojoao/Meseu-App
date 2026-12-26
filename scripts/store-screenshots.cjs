// Capturas de ecrã para a Google Play e a App Store, a partir da compilação "app" (dist-app).
// Uso: npm run build:app && npm run store:screenshots
const { chromium } = require("playwright");
const http = require("node:http");
const { createReadStream, existsSync, mkdirSync, statSync } = require("node:fs");
const { extname, join, normalize } = require("node:path");

const ROOT = join(__dirname, "..", "dist-app");
// Pastas no formato do fastlane (supply para a Google Play, deliver para a App Store).
const FASTLANE = join(__dirname, "..", "fastlane");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json",
  ".wasm": "application/wasm", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".woff": "font/woff", ".zip": "application/zip" };

// Tamanhos exigidos pelas lojas (largura × altura em pixels = viewport × escala).
const DEVICES = [
  // Google Play: telemóvel 1080 × 1920 e tablet de 10" 1600 × 2560
  { dir: "metadata/android/pt-PT/images/phoneScreenshots", prefix: "", viewport: { width: 360, height: 640 }, scale: 3 },
  { dir: "metadata/android/pt-PT/images/tenInchScreenshots", prefix: "", viewport: { width: 800, height: 1280 }, scale: 2 },
  // App Store: iPhone 6,9" 1320 × 2868 e iPad 13" 2064 × 2752 (o deliver reconhece o aparelho pelo tamanho)
  { dir: "screenshots/pt-PT", prefix: "iphone69-", viewport: { width: 440, height: 956 }, scale: 3 },
  { dir: "screenshots/pt-PT", prefix: "ipad13-", viewport: { width: 1032, height: 1376 }, scale: 2 },
];

function serve() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const path = normalize(decodeURIComponent(req.url.split("?")[0])).replace(/^(\.\.[/\\])+/, "");
      let file = join(ROOT, path);
      if (!file.startsWith(ROOT) || !existsSync(file) || statSync(file).isDirectory()) file = join(ROOT, "index.html");
      res.writeHead(200, { "Content-Type": TYPES[extname(file)] ?? "application/octet-stream" });
      createReadStream(file).pipe(res);
    });
    server.listen(0, () => resolve(server));
  });
}

async function shoot(browser, base, d) {
  const dir = join(FASTLANE, d.dir);
  mkdirSync(dir, { recursive: true });
  const ctx = await browser.newContext({ viewport: d.viewport, deviceScaleFactor: d.scale, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  const go = async (route) => {
    await page.evaluate((r) => sessionStorage.setItem("humancode-route", r), route);
    await page.reload();
  };
  const snap = async (n, name) => {
    await page.waitForTimeout(500);
    await page.screenshot({ path: join(dir, `${d.prefix}${n}-${name}.png`) });
  };
  // Põe um elemento logo abaixo da barra de topo.
  const toTop = (loc, extra = 0) =>
    loc.evaluate((el, extra) => {
      const bar = document.querySelector(".topbar")?.getBoundingClientRect().height ?? 60;
      const tabs = document.querySelector(".tabs")?.getBoundingClientRect().height ?? 0; // separadores fixos da lição
      window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - bar - tabs - 12 - extra);
    }, extra);
  const hideFab = () => page.addStyleTag({ content: ".tutor-fab{display:none!important}" });

  // 1. Início, com o exemplo de Python já executado
  await page.goto(base);
  await page.waitForSelector(".hero-specimen .runnable");
  await page.click('.hero-specimen button:has-text("Executar")');
  await page.waitForSelector(".hero-specimen .stdout", { timeout: 120000 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await snap(1, "inicio");

  // 2. Painel (conta de demonstração)
  await page.click("text=Explorar a demonstração");
  await page.waitForSelector("text=O teu percurso");
  await hideFab();
  await snap(2, "painel");

  // 3. Lição: pergunta de investigação e metodologia
  await go("/cursos/redes-visualizacao/analise-redes-sociais");
  await page.waitForSelector(".lesson-head");
  await hideFab();
  await snap(3, "licao");

  // 4. Código executado com gráfico de rede
  await go("/cursos/redes-visualizacao/analise-redes");
  await page.waitForSelector(".runnable");
  await hideFab();
  const run = page.locator(".runnable").first();
  await run.locator('button:has-text("Executar")').click();
  await run.locator(".output svg").first().waitFor({ timeout: 120000 });
  await toTop(run.locator(".output"));
  await snap(4, "rede");

  // 5. Mapa histórico
  await go("/cursos/humanidades-espaciais/sig-historico");
  await page.waitForSelector(".runnable");
  await hideFab();
  const run2 = page.locator(".runnable").first();
  await run2.locator('button:has-text("Executar")').click();
  await run2.locator(".output svg").first().waitFor({ timeout: 120000 });
  await toTop(run2.locator(".output svg").first(), 50);
  await snap(5, "mapa");

  // 6. Índice de metodologias
  await go("/cursos");
  await page.waitForSelector("#metodologias");
  await hideFab();
  await toTop(page.locator("#metodologias"));
  await snap(6, "metodologias");

  // 7. Exercício verificado automaticamente
  await go("/cursos/texto-leitura-computacional/mineracao-texto?aba=aplicar");
  const ex = page.locator(".code-exercise").first();
  await ex.waitFor({ timeout: 30000 });
  await hideFab();
  await toTop(ex);
  await snap(7, "exercicio");

  await ctx.close();
}

(async () => {
  if (!existsSync(join(ROOT, "index.html"))) throw new Error("Falta dist-app: corre primeiro npm run build:app");
  const server = await serve();
  const base = `http://localhost:${server.address().port}/`;
  const browser = await chromium.launch();
  for (const d of DEVICES) {
    await shoot(browser, base, d);
    console.log("✓", d.dir);
  }
  await browser.close();
  server.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
