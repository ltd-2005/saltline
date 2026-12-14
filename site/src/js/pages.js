import { lowPower } from './perf.js';
import { gsap, ScrollTrigger, reduced } from './core.js';
import { scramble } from './effects.js';
import { sound } from './sound/engine.js';

const q = (s, r = document) => [...r.querySelectorAll(s)];

/* Home: hero scroll-out */
function heroScroll() {
  const hero = document.querySelector('.hero');
  if (!hero || reduced) return;
  const tl = gsap.timeline({ scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
  tl.to(hero.querySelector('.hero__bg'), { yPercent: 22, scale: 1.08, ease: 'none' }, 0)
    .to(hero.querySelector('.hero__title'), { yPercent: -30, scale: 0.92, opacity: 0.2, ease: 'none' }, 0)
    .to(hero.querySelector('.hero__obj'), { yPercent: -45, ease: 'none' }, 0)
    .to(hero.querySelectorAll('.hero__meta, .hero__top'), { opacity: 0, y: -40, ease: 'none' }, 0);
}

/* Home: the showcase object changes as you read */
function showcase() {
  const sec = document.querySelector('.showcase');
  if (!sec) return;
  const objs = q('.showcase__obj', sec), steps = q('.showcase__step', sec), dots = q('.showcase__dots i', sec);
  let cur = 0;
  const set = (i) => {
    if (i === cur) return;
    const prev = steps[cur]; cur = i;
    objs.forEach((o, j) => o.classList.toggle('is-on', j === i));
    steps.forEach((s, j) => s.classList.toggle('is-on', j === i));
    gsap.fromTo(steps[i].children, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'expo.out', stagger: 0.06 });
    if (prev) gsap.set(prev.children, { clearProps: 'all' });
    const num = steps[i].querySelector('.showcase__num span') || steps[i].querySelector('.showcase__num');
    if (num && !num.dataset.count) scramble(num, { duration: 0.7 });
    sound.ui.reveal(i + 2);
  };
  ScrollTrigger.create({
    trigger: sec, start: 'top top', end: 'bottom bottom',
    onUpdate: (st) => {
      const p = st.progress * steps.length;
      set(Math.min(steps.length - 1, Math.floor(p)));
      dots.forEach((d, j) => d.style.setProperty('--p', gsap.utils.clamp(0, 1, p - j)));
    },
  });
  gsap.set(steps[0].children, { opacity: 1 });
}

/* Home: quotes */
function voices() {
  const wrap = document.querySelector('.voices__quotes');
  if (!wrap) return;
  const items = q('.voice', wrap), count = wrap.querySelector('.voices__count b');
  let i = 0, timer;
  const go = (n) => {
    const old = items[i];
    i = (n + items.length) % items.length;
    const nu = items[i];
    gsap.to(old, { opacity: 0, y: -30, ...(lowPower ? {} : { filter: 'blur(8px)' }), duration: 0.6, ease: 'power3.in', onComplete: () => old.classList.remove('is-on') });
    nu.classList.add('is-on');
    gsap.fromTo(nu, { opacity: 0, y: 40, ...(lowPower ? {} : { filter: 'blur(10px)' }) }, { opacity: 1, y: 0, ...(lowPower ? {} : { filter: 'blur(0px)' }), duration: 1.1, ease: 'expo.out', delay: 0.4 });
    count.textContent = String(i + 1).padStart(2, '0');
    restart();
  };
  const restart = () => { clearInterval(timer); timer = setInterval(() => go(i + 1), 7000); };
  q('.voices__btn', wrap).forEach((b) => b.addEventListener('click', () => go(i + +b.dataset.dir)));
  ScrollTrigger.create({ trigger: wrap, start: 'top 80%', end: 'bottom top', onEnter: restart, onLeave: () => clearInterval(timer), onEnterBack: restart, onLeaveBack: () => clearInterval(timer) });
}

/* Story: timeline progress line */
function timeline() {
  const line = document.querySelector('.timeline__line i');
  if (!line) return;
  gsap.to(line, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.timeline', start: 'top 60%', end: 'bottom 60%', scrub: true } });
  q('.tl-item').forEach((it, i) => ScrollTrigger.create({ trigger: it, start: 'top 60%', once: true, onEnter: () => sound.ui.reveal(i) }));
}

/* Gear and Works: filter chips */
function filters() {
  q('[data-filter-group]').forEach((group) => {
    const target = document.querySelector(group.dataset.filterGroup);
    if (!target) return;
    const items = q('[data-cat]', target);
    group.querySelectorAll('.chip').forEach((chip) => {
      const cat = chip.dataset.filter;
      const n = cat === 'all' ? items.length : items.filter((it) => it.dataset.cat.split(' ').includes(cat)).length;
      chip.insertAdjacentHTML('beforeend', `<sup>${n}</sup>`);
      chip.addEventListener('click', () => {
        group.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
        const shown = items.filter((it) => cat === 'all' || it.dataset.cat.split(' ').includes(cat));
        items.forEach((it) => it.classList.toggle('is-hidden', !shown.includes(it)));
        gsap.fromTo(shown, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: 'expo.out', stagger: 0.03 });
        ScrollTrigger.refresh();
      });
    });
  });
}

/* Works: generated covers for records without a photo */
function genCovers() {
  q('.gen-cover').forEach((el, idx) => {
    const c = document.createElement('canvas');
    el.prepend(c);
    const draw = (hover = 0, t = 0) => {
      const r = el.getBoundingClientRect();
      const dpr = Math.min(2, devicePixelRatio || 1);
      c.width = r.width * dpr; c.height = r.height * dpr;
      const x = c.getContext('2d');
      const seed = [...(el.dataset.seed || 'x')].reduce((a, ch) => a + ch.charCodeAt(0), 0);
      const cols = 28, cw = c.width / cols;
      x.fillStyle = idx % 3 === 1 ? '#ff4a14' : '#f3f2ee';
      for (let i = 0; i < cols; i++) {
        const v = Math.abs(Math.sin(i * 0.37 + seed) * Math.cos(i * 0.11 + seed * 0.3 + t)) * (0.55 + hover * 0.35) + 0.04;
        const h = v * c.height * 0.62;
        x.fillRect(i * cw + cw * 0.18, c.height * 0.72 - h, cw * 0.64, h);
      }
    };
    draw();
    let raf, t = 0, h = 0, target = 0;
    const loop = () => { t += 0.03; h += (target - h) * 0.1; draw(h, t); if (Math.abs(target - h) > 0.01 || target) raf = requestAnimationFrame(loop); };
    const card = el.closest('.work') || el;
    card.addEventListener('pointerenter', () => { target = 1; cancelAnimationFrame(raf); loop(); });
    card.addEventListener('pointerleave', () => { target = 0; });
    new ResizeObserver(() => draw(h, t)).observe(el);
  });
}

/* FAQ: live search */
function faqSearch() {
  const input = document.querySelector('.faq-search input');
  if (!input) return;
  const items = q('.acc__item');
  const empty = document.querySelector('.faq-empty');
  input.addEventListener('input', () => {
    const v = input.value.trim().toLowerCase();
    let n = 0;
    items.forEach((it) => { const hit = !v || it.textContent.toLowerCase().includes(v); it.classList.toggle('is-hidden', !hit); if (hit) n++; });
    empty?.classList.toggle('is-on', n === 0);
    ScrollTrigger.refresh();
  });
}

/* Pricing: estimate calculator */
function calculator() {
  const form = document.querySelector('.calc__form');
  if (!form) return;
  const out = document.querySelector('.calc__total span');
  const lines = document.querySelector('.calc__lines');
  const rates = { mix: 650, master: 120, tune: 85, atmos: 900 };
  const val = { songs: 8, mix: true, master: true, tune: false, atmos: false, days: 0 };
  const render = () => {
    let total = 0; const rows = [];
    for (const k of ['mix', 'master', 'tune', 'atmos']) if (val[k]) { const sub = rates[k] * val.songs; total += sub; rows.push([k, sub]); }
    if (val.days) { total += val.days * 1800; rows.push(['days', val.days * 1800]); }
    if (val.songs >= 8 && val.mix && val.master) { const d = Math.round(total * 0.1); total -= d; rows.push(['album', -d]); }
    const names = { mix: 'Mixing', master: 'Mastering', tune: 'Vocal tuning', atmos: 'Atmos mixing', days: 'Room A days', album: 'Album rate, 10% off' };
    lines.innerHTML = rows.map(([k, v]) => `<span class="mono" style="display:flex;justify-content:space-between"><span>${names[k]}</span><span>${v < 0 ? '−' : ''}$${Math.abs(v).toLocaleString('en-US')}</span></span>`).join('');
    const o = { v: parseInt(out.textContent.replace(/\D/g, '')) || 0 };
    gsap.to(o, { v: total, duration: 0.8, ease: 'expo.out', onUpdate: () => (out.textContent = Math.round(o.v).toLocaleString('en-US')) });
  };
  form.querySelectorAll('input[type=range]').forEach((r) => r.addEventListener('input', () => { val[r.name] = +r.value; form.querySelector(`[data-show="${r.name}"]`).textContent = r.value; sound.ui.scrub(r.value / r.max); render(); }));
  form.querySelectorAll('.chip[data-key]').forEach((c) => c.addEventListener('click', () => { const k = c.dataset.key; val[k] = !val[k]; c.setAttribute('aria-pressed', String(val[k])); render(); }));
  render();
}

/* Booking: calendar and a form that confirms in place */
function booking() {
  const book = document.querySelector('.book');
  if (!book) return;
  const cal = book.querySelector('.cal');
  if (cal) {
    const heads = ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d) => `<span class="h">${d}</span>`).join('');
    const full = [1, 2, 3, 8, 9, 10, 14, 15, 16, 17, 22, 23];
    let days = '';
    for (let i = 0; i < 0; i++) days += '<span class="h"></span>';
    for (let d = 1; d <= 28; d++) days += `<span class="${full.includes(d) ? 'full' : 'open'}" data-d="${d}">${d}</span>`;
    cal.innerHTML = heads + days;
    const input = book.querySelector('input[name=date]');
    cal.addEventListener('click', (e) => {
      const s = e.target.closest('.open'); if (!s) return;
      cal.querySelectorAll('.sel').forEach((x) => x.classList.remove('sel'));
      s.classList.add('sel'); input.value = `February ${s.dataset.d}, 2027`; sound.ui.hover(+s.dataset.d);
    });
  }
  book.querySelectorAll('.chip[data-toggle]').forEach((c) => c.addEventListener('click', () => c.setAttribute('aria-pressed', String(c.getAttribute('aria-pressed') !== 'true'))));
  const form = book.querySelector('form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    // No backend yet: connect this to Formspree, Netlify Forms or your own endpoint (see README).
    book.classList.add('is-sent');
    const sent = book.querySelector('.book__sent');
    gsap.fromTo(sent, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out' });
    sound.ui.open();
    window.scrollTo({ top: book.offsetTop - 80 });
    ScrollTrigger.refresh();
  });
}

export function initPage() {
  heroScroll();
  showcase();
  voices();
  timeline();
  filters();
  genCovers();
  faqSearch();
  calculator();
  booking();
}
