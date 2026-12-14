/*
 * Loading ahead. Native lazy loading waits until a photo is almost on screen, so a quick
 * scroll lands on blank frames and the decode lands mid-animation. Instead:
 *  1. any lazy photo within two screens (any direction) loads and decodes now, and keeps doing so;
 *  2. after the page has loaded, every other photo follows, nearest first, three at a time.
 * Save-Data and 2G only get part 1.
 */
const settle = (img) => new Promise((res) => {
  const done = () => (img.naturalWidth && img.decode ? img.decode().then(res, res) : res());
  if (img.complete) done();
  else { img.addEventListener('load', done, { once: true }); img.addEventListener('error', res, { once: true }); }
});
const fetchNow = (img) => img._ahead || (img.loading = 'eager', img._ahead = settle(img));

export function initWarm() {
  const c = navigator.connection || {};
  const slow = !!c.saveData || /2g/.test(c.effectiveType || '');
  const lazy = [...document.querySelectorAll('img[loading="lazy"]')];
  const near = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { near.unobserve(e.target); fetchNow(e.target); }
  }), { rootMargin: '200% 200% 200% 200%' });
  lazy.forEach((img) => near.observe(img));
  if (slow) return;
  const idle = window.requestIdleCallback ? (f) => requestIdleCallback(f, { timeout: 600 }) : (f) => setTimeout(f, 80);
  const go = () => {
    const mid = innerHeight / 2;
    const q = lazy.filter((i) => !i._ahead).map((img) => {
      const r = img.getBoundingClientRect();
      return { img, d: Math.abs(r.top + r.height / 2 - mid) };
    }).sort((a, b) => a.d - b.d);
    const next = () => { const j = q.shift(); if (j) fetchNow(j.img).then(next, next); };
    for (let k = 0; k < 3; k++) next();
  };
  if (document.readyState === 'complete') idle(go);
  else addEventListener('load', () => idle(go), { once: true });
}
