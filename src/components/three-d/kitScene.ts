/** The grow tent kit as a cutaway: tent, LED, fan and filter, ducting, tray and (4×4) speed controller. Parts can lift out. */
import { add, basis, cross, mesh, mul, norm, smooth, Stage, vert, viewProjection, type Group, type Inst, type Mesh, type V3 } from './gl';
import { buildPlant, tube, type PlantGroups } from './plantModel';
import { FS, KIND, VS } from './shaders';

export type KitPart = 'tent' | 'light' | 'fan' | 'duct' | 'tray' | 'controller';
export type KitState = { size: 2 | 4; part: KitPart | null; open: boolean };

function quad(): Mesh { const m = mesh(); ([[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]] as const).forEach(([x, y]) => vert(m, [x, y, 0], [0, 0, 1], x + 0.5, y + 0.5)); m.i.push(0, 1, 2, 0, 2, 3); return m; }
function box(): Mesh {
  const m = mesh(); const faces: [V3, V3, V3][] = [[[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [-1, 0, 0], [0, 1, 0]], [[1, 0, 0], [0, 0, -1], [0, 1, 0]], [[-1, 0, 0], [0, 0, 1], [0, 1, 0]], [[0, 1, 0], [1, 0, 0], [0, 0, -1]], [[0, -1, 0], [1, 0, 0], [0, 0, 1]]];
  faces.forEach(([n, a, b]) => { const i0 = ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as const).map(([u, v]) => vert(m, add(mul(n, 0.5), add(mul(a, u / 2), mul(b, v / 2))), n, (u + 1) / 2, (v + 1) / 2)); m.i.push(i0[0], i0[1], i0[2], i0[0], i0[2], i0[3]); });
  return m;
}
/** Flexible duct: leaves the fan along +x, then hangs down outside the tent. */
function ductMesh(): Mesh {
  const m = mesh(); const P: V3[] = [[0, 0, 0], [0.45, 0, 0], [1.05, 0.05, 0], [1.12, -0.95, 0]]; const N = 34, S = 14, r = 0.13;
  const at = (t: number): V3 => { const u = 1 - t; return add(add(mul(P[0], u * u * u), mul(P[1], 3 * u * u * t)), add(mul(P[2], 3 * u * t * t), mul(P[3], t * t * t))); };
  for (let j = 0; j <= N; j++) { const t = j / N, c = at(t), a = at(Math.max(0, t - 0.01)), b = at(Math.min(1, t + 0.01)); const d = norm([b[0] - a[0], b[1] - a[1], b[2] - a[2]]); const z: V3 = [0, 0, 1], y = norm(cross(z, d)); for (let i = 0; i <= S; i++) { const g = i / S * Math.PI * 2; const n = add(mul(y, Math.cos(g)), mul(z, Math.sin(g))); vert(m, add(c, mul(n, r)), n, i / S, t); } }
  for (let j = 0; j < N; j++) for (let i = 0; i < S; i++) { const a = j * (S + 1) + i; m.i.push(a, a + S + 1, a + 1, a + 1, a + S + 1, a + S + 2); }
  return m;
}
/** Light volume under the panel: four sides, fading to nothing at the floor. */
function beamMesh(): Mesh { const m = mesh(); const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; for (let k = 0; k < 4; k++) { const a = c[k], b = c[(k + 1) % 4]; const i = vert(m, [a[0] * 0.5, 0, a[1] * 0.5], [0, 0, 1], 0, 0); vert(m, [b[0] * 0.5, 0, b[1] * 0.5], [0, 0, 1], 1, 0); vert(m, [b[0] * 0.78, -1, b[1] * 0.78], [0, 0, 1], 1, 1); vert(m, [a[0] * 0.78, -1, a[1] * 0.78], [0, 0, 1], 0, 1); m.i.push(i, i + 1, i + 2, i, i + 2, i + 3); } return m; }

const alongX = basis([0, 1, 0], [1, 0, 0]); // tube axis (+y) laid along +x
const PARTS: KitPart[] = ['tent', 'light', 'fan', 'duct', 'tray', 'controller'];
type Piece = { g: Group; part: KitPart; build: (w: number, h: number) => Inst[] };
/** Tip the panel toward the visitor so the diodes can be seen. */
const tilt = (list: Inst[], pivot: V3, a: number): Inst[] => { const c = Math.cos(a), s = Math.sin(a), h = [-Math.sin(a / 2), 0, 0, Math.cos(a / 2)]; return list.map(n => { const y = n.p[1] - pivot[1], z = n.p[2] - pivot[2]; const q = n.q ?? [0, 0, 0, 1]; return { ...n, p: [n.p[0], pivot[1] + y * c + z * s, pivot[2] - y * s + z * c] as V3, q: [h[3] * q[0] + h[0] * q[3], h[3] * q[1] - h[0] * q[2], h[3] * q[2] + h[0] * q[1], h[3] * q[3] - h[0] * q[0]] as [number, number, number, number] }; }); };

export class KitScene {
  stage: Stage; yaw = -0.42; yawVel = 0; dragging = false; spin = true;
  private pieces: Piece[] = []; private beam: Group; private plant: PlantGroups; private aspect = 1; private vp = new Float32Array(16); private w = 1; private h = 1; private first = true;
  private state: KitState = { size: 2, part: null, open: false }; private cur = { size: 2, open: 0, hi: PARTS.map(() => 0), any: 0 }; private built = 0; private tiltAt = 0;
  constructor(private canvas: HTMLCanvasElement) {
    const st = this.stage = new Stage(canvas, VS, FS); const Q = quad(), B = box(), T = tube(16, 1), T8 = tube(8, 1); const one = { doubleSided: false }, two = { doubleSided: true };
    const piece = (part: KitPart, m: Mesh, kind: number, o: object, build: Piece['build']) => this.pieces.push({ g: st.group(m, build(2, 4), kind, o), part, build });
    // Tent: reflective inside walls (only the faces you can look at are drawn), black front frame, green piping, poles.
    piece('tent', Q, KIND.wall, one, (w, h) => [{ p: [0, h / 2, -w / 2], s: [w, h, 1] }, { p: [-w / 2, h / 2, 0], q: basis([0, 0, -1], [0, 1, 0]), s: [w, h, 1] }, { p: [w / 2, h / 2, 0], q: basis([0, 0, 1], [0, 1, 0]), s: [w, h, 1] }, { p: [0, 0.005, 0], q: basis([1, 0, 0], [0, 0, -1]), s: [w, w, 1] }]);
    piece('tent', B, KIND.canvas, one, (w, h) => { const z = w / 2 + 0.03; return [{ p: [0, h - 0.17, z], s: [w + 0.06, 0.34, 0.04] }, { p: [0, 0.13, z], s: [w + 0.06, 0.26, 0.04] }, { p: [-w / 2 + 0.06, h / 2, z], s: [0.18, h, 0.04] }, { p: [w / 2 - 0.06, h / 2, z], s: [0.18, h, 0.04] }]; });
    piece('tent', B, KIND.trim, one, (w, h) => {
      const t = 0.028, a = w / 2 + 0.03; const out: Inst[] = [];
      for (const y of [0, h]) { for (const z of [-a, a + 0.02]) out.push({ p: [0, y, z], s: [w + 0.09, t, t] }); for (const x of [-a, a]) out.push({ p: [x, y, 0.01], s: [t, t, w + 0.09] }); }
      for (const x of [-a, a]) for (const z of [-a, a + 0.02]) out.push({ p: [x, h / 2, z], s: [t, h, t] });
      const z = a + 0.03, ix = w / 2 - 0.15; out.push({ p: [0, h - 0.34, z], s: [ix * 2, t * 0.7, t] }, { p: [0, 0.26, z], s: [ix * 2, t * 0.7, t] }, { p: [-ix, h / 2 - 0.04, z], s: [t * 0.7, h - 0.6, t] }, { p: [ix, h / 2 - 0.04, z], s: [t * 0.7, h - 0.6, t] });
      return out;
    });
    piece('tent', T8, KIND.metal, two, (w, h) => { const a = w / 2 - 0.05, r = 0.026; const out: Inst[] = []; for (const x of [-a, a]) for (const z of [-a, a]) out.push({ p: [x, 0.02, z], s: [r, h - 0.05, r] }); for (const z of [-a, a]) out.push({ p: [-a, h - 0.05, z], q: alongX, s: [r, a * 2, r] }); out.push({ p: [-a, h - 0.05, 0], q: alongX, s: [r, a * 2, r] }); return out; });
    // Light: slim panel, diode face down, four hangers.
    piece('light', B, KIND.plastic, one, (w, h) => [{ p: [0, h * 0.745, 0.06], s: [w * 0.60, 0.05, w * 0.42] }, { p: [0, h * 0.745 + 0.06, 0.06], s: [w * 0.22, 0.07, w * 0.14] }]);
    piece('light', Q, KIND.led, one, (w, h) => [{ p: [0, h * 0.745 - 0.027, 0.06], q: basis([1, 0, 0], [0, 0, 1]), s: [w * 0.575, w * 0.395, 1] }]);
    piece('light', T8, KIND.metal, two, (w, h) => [-1, 1].flatMap(x => [-1, 1].map(z => ({ p: [x * w * 0.27, h * 0.745, 0.06 + z * w * 0.17] as V3, s: [0.007, h * 0.255 - 0.05, 0.007] as V3 }))));
    // Inline fan and carbon filter, hung across the top at the back.
    const fy = (h: number) => h * 0.885, fz = (w: number) => -w * 0.26;
    piece('fan', tube(24, 1), KIND.filter, two, (w, h) => [{ p: [-w * 0.40, fy(h), fz(w)], q: alongX, s: [0.21, w * 0.42, 0.21] }]);
    piece('fan', T, KIND.plastic, two, (w, h) => [{ p: [w * 0.045, fy(h), fz(w)], q: alongX, s: [0.13, w * 0.24, 0.13] }, { p: [w * 0.085, fy(h), fz(w)], q: alongX, s: [0.205, w * 0.13, 0.205] }, { p: [-w * 0.415, fy(h), fz(w)], q: alongX, s: [0.215, 0.05, 0.215] }, { p: [w * 0.015, fy(h), fz(w)], q: alongX, s: [0.215, 0.05, 0.215] }]);
    piece('fan', T8, KIND.metal, two, (w, h) => [-0.30, -0.08, 0.15].map(x => ({ p: [w * x, fy(h) + 0.18, fz(w)] as V3, s: [0.008, h - fy(h) - 0.2, 0.008] as V3 })));
    piece('duct', ductMesh(), KIND.duct, two, (w, h) => [{ p: [w * 0.28, fy(h), fz(w)], s: [w * 0.22 + 0.42, 1.15, 1] }]);
    piece('tray', B, KIND.canvas, one, w => { const a = w * 0.455, t = 0.03, y = 0.14; return [{ p: [0, 0.03, 0], s: [a * 2, 0.03, a * 2] }, { p: [0, y / 2 + 0.02, a], s: [a * 2, y, t] }, { p: [0, y / 2 + 0.02, -a], s: [a * 2, y, t] }, { p: [a, y / 2 + 0.02, 0], s: [t, y, a * 2] }, { p: [-a, y / 2 + 0.02, 0], s: [t, y, a * 2] }]; });
    piece('tray', Q, KIND.wall, one, w => [{ p: [0, 0.05, 0], q: basis([1, 0, 0], [0, 0, -1]), s: [w * 0.89, w * 0.89, 1] }]);
    piece('tray', B, KIND.trim, one, w => { const a = w * 0.455, y = 0.165; return [{ p: [0, y, a], s: [a * 2, 0.018, 0.034] }, { p: [0, y, -a], s: [a * 2, 0.018, 0.034] }, { p: [a, y, 0], s: [0.034, 0.018, a * 2] }, { p: [-a, y, 0], s: [0.034, 0.018, a * 2] }]; });
    piece('controller', B, KIND.plastic, one, (w, h) => [{ p: [-w / 2 + 0.17, h * 0.52, w / 2 - 0.12], s: [0.24, 0.36, 0.09] }]);
    piece('controller', T, KIND.metal, two, (w, h) => [{ p: [-w / 2 + 0.17, h * 0.52 + 0.04, w / 2 - 0.08], q: basis([1, 0, 0], [0, 0, 1]), s: [0.065, 0.05, 0.065] }]);
    this.beam = st.group(beamMesh(), [{ p: [0, 0, 0], s: 1 }], KIND.beam, two);
    this.plant = buildPlant(st, { detail: 0.34, seed: 5, teeth: 3 });
  }
  set(s: Partial<KitState>) { this.state = { ...this.state, ...s }; }
  resize(w: number, h: number, dpr: number) { this.w = w; this.h = h; this.aspect = w / h; const W = Math.round(w * dpr), H = Math.round(h * dpr); if (this.canvas.width !== W || this.canvas.height !== H) { this.canvas.width = W; this.canvas.height = H; } }
  render(time: number, dt: number, still = false) {
    const s = this.state, c = this.cur, st = this.stage, gl = st.gl; const k = this.first || still ? 1 : 1 - Math.exp(-dt * 4.2); let moving = 0;
    const ease = (a: number, b: number) => { const v = a + (b - a) * k; moving = Math.max(moving, Math.abs(b - v)); return v; };
    c.size = ease(c.size, s.size); c.open = ease(c.open, s.open ? 1 : 0); c.hi = c.hi.map((v, i) => ease(v, s.part === PARTS[i] ? 1 : 0)); c.any = ease(c.any, s.part ? 1 : 0); this.first = false;
    const g = (c.size - 2) / 2, W = 2 + 2 * g, H = 4 + 1.6 * g;
    if (Math.abs(c.size - this.built) > 0.002) { this.pieces.forEach(p => st.update(p.g, p.build(W, H))); this.built = c.size; this.tiltAt = -1; }
    const lean = 0.52 * Math.max(c.hi[1], 0.72 * c.open); if (Math.abs(lean - this.tiltAt) > 0.002) { this.pieces.filter(p => p.part === 'light' && p.g.kind !== KIND.metal).forEach(p => st.update(p.g, tilt(p.build(W, H), [0, H * 0.745, 0.06], lean))); this.tiltAt = lean; }
    if (!this.dragging) { this.yaw += this.yawVel * dt; this.yawVel *= Math.exp(-dt * 3); this.yaw += (Math.max(-0.85, Math.min(0.85, this.yaw)) - this.yaw) * Math.min(1, dt * 5); }
    const yaw = this.yaw + (this.spin && !still ? Math.sin(time * 0.35) * 0.10 : 0); const fov = 0.46, pitch = 0.012 + 0.07 * c.open;
    const halfH = H / 2 + 0.22 + 0.62 * c.open, halfW = W * 0.5 * (Math.cos(yaw) + Math.abs(Math.sin(yaw))) + 0.62 + 0.45 * c.open; const depth = W * 0.5;
    const dist = Math.max(halfH / Math.tan(fov / 2), halfW / (Math.tan(fov / 2) * this.aspect)) + depth; const tx = 0.22 + 0.1 * c.open, ty = H / 2 + 0.40 * c.open;
    const eye: V3 = [tx + Math.sin(yaw) * Math.cos(pitch) * dist, ty + Math.sin(pitch) * dist, Math.cos(yaw) * Math.cos(pitch) * dist];
    this.vp = viewProjection(eye, [tx, ty, 0], fov, this.aspect);
    gl.viewport(0, 0, this.canvas.width, this.canvas.height); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.disable(gl.BLEND);
    gl.uniformMatrix4fv(st.u('uVP'), false, this.vp); st.v3('uEye', eye); st.v3('uAmbient', [0.17, 0.21, 0.19]); st.v3('uAccent', [0.62, 1, 0.36]); st.v3('uSun', [0.25, 1, 0.55]);
    st.f('uRim', 0.55); st.f('uKey', 1.5); st.f('uTime', still ? 0 : time); st.f('uWind', still ? 0 : 1); st.f('uAlpha', 1); st.f('uScanOn', 0); st.f('uScan', -9);
    gl.uniform2f(st.u('uZone'), 0, 0); gl.uniform4f(st.u('uForm'), 0, 0, 0, 0); gl.uniform1fv(st.u('uSym[0]'), new Float32Array(9)); st.f('uHeight', 2.5); st.f('uCanopy', 1);
    const out: Record<KitPart, V3> = { tent: [0, 0, 0], light: [0, -H * 0.13, W * 0.55], fan: [-W * 0.05, 1.02, W * 0.40], duct: [0.42, 0.62, 0.1], tray: [0, 0.02, W * 0.62], controller: [-0.42, 0, 0.35] };
    const offs = PARTS.map((p, i) => mul(out[p], Math.min(1, c.open + 0.28 * c.hi[i] * (1 - c.open))));
    gl.uniform4f(st.u('uLamp'), offs[1][0], H * 0.745 - 0.10 + offs[1][1], 0.06 + offs[1][2] * 0.6, 1.15 * (1 + 0.5 * g));
    const show = smooth(0.4, 0.9, g); // the controller ships with the 4×4 kit only
    this.pieces.forEach(p => {
      const i = PARTS.indexOf(p.part); if (p.part === 'controller' && show < 0.05) return;
      const o = offs[i]; st.f('uDim', (1 - 0.62 * c.any * (1 - c.hi[i])) * (1 + 0.55 * c.hi[i])); st.f('uHot', 1 - 0.55 * c.any * (1 - c.hi[i])); gl.uniform4f(st.u('uOff'), o[0], o[1], o[2], p.part === 'controller' ? show : 1); st.draw(p.g);
    });
    gl.uniform4f(st.u('uOff'), 0, 0, 0, 1);
    // Plants are for scale only. They are not part of the kit.
    st.f('uDim', 1 - 0.68 * c.any); st.f('uT', 0.93); st.f('uRipe', 0.35); const P = this.plant; const a = W * 0.235 * g; const spots: [number, number, number][] = [[-a, -a, 0], [a, -a, 1.2], [-a, a, 2.4], [a, a, 3.4]];
    (g > 0.04 ? spots : spots.slice(0, 1)).forEach(([x, z, r], i) => { const grow = i ? smooth(0.1, 0.9, g) : 1; const k2 = (0.60 + 0.16 * g) * grow; if (k2 < 0.02) return; gl.uniform4f(st.u('uRoot'), x, 0.06 + 0.56 * k2, z, k2); st.f('uTurn', r); [P.pot, P.soil, P.stem, P.branch, P.leaf7, P.leaf5, P.leaf3, P.calyx, P.pistil].forEach(q => st.draw(q)); });
    st.f('uTurn', 0); gl.uniform4f(st.u('uRoot'), 0, 0, 0, 1);
    // Light spill
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.depthMask(false); const lo = offs[1]; st.update(this.beam, [{ p: [lo[0], H * 0.745 - 0.04 + lo[1], 0.06 + lo[2]], s: [W * 0.575, H * 0.70 * (1 - 0.45 * c.open), W * 0.395] }]);
    st.f('uAlpha', 0.060 * (1 - 0.5 * c.any * (1 - c.hi[1]))); st.f('uHot', 1); st.draw(this.beam); gl.depthMask(true); gl.disable(gl.BLEND);
    return moving > 0.002 || Math.abs(this.yawVel) > 0.01;
  }
  dispose() { this.stage.dispose(); }
}
