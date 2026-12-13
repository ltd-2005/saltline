import * as THREE from 'three';
import { buildModel } from './models.js';
import { pointer } from '../pointer.js';
import { sound } from '../sound/engine.js';

/*
 * Renders a three.js object as text: each screen cell samples a tiny render
 * of the scene and draws a glyph whose density matches the light there.
 *   data-ascii="mic"            model key (see models.js)
 *   data-glyphs="bars|ascii"    bars = little EQ bars, ascii = character ramp
 *   data-cell="11"              cell size in CSS px
 *   data-tone="ink|paper"       glyph colour
 *   data-interactive            drag to spin, click to strike a note
 */

const RAMP = ' .·:-=+*#%@';
let atlasTex = null;

async function glyphAtlas() {
  if (atlasTex) return atlasTex;
  try { await document.fonts.load('600 64px "Geist Mono Variable"'); } catch (e) { /* fallback font is fine */ }
  const n = RAMP.length;
  const size = 64;
  const c = document.createElement('canvas');
  c.width = size * n; c.height = size;
  const x = c.getContext('2d');
  x.fillStyle = '#fff';
  x.font = '600 56px "Geist Mono Variable", monospace';
  x.textAlign = 'center'; x.textBaseline = 'middle';
  [...RAMP].forEach((ch, i) => x.fillText(ch, i * size + size / 2, size / 2 + 3));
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
  lum = smoothstep(0.03, 0.95, lum) * s.a;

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
    float gx = 0.2;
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
    this.mode = el.dataset.glyphs === 'ascii' ? 1 : 0;
    this.cellPx = parseFloat(el.dataset.cell || (this.mode ? 12 : 9));
    this.tone = el.dataset.tone || 'ink';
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
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    this.scene = new THREE.Scene();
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
    this.io = new IntersectionObserver(([e]) => {
      this.visible = e.isIntersecting;
      if (this.visible && !this.revealed) { this.revealed = true; this.playReveal(); }
    }, { rootMargin: '10% 0px' });
    this.io.observe(this.el);
    if (this.el.hasAttribute('data-interactive')) this.bindDrag();
    this.ready = true;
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
    const rows = Math.max(8, Math.round(h / (this.cellPx * (this.mode ? 1.55 : 1.25))));
    this.rt.setSize(cols, rows);
    this.mat.uniforms.uCells.value.set(cols, rows);
    this.mat.uniforms.uAspect.value = w / h;
    // keep the object inside the frame on tall/narrow containers
    const fit = Math.max(1, (1 / this.camera.aspect) * 0.9);
    this.camera.position.z = 7.2 * fit;
  }

  render() {
    if (!this.ready || !this.visible) return;
    const now = performance.now();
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
    this.px = (this.px || 0) + ((live ? THREE.MathUtils.clamp(mx * 2 - 1, -1.6, 1.6) : 0) - (this.px || 0)) * 0.08;
    this.py = (this.py || 0) + ((live ? THREE.MathUtils.clamp(my * 2 - 1, -1.6, 1.6) : 0) - (this.py || 0)) * 0.08;
    const px = this.px, py = this.py;

    // look toward the pointer, plus drag inertia
    if (!this.drag) { this.rot.vy *= 0.94; this.rot.vx *= 0.9; this.extra.drag *= 0.94; }
    this.rot.y += this.rot.vy; this.rot.x += this.rot.vx;
    this.rot.x *= 0.96;
    const ty = px * 0.55 + this.rot.y + this.scrollSpin + Math.sin(t * 0.35) * 0.12;
    const tx = py * 0.32 + this.rot.x + Math.cos(t * 0.3) * 0.05;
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
    this.ro?.disconnect(); this.io?.disconnect();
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
