import './css/fonts.css';
import './css/base.css';
import './css/components.css';
import './css/pages.css';

import { initScroll, initClock, gsap } from './js/core.js';
import { initLoader, initTransitions, initCursor, initMenu, initUiSounds } from './js/chrome.js';
import { initEffects } from './js/effects.js';
import { prepareIntro, playIntro } from './js/intro.js';
import { initInstrument } from './js/sound/instrument.js';
import { initPlayers } from './js/sound/players.js';
import { initFooter } from './js/footer.js';
import { initAscii, renderAscii } from './js/three/ascii.js';
import { initPage } from './js/pages.js';

// Each part starts on its own, so one failure can't freeze the page behind the loader.
const safe = (name, fn) => { try { fn(); } catch (err) { console.error(`[saltline] ${name} failed`, err); } };
safe('initScroll', initScroll);
safe('initClock', initClock);
safe('initCursor', initCursor);
safe('initMenu', initMenu);
safe('initTransitions', initTransitions);
safe('initUiSounds', initUiSounds);
safe('initInstrument', initInstrument);
safe('prepareIntro', prepareIntro);
safe('initEffects', initEffects);
safe('initPlayers', initPlayers);
safe('initFooter', initFooter);
safe('initPage', initPage);
safe('initAscii', initAscii);
const drawAscii = (...a) => { try { renderAscii(...a); } catch (err) { console.error(err); gsap.ticker.remove(drawAscii); } };
gsap.ticker.add(drawAscii);
initLoader((first) => safe('intro', () => playIntro(first)));
