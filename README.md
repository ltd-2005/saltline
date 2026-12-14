# Saltline

**Live site: https://ltd-2005.github.io/saltline/**

Website for Saltline, a fictional recording, mixing and mastering studio in a 1924 spice mill in West Oakland, California. One home page with eleven sections and fifteen inner pages, built with Vite, three.js, GSAP and Lenis. All sound is synthesised in the browser with the Web Audio API, so the site ships with no audio files.

Everything about the studio (people, history, credits, prices, addresses, phone number and email) is invented.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # static site in dist/
npm run preview    # serve dist/ locally
```

`dist/` is a plain static site with clean URLs (`/about/`, `/works/saltwater-hymns/` and so on).

## Hosting

Every push to `main` builds the site and publishes `dist/` to the `gh-pages` branch through `.github/workflows/deploy.yml`, and GitHub Pages serves that branch. The build uses the base path `/saltline/` to match `https://ltd-2005.github.io/saltline/`. To host at the root of a domain instead (Netlify, Vercel, Cloudflare Pages or a custom domain), build with `BASE=/ npm run build`.

## Pages

| Path | Page |
| --- | --- |
| `/` | Home: hero, intro, services, showcase, before/after player, rooms, recent work, process, quotes, credits, booking call to action |
| `/about/` | About |
| `/story/` | Story (timeline) |
| `/team/` | Team |
| `/rooms/` | The Rooms |
| `/gear/` | Gear (filterable list) |
| `/mixing/` | Mixing (stem mixer demo, immersive) |
| `/mastering/` | Mastering (before/after demo) |
| `/vocal-tuning/` | Vocal Tuning (pitch demo) |
| `/editing/` | Editing and Restoration (spectrogram demo) |
| `/production/` | Production |
| `/pricing/` | Pricing (packages and an estimate calculator) |
| `/works/` | Works gallery (filterable) |
| `/works/saltwater-hymns/` | Case study |
| `/booking/` | Booking form and calendar |
| `/faq/` | FAQ (searchable) |

`/_lab/` is a dev-only page that shows every 3D object in both glyph styles. It is not included in the build.

## Photos: 50 slots, 50 files

Every photo is defined once in `site/src/data/photos.js`, grouped into generation batches. Numbers are never typed by hand: they come from batch order, so renumbering is one change in that file. Pages refer to a photo by key, `{{photo:home-hero}}` for its path and `{{alt:home-hero}}` for its caption, and Vite fills them in at build time.

- `npm run check` confirms each of the 50 photos is used in exactly one slot and has exactly one original in `photos/` (web copies in `public/images/` are built from those by `npm run photos`).
- `npm run placeholders` redraws the 50 placeholder JPGs (each shows its number, caption and shape).
- `npm run photos` builds the web copies: AVIF and WebP at several widths into `public/images/`, each encoded at the lowest quality that still scores SSIM 0.96 against the original, plus `site/src/data/photo-files.json` (sizes and a tint colour). Pages get `<picture>` tags from it at build time.
- `npm run prompts` rewrites `docs/image-prompts.md`, one prompt per photo, grouped by batch.

File names start with the photo's number, then a slug of its caption, for example `1-fog-rolling-past-the-old-brick-mill-at-blue-hour.jpg`. To bring in finished photos:

```bash
python3 scripts/import-photos.py ~/path/to/your/photos          # add --trim to strip a plain border
```

The import script matches each file by its leading number, or by its slug if it has no number (the leading number is ignored when matching slugs). It centre-crops each photo to its slot's shape and resizes it to at most 2400 px on the long side.

## 3D objects

The studio objects (microphone, speaker, fader, vinyl, waveform, knob, headphones, tape reel) are simple three.js placeholders built in `site/src/js/three/models.js`. Each one is drawn as text: the scene is rendered at very low resolution and every cell becomes either a small EQ bar or a character, lit by the pointer.

To swap in a real model, put the `.glb` in `public/models/` and set its path in `MODEL_FILES`:

```js
export const MODEL_FILES = { mic: '/models/mic.glb', /* … */ };
```

It is centred and scaled automatically and given the plain material the glyph shader expects (set `KEEP_MATERIALS = true` to keep its own). Check it on `/_lab/` first.

Markup: `<div class="ascii" data-ascii="mic" data-glyphs="bars|ascii" data-tone="ink|paper" data-cell="10" data-interactive></div>`.

## Sound

Sound is off until the visitor chooses "Enter with sound" or presses the ♪ button in the menu pill. Then:

- Hover sounds on list rows, buttons and cards (each list row plays its own note), and open, close and transition sounds.
- **Type to play:** letter keys play notes, 1–0 switch between ten instruments, ↑↓ shift the octave and ←→ change the echo.
- **Demo players** run a small generative band (drums, bass, Rhodes, a synthesised voice) through four different chains: mastering before/after, vocal tuning with a retune-speed control, cassette restoration with a live spectrogram, and a five-stem mixer.
- The 3D objects, the pill meter and the footer field react to the audio level.

To use real recordings in the mastering or restoration demo later, the player code in `site/src/js/sound/players.js` is the place to add a media-element source.

## Fonts and colour

Two fonts only, both self-hosted under the SIL Open Font License: Hanken Grotesk (body text) and Martian Mono (titles, labels, glyph effects). Colours are ink `#0c0c0b`, paper `#f3f2ee` and one accent, International orange `#ff4a14`.

## Before going live

- The booking form has no backend. Connect it in `site/src/js/pages.js` (`booking()`) to Formspree, Netlify Forms or your own endpoint.
- Replace the invented email, phone number and social links in `site/_partials/footer.html` and the booking page.
- Add the real photos and, if you like, real 3D models.

## Project layout

```
site/                 pages (index.html per folder), partials and source
  _partials/          head, chrome (loader, menu, cursor), footer
  src/css/            fonts, base, components, pages
  src/js/             scroll, effects, chrome, intro, pages, footer
  src/js/three/       glyph renderer and models
  src/js/sound/       engine, instrument, band, players
  src/data/photos.js  the 50 photos and their batches
public/               images, fonts, favicon
scripts/              photo check, placeholders, prompts, import
docs/image-prompts.md generated prompts for the 50 photos
```

## Speed

- Photos load first-screen-first (`site/src/js/warm.js`): every lazy photo is written "held" (no `src`), the ones on screen start at high priority, the rest follow within two screens and then nearest-first. Slow links load 1x first and sharpen to 2x afterwards.
- `public/sw.js` keeps photos and models in a cache between visits (GitHub Pages only caches for ten minutes). It never touches HTML, CSS or JS. Bump `CACHE` in it if you replace a photo under the same name.
- three.js ships as its own file and starts loading at low priority on pages with ASCII objects, so the loader and scroll start sooner.
- Measuring (needs Playwright): `node scripts/perf/serve.mjs dist 8081`, then `node scripts/perf/slow.mjs 8081` (2 Mbps, 150 ms), `node scripts/perf/blank.mjs 8081 5` (photos still blank during a fast scroll) and `node scripts/perf/frames.mjs 8081` (slow frames at 4x CPU). `?skip=initAscii,sw` turns parts off; `?slow` forces the slow-link path.
