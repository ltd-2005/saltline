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
      out = out
        .replace(/\{\{(?:photo|reuse):([\w-]+)\}\}/g, (_, k) => `/images/${get(k).file}`)
        .replace(/\{\{alt:([\w-]+)\}\}/g, (_, k) => get(k).caption.replace(/"/g, '&quot;'))
        .replace(/\{\{ratio:([\w-]+)\}\}/g, (_, k) => get(k).ratio.replace(':', ' / '))
        .replace(/\{\{num:([\w-]+)\}\}/g, (_, k) => String(get(k).n).padStart(2, '0'));
      return out;
    } },
    handleHotUpdate({ file, server }) {
      if (file.includes('_partials') || file.endsWith('photos.js')) server.ws.send({ type: 'full-reload' });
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
  plugins: [saltlineHtml(), basePaths(base)],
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
        return out.replace(/(\s(?:href|src))="\/(?!\/)/g, (m, attr, i) => {
          return `${attr}="${b}/`;
        }).replace(new RegExp(`(href|src)="${b}${b}/`, 'g'), `$1="${b}/`);
      },
    },
  };
}
