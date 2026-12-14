import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);
ScrollTrigger.config({ ignoreMobileResize: true }); // the phone URL bar showing or hiding must not refresh and jump
gsap.config({ force3D: true });

export { gsap, ScrollTrigger, SplitText };

export const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const touch = window.matchMedia('(hover: none), (pointer: coarse)').matches;

export let lenis = null;
export const scroll = { y: 0, v: 0, dir: 1 };

export function initScroll() {
  lenis = window.__lenis = new Lenis({
    duration: 1.25,
    easing: (t) => 1 - Math.pow(1 - t, 4),   // ease-out quart: quick start, long soft landing
    smoothWheel: !reduced,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.4,
  });
  lenis.on('scroll', (e) => {
    scroll.y = e.scroll; scroll.v = e.velocity; scroll.dir = e.direction || scroll.dir;
    ScrollTrigger.update();
  });
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  document.querySelectorAll('[data-scroll-top]').forEach((b) => b.addEventListener('click', () => lenis.scrollTo(0, { duration: 2.2 })));
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    a.addEventListener('click', (e) => { const t = document.querySelector(id); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -40 }); } });
  });
  return lenis;
}

export function initClock() {
  const els = document.querySelectorAll('.js-clock');
  if (!els.length) return;
  const fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', hour: '2-digit', minute: '2-digit', hour12: false });
  const tick = () => { const s = fmt.format(new Date()); els.forEach((e) => (e.textContent = s)); };
  tick(); setInterval(tick, 15000);
}
