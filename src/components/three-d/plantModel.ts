/** Procedural cannabis plant: serrated fan leaves, opposite branching, colas with pistils and frost, fabric pot. */
import { add, basis, cross, mesh, mul, norm, rng, vert, type Group, type Inst, type Mesh, type Stage, type V3 } from './gl';
import { KIND } from './shaders';

export const PLANT_HEIGHT = 2.5;

/** One palmate leaf lying in the xz plane: a petiole along +x, then `n` serrated leaflets fanned around its end. */
function leafMesh(n: 3 | 5 | 7, teeth = 8): Mesh {
  const m = mesh(); const petiole = n === 3 ? 0.18 : 0.42;
  const specs: Record<number, [number, number][]> = { 7: [[0, 1], [0.52, 0.93], [-0.52, 0.93], [1.08, 0.7], [-1.08, 0.7], [1.85, 0.36], [-1.85, 0.36]], 5: [[0, 1], [0.62, 0.84], [-0.62, 0.84], [1.42, 0.46], [-1.42, 0.46]], 3: [[0, 1], [0.8, 0.62], [-0.8, 0.62]] };
  const up: V3 = [0, 1, 0]; const w = 0.012;
  const a = vert(m, [0, 0, -w], up, 0, 0), b = vert(m, [0, 0, w], up, 0, 0), c = vert(m, [petiole + 0.02, 0, -w], up, 0, 0), d = vert(m, [petiole + 0.02, 0, w], up, 0, 0);
  m.i.push(a, b, c, b, d, c);
  specs[n].forEach(([ang, len], k) => {
    const dir: V3 = [Math.cos(ang), 0, Math.sin(ang)], side: V3 = [-Math.sin(ang), 0, Math.cos(ang)]; const width = len * (n === 3 ? 0.13 : 0.118);
    const lift = 0.004 * (k % 2 ? 1 : -1) * k;
    const at = (u: number, off: number, s: number): V3 => { const p = add([petiole, lift, 0], add(mul(dir, u * len), mul(side, off * s))); p[1] += Math.abs(off) * 0.42 - u * u * len * 0.05; return p; };
    const prof = (u: number) => width * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.72)), 0.92) * (1 - 0.18 * u);
    for (const s of [1, -1]) {
      let pm = -1, pe = -1;
      for (let t = 0; t <= teeth * 2; t++) {
        const tooth = t % 2; const u = Math.min(1, (Math.floor(t / 2) + (tooth ? 0.86 : 0)) / teeth); const ue = Math.min(1, u + (tooth ? 0.028 : 0));
        const e = t === teeth * 2 ? 0 : prof(Math.min(0.999, Math.max(0.012, u))) * (tooth ? 1.1 : 0.8);
        const mi = vert(m, at(u, 0, s), up, 0, u), ei = vert(m, at(ue, e, s), up, 1, u);
        if (t) m.i.push(pm, mi, pe, mi, ei, pe);
        pm = mi; pe = ei;
      }
    }
  });
  return m;
}
/** Unit tube along +y from 0 to 1. */
export function tube(sides: number, rings: number, r0 = 1, r1 = 1, bulge = 0): Mesh {
  const m = mesh();
  for (let j = 0; j <= rings; j++) for (let i = 0; i <= sides; i++) {
    const a = i / sides * Math.PI * 2, y = j / rings, r = r0 + (r1 - r0) * y + bulge * Math.sin(Math.PI * y);
    vert(m, [Math.cos(a) * r, y, Math.sin(a) * r], [Math.cos(a), 0, Math.sin(a)], i / sides, y);
  }
  const w = sides + 1;
  for (let j = 0; j < rings; j++) for (let i = 0; i < sides; i++) { const a = j * w + i; m.i.push(a, a + w, a + 1, a + 1, a + w, a + w + 1); }
  return m;
}
export function disc(sides: number): Mesh {
  const m = mesh(); const c = vert(m, [0, 0, 0], [0, 1, 0], 0, 0);
  for (let i = 0; i <= sides; i++) { const a = i / sides * Math.PI * 2; vert(m, [Math.cos(a), 0, Math.sin(a)], [0, 1, 0], 1, i / sides); }
  for (let i = 1; i <= sides; i++) m.i.push(c, i + 1, i);
  return m;
}
/** Teardrop bract, tip along +y. */
function calyxMesh(): Mesh {
  const m = mesh(); const rings: [number, number][] = [[0, 0.18], [0.30, 0.47], [0.62, 0.34], [1, 0.015]]; const S = 5;
  rings.forEach(([y, r], j) => { for (let i = 0; i <= S; i++) { const a = i / S * Math.PI * 2; const slope = j < 1 ? -0.5 : 0.35; vert(m, [Math.cos(a) * r, y, Math.sin(a) * r * 0.8], norm([Math.cos(a), slope, Math.sin(a)]), i / S, y); } });
  for (let j = 0; j < rings.length - 1; j++) for (let i = 0; i < S; i++) { const a = j * (S + 1) + i; m.i.push(a, a + S + 1, a + 1, a + 1, a + S + 1, a + S + 2); }
  return m;
}
function pistilMesh(): Mesh {
  const m = mesh(); const N = 3;
  for (let j = 0; j <= N; j++) { const t = j / N, x = 0.42 * t * t, w = 0.060 * (1 - t * 0.7); vert(m, [x - w, t, 0], [0, 0, 1], 0, t); vert(m, [x + w, t, 0], [0, 0, 1], 1, t); }
  for (let j = 0; j < N; j++) { const a = j * 2; m.i.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  return m;
}
/** Rotation taking +y to `axis`, used for bracts, pistils and branches. */
const alongY = (axis: V3, spin: number) => { const a = norm(axis); let s: V3 = Math.abs(a[1]) > 0.92 ? [1, 0, 0] : [0, 1, 0]; const x0 = norm(cross(s, a)); s = cross(a, x0); const x: V3 = norm(add(mul(x0, Math.cos(spin)), mul(s, Math.sin(spin)))); return basis(x, a); };

export type PlantGroups = { stem: Group; branch: Group; leaf7: Group; leaf5: Group; leaf3: Group; calyx: Group; pistil: Group; pot: Group; soil: Group; sheet: Group };

export function buildPlant(stage: Stage, opts: { seed?: number; detail?: number; teeth?: number } = {}): PlantGroups {
  const R = rng(opts.seed ?? 11); const detail = opts.detail ?? 1; const H = PLANT_HEIGHT;
  const leaf7: Inst[] = [], leaf5: Inst[] = [], leaf3: Inst[] = [], calyx: Inst[] = [], pistil: Inst[] = [], branch: Inst[] = [];
  const leaf = (list: Inst[], p: V3, a: number, elev: number, size: number, y1: number, b1: number, b2: number, zone: number) => {
    const dir: V3 = [Math.cos(a) * Math.cos(elev), Math.sin(elev), Math.sin(a) * Math.cos(elev)];
    list.push({ p, q: basis(dir, [Math.cos(a) * 0.30 + R() * 0.3 - 0.15, 1, Math.sin(a) * 0.30 + R() * 0.3 - 0.15]), s: size, y1, b1, b2, hue: R(), zone, seed: R() });
  };
  const cola = (base: V3, axis: V3, len: number, rad: number, count: number, y1: number, b1: number, birth: number, zone: number) => {
    const ax = norm(axis); const q0 = norm(cross(ax, Math.abs(ax[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0])); const q1 = cross(ax, q0);
    for (let j = 0; j < count; j++) {
      const t = (j + 0.5) / count, ang = j * 2.39996 + R() * 0.5, lump = 0.90 + 0.16 * Math.sin(t * 17 + y1 * 9);
      const r = rad * Math.pow(Math.sin(Math.PI * Math.min(0.97, 0.13 + t * 0.85)), 0.72) * lump * (0.62 + 0.42 * R());
      const radial = add(mul(q0, Math.cos(ang)), mul(q1, Math.sin(ang)));
      const p = add(base, add(mul(ax, t * len), mul(radial, r))); const dir = add(mul(radial, 0.95 - t * 0.5), mul(ax, 0.55 + t * 0.8));
      const size = (0.046 + 0.018 * R()) * (1.12 - 0.30 * t) * (rad > 0.12 ? 1.08 : 1); const b2 = birth + t * 0.05 + R() * 0.08;
      calyx.push({ p, q: alongY(dir, R() * 6), s: size, y1, b1, b2, hue: R(), zone, seed: R() });
      if (R() < 0.62) pistil.push({ p: add(p, mul(norm(dir), size * 0.7)), q: alongY(add(dir, [R() - 0.5, R() * 0.4, R() - 0.5]), R() * 6), s: 0.058 + 0.05 * R(), y1, b1, b2: b2 + 0.02, hue: R(), zone, seed: R() });
      if (j % 8 === 4 && t < 0.88) { const a = Math.atan2(radial[2], radial[0]); leaf(leaf3, add(base, add(mul(ax, t * len), mul(radial, r * 0.5))), a, 0.62 + 0.4 * t, (0.15 + 0.08 * R()) * (1.15 - 0.6 * t), y1, b1, birth - 0.06 + R() * 0.1, zone); }
    }
  };
  for (let k = 0; k < 7; k++) leaf(k < 3 ? leaf5 : leaf3, [0, -0.012 * k, 0], k * 2.4, k < 3 ? 0.55 : 0.95, k < 3 ? 0.21 : 0.15, -1, -1, 0.03 + 0.01 * k, 1);
  const nodes = 9;
  for (let i = 0; i < nodes; i++) {
    const s = 0.085 + 0.80 * Math.pow(i / (nodes - 1), 0.94), y = s * H, a0 = i * Math.PI / 2 + (R() - 0.5) * 0.35; const born = s * 0.655 - 0.028;
    const fan = (i === 0 ? 0.40 : i < 6 ? 0.80 - i * 0.012 : 0.66 - (i - 6) * 0.11);
    for (const side of [0, Math.PI]) {
      const a = a0 + side + (R() - 0.5) * 0.25;
      leaf(i === 0 ? leaf5 : leaf7, [0, y, 0], a, 0.34 + 0.22 * s, fan * (0.94 + 0.12 * R()), y, -1, born, s);
      if (i >= nodes - 1 || i === 0) continue;
      const ab = a + 0.42 * (R() - 0.5), el = 0.62 + 0.28 * s, len = (1.02 - 0.78 * s) * (0.92 + 0.16 * R()); const dir: V3 = [Math.cos(ab) * Math.cos(el), Math.sin(el), Math.sin(ab) * Math.cos(el)]; const b1 = born + 0.085;
      branch.push({ p: [0, y, 0], q: alongY(dir, 0), s: [0.020, len, 0.020], y1: y, b1, b2: -1, hue: R(), zone: s, seed: R() });
      const subs = len > 0.62 ? 3 : 2;
      for (let k = 1; k <= subs; k++) {
        const u = k / (subs + 0.55), p = add([0, y, 0], mul(dir, u * len)); const zone = Math.min(1, s + 0.16 * u);
        for (const f of [1, -1]) leaf(k === 1 ? leaf7 : leaf5, p, ab + f * (1.05 - 0.25 * u) + (R() - 0.5) * 0.3, 0.30 + 0.35 * u, (0.44 - 0.12 * u) * (1.05 - 0.35 * s), y, b1, b1 + 0.03 + 0.07 * k, zone);
        if (k < subs || subs === 2) cola(p, [dir[0] * 0.35, 1, dir[2] * 0.35], 0.13, 0.044, Math.round(13 * detail), y, b1, 0.66 + 0.03 * R(), zone);
      }
      for (let k = 0; k < 3; k++) leaf(leaf5, add([0, y, 0], mul(dir, len * (0.93 + 0.03 * k))), ab + (k - 1) * 1.5 + R() * 0.4, 0.55 + 0.25 * R(), 0.31 - 0.05 * k, y, b1, b1 + 0.09 + 0.03 * k, Math.min(1, s + 0.2));
      cola(add([0, y, 0], mul(dir, len * 0.92)), [dir[0] * 0.42, 1, dir[2] * 0.42], 0.24 + 0.13 * (1 - s) + 0.05 * R(), 0.082, Math.round((60 + 24 * (1 - s)) * detail), y, b1, 0.62 + 0.03 * R(), Math.min(1, s + 0.22));
    }
  }
  cola([0, H * 0.80, 0], [0, 1, 0], H * 0.27, 0.140, Math.round(270 * detail), H * 0.80, -1, 0.60, 1);
  for (let k = 0; k < 6; k++) leaf(leaf5, [0, H * (0.835 + 0.010 * k), 0], k * 2.2, 0.66 + 0.06 * k, 0.30 - 0.026 * k, H * 0.80, -1, 0.555 + 0.012 * k, 1);
  const tt = opts.teeth ?? 7; const L7 = leafMesh(7, tt), L5 = leafMesh(5, Math.max(2, tt - 1)), L3 = leafMesh(3, Math.min(3, tt)); const O = { doubleSided: true };
  return {
    stem: stage.group(tube(9, 26), [{ p: [0, 0, 0], s: [0.044, 1, 0.044] }], KIND.stem, O), branch: stage.group(tube(6, 4, 1, 0.5), branch, KIND.branch, O),
    leaf7: stage.group(L7, leaf7, KIND.leaf, O), leaf5: stage.group(L5, leaf5, KIND.leaf, O), leaf3: stage.group(L3, leaf3, KIND.leaf, O),
    calyx: stage.group(calyxMesh(), calyx, KIND.calyx, O), pistil: stage.group(pistilMesh(), pistil, KIND.pistil, O),
    pot: stage.group(tube(36, 5, 0.33, 0.385, 0.012), [{ p: [0, -0.56, 0], s: [1, 0.58, 1] }, { p: [0, -0.02, 0], s: [1.05, 0.045, 1.05] }], KIND.pot, O),
    soil: stage.group(disc(36), [{ p: [0, -0.045, 0], s: [0.383, 1, 0.383] }], KIND.soil, O),
    sheet: stage.group(disc(64), [{ p: [0, 0, 0], s: [1.3, 1, 1.3] }], KIND.sheet, O),
  };
}
