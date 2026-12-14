import { defineConfig } from 'vite';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { resolve, join, relative } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, 'site');

// Every index.html under /site (except partials) is a page.
function findPages(dir, out = {}) {
  for (const name of readdirSync(dir)) {
    if (name.startsWith('_') || name === 'src') continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) findPages(p, out);
    else if (name === 'index.html') {
      const rel = relative(root, dir) || 'home';
      out[rel.replace(/[\\/]/g, '-')] = p;
    }
  }
  return out;
}

async function loadPhotos() {
  const url = pathToFileURL(resolve(root, 'src/data/photos.js')).href + '?t=' + Date.now();
  const m = await import(url);
  const map = {};
  for (const p of m.numbered()) map[p.key] = p;
  return map;
}

// {{photo:key}} → /images/N-slug.jpg (the photo's one slot) · {{reuse:key}} → same file shown again (marquee pills, gallery repeats)
// · {{alt:key}} → caption · {{num:key}} → N (zero padded)
// <!--@include name--> → site/_partials/name.html
function saltlineHtml() {
  return {
    name: 'saltline-html',
    transformIndexHtml: { order: 'pre', async handler(html, ctx) {
      const include = (src, depth = 0) =>
        src.replace(/<!--\s*@include\s+([\w-]+)\s*-->/g, (_, name) => {
          const f = resolve(root, '_partials', name + '.html');
          if (!existsSync(f)) throw new Error(`Missing partial ${name} in ${ctx.path}`);
          return depth > 5 ? '' : include(readFileSync(f, 'utf8'), depth + 1);
        });
      let out = include(html);
      const photos = await loadPhotos();
      const get = (key) => {
        const p = photos[key];
        if (!p) throw new Error(`Unknown photo key "${key}" in ${ctx.path}`);
        return p;
      };
      const files = JSON.parse(readFileSync(resolve(root, 'src/data/photo-files.json'), 'utf8'));
      // every <img src="{{photo:key}}"> becomes a <picture>: AVIF first, WebP fallback, several widths.
      // Lazy photos are written "held" (data-hold-srcset, no src) so the browser can't start them on
      // its own; src/js/warm.js measures each frame, sets sizes and releases them, first screen first.
      out = out.replace(/<img\b([^>]*?)\ssrc="\{\{(?:photo|reuse):([\w-]+)\}\}"([^>]*?)\s*\/?>/g, (_, a, key, b) => {
        const base = get(key).file.replace(/\.\w+$/, '');
        const f = files[base];
        if (!f) throw new Error(`No web copies for ${base}: run npm run photos`);
        let attrs = (a + b).trim();
        const lazy = /loading="lazy"/.test(attrs);
        const set = (ext) => f.widths.map((w) => `/images/${base}-${w}.${ext} ${w}w`).join(', ');
        const fallback = `/images/${base}-${f.widths.find((w) => w >= 800) || f.widths.at(-1)}.webp`;
        const box = `width="${f.w}" height="${f.h}" decoding="async" style="background-color:${f.tint}"${f.lqip ? ` data-lqip="${f.lqip}"` : ''}`;
        if (lazy) {
          return `<picture><source type="image/avif" data-hold-srcset="${set('avif')}" /><img ${attrs} data-hold-srcset="${set('webp')}" data-src="${fallback}" ${box} /></picture>`;
        }
        // eager photos here are full-screen heroes (object-fit: cover), so on a tall screen they are
        // shown wider than the window: width = height × ratio. Phones get at most the 1600 file.
        const r = f.w / f.h;
        const sizes = `(min-aspect-ratio: ${f.w}/${f.h}) 100vw, ${Math.round(r * 100)}vh`;
        const phone = (ext) => f.widths.filter((w) => w <= 1600).slice(-2).map((w, i, l) => `/images/${base}-${w}.${ext} ${l.length > 1 ? i + 1 : 1}x`).join(', ');
        return `<picture><source type="image/avif" media="(max-width: 600px)" srcset="${phone('avif')}" /><source type="image/webp" media="(max-width: 600px)" srcset="${phone('webp')}" /><source type="image/avif" srcset="${set('avif')}" sizes="${sizes}" /><img ${attrs} src="${fallback}" srcset="${set('webp')}" sizes="${sizes}" ${box} /></picture>`;
      });
      out = out
        .replace(/\{\{(?:photo|reuse):([\w-]+)\}\}/g, (_, k) => `/images/${get(k).file}`)
        .replace(/\{\{alt:([\w-]+)\}\}/g, (_, k) => get(k).caption.replace(/"/g, '&quot;'))
        .replace(/\{\{ratio:([\w-]+)\}\}/g, (_, k) => get(k).ratio.replace(':', ' / '))
        .replace(/\{\{num:([\w-]+)\}\}/g, (_, k) => String(get(k).n).padStart(2, '0'));
      return out;
    } },
    handleHotUpdate({ file, server }) {
      if (file.includes('_partials') || file.endsWith('photos.js') || file.endsWith('photo-files.json')) server.ws.send({ type: 'full-reload' });
    },
  };
}

// GitHub Pages serves the site from /saltline/. Override with BASE=/ for a root domain.
const SITE_URL = 'https://ltd-2005.github.io/saltline/';

export default defineConfig(({ command }) => {
  const base = process.env.BASE ?? (command === 'build' ? '/saltline/' : '/');
  return {
  base,
  root,
  publicDir: resolve(import.meta.dirname, 'public'),
  appType: 'mpa',
  plugins: [saltlineHtml(), preloadAscii(base), basePaths(base)],
  build: {
    outDir: resolve(import.meta.dirname, 'dist'),
    emptyOutDir: true,
    chunkSizeWarningLimit: 1200,
    rollupOptions: { input: findPages(root) },
  },
  server: { host: true },
  };
});

// Prefix root-relative links, images and preloads with the base path after Vite has
// processed the page (Vite already rewrites its own script and CSS tags).
function basePaths(base) {
  return {
    name: 'saltline-base',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        let out = html.replace(/content="[^"]*\/og\.jpg"/, `content="${SITE_URL}og.jpg"`);
        if (base === '/') return out;
        const b = base.replace(/\/$/, '');
        out = out.replace(/(\s(?:srcset|data-hold-srcset))="([^"]*)"/g, (m, attr, list) =>
          `${attr}="${list.replace(/(^|,\s*)\/(?!\/)/g, `$1${b}/`)}"`);
        return out.replace(/(\s(?:href|src|data-src))="\/(?!\/)/g, (m, attr, i) => {
          return `${attr}="${b}/`;
        }).replace(new RegExp(`(href|src|data-src)="${b}${b}/`, 'g'), `$1="${b}/`);
      },
    },
  };
}

// Pages with ASCII objects start fetching the three.js chunk at low priority straight away,
// so it arrives alongside the main script instead of after it.
function preloadAscii(base) {
  return {
    name: 'saltline-preload-ascii',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (!ctx.bundle || !/data-ascii=/.test(html)) return html;
        const chunk = Object.values(ctx.bundle).find((c) => c.type === 'chunk' && c.name === 'ascii');
        if (!chunk) return html;
        return html.replace('</head>', `  <link rel="modulepreload" fetchpriority="low" crossorigin href="${base}${chunk.fileName}">\n</head>`);
      },
    },
  };
}
