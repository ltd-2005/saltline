import { sound } from './engine.js';

/*
 * A small generative session band used by every demo player:
 * drums, bass, Rhodes chords and a "vocal" lead, 92 bpm, four bars on loop.
 * Each part has its own stem gain, so the mixer demo can ride them, and the
 * vocal has a tuning control for the vocal-tuning demo.
 */

const BPM = 92;
const STEP = 60 / BPM / 4;   // one 16th
const STEPS = 64;            // four bars

const CHORDS = [[0, 3, 7, 10, 14], [-4, 0, 3, 7, 12], [3, 7, 10, 14, 17], [-2, 2, 5, 7, 12]];
const ROOTS = [-24, -28, -21, -26];
const KICK = [0, 7, 10, 16, 23, 26, 32, 39, 42, 48, 55, 58, 60];
const SNARE = [4, 12, 20, 28, 36, 44, 52, 60, 62];
const MELODY = [
  [0, 12, 3], [4, 15, 2], [6, 17, 2], [8, 19, 6],
  [16, 17, 2], [18, 15, 2], [20, 12, 4], [26, 10, 4],
  [32, 12, 3], [36, 15, 2], [38, 19, 2], [40, 22, 4], [44, 19, 4],
  [48, 17, 4], [52, 15, 2], [54, 12, 8],
];
// how far each sung note lands off pitch before tuning (cents)
const SLOP = [-38, 24, -17, 41, -29, 16, -44, 31, 22, -35, 12, -26, 47, -19, 33, -40];

class Band {
  constructor() {
    this.playing = false;
    this.step = 0;
    this.tune = { amount: 0, speed: 0.5 };   // amount 0 = raw, 1 = hard-tuned
    this.damage = 0;                          // 0..1 hiss, hum and crackle for the restoration demo
    this.noteListeners = new Set();
    this.stepListeners = new Set();
  }

  build() {
    if (this.out) return;
    const ctx = (this.ctx = sound.ctx);
    this.out = ctx.createGain(); this.out.gain.value = 0.8;
    this.stems = {};
    for (const k of ['drums', 'bass', 'keys', 'vox', 'room']) {
      const g = ctx.createGain(); g.connect(this.out); this.stems[k] = g;
    }
    this.stems.room.gain.value = 0.5;
    // shared room reverb for the keys and vox
    const conv = ctx.createConvolver();
    const len = ctx.sampleRate * 2.2; const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = buf.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
    conv.buffer = buf; this.roomSend = ctx.createGain(); this.roomSend.gain.value = 0.28;
    this.roomSend.connect(conv); conv.connect(this.stems.room);

    // damage layer (restoration demo)
    this.damageGain = ctx.createGain(); this.damageGain.gain.value = 0; this.damageGain.connect(this.out);
    const hiss = sound.noise(); const hf = ctx.createBiquadFilter(); hf.type = 'highpass'; hf.frequency.value = 3000;
    const hg = ctx.createGain(); hg.gain.value = 0.09; hiss.connect(hf); hf.connect(hg); hg.connect(this.damageGain); hiss.start();
    for (const [f, v] of [[60, 0.09], [120, 0.05], [180, 0.03]]) {
      const o = ctx.createOscillator(); o.frequency.value = f; const g = ctx.createGain(); g.gain.value = v;
      o.connect(g); g.connect(this.damageGain); o.start();
    }
  }

  start() {
    sound.ensure(); this.build();
    if (this.playing) return;
    this.playing = true;
    this.step = 0;
    this.next = this.ctx.currentTime + 0.08;
    this.startTime = this.next;
    this.timer = setInterval(() => this.schedule(), 25);
  }

  stop() {
    this.playing = false;
    clearInterval(this.timer);
  }

  get progress() {
    if (!this.playing) return 0;
    const t = this.ctx.currentTime - this.startTime;
    return ((t / STEP) % STEPS) / STEPS;
  }

  setDamage(v) {
    this.damage = v;
    if (this.damageGain) this.damageGain.gain.setTargetAtTime(v, this.ctx.currentTime, 0.1);
  }

  onNote(fn) { this.noteListeners.add(fn); return () => this.noteListeners.delete(fn); }
  onStep(fn) { this.stepListeners.add(fn); return () => this.stepListeners.delete(fn); }

  schedule() {
    while (this.next < this.ctx.currentTime + 0.12) {
      this.play(this.step, this.next);
      this.next += STEP * (this.step % 2 ? 0.94 : 1.06); // a little swing
      this.step = (this.step + 1) % STEPS;
    }
  }

  play(s, t) {
    const ctx = this.ctx;
    const bar = Math.floor(s / 16);
    this.stepListeners.forEach((fn) => fn(s, t));
    // drums
    if (KICK.includes(s)) this.kick(t);
    if (SNARE.includes(s)) this.snare(t, s === 62 ? 0.4 : 1);
    if (s % 2 === 0) this.hat(t, s % 4 === 2 ? 0.7 : 0.35);
    if (s % 16 === 14) this.hat(t + STEP / 2, 0.2);
    if (this.damage > 0.05 && Math.random() < this.damage * 0.5) this.crackle(t + Math.random() * STEP);
    // bass
    if (s % 16 === 0 || s % 16 === 6 || s % 16 === 10) this.bass(sound.midiHz(ROOTS[bar] + (s % 16 === 10 ? 12 : 0)), t, s % 16 === 0 ? STEP * 5 : STEP * 3);
    // keys
    if (s % 16 === 0 || s % 16 === 7 || s % 16 === 11) this.chord(CHORDS[bar], t, s % 16 === 0 ? 1 : 0.55);
    // vocal lead
    const m = MELODY.find((x) => x[0] === s);
    if (m) {
      const i = MELODY.indexOf(m);
      this.voice(m[1], t, m[2] * STEP, SLOP[i]);
    }
  }

  env(g, t, a, peak, d) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  }

  kick(t) {
    const o = this.ctx.createOscillator(); const g = this.ctx.createGain();
    o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(44, t + 0.11);
    o.connect(g); g.connect(this.stems.drums); this.env(g, t, 0.002, 0.9, 0.36); o.start(t); o.stop(t + 0.42);
  }
  snare(t, v = 1) {
    const n = sound.noise(); const f = this.ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 1400;
    const g = this.ctx.createGain(); n.connect(f); f.connect(g); g.connect(this.stems.drums); g.connect(this.roomSend);
    this.env(g, t, 0.002, 0.42 * v, 0.17); n.start(t, Math.random()); n.stop(t + 0.22);
    const o = this.ctx.createOscillator(); o.frequency.value = 185; const og = this.ctx.createGain();
    o.connect(og); og.connect(this.stems.drums); this.env(og, t, 0.002, 0.3 * v, 0.09); o.start(t); o.stop(t + 0.12);
  }
  hat(t, v) {
    const n = sound.noise(); const f = this.ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 7500;
    const g = this.ctx.createGain(); n.connect(f); f.connect(g); g.connect(this.stems.drums);
    this.env(g, t, 0.001, 0.16 * v, 0.04); n.start(t, Math.random()); n.stop(t + 0.07);
  }
  crackle(t) {
    const n = sound.noise(); const f = this.ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 2000 + Math.random() * 4000; f.Q.value = 3;
    const g = this.ctx.createGain(); n.connect(f); f.connect(g); g.connect(this.damageGain);
    this.env(g, t, 0.0005, 0.6, 0.006); n.start(t, Math.random()); n.stop(t + 0.02);
  }
  bass(f, t, d) {
    const o = this.ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f;
    const s = this.ctx.createOscillator(); s.frequency.value = f;
    const lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 3;
    lp.frequency.setValueAtTime(900, t); lp.frequency.exponentialRampToValueAtTime(160, t + d);
    const g = this.ctx.createGain(); const sg = this.ctx.createGain(); sg.gain.value = 0.6;
    o.connect(lp); s.connect(sg); sg.connect(lp); lp.connect(g); g.connect(this.stems.bass);
    this.env(g, t, 0.006, 0.42, d); o.start(t); s.start(t); o.stop(t + d + 0.05); s.stop(t + d + 0.05);
  }
  chord(notes, t, v) {
    for (const n of notes) {
      const f = sound.midiHz(n);
      const c = this.ctx.createOscillator(); c.frequency.value = f;
      const m = this.ctx.createOscillator(); m.frequency.value = f;
      const mg = this.ctx.createGain(); mg.gain.setValueAtTime(f * 1.6, t); mg.gain.exponentialRampToValueAtTime(f * 0.1, t + 0.9);
      const g = this.ctx.createGain();
      m.connect(mg); mg.connect(c.frequency); c.connect(g); g.connect(this.stems.keys); g.connect(this.roomSend);
      this.env(g, t + Math.random() * 0.012, 0.004, 0.07 * v, 1.5);
      c.start(t); m.start(t); c.stop(t + 1.7); m.stop(t + 1.7);
    }
  }
  voice(semi, t, d, slop) {
    const ctx = this.ctx;
    const amt = this.tune.amount;
    const speed = this.tune.speed; // 0 slow natural .. 1 instant robotic
    const off = slop * (1 - amt);
    const scoop = -90 * (1 - amt * 0.9);
    const glide = 0.02 + (1 - speed) * 0.18;
    const f = sound.midiHz(semi);
    const sum = ctx.createGain(); sum.gain.value = 0.5;
    const oscs = [];
    for (const det of [-6, 5]) {
      const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f;
      o.detune.setValueAtTime(scoop + off + det, t);
      o.detune.linearRampToValueAtTime(off + det, t + (amt > 0.5 ? glide : 0.14));
      if (amt < 0.5) o.detune.linearRampToValueAtTime(off + det + (Math.random() - 0.5) * 30, t + d);
      const vib = ctx.createOscillator(); vib.frequency.value = 5.4; const vg = ctx.createGain();
      vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(amt > 0.5 ? 3 * (1 - speed) : 14, t + d * 0.7);
      vib.connect(vg); vg.connect(o.detune); vib.start(t); vib.stop(t + d + 0.2);
      o.connect(sum); o.start(t); o.stop(t + d + 0.2); oscs.push(o);
    }
    const g = ctx.createGain();
    for (const [fr, q, v] of [[730, 10, 1], [1090, 12, 0.6], [2440, 14, 0.35]]) {
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = fr; bp.Q.value = q;
      const bg = ctx.createGain(); bg.gain.value = v * 2.2; sum.connect(bp); bp.connect(bg); bg.connect(g);
    }
    g.connect(this.stems.vox); g.connect(this.roomSend);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.5, t + 0.04);
    g.gain.setValueAtTime(0.5, t + d * 0.8);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.15);
    this.noteListeners.forEach((fn) => fn({ semi, t, d, cents: off, scoop, glide: amt > 0.5 ? glide : 0.14 }));
  }
}

export const band = new Band();
