// node frames.mjs <port> [pages...] — stutter frames during a full scroll, CPU 4x
import { chromium } from 'playwright';
const port = process.argv[2]; const pages = process.argv.slice(3).length ? process.argv.slice(3) : ['', 'rooms/', 'works/', 'story/'];
const VP = { desktop: { width: 1440, height: 900 }, phone: { width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 3 } };
const b = await chromium.launch({ args: ['--enable-gpu-rasterization'] });
const out = [];
for (const pg of pages) for (const [dev, vp] of Object.entries(VP)) {
  const { width, height, ...rest } = vp;
  const ctx = await b.newContext({ viewport: { width, height }, ...rest, serviceWorkers: 'block' });
  await ctx.addInitScript(() => { try { sessionStorage.setItem('fl-entered', '1'); } catch {} });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(`http://localhost:${port}/saltline/${pg}`, { waitUntil: 'load' });
  await p.waitForTimeout(2500);
  const cdp = await ctx.newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await p.evaluate(() => { window.__f = []; let l = performance.now(); const t = (n) => { window.__f.push(n - l); l = n; if (!window.__stop) requestAnimationFrame(t); }; requestAnimationFrame(t);
    window.__lt = 0; new PerformanceObserver((l) => l.getEntries().forEach((e) => (window.__lt += Math.max(0, e.duration - 50)))).observe({ type: 'longtask', buffered: false }); });
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  if (dev === 'desktop') { await p.mouse.move(700, 450); for (let y = 0; y < H; y += 240) { await p.mouse.wheel(0, 240); await p.waitForTimeout(60); } await p.waitForTimeout(1200); }
  else { for (let y = 0; y < H; y += 60) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(16); } await p.waitForTimeout(800); }
  const r = await p.evaluate(() => { window.__stop = 1; const f = window.__f.slice(2); return { n: f.length, slow: f.filter((x) => x > 33.4).length, worst: Math.round(Math.max(...f)), blocked: Math.round(window.__lt) }; });
  out.push({ page: pg || 'home', dev, ...r, errs: errs.length });
  await ctx.close();
}
console.table(out); await b.close();
