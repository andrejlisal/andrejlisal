// Writes the profile README's link buttons and stack badges, between the LINKS and STACK
// markers. Run after changing tools/badges.mjs: `npm run build` (needs `npm install` once).
// The cover, product cards and company logos come from tools/render-images.mjs.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { heroRow, stackBlock } from './badges.mjs';

const README = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'README.md');

function replaceBlock(md, name, block) {
  const start = `<!-- ${name}:START -->`;
  const end = `<!-- ${name}:END -->`;
  const a = md.indexOf(start);
  const b = md.indexOf(end);
  if (a < 0 || b < a) throw new Error(`README has no ${name} block`);
  return `${md.slice(0, a)}${start}\n${block}\n${md.slice(b)}`;
}

let md = fs.readFileSync(README, 'utf8');
md = replaceBlock(md, 'LINKS', `<p align="center">\n${heroRow()}\n</p>`);
md = replaceBlock(md, 'STACK', stackBlock());
fs.writeFileSync(README, md);
