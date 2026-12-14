/*
 * Photo and model cache. GitHub Pages sends max-age=600 for everything, so after ten minutes
 * every photo costs a round trip again. This worker answers photos and 3D models from its own
 * cache at once and refreshes a copy in the background only when it is older than a day.
 * It never touches HTML, CSS or JS, so a deploy still shows straight away.
 * Replacing a photo under the same name can show the old one for up to a day: bump CACHE.
 */
const CACHE = 'saltline-media-v2'; // v2: real photos replaced the placeholders
const DAY = 864e5;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(
  caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('saltline-media-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()),
));
self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || !/\/(images|models)\/[^/]+$/.test(url.pathname) || req.headers.has('range')) return;
  e.respondWith(caches.open(CACHE).then(async (cache) => {
    const hit = await cache.match(req, { ignoreVary: true, ignoreSearch: true });
    const refresh = () => fetch(req).then((res) => { if (res.ok && res.status === 200) cache.put(req, res.clone()); return res; });
    if (!hit) return refresh();
    if (!(Date.now() - Date.parse(hit.headers.get('date') || '') < DAY)) e.waitUntil(refresh().catch(() => {}));
    return hit;
  }));
});
