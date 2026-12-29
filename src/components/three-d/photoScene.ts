import { ease, healthAt, stageAt, STORY as S, type Stage } from './heroStory';
import type { SceneLike } from './useScene';

/** Which part of the full photo an image shows: x, y, width, height in photo pixels. */
export type Crop = [number, number, number, number];
/** `mark` is the centre and radius, in screen pixels, of the leaf the app points at. */
export type StoryFrame = { stage: Stage; health: number; mark: [number, number, number] };

const VS = `#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}`;

// All positions are pixels in the full 1672 x 941 photo. The layers image holds, side by side: the tent rebuilt behind
// the grower, the grower's outline, and the same plants with calcium and magnesium deficiency.
const FS = `#version 300 es
precision highp float; out vec4 o;
uniform sampler2D uImg,uMask,uLayers; uniform vec2 uRes,uSize,uOff,uCam; uniform vec4 uCrop,uPose; uniform float uT,uAmp,uSick,uHeal,uThrive,uScan,uMark,uFeed;
const vec2 PH=vec2(1672.,941.),POT=vec2(1165.,858.); const vec3 LIME=vec3(.73,.97,.48),AMBER=vec3(1.,.66,.22);
float h(vec2 p){p=fract(p*vec2(127.1,311.7));p+=dot(p,p+34.5);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec3 photo(vec2 p){return texture(uImg,(p-uCrop.xy)/uCrop.zw).rgb;}
vec3 layer(vec2 p){return texture(uLayers,p/vec2(1140.,861.)).rgb;}
vec3 tent(vec2 p){vec2 a=p-vec2(1270.,80.);return a.x>1.&&a.y>1.?layer(clamp(a,vec2(.5),vec2(401.5,860.5))):photo(p);}
// The zipped edge of the tent door; the plants move behind it.
float door(float y){return 1026.+max(y-560.,0.)*.0170;}
float outline(vec2 p){vec2 a=p-vec2(1270.,80.);if(a.x<1.||a.y<1.)return 0.;return smoothstep(.05,.95,layer(vec2(408.,0.)+clamp(a,vec2(.5),vec2(401.5,860.5))).g);}
float lum(vec2 p){return dot(tent(p),vec3(.33));}
vec2 turn(vec2 v,float a){float c=cos(a),s=sin(a);return vec2(v.x*c-v.y*s,v.x*s+v.y*c);}
const vec4 BUD[6]=vec4[6](vec4(1072.,480.,34.,60.),vec4(1138.,470.,30.,46.),vec4(1233.,468.,36.,54.),vec4(1180.,606.,38.,52.),vec4(1240.,618.,30.,38.),vec4(1143.,600.,24.,30.));
const vec3 LEAF[3]=vec3[3](vec3(1270.,570.,30.),vec3(1181.,484.,30.),vec3(1088.,612.,30.));
// Where a pixel of the grower came from: breathing, leaning from the hips, turning the head, blinking, smiling.
vec2 grower(vec2 p){
  vec2 c=vec2(1500.,470.),d=p-c; float br=sin(uT*1.45); p-=d*.0075*br*exp(-dot(d,d)/26000.); p.y+=1.6*br*smoothstep(560.,330.,p.y);
  vec2 hip=vec2(1540.,820.); p=hip+turn(p-hip,uPose.x*smoothstep(800.,400.,p.y));
  vec2 neck=vec2(1474.,302.); d=p-neck; p=neck+turn(d,uPose.y*smoothstep(-22.,40.,dot(d,vec2(-.27,-.963))));
  vec2 e1=p-vec2(1415.,211.),e2=p-vec2(1381.,219.); p.y-=uPose.w*(5.*exp(-e1.x*e1.x/110.-e1.y*e1.y/22.)+4.*exp(-e2.x*e2.x/40.-e2.y*e2.y/20.));
  d=p-vec2(1431.,257.); p+=vec2(-.8,2.6)*uPose.z*exp(-dot(d,d)/120.); return p;
}
void main(){
  vec2 frag=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y),q=(frag-uOff)/uSize,p0=uCrop.xy+q*uCrop.zw,focal=vec2(1204.,470.); float px=uCrop.w/uSize.y;
  float zoom=uAmp*(.034+.020*(.5-.5*cos(uT*.306)));
  vec2 b=p0; vec4 m=texture(uMask,b/PH);
  for(int i=0;i<2;i++){b=focal+(p0-focal)/(1.+zoom*(.45+1.15*m.g))+uCam*(m.g-.55);m=texture(uMask,b/PH);}
  float outside=smoothstep(.80,.90,m.g);
  b+=(vec2(n(b*.0034+uT*.10),n(b*.0045-uT*.08+9.))-.5)*34.*outside*uAmp;
  // Plants: they sag and shrink while sick, then stand taller and the buds fill out.
  float vigor=uThrive*1.-uSick*(1.-uHeal),in_=smoothstep(door(b.y)-.5,door(b.y)+.7,b.x),up=smoothstep(215.,400.,b.y)*(1.-smoothstep(840.,858.,b.y)); vec2 s=b;
  s.y+=(b.y-POT.y)*(1./(1.+.078*vigor)-1.)*up*in_; s.x+=(b.x-POT.x)*(1./(1.+.045*vigor)-1.)*up*smoothstep(1033.,1095.,b.x);
  s.y-=max(-vigor,0.)*13.*n(b*.021+3.)*m.r*in_;
  s+=vec2(sin(uT*1.1+b.x*.010+b.y*.008)+.4*sin(uT*2.+b.x*.023-b.y*.022),.35*sin(uT*1.4+b.x*.014))*2.6*m.r*uAmp*(.7+.3*sin(uT*.42+b.x*.003));
  s=mix(b,vec2(max(s.x,door(s.y)+1.),s.y),in_);
  float bud=0.; for(int k=0;k<6;k++){vec2 v=(s-BUD[k].xy)/BUD[k].zw;float r=dot(v,v);if(r<1.){float f=(1.-r)*(1.-r);bud=max(bud,smoothstep(0.,.35,f));s=BUD[k].xy+(s-BUD[k].xy)/(1.+(.30*max(vigor,0.)+.16*min(vigor,0.))*f);}}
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
  c+=vec3(1.,.86,.62)*beam*(haze*.34+.02)*(.8+.35*pulse+.25*th)*max(m.b,.1)*uAmp; c+=c*m.b*(n(b*.014+vec2(uT*.22,-uT*.17))-.42)*.40*smoothstep(.10,.5,l)*uAmp;
  // Scan: the line climbs, sick tissue lights amber, healthy tissue lime.
  float e=abs(lum(s+vec2(1.3,0))-lum(s-vec2(1.3,0)))+abs(lum(s+vec2(0,1.3))-lum(s-vec2(0,1.3))),side=smoothstep(1033.,1050.,b.x)*(1.-smoothstep(1290.,1322.,b.x)); vec3 tag=mix(LIME,AMBER,ill);
  if(uScan>=0.){float y=mix(870.,300.,uScan),under=b.y-y,trail=smoothstep(0.,4.,under)*exp(-max(under,0.)*.0062),on=side*smoothstep(0.,.06,uScan)*(1.-smoothstep(.90,1.,uScan));
    c+=tag*(e*2.3+.05)*leaf*trail*on; c+=LIME*(exp(-pow(under/(px*1.5),2.))*.95+exp(-abs(under)*.07)*.16)*on;}
  // Diagnosis: brackets settle on the worst leaves and stay until the fix is in.
  if(uMark>0.){for(int k=0;k<3;k++){float in2=smoothstep(float(k)*.22,float(k)*.22+.5,uMark);if(in2<=0.)continue;vec2 v=s-LEAF[k].xy;float R=LEAF[k].z*mix(1.7,1.,in2),r=length(v),w=px*1.25,ang=atan(v.y,v.x)+uT*.3,seg=smoothstep(.12,.22,abs(sin(ang*2.)));
      vec3 t=mix(AMBER,LIME,heal);c+=t*(smoothstep(w*1.6,0.,abs(r-R))*seg*1.05+exp(-r*r/(R*R*.55))*.07+e*.18*leaf*(1.-smoothstep(R*.7,R,r))*(1.-heal))*in2;}}
  // The fix: feed glows in the pot, then green energy runs up the stems with the recovery.
  float root=exp(-dot((b-vec2(1165.,846.))*vec2(.011,.034),(b-vec2(1165.,846.))*vec2(.011,.034))); c+=LIME*root*uFeed*(.34+.12*sin(uT*4.))*in_;
  float front=exp(-pow((wave-.10)/.085,2.))*step(.001,uHeal)*(1.-smoothstep(.93,1.,uHeal)); c+=LIME*front*leaf*(e*3.6+.15)*side;
  if(uFeed>0.){vec2 g=vec2(b.x*.045,b.y*.030+uT*1.15),id=floor(g),f=fract(g)-.5;float r=h(id+5.);c+=LIME*step(.70,r)*smoothstep(.13,0.,length((f-(vec2(h(id+1.),h(id+2.))-.5)*.5)*vec2(1.,1.5)))*uFeed*side*smoothstep(330.,470.,b.y)*.8;}
  // The grower stands in front, on their own layer.
  vec2 g0=focal+(p0-focal)/(1.+zoom*1.35)+uCam*.35,g=grower(g0); float A=outline(g);
  if(A>.003){vec3 k=photo(min(g,vec2(1671.,940.))); float rim=1.-outline(g-vec2(9.,0.)); k*=1.+.07*th+.03*pulse*uAmp; k+=k*LIME*rim*(uScan>=0.?.55*smoothstep(0.,.12,uScan)*(1.-smoothstep(.85,1.,uScan)):0.)*exp(-abs(g.y-mix(870.,300.,uScan))*.005); k+=k*vec3(.25,.42,.12)*rim*uThrive*.6; c=mix(c,k,A);}
  for(int k=0;k<3;k++){float fk=float(k),gk=.017+fk*.0096;vec2 v=b*gk+vec2(sin(uT*.18+fk*2.)*.8+uT*.07*(fk-1.),uT*(.20+.07*fk));vec2 id=floor(v),f=fract(v)-.5;float r=h(id+fk*17.);
    float dot_=smoothstep(.070+.045*r,.0,length(f-(vec2(h(id+3.1),h(id+7.7))-.5)*.7));c+=vec3(1.,.93,.72)*dot_*step(.64,r)*(.45+.55*sin(uT*(.8+r)+r*40.))*(beam*1.2+.16*m.b+.08*outside)*(1.-A)*uAmp;}
  o=vec4(c,1.);
}`;

const NAMES = ['uRes', 'uSize', 'uOff', 'uCam', 'uCrop', 'uPose', 'uT', 'uAmp', 'uSick', 'uHeal', 'uThrive', 'uScan', 'uMark', 'uFeed', 'uImg', 'uMask', 'uLayers'] as const;
/** Eased value from [time, value] pairs. */
const track = (keys: [number, number][], t: number) => { for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) return keys[i - 1][1] + (keys[i][1] - keys[i - 1][1]) * ease(keys[i - 1][0], keys[i][0], t); return keys[keys.length - 1][1]; };
const DEG = Math.PI / 180;
/** The grower notices, leans in, studies the scan, nods at the answer, then straightens up as the plants recover. */
const LEAN: [number, number][] = [[0, 0], [1.6, 0], [3.4, 1.7], [6.2, 2.3], [9.6, 1.5], [12.4, 1.2], [15.4, -0.9], [18.5, -0.6], [S.end, 0]];
const HEAD: [number, number][] = [[0, 0], [1.5, 0], [2.7, 5], [4.6, 7], [6.3, 6.5], [6.9, 2.5], [7.4, 5.5], [7.9, 3], [8.6, 5], [11.4, 4], [12.6, 5], [15.2, -4], [16.4, -3.5], [16.9, 0.5], [17.4, -3.5], [19, -2], [S.end, 0]];
const SMILE: [number, number][] = [[0, 0.2], [2, 0], [3.2, -0.8], [9, -0.5], [13, 0], [15, 1], [18.5, 1], [S.end, 0.2]];

/** Turns the hero photo into a looping story: a deficiency spreads, is scanned, named and treated, and the plants come back stronger;
 *  drawn at the photo's full resolution. */
export class PhotoScene implements SceneLike {
  yaw = 0; yawVel = 0; dragging = false; spin = false;
  frame: StoryFrame = { stage: 'healthy', health: 0, mark: [0, 0, 0] };
  private gl: WebGL2RenderingContext; private at: Record<string, WebGLUniformLocation | null> = {}; private tex: WebGLTexture[] = []; private program: WebGLProgram;
  private t = 0; private look = [0, 0]; private aim = [0, 0]; private pos = [0.5, 0.5]; private crop: Crop = [0, 0, 1672, 941];

  constructor(private canvas: HTMLCanvasElement, img: HTMLImageElement, mask: HTMLImageElement, layers: HTMLImageElement, crop: Crop) {
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true });
    if (!gl) throw new Error('3D unavailable'); this.gl = gl;
    const make = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const p = this.program = gl.createProgram()!; const fs = make(gl.FRAGMENT_SHADER, FS); gl.attachShader(p, make(gl.VERTEX_SHADER, VS)); gl.attachShader(p, fs); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getShaderInfoLog(fs) || gl.getProgramInfoLog(p) || 'link');
    gl.useProgram(p); NAMES.forEach(k => { this.at[k] = gl.getUniformLocation(p, k); }); gl.uniform1i(this.at.uImg, 0); gl.uniform1i(this.at.uMask, 1); gl.uniform1i(this.at.uLayers, 2);
    this.tex = [this.upload(0, img), this.upload(1, mask), this.upload(2, layers)]; this.place(img, crop);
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
  /** Jump to a moment of the story, in seconds. */
  seek(t: number) { this.t = t; }
  resize(w: number, h: number, dpr: number) { this.canvas.width = Math.round(w * dpr); this.canvas.height = Math.round(h * dpr); this.gl.viewport(0, 0, this.canvas.width, this.canvas.height); }
  render(_time: number, dt: number, still = false) {
    const { gl, at, canvas: c, crop } = this; if (!still) this.t += dt; const time = this.t, t = still ? 0 : time % S.end, first = time < S.end;
    const k = Math.min(1, dt * 2.6); this.look = this.look.map((v, i) => v + (this.aim[i] - v) * k);
    const fit = Math.max(c.width / crop[2], c.height / crop[3]), sw = crop[2] * fit, sh = crop[3] * fit, ox = (c.width - sw) * this.pos[0], oy = (c.height - sh) * this.pos[1], amp = still ? 0 : ease(0, 2.4, time);
    const sick = still ? 0 : ease(S.problem, S.scan + 0.2, t), heal = ease(S.recovery, S.thriving + 0.2, t) * (still ? 0 : 1);
    // Fuller plants from the last loop settle back to normal while the next problem starts.
    const thrive = still ? 0 : t > S.recovery ? ease(S.recovery + 1.4, S.thriving + 0.8, t) : first ? 0 : 1 - ease(0, S.scan, t);
    gl.uniform2f(at.uRes, c.width, c.height); gl.uniform2f(at.uSize, sw, sh); gl.uniform2f(at.uOff, ox, oy); gl.uniform4f(at.uCrop, ...crop);
    gl.uniform2f(at.uCam, amp * (Math.sin(time * 0.306) * 7 + this.look[0] * 12), amp * (Math.sin(time * 0.306 + 1) * 2.5 + this.look[1] * 4.5)); gl.uniform1f(at.uT, time); gl.uniform1f(at.uAmp, amp);
    gl.uniform1f(at.uSick, t < S.thriving + 0.3 ? sick : 0); gl.uniform1f(at.uHeal, heal); gl.uniform1f(at.uThrive, thrive);
    gl.uniform1f(at.uScan, !still && t > S.scan && t < S.diagnosis ? (t - S.scan) / (S.diagnosis - S.scan) : -1);
    gl.uniform1f(at.uMark, still ? 0 : ease(S.diagnosis - 0.5, S.diagnosis + 0.5, t) * (1 - ease(S.recovery + 0.4, S.recovery + 1.6, t))); gl.uniform1f(at.uFeed, still ? 0 : ease(S.plan + 0.7, S.plan + 1.8, t) * (1 - ease(S.thriving - 1, S.thriving, t)));
    const wink = time % 3.9, blink = wink < 0.2 ? Math.sin((wink / 0.2) * Math.PI) : 0; gl.uniform4f(at.uPose, still ? 0 : track(LEAN, t) * DEG, still ? 0 : (track(HEAD, t) + Math.sin(time * 0.9) * 0.5) * DEG, still ? 0 : track(SMILE, t), still ? 0 : blink);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    const ratio = c.clientWidth / c.width;
    this.frame = { stage: stageAt(t, first), health: healthAt(t, first), mark: [((1270 - crop[0]) * fit + ox) * ratio, ((570 - crop[1]) * fit + oy) * ratio, 32 * fit * ratio] };
    return true;
  }
  dispose() { this.tex.forEach(t => this.gl.deleteTexture(t)); this.gl.deleteProgram(this.program); }
}
