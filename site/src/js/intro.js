import { gsap, SplitText, ScrollTrigger } from './core.js';
import { scramble } from './effects.js';
import { lowPower } from './perf.js';

// a full-screen blur is the costliest frame on a phone: low-power devices settle from the zoom alone
const BLUR = 'blur(14px)';

/*
 * Hero intros: every page hero carries [data-intro]. Its big title rises in
 * by character, meta lines resolve out of meter glyphs, the background
 * settles from a slow zoom. Runs once the loader (or page wipe) is gone.
 */
export function prepareIntro() {
  document.querySelectorAll('[data-intro]').forEach((hero) => {
    const title = hero.querySelector('[data-intro-title]');
    if (title) {
      const split = SplitText.create(title, { type: 'chars,words', mask: 'chars' });
      hero._chars = split.chars; hero._split = split;
      gsap.set(split.chars, { yPercent: 110 });
    }
    gsap.set(hero.querySelectorAll('[data-intro-fade]'), { opacity: 0, y: 24 });
    const bg = hero.querySelector('[data-intro-bg]');
    if (bg) gsap.set(bg, lowPower ? { scale: 1.25 } : { scale: 1.25, filter: BLUR });
    hero.querySelectorAll('[data-intro] [data-scramble]').forEach((s) => { s.dataset.text = s.textContent; s.style.visibility = 'hidden'; });
  });
}

export function playIntro(first) {
  document.querySelectorAll('[data-intro]').forEach((hero) => {
    const tl = gsap.timeline({ delay: first ? 0 : 0.25 });
    const bg = hero.querySelector('[data-intro-bg]');
    if (bg) tl.to(bg, { scale: 1, ...(lowPower ? {} : { filter: 'blur(0px)', clearProps: 'filter' }), duration: 2.4, ease: 'expo.out' }, 0);
    if (hero._chars) tl.to(hero._chars, { yPercent: 0, duration: 1.5, ease: 'expo.out', stagger: { each: 0.035, from: 'start' } }, 0.1);
    tl.to(hero.querySelectorAll('[data-intro-fade]'), { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', stagger: 0.08 }, 0.5);
    hero.querySelectorAll('[data-scramble]').forEach((s, i) => {
      tl.add(() => { s.style.visibility = ''; scramble(s, { duration: 1 }); }, 0.45 + i * 0.08);
    });
    tl.add(() => ScrollTrigger.refresh(), 1.6);
    // drop the character masks once the title has landed, so no glyph stays clipped
    if (hero._split) tl.add(() => hero._split.revert(), 2.2);
  });
}
