// Verifies the photo contract: exactly one slot per photo, and exactly one file per photo.
//   npm run check
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { numbered } from '../site/src/data/photos.js';

const root = new URL('../site/', import.meta.url).pathname;
const pages = [];
(function walk(d) {
  for (const n of readdirSync(d)) {
    if (n.startsWith('_') || n === 'src') continue;
    const p = join(d, n);
    if (statSync(p).isDirectory()) walk(p); else if (n === 'index.html') pages.push(p);
  }
})(root);

const photos = numbered();
const uses = Object.fromEntries(photos.map((p) => [p.key, []]));
let problems = 0;
for (const f of pages) {
  for (const m of readFileSync(f, 'utf8').matchAll(/\{\{photo:([\w-]+)\}\}/g)) {
    if (!uses[m[1]]) { console.log(`✗ unknown key ${m[1]} in ${f}`); problems++; continue; }
    uses[m[1]].push(f.replace(root, ''));
  }
}
for (const [k, u] of Object.entries(uses)) {
  if (u.length !== 1) { console.log(`✗ ${k} is used ${u.length} times ${u.join(', ')}`); problems++; }
}
const files = readdirSync(new URL('../public/images/', import.meta.url)).filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f));
const expected = new Set(photos.map((p) => p.file));
for (const f of files) if (!expected.has(f)) { console.log(`✗ extra file public/images/${f}`); problems++; }
for (const p of photos) if (!files.includes(p.file)) { console.log(`✗ missing file public/images/${p.file}`); problems++; }
const slots = Object.values(uses).reduce((a, u) => a + u.length, 0);
console.log(`${photos.length} photos · ${slots} slots on ${pages.length} pages · ${files.length} files in public/images`);
if (problems) { console.log(`${problems} problem(s)`); process.exit(1); } else console.log('✓ every photo has exactly one slot and one file');
