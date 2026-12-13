import { sound } from './engine.js';

/*
 * Type to play. Letters are notes (bottom row low, top row high),
 * 1–0 switch instruments, ↑↓ shift octave, ←→ change the echo.
 */

const ROWS = ['zxcvbnm', 'asdfghjkl', 'qwertyuiop'];
const KEYMAP = {};
ROWS.forEach((row, r) => [...row].forEach((k, i) => { KEYMAP[k] = r * 7 + i; }));
const PENTA = [0, 3, 5, 7, 10];
const degree = (n) => PENTA[n % 5] + Math.floor(n / 5) * 12;

const INSTRUMENTS = [
  { name: 'Rhodes', play: (f, t, o) => fm(f, t, o, { ratio: 1, index: 2.4, dur: 1.6, vol: 0.28 }) },
  { name: 'Glass bell', play: (f, t, o) => fm(f * 2, t, o, { ratio: 3.51, index: 3, dur: 2.4, vol: 0.18 }) },
  { name: 'Nylon pluck', play: (f, t, o) => pluck(f, t, o) },
  { name: 'Sub bass', play: (f, t, o) => sub(f / 2, t, o) },
  { name: 'Square lead', play: (f, t, o) => lead(f, t, o, 'square') },
  { name: 'Choir pad', play: (f, t, o) => choir(f, t, o) },
  { name: 'Marimba', play: (f, t, o) => marimba(f, t, o) },
  { name: 'Drum kit', play: (f, t, o, n) => drum(n, t, o) },
  { name: 'Vinyl scratch', play: (f, t, o, n) => scratch(n, t, o) },
  { name: 'Brass stab', play: (f, t, o) => lead(f, t, o, 'sawtooth', true) },
];

let ctx, out, delay, fb, wet;
let inst = 0, octave = 0, echo = 0.28;

function chain() {
  if (out) return;
  ctx = sound.ctx;
  out = ctx.createGain(); out.gain.value = 0.9;
  delay = ctx.createDelay(2); delay.delayTime.value = 0.33;
  fb = ctx.createGain(); fb.gain.value = echo;
  wet = ctx.createGain(); wet.gain.value = 0.5;
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3200;
  out.connect(sound.bus); out.connect(sound.verb);
  out.connect(delay); delay.connect(lp); lp.connect(fb); fb.connect(delay); lp.connect(wet); wet.connect(sound.bus);
}

function adsr(g, t, a, peak, d, sustain = 0.0001, r = 0.2) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + a);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0001, sustain), t + a + d);
  if (sustain > 0.0001) g.gain.exponentialRampToValueAtTime(0.0001, t + a + d + r);
}

function fm(f, t, o, { ratio, index, dur, vol }) {
  const c = ctx.createOscillator(); c.frequency.value = f;
  const m = ctx.createOscillator(); m.frequency.value = f * ratio;
  const mg = ctx.createGain(); mg.gain.setValueAtTime(f * index, t); mg.gain.exponentialRampToValueAtTime(f * 0.05, t + dur * 0.6);
  const g = ctx.createGain();
  m.connect(mg); mg.connect(c.frequency); c.connect(g); g.connect(o);
  adsr(g, t, 0.004, vol, dur);
  c.start(t); m.start(t); c.stop(t + dur + 0.1); m.stop(t + dur + 0.1);
}
function pluck(f, t, o) {
  const c = ctx.createOscillator(); c.type = 'triangle'; c.frequency.value = f;
  const c2 = ctx.createOscillator(); c2.type = 'sawtooth'; c2.frequency.value = f * 1.002;
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 2;
  lp.frequency.setValueAtTime(f * 12, t); lp.frequency.exponentialRampToValueAtTime(f * 1.2, t + 0.5);
  const g = ctx.createGain(); const g2 = ctx.createGain(); g2.gain.value = 0.25;
  c.connect(lp); c2.connect(g2); g2.connect(lp); lp.connect(g); g.connect(o);
  adsr(g, t, 0.002, 0.32, 0.9);
  c.start(t); c2.start(t); c.stop(t + 1); c2.stop(t + 1);
}
function sub(f, t, o) {
  const c = ctx.createOscillator(); c.frequency.value = f;
  const ws = ctx.createWaveShaper(); const curve = new Float32Array(256);
  for (let i = 0; i < 256; i++) { const x = i / 128 - 1; curve[i] = Math.tanh(x * 2.5); } ws.curve = curve;
  const g = ctx.createGain();
  c.frequency.setValueAtTime(f * 1.5, t); c.frequency.exponentialRampToValueAtTime(f, t + 0.06);
  c.connect(ws); ws.connect(g); g.connect(o);
  adsr(g, t, 0.005, 0.4, 0.8);
  c.start(t); c.stop(t + 0.9);
}
function lead(f, t, o, type, brass) {
  const g = ctx.createGain(); const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = brass ? 1 : 6;
  lp.frequency.setValueAtTime(brass ? 400 : f * 8, t); lp.frequency.exponentialRampToValueAtTime(brass ? 3800 : f * 2, t + (brass ? 0.08 : 0.4));
  lp.frequency.exponentialRampToValueAtTime(brass ? 900 : f * 1.5, t + 0.6);
  for (const d of brass ? [-8, 0, 9] : [0, 7]) {
    const c = ctx.createOscillator(); c.type = type; c.frequency.value = f; c.detune.value = d;
    c.connect(lp); c.start(t); c.stop(t + 0.8);
  }
  lp.connect(g); g.connect(o);
  adsr(g, t, brass ? 0.03 : 0.005, brass ? 0.16 : 0.12, 0.7);
}
function choir(f, t, o) {
  const g = ctx.createGain();
  const vowels = [[700, 1220, 2600], [400, 1700, 2500], [500, 900, 2400]];
  const v = vowels[Math.floor(Math.random() * vowels.length)];
  const sum = ctx.createGain(); sum.gain.value = 0.6;
  for (const d of [-12, 0, 11]) {
    const c = ctx.createOscillator(); c.type = 'sawtooth'; c.frequency.value = f; c.detune.value = d;
    const vib = ctx.createOscillator(); vib.frequency.value = 5.2; const vg = ctx.createGain(); vg.gain.value = 4;
    vib.connect(vg); vg.connect(c.detune); vib.start(t); vib.stop(t + 2.6);
    c.connect(sum); c.start(t); c.stop(t + 2.6);
  }
  for (const fr of v) {
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = fr; bp.Q.value = 9;
    sum.connect(bp); bp.connect(g);
  }
  g.connect(o);
  adsr(g, t, 0.35, 0.5, 2.0);
}
function marimba(f, t, o) {
  for (const [mul, vol, dur] of [[1, 0.3, 0.6], [4, 0.08, 0.12], [10, 0.03, 0.05]]) {
    const c = ctx.createOscillator(); c.frequency.value = f * mul; const g = ctx.createGain();
    c.connect(g); g.connect(o); adsr(g, t, 0.002, vol, dur); c.start(t); c.stop(t + dur + 0.05);
  }
}
function drum(n, t, o) {
  const kind = n % 4;
  if (kind === 0) { // kick
    const c = ctx.createOscillator(); const g = ctx.createGain();
    c.frequency.setValueAtTime(150, t); c.frequency.exponentialRampToValueAtTime(42, t + 0.12);
    c.connect(g); g.connect(o); adsr(g, t, 0.002, 0.8, 0.4); c.start(t); c.stop(t + 0.5);
  } else if (kind === 1) { // snare
    sound.burst({ freq: 1800, q: 0.6, dur: 0.18, vol: 0.4, out: o, type: 'highpass' });
    const c = ctx.createOscillator(); c.frequency.value = 190; const g = ctx.createGain();
    c.connect(g); g.connect(o); adsr(g, t, 0.002, 0.3, 0.1); c.start(t); c.stop(t + 0.15);
  } else if (kind === 2) { // hat
    sound.burst({ freq: 8000, q: 0.8, dur: 0.05, vol: 0.25, out: o, type: 'highpass' });
  } else { // tom
    const c = ctx.createOscillator(); const g = ctx.createGain();
    const f0 = 90 + (n % 7) * 18; c.frequency.setValueAtTime(f0 * 1.6, t); c.frequency.exponentialRampToValueAtTime(f0, t + 0.1);
    c.connect(g); g.connect(o); adsr(g, t, 0.002, 0.5, 0.35); c.start(t); c.stop(t + 0.4);
  }
}
function scratch(n, t, o) {
  const up = n % 2 === 0;
  sound.burst({ freq: up ? 300 : 2400, sweepTo: up ? 2600 : 260, q: 5, dur: 0.16 + (n % 3) * 0.05, vol: 0.4, out: o });
}

let hud, keyEl, instEl, helpEl, hideT, splashPool = [], splashI = 0;

function showHud(text, sub) {
  if (!hud) return;
  keyEl.textContent = text;
  instEl.textContent = sub || INSTRUMENTS[inst].name;
  hud.classList.add('is-on');
  clearTimeout(hideT);
  hideT = setTimeout(() => hud.classList.remove('is-on'), 1800);
}

function splash(ch) {
  if (!splashPool.length) {
    for (let i = 0; i < 8; i++) {
      const s = document.createElement('span');
      s.className = 'splash'; s.setAttribute('aria-hidden', 'true');
      document.body.appendChild(s); splashPool.push(s);
    }
  }
  const s = splashPool[splashI++ % splashPool.length];
  s.textContent = ch.toUpperCase();
  s.style.left = 10 + Math.random() * 75 + 'vw';
  s.style.top = 10 + Math.random() * 60 + 'vh';
  s.classList.remove('is-on'); void s.offsetWidth; s.classList.add('is-on');
}

export function initInstrument() {
  hud = document.querySelector('.hud');
  if (!hud) return;
  keyEl = hud.querySelector('.hud__key'); instEl = hud.querySelector('.hud__inst'); helpEl = hud.querySelector('.hud__help');

  window.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.target.isContentEditable) return;
    const k = e.key.toLowerCase();
    const isNote = k in KEYMAP;
    const isNum = /^[0-9]$/.test(k);
    const isArrow = ['arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k);
    if (!isNote && !isNum && !isArrow) return;
    if (!sound.enabled) {
      if (isNote) showHud(k.toUpperCase(), 'Sound is off. Press ♪ in the menu to play.');
      return;
    }
    chain();
    if (isNum) {
      inst = (parseInt(k, 10) + 9) % 10;
      showHud(k, INSTRUMENTS[inst].name);
      INSTRUMENTS[inst].play(sound.midiHz(12), ctx.currentTime, out, 0);
      return;
    }
    if (isArrow) {
      e.preventDefault();
      if (k === 'arrowup') octave = Math.min(2, octave + 1);
      if (k === 'arrowdown') octave = Math.max(-2, octave - 1);
      if (k === 'arrowright') echo = Math.min(0.75, echo + 0.12);
      if (k === 'arrowleft') echo = Math.max(0, echo - 0.12);
      fb.gain.setTargetAtTime(echo, ctx.currentTime, 0.05);
      wet.gain.setTargetAtTime(echo > 0 ? 0.5 : 0, ctx.currentTime, 0.05);
      const sym = { arrowup: '↑', arrowdown: '↓', arrowleft: '←', arrowright: '→' }[k];
      showHud(sym, `Octave ${octave >= 0 ? '+' : ''}${octave} · Echo ${Math.round((echo / 0.75) * 100)}%`);
      return;
    }
    const n = KEYMAP[k];
    const f = sound.midiHz(degree(n) - 12 + octave * 12);
    INSTRUMENTS[inst].play(f, ctx.currentTime + 0.005, out, n);
    showHud(k.toUpperCase());
    splash(k);
    window.dispatchEvent(new CustomEvent('fl:note', { detail: { n, f } }));
  });
}
