import { slowNet, saveData } from './perf.js';

/*
 * Photo loading, first screen first.
 *
 * Every lazy photo arrives "held": its srcset sits in data-hold-srcset (on the <img> and its AVIF
 * <source>) and it has no src, so the browser can't start it by itself. Here:
 *  1. photos whose frame is on screen now start at once, at high priority;
 *  2. the rest wait until those are in (2.5 s at most), then load as they come within two
 *     screens in any direction, and after window load every other photo follows, nearest first,
 *     three at a time;
 *  3. a held photo that scrolls into view jumps the queue.
 * Before a photo is released its frame is measured and `sizes` written, at most 2x the screen
 * and 10% under (an upscale nobody sees), so a small tile never fetches the 2400 file.
 * Slow links load 1x first and sharpen to 2x one photo at a time once everything is in.
 * Save-Data / 2G only load what comes near the screen.
 */
const HOLD = 'data-hold-srcset';
const dpr = Math.min(window.devicePixelRatio || 1, 3);
let cap = slowNet ? 1 : 2;

const sourceOf = (img) => (img.parentElement?.tagName === 'PICTURE' ? img.parentElement.querySelector('source') : null);
const widths = (img) => (img.getAttribute('srcset') || img.getAttribute(HOLD) || '').split(',').map((s) => parseInt(s.trim().split(/\s+/)[1], 10)).filter(Boolean).sort((a, b) => a - b);

// the width the photo is drawn at: object-fit: cover means a frame taller than the photo shows it wider
function cssWidth(img) {
  const w = img.offsetWidth, h = img.offsetHeight;
  if (!w || !h) return 400;
  const r = (+img.getAttribute('width') || 1) / (+img.getAttribute('height') || 1);
  return Math.max(w, h * r);
}
const sizeFor = (img) => Math.max(120, Math.round((cssWidth(img) * 0.9 * Math.min(dpr, cap)) / dpr));
const pick = (img, px) => { const ws = widths(img); return ws.find((w) => w >= px * dpr) || ws.at(-1); };

function setSizes(img) {
  const s = sizeFor(img) + 'px';
  const src = sourceOf(img);
  if (src) src.sizes = s;   // the <source> first: if the <img> changed first, the browser would start the wrong file
  img.sizes = s;
}
function release(img) {
  for (const el of [sourceOf(img), img]) {
    if (el?.hasAttribute(HOLD)) { el.setAttribute('srcset', el.getAttribute(HOLD)); el.removeAttribute(HOLD); }
  }
  if (img.dataset.src && !img.getAttribute('src')) img.setAttribute('src', img.dataset.src);
}
const settle = (img) => new Promise((res) => {
  const done = () => { img.classList.add('is-in'); (img.naturalWidth && img.decode ? img.decode().then(res, res) : res()); };
  if (img.complete && img.naturalWidth) done();
  else { img.addEventListener('load', done, { once: true }); img.addEventListener('error', () => { img.classList.add('is-in'); res(); }, { once: true }); }
});
export function fetchNow(img, high = false) {
  if (img._ahead) { if (high) img.fetchPriority = 'high'; return img._ahead; }
  if (img.hasAttribute(HOLD)) setSizes(img);
  img.fetchPriority = high ? 'high' : 'low';
  img.loading = 'eager';
  release(img);
  return (img._ahead = settle(img));
}

const onScreen = (img) => {
  const r = (img.closest('.ratio, .media, .ph') || img).getBoundingClientRect();
  return r.width > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
};

// Blurred previews: every photo carries a ~230-byte 20 px preview (data-lqip). It is painted behind
// the photo at once, so a frame shows the picture's light and shapes while the real file loads.
// Lazy photos fade in, so their preview goes on the frame behind them when the frame has the same box
// and nothing else painted on it; otherwise (and for eager heroes) it sits on the <img> itself.
function paintPreviews() {
  const imgs = [...document.querySelectorAll('img[data-lqip]')];
  const plan = imgs.map((img) => {   // all reads first
    const frame = img.parentElement?.tagName === 'PICTURE' ? img.parentElement.parentElement : img.parentElement;
    if (!img.hasAttribute('loading') || !frame) return [img, null];
    const a = img.getBoundingClientRect(), b = frame.getBoundingClientRect();
    const same = Math.abs(a.width - b.width) < 2 && Math.abs(a.height - b.height) < 2 && Math.abs(a.left - b.left) < 2 && Math.abs(a.top - b.top) < 2;
    const cs = getComputedStyle(img);
    const ok = same && a.width > 0 && getComputedStyle(frame).backgroundImage === 'none' && cs.filter === 'none' && cs.transform === 'none';
    return [img, ok ? frame : null];
  });
  for (const [img, frame] of plan) {   // then writes
    const el = frame || img;
    el.style.backgroundImage = `url(${img.dataset.lqip})`;
    el.style.backgroundSize = 'cover'; el.style.backgroundPosition = 'center'; el.style.backgroundRepeat = 'no-repeat';
    if (!frame) img.classList.add('lq-self');
    img.removeAttribute('data-lqip');
  }
}

export function initWarm() {
  paintPreviews();
  const held = [...document.querySelectorAll(`img[${HOLD}]`)];
  // eager photos (heroes) already loading also mark themselves in
  document.querySelectorAll('img:not([data-hold-srcset])').forEach((img) => settle(img));
  const now = held.filter(onScreen);
  const first = Promise.race([Promise.all(now.map((i) => fetchNow(i, true))), new Promise((r) => setTimeout(r, 2500))]);

  const near = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    near.unobserve(e.target);
    if (onScreen(e.target)) fetchNow(e.target, true);
    else first.then(() => fetchNow(e.target));
  }), { rootMargin: '200% 200% 200% 200%' });
  held.forEach((img) => { if (!img._ahead) near.observe(img); });

  if (saveData) return;
  const idle = window.requestIdleCallback ? (f) => requestIdleCallback(f, { timeout: 600 }) : (f) => setTimeout(f, 80);
  const loaded = new Promise((r) => (document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true })));
  Promise.all([first, loaded]).then(() => idle(() => {
    const mid = innerHeight / 2;
    const q = held.filter((i) => !i._ahead).map((img) => {
      const r = img.getBoundingClientRect();
      return { img, d: Math.abs(r.top + r.height / 2 - mid) + Math.abs(r.left + r.width / 2 - innerWidth / 2) };
    }).sort((a, b) => a.d - b.d);
    let running = 3;
    const next = () => {
      const j = q.shift();
      if (j) { fetchNow(j.img).then(next, next); return; }
      if (--running === 0) sharpen(held);
    };
    for (let k = 0; k < 3; k++) next();
  }));
}

// slow links: everything came in at 1x; now swap to 2x, nearest first, one at a time
function sharpen(imgs) {
  if (cap === 2 || dpr <= 1 || saveData) return;
  cap = 2;
  const mid = innerHeight / 2;
  const q = imgs.filter((img) => img.currentSrc && img.offsetWidth)
    .map((img) => ({ img, d: Math.abs(img.getBoundingClientRect().top - mid) }))
    .sort((a, b) => a.d - b.d).map((j) => j.img);
  const next = () => {
    const img = q.shift();
    if (!img) return;
    const before = pick(img, parseInt(img.sizes, 10) || 0), px = sizeFor(img);
    if (pick(img, px) === before) return next();   // the same file would be picked: nothing to wait for
    const t = setTimeout(next, 8000);
    img.addEventListener('load', () => { clearTimeout(t); next(); }, { once: true });
    const src = sourceOf(img);
    if (src) src.sizes = px + 'px';
    img.sizes = px + 'px';
  };
  next();
}
