/**
 * Tiny WebGL2 layer for the site's 3D scenes. No library: one shader, instanced meshes, about 6 KB gzipped,
 * so the scenes stay smooth on phones and laptops with integrated graphics.
 */
export type V3 = [number, number, number];
export type Quat = [number, number, number, number];

export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
export const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const norm = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

/** Rotation that takes local +x to `x` and local +y as close as possible to `up`. */
export function basis(x: V3, up: V3): Quat {
  const X = norm(x); const Z = norm(cross(X, up)); const Y = cross(Z, X);
  const m00 = X[0], m10 = X[1], m20 = X[2], m01 = Y[0], m11 = Y[1], m21 = Y[2], m02 = Z[0], m12 = Z[1], m22 = Z[2];
  const tr = m00 + m11 + m22;
  if (tr > 0) { const s = Math.sqrt(tr + 1) * 2; return [(m21 - m12) / s, (m02 - m20) / s, (m10 - m01) / s, s / 4]; }
  if (m00 > m11 && m00 > m22) { const s = Math.sqrt(1 + m00 - m11 - m22) * 2; return [s / 4, (m01 + m10) / s, (m02 + m20) / s, (m21 - m12) / s]; }
  if (m11 > m22) { const s = Math.sqrt(1 + m11 - m00 - m22) * 2; return [(m01 + m10) / s, s / 4, (m12 + m21) / s, (m02 - m20) / s]; }
  const s = Math.sqrt(1 + m22 - m00 - m11) * 2; return [(m02 + m20) / s, (m12 + m21) / s, s / 4, (m10 - m01) / s];
}

export function viewProjection(eye: V3, target: V3, fovY: number, aspect: number, shiftX = 0, shiftY = 0) {
  const f = norm([target[0] - eye[0], target[1] - eye[1], target[2] - eye[2]]);
  const r = norm(cross(f, [0, 1, 0])); const u = cross(r, f);
  const near = 0.1, far = 40, t = 1 / Math.tan(fovY / 2);
  const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const v = [r[0], u[0], -f[0], 0, r[1], u[1], -f[1], 0, r[2], u[2], -f[2], 0, -dot(r, eye), -dot(u, eye), dot(f, eye), 1];
  const p = [t / aspect, 0, 0, 0, 0, t, 0, 0, shiftX, shiftY, (far + near) / (near - far), -1, 0, 0, 2 * far * near / (near - far), 0];
  const out = new Float32Array(16);
  for (let c = 0; c < 4; c++) for (let row = 0; row < 4; row++) {
    let sum = 0; for (let k = 0; k < 4; k++) sum += p[k * 4 + row] * v[c * 4 + k];
    out[c * 4 + row] = sum;
  }
  return out;
}

/** Interleaved per-vertex data: position(3) normal(3) leaf(2). */
export type Mesh = { v: number[]; i: number[] };
export const mesh = (): Mesh => ({ v: [], i: [] });
export function vert(m: Mesh, p: V3, n: V3, a = 0, b = 0) { m.v.push(p[0], p[1], p[2], n[0], n[1], n[2], a, b); return m.v.length / 8 - 1; }

/** Per-instance data: position(3) quaternion(4) scale(3) grow(4: stemY, branchBirth, organBirth, hue) misc(2: zone, seed). */
export const INSTANCE = 16;
export type Inst = { p: V3; q?: Quat; s: V3 | number; y1?: number; b1?: number; b2?: number; hue?: number; zone?: number; seed?: number };
export function packInstances(list: Inst[], out = new Float32Array(list.length * INSTANCE)) {
  list.forEach((n, k) => {
    const s = typeof n.s === 'number' ? [n.s, n.s, n.s] : n.s; const q = n.q ?? [0, 0, 0, 1];
    out.set([...n.p, ...q, ...s, n.y1 ?? 0, n.b1 ?? -1, n.b2 ?? -1, n.hue ?? 0.5, n.zone ?? 0.5, n.seed ?? 0], k * INSTANCE);
  });
  return out;
}

export type Group = { kind: number; vao: WebGLVertexArrayObject; count: number; n: number; buf: WebGLBuffer; part: number; doubleSided: boolean };

export class Stage {
  gl: WebGL2RenderingContext;
  prog: WebGLProgram;
  private loc = new Map<string, WebGLUniformLocation | null>();
  constructor(canvas: HTMLCanvasElement, vs: string, fs: string) {
    const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true });
    if (!gl) throw new Error('webgl2 unavailable');
    this.gl = gl;
    const make = (type: number, src: string) => {
      const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s) || 'shader');
      return s;
    };
    const p = gl.createProgram()!; gl.attachShader(p, make(gl.VERTEX_SHADER, vs)); gl.attachShader(p, make(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(p) || 'link');
    this.prog = p; gl.useProgram(p); gl.enable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0);
  }
  u(name: string) { if (!this.loc.has(name)) this.loc.set(name, this.gl.getUniformLocation(this.prog, name)); return this.loc.get(name)!; }
  f(name: string, x: number) { this.gl.uniform1f(this.u(name), x); }
  v3(name: string, v: V3) { this.gl.uniform3f(this.u(name), v[0], v[1], v[2]); }
  group(m: Mesh, inst: Inst[], kind: number, opts: { part?: number; doubleSided?: boolean } = {}): Group {
    const gl = this.gl; const vao = gl.createVertexArray()!; gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(m.v), gl.STATIC_DRAW);
    [[0, 3, 0], [1, 3, 12], [2, 2, 24]].forEach(([l, n, o]) => { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, 32, o); });
    const buf = gl.createBuffer()!; gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, packInstances(inst), gl.DYNAMIC_DRAW);
    [[3, 3, 0], [4, 4, 12], [5, 3, 28], [6, 4, 40], [7, 2, 56]].forEach(([l, n, o]) => { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, INSTANCE * 4, o); gl.vertexAttribDivisor(l, 1); });
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(m.i), gl.STATIC_DRAW);
    gl.bindVertexArray(null);
    return { kind, vao, count: m.i.length, n: inst.length, buf, part: opts.part ?? 0, doubleSided: opts.doubleSided ?? false };
  }
  update(g: Group, inst: Inst[]) { const gl = this.gl; gl.bindBuffer(gl.ARRAY_BUFFER, g.buf); gl.bufferData(gl.ARRAY_BUFFER, packInstances(inst), gl.DYNAMIC_DRAW); g.n = inst.length; }
  draw(g: Group) {
    const gl = this.gl; if (!g.n) return;
    gl.uniform1i(this.u('uKind'), g.kind);
    if (g.doubleSided) gl.disable(gl.CULL_FACE); else gl.enable(gl.CULL_FACE);
    gl.bindVertexArray(g.vao); gl.drawElementsInstanced(gl.TRIANGLES, g.count, gl.UNSIGNED_SHORT, 0, g.n);
  }
  dispose() { this.gl.getExtension('WEBGL_lose_context')?.loseContext(); }
}

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const smooth = (a: number, b: number, x: number) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export function rng(seed: number) { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
