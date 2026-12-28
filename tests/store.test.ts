// As fichas das lojas respeitam os limites da Google Play e da App Store, e a versão é a mesma em todo o lado.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";

const M = "fastlane/metadata";
const text = (f: string) => readFileSync(`${M}/${f}`, "utf8").trim();

test("os textos das lojas cabem nos limites", () => {
  const limits: Record<string, number> = {
    "android/pt-PT/title.txt": 30, "android/pt-PT/short_description.txt": 80, "android/pt-PT/full_description.txt": 4000, "android/pt-PT/changelogs/default.txt": 500,
    "pt-PT/name.txt": 30, "pt-PT/subtitle.txt": 30, "pt-PT/keywords.txt": 100, "pt-PT/promotional_text.txt": 170, "pt-PT/description.txt": 4000, "pt-PT/release_notes.txt": 4000,
    "review_information/notes.txt": 4000,
  };
  for (const [f, max] of Object.entries(limits)) {
    const n = [...text(f)].length;
    assert.ok(n > 0 && n <= max, `${f}: ${n} caracteres (máximo ${max})`);
  }
});

test("os números das descrições batem certo com os conteúdos", () => {
  const n = readdirSync("content/aprofundar").length;
  for (const f of ["android/pt-PT/full_description.txt", "pt-PT/description.txt"]) assert.match(text(f), new RegExp(`\\b${n} unidades\\b`), f);
});

// Tamanho e tipo de cor lidos do cabeçalho do PNG (tipos 4 e 6 têm transparência, que a Apple recusa).
const png = (f: string) => {
  const b = readFileSync(f);
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20), alpha: [4, 6].includes(b[25]), mb: b.length / 1e6 };
};

test("as imagens têm os tamanhos pedidos pelas lojas", () => {
  const sets: [string, RegExp, number, number, number][] = [
    [`${M}/android/pt-PT/images/phoneScreenshots`, /^\d/, 1080, 1920, 8],
    [`${M}/android/pt-PT/images/tenInchScreenshots`, /^\d/, 1600, 2560, 8],
    ["fastlane/screenshots/pt-PT", /^iphone69-/, 1320, 2868, 10],
    ["fastlane/screenshots/pt-PT", /^ipad13-/, 2064, 2752, 10],
    [`${M}/android/pt-PT/images`, /^icon\.png$/, 512, 512, 1],
    [`${M}/android/pt-PT/images`, /^featureGraphic\.png$/, 1024, 500, 1],
  ];
  for (const [dir, name, w, h, max] of sets) {
    const files = readdirSync(dir).filter((f) => name.test(f));
    assert.ok(files.length >= Math.min(max, 4) && files.length <= max, `${dir} ${name}: ${files.length} imagens`);
    for (const f of files) {
      const p = png(`${dir}/${f}`);
      assert.deepEqual([p.w, p.h, p.alpha], [w, h, false], `${dir}/${f}`);
      assert.ok(p.mb < 8, `${f}: ${p.mb} MB`);
    }
  }
});

test("a versão é a mesma na app, no iOS, na citação e no histórico", () => {
  const { version } = JSON.parse(readFileSync("package.json", "utf8"));
  const ios = [...readFileSync("ios/App/App.xcodeproj/project.pbxproj", "utf8").matchAll(/MARKETING_VERSION = ([^;]+);/g)].map((m) => m[1]);
  assert.ok(ios.length && ios.every((v) => v === version), `iOS: ${ios}`);
  assert.match(readFileSync("CITATION.cff", "utf8"), new RegExp(`^version: ${version}$`, "m"));
  assert.ok(readFileSync("CHANGELOG.md", "utf8").includes(`## [${version}]`));
});
