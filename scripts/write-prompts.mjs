// Writes docs/image-prompts.md from site/src/data/photos.js.   npm run prompts
import { writeFileSync } from 'node:fs';
import { numbered, batchRanges } from '../site/src/data/photos.js';

const photos = numbered();
const batches = batchRanges();
const people = photos.filter((p) => p.people);
const pills = photos.filter((p) => p.crops.some((c) => c.includes('pill')));
const hero = photos.find((p) => p.key === 'home-hero');

const STYLE = 'Editorial documentary photograph of a working recording studio in West Oakland, California. Natural, slightly imperfect light, real materials, a little film grain, muted colour with deep blacks. The mood is warm, quiet and a bit foggy. The site around it is black, off-white and one International-orange accent, so keep colours restrained and let any orange in the frame come from real lamps or signage.';
const AVOID = 'Avoid: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect styling, glossy CGI, lens-flare sparkles, readable text or logos, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.';

let md = `# Fogline Sound · image prompts

${photos.length} photos, one per image slot on the site. Each prompt below makes one file. Save it under the exact file name given, in \`public/images/\`, replacing the placeholder of the same name.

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
- Two photos (${pills.map((p) => p.n).join(' and ')}) also sit inside the home page headline as small rounded pills, a 3:2 centre crop about one line of text high. These need one bold, simple subject in the middle band, and no people.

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
