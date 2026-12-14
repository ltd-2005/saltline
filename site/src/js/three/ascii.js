import * as THREE from 'three';
import { buildModel } from './models.js';
import { pointer } from '../pointer.js';
import { sound } from '../sound/engine.js';
import { lowPower } from '../perf.js';

/*
 * Renders a three.js object as text: each screen cell samples a tiny render
 * of the scene and draws a glyph whose density matches the light there.
 *   data-ascii="mic"            model key (see models.js)
 *   data-cell="8"               cell width in CSS px (clamped 6 to 8 for detail)
 *   data-spin="0.3"             steady turn in radians a second (on top of the pointer)
 *   data-tone="ink|paper"       glyph colour
 *   data-interactive            drag to spin, click to strike a note
 */

// 14 steps of density, mapped to light and depth (fog darkens the far side).
// ▒ is a half-tone block, █ a solid one; both are drawn as rects, so no extra font is needed.
const RAMP = ' .:-;i1tLC0@▒█';
let atlasTex = null;

async function glyphAtlas() {
  if (atlasTex) return atlasTex;
  try { await document.fonts.load('500 64px "Martian Mono Variable"', RAMP); } catch (e) { /* fallback font is fine */ }
  const n = RAMP.length;
  const size = 64;
  const c = document.createElement('canvas');
  c.width = size * n; c.height = size;
  const x = c.getContext('2d');
  x.fillStyle = '#fff';
  x.font = '500 62px "Martian Mono Variable", monospace';
  x.textAlign = 'center'; x.textBaseline = 'middle';
  [...RAMP].forEach((ch, i) => {
    if (ch === '█' || ch === '▒') {
      x.globalAlpha = ch === '█' ? 1 : 0.5;
      x.fillRect(i * size + size * 0.1, size * 0.04, size * 0.8, size * 0.92);
      x.globalAlpha = 1;
    } else {
      x.fillText(ch, i * size + size / 2, size / 2 + 3);
      // a little extra weight: stroke the glyph too
      x.lineWidth = 2; x.strokeStyle = '#fff'; x.strokeText(ch, i * size + size / 2, size / 2 + 3);
    }
  });
  atlasTex = new THREE.CanvasTexture(c);
  atlasTex.minFilter = THREE.LinearFilter;
  atlasTex.magFilter = THREE.LinearFilter;
  atlasTex.generateMipmaps = false;
  return atlasTex;
}

const vert = /* glsl */`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

const frag = /* glsl */`
precision highp float;
varying vec2 vUv;
uniform sampler2D tScene;
uniform sampler2D tGlyphs;
uniform vec2 uCells;
uniform vec2 uMouse;
uniform float uAspect;
uniform float uHover;
uniform float uMode;
uniform float uCount;
uniform float uTime;
uniform float uLevel;
uniform float uReveal;
uniform vec3 uInk;
uniform vec3 uAccent;

float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }

void main(){
  vec2 cell = floor(vUv * uCells);
  vec2 local = fract(vUv * uCells);
  vec2 cuv = (cell + 0.5) / uCells;
  vec4 s = texture2D(tScene, cuv);
  float lum = dot(s.rgb, vec3(0.299, 0.587, 0.114));
  lum = pow(smoothstep(0.03, 0.82, lum), 0.8) * s.a;   // more contrast, fuller mid-tones

  // reveal: cells switch on in a noisy sweep from bottom to top
  float rv = smoothstep(uReveal - 0.15, uReveal, (1.0 - cuv.y) * 0.7 + hash(cell) * 0.3);
  lum *= 1.0 - rv;

  // pointer heat: cells near the cursor run hotter and turn accent
  vec2 d = (cuv - uMouse) * vec2(uAspect, 1.0);
  float heat = smoothstep(0.22, 0.0, length(d)) * uHover;
  float on = step(0.035, lum);
  lum = clamp(lum + heat * 0.35 * on + uLevel * 0.25 * on * hash(cell + floor(uTime * 12.0)), 0.0, 1.0);

  float a = 0.0;
  if (uMode < 0.5) {
    // EQ bars: a vertical bar per cell, height = brightness
    float gx = 0.1;
    float h = lum * 0.94;
    a = step(gx, local.x) * step(local.x, 1.0 - gx) * step(0.03, local.y) * step(local.y, h) * on;
  } else {
    float idx = floor(lum * (uCount - 1.0) + 0.5);
    vec2 g = vec2((idx + local.x) / uCount, local.y);
    a = texture2D(tGlyphs, g).r * on;
  }
  float hot = max(heat * on, step(0.965, lum) * 0.0);
  vec3 col = mix(uInk, uAccent, clamp(hot * 1.6, 0.0, 1.0));
  gl_FragColor = vec4(col, a);
}`;

export class AsciiObject {
  constructor(el) {
    this.el = el;
    this.kind = el.dataset.ascii || 'mic';
    this.mode = 1; // every object prints as characters now (the old EQ-bar look is retired)
    this.cellPx = Math.max(6, Math.min(8, parseFloat(el.dataset.cell || 8)));
    this.spin = parseFloat(el.dataset.spin || 0.22); // idle turn, radians a second
    this.near = 0;
    this.spinAngle = 0;
    this.tone = el.dataset.tone || 'ink';
    this.zoom = parseFloat(el.dataset.zoom || 1.15);   // >1 fills more of the frame
    this.visible = false;
    this.hover = 0;
    this.level = 0;
    this.rot = { x: 0, y: 0, vx: 0, vy: 0 };
    this.drag = null;
    this.extra = { drag: 0 };
    this.reveal = -0.1;
    this.scrollSpin = 0;
    this.t0 = performance.now(); this.last = this.t0;
    this.init();
  }

  async init() {
    const canvas = document.createElement('canvas');
    this.el.appendChild(canvas);
    this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'high-performance' });
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowPower ? 1.25 : 1.5));

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog(0x000000, 5, 10); // depth cue: far surfaces print lighter glyphs
    this.camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
    this.camera.position.set(0, 0, 7.2);
    this.scene.add(new THREE.AmbientLight(0xffffff, 0.12));
    this.key = new THREE.DirectionalLight(0xffffff, 1.7);
    this.key.position.set(2, 3, 4);
    this.scene.add(this.key);
    const rim = new THREE.DirectionalLight(0xffffff, 1.2);
    rim.position.set(-4, -1, -3);
    this.scene.add(rim);
    this.point = new THREE.PointLight(0xffffff, 6, 8, 1.6);
    this.scene.add(this.point);

    this.model = await buildModel(this.kind);
    this.scene.add(this.model);

    this.rt = new THREE.WebGLRenderTarget(8, 8, { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
    const ink = this.tone === 'paper' ? new THREE.Color('#f3f2ee') : new THREE.Color('#0c0c0b');
    this.mat = new THREE.ShaderMaterial({
      vertexShader: vert, fragmentShader: frag, transparent: true,
      uniforms: {
        tScene: { value: this.rt.texture }, tGlyphs: { value: await glyphAtlas() },
        uCells: { value: new THREE.Vector2(1, 1) }, uMouse: { value: new THREE.Vector2(-1, -1) },
        uAspect: { value: 1 }, uHover: { value: 0 }, uMode: { value: this.mode }, uCount: { value: RAMP.length },
        uTime: { value: 0 }, uLevel: { value: 0 }, uReveal: { value: 1.2 },
        uInk: { value: ink }, uAccent: { value: new THREE.Color('#ff4a14') },
      },
    });
    this.post = new THREE.Scene();
    this.postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.post.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.mat));

    this.resize();
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(this.el);
    // runs only near the screen; the prewarm below has already compiled and drawn it once
    this.io = new IntersectionObserver(([e]) => { this.visible = e.isIntersecting; }, { rootMargin: '15% 0px' });
    this.io.observe(this.el);
    // the glyph sweep plays when it is really on screen
    this.io2 = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !this.revealed) { this.revealed = true; this.playReveal(); this.io2.disconnect(); }
    }, { threshold: 0.08 });
    this.io2.observe(this.el);
    if (this.el.hasAttribute('data-interactive')) this.bindDrag();
    this.ready = true;
    this.prewarm();
  }

  // compile both shaders and draw one frame at idle time, long before the object is reached,
  // so the first frame on screen costs no more than any other
  prewarm() {
    const idle = window.requestIdleCallback ? (f) => requestIdleCallback(f, { timeout: 1500 }) : (f) => setTimeout(f, 60);
    idle(() => {
      try {
        this.renderer.compile(this.scene, this.camera);
        this.renderer.compile(this.post, this.postCam);
        const v = this.visible; this.visible = true; this.render(true); this.visible = v;
      } catch (e) { /* first real frame will compile instead */ }
    });
  }

  playReveal() {
    const start = performance.now();
    const dur = 1600;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      this.reveal = -0.1 + (1 - Math.pow(1 - p, 3)) * 1.4;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  bindDrag() {
    const el = this.el;
    el.addEventListener('pointerdown', (e) => {
      this.drag = { x: e.clientX, y: e.clientY, t: performance.now(), moved: 0 };
      el.setPointerCapture(e.pointerId);
      el.style.cursor = 'grabbing';
    });
    el.addEventListener('pointermove', (e) => {
      if (!this.drag) return;
      const dx = e.clientX - this.drag.x, dy = e.clientY - this.drag.y;
      this.drag.x = e.clientX; this.drag.y = e.clientY; this.drag.moved += Math.abs(dx) + Math.abs(dy);
      this.rot.vy = dx * 0.006; this.rot.vx = dy * 0.004;
      this.extra.drag = dx * 0.4;
    });
    const up = () => {
      if (!this.drag) return;
      if (this.drag.moved < 6) this.strike();
      this.drag = null; el.style.cursor = '';
    };
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
  }

  strike() {
    this.pulse = 1;
    sound.ui.strike(this.kind);
  }

  resize() {
    const r = this.el.getBoundingClientRect();
    const w = Math.max(2, r.width), h = Math.max(2, r.height);
    this.w = w; this.h = h;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    const cols = Math.max(8, Math.round(w / this.cellPx));
    const rows = Math.max(8, Math.round(h / (this.cellPx * 1.5)));
    this.rt.setSize(cols, rows);
    this.mat.uniforms.uCells.value.set(cols, rows);
    this.mat.uniforms.uAspect.value = w / h;
    // keep the object inside the frame on tall/narrow containers
    const fit = Math.max(1, (1 / this.camera.aspect) * 0.9);
    this.camera.position.z = (7.2 * fit) / this.zoom;
    this.scene.fog.near = this.camera.position.z - 1.6;
    this.scene.fog.far = this.camera.position.z + 3.2;
  }

  render(force) {
    if (!this.ready || !this.visible || document.hidden) return;
    const now = performance.now();
    // glyphs step anyway, so 30 fps reads the same as 60 and halves the cost
    if (!force && !this.drag && now - (this.lastDraw || 0) < 30) return;
    this.lastDraw = now;
    const dt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    const t = (now - this.t0) / 1000;
    const r = this.el.getBoundingClientRect();
    const mx = (pointer.x - r.left) / r.width, my = (pointer.y - r.top) / r.height;
    const inside = mx > -0.1 && mx < 1.1 && my > -0.1 && my < 1.1;
    this.hover += ((inside && pointer.active ? 1 : 0) - this.hover) * 0.08;
    const lvl = sound.level();
    this.level += (lvl - this.level) * 0.2;
    // pointer in -1..1 relative to the element centre (clamped)
    const live = pointer.active && pointer.x > -9000;
    this.px = (this.px || 0) + ((live ? THREE.MathUtils.clamp(mx * 2 - 1, -1.3, 1.3) : 0) - (this.px || 0)) * 0.08;
    this.py = (this.py || 0) + ((live ? THREE.MathUtils.clamp(my * 2 - 1, -1.3, 1.3) : 0) - (this.py || 0)) * 0.08;
    const px = this.px, py = this.py;

    // how close the cursor is: 1 over the object, fading to 0 about a third of a screen away
    const dxr = Math.max(r.left - pointer.x, 0, pointer.x - r.right);
    const dyr = Math.max(r.top - pointer.y, 0, pointer.y - r.bottom);
    const reach = Math.max(window.innerWidth, window.innerHeight) * 0.35;
    const nearT = live ? THREE.MathUtils.smoothstep(1 - Math.hypot(dxr, dyr) / reach, 0, 1) : 0;
    this.near += (nearT - this.near) * 0.06;
    const near = this.near;

    // idle: a slow turn. Near the cursor: stop turning, swing round to face it and follow it.
    if (!this.drag) { this.rot.vy *= 0.94; this.rot.vx *= 0.9; this.extra.drag *= 0.94; }
    this.rot.y += this.rot.vy; this.rot.x += this.rot.vx;
    this.rot.x *= 0.96;
    this.spinAngle += this.spin * dt * (1 - near);
    const face = Math.round(this.spinAngle / (Math.PI * 2)) * Math.PI * 2; // nearest front-facing turn
    const idleY = this.spinAngle + Math.sin(t * 0.35) * 0.12 + px * 0.25;
    const trackY = face + px * 1.25;           // up to about 90 degrees either way
    const idleX = Math.cos(t * 0.3) * 0.05 + py * 0.12;
    const trackX = py * 0.65;
    const ty = idleY + (trackY - idleY) * near + this.rot.y + this.scrollSpin;
    const tx = idleX + (trackX - idleX) * near + this.rot.x;
    this.model.rotation.y += (ty - this.model.rotation.y) * 0.07;
    this.model.rotation.x += (tx - this.model.rotation.x) * 0.07;
    this.pulse = (this.pulse || 0) * 0.9;
    this.model.scale.setScalar(1 + this.pulse * 0.12 + this.level * 0.05);
    this.model.position.y = Math.sin(t * 0.8) * 0.06;
    if (this.model.userData.update) this.model.userData.update(t, this.level, { x: px, y: py }, dt, this.extra);

    this.key.position.set(px * 4, -py * 3 + 1.5, 4);
    this.point.position.set(px * 2.4, -py * 2, 2.2);
    this.point.intensity = 2 + this.hover * 7;

    this.renderer.setRenderTarget(this.rt);
    this.renderer.clear();
    this.renderer.render(this.scene, this.camera);
    this.renderer.setRenderTarget(null);
    const u = this.mat.uniforms;
    u.uMouse.value.set(mx, 1 - my);
    u.uHover.value = this.hover;
    u.uTime.value = t;
    u.uLevel.value = this.level;
    u.uReveal.value = this.reveal;
    this.renderer.render(this.post, this.postCam);
  }

  dispose() {
    this.ro?.disconnect(); this.io?.disconnect(); this.io2?.disconnect();
    this.renderer?.dispose(); this.rt?.dispose();
  }
}

const instances = [];
export function initAscii(root = document) {
  root.querySelectorAll('[data-ascii]').forEach((el) => instances.push(new AsciiObject(el)));
  return instances;
}
export function renderAscii() { for (const i of instances) i.render(); }
export function asciiFor(el) { return instances.find((i) => i.el === el); }
