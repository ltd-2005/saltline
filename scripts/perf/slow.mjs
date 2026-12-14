// node slow.mjs <port> [fast] — first screen on 2 Mbps / 150 ms, cache off, first visit (loader shown)
import { chromium } from 'playwright';
const port = process.argv[2]; const fakeFast = process.argv[3] === 'fast';
const pages = ['', 'rooms/', 'works/', 'story/', 'mixing/'];
const VP = { desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 }, phone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true } };
const b = await chromium.launch(); const out = [];
for (const pg of pages) for (const [dev, o] of Object.entries(VP)) {
  const ctx = await b.newContext({ ...o, serviceWorkers: 'block' });
  if (fakeFast) await ctx.addInitScript(() => Object.defineProperty(navigator, 'connection', { get: () => ({ downlink: 10, effectiveType: '4g', saveData: false }) }));
  await ctx.addInitScript(() => { window.__t0 = performance.now(); document.addEventListener('load', (e) => { if (e.target.tagName === 'IMG') e.target.__ld = performance.now(); }, true); });
  const p = await ctx.newPage(); const cdp = await ctx.newCDPSession(p);
  await cdp.send('Network.enable'); await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 2e6 / 8, uploadThroughput: 1e6 / 8 });
  const types = {}; const bytes = { img: 0, js: 0, font: 0, other: 0 }; let snap = null;
  cdp.on('Network.responseReceived', (e) => (types[e.requestId] = e.type));
  cdp.on('Network.loadingFinished', (e) => { const t = types[e.requestId]; const k = t === 'Image' ? 'img' : t === 'Script' ? 'js' : t === 'Font' ? 'font' : 'other'; bytes[k] += e.encodedDataLength; });
  const t0 = Date.now();
  await p.goto(`http://localhost:${port}/saltline/${pg}`, { waitUntil: 'commit' });
  let first = null, all = null, ready = null;
  while (Date.now() - t0 < 40000) {
    await p.waitForTimeout(250);
    const s = await p.evaluate(() => { const on = [...document.images].filter((i) => { const r = (i.closest('.ratio,.media,.ph') || i).getBoundingClientRect(); return r.width > 4 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; });
      return { rd: !!document.querySelector('.loader.is-ready') || document.documentElement.classList.contains('lenis') && !document.querySelector('.loader'), n: on.length, done: on.filter((i) => i.__ld || (i.complete && i.naturalWidth)).length }; }).catch(() => null);
    if (!s) continue;
    const el = (Date.now() - t0) / 1000;
    if (s.done > 0 && first == null) first = el;
    if (s.rd && ready == null) ready = el;
    if (s.n > 0 && s.done === s.n && all == null) all = el;
    if (ready != null && (all != null || s.n === 0)) { snap = { ...bytes }; break; }
  }
  out.push({ page: pg || 'home', dev, first, all, ready, imgKB: snap && Math.round(snap.img / 1024), jsKB: snap && Math.round(snap.js / 1024), fontKB: snap && Math.round(snap.font / 1024) });
  await ctx.close();
}
console.table(out); await b.close();
