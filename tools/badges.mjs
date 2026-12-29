// Draws the README's badges as self-hosted SVGs (no shields.io): text is outlined with
// opentype.js, logos come from Simple Icons (CC0). Writes assets/badges/*.svg.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { measure, typesetter } from './type.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'assets', 'badges');
const ICONS = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools', 'icons', 'icons.json'), 'utf8'));
const DARK = new Set(['#000000', '#1D1D1D', '#181717']); // near-black logos turn ink blue

const icon = (k, x, y, s, fill) => `<path transform="translate(${x} ${y}) scale(${s / 24})" fill="${fill}" d="${ICONS[k].path}"/>`;

// The big link buttons under the banner: cobalt, like the avatar.
export function heroBadge(label, key) {
  const T = typesetter();
  const h = 42, size = 16.5, x = key ? 46 : 20;
  const w = Math.ceil(x + measure('semi', label, size) + 20);
  const t = T.text('semi', label, { x, y: 27, size, fill: '#ffffff' });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}"><defs>${T.defs()}</defs><rect width="${w}" height="${h}" rx="10" fill="#1f3fdc"/>${key ? icon(key, 18, 11.5, 19, '#fff') : ''}${t}</svg>\n`;
}

// The small stack badges: paper background, logo in its own colour.
export function flatBadge(label, key) {
  const T = typesetter();
  const h = 30, size = 13.5, x = key ? 33 : 13;
  const w = Math.ceil(x + measure('semi', label, size) + 13);
  const hex = key ? ICONS[key].hex : '#0f1226';
  const t = T.text('semi', label, { x, y: 19.8, size, fill: '#0f1226' });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}"><defs>${T.defs()}</defs><rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="7.5" fill="#f2f1ed" stroke="#0f1226" stroke-opacity=".14"/>${key ? icon(key, 11, 7.5, 15, DARK.has(hex.toUpperCase()) ? '#0f1226' : hex) : ''}${t}</svg>\n`;
}

// The state of a pull request, in GitHub's own colours.
export function statePill(label, color) {
  const T = typesetter();
  const h = 22, size = 12, x = 22;
  const w = Math.ceil(x + measure('semi', label, size) + 10);
  const t = T.text('semi', label, { x, y: 15.3, size, fill: '#ffffff' });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}"><defs>${T.defs()}</defs><rect width="${w}" height="${h}" rx="11" fill="${color}"/><circle cx="13" cy="11" r="3.4" fill="#fff"/>${t}</svg>\n`;
}

// Icons for the automation list: white line drawings on a cobalt tile.
export const TILES = {
  bug: 'M8 9a4 4 0 0 1 8 0v5a4 4 0 0 1-8 0zM12 9.5V18M4 8l4 2M20 8l-4 2M3 13h5M21 13h-5M5 19l3.5-3M19 19l-3.5-3M9.5 5.6L8 3.6M14.5 5.6L16 3.6',
  agent: 'M5 4h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM8 20h8M12 16v4M8 8l2.2 2L8 12M12.5 12.2H16',
  update: 'M20 11A8 8 0 0 0 5.5 7.4L4 9M4 4v5h5M4 13a8 8 0 0 0 14.5 3.6L20 15M20 20v-5h-5',
  sync: 'M6 7.2v9.6M18 10.2v1.3a3 3 0 0 1-3 3H9a3 3 0 0 0-3 3M8.2 5a2.2 2.2 0 1 1-4.4 0 2.2 2.2 0 0 1 4.4 0zM8.2 19a2.2 2.2 0 1 1-4.4 0 2.2 2.2 0 0 1 4.4 0zM20.2 8a2.2 2.2 0 1 1-4.4 0 2.2 2.2 0 0 1 4.4 0z',
  api: 'M9 4H8a2 2 0 0 0-2 2v4a2 2 0 0 1-2 2 2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h1M15 4h1a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2 2 2 0 0 0-2 2v4a2 2 0 0 1-2 2h-1',
  voice: 'M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4',
};
const tile = (d) => `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48" role="img"><rect width="48" height="48" rx="10.7" fill="#1f3fdc"/><path transform="translate(11.4 11.4) scale(1.05)" d="${d}" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>\n`;

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const HERO = [
  ['GRAPHIQ Studio', null, 'https://www.graphiq.art'],
  ['Showcase', null, 'https://www.graphiq.art/showcase'],
  ['arXiv paper', 'arxiv', 'https://arxiv.org/abs/2611.31790'],
  ['ORCID', 'orcid', 'https://orcid.org/0009-0000-7930-2324'],
  ['LinkedIn', null, 'https://www.linkedin.com/in/ndrj'],
];

export const STACK = [
  ['Agents and automation', [['Claude Code', 'claudecode'], ['MCP', 'mcp'], ['Docker', 'docker'], ['Playwright', null]]],
  ['Models and inference', [['Python', 'python'], ['PyTorch', 'pytorch'], ['ONNX Runtime', 'onnx'], ['Rust', 'rust'], ['CUDA', 'nvidia'], ['Hugging Face', 'huggingface'], ['Ollama', 'ollama']]],
  ['Product and web', [['TypeScript', 'typescript'], ['Next.js', 'nextjs'], ['React', 'react'], ['Node.js', 'nodejs'], ['Supabase', 'supabase'], ['Stripe', 'stripe'], ['WordPress', 'wordpress'], ['Vercel', 'vercel'], ['Swift', 'swift']]],
  ['Design, motion and film', [['Rive', 'rive'], ['three.js', 'threejs'], ['WebGL', 'webgl'], ['GSAP', 'gsap'], ['FFmpeg', 'ffmpeg'], ['ElevenLabs', 'elevenlabs']]],
];

fs.mkdirSync(OUT, { recursive: true });
for (const [k, d] of Object.entries(TILES)) fs.writeFileSync(path.join(OUT, `tile-${k}.svg`), tile(d));
fs.writeFileSync(path.join(OUT, 'state-merged.svg'), statePill('Merged', '#8250df'));
fs.writeFileSync(path.join(OUT, 'state-in-review.svg'), statePill('In review', '#1a7f37'));
for (const [label, key] of HERO) fs.writeFileSync(path.join(OUT, `${slug(label)}-hero.svg`), heroBadge(label, key));
for (const [, list] of STACK) for (const [label, key] of list) fs.writeFileSync(path.join(OUT, `${slug(label)}.svg`), flatBadge(label, key));

export const heroRow = () => HERO.map(([l, , u]) => `  <a href="${u}"><img src="assets/badges/${slug(l)}-hero.svg" alt="${l}"></a>`).join('&nbsp;\n');
export const stackBlock = () => STACK.map(([g, list]) => `**${g}**<br>\n<p>\n${list.map(([l]) => `  <img src="assets/badges/${slug(l)}.svg" alt="${l}">`).join('\n')}\n</p>`).join('\n\n');
