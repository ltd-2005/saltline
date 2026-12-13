import { sound } from './engine.js';
import { band } from './band.js';

/*
 * Interactive audio demos. Markup: <div class="player" data-player="master|tune|restore|mix" data-title="" data-sub="">
 * The generative band plays through each demo's own processing chain.
 * To demo real recordings later, connect a MediaElementAudioSourceNode to
 * this.input in play() instead of the band.
 */

const ICON_PLAY = '<svg class="i-play" viewBox="0 0 18 18"><path d="M4 2.5v13l11-6.5z" fill="currentColor"/></svg>';
const ICON_PAUSE = '<svg class="i-pause" viewBox="0 0 18 18"><path d="M4 2.5h3.6v13H4zM10.4 2.5H14v13h-3.6z" fill="currentColor"/></svg>';
const LABELS = {
  master: ['Unmastered', 'Mastered'],
  tune: ['As sung', 'Tuned'],
  restore: ['Damaged', 'Restored'],
  mix: null,
};

const all = [];
let current = null;

function seg(labels) {
  return `<div class="seg" role="group"><span class="seg__thumb"></span>${labels.map((l, i) => `<button type="button" aria-pressed="${i === 0}" data-v="${i}">${l}</button>`).join('')}</div>`;
}

class Player {
  constructor(el) {
    this.el = el;
    this.type = el.dataset.player;
    this.ab = 0;
    this.history = [];
    const labels = LABELS[this.type];
    el.innerHTML = `
      <div class="player__top">
        <button class="player__play" type="button" aria-label="Play demo" data-cursor="${this.type === 'mix' ? 'Mix' : 'Listen'}">${ICON_PLAY}${ICON_PAUSE}</button>
        <div class="player__title"><b>${el.dataset.title || 'Session excerpt'}</b><span class="mono dim">${el.dataset.sub || 'Synthesised in your browser · 92 bpm'}</span></div>
        ${labels ? seg(labels) : ''}
      </div>
      ${this.type === 'mix' ? '<div class="mixer"></div>' : ''}
      <div class="player__vis"><canvas></canvas></div>
      <div class="player__progress"><i></i></div>
      <div class="player__readout"></div>
      ${this.type === 'tune' ? `<div class="player__controls"><label class="knob-range"><span>Retune speed <b class="js-speed">50</b></span><input type="range" min="0" max="100" value="50" class="js-speed-in" /></label><span class="mono dim">Slow keeps the singer's slides and vibrato. Fast snaps every note to pitch.</span></div>` : ''}`;
    this.canvas = el.querySelector('canvas');
    this.c2d = this.canvas.getContext('2d');
    this.readout = el.querySelector('.player__readout');
    this.bar = el.querySelector('.player__progress i');
    el.querySelector('.player__play').addEventListener('click', () => this.toggle());
    const s = el.querySelector('.seg');
    if (s) {
      this.thumb = s.querySelector('.seg__thumb');
      this.segBtns = [...s.querySelectorAll('button')];
      this.segBtns.forEach((b) => b.addEventListener('click', () => this.setAB(+b.dataset.v)));
      requestAnimationFrame(() => this.moveThumb());
      window.addEventListener('resize', () => this.moveThumb());
    }
    if (this.type === 'tune') {
      const inp = el.querySelector('.js-speed-in');
      inp.addEventListener('input', () => { el.querySelector('.js-speed').textContent = inp.value; band.tune.speed = inp.value / 100; sound.ui.scrub(inp.value / 100); });
      this.notes = [];
      band.onNote((n) => { if (current === this) { this.notes.push(n); if (this.notes.length > 40) this.notes.shift(); } });
    }
    if (this.type === 'mix') this.buildMixer();
    this.setReadout();
    this.resize();
    new ResizeObserver(() => this.resize()).observe(this.canvas);
    this.drawIdle();
  }

  moveThumb() {
    if (!this.thumb) return;
    const b = this.segBtns[this.ab];
    this.thumb.style.left = b.offsetLeft + 'px';
    this.thumb.style.width = b.offsetWidth + 'px';
  }

  resize() {
    const r = this.canvas.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    this.canvas.width = Math.max(2, r.width * dpr); this.canvas.height = Math.max(2, r.height * dpr);
    this.W = this.canvas.width; this.H = this.canvas.height; this.dpr = dpr;
    if (!this.playing) this.drawIdle();
  }

  buildChain() {
    if (this.input) return;
    const ctx = sound.ctx;
    this.input = ctx.createGain();
    this.output = ctx.createGain();
    this.analyser = ctx.createAnalyser(); this.analyser.fftSize = 2048; this.analyser.smoothingTimeConstant = 0.6;
    this.freq = new Uint8Array(this.analyser.frequencyBinCount);
    this.time = new Float32Array(this.analyser.fftSize);
    this.output.connect(this.analyser); this.analyser.connect(sound.bus);

    if (this.type === 'master') {
      // A: the raw mix, quieter and duller. B: EQ, glue compression, limiter, gain.
      this.a = ctx.createGain(); this.b = ctx.createGain();
      const dull = ctx.createBiquadFilter(); dull.type = 'lowpass'; dull.frequency.value = 7000;
      const aTrim = ctx.createGain(); aTrim.gain.value = 0.42;
      this.input.connect(dull); dull.connect(aTrim); aTrim.connect(this.a); this.a.connect(this.output);
      const low = ctx.createBiquadFilter(); low.type = 'lowshelf'; low.frequency.value = 90; low.gain.value = 3.5;
      const mud = ctx.createBiquadFilter(); mud.type = 'peaking'; mud.frequency.value = 320; mud.Q.value = 1.1; mud.gain.value = -2.5;
      const air = ctx.createBiquadFilter(); air.type = 'highshelf'; air.frequency.value = 9500; air.gain.value = 4.5;
      const glue = ctx.createDynamicsCompressor(); glue.threshold.value = -20; glue.ratio.value = 2.5; glue.attack.value = 0.02; glue.release.value = 0.25;
      const makeup = ctx.createGain(); makeup.gain.value = 1.9;
      const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -3; lim.ratio.value = 20; lim.attack.value = 0.001; lim.release.value = 0.08; lim.knee.value = 0;
      this.input.connect(low); low.connect(mud); mud.connect(air); air.connect(glue); glue.connect(makeup); makeup.connect(lim); lim.connect(this.b); this.b.connect(this.output);
      this.applyAB(true);
    } else if (this.type === 'restore') {
      // A: band-limited like an old cassette, with hiss/hum/crackle. B: clean.
      this.a = ctx.createGain(); this.b = ctx.createGain();
      const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 220;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 4200;
      this.input.connect(hp); hp.connect(lp); lp.connect(this.a); this.a.connect(this.output);
      this.input.connect(this.b); this.b.connect(this.output);
      this.applyAB(true);
    } else {
      this.input.connect(this.output);
    }
  }

  applyAB(instant) {
    const ctx = sound.ctx; if (!ctx) return;
    const t = ctx.currentTime, k = instant ? 0.001 : 0.06;
    if (this.type === 'master' || this.type === 'restore') {
      this.a.gain.setTargetAtTime(this.ab ? 0 : 1, t, k);
      this.b.gain.setTargetAtTime(this.ab ? 1 : 0, t, k);
    }
    if (this.type === 'restore' && current === this) band.setDamage(this.ab ? 0 : 1);
    if (this.type === 'tune' && current === this) band.tune.amount = this.ab;
  }

  setAB(v) {
    if (v === this.ab) return;
    this.ab = v;
    this.segBtns.forEach((b, i) => b.setAttribute('aria-pressed', String(i === v)));
    this.moveThumb();
    sound.ui.toggle(!!v);
    if (this.type === 'tune') this.notes = [];
    this.applyAB();
    this.setReadout();
  }

  async toggle() { this.playing ? this.stop() : this.play(); }

  async play() {
    if (!sound.enabled) await sound.setEnabled(true);
    if (!sound.ctx) return;
    if (current && current !== this) current.stop();
    this.buildChain();
    current = this;
    band.build();
    try { band.out.disconnect(); } catch (e) { /* not connected yet */ }
    band.out.connect(this.input);
    band.tune.amount = this.type === 'tune' ? this.ab : 0;
    band.setDamage(this.type === 'restore' && !this.ab ? 1 : 0);
    if (this.type === 'mix') this.applyMix();
    else Object.values(band.stems).forEach((g) => g.gain.setTargetAtTime(g === band.stems.room ? 0.5 : 1, sound.ctx.currentTime, 0.02));
    this.applyAB(true);
    band.start();
    this.playing = true;
    this.el.classList.add('is-playing');
    this.loop();
  }

  stop() {
    this.playing = false;
    this.el.classList.remove('is-playing');
    if (current === this) { band.stop(); band.setDamage(0); current = null; }
    cancelAnimationFrame(this.raf);
    this.bar.style.transform = 'scaleX(0)';
  }

  setReadout() {
    const r = {
      master: this.ab ? ['≈ −9.8 LUFS', '−1.0 dBTP', 'Width 118%'] : ['≈ −19.6 LUFS', '−7.2 dBTP', 'Width 92%'],
      tune: this.ab ? ['Avg. error 3¢', 'Scoops kept', 'Formants intact'] : ['Avg. error 31¢', 'Max 47¢ sharp', '16 notes'],
      restore: this.ab ? ['Hum −58 dB', 'Hiss −41 dB', 'Clicks 0'] : ['Hum at 60 Hz', 'Hiss −18 dB', 'Clicks 212 / min'],
      mix: ['Five stems', 'Ride the faders', 'M mutes · S solos'],
    }[this.type];
    const keys = { master: ['Integrated', 'True peak', 'Stereo'], tune: ['Pitch', 'Phrasing', 'Tone'], restore: ['Hum', 'Noise', 'Clicks'], mix: ['Session', 'Try it', 'Keys'] }[this.type];
    this.readout.innerHTML = r.map((v, i) => `<span><span class="dim">${keys[i]}</span> <b>${v}</b></span>`).join('');
  }

  buildMixer() {
    const names = [['drums', 'Drums'], ['bass', 'Bass'], ['keys', 'Rhodes'], ['vox', 'Vocal'], ['room', 'Room']];
    this.mix = {};
    const box = this.el.querySelector('.mixer');
    box.innerHTML = names.map(([k, n]) => `
      <div class="mixer__ch" data-ch="${k}">
        <div class="mixer__row"><input type="range" min="0" max="100" value="${k === 'room' ? 50 : 80}" aria-label="${n} level" /><span class="meter"><i></i></span></div>
        <div class="mixer__btns"><button type="button" data-m aria-pressed="false">M</button><button type="button" data-s aria-pressed="false">S</button></div>
        <span class="mixer__name">${n}</span>
      </div>`).join('');
    box.querySelectorAll('.mixer__ch').forEach((ch) => {
      const k = ch.dataset.ch;
      this.mix[k] = { vol: +ch.querySelector('input').value / 100, mute: false, solo: false, meter: ch.querySelector('.meter i') };
      ch.querySelector('input').addEventListener('input', (e) => { this.mix[k].vol = e.target.value / 100; this.applyMix(); });
      ch.querySelector('[data-m]').addEventListener('click', (e) => { this.mix[k].mute = !this.mix[k].mute; e.currentTarget.setAttribute('aria-pressed', this.mix[k].mute); sound.ui.click(); this.applyMix(); });
      ch.querySelector('[data-s]').addEventListener('click', (e) => { this.mix[k].solo = !this.mix[k].solo; e.currentTarget.setAttribute('aria-pressed', this.mix[k].solo); sound.ui.click(); this.applyMix(); });
    });
  }

  applyMix() {
    if (!band.stems || !this.mix) return;
    const anySolo = Object.values(this.mix).some((m) => m.solo);
    for (const [k, m] of Object.entries(this.mix)) {
      const on = !m.mute && (!anySolo || m.solo);
      band.stems[k].gain.setTargetAtTime(on ? m.vol * 1.25 : 0, sound.ctx.currentTime, 0.03);
    }
    if (!this.stemAnalysers) {
      this.stemAnalysers = {};
      for (const k of Object.keys(this.mix)) {
        const a = sound.ctx.createAnalyser(); a.fftSize = 256; band.stems[k].connect(a);
        this.stemAnalysers[k] = { a, buf: new Float32Array(256) };
      }
    }
  }

  loop() {
    if (!this.playing) return;
    this.raf = requestAnimationFrame(() => this.loop());
    this.bar.style.transform = `scaleX(${band.progress})`;
    this.analyser.getByteFrequencyData(this.freq);
    this.analyser.getFloatTimeDomainData(this.time);
    const draw = { master: this.drawMaster, tune: this.drawTune, restore: this.drawRestore, mix: this.drawMix }[this.type];
    draw.call(this);
    if (this.stemAnalysers) {
      for (const [k, s] of Object.entries(this.stemAnalysers)) {
        s.a.getFloatTimeDomainData(s.buf);
        let peak = 0; for (const v of s.buf) peak = Math.max(peak, Math.abs(v));
        this.mix[k].meter.style.transform = `scaleY(${Math.min(1, peak * 1.6)})`;
      }
    }
  }

  // Scrolling waveform history + live spectrum
  drawMaster() {
    const { c2d: c, W, H } = this;
    let peak = 0; for (const v of this.time) peak = Math.max(peak, Math.abs(v));
    this.history.push(peak);
    const cols = Math.floor(W / (3 * this.dpr));
    while (this.history.length > cols) this.history.shift();
    c.clearRect(0, 0, W, H);
    const mid = H * 0.42, amp = H * 0.38;
    c.fillStyle = '#f3f2ee';
    this.history.forEach((p, i) => {
      const x = W - (this.history.length - i) * 3 * this.dpr;
      const h = Math.max(1, Math.min(1, p) * amp);
      c.globalAlpha = 0.25 + (i / this.history.length) * 0.75;
      c.fillRect(x, mid - h, 2 * this.dpr, h * 2);
    });
    c.globalAlpha = 1;
    // limiter ceiling line
    c.strokeStyle = 'rgba(255,74,20,0.7)'; c.setLineDash([4 * this.dpr, 4 * this.dpr]); c.beginPath();
    c.moveTo(0, mid - amp * 0.89); c.lineTo(W, mid - amp * 0.89); c.moveTo(0, mid + amp * 0.89); c.lineTo(W, mid + amp * 0.89); c.stroke(); c.setLineDash([]);
    this.drawSpectrum(H * 0.84, H * 0.15);
  }

  drawSpectrum(base, height) {
    const { c2d: c, W } = this;
    const n = 64; const bw = W / n;
    c.fillStyle = '#ff4a14';
    for (let i = 0; i < n; i++) {
      const idx = Math.floor(Math.pow(i / n, 2) * (this.freq.length * 0.7));
      const v = this.freq[idx] / 255;
      c.fillRect(i * bw + 1, base + height - v * height, bw - 2, v * height);
    }
  }

  // Piano-roll pitch graph: target lines vs what was sung
  drawTune() {
    const { c2d: c, W, H } = this;
    c.clearRect(0, 0, W, H);
    const now = sound.ctx.currentTime;
    const span = 5.5; // seconds visible
    const y = (semi) => H - ((semi - 7) / 18) * H * 0.82 - H * 0.08;
    const x = (t) => W - ((now - t) / span) * W * 0.85 - W * 0.15;
    // grid
    c.strokeStyle = 'rgba(243,242,238,0.07)'; c.lineWidth = 1;
    for (let s = 8; s < 26; s++) { c.beginPath(); c.moveTo(0, y(s)); c.lineTo(W, y(s)); c.stroke(); }
    // playhead
    c.strokeStyle = 'rgba(243,242,238,0.35)'; c.beginPath(); c.moveTo(x(now), 0); c.lineTo(x(now), H); c.stroke();
    for (const n of this.notes) {
      if (n.t > now + 0.05) continue;
      const end = Math.min(now, n.t + n.d);
      const x0 = x(n.t), x1 = x(end);
      if (x1 < 0) continue;
      // target note block
      c.fillStyle = 'rgba(243,242,238,0.12)';
      c.fillRect(x0, y(n.semi) - 5 * this.dpr, Math.max(2, x(n.t + n.d) - x0), 10 * this.dpr);
      // sung pitch curve
      c.strokeStyle = '#ff4a14'; c.lineWidth = 2.2 * this.dpr; c.beginPath();
      const steps = 28;
      for (let i = 0; i <= steps; i++) {
        const tt = n.t + ((end - n.t) * i) / steps;
        const k = Math.min(1, (tt - n.t) / n.glide);
        let cents = n.scoop * (1 - k) + n.cents;
        cents += Math.sin((tt - n.t) * 34) * (this.ab ? 3 * (1 - band.tune.speed) : 14) * Math.min(1, (tt - n.t) / (n.d * 0.7));
        const px = x(tt), py = y(n.semi + cents / 100);
        i ? c.lineTo(px, py) : c.moveTo(px, py);
      }
      c.stroke();
    }
  }

  // Scrolling spectrogram
  drawRestore() {
    const { c2d: c, W, H } = this;
    const colW = Math.max(2, Math.round(2 * this.dpr));
    const img = c.getImageData(colW, 0, W - colW, H);
    c.putImageData(img, 0, 0);
    const bins = this.freq.length * 0.75;
    for (let yy = 0; yy < H; yy += 2) {
      const f = Math.floor(Math.pow(1 - yy / H, 2.2) * bins);
      const v = this.freq[f] / 255;
      const r = Math.floor(243 * v + 255 * Math.max(0, v - 0.6) * 0.0), g = Math.floor(242 * v * v), b = Math.floor(238 * v * v * v);
      c.fillStyle = v > 0.72 ? `rgba(255,74,20,${v})` : `rgb(${r},${g},${b})`;
      c.fillRect(W - colW, yy, colW, 2);
    }
  }

  drawMix() {
    const { c2d: c, W, H } = this;
    c.clearRect(0, 0, W, H);
    c.strokeStyle = '#f3f2ee'; c.lineWidth = 1.5 * this.dpr; c.beginPath();
    const n = this.time.length;
    for (let i = 0; i < n; i += 4) {
      const px = (i / n) * W, py = H * 0.4 + this.time[i] * H * 0.32;
      i ? c.lineTo(px, py) : c.moveTo(px, py);
    }
    c.stroke();
    this.drawSpectrum(H * 0.78, H * 0.2);
  }

  drawIdle() {
    if (!this.c2d || !this.W) return;
    const { c2d: c, W, H } = this;
    c.clearRect(0, 0, W, H);
    c.fillStyle = 'rgba(243,242,238,0.22)';
    const n = Math.floor(W / (3 * (this.dpr || 1)));
    for (let i = 0; i < n; i++) {
      const v = Math.abs(Math.sin(i * 0.21) * Math.cos(i * 0.047)) * 0.8 + 0.06;
      const h = v * H * (this.type === 'master' && !this.ab ? 0.18 : 0.3);
      c.fillRect(i * 3 * (this.dpr || 1), H * 0.42 - h, 2 * (this.dpr || 1), h * 2);
    }
  }
}

export function initPlayers(root = document) {
  root.querySelectorAll('[data-player]').forEach((el) => all.push(new Player(el)));
  sound.onChange((on) => { if (!on && current) current.stop(); });
}
export function stopPlayers() { if (current) current.stop(); }
