// node blank.mjs <port> <mbps> — photos on screen but unpainted during a fast scroll
import { chromium } from 'playwright';
const [port, mbps = '5'] = process.argv.slice(2); const pages = ['', 'rooms/', 'works/', 'story/'];
const b = await chromium.launch(); const out = [];
for (const pg of pages) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, serviceWorkers: 'block' });
  await ctx.addInitScript(() => { try { sessionStorage.setItem('fl-entered', '1'); } catch {} });
  const p = await ctx.newPage(); const cdp = await ctx.newCDPSession(p);
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 40, downloadThroughput: (+mbps * 1e6) / 8, uploadThroughput: 1e6 / 8 });
  await p.goto(`http://localhost:${port}/saltline/${pg}`, { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(2500);
  const blank = new Set(); const H = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H; y += 450) {
    await p.evaluate((y) => { (window.__lenis ? window.__lenis.scrollTo(y, { immediate: true }) : scrollTo(0, y)); }, y); await p.waitForTimeout(120);
    (await p.evaluate(() => [...document.images].filter((i) => { const r = i.getBoundingClientRect();
      return r.width > 4 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth && getComputedStyle(i).visibility !== 'hidden' && !(i.complete && i.naturalWidth); })
      .map((i) => (i.currentSrc || i.src || i.getAttribute('data-hold-srcset') || '').split('/').pop().slice(0, 30)))).forEach((s) => blank.add(s));
  }
  out.push({ page: pg || 'home', blank: blank.size }); await ctx.close();
}
console.table(out); await b.close();
