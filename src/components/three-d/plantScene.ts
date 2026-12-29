/** The living plant: growth stage, visible symptoms, scan pass and camera, all eased toward the latest props. */
import { Stage, smooth, viewProjection, type V3 } from './gl';
import { buildPlant, PLANT_HEIGHT, type PlantGroups } from './plantModel';
import { FS, VS } from './shaders';

export type PlantSymptom = 'interveinal' | 'yellow' | 'spots' | 'tips' | 'edges' | 'curlup' | 'claw' | 'droop' | 'pale' | 'purple' | 'powdery' | 'specks';
export type PlantZone = 'lower' | 'upper' | 'all';
export type PlantState = { growth: number; ripe?: number; scan?: boolean; zone?: PlantZone | null; symptoms?: PlantSymptom[]; theme?: 'dark' | 'paper'; focus?: boolean };

const SYM: PlantSymptom[] = ['interveinal', 'yellow', 'spots', 'tips', 'edges', 'pale', 'purple', 'powdery', 'specks'];
const THEMES = {
  dark: { ambient: [0.13, 0.20, 0.17] as V3, accent: [0.62, 1.0, 0.36] as V3, rim: 1, key: 2.15 },
  paper: { ambient: [0.46, 0.52, 0.42] as V3, accent: [0.20, 0.62, 0.34] as V3, rim: 0.12, key: 2.0 },
};

export class PlantScene {
  stage: Stage; g: PlantGroups; yaw = 0.6; yawVel = 0; dragging = false; spin = true;
  private cur = { growth: 0, ripe: 0, lower: 0, upper: 0, sym: new Array(9).fill(0), form: [0, 0, 0], ty: 0.6, dist: 5, scan: 0 };
  private state: PlantState = { growth: 1 }; private vp = new Float32Array(16); private scanClock = 0; private first = true;
  private aspect = 1; private w = 1; private h = 1;
  constructor(private canvas: HTMLCanvasElement, detail = 1) { this.stage = new Stage(canvas, VS, FS); this.g = buildPlant(this.stage, { detail }); }
  set(state: PlantState) { this.state = { ...this.state, ...state }; }
  resize(w: number, h: number, dpr: number) { this.w = w; this.h = h; this.aspect = w / h; const W = Math.round(w * dpr), H = Math.round(h * dpr); if (this.canvas.width !== W || this.canvas.height !== H) { this.canvas.width = W; this.canvas.height = H; } }
  /** Screen position (CSS px) of a point on the plant, for labels. */
  project(p: V3): [number, number, boolean] {
    const m = this.vp; const w = m[3] * p[0] + m[7] * p[1] + m[11] * p[2] + m[15];
    return [((m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12]) / w * 0.5 + 0.5) * this.w, (0.5 - (m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13]) / w * 0.5) * this.h, w > 0];
  }
  /** Returns true while something is still easing, so callers can stop the loop when idle. */
  render(time: number, dt: number, still = false) {
    const s = this.state, c = this.cur, st = this.stage, gl = st.gl; const k = this.first || still ? 1 : 1 - Math.exp(-dt * 3.4);
    let moving = 0; const ease = (from: number, to: number, r = k) => { const v = from + (to - from) * r; moving = Math.max(moving, Math.abs(to - v)); return v; };
    c.growth = ease(c.growth, s.growth); c.ripe = ease(c.ripe, s.ripe ?? smooth(0.84, 1, s.growth));
    const zone = s.zone ?? 'all'; c.lower = ease(c.lower, zone === 'upper' ? 0 : 1); c.upper = ease(c.upper, zone === 'lower' ? 0 : 1);
    const has = (x: PlantSymptom) => (s.symptoms?.includes(x) ? 1 : 0);
    c.sym = c.sym.map((v, i) => ease(v, has(SYM[i]))); (['curlup', 'claw', 'droop'] as const).forEach((x, i) => { c.form[i] = ease(c.form[i], has(x)); });
    const tip = Math.min(1, c.growth / 0.66), K = 0.42 + 0.58 * tip, top = PLANT_HEIGHT * tip * K * 1.08 + 0.12;
    const fov = 0.52, bottom = -0.60, canopy = (0.30 + 0.82 * smooth(0.05, 0.5, c.growth));
    const halfH = Math.max(0.78, (top - bottom) / 2 + 0.10), halfW = Math.max(0.72, canopy + 0.08);
    let dist = Math.max(halfH / Math.tan(fov / 2), halfW / (Math.tan(fov / 2) * this.aspect)) + canopy * 0.55, ty = (top + bottom) / 2 + (halfH - (top - bottom) / 2 - 0.10) * 0.4;
    if (s.focus && s.zone === 'lower') { dist *= 0.72; ty = top * 0.36; } else if (s.focus && s.zone === 'upper') { dist *= 0.66; ty = top * 0.76; } else if (s.focus && s.symptoms?.length) { dist *= 0.80; ty = top * 0.48; }
    c.dist = ease(c.dist, dist, this.first || still ? 1 : k * 0.8); c.ty = ease(c.ty, ty, this.first || still ? 1 : k * 0.8); this.first = false;
    if (!this.dragging) { if (this.spin && !still) this.yaw += dt * 0.16; this.yaw += this.yawVel * dt; this.yawVel *= Math.exp(-dt * 2.6); }
    const pitch = s.focus && s.zone === 'upper' ? 0.42 : 0.30; const eye: V3 = [Math.sin(this.yaw) * Math.cos(pitch) * c.dist, c.ty + Math.sin(pitch) * c.dist, Math.cos(this.yaw) * Math.cos(pitch) * c.dist];
    this.vp = viewProjection(eye, [0, c.ty, 0], fov, this.aspect);
    // Scan: one pass from tip to soil, then a rest.
    this.scanClock += dt; const cycle = 5.6, ph = (this.scanClock % cycle) / cycle; const scanY = top + 0.15 - smooth(0, 0.62, ph) * (top + 0.75) - (ph > 0.62 ? (ph - 0.62) * 6 : 0);
    c.scan = ease(c.scan, s.scan && !still ? 1 : 0);
    const T = THEMES[s.theme ?? 'dark'];
    gl.viewport(0, 0, this.canvas.width, this.canvas.height); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniformMatrix4fv(st.u('uVP'), false, this.vp); st.v3('uEye', eye); st.v3('uAmbient', T.ambient); st.v3('uAccent', T.accent); st.f('uRim', T.rim); st.f('uKey', T.key);
    st.v3('uSun', [0.32 * Math.cos(this.yaw) + 0.30 * Math.sin(this.yaw), 1.0, 0.30 * Math.cos(this.yaw) - 0.32 * Math.sin(this.yaw)]);
    st.f('uT', c.growth); st.f('uRipe', c.ripe); st.f('uTime', still ? 0 : time); st.f('uWind', still ? 0 : 1); st.f('uHeight', PLANT_HEIGHT); st.f('uCanopy', 0.25 + 0.75 * smooth(0.05, 0.6, c.growth));
    gl.uniform2f(st.u('uZone'), c.lower, c.upper); gl.uniform4f(st.u('uForm'), c.form[0], c.form[1], c.form[2], 0); gl.uniform4f(st.u('uRoot'), 0, 0, 0, 1); gl.uniform1fv(st.u('uSym[0]'), c.sym);
    st.f('uScan', scanY); st.f('uScanOn', c.scan); st.f('uDim', 1); st.f('uHot', 1); st.f('uAlpha', 1); st.f('uTurn', 0); gl.uniform4f(st.u('uLamp'), 0, 0, 0, 0);
    const g = this.g; [g.pot, g.soil, g.stem, g.branch, g.leaf7, g.leaf5, g.leaf3, g.calyx, g.pistil].forEach(x => st.draw(x));
    if (c.scan > 0.01 && scanY > bottom) { // light sheet, blended over the page
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.depthMask(false); const r = 0.55 + 0.45 * smooth(0.05, 0.55, c.growth);
      gl.uniform4f(st.u('uRoot'), 0, scanY, 0, r); st.f('uAlpha', smooth(0, 0.06, ph) * (1 - smooth(0.54, 0.62, ph))); st.draw(g.sheet); gl.disable(gl.BLEND); gl.depthMask(true);
    }
    return moving > 0.002 || Math.abs(this.yawVel) > 0.01;
  }
  dispose() { this.stage.dispose(); }
}
