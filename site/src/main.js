import './css/fonts.css';
import './css/base.css';
import './css/components.css';
import './css/pages.css';

import { initScroll, initClock, gsap } from './js/core.js';
import { initLoader, initTransitions, initCursor, initMenu, initUiSounds, initScrollbar } from './js/chrome.js';
import { initEffects } from './js/effects.js';
import { prepareIntro, playIntro } from './js/intro.js';
import { initInstrument } from './js/sound/instrument.js';
import { initPlayers } from './js/sound/players.js';
import { initFooter } from './js/footer.js';
import { initPage } from './js/pages.js';
import { initButtons, initTheme, initDither, initHalftone, initCursorParallax, initScrollParallax, initKinetic, initPillMarquees, initGallery, initStack, initStoryField } from './js/extras.js';
import { initWarm } from './js/warm.js';
import { initGrid } from './js/grid.js';

// Each part starts on its own, so one failure can't freeze the page behind the loader.
// ?skip=initGrid,initAscii turns parts off, for measuring what each one costs
const skip = new URLSearchParams(location.search).get('skip')?.split(',') || [];
const safe = (name, fn) => { if (skip.includes(name)) return; try { fn(); } catch (err) { console.error(`[saltline] ${name} failed`, err); } };
safe('initScroll', initScroll);
safe('initClock', initClock);
safe('initButtons', initButtons);
safe('initScrollbar', initScrollbar);
safe('initGrid', initGrid);
safe('initCursor', initCursor);
safe('initMenu', initMenu);
safe('initTransitions', initTransitions);
safe('initUiSounds', initUiSounds);
safe('initInstrument', initInstrument);
safe('prepareIntro', prepareIntro);
safe('initGallery', initGallery);
safe('initHalftone', initHalftone);
safe('initEffects', initEffects);
safe('initTheme', initTheme);
safe('initDither', initDither);
safe('initCursorParallax', initCursorParallax);
safe('initScrollParallax', initScrollParallax);
safe('initKinetic', initKinetic);
safe('initPillMarquees', initPillMarquees);
safe('initPlayers', initPlayers);
safe('initFooter', initFooter);
safe('initPage', initPage);
safe('initStack', initStack);
safe('initStoryField', initStoryField);
// three.js is two thirds of the script, so it arrives as its own file: the loader, scroll and text
// start as soon as the small main file is in, while the ASCII objects follow a moment later
if (document.querySelector('[data-ascii]') && !skip.includes('initAscii')) {
  import('./js/three/ascii.js').then(({ initAscii, renderAscii }) => {
    safe('initAscii', initAscii);
    const drawAscii = (...a) => { try { renderAscii(...a); } catch (err) { console.error(err); gsap.ticker.remove(drawAscii); } };
    gsap.ticker.add(drawAscii, false, true); // first in the frame: its layout reads come before any scroll writes
  }).catch((err) => console.error('[saltline] 3D objects failed to load', err));
}
initLoader((first) => safe('intro', () => playIntro(first)));
safe('initWarm', initWarm); // after the loader has counted its own images

// photo cache for repeat visits (public/sw.js); top level only, so previews in frames stay clean
addEventListener('load', () => {
  try {
    const okHost = location.protocol === 'https:' || location.hostname === 'localhost';
    if ('serviceWorker' in navigator && okHost && window.top === window && !skip.includes('sw')) {
      navigator.serviceWorker.register(import.meta.env.BASE_URL + 'sw.js').catch(() => {});
    }
  } catch (err) { /* storage blocked: the site works the same without it */ }
}, { once: true });
