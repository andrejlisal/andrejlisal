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

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const HERO = [
  ['GRAPHIQ Studio', null, 'https://www.graphiq.art'],
  ['Showcase', null, 'https://www.graphiq.art/showcase'],
  ['arXiv paper', 'arxiv', 'https://arxiv.org/abs/2611.31790'],
  ['ORCID', 'orcid', 'https://orcid.org/0009-0000-7930-2324'],
  ['LinkedIn', null, 'https://www.linkedin.com/in/ndrj'],
];

export const STACK = [
  ['Models and inference', [['Python', 'python'], ['PyTorch', 'pytorch'], ['ONNX Runtime', 'onnx'], ['Rust', 'rust'], ['CUDA', 'nvidia'], ['Hugging Face', 'huggingface'], ['Ollama', 'ollama'], ['Claude', 'claude']]],
  ['Product and web', [['TypeScript', 'typescript'], ['Next.js', 'nextjs'], ['React', 'react'], ['Node.js', 'nodejs'], ['Supabase', 'supabase'], ['Stripe', 'stripe'], ['WordPress', 'wordpress'], ['Vercel', 'vercel'], ['Swift', 'swift']]],
  ['Design, motion and film', [['Rive', 'rive'], ['three.js', 'threejs'], ['WebGL', 'webgl'], ['GSAP', 'gsap'], ['FFmpeg', 'ffmpeg'], ['ElevenLabs', 'elevenlabs']]],
];

fs.mkdirSync(OUT, { recursive: true });
for (const [label, key] of HERO) fs.writeFileSync(path.join(OUT, `${slug(label)}-hero.svg`), heroBadge(label, key));
for (const [, list] of STACK) for (const [label, key] of list) fs.writeFileSync(path.join(OUT, `${slug(label)}.svg`), flatBadge(label, key));

export const heroRow = () => HERO.map(([l, , u]) => `  <a href="${u}"><img src="assets/badges/${slug(l)}-hero.svg" alt="${l}"></a>`).join('&nbsp;\n');
export const stackBlock = () => STACK.map(([g, list]) => `**${g}**<br>\n<p>\n${list.map(([l]) => `  <img src="assets/badges/${slug(l)}.svg" alt="${l}">`).join('\n')}\n</p>`).join('\n\n');
