import { grid } from './grid.js';
import { gsap, lenis, reduced, touch } from './core.js';
import { sound } from './sound/engine.js';
import { pointer } from './pointer.js';

const html = document.documentElement;

/* ───────────────────────── Loader ───────────────────────── */
export function initLoader(onEnter) {
  const el = document.querySelector('.loader');
  const returning = html.classList.contains('is-returning');
  if (!el || returning) {
    el?.remove();
    // sound was on in this session: resume it on the first gesture (browsers require one)
    if (sound.wanted()) {
      const resume = () => { sound.setEnabled(true); window.removeEventListener('pointerdown', resume); window.removeEventListener('keydown', resume); };
      window.addEventListener('pointerdown', resume); window.addEventListener('keydown', resume);
    }
    requestAnimationFrame(() => onEnter(false));
    return;
  }
  lenis?.stop();
  const cells = [...el.querySelectorAll('.loader__meter i')];
  // Only wait on images the browser will actually fetch now: eager ones near the top.
  // Lazy images sit under the loader and never load while it covers the page.
  const imgs = [...document.querySelectorAll('img')]
    .filter((im) => im.loading !== 'lazy' && im.getBoundingClientRect().top < innerHeight * 1.5)
    .slice(0, 4);
  let loaded = 0;
  const total = imgs.length + 1;
  const bump = () => { loaded++; };
  imgs.forEach((im) => (im.complete ? bump() : (im.addEventListener('load', bump, { once: true }), im.addEventListener('error', bump, { once: true }))));
  // fonts.ready can take long on slow links: never wait more than 2.5 s for it
  Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, 2500))]).then(bump, bump);
  const start = performance.now();
  const LIMIT = 4000; // hard cap: the site always opens within 4 s
  let shown = 0;
  let done = false;
  const tick = () => {
    if (done) return;
    const elapsed = performance.now() - start;
    const real = elapsed > LIMIT ? 1 : loaded / total;
    const timed = Math.min(1, elapsed / 1600);
    const p = Math.min(real, timed);
    const target = Math.round(p * cells.length);
    while (shown < target) {
      const c = cells[shown];
      c.classList.add('on');
      if (shown >= cells.length - 3) c.classList.add('hot');
      gsap.fromTo(c, { scaleY: 0.08 }, { scaleY: 1, duration: 0.5, ease: 'expo.out' });
      shown++;
    }
    if (shown < cells.length) requestAnimationFrame(tick);
    else finish();
  };
  // a timer backs up rAF, which browsers pause in background tabs
  const backup = setTimeout(() => { if (!done) { cells.forEach((c) => c.classList.add('on')); shown = cells.length; finish(); } }, LIMIT + 800);
  function finish() {
    if (done) return;
    done = true;
    clearTimeout(backup);
    try { ready(); } catch (err) { console.error(err); bail(); }
  }
  // last resort: drop the loader and show the page
  function bail() {
    sessionStorage.setItem('fl-entered', '1');
    el.remove();
    lenis?.start();
    try { onEnter(true); } catch (err) { console.error(err); }
  }
  requestAnimationFrame(tick);

  function ready() {
    el.classList.add('is-ready');
    // idle "VU" movement while waiting for a choice
    const vu = gsap.to(cells, { scaleY: () => 0.25 + Math.random() * 0.75, duration: 0.18, ease: 'none', repeat: -1, repeatRefresh: true, stagger: { each: 0.02, from: 'random' } });
    gsap.fromTo(el.querySelector('.loader__enter'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out' });
    let going = false;
    const go = async (withSound) => {
      if (going) return;
      going = true;
      vu.kill();
      // audio must never block entry: give it at most 600 ms
      try {
        if (withSound) {
          await Promise.race([sound.setEnabled(true), new Promise((r) => setTimeout(r, 600))]);
          sound.ui.land();
        } else sound.setEnabled(false);
      } catch (err) { console.error(err); }
      sessionStorage.setItem('fl-entered', '1');
      el.classList.remove('is-ready');
      const tl = gsap.timeline({ onComplete: () => { el.remove(); lenis?.start(); } });
      tl.to(el.querySelector('.loader__enter'), { opacity: 0, y: -10, duration: 0.4, ease: 'power2.in' })
        .to(cells, { scaleY: 1, duration: 0.3, ease: 'expo.out', stagger: 0.01 }, 0)
        .to(cells, { scaleY: 0, transformOrigin: 'top', duration: 0.5, ease: 'expo.in', stagger: { each: 0.015, from: 'edges' } }, 0.25)
        .to(el.querySelectorAll('.loader__side, .loader__hint'), { opacity: 0, duration: 0.4 }, 0.3)
        .to(el, { clipPath: 'inset(0 0 100% 0)', duration: 1.1, ease: 'expo.inOut' }, 0.55)
        .add(() => onEnter(true), 0.95);
      // if the exit animation is ever interrupted, still open the page
      setTimeout(() => { if (el.isConnected) { el.remove(); lenis?.start(); } }, 3500);
    };
    el.querySelectorAll('[data-enter]').forEach((b) => b.addEventListener('click', () => go(b.dataset.enter === 'sound'), { once: true }));
    window.addEventListener('keydown', function k(e) { if (e.key === 'Enter') { window.removeEventListener('keydown', k); go(true); } });
  }
}

/* ───────────────────────── Page transitions: a bank of faders ───────────────────────── */
export function initTransitions() {
  const wipe = document.querySelector('.wipe');
  if (!wipe) return;
  const bars = [...wipe.children];
  // the faders move in whole grid cells, so the blocks line up with the system grid
  const snap = (v) => { const step = grid.cell / innerHeight; return Math.min(1, Math.max(0, Math.round(v / step) * step)); };
  const blocky = { scaleY: snap };
  const order = (i) => [5, 2, 9, 0, 7, 3, 11, 6, 1, 10, 4, 8][i] * 0.035;

  if (html.classList.contains('is-arriving')) {
    gsap.set(bars, { scaleY: 1, transformOrigin: 'top' });
    gsap.to(bars, { scaleY: 0, duration: 0.9, ease: 'expo.inOut', delay: 0.05, modifiers: blocky, stagger: (i) => order(i), onComplete: () => html.classList.remove('is-arriving') });
    sound.enabled && sound.ui.whoosh(false);
  }

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || a.target === '_blank' || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname && url.hash) return;
    e.preventDefault();
    if (url.href === location.href) { lenis?.scrollTo(0, { duration: 1.6 }); return; }
    closeMenu();
    sound.ui.whoosh(true);
    wipe.classList.add('is-covering');
    gsap.set(bars, { transformOrigin: 'bottom' });
    // faders rise to uneven levels first, then all the way, like a mix being pushed up
    gsap.timeline({ onComplete: () => { sessionStorage.setItem('fl-transition', '1'); location.href = url.href; } })
      .to(bars, { scaleY: () => 0.2 + Math.random() * 0.5, duration: 0.35, ease: 'expo.out', modifiers: blocky, stagger: (i) => order(i) * 0.6 })
      .to(bars, { scaleY: 1, duration: 0.45, ease: 'expo.inOut', modifiers: blocky, stagger: (i) => order(i) * 0.4 }, 0.28);
  });

  window.addEventListener('pageshow', (e) => {
    if (e.persisted) { gsap.set(bars, { scaleY: 0 }); wipe.classList.remove('is-covering'); }
  });
}

/* ───────────────────────── Cursor ───────────────────────── */
export function initCursor() {
  if (touch) return;
  const c = document.querySelector('.cursor');
  if (!c) return;
  html.classList.add('has-cursor');
  const b = c.querySelector('.cursor__b'), label = c.querySelector('.cursor__label');
  const FULL = b.offsetWidth || 84; // drawn at the label size, scaled down for the other states
  const size = { dot: 10, hover: 64, label: FULL };
  let sc = size.dot / FULL;
  gsap.ticker.add(() => {
    const want = c.classList.contains('is-label') ? size.label : c.classList.contains('is-hover') ? size.hover : size.dot;
    const press = c.classList.contains('is-down') ? 0.82 : 1;
    sc += ((want / FULL) * press - sc) * 0.2;
    // always exactly on the pointer: translate to its centre, then scale about the element's own middle
    b.style.transform = `translate3d(${pointer.x - FULL / 2}px, ${pointer.y - FULL / 2}px, 0) scale(${sc.toFixed(4)})`;
  });
  document.addEventListener('pointerover', (e) => {
    // the circle is a cue for clicks you couldn't guess: tiles, rows, pictures, things to drag or play.
    // Plain buttons and text links say what they do already, so the dot stays a dot over them.
    const obvious = e.target.closest('.btn, .pill, .menu, button:not([data-cursor]), input, select, textarea, label, a:not([data-cursor]):not(.row):not(:has(img))');
    const t = obvious ? null : e.target.closest('[data-cursor], .row, a:has(img)');
    const lab = t && e.target.closest('[data-cursor]');
    c.classList.toggle('is-hover', !!t);
    if (lab && lab.dataset.cursor) { label.textContent = lab.dataset.cursor; c.classList.add('is-label'); }
    else c.classList.remove('is-label');
  });
  document.addEventListener('pointerdown', () => c.classList.add('is-down'));
  document.addEventListener('pointerup', () => c.classList.remove('is-down'));
  document.addEventListener('pointerleave', () => c.classList.add('is-hidden'));
  document.addEventListener('pointerenter', () => c.classList.remove('is-hidden'));
}

/* ───────────────────────── Pill menu ───────────────────────── */
let pill, panel, sq, open = false;
function openMenu() {
  if (open) return; open = true;
  pill.classList.add('is-open'); sq.setAttribute('aria-expanded', 'true');
  sound.ui.open();
  gsap.killTweensOf(panel);
  gsap.set(panel, { visibility: 'visible' });
  gsap.to(panel, { clipPath: 'inset(0% 0 0 0 round 4px)', duration: 0.8, ease: 'expo.out' });
  gsap.fromTo(panel.querySelectorAll('.menu li'), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'expo.out', stagger: 0.022, delay: 0.08 });
}
export function closeMenu() {
  if (!open) return; open = false;
  pill.classList.remove('is-open'); sq.setAttribute('aria-expanded', 'false');
  sound.ui.close();
  gsap.to(panel, { clipPath: 'inset(100% 0 0 0 round 4px)', duration: 0.55, ease: 'expo.inOut', onComplete: () => gsap.set(panel, { visibility: 'hidden' }) });
}
export function initMenu() {
  pill = document.querySelector('.pill');
  if (!pill) return;
  panel = pill.querySelector('.pill__panel'); sq = pill.querySelector('.pill__sq');
  sq.addEventListener('click', () => (open ? closeMenu() : openMenu()));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });
  document.addEventListener('pointerdown', (e) => { if (open && !pill.contains(e.target)) closeMenu(); });
  const here = location.pathname.replace(/index\.html$/, '');
  pill.querySelectorAll('a').forEach((a) => { if (a.getAttribute('href') === here) a.setAttribute('aria-current', 'page'); });

  // sound toggle with a live meter
  const btn = pill.querySelector('.pill__sound');
  const txt = btn.querySelector('.pill__sound-t');
  const bars = [...btn.querySelectorAll('.eq i')];
  const sync = (on) => { btn.setAttribute('aria-pressed', String(on)); txt.textContent = on ? 'On' : 'Off'; };
  sync(sound.wanted());
  sound.onChange(sync);
  btn.addEventListener('click', async () => { const on = !sound.enabled; await sound.setEnabled(on); sound.ui.toggle(on); });
  let t = 0;
  gsap.ticker.add(() => {
    t += 0.016;
    const lvl = sound.level();
    bars.forEach((b, i) => {
      const v = sound.enabled ? 0.18 + lvl * (0.6 + Math.sin(t * 9 + i * 1.7) * 0.4) + Math.abs(Math.sin(t * (2.1 + i) + i)) * 0.25 : 0.18;
      b.style.transform = `scaleY(${Math.min(1, v)})`;
    });
  });

  // the pill stays put at all times
}

/* ───────────────────────── Hover and click sounds ───────────────────────── */
export function initUiSounds() {
  let last = null;
  document.addEventListener('pointerover', (e) => {
    const t = e.target.closest('.row, [data-note], .btn, .seg button, .acc__head, .card, .pill a, .pill button');
    if (!t || t === last) return;
    last = t;
    const n = t.dataset.note !== undefined ? +t.dataset.note : [...(t.parentElement?.children || [])].indexOf(t);
    if (t.classList.contains('row') || t.dataset.note !== undefined) sound.ui.hover(n);
    else sound.ui.tick();
  });
  document.addEventListener('pointerout', (e) => { if (last && !last.contains(e.relatedTarget)) last = null; });
  document.addEventListener('click', (e) => { if (e.target.closest('a, button')) sound.ui.click(); });
}

/* ───────────────────────── Drawn scrollbar ───────────────────────── */
export function initScrollbar() {
  const bar = document.querySelector('.sbar');
  if (!bar) return;
  const thumb = bar.querySelector('.sbar__thumb');
  const de = document.documentElement;
  let max = 1, h = 0, th = 0;
  const measure = () => {
    h = window.innerHeight;
    max = Math.max(1, de.scrollHeight - h);
    th = Math.max(40, (h / (max + h)) * h);
    thumb.style.height = th + 'px';
    bar.style.visibility = max <= 2 ? 'hidden' : '';
  };
  const place = () => {
    const y = lenis ? lenis.animatedScroll : window.scrollY;
    const p = Math.min(1, Math.max(0, y / max));
    thumb.style.transform = `translate3d(0, ${p * (h - th)}px, 0)`;
  };
  measure(); place();
  new ResizeObserver(() => { measure(); place(); }).observe(document.body);
  window.addEventListener('resize', () => { measure(); place(); });
  gsap.ticker.add(place);
  // drag the thumb, or click the track to jump
  let drag = null;
  thumb.addEventListener('pointerdown', (e) => {
    e.preventDefault(); e.stopPropagation();
    drag = { y: e.clientY, s: lenis ? lenis.animatedScroll : window.scrollY };
    bar.classList.add('is-drag'); thumb.setPointerCapture(e.pointerId);
  });
  thumb.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const to = drag.s + ((e.clientY - drag.y) / Math.max(1, h - th)) * max;
    lenis ? lenis.scrollTo(to, { immediate: true, force: true }) : window.scrollTo(0, to);
  });
  const end = () => { drag = null; bar.classList.remove('is-drag'); };
  thumb.addEventListener('pointerup', end); thumb.addEventListener('pointercancel', end);
  bar.addEventListener('pointerdown', (e) => {
    if (e.target === thumb) return;
    const to = ((e.clientY - th / 2) / Math.max(1, h - th)) * max;
    lenis ? lenis.scrollTo(to, { duration: 1.2, force: true }) : window.scrollTo({ top: to, behavior: 'smooth' });
  });
}
