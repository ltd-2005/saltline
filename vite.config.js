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

// {{photo:key}} → /images/N-slug.jpg · {{alt:key}} → caption · {{num:key}} → N (zero padded)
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
        .replace(/\{\{photo:([\w-]+)\}\}/g, (_, k) => `/images/${get(k).file}`)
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

export default defineConfig({
  root,
  publicDir: resolve(import.meta.dirname, 'public'),
  appType: 'mpa',
  plugins: [saltlineHtml()],
  build: {
    outDir: resolve(import.meta.dirname, 'dist'),
    emptyOutDir: true,
    chunkSizeWarningLimit: 1200,
    rollupOptions: { input: findPages(root) },
  },
  server: { host: true },
});
