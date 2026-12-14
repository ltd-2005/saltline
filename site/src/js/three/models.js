import * as THREE from 'three';

/*
 * Studio objects used by the EQ / ASCII renderer.
 *
 * ── Swapping in real models ──────────────────────────────────────────────
 * Drop a .glb into /public/models/ and point its key at it below, e.g.
 *     mic: '/models/mic.glb',
 * The loader centres it, scales it to fit, and (by default) gives it the
 * plain white material the glyph shader expects, so any model reads well.
 * Set KEEP_MATERIALS to true if you want the model's own materials instead.
 * Every key below is used somewhere on the site via data-ascii="key".
 */
export const MODEL_FILES = {
  mic: null,
  speaker: null,
  fader: null,
  vinyl: null,
  wave: null,
  knob: null,
  headphones: null,
  tape: null,
  deck: null,
};
export const KEEP_MATERIALS = false;

const white = () => new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.42, metalness: 0.08 });
const grey = (v = 0.55) => new THREE.MeshStandardMaterial({ color: new THREE.Color(v, v, v), roughness: 0.6, metalness: 0.0 });

function lathe(points, segs = 64, mat = white()) {
  const g = new THREE.LatheGeometry(points.map(([x, y]) => new THREE.Vector2(x, y)), segs);
  return new THREE.Mesh(g, mat);
}

// ── Microphone: large-diaphragm condenser in a shock mount
function mic() {
  const g = new THREE.Group();
  // grille: a sphere with ring ridges
  const head = new THREE.Group();
  const basket = new THREE.Mesh(new THREE.SphereGeometry(0.62, 48, 32, 0, Math.PI * 2, 0, Math.PI * 0.62), white());
  basket.scale.set(1, 1.18, 1);
  head.add(basket);
  for (let i = 0; i < 9; i++) {
    const y = 0.62 - i * 0.11;
    const r = Math.sqrt(Math.max(0.0001, 0.62 * 0.62 - (y / 1.18) ** 2 * 0.6)) * 1.02;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.018, 8, 64), grey(0.75));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = y * 0.9;
    head.add(ring);
  }
  head.position.y = 0.95;
  g.add(head);
  // body
  const body = lathe([[0, -1.2], [0.36, -1.2], [0.44, -1.0], [0.5, 0.2], [0.56, 0.4], [0.6, 0.55], [0, 0.55]], 64);
  g.add(body);
  const badge = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.04, 24), grey(0.2));
  badge.rotation.x = Math.PI / 2; badge.position.set(0, 0.1, 0.52);
  g.add(badge);
  // shock mount rings
  const mount = new THREE.Group();
  for (const y of [-0.55, 0.15]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.04, 12, 72), grey(0.45));
    ring.rotation.x = Math.PI / 2; ring.position.y = y; mount.add(ring);
  }
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.72, 8), grey(0.45));
    rod.position.set(Math.cos(a) * 0.82, -0.2, Math.sin(a) * 0.82); mount.add(rod);
  }
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.9, 12), grey(0.4));
  arm.position.set(0, -1.3, 0); mount.add(arm);
  g.add(mount);
  g.userData.update = (t, lvl) => { head.scale.setScalar(1 + lvl * 0.08); mount.rotation.y = Math.sin(t * 0.4) * 0.15; };
  return g;
}

// ── Speaker: a woofer cone that pumps with the audio
function speaker() {
  const g = new THREE.Group();
  const frame = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.08, 16, 96), grey(0.5));
  g.add(frame);
  const cone = lathe([[0.22, -0.02], [0.4, -0.12], [0.7, -0.26], [0.92, -0.34], [0.98, -0.3], [1.02, -0.22]], 96);
  cone.rotation.x = -Math.PI / 2; cone.position.z = 0.32;
  const coneGroup = new THREE.Group(); coneGroup.add(cone);
  const surround = new THREE.Mesh(new THREE.TorusGeometry(0.96, 0.07, 16, 96), white());
  surround.position.z = 0.02; coneGroup.add(surround);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.26, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), white());
  cap.rotation.x = Math.PI / 2; cap.position.z = 0.28; cap.scale.set(1, 0.5, 1); coneGroup.add(cap);
  g.add(coneGroup);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.06, 12), grey(0.7));
    bolt.rotation.x = Math.PI / 2; bolt.position.set(Math.cos(a) * 1.14, Math.sin(a) * 1.14, 0.04); g.add(bolt);
  }
  const back = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, 0.5, 48), grey(0.35));
  back.rotation.x = Math.PI / 2; back.position.z = -0.3; g.add(back);
  g.userData.update = (t, lvl) => {
    const pump = Math.sin(t * 9.4) * 0.03 + lvl * 0.35;
    coneGroup.position.z = pump * 0.4;
  };
  return g;
}

// ── Fader: a long-throw console fader. The cap follows the pointer.
function fader() {
  const g = new THREE.Group();
  const plate = new THREE.Mesh(new THREE.BoxGeometry(0.9, 2.8, 0.08), grey(0.35));
  g.add(plate);
  const slot = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.3, 0.1), grey(0.08));
  slot.position.z = 0.01; g.add(slot);
  for (let i = 0; i <= 10; i++) {
    const tick = new THREE.Mesh(new THREE.BoxGeometry(i % 5 === 0 ? 0.22 : 0.12, 0.018, 0.02), white());
    tick.position.set(-0.3, -1.1 + i * 0.22, 0.05); g.add(tick);
    const tick2 = tick.clone(); tick2.position.x = 0.3; g.add(tick2);
  }
  const cap = new THREE.Group();
  const capBody = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.34, 0.36), white());
  const capLine = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.03, 0.37), grey(0.1));
  const ridge1 = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.62, 24, 1, false, 0, Math.PI), white());
  ridge1.rotation.z = Math.PI / 2; ridge1.position.set(0, 0.12, 0.18); ridge1.scale.set(1, 1, 0.55);
  cap.add(capBody, capLine, ridge1);
  cap.position.z = 0.24; g.add(cap);
  g.userData.capTarget = 0;
  g.userData.update = (t, lvl, p) => {
    const target = THREE.MathUtils.clamp(-p.y * 1.1 + lvl * 0.6, -1.0, 1.0);
    cap.position.y += (target - cap.position.y) * 0.08;
  };
  g.rotation.z = -0.18;
  return g;
}

// ── Vinyl: a record with grooves and a label, spinning on a platter
function vinyl() {
  const g = new THREE.Group();
  const pts = [[0.05, 0], [0.34, 0], [0.34, 0.012]];
  for (let i = 0; i < 26; i++) { const r = 0.38 + i * 0.024; pts.push([r, 0.012 + (i % 2) * 0.006]); }
  pts.push([1.04, 0.012], [1.06, 0], [0.05, -0.01]);
  const disc = lathe(pts, 128, grey(0.62));
  const label = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.03, 64), white());
  label.position.y = 0.01;
  const mark = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.035, 0.05), grey(0.1));
  mark.position.set(0.12, 0.02, 0);
  const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.12, 16), grey(0.9));
  const rec = new THREE.Group(); rec.add(disc, label, mark, spindle);
  g.add(rec);
  // tone arm
  const arm = new THREE.Group();
  const pivot = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.16, 24), white());
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.1, 12), white());
  tube.rotation.z = Math.PI / 2; tube.position.set(-0.55, 0.12, 0);
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.05, 0.1), white());
  head.position.set(-1.1, 0.08, 0);
  arm.add(pivot, tube, head);
  arm.position.set(1.25, 0.06, -0.5); arm.rotation.y = -0.5;
  g.add(arm);
  g.rotation.x = 1.15;
  g.userData.spin = 0;
  g.userData.update = (t, lvl, p, dt, extra) => {
    g.userData.spin += (dt || 0.016) * (3.49 + (extra?.drag || 0));
    rec.rotation.y = -g.userData.spin;
  };
  return g;
}

// ── Waveform: a field of bars that moves with the audio
function wave() {
  const g = new THREE.Group();
  const bars = [];
  const n = 36;
  for (let i = 0; i < n; i++) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1, 0.3), white());
    m.position.x = (i - n / 2) * 0.095;
    g.add(m); bars.push(m);
  }
  g.userData.update = (t, lvl, p) => {
    bars.forEach((b, i) => {
      const x = i / n;
      const v = 0.12 + Math.abs(Math.sin(x * 9 + t * 2.2) * Math.cos(x * 3.3 - t * 1.3)) * (0.9 + lvl * 2.2) + Math.exp(-((x - (p.x * 0.5 + 0.5)) ** 2) * 60) * 0.8;
      b.scale.y += (v * 1.6 - b.scale.y) * 0.18;
    });
  };
  g.rotation.y = -0.5;
  return g;
}

// ── Knob: a stepped mastering knob that turns toward the pointer
function knob() {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.05, 96), grey(0.3));
  g.add(base);
  for (let i = 0; i < 24; i++) {
    const a = -Math.PI * 0.75 + (i / 23) * Math.PI * 1.5;
    const tick = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, i % 4 === 0 ? 0.2 : 0.1), white());
    tick.position.set(Math.sin(a) * 1.02, 0.04, -Math.cos(a) * 1.02); tick.rotation.y = -a; g.add(tick);
  }
  const k = new THREE.Group();
  const pts = [[0, 0], [0.78, 0], [0.8, 0.05], [0.74, 0.5], [0.66, 0.56], [0, 0.58]];
  k.add(lathe(pts, 48));
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    const r = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.42, 0.06), white());
    r.position.set(Math.cos(a) * 0.78, 0.26, Math.sin(a) * 0.78); r.rotation.y = -a; r.rotation.z = 0.08; k.add(r);
  }
  const line = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.03, 0.5), grey(0.05));
  line.position.set(0, 0.6, -0.36); k.add(line);
  g.add(k);
  g.rotation.x = 1.0;
  g.userData.update = (t, lvl, p) => {
    const target = THREE.MathUtils.clamp(p.x, -1, 1) * Math.PI * 0.75;
    k.rotation.y += (-target - k.rotation.y) * 0.06;
  };
  return g;
}

// ── Headphones
function headphones() {
  const g = new THREE.Group();
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.07, 16, 64, Math.PI), white());
  band.position.y = 0.1; g.add(band);
  const pad = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.035, 8, 64, Math.PI), grey(0.4));
  pad.position.y = 0.06; pad.position.z = 0.02; g.add(pad);
  for (const s of [-1, 1]) {
    const cup = lathe([[0, -0.2], [0.38, -0.2], [0.46, -0.1], [0.46, 0.14], [0.36, 0.2], [0, 0.2]], 48);
    cup.rotation.z = Math.PI / 2; cup.position.set(s * 0.98, -0.25, 0);
    const cushion = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.1, 16, 48), grey(0.5));
    cushion.rotation.y = Math.PI / 2; cushion.position.set(s * 0.8, -0.25, 0);
    const yoke = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.5, 0.08), grey(0.6));
    yoke.position.set(s * 0.98, 0.08, 0);
    g.add(cup, cushion, yoke);
  }
  g.userData.update = (t, lvl) => { g.children.forEach((c, i) => { if (i > 1) c.position.x *= 1; }); g.scale.setScalar(1 + lvl * 0.05); };
  return g;
}

// ── Tape reel
function tape() {
  const g = new THREE.Group();
  const reel = new THREE.Group();
  for (const z of [-0.14, 0.14]) {
    const flange = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 0.03, 96), grey(0.7));
    flange.rotation.x = Math.PI / 2; flange.position.z = z; reel.add(flange);
  }
  const pack = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.26, 96), grey(0.25));
  pack.rotation.x = Math.PI / 2; reel.add(pack);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.34, 6), white());
  hub.rotation.x = Math.PI / 2; reel.add(hub);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.36, 32), white());
    hole.rotation.x = Math.PI / 2; hole.position.set(Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0); hole.scale.set(1, 1, 1.02);
    reel.add(hole);
  }
  g.add(reel);
  g.userData.update = (t, lvl, p, dt) => { reel.rotation.z -= (dt || 0.016) * (1.2 + lvl * 4); };
  g.rotation.y = 0.5;
  return g;
}


// ── Reel-to-reel tape machine: the detailed one for the story section
function deck() {
  const g = new THREE.Group();
  const W = 2.6, H = 2.2, D = 0.55;
  // cabinet with a recessed front panel and side cheeks
  const cab = new THREE.Mesh(new THREE.BoxGeometry(W, H, D), grey(0.32));
  g.add(cab);
  const panel = new THREE.Mesh(new THREE.BoxGeometry(W - 0.14, H - 0.14, 0.04), grey(0.2));
  panel.position.z = D / 2 + 0.01; g.add(panel);
  for (const sx of [-1, 1]) {
    const cheek = new THREE.Mesh(new THREE.BoxGeometry(0.1, H + 0.08, D + 0.12), grey(0.55));
    cheek.position.x = sx * (W / 2 + 0.05); g.add(cheek);
  }
  const front = D / 2 + 0.03;
  // two reels with spokes, flanges and a wound pack of tape
  const reels = [];
  const makeReel = (x, pack) => {
    const r = new THREE.Group();
    const flange = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.025, 96), white());
    flange.rotation.x = Math.PI / 2; flange.position.z = 0.12; r.add(flange);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.5;
      const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.04, 32), grey(0.04));
      hole.rotation.x = Math.PI / 2; hole.position.set(Math.cos(a) * 0.32, Math.sin(a) * 0.32, 0.125); r.add(hole);
    }
    const wound = new THREE.Mesh(new THREE.CylinderGeometry(pack, pack, 0.1, 96), grey(0.07));
    wound.rotation.x = Math.PI / 2; wound.position.z = 0.06; r.add(wound);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.2, 6), grey(0.8));
    hub.rotation.x = Math.PI / 2; hub.position.z = 0.14; r.add(hub);
    const back = flange.clone(); back.position.z = 0.0; r.add(back);
    r.position.set(x, 0.42, front);
    g.add(r); reels.push(r);
    return r;
  };
  makeReel(-0.66, 0.46);
  makeReel(0.66, 0.3);
  // head block, capstan, pinch roller and guides along the bottom
  const heads = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.22, 0.16), grey(0.35));
  heads.position.set(0, -0.42, front + 0.08); g.add(heads);
  for (let i = 0; i < 3; i++) {
    const h = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.16, 24), white());
    h.position.set(-0.22 + i * 0.22, -0.3, front + 0.12); g.add(h);
  }
  const capstan = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.3, 16), grey(0.9));
  capstan.rotation.x = Math.PI / 2; capstan.position.set(0.5, -0.34, front + 0.15); g.add(capstan);
  const pinch = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.12, 32), grey(0.2));
  pinch.rotation.x = Math.PI / 2; pinch.position.set(0.62, -0.46, front + 0.12); g.add(pinch);
  for (const x of [-1.05, 1.05]) {
    const guide = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.14, 24), white());
    guide.rotation.x = Math.PI / 2; guide.position.set(x, -0.3, front + 0.1); g.add(guide);
  }
  // the tape itself: reel → guide → heads → capstan → guide → reel
  const path = [[-0.66, -0.04], [-1.05, -0.3], [-0.35, -0.24], [0.35, -0.24], [0.5, -0.3], [1.05, -0.3], [0.66, 0.12]];
  for (let i = 0; i < path.length - 1; i++) {
    const [x0, y0] = path[i], [x1, y1] = path[i + 1];
    const len = Math.hypot(x1 - x0, y1 - y0);
    const seg = new THREE.Mesh(new THREE.BoxGeometry(len, 0.012, 0.08), grey(0.12));
    seg.position.set((x0 + x1) / 2, (y0 + y1) / 2, front + 0.11);
    seg.rotation.z = Math.atan2(y1 - y0, x1 - x0); g.add(seg);
  }
  // two VU meters with needles
  const needles = [];
  for (const x of [-0.55, 0.0]) {
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.26, 0.06), grey(0.3));
    box.position.set(x, -0.78, front + 0.02); g.add(box);
    const face = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.2, 0.02), white());
    face.position.set(x, -0.78, front + 0.05); g.add(face);
    const n = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.17, 0.01), grey(0.05));
    n.geometry.translate(0, 0.085, 0);
    n.position.set(x, -0.87, front + 0.065); g.add(n); needles.push(n);
  }
  // knobs and transport keys
  const knobs = [];
  for (let i = 0; i < 4; i++) {
    const k = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.08, 24), grey(0.25));
    k.rotation.x = Math.PI / 2; k.position.set(0.42 + (i % 2) * 0.2, -0.7 - Math.floor(i / 2) * 0.17, front + 0.05);
    g.add(k); knobs.push(k);
  }
  for (let i = 0; i < 5; i++) {
    const key = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.07, 0.07), i === 2 ? grey(0.1) : white());
    key.position.set(-0.74 + i * 0.2, -0.99, front + 0.04); g.add(key);
  }
  for (let i = 0; i < 18; i++) { // vent slots along the top edge
    const v = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.012, 0.02), grey(0.15));
    v.position.set(-0.85 + i * 0.1, 0.99, front + 0.01); g.add(v);
  }
  g.userData.update = (t, lvl, p, dt) => {
    const d = (dt || 0.016) * (1.1 + lvl * 4);
    reels[0].rotation.z -= d * 0.7; reels[1].rotation.z -= d;
    needles.forEach((n, i) => { n.rotation.z = -0.55 + 0.35 * Math.abs(Math.sin(t * (2.1 + i * 0.7))) + lvl * 0.7; });
  };
  return g;
}

export const BUILDERS = { mic, speaker, fader, vinyl, wave, knob, headphones, tape, deck };

function normalise(obj, size = 2.4) {
  const box = new THREE.Box3().setFromObject(obj);
  const s = box.getSize(new THREE.Vector3());
  const c = box.getCenter(new THREE.Vector3());
  obj.position.sub(c);
  const wrap = new THREE.Group();
  wrap.add(obj);
  wrap.scale.setScalar(size / Math.max(s.x, s.y, s.z));
  return wrap;
}

export async function buildModel(kind) {
  const file = MODEL_FILES[kind];
  if (file) {
    try {
      const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js');
      const url = file.startsWith('/') ? import.meta.env.BASE_URL.replace(/\/$/, '') + file : file;
      const gltf = await new GLTFLoader().loadAsync(url);
      const root = gltf.scene;
      if (!KEEP_MATERIALS) root.traverse((o) => { if (o.isMesh) o.material = white(); });
      return normalise(root, 2.6);
    } catch (e) {
      console.warn(`[saltline] Could not load ${file}, using the placeholder ${kind}.`, e);
    }
  }
  const build = BUILDERS[kind] || BUILDERS.mic;
  const model = build();
  const wrap = new THREE.Group();
  wrap.add(model);
  wrap.userData.update = model.userData.update;
  wrap.userData.inner = model;
  return wrap;
}
