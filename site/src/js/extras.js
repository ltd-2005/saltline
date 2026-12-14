import { fetchNow } from './warm.js';
import { gsap, ScrollTrigger, SplitText, reduced, touch, scroll, lenis } from './core.js';
import { pointer } from './pointer.js';
import { sound } from './sound/engine.js';

const q = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

/* ───────────────────────── Buttons: the label rolls ───────────────────────── */
export function initButtons() {
  q('.btn, .loader__btn, .pill__cta').forEach((b) => {
    if (b.querySelector('.roll')) return;
    // roll the first text run (the label); the arrow stays put
    const node = [...b.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim())
      || b.querySelector(':scope > span:not(.arrow)');
    if (!node) return;
    const text = node.textContent.trim();
    const roll = document.createElement('span');
    roll.className = 'roll';
    roll.innerHTML = `<span class="roll__a"></span><span class="roll__b" aria-hidden="true"></span>`;
    roll.firstChild.textContent = text; roll.lastChild.textContent = text;
    node.replaceWith(roll);
  });
}

/* ───────────────────────── Page colour: shifts to ink when a dark section takes the screen ───────────────────────── */
export function initTheme() {
  const secs = q('main section.dark');
  if (!secs.length) return;
  const root = document.documentElement;
  let last = -1;
  const tick = () => {
    const h = window.innerHeight;
    let d = 0;
    for (const s of secs) {
      const b = s.getBoundingClientRect();
      const off = s._stackY || 0; // ignore the 2.5D stacking drift, so the colour follows the page itself
      const r = { top: b.top - off, bottom: b.bottom - off };
      if (r.bottom < -h || r.top > 2 * h) continue;
      const enter = smooth(h * 0.78, h * 0.42, r.top);
      const leave = smooth(h * 0.5, h * 0.18, r.bottom);
      d = Math.max(d, Math.min(enter, 1 - leave));
    }
    d = Math.round(d * 200) / 200;
    if (d !== last) { last = d; root.style.setProperty('--mix', d); root.classList.toggle('is-dark', d > 0.5); }
  };
  tick();
  gsap.ticker.add(tick, false, true); // read before this frame's scroll writes
}

/* ───────────────────────── Ordered (Bayer) dither of an image into two tones ───────────────────────── */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
function ditherInto(canvas, img, w, h, { dark = [12, 12, 11], light = [243, 242, 238], accent = null, contrast = 1.25, cut = 1 } = {}) {
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  // cover-fit the image into w×h
  const ir = img.naturalWidth / img.naturalHeight, cr = w / h;
  let sw = img.naturalWidth, sh = img.naturalHeight, sx = 0, sy = 0;
  if (ir > cr) { sw = sh * cr; sx = (img.naturalWidth - sw) / 2; } else { sh = sw / cr; sy = (img.naturalHeight - sh) / 2; }
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
  const data = ctx.getImageData(0, 0, w, h);
  const px = data.data;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      let l = (px[i] * 0.299 + px[i + 1] * 0.587 + px[i + 2] * 0.114) / 255;
      l = clamp((l - 0.5) * contrast + 0.5, 0, 1);
      const t = BAYER[(y & 3) * 4 + (x & 3)];
      const on = l * cut > t;
      const c = on ? (accent && l > 0.86 ? accent : light) : dark;
      px[i] = c[0]; px[i + 1] = c[1]; px[i + 2] = c[2]; px[i + 3] = 255;
    }
  }
  ctx.putImageData(data, 0, 0);
}
const whenLoaded = (img, fn) => (img.complete && img.naturalWidth ? fn() : img.addEventListener('load', fn, { once: true }));

// Photos marked [data-dither] arrive as a two-tone dither and resolve into the photograph.
export function initDither() {
  q('[data-dither]').forEach((el) => {
    const img = el.querySelector('img');
    if (!img) return;
    const c = document.createElement('canvas');
    c.className = 'dither-veil'; c.setAttribute('aria-hidden', 'true');
    el.appendChild(c);
    fetchNow(img);
    const draw = () => {
      const r = el.getBoundingClientRect();
      const w = Math.max(40, Math.round(r.width / 4)), h = Math.max(40, Math.round(r.height / 4));
      ditherInto(c, img, w, h, { accent: [255, 74, 20] });
    };
    whenLoaded(img, () => {
      draw();
      if (reduced) { c.remove(); return; }
      // dissolve: the veil fades out in steps, so it reads as pixels dropping away
      gsap.to(c, {
        opacity: 0, ease: 'steps(8)', duration: 1.4,
        scrollTrigger: { trigger: el, start: 'top 70%', end: 'center 40%', scrub: 0.4 },
      });
    });
  });
}

/* ───────────────────────── Halftone: dot screens behind dark sections ───────────────────────── */
export function initHalftone() {
  q('main section.dark:not(.hero):not(.wgal)').forEach((sec, n) => {
    const c = document.createElement('canvas');
    c.className = 'halftone'; c.setAttribute('aria-hidden', 'true');
    c.dataset.depth = '18';
    sec.prepend(c); sec.classList.add('has-ht');
    if (getComputedStyle(sec).position === 'static') sec.style.position = 'relative';
    const draw = () => {
      const r = sec.getBoundingClientRect();
      const W = Math.round(r.width), H = Math.round(r.height * 1.3);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      c.width = W * dpr; c.height = H * dpr; c.style.height = H + 'px';
      const ctx = c.getContext('2d');
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#f3f2ee';
      const cell = 11;
      // two soft light sources, different per section, printed as a 45° dot screen
      const a = { x: W * (n % 2 ? 0.18 : 0.82), y: H * 0.28, r: Math.max(W, H) * 0.55 };
      const b = { x: W * (n % 2 ? 0.9 : 0.12), y: H * 0.86, r: Math.max(W, H) * 0.35 };
      ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(Math.PI / 4); ctx.translate(-W / 2, -H / 2);
      const ext = Math.max(W, H);
      for (let y = -ext * 0.5; y < H + ext * 0.5; y += cell) {
        for (let x = -ext * 0.5; x < W + ext * 0.5; x += cell) {
          // undo the rotation to sample tone in page space
          const cx = W / 2 + ((x - W / 2) - (y - H / 2)) * Math.SQRT1_2;
          const cy = H / 2 + ((x - W / 2) + (y - H / 2)) * Math.SQRT1_2;
          const ta = 1 - Math.min(1, Math.hypot(cx - a.x, cy - a.y) / a.r);
          const tb = 1 - Math.min(1, Math.hypot(cx - b.x, cy - b.y) / b.r);
          const tone = Math.max(ta * ta, tb * tb * 0.8);
          if (tone < 0.03) continue;
          ctx.beginPath(); ctx.arc(x, y, (cell / 2) * Math.sqrt(tone) * 0.95, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();
    };
    draw();
    let w0 = innerWidth;
    window.addEventListener('resize', () => { if (Math.abs(innerWidth - w0) > 40) { w0 = innerWidth; draw(); } });
    if (!reduced) gsap.fromTo(c, { yPercent: -12 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

/* ───────────────────────── Cursor parallax: background, decor and 3D layers only ───────────────────────── */
export function initCursorParallax() {
  if (touch || reduced) return;
  // backgrounds drift away from the cursor; decor drifts with it. Never buttons, links or text.
  q('.hero__bg, .phero__bg').forEach((el) => { el.dataset.depth ||= '-22'; el.style.scale = '1.06'; });
  q('.hero__obj, .phero__obj').forEach((el) => { el.dataset.depth ||= '16'; });
  const els = q('[data-depth]').map((el) => ({ el, d: +el.dataset.depth, x: 0, y: 0 }));
  if (!els.length) return;
  gsap.ticker.add(() => {
    const tx = pointer.active ? pointer.nx : 0, ty = pointer.active ? pointer.ny : 0;
    for (const o of els) {
      o.x += (tx * o.d - o.x) * 0.06; o.y += (ty * o.d - o.y) * 0.06;
      const v = `${o.x.toFixed(1)}px ${o.y.toFixed(1)}px`;
      if (v !== o.v) { o.v = v; o.el.style.translate = v; }
    }
  });
}

/* ───────────────────────── Scroll parallax for page-hero backgrounds ───────────────────────── */
export function initScrollParallax() {
  if (reduced) return;
  q('.hero__bg img, .phero__bg img').forEach((img) => {
    const sec = img.closest('section');
    gsap.fromTo(img, { yPercent: 0 }, { yPercent: 18, ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom top', scrub: true } });
  });
}

/* ───────────────────────── Kinetic type ───────────────────────── */
// Big headings stretch with scroll speed, swell with the audio, and lift their letters
// near the cursor by stretching them taller. Letters never move sideways.
export function initKinetic() {
  if (reduced) return;
  const heads = q('[data-kinetic], main h2.t-xxl').filter((el) => el.dataset.reveal !== '3d');
  const live = [];
  const setup = (el) => {
    if (el._kin) return; el._kin = true;
    const split = SplitText.create(el, { type: 'words,chars', charsClass: 'kc' });
    const chars = split.chars.map((c) => ({ c, s: 1, t: 1 }));
    chars.forEach((o) => { o.c.style.display = 'inline-block'; o.c.style.transformOrigin = '50% 85%'; });
    const item = { el, chars, inView: false };
    ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onToggle: (st) => (item.inView = st.isActive) });
    live.push(item);
  };
  heads.forEach((el) => {
    if (el.matches('[data-reveal="chars"]') && !el.closest('[data-intro]')) el.addEventListener('revealed', () => setup(el), { once: true });
    else if (!el.closest('[data-intro]')) setup(el);
  });
  let t = 0;
  gsap.ticker.add((time, dt) => {
    t += (dt || 16) / 1000;
    const v = clamp(Math.abs(scroll.v) / 40, 0, 1);
    const lvl = sound.enabled ? sound.level() : 0;
    // read every rect first, then write: a read after a style write forces a layout per letter
    const reads = live.map((it) => {
      if (!it.inView || !pointer.active) return null;
      const b = it.el.getBoundingClientRect();
      if (!(pointer.x > b.left - 200 && pointer.x < b.right + 200 && pointer.y > b.top - 200 && pointer.y < b.bottom + 200)) return null;
      return it.chars.map((o) => o.c.getBoundingClientRect());
    });
    for (let n = 0; n < live.length; n++) {
      const it = live[n];
      if (!it.inView) continue;
      const rects = reads[n];
      const near = !!rects;
      for (let i = 0; i < it.chars.length; i++) {
        const o = it.chars[i];
        let target = 1 + v * 0.22 * (0.6 + 0.4 * Math.sin(t * 6 + i * 0.6)) + lvl * 0.18 * (0.5 + 0.5 * Math.sin(t * 9 + i));
        if (near) {
          const r = rects[i];
          const dx = pointer.x - (r.left + r.width / 2), dy = pointer.y - (r.top + r.height / 2);
          const dist = Math.hypot(dx, dy * 1.4);
          target += 0.28 * Math.max(0, 1 - dist / 220);
        }
        o.s += (target - o.s) * 0.14;
        const tf = Math.abs(o.s - 1) < 0.002 ? '' : `scaleY(${o.s.toFixed(3)})`;
        if (tf !== o.tf) { o.tf = tf; o.c.style.transform = tf; }   // skip writes that change nothing
      }
    }
  });
}

/* ───────────────────────── Marquees with photo pills ───────────────────────── */
// Words get heavier and take the accent on hover; their extra width and padding
// pushes the neighbours along the band.
export function initPillMarquees() {
  q('.mq').forEach((m) => {
    m.addEventListener('pointerover', (e) => {
      const w = e.target.closest('.mq__w, .mq__pill');
      if (w) sound.ui?.tick?.();
    });
  });
}

/* ───────────────────────── Recent work: endless scattered wall ───────────────────────── */
export function initGallery() {
  const sec = document.querySelector('[data-wgal]');
  if (!sec) return;
  const stage = sec.querySelector('.wgal__stage');
  const plane = sec.querySelector('.wgal__plane');
  const set = sec.querySelector('.wgal__set');
  const bg = sec.querySelector('.wgal__bg');
  const src = sec.querySelector('.wgal__src');
  const canvas = sec.querySelector('.wgal__dither');
  const pin = sec.querySelector('.wgal__pin');

  // 3 × 3 copies of the set, so the wall wraps without a seam
  const copies = [];
  for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
    const c = i === 0 && j === 0 ? set : set.cloneNode(true);
    if (c !== set) { c.setAttribute('aria-hidden', 'true'); c.querySelectorAll('a').forEach((a) => a.setAttribute('tabindex', '-1')); c.querySelectorAll('img').forEach((im) => (im.alt = '')); plane.appendChild(c); }
    copies.push({ c, i, j });
  }
  let W = 0, H = 0;
  // Tiles sit on a loose lattice, one per cell, nudged off-centre and in mixed sizes.
  // The cell pitch is worked out from the window so that a window-sized view can never
  // touch more than 3 × 2 cells (or 2 × 3 on tall screens): at most 6 tiles on screen,
  // wherever the wall has been panned to.
  const rnd = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const layout = () => {
    const vw = stage.clientWidth || innerWidth, vh = stage.clientHeight || innerHeight;
    const tall = vh > vw * 1.1;
    const across = tall ? 2 : 3, down = tall ? 3 : 2;          // most cells a view can touch
    const setCols = tall ? 3 : 5, setRows = tall ? 5 : 3;      // 15 tiles per set
    const wMax = vw * (tall ? 0.62 : 0.3);
    const tileH = (w, r) => w / r;
    const hMax = wMax / 0.75 + 32;                              // tallest shape is 3:4, plus its caption line
    const jx = vw * 0.04, jy = vh * 0.05;
    const sx = ((vw + wMax + 2 * jx) / across) * 1.02;
    const sy = ((vh + hMax + 2 * jy) / down) * 1.02;
    W = sx * setCols; H = sy * setRows;
    set.style.width = W + 'px'; set.style.height = H + 'px';
    copies.forEach(({ c, i, j }) => {
      c.style.width = W + 'px'; c.style.height = H + 'px';
      c.style.left = i * W + 'px'; c.style.top = j * H + 'px';
      [...c.querySelectorAll('.wgal__tile')].forEach((t, k) => {
        const [a, b] = (t.style.getPropertyValue('--r') || '1 / 1').split('/').map(Number);
        const w = wMax * (0.8 + rnd(k) * 0.2);
        const h = tileH(w, a / b);
        const cx = (k % setCols) * sx + (sx - w) / 2 + (rnd(k + 40) * 2 - 1) * jx;
        const cy = Math.floor(k / setCols) * sy + (sy - Math.min(h, hMax)) / 2 + (rnd(k + 80) * 2 - 1) * jy;
        t.style.left = cx + 'px'; t.style.top = cy + 'px'; t.style.width = w + 'px';
      });
    });
  };
  layout();
  window.addEventListener('resize', layout);

  // dithered background, drawn once per width
  let drawnW = 0;
  const drawBg = () => {
    const w = Math.round(stage.clientWidth / 3);
    if (!w || Math.abs(w - drawnW) < 8) return;
    drawnW = w;
    ditherInto(canvas, src, w, Math.round((w * 16) / 9), { dark: [12, 12, 11], light: [64, 62, 56], accent: [255, 74, 20], contrast: 1.4, cut: 1.05 });
  };
  whenLoaded(src, drawBg);
  src.loading = 'eager';
  window.addEventListener('resize', () => src.complete && drawBg());

  // pointer near an edge pushes the wall toward that edge; scroll moves it down too
  let ox = 0, oy = 0, vx = 0, vy = 0, inView = false, hover = false, lastScroll = 0;
  ScrollTrigger.create({ trigger: pin, start: 'top bottom', end: 'bottom top', onToggle: (st) => (inView = st.isActive) });
  stage.addEventListener('pointerenter', () => (hover = true));
  stage.addEventListener('pointerleave', () => (hover = false));
  const edge = (n) => Math.sign(n) * smooth(0.45, 1, Math.abs(n)); // -1..1, zero in the middle
  gsap.ticker.add((time, dt) => {
    if (!inView) return;
    const s = (dt || 16) / 1000;
    const r = stage.getBoundingClientRect();
    let tx = 0, ty = 0;
    if (hover && !touch) {
      const nx = ((pointer.x - r.left) / r.width) * 2 - 1;
      const ny = ((pointer.y - r.top) / r.height) * 2 - 1;
      tx = edge(nx) * 900; ty = edge(ny) * 700;
    } else if (touch || !hover) { tx = 26; ty = 0; } // a slow idle drift
    vx += (tx - vx) * 0.06; vy += (ty - vy) * 0.06;
    // the wall travels toward the edge you point at
    ox += vx * s; oy += vy * s;
    const y = window.scrollY || 0;
    oy -= (y - lastScroll) * 0.35; lastScroll = y;
    const mx = ((ox % W) + W) % W, my = ((oy % H) + H) % H;
    plane.style.transform = `translate3d(${(mx - W).toFixed(1)}px, ${(my - H).toFixed(1)}px, 0)`;
    // background: scroll top → bottom of the tall image while the section passes
    const pr = pin.getBoundingClientRect();
    const p = clamp(-pr.top / Math.max(1, pr.height - r.height), 0, 1);
    const travel = Math.max(0, bg.offsetHeight - r.height);
    bg.style.transform = `translate3d(0, ${(-p * travel).toFixed(1)}px, 0)`;
  });
  lastScroll = window.scrollY || 0;
}

/* ───────────── 2.5D section stacking ─────────────
 * Each top-level block slides up over the one before it. While the next block
 * rises from the bottom of the screen to the top, the previous one falls behind:
 * it drifts down (so it moves up slower than the page), shrinks a little toward
 * the middle of the screen and dims. Only transform and opacity change, so layout,
 * anchors and the drawn scrollbar are untouched. Transforms are cleared at rest so
 * pinned scenes inside a block still pin correctly. */
export function initStack() {
  if (reduced || /nostack/.test(location.search)) return;
  const main = document.querySelector('main');
  if (!main) return;
  const items = [...main.children]
    .map((c) => (c.classList.contains('pin-spacer') ? c.firstElementChild : c))
    .filter((c) => c && !c.matches('script, template, [hidden]'));
  const foot = document.querySelector('footer.footer, body > footer');
  if (foot) items.push(foot);
  if (items.length < 2) return;
  const small = window.matchMedia('(max-width: 760px)').matches;
  items.forEach((el) => el !== foot && el.classList.add('stack-item')); // the footer keeps its own dark fill
  for (let i = 0; i < items.length - 1; i++) {
    const prev = items[i], next = items[i + 1];
    const dim = document.createElement('i');
    dim.className = 'stack-dim';
    dim.setAttribute('aria-hidden', 'true');
    prev.appendChild(dim);
    let last = -1;
    const apply = (p) => {
      p = Math.round(p * 1000) / 1000;
      if (p === last) return;
      last = p;
      if (p <= 0) { prev._stackY = 0; prev.style.willChange = ''; prev.style.transform = ''; prev.style.transformOrigin = ''; dim.style.opacity = ''; return; }
      const vh = innerHeight;
      // never sink further than the next block is tall, so nothing pokes out beneath it
      const lag = Math.min(vh * (small ? 0.22 : 0.4), next.offsetHeight * 0.6);
      const e = p * p * (3 - 2 * p);
      prev._stackY = e * lag;
      prev.style.willChange = p < 1 ? 'transform' : '';
      prev.style.transformOrigin = `50% calc(100% - ${Math.round(vh / 2)}px)`;
      prev.style.transform = `translate3d(0, ${(e * lag).toFixed(1)}px, 0) scale(${(1 - e * (small ? 0.03 : 0.06)).toFixed(4)})`;
      dim.style.opacity = (e * 0.42).toFixed(3);
    };
    ScrollTrigger.create({
      trigger: next, start: 'top bottom', end: 'top top',
      onUpdate: (st) => apply(st.progress),
      onLeaveBack: () => apply(0),
      onLeave: () => apply(1),
    });
  }
}

/* ───────────── Story glyph field ─────────────
 * A screen-high field of characters behind the story: dense round the tape machine,
 * thinning out toward the text. Value noise drifts it slowly, and a few cells
 * re-roll every tick so it flickers. Runs at about 10 fps and only near the screen. */
export function initStoryField() {
  const cv = document.querySelector('.story__field');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const CH = ' .·:;i1tL0@';
  const hash = (x, y) => { let h = (x * 374761393 + y * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const noise = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
  let W = 0, H = 0, dpr = 1, cell = 14, rowH = 20, cols = 0, rows = 0, flick = new Float32Array(0);
  const small = matchMedia('(max-width: 760px)').matches;
  const size = () => {
    dpr = 1; // soft glyphs are the point here, so no need for retina sharpness
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    cell = small ? 12 : 15; rowH = Math.round(cell * 1.45);
    cols = Math.ceil(W / cell); rows = Math.ceil(H / rowH);
    flick = new Float32Array(cols * rows);
  };
  size();
  new ResizeObserver(size).observe(cv);
  let visible = false, last = 0;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { rootMargin: '50% 0px' }).observe(cv.parentElement);
  const fg = () => getComputedStyle(document.body).color;
  // glyphs are drawn once into a small sprite sheet (rebuilt when the page colour shifts),
  // then stamped with drawImage, which is far cheaper than thousands of fillText calls
  const sheet = document.createElement('canvas');
  document.fonts.ready.then(() => { sheetKey = ''; });
  let sheetKey = '';
  const buildSheet = (col) => {
    const gw = Math.ceil(cell * dpr), gh = Math.ceil(rowH * dpr);
    sheet.width = gw * CH.length; sheet.height = gh;
    const x = sheet.getContext('2d');
    x.font = `400 ${cell * dpr}px "Martian Mono Variable", monospace`;
    x.textBaseline = 'top'; x.fillStyle = col;
    [...CH].forEach((c, i) => x.fillText(c, i * gw, 0));
    sheetKey = col + gw;
  };
  const draw = (t) => {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, cv.width, cv.height);
    const col = fg();
    const gw = Math.ceil(cell * dpr), gh = Math.ceil(rowH * dpr);
    if (sheetKey !== col + gw) buildSheet(col);
    const cx = small ? 0.5 : 0.7, cy = small ? 0.3 : 0.5;
    const s = t * 0.00006;
    for (let j = 0; j < rows; j++) {
      const ny = j / rows;
      for (let i = 0; i < cols; i++) {
        const nx = i / cols;
        const k = j * cols + i;
        if (Math.random() < 0.04) flick[k] = Math.random() * 0.5;   // a few cells re-roll each tick
        flick[k] *= 0.82;
        // dense near the object, thin by the text column
        const dx = (nx - cx) * (W / H), dy = ny - cy;
        const fall = Math.max(0, 1 - Math.hypot(dx, dy) / 0.95);
        const keepText = small ? 1 : 0.35 + 0.65 * Math.min(1, Math.max(0, (nx - 0.3) / 0.2));
        let v = noise(i * 0.09 + s * 60, j * 0.12 - s * 40) * 0.8 + noise(i * 0.35 - s * 90, j * 0.4) * 0.35;
        v = (v - 0.45) * 1.6 * fall * keepText + flick[k] * fall;
        if (v <= 0.04) continue;
        const idx = Math.min(CH.length - 1, 1 + Math.floor(v * (CH.length - 1)));
        ctx.globalAlpha = Math.min(0.42, 0.12 + v * 0.35);
        ctx.drawImage(sheet, idx * gw, 0, gw, gh, Math.round(i * cell * dpr), Math.round(j * rowH * dpr), gw, gh);
      }
    }
    ctx.globalAlpha = 1;
  };
  const tick = (t) => {
    if (visible && !document.hidden && t - last > 95) { last = t; draw(t); }
    requestAnimationFrame(tick);
  };
  if (reduced) { document.fonts.ready.then(() => draw(0)); return; }
  requestAnimationFrame(tick);
}
