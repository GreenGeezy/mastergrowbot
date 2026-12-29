import type { SceneLike } from './useScene';

/** Points are in photo coordinates, 0 to 1 from the top left. */
export type PhotoSpec = { lamp: [number, number, number]; plants: [number, number, number, number]; buds: [number, number][]; focal: [number, number] };

const VS = `#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}`;

// The mask holds R: how much a pixel sways, G: how near it is, B: tent interior that catches the lamp.
// The grower has no sway and no light changes; the shader only moves the camera around them.
const FS = `#version 300 es
precision highp float; out vec4 o;
uniform sampler2D uImg,uMask; uniform vec2 uRes,uSize,uOff,uFocal,uCam,uPx; uniform float uT,uAmp,uScan; uniform vec3 uLamp; uniform vec4 uPlants; uniform vec3 uBud[5];
float h(vec2 p){p=fract(p*vec2(127.1,311.7));p+=dot(p,p+34.5);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float lum(vec2 u){return dot(texture(uImg,u).rgb,vec3(.33));}
void main(){
  vec2 frag=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y),q=(frag-uOff)/uSize; float asp=uSize.x/uSize.y;
  float zoom=uAmp*(.030+.022*(.5-.5*cos(uT*.30)));
  vec2 b=q; vec4 m=texture(uMask,q);
  for(int i=0;i<2;i++){b=uFocal+(q-uFocal)/(1.+zoom*(.45+1.15*m.g))+uCam*(m.g-.55);m=texture(uMask,b);}
  // Leaves: slow gusts travel across the canopy, tips move more than stems.
  float gust=.55+.45*sin(uT*.42+b.x*5.);
  vec2 sway=vec2(sin(uT*1.15+b.x*17.+b.y*8.)+.45*sin(uT*2.1+b.x*39.-b.y*21.),.40*sin(uT*1.45+b.x*24.+b.y*11.))*.0030*m.r*gust*uAmp;
  // Soft light on the outside of the tent drifts like something is moving past it.
  float outside=smoothstep(.80,.90,m.g);
  vec2 drift=(vec2(n(b*vec2(5.,4.)+uT*.10),n(b*vec2(4.,5.)-uT*.08+9.))-.5)*.030*outside*uAmp;
  vec2 s=b+sway+drift; vec3 c=texture(uImg,s).rgb; float l=dot(c,vec3(.33));
  // Lamp: breathing glow, a visible beam, haze and dust inside it.
  float pulse=.5+.5*sin(uT*.85); vec2 d=vec2((b.x-uLamp.x)*asp,b.y-uLamp.y);
  float down=max(d.y,0.),wide=uLamp.z*asp*(1.+down*1.9),beam=smoothstep(wide,wide*.25,abs(d.x))*smoothstep(-.005,.05,d.y)*exp(-down*2.7);
  float haze=n(vec2(b.x*9.*asp+uT*.10,b.y*7.-uT*.16))*.65+n(vec2(b.x*21.*asp-uT*.14,b.y*17.-uT*.22))*.35;
  float inside=max(m.b,.18*(1.-outside));
  c+=vec3(1.,.86,.62)*beam*(haze*.42+.03)*(.8+.35*pulse)*inside*uAmp;
  c+=c*m.b*(n(vec2(b.x*13.*asp,b.y*13.)+vec2(uT*.22,-uT*.17))-.42)*.55*smoothstep(.10,.5,l)*uAmp;
  c+=vec3(1.,.84,.6)*exp(-dot(d,d)*26.)*.10*pulse*uAmp*(.35+.65*m.b);
  for(int k=0;k<3;k++){float fk=float(k),g=16.+fk*9.;vec2 p=vec2(b.x*asp,b.y)*g+vec2(sin(uT*.18+fk*2.)*.8+uT*.07*(fk-1.),uT*(.20+.07*fk));vec2 id=floor(p),f=fract(p)-.5;float r=h(id+fk*17.);
    vec2 j=vec2(h(id+3.1),h(id+7.7))-.5;float a=smoothstep(.075+.05*r,.0,length(f-j*.7));c+=vec3(1.,.93,.72)*a*step(.60,r)*(.45+.55*sin(uT*(.8+r)+r*40.))*(beam*1.5+.05*(1.-m.b)*(1.-outside)+.22*m.b+.10*outside)*uAmp;}
  // Scan: a line climbs the plants, lights their edges, then marks each bud it passed.
  if(uScan>=0.){
    float y=mix(uPlants.w+.03,uPlants.y-.05,smoothstep(0.,.42,uScan)),gone=1.-smoothstep(.80,1.,uScan);
    float x=smoothstep(uPlants.x-.004,uPlants.x+.02,b.x)*(1.-smoothstep(uPlants.z-.03,uPlants.z+.004,b.x)),on=1.-smoothstep(.40,.50,uScan);
    float e=abs(lum(s+vec2(uPx.x,0))-lum(s-vec2(uPx.x,0)))+abs(lum(s+vec2(0,uPx.y))-lum(s-vec2(0,uPx.y))); float under=b.y-y;
    float trail=smoothstep(0.,.004,under)*exp(-max(under,0.)*7.),leaf=smoothstep(.25,.6,m.r); vec3 lime=vec3(.73,.97,.48);
    c+=lime*(e*3.2*leaf*trail*1.1+leaf*trail*.10)*x*on; c+=lime*exp(-pow(under*uSize.y/(uRes.y*.0022),2.))*x*on*.85; c+=lime*exp(-abs(under)*70.)*x*on*.14;
    for(int k=0;k<5;k++){if(uBud[k].z<=0.)continue;vec2 v=(s-uBud[k].xy)*vec2(asp,1.);float hit=smoothstep(uBud[k].y+.04,uBud[k].y-.02,y),r=length(v)*uSize.y/uRes.y,R=mix(.070,.030,hit)*uBud[k].z,w=1.1/uRes.y;
      float ang=atan(v.y,v.x)+uT*.35,seg=smoothstep(.15,.25,abs(sin(ang*2.)));c+=lime*(smoothstep(w*1.7,0.,abs(r-R))*seg*.95+smoothstep(.0042,.0022,r)*.95+exp(-r*r*2600.)*.16)*hit*gone;}
  }
  o=vec4(c,1.);
}`;

const DIM = ['uRes', 'uSize', 'uOff', 'uFocal', 'uCam', 'uPx', 'uT', 'uAmp', 'uScan', 'uLamp', 'uPlants', 'uBud', 'uImg', 'uMask'] as const;

/** Brings one still photo to life at its full resolution: camera depth, moving leaves, light, dust and a scan. */
export class PhotoScene implements SceneLike {
  yaw = 0; yawVel = 0; dragging = false; spin = false;
  private gl: WebGL2RenderingContext; private at: Record<string, WebGLUniformLocation | null> = {}; private tex: WebGLTexture[] = []; private program: WebGLProgram;
  private t = 0; private look = [0, 0]; private aim = [0, 0]; private pos = [0.5, 0.5]; private photo = [1, 1]; private spec!: PhotoSpec;

  constructor(private canvas: HTMLCanvasElement, img: HTMLImageElement, mask: HTMLImageElement, spec: PhotoSpec) {
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true });
    if (!gl) throw new Error('3D unavailable'); this.gl = gl;
    const make = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const p = this.program = gl.createProgram()!; gl.attachShader(p, make(gl.VERTEX_SHADER, VS)); gl.attachShader(p, make(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || gl.getShaderInfoLog(gl.getAttachedShaders(p)![1]) || 'link');
    gl.useProgram(p); DIM.forEach(k => { this.at[k] = gl.getUniformLocation(p, k); }); gl.uniform1i(this.at.uImg, 0); gl.uniform1i(this.at.uMask, 1);
    this.swap(img, mask, spec);
  }
  /** Use another crop of the photo, for example when a phone is turned sideways. */
  swap(img: HTMLImageElement, mask: HTMLImageElement, spec: PhotoSpec) {
    const gl = this.gl; this.tex.forEach(t => gl.deleteTexture(t)); this.spec = spec; this.photo = [img.naturalWidth, img.naturalHeight];
    this.tex = [img, mask].map((src, i) => { const t = gl.createTexture()!; gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t; });
    // Match the still image underneath exactly, so the hand-over is invisible.
    this.pos = getComputedStyle(img).objectPosition.split(' ').map(v => parseFloat(v) / 100);
  }
  /** Pointer position from -1 to 1; the camera leans toward it. */
  lean(x: number, y: number) { this.aim = [x, y]; }
  resize(w: number, h: number, dpr: number) { this.canvas.width = Math.round(w * dpr); this.canvas.height = Math.round(h * dpr); this.gl.viewport(0, 0, this.canvas.width, this.canvas.height); }
  render(_time: number, dt: number, still = false) {
    const { gl, at, spec, canvas: c } = this; const [iw, ih] = this.photo; if (!still) this.t += dt; const t = this.t;
    const k = Math.min(1, dt * 2.6); this.look = this.look.map((v, i) => v + (this.aim[i] - v) * k);
    const fit = Math.max(c.width / iw, c.height / ih), sw = iw * fit, sh = ih * fit; const ease = Math.min(1, t / 2.4), amp = still ? 0 : ease * ease * (3 - 2 * ease);
    gl.uniform2f(at.uRes, c.width, c.height); gl.uniform2f(at.uSize, sw, sh); gl.uniform2f(at.uOff, (c.width - sw) * this.pos[0], (c.height - sh) * this.pos[1]);
    gl.uniform2f(at.uFocal, ...spec.focal); gl.uniform2f(at.uCam, amp * (Math.sin(t * 0.36) * 0.0042 + this.look[0] * 0.0075), amp * (Math.sin(t * 0.27 + 1) * 0.0022 + this.look[1] * 0.0045));
    gl.uniform2f(at.uPx, 1.2 / iw, 1.2 / ih); gl.uniform1f(at.uT, t); gl.uniform1f(at.uAmp, amp); gl.uniform3f(at.uLamp, ...spec.lamp); gl.uniform4f(at.uPlants, ...spec.plants);
    const cycle = (t - 1.6) % 10; gl.uniform1f(at.uScan, !still && t > 1.6 && cycle < 7 ? cycle / 7 : -1);
    const buds = new Float32Array(15); spec.buds.forEach(([x, y], i) => buds.set([x, y, 1], i * 3)); gl.uniform3fv(at.uBud, buds);
    gl.drawArrays(gl.TRIANGLES, 0, 3); return true;
  }
  dispose() { this.tex.forEach(t => this.gl.deleteTexture(t)); this.gl.deleteProgram(this.program); }
}
