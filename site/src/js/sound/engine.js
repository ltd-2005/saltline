/*
 * Saltline sound engine. Everything is synthesised with the Web Audio API,
 * so the site ships with no audio files. Sound is off until the visitor
 * opts in (loader button or the ♪ toggle in the pill), and the choice is
 * remembered for the session.
 */

const SCALE = [0, 3, 5, 7, 10, 12, 15, 17, 19, 22, 24]; // A minor pentatonic, two octaves
const BASE = 220; // A3

let ctx = null;
let master, bus, sfx, comp, analyser, timeBuf, verb, verbSend, hissGain;
let enabled = false;
let smoothed = 0;
const listeners = new Set();

function midiHz(semi, base = BASE) { return base * Math.pow(2, semi / 12); }

function makeImpulse(seconds = 2.4, decay = 3) {
  const rate = ctx.sampleRate, len = rate * seconds;
  const buf = ctx.createBuffer(2, len, rate);
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
  }
  return buf;
}

let noiseBuf = null;
function noise() {
  if (!noiseBuf) {
    const len = ctx.sampleRate * 2;
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  }
  const s = ctx.createBufferSource();
  s.buffer = noiseBuf; s.loop = true;
  return s;
}

function ensure() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC({ latencyHint: 'interactive' });
  master = ctx.createGain(); master.gain.value = 0;
  comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -14; comp.ratio.value = 3; comp.attack.value = 0.004; comp.release.value = 0.2;
  analyser = ctx.createAnalyser(); analyser.fftSize = 1024; analyser.smoothingTimeConstant = 0.7;
  timeBuf = new Float32Array(analyser.fftSize);
  bus = ctx.createGain(); bus.gain.value = 1;
  sfx = ctx.createGain(); sfx.gain.value = 0.32;
  verb = ctx.createConvolver(); verb.buffer = makeImpulse();
  verbSend = ctx.createGain(); verbSend.gain.value = 0.22;
  sfx.connect(bus); sfx.connect(verbSend); verbSend.connect(verb); verb.connect(bus);
  bus.connect(comp); comp.connect(analyser); analyser.connect(master); master.connect(ctx.destination);
  // a very quiet bed of tape hiss so the site feels "on" when sound is enabled
  hissGain = ctx.createGain(); hissGain.gain.value = 0.0;
  const n = noise(); const hp = ctx.createBiquadFilter(); hp.type = 'bandpass'; hp.frequency.value = 6000; hp.Q.value = 0.4;
  n.connect(hp); hp.connect(hissGain); hissGain.connect(bus); n.start();
  return ctx;
}

function env(g, t, a, peak, d) {
  g.gain.cancelScheduledValues(t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
}

function tone({ freq, type = 'sine', dur = 0.25, vol = 0.3, attack = 0.005, out = sfx, detune = 0, fm = 0, fmRatio = 2, when = 0 }) {
  if (!ctx || !enabled) return;
  const t = ctx.currentTime + when;
  const o = ctx.createOscillator(); o.type = type; o.frequency.value = freq; o.detune.value = detune;
  const g = ctx.createGain();
  if (fm) {
    const m = ctx.createOscillator(); m.frequency.value = freq * fmRatio;
    const mg = ctx.createGain(); mg.gain.setValueAtTime(freq * fm, t); mg.gain.exponentialRampToValueAtTime(1, t + dur);
    m.connect(mg); mg.connect(o.frequency); m.start(t); m.stop(t + dur + 0.05);
  }
  o.connect(g); g.connect(out);
  env(g, t, attack, vol, dur);
  o.start(t); o.stop(t + attack + dur + 0.05);
}

function burst({ freq = 2000, q = 1, dur = 0.08, vol = 0.2, type = 'bandpass', sweepTo = 0, out = sfx, when = 0 }) {
  if (!ctx || !enabled) return;
  const t = ctx.currentTime + when;
  const n = noise(); const f = ctx.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
  if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, t + dur);
  const g = ctx.createGain();
  n.connect(f); f.connect(g); g.connect(out);
  env(g, t, Math.min(0.02, dur / 3), vol, dur);
  n.start(t, Math.random()); n.stop(t + dur + 0.1);
}

const ui = {
  hover(i = 0) { tone({ freq: midiHz(SCALE[((i % SCALE.length) + SCALE.length) % SCALE.length] + 12), dur: 0.22, vol: 0.09, fm: 1.2, fmRatio: 3.01 }); },
  tick() { burst({ freq: 5200, q: 6, dur: 0.025, vol: 0.06 }); },
  click() {
    tone({ freq: 90, type: 'sine', dur: 0.12, vol: 0.25 });
    burst({ freq: 2600, q: 2, dur: 0.04, vol: 0.12 });
  },
  open() { [0, 4, 7].forEach((s, i) => tone({ freq: midiHz(SCALE[s] + 12), dur: 0.35, vol: 0.08, when: i * 0.05, fm: 0.8, fmRatio: 2 })); },
  close() { [7, 4, 0].forEach((s, i) => tone({ freq: midiHz(SCALE[s] + 12), dur: 0.3, vol: 0.07, when: i * 0.04, fm: 0.8, fmRatio: 2 })); },
  whoosh(up = true) { burst({ freq: up ? 300 : 4000, sweepTo: up ? 5000 : 260, q: 1.4, dur: 0.75, vol: 0.12 }); },
  land() { tone({ freq: 55, dur: 0.6, vol: 0.22 }); burst({ freq: 900, q: 0.7, dur: 0.3, vol: 0.05, type: 'lowpass' }); },
  toggle(on) { tone({ freq: on ? 880 : 440, dur: 0.12, vol: 0.12, type: 'triangle' }); },
  reveal(i = 0) { tone({ freq: midiHz(SCALE[i % SCALE.length]), dur: 0.9, vol: 0.05, attack: 0.08, fm: 0.4, fmRatio: 1.5 }); },
  strike(kind) {
    const map = { mic: 0, speaker: -12, fader: 5, vinyl: 3, wave: 7, knob: 10, headphones: 12, tape: -5 };
    const s = map[kind] ?? 0;
    tone({ freq: midiHz(s), dur: 1.4, vol: 0.18, fm: 2.2, fmRatio: 3.5 });
    tone({ freq: midiHz(s + 7), dur: 1.1, vol: 0.08, fm: 1, fmRatio: 2, when: 0.02 });
    if (kind === 'speaker') tone({ freq: 48, dur: 0.5, vol: 0.35 });
  },
  scrub(v) { burst({ freq: 400 + v * 3000, q: 4, dur: 0.05, vol: 0.05 }); },
  boot(i) { tone({ freq: midiHz(SCALE[i % SCALE.length] + (i > 10 ? 12 : 0)), type: 'triangle', dur: 0.08, vol: 0.05 }); },
};

export const sound = {
  get ctx() { return ctx; },
  get enabled() { return enabled; },
  get bus() { return bus; },
  get sfx() { return sfx; },
  get verb() { return verbSend; },
  ensure,
  noise: () => noise(),
  midiHz,
  SCALE,
  tone,
  burst,
  ui,
  async setEnabled(on) {
    enabled = !!on;
    sessionStorage.setItem('fl-sound', enabled ? '1' : '0');
    if (enabled) {
      ensure();
      if (!ctx) return;
      if (ctx.state !== 'running') await ctx.resume();
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0.9, ctx.currentTime, 0.08);
      hissGain.gain.setTargetAtTime(0.012, ctx.currentTime, 1.2);
    } else if (ctx) {
      master.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
      hissGain.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
    }
    listeners.forEach((fn) => fn(enabled));
  },
  wanted() { return sessionStorage.getItem('fl-sound') === '1'; },
  onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  // 0..1 smoothed loudness of everything playing, for visuals
  level() {
    if (!ctx || !enabled) { smoothed *= 0.9; return smoothed; }
    analyser.getFloatTimeDomainData(timeBuf);
    let sum = 0;
    for (let i = 0; i < timeBuf.length; i += 4) sum += timeBuf[i] * timeBuf[i];
    const rms = Math.sqrt(sum / (timeBuf.length / 4));
    const v = Math.min(1, rms * 4.5);
    smoothed += (v - smoothed) * (v > smoothed ? 0.5 : 0.08);
    return smoothed;
  },
  analyser: () => analyser,
};
