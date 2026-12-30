// Renders the README's bitmaps from HTML with a headless Chromium, then packs them as WebP with ffmpeg:
//   tools/banner.html           -> assets/cover-how-it-runs.webp
//   assets/src/site-<name>.webp  -> assets/product-<name>.webp (cropped, rounded corners)
//   assets/src/orgs/<name>.png   -> assets/orgs/<name>.webp (the project's GitHub logo as a rounded tile)
// Run: PLAYWRIGHT=<module path> BROWSER=<chromium exe> node tools/render-images.mjs
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const here = path.dirname(fileURLToPath(import.meta.url));
const assets = path.join(here, '..', 'assets');
const url = (...p) => pathToFileURL(path.join(...p)).href;
const pack = (png, name, q) => {
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', png, '-c:v', 'libwebp', '-pix_fmt', 'yuva420p', '-q:v', String(q), '-compression_level', '6', path.join(assets, `${name}.webp`)]);
  fs.unlinkSync(png);
  console.log(name, `${Math.round(fs.statSync(path.join(assets, `${name}.webp`)).size / 1024)} KB`);
};
const b = await chromium.launch({ executablePath: process.env.BROWSER });
const shot = async (name, w, h, open, q) => {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await open(p);
  await p.evaluate(() => document.fonts.ready);
  const png = path.join(assets, 'src', `_${name.replace('/', '-')}.png`);
  await p.screenshot({ path: png, omitBackground: true });
  pack(png, name, q);
};
const tmp = path.join(here, '_card.html');
await shot('cover-how-it-runs', 2400, 800, (p) => p.goto(url(here, 'banner.html')), 90);
for (const n of ['fregio', 'clausign', 'paperwire']) {
  fs.writeFileSync(tmp, `<style>*{margin:0}body{background:transparent}div{width:960px;height:600px;border-radius:26px;overflow:hidden;position:relative}img{width:100%;display:block}div:after{content:"";position:absolute;inset:0;border-radius:26px;box-shadow:inset 0 0 0 2px #8a90a840}</style><div><img src="${url(assets, 'src', `site-${n}.webp`)}"></div>`);
  await shot(`product-${n}`, 960, 600, (p) => p.goto(url(tmp)), 84);
}
for (const f of fs.readdirSync(path.join(assets, 'src', 'orgs'))) {
  const n = path.parse(f).name;
  fs.writeFileSync(tmp, `<style>*{margin:0}body{background:transparent}div{width:144px;height:144px;border-radius:32px;overflow:hidden;position:relative;background:#fff}img{width:100%;height:100%;object-fit:contain;display:block}.pad{padding:14px;box-sizing:border-box}div:after{content:"";position:absolute;inset:0;border-radius:32px;box-shadow:inset 0 0 0 3px #8a90a850}</style><div${['storybook', 'molstar'].includes(n) ? ' class="pad"' : ''}><img src="${url(assets, 'src', 'orgs', f)}"></div>`);
  await shot(`orgs/${n}`, 144, 144, (p) => p.goto(url(tmp)), 90);
}
fs.unlinkSync(tmp);
await b.close();
