import type { Crop } from './photoScene';

type Pixels = Uint8ClampedArray;
const W = 320, H = 579, X = 1024, Y = 320; // the part of the full photo with plants in it
export type CloudFrame = { res: [number, number]; size: [number, number]; off: [number, number]; crop: Crop; cam: [number, number]; zoom: number; time: number; amp: number; line: number; holo: number; turn: number; fade: number; find: number; unit: number };

/** Reads the plant area of an image as pixels. `from` is the area inside the image; with `area`, `from` is the photo crop the image shows. */
export function readMap(img: HTMLImageElement, from?: Crop, area?: Crop): Pixels {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently: true })!; let box: Crop = from ?? [0, 0, img.naturalWidth, img.naturalHeight];
  if (from && area) { const kx = img.naturalWidth / from[2], ky = img.naturalHeight / from[3]; box = [(area[0] - from[0]) * kx, (area[1] - from[1]) * ky, area[2] * kx, area[3] * ky]; }
  g.drawImage(img, ...box, 0, 0, W, H); return g.getImageData(0, 0, W, H).data;
}

const VS = `#version 300 es
precision highp float; layout(location=0) in vec4 aPos; layout(location=1) in vec2 aSeed;
uniform vec2 uRes,uSize,uOff,uCam; uniform vec4 uCrop,uLook; uniform vec3 uStory; uniform float uZoom,uT,uAmp,uUnit; out vec4 vC;
void main(){
  // x, y in photo pixels, depth 0 to 1, how sick this spot looks
  vec2 p=aPos.xy; float d=aPos.z,lift=uLook.x,turn=uLook.y,line=uStory.x;
  p-=vec2(sin(uT*1.1+p.x*.010+p.y*.008)+.4*sin(uT*2.+p.x*.023-p.y*.022),.35*sin(uT*1.4+p.x*.014))*1.9*uAmp*(.7+.3*sin(uT*.42+p.x*.003));
  p.x+=(d-.45)*turn*(15.+44.*lift); vec2 mid=vec2(1165.,620.); p=mid+(p-mid)*(1.+.075*lift*(d+.1)); p.y-=lift*5.*(.4+d);
  p=vec2(1204.,470.)+(p-vec2(1204.,470.)-uCam*.07)*(1.+uZoom*1.163);
  vec2 q=(p-uCrop.xy)/uCrop.zw*uSize+uOff; gl_Position=vec4(q.x/uRes.x*2.-1.,1.-q.y/uRes.y*2.,0.,1.);
  // Each point switches on as the sheet of light reaches it.
  float at=aPos.y-(d-.35)*78.,gone=line-at,seen=smoothstep(-2.,5.,gone),hot=exp(-max(gone,0.)*.045)*seen;
  float sick=smoothstep(.40,.70,aPos.w)*uStory.z,tw=.72+.28*sin(uT*(1.5+aSeed.x*3.)+aSeed.y*40.);
  vec3 c=mix(mix(vec3(.16,.72,.62),vec3(.56,1.,.76),d),vec3(1.,.64,.20),sick); float a=seen*(.12+.20*hot+.62*lift)*tw*(.45+.75*d)*uStory.y*mix(1.,1.45,sick);
  vC=vec4(mix(c,vec3(1.),hot*.55),a); gl_PointSize=max(1.4,uUnit*(.95+1.05*d*d+.3*hot+.6*sick)*(1.+.25*lift));
  if(p.x<1031.)vC.a*=smoothstep(1022.,1034.,p.x);
}`;
const FS = `#version 300 es
precision mediump float; in vec4 vC; uniform float uKind; out vec4 o;
void main(){float a=vC.a; if(uKind<.5){vec2 v=gl_PointCoord*2.-1.;a*=smoothstep(1.,.25,dot(v,v));}else a*=.42; o=vec4(vC.rgb*a,a);}`;

/** A 3D copy of the plants made of light: points on the leaf edges and veins, joined into a mesh, placed by the depth map. */
export class PlantCloud {
  private program: WebGLProgram; private vao: WebGLVertexArrayObject; private buffers: WebGLBuffer[] = []; private at: Record<string, WebGLUniformLocation | null> = {}; private points = 0; private links = 0;
  constructor(private gl: WebGL2RenderingContext, map: Pixels, sick: Pixels, good: Pixels) {
    const make = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const p = this.program = gl.createProgram()!, vs = make(gl.VERTEX_SHADER, VS); gl.attachShader(p, vs); gl.attachShader(p, make(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getShaderInfoLog(vs) || gl.getProgramInfoLog(p) || 'cloud');
    ['uRes', 'uSize', 'uOff', 'uCam', 'uCrop', 'uLook', 'uStory', 'uZoom', 'uT', 'uAmp', 'uUnit', 'uKind'].forEach(k => { this.at[k] = gl.getUniformLocation(p, k); });
    // One point per small cell, on the strongest leaf edge inside it.
    const cell = 3, cols = Math.floor(W / cell), rows = Math.floor(H / cell), index = new Int32Array(cols * rows).fill(-1), data: number[] = [], seeds: number[] = [];
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      let best = 0, bx = 0, by = 0; for (let y = j * cell; y < j * cell + cell; y++) for (let x = i * cell; x < i * cell + cell; x++) { const e = map[(y * W + x) * 4 + 1]; if (e > best) { best = e; bx = x; by = y; } }
      const k = (by * W + bx) * 4; if (best < 62 || map[k + 2] < 70) continue;
      const far = Math.abs(sick[k] - good[k]) + Math.abs(sick[k + 1] - good[k + 1]) + Math.abs(sick[k + 2] - good[k + 2]), low = Math.min(1, Math.max(0, (by - 150) / 260));
      index[j * cols + i] = data.length / 4; data.push(bx + X, by + Y, map[k] / 255, Math.min(1, far / 150) * (0.35 + 0.65 * low)); const h = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; seeds.push(h - Math.floor(h), (i * 7 + j * 13) % 31 / 31);
    }
    // Join close neighbours at a similar depth.
    const links: number[] = []; for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const a = index[j * cols + i]; if (a < 0) continue; let n = 0; for (const [di, dj] of [[1, 0], [0, 1], [1, 1], [-1, 1], [2, 1], [1, 2]]) { if (n > 2 || i + di < 0 || i + di >= cols || j + dj >= rows) continue; const b = index[(j + dj) * cols + i + di]; if (b >= 0 && Math.abs(data[a * 4 + 2] - data[b * 4 + 2]) < 0.09) { links.push(a, b); n++; } } }
    this.points = data.length / 4; this.links = links.length; const vao = this.vao = gl.createVertexArray()!; gl.bindVertexArray(vao);
    const buffer = (type: number, d: BufferSource) => { const b = gl.createBuffer()!; gl.bindBuffer(type, b); gl.bufferData(type, d, gl.STATIC_DRAW); this.buffers.push(b); };
    buffer(gl.ARRAY_BUFFER, new Float32Array(data)); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
    buffer(gl.ARRAY_BUFFER, new Float32Array(seeds)); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 0, 0);
    buffer(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(links)); gl.bindVertexArray(null);
  }
  draw(f: CloudFrame) {
    const { gl, at } = this; if (f.fade <= 0) return; gl.useProgram(this.program); gl.bindVertexArray(this.vao); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    gl.uniform2f(at.uRes, ...f.res); gl.uniform2f(at.uSize, ...f.size); gl.uniform2f(at.uOff, ...f.off); gl.uniform2f(at.uCam, ...f.cam); gl.uniform4f(at.uCrop, ...f.crop);
    gl.uniform4f(at.uLook, f.holo, f.turn, 0, 0); gl.uniform3f(at.uStory, f.line, f.fade, f.find); gl.uniform1f(at.uZoom, f.zoom); gl.uniform1f(at.uT, f.time); gl.uniform1f(at.uAmp, f.amp); gl.uniform1f(at.uUnit, f.unit);
    gl.uniform1f(at.uKind, 1); gl.drawElements(gl.LINES, this.links, gl.UNSIGNED_SHORT, 0); gl.uniform1f(at.uKind, 0); gl.drawArrays(gl.POINTS, 0, this.points);
    gl.disable(gl.BLEND); gl.bindVertexArray(null);
  }
  dispose() { this.buffers.forEach(b => this.gl.deleteBuffer(b)); this.gl.deleteVertexArray(this.vao); this.gl.deleteProgram(this.program); }
}
