import { pointer } from './pointer.js';

/*
 * The system grid. One set of square cells for the whole site: 12 columns across
 * the window on desktop (the same 12 as the layout and the page-transition faders),
 * 6 on phones. Drawn as faint lines on one fixed canvas that brighten near the cursor.
 * Page transitions and block reveals read `grid` so their blocks land on these cells.
 */
export const grid = { cols: 12, rows: 8, cell: 120 };

function measure() {
  const w = window.innerWidth, h = window.innerHeight;
  grid.cols = w < 760 ? 6 : 12;
  grid.cell = w / grid.cols;
  grid.rows = Math.ceil(h / grid.cell);
  document.documentElement.style.setProperty('--cell', `${grid.cell}px`);
  document.documentElement.style.setProperty('--grid-cols', grid.cols);
}
measure();

export function initGrid() {
  const cv = document.createElement('canvas');
  cv.className = 'sysgrid';
  cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  const ctx = cv.getContext('2d');
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  let W = 0, H = 0, dpr = 1;
  let gx = -9999, gy = -9999, glow = 0, raf = 0, lastKey = '';
  const fg = () => getComputedStyle(document.body).color;
  // the page colour arrives as color(srgb 0.95 0.94 0.93) from color-mix; let canvas normalise it to hex
  const toRGB = (col) => {
    const m = col.match(/color\(srgb ([\d.]+) ([\d.]+) ([\d.]+)/);
    if (m) return m.slice(1, 4).map((v) => Math.round(+v * 255)).join(',');
    ctx.fillStyle = '#0c0c0b'; ctx.fillStyle = col;
    const v = ctx.fillStyle;
    if (v[0] === '#') return [1, 3, 5].map((i) => parseInt(v.slice(i, i + 2), 16)).join(',');
    return (v.match(/[\d.]+/g) || [12, 12, 11]).slice(0, 3).join(',');
  };

  const lines = (x0, y0, x1, y1) => {
    const c = grid.cell;
    ctx.beginPath();
    for (let i = Math.max(1, Math.floor(x0 / c)); i * c <= x1 && i < grid.cols; i++) {
      const x = Math.round(i * c * dpr) + 0.5; ctx.moveTo(x, y0 * dpr); ctx.lineTo(x, y1 * dpr);
    }
    for (let j = Math.max(1, Math.floor(y0 / c)); j * c <= y1; j++) {
      const y = Math.round(j * c * dpr) + 0.5; ctx.moveTo(x0 * dpr, y); ctx.lineTo(x1 * dpr, y);
    }
    ctx.stroke();
  };

  const draw = () => {
    const col = fg();
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.lineWidth = 1;
    // base: barely there
    ctx.globalAlpha = 0.05; ctx.strokeStyle = `rgb(${toRGB(col)})`;
    lines(0, 0, W, H);
    if (glow > 0.01) {
      // near the cursor: the cell under it fills faintly and the lines around it brighten, falling off softly
      const R = grid.cell * 2.6;
      const g = ctx.createRadialGradient(gx * dpr, gy * dpr, 0, gx * dpr, gy * dpr, R * dpr);
      const rgb = toRGB(col);
      g.addColorStop(0, `rgba(${rgb},${0.34 * glow})`);
      g.addColorStop(0.5, `rgba(${rgb},${0.12 * glow})`);
      g.addColorStop(1, `rgba(${rgb},0)`);
      ctx.globalAlpha = 1; ctx.strokeStyle = g;
      lines(Math.max(0, gx - R), Math.max(0, gy - R), Math.min(W, gx + R), Math.min(H, gy + R));
      const c = grid.cell, ci = Math.floor(gx / c), cj = Math.floor(gy / c);
      ctx.fillStyle = `rgba(${rgb},${0.035 * glow})`;
      ctx.fillRect(Math.round(ci * c * dpr), Math.round(cj * c * dpr), Math.round(c * dpr), Math.round(c * dpr));
    }
    lastKey = col;
  };

  const size = () => {
    measure();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    draw();
  };
  window.addEventListener('resize', size);
  size();

  // redraw only when something changed: the pointer moved, the glow is easing, or the page colour shifted
  const tick = () => {
    raf = requestAnimationFrame(tick);
    const tx = pointer.x, ty = pointer.y;
    const want = fine && pointer.active ? 1 : 0;
    const moving = Math.abs(tx - gx) + Math.abs(ty - gy) > 0.3 || Math.abs(want - glow) > 0.005;
    if (gx < -9000) { gx = tx; gy = ty; }
    gx += (tx - gx) * 0.22; gy += (ty - gy) * 0.22;
    glow += (want - glow) * 0.1;
    if (moving || (++frame % 6 === 0 && fg() !== lastKey)) draw();
  };
  let frame = 0;
  tick(); // on touch screens this only follows the page colour shift
}
