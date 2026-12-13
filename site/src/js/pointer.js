// One shared pointer state for every effect on the page.
export const pointer = { x: -9999, y: -9999, nx: 0, ny: 0, vx: 0, vy: 0, active: false, down: false };

let lx = 0, ly = 0;
window.addEventListener('pointermove', (e) => {
  pointer.vx = e.clientX - lx; pointer.vy = e.clientY - ly;
  lx = pointer.x = e.clientX; ly = pointer.y = e.clientY;
  pointer.nx = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.ny = (e.clientY / window.innerHeight) * 2 - 1;
  pointer.active = true;
}, { passive: true });
document.addEventListener('pointerleave', () => { pointer.active = false; });
window.addEventListener('pointerdown', () => { pointer.down = true; });
window.addEventListener('pointerup', () => { pointer.down = false; });
window.addEventListener('blur', () => { pointer.active = false; });
