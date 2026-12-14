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

// Target pixel size per slot shape: at least 2x the largest size the site shows it at.
const RES = { '16:9': '3840 x 2160', '21:9': '5040 x 2160', '3:2': '3600 x 2400', '4:5': '2400 x 3000', '3:4': '2400 x 3200', '1:1': '3000 x 3000', '9:16': '2160 x 3840' };

// Camera, light and grade for each batch, written into every prompt of that batch.
const LOOK = {
  outside: {
    camera: 'Full-frame camera, 35mm lens at f/2 for views across the street or an 85mm lens at f/2 for long views down it, handheld at ISO 1600, 1/60 s, eye level or slightly low.',
    light: 'Cold blue hour about 20 minutes after sunset, fog sitting in the street, sodium and tungsten street lamps glowing warm with soft halos, wet asphalt picking up reflections.',
    grade: 'Colour negative film look like Kodak Portra 800 pushed one stop: cool blue-grey shadows, warm lamp highlights, fine visible grain, gentle highlight roll-off.',
  },
  'room-a': {
    camera: 'Full-frame camera, 35mm or 50mm lens at f/1.8 to f/2.8, ISO 1250, handheld, natural perspective with no wide-angle stretching.',
    light: 'Tungsten practical lamps at about 3000K, a thin haze in the air catching shafts of light, deep falloff into shadow, light coming from one side.',
    grade: 'Motion-picture film look like Kodak Vision3 500T: amber midtones, deep but not crushed blacks, soft halation around bulbs, fine organic grain.',
  },
  'room-b': {
    camera: 'Full-frame camera, 40mm lens at f/2.8, ISO 800, handheld at seated eye height.',
    light: 'Mixed light: cool daylight from a high clerestory window around 5600K across the room, small amber desk lamps around 2700K near the console, meter LEDs as tiny points.',
    grade: 'Muted film look like Fuji Pro 400H: soft greens and greys, low saturation, gentle contrast, fine grain.',
  },
  'room-c': {
    camera: 'Full-frame camera, 50mm lens at f/2.8, ISO 400, on a tripod, level horizon, slightly off-axis viewpoint.',
    light: 'Soft north window light, bright and even (dimmer and bluer in a dusk frame), with one deep shadow somewhere in the frame for depth.',
    grade: 'Kodak Portra 160 look: clean whites with a hint of warmth, pale oak tones, low contrast, very fine grain.',
  },
  booth: {
    camera: 'Full-frame camera, 35mm lens at f/1.4, ISO 3200, handheld, close and quiet.',
    light: 'After dark, lit only by desk lamps, a single bare orange bulb and screen glow, everything else falling into near black.',
    grade: 'Tungsten film look like Cinestill 800T, used with restraint: teal-grey shadows, warm practicals, small natural halation, visible grain.',
  },
  bench: {
    camera: '100mm macro lens at f/5.6 for close details, or a 50mm lens at f/4 for wider views of the bench and cabinets, ISO 200, on a tripod, shallow but believable depth of field.',
    light: 'One hard bench lamp raking across from the left at a low angle, showing every scratch, screw head and fingerprint, dark falloff on the right.',
    grade: 'Kodak Portra 400 look: true metal colours, warm lamp, rich blacks, fine grain.',
  },
  life: {
    camera: 'Full-frame camera, 35mm lens at f/2.8, ISO 640, handheld, unposed documentary framing.',
    light: 'Low gold late-afternoon sun through tall multi-pane factory windows, long shadows, dust drifting in the light beams.',
    grade: 'Kodak Portra 400 look: warm golden highlights, soft shadows, natural skin and wood tones, fine grain.',
  },
  past: {
    camera: 'A 2010-era compact camera or 35mm point-and-shoot, slightly soft lens, on-camera framing.',
    light: 'Plain daylight or a weak on-camera flash, nothing styled.',
    grade: 'A scanned colour print from around 2010: faded, slightly warm colour, lifted blacks, soft contrast, faint print texture and dust specks.',
  },
  'covers-night': {
    camera: 'Medium format camera, 80mm lens at f/8, ISO 100, long exposure on a tripod.',
    light: 'Night, one strong light source per frame (a sodium lamp, a window, a sign glow off frame), deep true blacks around it.',
    grade: 'Kodak Portra 800 look printed dark: deep blacks, rich but limited colour, fine grain.',
  },
  'covers-day': {
    camera: 'Medium format camera, 80mm lens at f/8, ISO 160, on a tripod, or handheld from a small plane window for an aerial frame.',
    light: 'Flat overcast or bright marine haze, almost no shadows.',
    grade: 'Kodak Portra 160 overexposed by one stop: airy, a little washed out, pale pastel colour, very fine grain.',
  },
};

const PLACE = 'Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. Keep colours restrained so the photo sits well next to black, off-white and one orange accent; any orange in the frame comes only from real lamps, tape or signage.';
const PLACE_COVER = 'This is a square record-cover photograph for an album made at Saltline, a recording studio in West Oakland, California. It shows a Bay Area place or texture, not a studio interior, as a quiet abstract image with one clear idea. It sits in a set with the other covers of its series, so keep the same light, grade and restraint. Colours stay restrained; any orange comes only from real lamps, rust or signage.';
const REAL = 'Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.';
const AVOID = 'Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.';

let md = `# Saltline image prompts

${photos.length} photos, one per image slot on the site. Each prompt below is complete on its own: copy the whole block for a photo into your image generator and it carries the aspect ratio, the target size, the camera and light, the colour grade, the realism notes and what to avoid. Nothing needs to be added from elsewhere.

Save each result under the exact file name given (or drop them all in one folder and run \`python3 scripts/import-photos.py <folder>\`), which puts it in \`photos/\` and builds the web copies.

## File names

Every file name starts with its number, then a slug of its caption, for example \`${hero.file}\`. Numbers run 1 to ${photos.length} with no gaps and follow the batches below, so photos that belong together have neighbouring numbers. The import script ignores the leading number when it matches files, so \`${hero.file}\` and \`${hero.file.replace(/^\d+-/, '')}\` both land in the right slot.

## Batches

Generate each batch in one sitting, with the same tool, model and settings, so light and colour match across it. Every prompt in a batch repeats the same camera, light and grade lines on purpose.

${batches.map((b) => `- **Batch ${batches.indexOf(b) + 1}: ${b.name}** (photos ${b.from} to ${b.to}). ${b.note}`).join('\n')}

## How the pictures are cropped

The site crops most photos more than once, so each prompt keeps the subject inside the middle half of the frame, a little off centre, and lists every crop it gets. Common crops:

- Full-screen headers are cropped to a tall phone shape on mobile, keeping about the middle 30% of the width.
- 3:2 images become 4:5 on phones, keeping the middle 53% of the width.
- The four room panels on the home page collapse to thin 1:4 slivers, keeping about the middle 30%.
- Photos ${pills.map((p) => p.n).join(', ')} also appear as small rounded pills, inside the home headline or in the moving marquee bands, cropped to a short wide strip from the middle of the frame. These need one bold, simple subject in the middle band, and no people.
- The album covers also float on the Recent work wall, each cropped to a different shape (tall, wide or square), so the subject sits well inside the centre.
- Photo ${photos.find((p) => p.key === 'home-works-bg').n} is the tall background of that wall. It is shown as a coarse two-tone dither, so strong light and dark shapes matter more than fine detail.

## People

${people.length} of ${photos.length} photos (about ${Math.round(people.length / photos.length * 100)}%) include people: photos ${people.map((p) => p.n).join(', ')}. Nobody faces the camera and no faces are visible: people are seen from behind, from the side at a distance, or cropped at the shoulders. There are no portraits anywhere on the site, including the Team page.

## Rules for the edges

Every image must fill the canvas to all four edges. No border, frame, mat, rounded corners, shadow, letterbox bars, watermark or corner logo. A generator's own corner watermark can't be removed with a prompt: regenerate it or switch tools, and don't save that file. \`scripts/import-photos.py --trim\` can trim a plain border as a safety net.

## Settings tips

- Set the aspect ratio in the tool as well as in the prompt, and generate at the largest size it offers. If it tops out lower than the target size, upscale with a photo-trained upscaler, not a "detail enhancer".
- Turn off any "vivid", "beautify" or "stylize" options, and keep the same seed or style reference across a batch where the tool allows it.
- Reject any result with warped gear, garbled text, mirrored halves or a corner watermark, and regenerate rather than fixing it by hand.
`;

for (const b of batches) {
  const L = LOOK[b.id];
  md += `\n# Batch ${batches.indexOf(b) + 1}: ${b.name} (photos ${b.from} to ${b.to})\n\n${b.note}\n`;
  for (const p of photos.filter((x) => x.batch === b.id)) {
    const pill = p.crops.some((c) => c.includes('pill'));
    const prompt = [
      `Photorealistic editorial documentary photograph, ${p.ratio} aspect ratio, ${RES[p.ratio]} pixels or larger, high resolution, sharp, high quality.`,
      `SCENE: ${p.subject}`,
      `COMPOSITION: ${p.composition} Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: ${p.crops.join('; ')}, so nothing important sits near the edges.${pill ? ' It also appears as a tiny pill cut from the middle band, so the subject must read clearly at a small size there.' : ''}`,
      `PEOPLE: ${p.people ? 'one or more people doing something natural, seen from behind, from the side at a distance or cropped at the shoulders, never facing the camera, no visible faces, relaxed real posture, real clothes with creases.' : 'none, no people or body parts in the frame.'}`,
      `CAMERA: ${L.camera}`,
      `LIGHT: ${L.light} ${b.note}`,
      `COLOUR AND GRADE: ${L.grade}`,
      `PLACE AND MOOD: ${b.id.startsWith('covers') ? PLACE_COVER : PLACE}`,
      `REALISM: ${REAL}`,
      `EDGE TO EDGE: the photograph fills the whole ${p.ratio} canvas to every edge, with no border, frame, watermark or text.`,
      AVOID,
    ].join('\n\n');
    md += `
## ${p.n}. ${p.caption}

- **File:** \`${p.file}\`
- **Where:** ${p.page}
- **Shape and size:** ${p.ratio}, ${RES[p.ratio]} px or larger. Crops: ${p.crops.join('; ')}.
- **People:** ${p.people ? 'yes, seen from behind or the side, no faces' : 'none'}

\`\`\`text
${prompt}
\`\`\`
`;
  }
}
writeFileSync(new URL('../docs/image-prompts.md', import.meta.url), md);
console.log(`Wrote docs/image-prompts.md (${photos.length} prompts, ${batches.length} batches)`);
