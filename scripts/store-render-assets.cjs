// Converte os SVG de store/fonte nos PNG de que o @capacitor/assets precisa
// (ícone, ícone adaptável Android, ecrã inicial). Uso: node scripts/store-render-assets.cjs
const { chromium } = require("playwright");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");

const dir = join(__dirname, "..", "store", "fonte");
const font = readFileSync(join(__dirname, "..", "src", "assets", "fonts", "archivo-latin-wdth-normal.woff2")).toString("base64");
const jobs = [
  ["icone.svg", "icon-only.png", 1024, false],
  ["icone-primeiro-plano.svg", "icon-foreground.png", 1024, true],
  ["icone-fundo.svg", "icon-background.png", 1024, false],
  ["ecra-inicial.svg", "splash.png", 2732, false],
  ["ecra-inicial.svg", "splash-dark.png", 2732, false],
];

(async () => {
  const browser = await chromium.launch();
  for (const [src, out, size, transparent] of jobs) {
    const page = await browser.newPage({ viewport: { width: size, height: size }, deviceScaleFactor: 1 });
    const svg = readFileSync(join(dir, src), "utf-8");
    await page.setContent(
      `<style>@font-face{font-family:Archivo;src:url(data:font/woff2;base64,${font}) format("woff2");font-weight:100 900;font-stretch:62% 125%}
       html,body{margin:0;background:transparent}svg{display:block}</style>${svg}`
    );
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: join(dir, out), omitBackground: transparent });
    await page.close();
    console.log(out);
  }
  await browser.close();
})();

// Recursos próprios da Google Play: ícone 512 × 512 e gráfico de destaque 1024 × 500.
(async () => {
  const { mkdirSync } = require("node:fs");
  const out = join(__dirname, "..", "fastlane", "metadata", "android", "pt-PT", "images");
  mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const style = `<style>@font-face{font-family:Archivo;src:url(data:font/woff2;base64,${font}) format("woff2");font-weight:100 900;font-stretch:62% 125%}html,body{margin:0}svg{display:block}</style>`;
  let page = await browser.newPage({ viewport: { width: 512, height: 512 } });
  await page.setContent(style + readFileSync(join(dir, "icone.svg"), "utf-8").replace('width="1024" height="1024"', 'width="512" height="512"'));
  await page.screenshot({ path: join(out, "icon.png") });
  page = await browser.newPage({ viewport: { width: 1024, height: 500 } });
  await page.setContent(style + readFileSync(join(dir, "grafico-destaque.html"), "utf-8"));
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(out, "featureGraphic.png") });
  await browser.close();
  console.log("google-play: icon.png, featureGraphic.png");
})();
