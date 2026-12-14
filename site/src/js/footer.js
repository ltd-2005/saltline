import { sound } from './sound/engine.js';
import { pointer } from './pointer.js';

/*
 * Footer canvas: a field of meter-bar glyphs drifting like fog over the bay.
 * Moving the pointer drops ripples into it (like sound waves from a source),
 * typed notes splash it, and the whole field breathes with the audio level.
 */
const GLYPHS = ' ▁▂▃▄▅▆▇█';

export function initFooter() {
  const canvas = document.querySelector('.footer__canvas');
  if (!canvas) return;
  const footer = canvas.closest('.footer');
  const c = canvas.getContext('2d');
  let W, H, dpr, cell, cols, rows, visible = false;
  const ripples = [];
  let lastDrop = 0;

  const resize = () => {
    const r = footer.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = canvas.width = r.width * dpr; H = canvas.height = r.height * dpr;
    cell = Math.round((r.width < 760 ? 12 : 14) * dpr);
    cols = Math.ceil(W / (cell * 0.62)); rows = Math.ceil(H / cell);
    // pre-render each glyph once (paper and accent rows); drawImage is far cheaper than fillText
    atlas = document.createElement('canvas');
    gw = Math.ceil(cell * 0.62); atlas.width = gw * GLYPHS.length; atlas.height = cell * 2;
    const a = atlas.getContext('2d');
    // meter bars drawn as rectangles (eighth-block heights), so the footer needs no extra font
    [...GLYPHS].forEach((g, i) => {
      const bh = Math.round((cell * 0.9 * i) / (GLYPHS.length - 1));
      if (!bh) return;
      a.fillStyle = '#f3f2ee'; a.fillRect(i * gw + gw * 0.12, cell - bh, gw * 0.76, bh);
      a.fillStyle = '#ff4a14'; a.fillRect(i * gw + gw * 0.12, cell * 2 - bh, gw * 0.76, bh);
    });
  };
  let atlas, gw;
  resize();
  document.fonts.ready.then(resize);
  new ResizeObserver(resize).observe(footer);
  let running = false;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !running) { running = true; loop(); } }).observe(footer);

  footer.addEventListener('pointermove', (e) => {
    const now = performance.now();
    if (now - lastDrop < 70) return;
    lastDrop = now;
    const r = footer.getBoundingClientRect();
    ripples.push({ x: (e.clientX - r.left) * dpr, y: (e.clientY - r.top) * dpr, t: now, a: Math.min(1.4, 0.4 + Math.hypot(pointer.vx, pointer.vy) * 0.03) });
    if (ripples.length > 18) ripples.shift();
  });
  footer.addEventListener('click', (e) => {
    const r = footer.getBoundingClientRect();
    ripples.push({ x: (e.clientX - r.left) * dpr, y: (e.clientY - r.top) * dpr, t: performance.now(), a: 2.4 });
  });
  window.addEventListener('fl:note', () => {
    if (!visible) return;
    ripples.push({ x: Math.random() * W, y: Math.random() * H, t: performance.now(), a: 2 });
  });

  function loop() {
    if (!visible) { running = false; return; }
    requestAnimationFrame(loop);
    const now = performance.now();
    const t = now / 1000;
    const lvl = sound.level();
    c.globalAlpha = 1; c.clearRect(0, 0, W, H);
    const cw = cell * 0.62;
    for (let j = 0; j < rows; j++) {
      const y = j * cell;
      for (let i = 0; i < cols; i++) {
        const x = i * cw;
        // fog: two slow interfering waves, denser toward the bottom
        let v = (Math.sin(i * 0.07 + t * 0.6) * Math.cos(j * 0.11 - t * 0.4) + Math.sin((i + j) * 0.035 - t * 0.3)) * 0.25 + 0.18 + (j / rows) * 0.25;
        let heat = 0;
        for (let k = 0; k < ripples.length; k++) {
          const r = ripples[k];
          const age = (now - r.t) / 1000;
          if (age > 3) continue;
          const d = Math.hypot(x - r.x, y - r.y) / dpr;
          const front = age * 420;
          const band = Math.exp(-((d - front) ** 2) / 1800);
          const w = band * r.a * Math.exp(-age * 1.3);
          v += w * 0.7; heat = Math.max(heat, w);
        }
        v += lvl * 0.35 * Math.sin(i * 0.3 + t * 6);
        const idx = Math.max(0, Math.min(GLYPHS.length - 1, Math.floor(v * GLYPHS.length)));
        if (idx === 0) continue;
        const hot = heat > 0.35;
        c.globalAlpha = hot ? Math.min(1, heat) : 0.07 + idx * 0.024;
        c.drawImage(atlas, idx * gw, hot ? cell : 0, gw, cell, x, y, gw, cell);
      }
    }
    for (let k = ripples.length - 1; k >= 0; k--) if ((now - ripples[k].t) / 1000 > 3) ripples.splice(k, 1);
  }
}
