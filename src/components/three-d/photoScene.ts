import { ease, healthAt, stageAt, STORY as S, type Stage } from './heroStory';
import { CLOUD_FS, CLOUD_VS, PlantCloud, readMap } from './plantCloud';
import type { SceneLike } from './useScene';

/** Which part of the full photo an image shows: x, y, width, height in photo pixels. */
export type Crop = [number, number, number, number];
/** All in screen pixels: `pins` are the leaves the app points at, `door` is where the plants begin, `view` is the part of the canvas the phone's camera sees. */
export type StoryFrame = { stage: Stage; health: number; pins: [number, number][]; door: number; view: [number, number, number, number]; time: number };

const VS = `#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}`;

// All positions are pixels in the full 1672 x 941 photo. The layers image holds, side by side: the tent rebuilt behind
// the grower, the grower's outline, and the same plants with calcium and magnesium deficiency.
const FS = `#version 300 es
precision highp float; out vec4 o;
uniform sampler2D uImg,uMask,uLayers,uMap; uniform vec2 uRes,uSize,uOff,uCam,uEye; uniform vec4 uCrop; uniform float uT,uAmp,uSick,uHeal,uThrive,uScan,uMark,uHolo,uTurn,uNight;
const vec2 PH=vec2(1672.,941.),POT=vec2(1165.,858.); const vec3 SCAN=vec3(.36,1.,.72),AMBER=vec3(1.,.66,.22);
float h(vec2 p){p=fract(p*vec2(127.1,311.7));p+=dot(p,p+34.5);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec3 photo(vec2 p){return texture(uImg,(p-uCrop.xy)/uCrop.zw).rgb;}
vec3 layer(vec2 p){return texture(uLayers,p/vec2(1140.,861.)).rgb;}
vec3 tent(vec2 p){vec2 a=p-vec2(1270.,80.);return a.x>1.&&a.y>1.?layer(clamp(a,vec2(.5),vec2(401.5,860.5))):photo(p);}
// The zipped edge of the tent door; the plants move behind it.
float door(float y){return 1026.+max(y-560.,0.)*.0170;}
float outline(vec2 p){vec2 a=p-vec2(1270.,80.);if(a.x<1.||a.y<1.)return 0.;return smoothstep(.05,.95,layer(vec2(408.,0.)+clamp(a,vec2(.5),vec2(401.5,860.5))).g);}
float lum(vec2 p){return dot(tent(p),vec3(.33));}
const vec4 BUD[6]=vec4[6](vec4(1072.,480.,34.,60.),vec4(1138.,470.,30.,46.),vec4(1233.,468.,36.,54.),vec4(1180.,606.,38.,52.),vec4(1240.,618.,30.,38.),vec4(1143.,600.,24.,30.));
const vec3 LEAF[3]=vec3[3](vec3(1148.,776.,62.),vec3(1262.,706.,54.),vec3(1262.,790.,40.));
// The grower stands still. Only the shirt breathes, below the collar, so the face is always the untouched photo.
vec2 grower(vec2 p){vec2 c=vec2(1500.,500.),d=p-c;return p-d*.0060*sin(uT*1.25)*exp(-dot(d,d)/21000.)*smoothstep(345.,430.,p.y);}
// Depth, leaf edges and the exact plant outline, for the part of the photo with plants in it.
vec3 map(vec2 p){vec2 a=(p-vec2(1024.,320.))/vec2(320.,579.);vec2 k=smoothstep(vec2(0.),vec2(.02),a)*smoothstep(vec2(0.),vec2(.02),1.-a);return texture(uMap,a).rgb*vec3(1.,k.x*k.y,k.x*k.y);}
void main(){
  vec2 frag=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y),q=(frag-uOff)/uSize,p0=uCrop.xy+q*uCrop.zw,focal=vec2(1204.,470.); float px=uCrop.w/uSize.y;
  float zoom=uAmp*(.030+.014*(.5-.5*cos(uT*.306)));
  vec2 b=p0; vec4 m=texture(uMask,b/PH);
  for(int i=0;i<2;i++){b=focal+(p0-focal)/(1.+zoom*(.45+1.15*m.g))+uCam*(m.g-.55);m=texture(uMask,b/PH);}
  float outside=smoothstep(.80,.90,m.g);
  b+=(vec2(n(b*.0034+uT*.10),n(b*.0045-uT*.08+9.))-.5)*34.*outside*uAmp;
  // Plants: they sag and shrink while sick, then stand taller and the buds fill out.
  float vigor=uThrive*1.-uSick*(1.-uHeal),in_=smoothstep(door(b.y)-.5,door(b.y)+.7,b.x),up=smoothstep(215.,400.,b.y)*(1.-smoothstep(840.,858.,b.y)); vec2 s=b;
  s.y+=(b.y-POT.y)*(1./(1.+.022*vigor)-1.)*up*in_; s.x+=(b.x-POT.x)*(1./(1.+.012*vigor)-1.)*up*smoothstep(1033.,1095.,b.x);
  s.y-=max(-vigor,0.)*5.*n(b*.021+3.)*m.r*in_;
  s+=vec2(sin(uT*1.1+b.x*.010+b.y*.008)+.4*sin(uT*2.+b.x*.023-b.y*.022),.35*sin(uT*1.4+b.x*.014))*1.9*m.r*uAmp*(.7+.3*sin(uT*.42+b.x*.003));
  // While the 3D copy is up, the plant turns with it.
  s.x-=(map(s).r-.45)*uTurn*in_*m.r;
  s=mix(b,vec2(max(s.x,door(s.y)+1.),s.y),in_);
  float bud=0.; for(int k=0;k<6;k++){vec2 v=(s-BUD[k].xy)/BUD[k].zw;float r=dot(v,v);if(r<1.){float f=(1.-r)*(1.-r);bud=max(bud,smoothstep(0.,.35,f));s=BUD[k].xy+(s-BUD[k].xy)/(1.+(.10*max(vigor,0.)+.05*min(vigor,0.))*f);}}
  vec3 good=tent(s),c=good; float leaf=smoothstep(.10,.45,m.r),far=distance(s,POT)/560.;
  // The deficiency creeps up from the oldest leaves; recovery travels up from the roots.
  float creep=n(s*.018)*.5+.5*clamp((858.-s.y)/500.,0.,1.),ill=smoothstep(creep,creep+.30,uSick*1.32),wave=uHeal*1.42-far,heal=smoothstep(0.,.20,wave); ill*=1.-heal;
  vec2 a=s-vec2(1024.,320.); if(a.x>1.&&a.y>1.&&a.x<320.&&a.y<579.){float k=smoothstep(4.,84.,a.y)*smoothstep(0.,14.,a.x)*(1.-smoothstep(296.,318.,a.x))*(1.-smoothstep(560.,578.,a.y));vec3 bad=layer(vec2(816.,0.)+a);bad=mix(bad,bad*vec3(1.20,1.14,.86),leaf);c=mix(c,bad,ill*k);}
  float th=uThrive*(uHeal>0.?heal:1.); vec3 rich=pow(good,vec3(.90))*vec3(1.0,1.09,.97); rich=mix(vec3(dot(rich,vec3(.33))),rich,1.12); c=mix(c,rich,th*leaf);
  float l=dot(c,vec3(.33)); c+=vec3(.92,1.,.90)*bud*th*leaf*smoothstep(.12,.55,l)*.17;
  // Frost: tiny resin glints that twinkle across finished buds.
  if(bud*th>.01){vec2 g=s*.34,id=floor(g),f=fract(g)-.5;float r=h(id),tw=pow(.5+.5*sin(uT*(1.4+r*2.6)+r*50.),9.);vec2 j=(vec2(h(id+3.1),h(id+7.7))-.5)*.5;f-=j;c+=vec3(1.,1.,.94)*step(.66,r)*tw*bud*th*smoothstep(.16,.34,l)*(smoothstep(.24,0.,length(f))*1.1+smoothstep(.05,0.,min(abs(f.x),abs(f.y)))*smoothstep(.5,0.,length(f))*.7);}
  // Lamp: breathing glow, visible beam, haze.
  float pulse=.5+.5*sin(uT*.85); vec2 d=b-vec2(1175.,196.); float down=max(d.y,0.),wide=110.*(1.+down*.0020),beam=smoothstep(wide,wide*.25,abs(d.x))*smoothstep(-5.,47.,d.y)*exp(-down*.0029);
  float haze=n(vec2(b.x*.0096+uT*.10,b.y*.0074-uT*.16))*.65+n(vec2(b.x*.022-uT*.14,b.y*.018-uT*.22))*.35;
  c+=(1.-uNight)*vec3(1.,.86,.62)*beam*(haze*.34+.02)*(.8+.35*pulse+.25*th)*max(m.b,.1)*uAmp; c+=c*m.b*(n(b*.014+vec2(uT*.22,-uT*.17))-.42)*.40*smoothstep(.10,.5,l)*uAmp;
  // Lights off and on again while the plants recover: days go by.
  c*=mix(vec3(1.),vec3(.20,.25,.36),uNight*in_);
  // Scan: a sheet of light falls across the plants and bends around every leaf, because it follows their depth.
  vec3 deep=map(s),near=textureLod(uMap,(s-vec2(1024.,320.))/vec2(320.,579.),1.7).rgb; float side=in_*(1.-smoothstep(1296.,1330.,b.x)),shape=(mix(.30,near.r,smoothstep(.05,.7,near.b))-.35)*78.; vec3 tag=mix(SCAN,AMBER,ill*.8);
  float at=b.y-shape,line=mix(318.,850.,uScan),under=at-line,w=clamp(fwidth(at),px*.9,px*1.8);
  float busy=uScan>=0.?smoothstep(0.,.10,uScan):0.; c*=mix(vec3(1.),vec3(.52,.64,.62),busy*in_)*mix(vec3(1.),mix(vec3(.30,.42,.40),vec3(.56,.64,.62),busy),uHolo*in_); c+=SCAN*deep.g*uHolo*side*.34;
  if(uScan>=0.){float on=side*smoothstep(0.,.05,uScan)*(1.-smoothstep(.95,1.,uScan)),behind=smoothstep(0.,-6.,under)*exp(min(under,0.)*.0085),plant=.25+.75*deep.b;
    float ring=at/13.,rw=max(fwidth(ring),.02),contour=smoothstep(rw*1.4,0.,abs(fract(ring)-.5)-.5+rw*1.4)*(1.-smoothstep(.35,.9,rw));
    c+=SCAN*contour*behind*deep.b*on*.42; c+=tag*deep.g*behind*on*.62;
    c+=mix(SCAN,vec3(1.),.55)*smoothstep(w*1.6,0.,abs(under))*plant*on*1.15; c+=SCAN*exp(-abs(under)*.06)*(.05+.30*l)*on*(.4+.6*plant);
    // The light leaves the phone as a thin fan.
    vec2 v=b-uEye; float run=clamp(v.x/(1310.-uEye.x),0.,1.),fan=line+30.-uEye.y,off=abs(v.y-fan*run); c+=SCAN*exp(-off*mix(.30,.16,run))*step(0.,v.x)*(1.-run*.8)*.13*on*(.7+.3*n(vec2(b.x*.05-uT*5.,b.y*.03)));}
  // The leaves with the clearest signs stay lit until the fix is in.
  if(uMark>0.){float hot=0.;for(int k=0;k<3;k++){vec2 v=s-LEAF[k].xy;float R=LEAF[k].z*1.5;hot=max(hot,exp(-dot(v,v)/(R*R)));}c*=1.-.24*uMark*in_*(1.-hot);c+=AMBER*hot*(deep.g*.95+.035)*deep.b*uMark*(.82+.18*sin(uT*3.))*in_;}
  // The grower stands in front, on their own layer.
  vec2 g0=focal+(p0-focal)/(1.+zoom*1.35)+uCam*.35,g=grower(g0); float A=outline(g);
  if(A>.003){vec3 k=photo(min(g,vec2(1671.,940.))); float rim=1.-outline(g-vec2(9.,0.)); k*=1.+.07*th+.03*pulse*uAmp; float near_=smoothstep(1500.,1315.,g.x); k*=mix(vec3(1.),vec3(.34,.40,.52),uNight*(.55+.45*near_)); if(uScan>=0.)k+=(k*1.3+.010)*SCAN*(near_*.42+rim*.55)*smoothstep(0.,.10,uScan)*(1.-smoothstep(.88,1.,uScan))*exp(-abs(g.y-mix(318.,850.,uScan))*.0062); k+=k*SCAN*uHolo*near_*.45; c=mix(c,k,A);}
  for(int k=0;k<3;k++){float fk=float(k),gk=.017+fk*.0096;vec2 v=b*gk+vec2(sin(uT*.18+fk*2.)*.8+uT*.07*(fk-1.),uT*(.20+.07*fk));vec2 id=floor(v),f=fract(v)-.5;float r=h(id+fk*17.);
    float dot_=smoothstep(.070+.045*r,.0,length(f-(vec2(h(id+3.1),h(id+7.7))-.5)*.7));c+=vec3(1.,.93,.72)*dot_*step(.64,r)*(.45+.55*sin(uT*(.8+r)+r*40.))*(beam*1.2+.16*m.b+.08*outside)*(1.-A)*(1.-uNight)*uAmp;}
  o=vec4(c,1.);
}`;

const NAMES = ['uRes', 'uSize', 'uOff', 'uCam', 'uEye', 'uCrop', 'uT', 'uAmp', 'uSick', 'uHeal', 'uThrive', 'uScan', 'uMark', 'uHolo', 'uTurn', 'uNight', 'uImg', 'uMask', 'uLayers', 'uMap'] as const;
type Link = { program: WebGLProgram; fs: WebGLShader };
/** Starts building a drawing program without waiting for it. */
const link = (gl: WebGL2RenderingContext, vs: string, fs: string): Link => {
  const program = gl.createProgram()!; let last!: WebGLShader; for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) { last = gl.createShader(type)!; gl.shaderSource(last, src); gl.compileShader(last); gl.attachShader(program, last); }
  gl.linkProgram(program); return { program, fs: last };
};
/** The leaves the app points at, in photo pixels. */
const PINS: [number, number][] = [[1126, 738], [1284, 692]];

/** Turns the hero photo into a looping story: a deficiency spreads, is scanned, named and treated, and the plants come back stronger;
 *  drawn at the photo's full resolution. The scan is real 3D: a depth map of the plants bends the light and carries the point cloud. */
export class PhotoScene implements SceneLike {
  yaw = 0; yawVel = 0; dragging = false; spin = false;
  frame: StoryFrame = { stage: 'healthy', health: 0, pins: [], door: 0, view: [0, 0, 1, 1], time: 0 }; private eye: [number, number] = [0, 0]; private cloud: PlantCloud;
  private gl: WebGL2RenderingContext; private at: Record<string, WebGLUniformLocation | null> = {}; private tex: WebGLTexture[] = []; private program: WebGLProgram;
  private t = 0; private look = [0, 0]; private aim = [0, 0]; private pos = [0.5, 0.5]; private crop: Crop = [0, 0, 1672, 941];

  /** Compiles in the background, so the page stays responsive while the scene gets ready. */
  static async create(canvas: HTMLCanvasElement, img: HTMLImageElement, mask: HTMLImageElement, layers: HTMLImageElement, map: HTMLImageElement, crop: Crop) {
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true });
    if (!gl) throw new Error('3D unavailable'); const main = link(gl, VS, FS), cloud = link(gl, CLOUD_VS, CLOUD_FS), ext = gl.getExtension('KHR_parallel_shader_compile');
    if (ext) for (const { program } of [main, cloud]) while (!gl.isContextLost() && !gl.getProgramParameter(program, ext.COMPLETION_STATUS_KHR)) await new Promise(r => setTimeout(r, 25));
    return new PhotoScene(canvas, gl, main, cloud, img, mask, layers, map, crop);
  }
  private constructor(private canvas: HTMLCanvasElement, gl: WebGL2RenderingContext, main: Link, cloud: Link, img: HTMLImageElement, mask: HTMLImageElement, layers: HTMLImageElement, map: HTMLImageElement, crop: Crop) {
    this.gl = gl; const p = this.program = main.program;
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getShaderInfoLog(main.fs) || gl.getProgramInfoLog(p) || 'link');
    gl.useProgram(p); NAMES.forEach(k => { this.at[k] = gl.getUniformLocation(p, k); }); gl.uniform1i(this.at.uImg, 0); gl.uniform1i(this.at.uMask, 1); gl.uniform1i(this.at.uLayers, 2); gl.uniform1i(this.at.uMap, 3);
    this.tex = [this.upload(0, img), this.upload(1, mask), this.upload(2, layers), this.upload(3, map)]; this.cloud = new PlantCloud(gl, cloud.program, readMap(map), readMap(layers, [816, 0, 320, 579]), readMap(img, crop, [1024, 320, 320, 579])); gl.activeTexture(gl.TEXTURE3); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); this.place(img, crop);
  }
  private upload(unit: number, src: HTMLImageElement) {
    const gl = this.gl, t = gl.createTexture()!; gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t;
  }
  // Match the still image underneath exactly, so the hand-over is invisible.
  private place(img: HTMLImageElement, crop: Crop) { this.crop = crop; this.pos = getComputedStyle(img).objectPosition.split(' ').map(v => parseFloat(v) / 100); }
  /** Use another crop of the photo, for example when a phone is turned sideways. */
  swap(img: HTMLImageElement, crop: Crop) { this.gl.deleteTexture(this.tex[0]); this.tex[0] = this.upload(0, img); this.place(img, crop); }
  /** Pointer position from -1 to 1; the camera leans toward it. */
  lean(x: number, y: number) { this.aim = [x, y]; }
  /** Where the phone's camera sits, in screen pixels, so the scanning light starts there. */
  from(x: number, y: number) { this.eye = [x, y]; }
  /** Jump to a moment of the story, in seconds. */
  seek(t: number) { this.t = t; }
  resize(w: number, h: number, dpr: number) { this.canvas.width = Math.round(w * dpr); this.canvas.height = Math.round(h * dpr); this.gl.viewport(0, 0, this.canvas.width, this.canvas.height); }
  render(_time: number, dt: number, still = false) {
    const { gl, at, canvas: c, crop } = this; if (!still) this.t += dt; const time = this.t, t = still ? 0 : time % S.end, first = time < S.end;
    const k = Math.min(1, dt * 2.6); this.look = this.look.map((v, i) => v + (this.aim[i] - v) * k);
    const fit = Math.max(c.width / crop[2], c.height / crop[3]), sw = crop[2] * fit, sh = crop[3] * fit, ox = (c.width - sw) * this.pos[0], oy = (c.height - sh) * this.pos[1], amp = still ? 0 : ease(0, 2.4, time);
    const during = (a: number, b: number, soft = 0.6) => still ? 0 : ease(a, a + soft, t) * (1 - ease(b - soft, b, t));
    const sick = still ? 0 : ease(S.problem, S.capture + 0.2, t), heal = ease(S.recovery + 0.3, S.thriving, t) * (still ? 0 : 1);
    // Fuller plants from the last loop settle back to normal while the next problem starts.
    const thrive = still ? 0 : t > S.recovery ? ease(S.recovery + 1.2, S.thriving + 0.6, t) : first ? 0 : 1 - ease(0, S.capture, t);
    const scan = !still && t > S.scan && t < S.scan + 2.7 ? (t - S.scan) / 2.7 : -1, holo = during(S.scan + 1.5, S.diagnosis + 0.35, 0.9);
    const turn = holo * Math.sin((t - S.scan - 1.5) * 1.55), night = Math.max(during(S.recovery + 0.25, S.recovery + 1.25, 0.45), during(S.recovery + 1.55, S.recovery + 2.55, 0.45));
    const cam: [number, number] = [amp * (Math.sin(time * 0.306) * 6 + this.look[0] * 11), amp * (Math.sin(time * 0.306 + 1) * 2 + this.look[1] * 4)], zoom = amp * (0.030 + 0.014 * (0.5 - 0.5 * Math.cos(time * 0.306)));
    const ratio = c.clientWidth / c.width || 1, eye = [(this.eye[0] / ratio - ox) / fit + crop[0], (this.eye[1] / ratio - oy) / fit + crop[1]];
    gl.useProgram(this.program); gl.disable(gl.BLEND); this.tex.forEach((x, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x); });
    gl.uniform2f(at.uRes, c.width, c.height); gl.uniform2f(at.uSize, sw, sh); gl.uniform2f(at.uOff, ox, oy); gl.uniform4f(at.uCrop, ...crop); gl.uniform2f(at.uCam, ...cam); gl.uniform2f(at.uEye, eye[0], eye[1]); gl.uniform1f(at.uT, time); gl.uniform1f(at.uAmp, amp);
    gl.uniform1f(at.uSick, t < S.thriving + 0.3 ? sick : 0); gl.uniform1f(at.uHeal, heal); gl.uniform1f(at.uThrive, thrive); gl.uniform1f(at.uScan, scan);
    gl.uniform1f(at.uMark, during(S.diagnosis, S.recovery + 0.3, 0.7)); gl.uniform1f(at.uHolo, holo); gl.uniform1f(at.uTurn, turn * 15); gl.uniform1f(at.uNight, night);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    const line = scan >= 0 ? 318 + 532 * scan : t > S.scan && t < S.diagnosis + 1 ? 900 : 0;
    if (!still && line) this.cloud.draw({ res: [c.width, c.height], size: [sw, sh], off: [ox, oy], crop, cam, zoom, time, amp, line, holo, turn, fade: 1 - ease(S.diagnosis - 0.35, S.diagnosis + 0.55, t), find: ease(S.diagnosis - 1.3, S.diagnosis - 0.5, t), unit: fit });
    // The same camera move the picture gets, so labels stay glued to the leaves.
    const spot = (x: number, y: number): [number, number] => { const g = 0.62, q = 1 + zoom * (0.45 + 1.15 * g); return [((1204 + (x - 1204 - cam[0] * (g - 0.55)) * q - crop[0]) * fit + ox) * ratio, ((470 + (y - 470 - cam[1] * (g - 0.55)) * q - crop[1]) * fit + oy) * ratio]; };
    const [vx, vy] = spot(1036, 356), [wx, wy] = spot(1290, 870);
    this.frame = { stage: stageAt(t, first), health: healthAt(t, first), pins: PINS.map(p => spot(p[0], p[1])), door: spot(1026, 600)[0], view: [vx, vy, wx - vx, wy - vy], time: t };
    return true;
  }
  dispose() { this.cloud.dispose(); this.tex.forEach(t => this.gl.deleteTexture(t)); this.gl.deleteProgram(this.program); }
}
