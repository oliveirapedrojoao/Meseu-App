// Capturas de ecrã para a Google Play e a App Store, a partir da compilação "app" (dist-app).
// Uso: npm run build:app && npm run store:screenshots
const { chromium } = require("playwright");
const http = require("node:http");
const { createReadStream, existsSync, mkdirSync, readdirSync, statSync, unlinkSync } = require("node:fs");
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
  const ctx = await browser.newContext({ viewport: d.viewport, deviceScaleFactor: d.scale, isMobile: true, hasTouch: true, reducedMotion: "reduce", locale: "pt-PT" });
  ctx.setDefaultTimeout(15000);
  const page = await ctx.newPage();
  const go = async (route) => {
    await page.evaluate((r) => sessionStorage.setItem("humancode-route", r), route);
    await page.reload();
  };
  const snap = async (n, name) => {
    await page.addStyleTag({ content: ".tutor-fab{display:none!important}" });
    await page.waitForTimeout(500);
    await page.screenshot({ path: join(dir, `${d.prefix}${n}-${name}.png`) });
  };
  // Responde aos exercícios até chegar a um do tipo pedido e deixa-o pronto para a fotografia.
  const until = async (kind) => {
    for (let i = 0; i < 40; i++) {
      await page.waitForSelector(".step-kicker");
      if ((await page.locator(".step-kicker").innerText()) === kind) return;
      if (await page.locator(".step-learn").count()) await page.click(".play-go");
      else await answer();
    }
    throw new Error(`não apareceu nenhum exercício «${kind}»`);
  };
  // As respostas certas vêm dos conteúdos; aqui só interessa avançar, por isso qualquer resposta serve.
  const answer = async () => {
    if (await page.locator(".match").count()) {
      const [left, right] = [page.locator(".match > div").nth(0).locator("button"), page.locator(".match > div").nth(1).locator("button")];
      const n = await left.count();
      for (let l = 0; l < n; l++)
        for (let r = 0; r < n && (await left.nth(l).isEnabled()); r++) if (await right.nth(r).isEnabled()) { await left.nth(l).click(); await right.nth(r).click(); }
    } else if (await page.locator(".bank").count()) {
      while (await page.locator(".bank .blk:not([disabled])").count()) await page.locator(".bank .blk:not([disabled])").first().click();
      await page.click(".play-go");
    } else if (await page.locator(".type-in").count()) {
      await page.fill(".type-in input", "x");
      await page.click(".play-go");
    } else {
      await page.locator(".opt, .bug-l").first().click();
      await page.click(".play-go");
    }
    await page.waitForSelector(".play-foot.ok, .play-foot.ko");
    await page.click(".play-go");
  };

  // 1. Percurso (conta de demonstração)
  await page.goto(base);
  await page.click("text=Explorar a demonstração");
  await page.waitForSelector(".here");
  await page.waitForTimeout(400);
  await snap(1, "percurso");

  // As páginas com vidas vão primeiro: os exercícios seguintes gastam algumas.
  // 5. Missões, série e semana
  await go("/missoes");
  await page.waitForSelector(".quest-list");
  await snap(5, "missoes");

  // 6. Código a sério, com gráfico
  await go("/cursos/redes-visualizacao/analise-redes");
  await page.waitForSelector(".runnable");
  const run = page.locator(".runnable").first();
  await run.locator('button:has-text("Executar")').click();
  await run.locator(".output svg").first().waitFor({ timeout: 60000 });
  await run.locator(".output").evaluate((el) => {
    const bar = document.querySelector(".topbar").getBoundingClientRect().height + (document.querySelector(".tabs")?.getBoundingClientRect().height ?? 0);
    window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - bar - 12);
  });
  await snap(6, "codigo");

  // 7. Praticar
  await go("/praticar");
  await page.waitForSelector(".prac");
  await snap(7, "praticar");

  // 8. Aprofundar: a ficha metodológica de uma lição
  await go("/cursos/historia-quantitativa-modelacao/modelacao-agentes?aba=aprofundar#sec-ficha");
  await page.waitForSelector("#sec-ficha");
  await page.waitForTimeout(2500); // os editores de código acima da ficha ainda mudam a altura da página
  await page.evaluate(() => document.getElementById("sec-ficha").scrollIntoView());
  await snap(8, "aprofundar");

  // 2. Prever o resultado do código, com a resposta certa assinalada
  await go("/jogar/redes-visualizacao/analise-redes");
  await until("Escolhe");
  await page.locator(".opt", { hasText: /^\d?\s*2$/ }).click();
  await page.click(".play-go");
  await page.waitForSelector(".play-foot.ok");
  await snap(2, "exercicio");

  // 3. Montar uma consulta SQL com blocos
  await go("/jogar/sql-arquivos/do-arquivo-a-tabela");
  await until("Constrói");
  for (const t of ["SELECT", "nome", "FROM"]) await page.locator(".bank .blk", { hasText: new RegExp(`^${t}$`) }).first().click();
  await snap(3, "construir");

  // 4. Ligar pares
  await go("/jogar/humanidades-espaciais/humanidades-espaciais");
  await until("Liga");
  await page.locator(".match > div").nth(0).locator("button").nth(0).click();
  await page.locator(".match > div").nth(1).getByText("eixo vertical", { exact: true }).click();
  await snap(4, "ligar");

  await ctx.close();
}

(async () => {
  if (!existsSync(join(ROOT, "index.html"))) throw new Error("Falta dist-app: corre primeiro npm run build:app");
  const server = await serve();
  const base = `http://localhost:${server.address().port}/`;
  // Tira as capturas antigas: as lojas recebem tudo o que estiver nas pastas.
  for (const { dir } of DEVICES) if (existsSync(join(FASTLANE, dir))) for (const f of readdirSync(join(FASTLANE, dir))) if (f.endsWith(".png")) unlinkSync(join(FASTLANE, dir, f));
  const browser = await chromium.launch();
  await Promise.all(DEVICES.map((d) => shoot(browser, base, d).then(() => console.log("✓", d.dir, d.prefix))));
  await browser.close();
  server.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
