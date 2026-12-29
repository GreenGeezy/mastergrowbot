/** Material kinds shared by the plant and the grow kit. */
export const KIND = { stem: 0, branch: 1, leaf: 2, calyx: 3, pistil: 4, pot: 5, soil: 6, wall: 10, trim: 11, canvas: 12, led: 13, metal: 14, filter: 15, duct: 16, plastic: 17, beam: 18, sheet: 19 } as const;

export const VS = `#version 300 es
precision highp float; precision highp int;
layout(location=0) in vec3 aPos; layout(location=1) in vec3 aNor; layout(location=2) in vec2 aLeaf;
layout(location=3) in vec3 iPos; layout(location=4) in vec4 iQuat; layout(location=5) in vec3 iScale;
layout(location=6) in vec4 iGrow; layout(location=7) in vec2 iMisc;
uniform mat4 uVP; uniform int uKind; uniform float uT, uTime, uWind, uHeight;
uniform vec2 uZone; uniform vec4 uForm; uniform vec4 uRoot, uOff; uniform float uTurn;
out vec3 vW, vN, vL; out vec2 vLeaf; out vec2 vMisc; out float vHue, vGrow, vMask;
vec3 rot(vec4 q, vec3 v){ return v + 2.0*cross(q.xyz, cross(q.xyz, v) + q.w*v); }
void main(){
  float tip = clamp(uT/.66, 0., 1.), K = mix(.42, 1., tip);
  float g2 = smoothstep(iGrow.z, iGrow.z+.17, uT), g1 = smoothstep(iGrow.y, iGrow.y+.32, uT);
  vMask = mix(uZone.x, uZone.y, smoothstep(.3, .62, iMisc.x));
  vec3 p = aPos, n = aNor; float grow = 1.;
  if(uKind==2){
    float r = length(p.xz), f = max(0., r-.4);
    p.y -= (.20+.20*iMisc.y)*f*f;                                             // natural droop of the blade
    p.y += uForm.x*vMask*aLeaf.x*aLeaf.x*.095*smoothstep(0.,.3,f);             // edges curling up
    p.y -= uForm.y*vMask*f*f*.62; p.xz *= 1.-uForm.y*vMask*f*.17;             // tips clawing down
    p.y -= uForm.z*vMask*r*.72; p.xz *= 1.-uForm.z*vMask*.24;                 // whole leaf drooping
    p.y += sin(uTime*1.3+iMisc.y*40.+iPos.y*2.)*uWind*r*r*.03;
    grow = g2;
  } else if(uKind==3 || uKind==4) grow = g2;
  vL = p*iScale;
  p = rot(iQuat, p*iScale*max(grow, .0001)); n = rot(iQuat, n/iScale);
  p += iPos;
  if(uKind==0){                                                              // main stem: extends with height
    float y = min(aPos.y, tip); float rad = iScale.x*(1.-.72*aPos.y)*mix(.16,1.,smoothstep(0.,.75,uT));
    p = vec3(aPos.x*rad, y*uHeight*K, aPos.z*rad); vL = vec3(aPos.x, y*6., aPos.z);
  } else if(uKind<5){                                                        // organs ride on their stem node
    if(iGrow.x<0.){ p.y += tip*uHeight*K; grow = min(g2, 1.); } else {
    vec3 node = vec3(0., iGrow.x, 0.); float s1 = iGrow.y < 0. ? 1. : max(g1, .0001);
    p = node + (p-node)*s1; p.y += iGrow.x*(K-1.); grow = min(grow, iGrow.y<0.?1.:g1); }
  }
  if(uKind<5){ float h = p.y/uHeight; p.x += sin(uTime*.8+h*2.)*uWind*.022*h*h; }
  if(uKind<10 || uKind==19){ float cs=cos(uTurn), sn=sin(uTurn); p.xz = mat2(cs,sn,-sn,cs)*p.xz; n.xz = mat2(cs,sn,-sn,cs)*n.xz; p = p*uRoot.w + uRoot.xyz; }
  else if(uKind<18){ p += uOff.xyz; grow = uOff.w; }
  vW = p; vN = n; vLeaf = aLeaf; vMisc = iMisc; vHue = iGrow.w; vGrow = grow;
  gl_Position = uVP*vec4(p, 1.);
}`;

export const FS = `#version 300 es
precision highp float; precision highp int;
in vec3 vW, vN, vL; in vec2 vLeaf; in vec2 vMisc; in float vHue, vGrow, vMask;
uniform int uKind; uniform vec3 uEye, uSun, uAmbient, uAccent; uniform float uTime, uT, uRipe, uScan, uScanOn, uRim, uKey, uDim, uHot, uAlpha, uHeight, uCanopy;
uniform float uSym[9]; uniform vec4 uRoot, uLamp;
out vec4 o;
float h1(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float h3(vec3 p){ return h1(p.xy+p.z*7.13); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y); }
vec4 shard(vec2 p){ vec2 i=floor(p),f=fract(p),bi=i,bd=vec2(0.); float d=9.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y), c=g+vec2(h1(i+g),h1(i+g+9.7))-f; float q=dot(c,c); if(q<d){d=q;bi=i+g;bd=c;} } return vec4(bd, h1(bi+2.3), h1(bi+5.1)); }
float cells(vec2 p){ vec2 i=floor(p),f=fract(p); float d=1.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y), c=g+vec2(h1(i+g),h1(i+g+9.7))-f; d=min(d,dot(c,c)); } return sqrt(d); }
void main(){
  if(vGrow<.02) discard;
  vec3 V = normalize(uEye-vW), N = normalize(vN);
  if(uKind==2 || uKind==4) N = normalize(cross(dFdx(vW), dFdy(vW)));
  if(dot(N,V)<0.) N = -N;
  vec3 L = normalize(uSun), base = vec3(.2), glow = vec3(0.); float spec=.04, gloss=24., trans=0., ao=1., alpha=1.;
  vec3 local = (vW-uRoot.xyz)/uRoot.w; float hy = clamp(local.y/uHeight, 0., 1.1);
  if(uKind<5){ float rad = length(local.xz); ao = mix(.34, 1., smoothstep(.02,.72*uCanopy, rad))*mix(.62,1.,smoothstep(0.,.75,hy)); ao = mix(ao, 1., .55*smoothstep(.78,1.,hy)); }
  if(uKind<=1){ base = mix(vec3(.17,.30,.10), vec3(.30,.42,.16), h1(floor(vL.yy*18.))*.5+hy*.5); base = mix(base, vec3(.36,.10,.34), uSym[6]*.85); spec=.08; }
  else if(uKind==2){
    float e=vLeaf.x, u=vLeaf.y; vec2 q = vL.xz*5.+vMisc.y*31.;
    float mid = 1.-smoothstep(.0,.075,e), side = 1.-smoothstep(.0,.16,abs(fract(u*8.5-e*1.9)-.5)*2.*(1.-.3*e));
    float vein = max(mid, side*.42*(1.-smoothstep(.72,1.,e)));
    base = mix(vec3(.022,.098,.030), vec3(.060,.200,.040), vHue); base = mix(base, vec3(.120,.290,.050), smoothstep(.55,1.05,hy)*.75);
    base *= .86+.28*vn(q*1.6);
    vec3 veinCol = mix(vec3(.13,.27,.08), vec3(.22,.40,.12), hy);
    float m = vMask;
    vec3 yellow = vec3(.72,.60,.075);
    base = mix(base, vec3(.52,.50,.08), uRipe*.5*(1.-smoothstep(.15,.5,vMisc.x)));            // old fan leaves fade late in flower
    base = mix(base, yellow, uSym[1]*m*(.72+.28*vn(q)));                                         // whole leaf yellow
    base = mix(base, yellow, uSym[0]*m*smoothstep(.14,.36,e)*(1.-smoothstep(.15,.75,side)*.92)*(.8+.2*vn(q*2.)));    // yellow between veins
    base = mix(base, vec3(.78,.80,.48), uSym[5]*m*.85);                                          // pale new growth
    base = mix(base, mix(base*.45, vec3(.10,.03,.12), .6), uSym[6]*m*.8);                        // dark, purple
    if(uSym[2]>.01){ float c = cells(q*1.45); float spot = (1.-smoothstep(.15,.25,c)); base = mix(base, yellow, uSym[2]*m*(1.-smoothstep(.22,.46,c))*.8); base = mix(base, vec3(.20,.075,.02), uSym[2]*m*spot); }
    if(uSym[3]+uSym[4]+uSym[7]+uSym[8]>.01){
    base = mix(base, vec3(.33,.16,.05), uSym[3]*m*smoothstep(.80,.88,u+.05*vn(q*3.)));          // burnt tips
    base = mix(base, vec3(.36,.19,.06), uSym[4]*m*smoothstep(.55,.74,e+.22*vn(q*2.4)-.08));     // crisp edges
    float pw = smoothstep(.50,.68,vn(q*1.1)*.62+vn(q*3.7)*.38); base = mix(base, vec3(.86,.89,.84), uSym[7]*m*pw*.92);
    float sp = 1.-smoothstep(.10,.19,cells(q*4.6)); base = mix(base, vec3(.80,.82,.52), uSym[8]*m*sp*.9);
    }
    base = mix(base, veinCol, vein*(.55-.35*uSym[1]*m)); trans=.85; spec=.10; gloss=18.;
    ao *= .82+.18*smoothstep(0.,.3,u);
  } else if(uKind==3){
    base = mix(vec3(.085,.170,.040), vec3(.215,.330,.090), vHue); base = mix(base, base*vec3(1.15,1.0,.78), uRipe*.6);
    base *= .50+.95*vLeaf.y; trans=.40;
    float fr = h3(floor(vL*150.)+floor(vMisc.y*90.)); float tw = .55+.45*sin(uTime*2.+fr*60.);
    glow += vec3(.92,1.,.90)*step(.90,fr)*(.10+.42*uRipe)*tw; base = mix(base, vec3(.55,.62,.46), uRipe*.16); spec=.16; gloss=12.;
    ao = mix(ao, 1., .35);
  } else if(uKind==4){ base = mix(vec3(.80,.76,.56), vec3(.80,.24,.025), smoothstep(.05,.75,uRipe*(.5+vHue))); trans=.5; ao=1.; }
  else if(uKind==5){ float w = .5+.5*sin(vL.y*170.)*sin(atan(vL.z,vL.x)*110.); base = vec3(.014,.017,.015)*(.7+.6*w); base += .006*vn(vec2(atan(vL.z,vL.x)*6., vL.y*9.)); spec=.03; }
  else if(uKind==6){ float n2 = vn(vL.xz*26.); base = mix(vec3(.020,.012,.007), vec3(.060,.036,.020), n2); base = mix(base, vec3(.42,.40,.36), step(.945,h1(floor(vL.xz*42.)))*.8); ao=smoothstep(.0,.35,length(vL.xz))*.5+.5; }
  else if(uKind==10){ vec4 a = shard(vL.xy*5.5), b = shard(vL.xy*13.+3.);
    N = normalize(N + vec3(a.z-.5, a.w-.5, a.w-a.z)*.20 + vec3(a.xy*.16, 0.) + vec3(b.z-.5, b.w-.5, b.z-b.w)*.13); base = vec3(.215,.228,.220); spec=.30; gloss=11.; }
  else if(uKind==11){ base = vec3(.07,.42,.035); glow += vec3(.05,.27,.02)*.55; }
  else if(uKind==12){ base = vec3(.010,.012,.011); base += .004*vn(vL.xy*60.); spec=.03; }
  else if(uKind==13){ vec2 g = vLeaf*vec2(26.,11.); vec2 c = fract(g)-.5; float d = 1.-smoothstep(.16,.34,length(c)); float red = step(.93,h1(floor(g))); base=vec3(.75); glow += mix(vec3(1.,.93,.78), vec3(1.,.16,.10), red)*(d*1.9+.32)*uHot; }
  else if(uKind==14){ base = vec3(.42,.45,.44); spec=.7; gloss=36.; }
  else if(uKind==15){ vec2 g = vLeaf*vec2(44.,22.); g.x += .5*mod(floor(g.y),2.); float d = smoothstep(.24,.33,length(fract(g)-.5)); base = mix(vec3(.012), vec3(.34,.36,.35), d); spec=.4; gloss=20.; }
  else if(uKind==16){ float w = sin(vLeaf.y*150.); base = vec3(.48,.51,.50)*(.72+.28*w); spec=.6; gloss=16.; }
  else if(uKind==17){ base = vec3(.017,.020,.019); spec=.22; gloss=28.; }
  float fall = uKind<5 ? mix(1., mix(.42,1.12,smoothstep(0.,1.,hy)), uRim) : 1.;
  if(uLamp.w>.0){ vec3 d = uLamp.xyz-vW; float r2 = dot(d,d); L = normalize(mix(L, d/sqrt(r2), .86)); fall = uLamp.w*(.20 + 1./(.34+r2*.30))*mix(.38,1.,smoothstep(-.35,.12,d.y)); }
  vec3 H = normalize(L+V); float nl = dot(N,L), front = max(nl*.86+.14,0.), back = max(-nl,0.);
  vec3 col = base*(uAmbient*mix(.55,1.25,N.y*.5+.5)*ao + vec3(1.,.945,.84)*uKey*fall*front*mix(ao,1.,.12));
  col += base*vec3(1.35,1.5,.30)*trans*back*uKey*fall*ao;
  col += vec3(1.,.97,.9)*spec*pow(max(dot(N,H),0.),gloss)*ao*1.6*min(fall,1.4);
  col += uAccent*uRim*pow(1.-max(dot(N,V),0.),3.2)*(uKind<5 ? .26 : .05);
  col += glow;
  if(uScanOn>.0){
    float d = vW.y-uScan; float line = exp(-d*d*1500.), trail = step(0.,d)*exp(-d*3.1);
    float wire = uKind==2 ? max(1.-smoothstep(.0,.07,vLeaf.x), smoothstep(.90,.99,vLeaf.x)) : uKind==3 ? .30 : .10;
    col = mix(col, col*.55, uScanOn*trail*.55); col += uAccent*uScanOn*(line*.85 + trail*wire*1.15 + trail*.02);
  }
  if(uKind==19){ float r = vLeaf.x, a = atan(vL.z,vL.x); float ring = exp(-pow((r-.93)*70.,2.)) + .45*exp(-pow((r-.62)*90.,2.)); float tick = step(.5,fract(a*11.459))*exp(-pow((r-.965)*60.,2.)); float fill = .10*(1.-smoothstep(.2,1.,r)); o = vec4(uAccent*uScanOn*uAlpha*(ring*.55+tick*.5+fill), 0.); return; }
  if(uKind==18){ float e = 1.-vLeaf.y; o = vec4(vec3(1.,.95,.8)*uAlpha*e*e*uHot, 0.); return; }
  col *= uDim; col = 1.-exp(-col*1.5); float lum = dot(col, vec3(.3,.6,.1)); col = max(mix(vec3(lum), col, 1.22), 0.); col = pow(col, vec3(1./2.05));
  o = vec4(col, 1.)*uAlpha;
}`;
