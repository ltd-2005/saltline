import { gsap, ScrollTrigger, SplitText, reduced, touch, scroll } from './core.js';
import { pointer } from './pointer.js';
import { sound } from './sound/engine.js';

const GLYPHS = '▁▂▃▄▅▆▇█';
const q = (s, r = document) => [...r.querySelectorAll(s)];

/* ───────────────────────── Scramble: text resolves out of meter bars ───────────────────────── */
export function scramble(el, { duration = 1.1, delay = 0 } = {}) {
  const final = el.dataset.text || el.textContent;
  el.dataset.text = final;
  if (reduced) { el.textContent = final; return; }
  const len = final.length;
  const start = performance.now() + delay * 1000;
  el.style.minHeight = el.offsetHeight ? el.offsetHeight + 'px' : '';
  const step = (now) => {
    const p = Math.max(0, Math.min(1, (now - start) / (duration * 1000)));
    let out = '';
    for (let i = 0; i < len; i++) {
      const ch = final[i];
      const at = i / len;
      if (ch === ' ' || ch === '\n') out += ch;
      else if (p > at * 0.75 + 0.25) out += ch;
      else if (p > at * 0.75) out += GLYPHS[(Math.random() * GLYPHS.length) | 0];
      else out += p === 0 ? ' ' : GLYPHS[Math.min(GLYPHS.length - 1, ((at * 8 + now / 60) | 0) % GLYPHS.length)];
    }
    el.textContent = out;
    if (p < 1) requestAnimationFrame(step); else { el.textContent = final; el.style.minHeight = ''; }
  };
  requestAnimationFrame(step);
}

function initScramble() {
  q('[data-scramble]').forEach((el) => {
    if (el.closest('[data-intro]')) return; // the hero intro plays these itself
    el.dataset.text = el.textContent;
    ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => scramble(el, { duration: +(el.dataset.scramble || 1.1) || 1.1 }) });
  });
  q('[data-scramble-hover]').forEach((el) => {
    el.dataset.text = el.textContent;
    el.addEventListener('pointerenter', () => scramble(el, { duration: 0.6 }));
  });
}

/* ───────────────────────── Text reveals ───────────────────────── */
function initText() {
  q('[data-reveal="lines"]').forEach((el) => {
    const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'ln' });
    gsap.from(split.lines, {
      yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: 0.08,
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });
  q('[data-reveal="words"]').forEach((el) => {
    const split = SplitText.create(el, { type: 'words', mask: 'words' });
    gsap.from(split.words, {
      yPercent: 120, rotate: 6, duration: 1.1, ease: 'expo.out', stagger: 0.035,
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });
  q('[data-reveal="chars"]').forEach((el) => {
    if (el.closest('[data-intro]')) return;
    const split = SplitText.create(el, { type: 'chars,words', mask: 'chars' });
    gsap.from(split.chars, {
      yPercent: 105, duration: 1.3, ease: 'expo.out', stagger: { each: 0.025, from: 'start' },
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  });
  // dim → ink as you read: paragraph lights up word by word with scroll
  q('[data-reveal="read"]').forEach((el) => {
    const split = SplitText.create(el, { type: 'words' });
    gsap.fromTo(split.words, { opacity: 0.14 }, {
      opacity: 1, ease: 'none', stagger: 0.05,
      scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true },
    });
  });
  q('[data-reveal="up"]').forEach((el) => {
    gsap.fromTo(el, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1.3, ease: 'expo.out', delay: +(el.dataset.delay || 0), scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
  });
  q('[data-reveal="fade"]').forEach((el) => {
    gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 1.4, ease: 'power2.out', delay: +(el.dataset.delay || 0), scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
  });
  // staggered groups
  q('[data-stagger]').forEach((el) => {
    gsap.fromTo(el.children, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: +(el.dataset.stagger || 0.08), scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });
}

/* ───────────────────────── Image reveals (several styles) ───────────────────────── */
function initMedia() {
  q('[data-reveal="clip"]').forEach((el) => {
    const img = el.querySelector('img');
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0% round 4px)' }, { clipPath: 'inset(0% 0% 0% 0% round 4px)', duration: 1.5, ease: 'expo.inOut' });
    if (img) tl.fromTo(img, { scale: 1.35 }, { scale: 1, duration: 2, ease: 'expo.out' }, 0.1);
  });
  q('[data-reveal="wipe"]').forEach((el) => {
    const img = el.querySelector('img');
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
    tl.fromTo(el, { clipPath: 'inset(0% 100% 0% 0% round 4px)' }, { clipPath: 'inset(0% 0% 0% 0% round 4px)', duration: 1.4, ease: 'expo.inOut' });
    if (img) tl.fromTo(img, { scale: 1.25, xPercent: -8 }, { scale: 1, xPercent: 0, duration: 1.8, ease: 'expo.out' }, 0);
  });
  q('[data-reveal="iris"]').forEach((el) => {
    gsap.fromTo(el, { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)', duration: 1.8, ease: 'expo.inOut', scrollTrigger: { trigger: el, start: 'top 80%', once: true } });
  });
  q('[data-reveal="blinds"]').forEach((el) => {
    const b = document.createElement('div'); b.className = 'blinds';
    const n = +(el.dataset.blinds || 7);
    b.innerHTML = '<i></i>'.repeat(n); el.appendChild(b);
    gsap.to(b.children, { scaleY: 0, duration: 1.1, ease: 'expo.inOut', stagger: 0.07, scrollTrigger: { trigger: el, start: 'top 82%', once: true }, onComplete: () => b.remove() });
    const img = el.querySelector('img');
    if (img) gsap.fromTo(img, { scale: 1.2 }, { scale: 1, duration: 2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 82%', once: true } });
  });
  q('[data-reveal="pixels"]').forEach((el) => {
    const p = document.createElement('div'); p.className = 'pixels';
    const r = el.getBoundingClientRect();
    const cols = 12, rows = Math.max(4, Math.round((cols * r.height) / Math.max(1, r.width)));
    p.style.gridTemplateColumns = `repeat(${cols}, 1fr)`; p.style.gridTemplateRows = `repeat(${rows}, 1fr)`;
    p.innerHTML = '<i></i>'.repeat(cols * rows); el.appendChild(p);
    gsap.to(p.children, { opacity: 0, duration: 0.05, stagger: { each: 0.012, from: 'random' }, scrollTrigger: { trigger: el, start: 'top 80%', once: true }, onComplete: () => p.remove() });
  });
  // image inside a frame drifts slower than the page
  q('[data-parallax-img]').forEach((el) => {
    const img = el.querySelector('img');
    if (!img || reduced) return;
    const amt = +(el.dataset.parallaxImg || 12);
    gsap.set(img, { height: `${100 + amt * 2}%`, top: `-${amt}%` });
    gsap.fromTo(img, { yPercent: -amt / 2 }, { yPercent: amt / 2, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  q('[data-parallax]').forEach((el) => {
    if (reduced) return;
    const s = +(el.dataset.parallax || 0.15);
    gsap.fromTo(el, { y: () => window.innerHeight * s * -0.5 }, { y: () => window.innerHeight * s * 0.5, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true } });
  });
}

/* ───────────────────────── Sections that grow / shrink with scroll ───────────────────────── */
function initExpand() {
  q('[data-expand]').forEach((el) => {
    gsap.fromTo(el, { clipPath: 'inset(9% 7% 9% 7% round 12px)' }, {
      clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 15%', scrub: true },
    });
    const inner = el.querySelector('[data-expand-inner]');
    if (inner) gsap.fromTo(inner, { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top top', scrub: true } });
  });
  q('[data-shrink]').forEach((el) => {
    gsap.to(el, { clipPath: 'inset(6% 5% 6% 5% round 12px)', ease: 'none', scrollTrigger: { trigger: el, start: 'bottom 90%', end: 'bottom 10%', scrub: true } });
  });
}

/* ───────────────────────── Stacking cards ───────────────────────── */
function initStack() {
  q('.stack').forEach((stack) => {
    const cards = q('.stack__card', stack);
    cards.forEach((card, i) => {
      if (i === cards.length - 1) return;
      gsap.to(card, {
        scale: 0.9 + i * 0.015, filter: 'brightness(0.55) blur(1px)', ease: 'none',
        scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 12%', scrub: true },
      });
    });
  });
}

/* ───────────────────────── Horizontal pinned galleries ───────────────────────── */
function initHScroll() {
  q('[data-hscroll]').forEach((sec) => {
    const track = sec.querySelector('.hs__track');
    if (!track) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 761px)', () => {
      const dist = () => track.scrollWidth - window.innerWidth;
      const tw = gsap.to(track, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 },
      });
      // cards lean with scroll speed
      const items = q('.hs__item', track);
      const setters = items.map((it) => gsap.quickTo(it, 'skewX', { duration: 0.6, ease: 'power3.out' }));
      const tick = () => { const s = gsap.utils.clamp(-6, 6, -scroll.v * 0.25); setters.forEach((f) => f(s)); };
      gsap.ticker.add(tick);
      // each card's image counter-moves inside its frame
      items.forEach((it) => {
        const img = it.querySelector('img');
        if (img) gsap.fromTo(img, { xPercent: -8, scale: 1.18 }, { xPercent: 8, scale: 1.18, ease: 'none', scrollTrigger: { trigger: it, containerAnimation: tw, start: 'left right', end: 'right left', scrub: true } });
      });
      return () => gsap.ticker.remove(tick);
    });
  });
}

/* ───────────────────────── Marquees ───────────────────────── */
export function makeMarquee(el) {
  const track = el.querySelector('.marquee__track');
  if (!track || track.dataset.ready) return;
  track.dataset.ready = '1';
  const unit = track.innerHTML;
  const w0 = track.scrollWidth || 1;
  const need = Math.ceil((window.innerWidth * 2.2) / w0) + 1;
  track.innerHTML = unit.repeat(Math.max(2, need));
  const speed = +(el.dataset.speed || 60) * (el.dataset.dir === 'right' ? -1 : 1);
  let x = 0;
  const unitW = w0;
  const tick = (t, dt) => {
    if (el.dataset.paused) return;
    const boost = 1 + Math.min(4, Math.abs(scroll.v) * 0.08);
    x -= (speed * boost * (dt || 16)) / 1000 * (scroll.dir < 0 && el.dataset.follow ? -1 : 1);
    if (x <= -unitW) x += unitW;
    if (x > 0) x -= unitW;
    track.style.transform = `translate3d(${x}px,0,0)`;
  };
  gsap.ticker.add(tick);
  return () => gsap.ticker.remove(tick);
}
function initMarquees() { q('.marquee').forEach((m) => { if (!m.closest('.row__band')) makeMarquee(m); }); }

/* ───────────────────────── Counters ───────────────────────── */
function initCounters() {
  q('[data-count]').forEach((el) => {
    const end = parseFloat(el.dataset.count);
    const dec = (el.dataset.count.split('.')[1] || '').length;
    const fmt = (v) => (dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US'));
    const o = { v: 0 };
    el.textContent = fmt(0);
    gsap.to(o, { v: end, duration: 2.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true }, onUpdate: () => (el.textContent = fmt(o.v)) });
  });
}

/* ───────────────────────── Tilt and magnetic ───────────────────────── */
function initTilt() {
  if (touch) return;
  q('[data-tilt]').forEach((el) => {
    const amt = +(el.dataset.tilt || 8);
    const rx = gsap.quickTo(el, 'rotationX', { duration: 0.8, ease: 'power3.out' });
    const ry = gsap.quickTo(el, 'rotationY', { duration: 0.8, ease: 'power3.out' });
    gsap.set(el, { transformPerspective: 900 });
    if (!el.querySelector('.card__glare')) { const g = document.createElement('span'); g.className = 'card__glare'; el.appendChild(g); }
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      ry((x - 0.5) * amt * 2); rx(-(y - 0.5) * amt * 2);
      el.style.setProperty('--gx', x * 100 + '%'); el.style.setProperty('--gy', y * 100 + '%');
    });
    el.addEventListener('pointerleave', () => { rx(0); ry(0); });
  });
}
function initMagnetic() {
  if (touch) return;
  q('[data-magnetic]').forEach((el) => {
    const s = +(el.dataset.magnetic || 0.3);
    const xTo = gsap.quickTo(el, 'x', { duration: 0.9, ease: 'elastic.out(1, 0.4)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.9, ease: 'elastic.out(1, 0.4)' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * s); yTo((e.clientY - (r.top + r.height / 2)) * s);
    });
    el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
  });
}

/* ───────────────────────── Rows: hover becomes a scrolling band ───────────────────────── */
function initRows() {
  q('.row').forEach((row) => {
    const title = row.querySelector('.row__t, .menu__t')?.textContent.trim() || row.textContent.trim();
    const extra = row.dataset.marquee || [...row.querySelectorAll('.row__tags span')].map((s) => s.textContent.trim()).join(' · ');
    const band = document.createElement('span');
    band.className = 'row__band'; band.setAttribute('aria-hidden', 'true');
    const piece = `<span>${title}<b>●</b>${extra ? extra + '<b>●</b>' : ''}</span>`;
    band.innerHTML = `<span class="marquee" data-speed="${row.closest('.rows--menu') ? 70 : 110}"><span class="marquee__track">${piece.repeat(3)}</span></span>`;
    row.appendChild(band);
    let started = false;
    row.addEventListener('pointerenter', (e) => {
      if (!started) { makeMarquee(band.querySelector('.marquee')); started = true; }
      const r = row.getBoundingClientRect();
      const fromTop = e.clientY - r.top < r.height / 2;
      gsap.killTweensOf(band);
      gsap.fromTo(band, { clipPath: fromTop ? 'inset(0% 0% 100% 0%)' : 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, ease: 'expo.out' });
    });
    row.addEventListener('pointerleave', (e) => {
      const r = row.getBoundingClientRect();
      const toTop = e.clientY - r.top < r.height / 2;
      gsap.killTweensOf(band);
      gsap.to(band, { clipPath: toTop ? 'inset(0% 0% 100% 0%)' : 'inset(100% 0% 0% 0%)', duration: 0.45, ease: 'expo.out' });
    });
  });

  // floating preview images for lists that have them
  q('.rows[data-preview]').forEach((list) => {
    if (touch) return;
    const box = document.createElement('div');
    box.className = 'preview'; box.setAttribute('aria-hidden', 'true');
    document.body.appendChild(box);
    const rows = q('.row', list);
    const imgs = rows.map((r) => { const im = r.querySelector('.row__img img'); if (im) { box.appendChild(im); im.loading = 'eager'; } return im; });
    let x = 0, y = 0, on = false, rot = 0;
    const tick = () => {
      if (!on && !box.classList.contains('is-on')) return;
      const tx = pointer.x + 30, ty = pointer.y - box.offsetHeight / 2;
      const dx = tx - x;
      x += dx * 0.14; y += (ty - y) * 0.14;
      rot += (gsap.utils.clamp(-12, 12, dx * 0.08) - rot) * 0.1;
      box.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rot}deg)`;
    };
    gsap.ticker.add(tick);
    rows.forEach((r, i) => {
      r.addEventListener('pointerenter', () => {
        if (!on) { x = pointer.x + 30; y = pointer.y - box.offsetHeight / 2; }
        on = true; box.classList.add('is-on');
        imgs.forEach((im, j) => im && im.classList.toggle('is-on', j === i));
      });
    });
    list.addEventListener('pointerleave', () => { on = false; box.classList.remove('is-on'); });
  });
}

/* ───────────────────────── Accordion ───────────────────────── */
function initAccordion() {
  q('.acc').forEach((acc) => {
    const single = acc.hasAttribute('data-single');
    q('.acc__item', acc).forEach((item) => {
      const head = item.querySelector('.acc__head'), body = item.querySelector('.acc__body');
      head.setAttribute('aria-expanded', 'false');
      const set = (open) => {
        item.classList.toggle('is-open', open);
        head.setAttribute('aria-expanded', String(open));
        gsap.to(body, { height: open ? 'auto' : 0, duration: open ? 0.9 : 0.6, ease: 'expo.out', onComplete: () => ScrollTrigger.refresh() });
        if (open) gsap.fromTo(body.querySelector('.acc__inner'), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'expo.out', delay: 0.05 });
        open ? sound.ui.open() : sound.ui.close();
      };
      head.addEventListener('click', () => {
        const open = !item.classList.contains('is-open');
        if (single && open) q('.acc__item.is-open', acc).forEach((o) => { if (o !== item) { o.classList.remove('is-open'); o.querySelector('.acc__head').setAttribute('aria-expanded', 'false'); gsap.to(o.querySelector('.acc__body'), { height: 0, duration: 0.6, ease: 'expo.out' }); } });
        set(open);
      });
      if (item.hasAttribute('data-open')) { item.classList.add('is-open'); gsap.set(body, { height: 'auto' }); head.setAttribute('aria-expanded', 'true'); }
    });
  });
}

/* ───────────────────────── Expanding panels (horizontal accordion) ───────────────────────── */
function initPanels() {
  q('.panels').forEach((wrap) => {
    const panels = q('.panel', wrap);
    const activate = (p) => { panels.forEach((x) => x.classList.toggle('is-active', x === p)); };
    panels.forEach((p, i) => {
      p.addEventListener('pointerenter', () => { if (!touch) { activate(p); } });
      p.addEventListener('click', () => activate(p));
      p.addEventListener('focusin', () => activate(p));
    });
  });
}

/* ───────────────────────── Velocity skew for big type ───────────────────────── */
function initSkew() {
  const els = q('[data-skew]');
  if (!els.length || reduced) return;
  const setters = els.map((el) => gsap.quickTo(el, 'skewY', { duration: 0.5, ease: 'power3.out' }));
  gsap.ticker.add(() => { const s = gsap.utils.clamp(-4, 4, scroll.v * 0.12); setters.forEach((f) => f(s)); });
}

/* ───────────────────────── Images that follow the pointer slightly ───────────────────────── */
function initFollow() {
  if (touch) return;
  q('[data-follow]').forEach((el) => {
    const s = +(el.dataset.follow || 20);
    const xTo = gsap.quickTo(el, 'x', { duration: 1.4, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 1.4, ease: 'power3.out' });
    window.addEventListener('pointermove', () => { xTo(pointer.nx * s); yTo(pointer.ny * s); }, { passive: true });
  });
}

/* ───────────────────────── Section sound cues ───────────────────────── */
function initSectionCues() {
  q('[data-cue]').forEach((el, i) => {
    ScrollTrigger.create({ trigger: el, start: 'top 60%', once: true, onEnter: () => sound.ui.reveal(i) });
  });
}

export function initEffects() {
  initScramble();
  initText();
  initMedia();
  initExpand();
  initStack();
  initHScroll();
  initMarquees();
  initCounters();
  initTilt();
  initMagnetic();
  initRows();
  initAccordion();
  initPanels();
  initSkew();
  initFollow();
  initSectionCues();
}
