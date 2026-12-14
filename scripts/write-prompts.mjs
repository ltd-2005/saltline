// Writes docs/image-prompts.md from site/src/data/photos.js.   npm run prompts
import { writeFileSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { numbered, batchRanges } from '../site/src/data/photos.js';

const photos = numbered();

// Photos shown again with {{reuse:key}} (marquee pills, the Recent work wall, a headline pill)
// get those extra crops added, so every prompt lists every place its picture appears.
const root = new URL('../site/', import.meta.url).pathname;
const reuse = {};
(function walk(d) {
  for (const n of readdirSync(d)) {
    if (n.startsWith('_') || n === 'src') continue;
    const f = join(d, n);
    if (statSync(f).isDirectory()) { walk(f); continue; }
    if (n !== 'index.html') continue;
    const html = readFileSync(f, 'utf8');
    const page = f.replace(root, '').replace(/\/?index\.html$/, '') || 'home';
    for (const m of html.matchAll(/<(?:span|figure) class="(mq__pill|inline-pill|wgal__img|mqx__img)"[^>]*>\s*<img src="\{\{reuse:([\w-]+)\}\}"/g)) {
      const [, kind, key] = m;
      let crop;
      if (kind === 'mq__pill') crop = `marquee photo pill on ${page}, about 2:1, keeps the middle half of the height`;
      else if (kind === 'inline-pill') crop = `headline pill 3:2 centre crop on ${page}`;
      else if (kind === 'mqx__img') crop = `4:5 centre picture under the crossing marquees on ${page}, keeps the middle 64% of the width; bands cross its middle third`;
      else {
        const r = html.slice(m.index - 200, m.index).match(/--r:([\d.]+ \/ [\d.]+)/);
        crop = `Recent work wall tile on ${page}, cropped to ${r ? r[1].replace(' / ', ':') : 'its frame'}`;
      }
      (reuse[key] ||= new Set()).add(crop);
    }
  }
})(root);
for (const p of photos) if (reuse[p.key]) p.crops = [...p.crops, ...reuse[p.key]];
const batches = batchRanges();
const people = photos.filter((p) => p.people);
const pills = photos.filter((p) => p.crops.some((c) => c.includes('pill')));
const hero = photos.find((p) => p.key === 'home-hero');

const STYLE = 'Editorial documentary photograph of a working recording studio in West Oakland, California. Natural, slightly imperfect light, real materials, a little film grain, muted colour with deep blacks. The mood is warm, quiet and a bit foggy. The site around it is black, off-white and one International-orange accent, so keep colours restrained and let any orange in the frame come from real lamps or signage.';
const AVOID = 'Avoid: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect styling, glossy CGI, lens-flare sparkles, readable text or logos, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.';

let md = `# Saltline · image prompts

${photos.length} photos, one per image slot on the site. Each prompt below makes one file. Save it under the exact file name given (or drop all of them in one folder and run \`python3 scripts/import-photos.py <folder>\`), which puts it in \`photos/\` and builds the web copies.

## File names

Every file name starts with its number, then a slug of its caption, for example \`${hero.file}\`. Numbers run 1 to ${photos.length} with no gaps and follow the batches below, so photos that belong together have neighbouring numbers. The import script (\`scripts/import-photos.py\`) ignores the leading number when it matches files, so a file named either \`${hero.file}\` or \`${hero.file.replace(/^\d+-/, '')}\` lands in the right slot.

## Batches

Generate each batch in one sitting, with the same tool, model and settings, so light and colour match across it.

${batches.map((b) => `- **Batch ${batches.indexOf(b) + 1}: ${b.name}** (photos ${b.from} to ${b.to}). ${b.note}`).join('\n')}

## How the pictures are cropped

The site crops most photos more than once, so keep the subject inside the middle half of the frame, slightly off centre. Each prompt lists its slot shape and every crop it gets. Common crops:

- Full-screen headers are cropped to a tall phone shape on mobile, keeping about the middle 30% of the width.
- 3:2 images become 4:5 on phones, keeping the middle 53% of the width.
- The four room panels on the home page collapse to thin 1:4 slivers, keeping about the middle 30%.
- Photos ${pills.map((p) => p.n).join(', ')} also appear as small rounded pills, inside the home headline or in the moving marquee bands, cropped to a short wide strip from the middle of the frame. These need one bold, simple subject in the middle band, and no people.\n- The album covers also float on the Recent work wall, each cropped to a different shape (tall, wide or square), so keep the subject well inside the centre.\n- Photo ${photos.find((p) => p.key === 'home-works-bg').n} is the tall background of that wall. It is shown as a coarse two-tone dither, so strong light and dark shapes matter more than fine detail.

## People

About 15% of the photos include people (${people.length} of ${photos.length}: photos ${people.map((p) => p.n).join(', ')}). Nobody faces the camera and no faces are visible: people are seen from behind, from the side at a distance, or cropped at the shoulders. There are no portraits anywhere on the site, including the Team page.

## Rules for the edges

Every image must fill the canvas to all four edges. No border, frame, mat, rounded corners, shadow, letterbox bars, watermark or corner logo. A generator's own corner watermark can't be removed with a prompt: regenerate it or switch tools, and don't save that file. \`scripts/import-photos.py --trim\` can trim a plain border as a safety net.

## Shared style (add to every prompt)

${STYLE}

${AVOID}
`;

for (const b of batches) {
  md += `\n# Batch ${batches.indexOf(b) + 1}: ${b.name} (photos ${b.from} to ${b.to})\n\n${b.note}\n`;
  for (const p of photos.filter((x) => x.batch === b.id)) {
    const pill = p.crops.some((c) => c.includes('pill'));
    md += `
## ${p.n}. ${p.caption}

- **File:** \`${p.file}\`
- **Where:** ${p.page}
- **Shape:** ${p.ratio}. Crops: ${p.crops.join('; ')}.
- **People:** ${p.people ? 'yes, seen from behind or the side, no faces' : 'none'}

> ${p.subject} COMPOSITION: ${p.composition} Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light.${pill ? ' This photo also appears as a small pill inside a headline, so the subject must read clearly at a tiny size in the middle band.' : ''} EDGE TO EDGE: the photograph fills the whole ${p.ratio} canvas to every edge, with no border, frame, watermark or text. ${p.ratio} aspect ratio.
`;
  }
}
writeFileSync(new URL('../docs/image-prompts.md', import.meta.url), md);
console.log(`Wrote docs/image-prompts.md (${photos.length} prompts, ${batches.length} batches)`);
