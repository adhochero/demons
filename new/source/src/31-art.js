/* ================================= ART =================================
   How everything looks. The game code below only asks for models and moves them around.
   Mood: a late autumn afternoon. The sun is low and front-left, light is warm and flat, shade turns teal. */
const TAU=Math.PI*2;
function makeArt(scene,renderer,cam,F,RT,YAW){
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t)};
let seed=20261;const R=()=>(seed=(seed*16807)%2147483647)/2147483647,pick=a=>a[Math.floor(R()*a.length)],jit=v=>(R()-.5)*2*v;
/* the world is laid out the way you see it: r = right on screen, f = up the screen */
const W=(r,f)=>[RT.x*r+F.x*f,RT.z*r+F.z*f];
const SPAN=720; /* metres covered by the world maps */

/* ---------- painted textures (all made here, nothing to download) ---------- */
function lattice(n,s){const a=new Float32Array(n*n);let q=s*7919+13;for(let i=0;i<a.length;i++){q=(q*16807)%2147483647;a[i]=q/2147483647}return a}
function vnoise(l,n,x,y,nx=n,ny=n){x=((x%nx)+nx)%nx;y=((y%ny)+ny)%ny;const i=x|0,j=y|0,u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v),i2=(i+1)%nx,j2=(j+1)%ny;
  return lerp(lerp(l[j*n+i],l[j*n+i2],a),lerp(l[j2*n+i],l[j2*n+i2],a),b)}
function dataTex(d,n,{wrap=true,mip=true,sharp=1}={}){const t=new THREE.DataTexture(d,n,n,THREE.RGBAFormat);t.wrapS=t.wrapT=wrap?THREE.RepeatWrapping:THREE.ClampToEdgeWrapping;
  t.magFilter=THREE.LinearFilter;t.minFilter=mip?THREE.LinearMipmapLinearFilter:THREE.LinearFilter;t.generateMipmaps=mip;t.anisotropy=sharp;t.needsUpdate=true;return t}
/* red: big soft patches, green: smaller blotches, blue: diagonal brush strokes, alpha: grain */
const tNoise=(()=>{const n=256,d=new Uint8Array(n*n*4),L=k=>[lattice(k,k+3),k],A=[4,8,16,32].map(L),B=[14,28,56].map(L),C=[7,46].map(L),D=[96].map(L);
  const S1=lattice(64,5);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/n,v=y/n;let a=0,b=0,w=.5;for(const[l,k]of A){a+=vnoise(l,k,u*k,v*k)*w;w*=.5}w=.5;for(const[l,k]of B){b+=vnoise(l,k,u*k,v*k)*w;w*=.5}
    const s=vnoise(S1,64,u*8+v*8,v*56,8,56)*.55+vnoise(S1,64,u*12,v*32-u*32,12,32)*.45,g=vnoise(D[0][0],96,u*96,v*96);
    const i=(y*n+x)*4;d[i]=clamp((a/.9375-.5)*1.7+.5)*255;d[i+1]=clamp((b/.875-.5)*1.7+.5)*255;d[i+2]=clamp((s-.5)*1.35+.5)*255;d[i+3]=g*255}
  return dataTex(d,n)})();
/* old paving: red = how far from a gap, green = which stone, blue = lit edge */
const tStone=(()=>{const n=256,k=9,d=new Uint8Array(n*n*4),px=[],id=[];for(let i=0;i<k*k;i++){px.push([.5+jit(.34),.5+jit(.34)]);id.push(R())}
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/n*k,v=y/n*k,i=Math.floor(u),j=Math.floor(v);let a=9,b=9,ci=0,ox=0,oy=0;
    for(let q=-1;q<2;q++)for(let p=-1;p<2;p++){const I=(i+p+k)%k,J=(j+q+k)%k,c=px[J*k+I],dx=i+p+c[0]-u,dy=j+q+c[1]-v,e=Math.hypot(dx,dy*1.12);if(e<a){b=a;a=e;ci=J*k+I;ox=dx;oy=dy}else if(e<b)b=e}
    const o=(y*n+x)*4;d[o]=clamp((b-a)*2.4)*255;d[o+1]=id[ci]*255;d[o+2]=clamp(.5+(ox*.9+oy*.5))*255;d[o+3]=255}
  return dataTex(d,n,{sharp:2})})();
/* leaf pictures: brightness in red, shape in alpha. Four to a sheet */
const tLeaf=(()=>{const n=512,h=n/2,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d',{willReadFrequently:true});
  const leaf=(cx,cy,s,a,v,kind)=>{x.save();x.translate(cx,cy);x.rotate(a);const g=q=>`rgb(${q|0},${q|0},${q|0})`;
    const path=()=>{x.beginPath();if(kind===0){x.moveTo(0,-s);x.bezierCurveTo(s*.75,-s*.85,s*.95,s*.1,s*.42,s*.78);x.quadraticCurveTo(0,s*1.05,-s*.42,s*.78);x.bezierCurveTo(-s*.95,s*.1,-s*.75,-s*.85,0,-s)}
      else{x.moveTo(0,-s*1.05);x.lineTo(s*.62,-s*.42);x.lineTo(s*.72,s*.36);x.lineTo(s*.22,s*.86);x.lineTo(-s*.34,s*.8);x.lineTo(-s*.76,s*.2);x.lineTo(-s*.56,-s*.5)}x.closePath()};
    path();x.fillStyle=g(v);x.fill();x.save();path();x.clip();x.fillStyle=g(v*.86);x.fillRect(0,-s*1.2,s*1.4,s*2.6);x.restore();x.restore()};
  const cell=(ox,oy,f)=>{x.save();x.beginPath();x.rect(ox,oy,h,h);x.clip();x.translate(ox+h/2,oy+h/2);f();x.restore()};
  /* 0: a big loose cluster  1: a tighter, squarer cluster  2: one fallen leaf  3: a six-petal flower */
  for(const q of[0,1])cell(q*h,0,()=>{const N=q?23:19;for(let i=0;i<N;i++){const t=i/N,r=h*.36*Math.sqrt(1-t*.96),a=i*2.4+jit(.3);leaf(Math.cos(a)*r,Math.sin(a)*r,h*(q?.105:.125)*(1+jit(.16)),a+Math.PI/2+jit(.7),lerp(176,252,t)+jit(12),q)}});
  cell(0,h,()=>leaf(0,0,h*.36,.5,246,1));
  cell(h,h,()=>{for(let i=0;i<6;i++){const a=i/6*TAU;x.save();x.rotate(a);x.beginPath();x.ellipse(0,-h*.25,h*.13,h*.2,0,0,TAU);x.fillStyle=i%2?'#e2e2e2':'#f4f4f4';x.fill();x.restore()}x.beginPath();x.arc(0,0,h*.1,0,TAU);x.fillStyle='#fff';x.fill()});
  const im=x.getImageData(0,0,n,n).data,d=new Uint8Array(n*n*4);
  for(let i=0;i<im.length;i+=4){const a=im[i+3];d[i]=a<8?214:im[i];d[i+1]=0;d[i+2]=0;d[i+3]=a}
  return dataTex(d,n,{wrap:false})})();

/* ---------- light ---------- */
/* measured from the reference: shadows fall up and to the right on screen, sun about 38 degrees up */
const EL=.66,AZ=.87,dirS=[RT.x*Math.cos(AZ)+F.x*Math.sin(AZ),RT.z*Math.cos(AZ)+F.z*Math.sin(AZ)];
const sunDir=new THREE.Vector3(-dirS[0]*Math.cos(EL),Math.sin(EL),-dirS[1]*Math.cos(EL)).normalize();
const sun=new THREE.DirectionalLight(0xffffff,1);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
{const c=sun.shadow.camera;c.left=c.bottom=-21;c.right=c.top=21;c.near=1;c.far=95;sun.shadow.bias=-.0007;sun.shadow.normalBias=.035}
scene.add(sun,sun.target);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.BasicShadowMap;

/* the world maps: how many points across */
const MN=2048,GN=640;
const U={uTime:{value:0},uSun:{value:sunDir},uHero:{value:new THREE.Vector3()},uFoe:{value:new THREE.Vector3(0,-99,0)},uFar:{value:27},uOpen:{value:0},uHid:{value:new THREE.Vector2()},uFlick:{value:1},uGloom:{value:new THREE.Vector4(0,0,1,0)},uEve:{value:new THREE.Vector4(1,1,1,0)},uGlim:{value:[0,1,2,3].map(()=>new THREE.Vector4(0,0,1,0))},
  tNoise:{value:tNoise},tStone:{value:tStone},tLeaf:{value:tLeaf},tField:{value:null},tLand:{value:null},tZone:{value:null},tAir:{value:null},uIn:{value:0},uLow:{value:0},uBrew:{value:new THREE.Vector4(0,0,0,0)},uBrewC:{value:new THREE.Vector3(.6,.4,.9)},tGlow:{value:null},uWind:{value:1}};

/* shared by every material: two flat tones, teal shade, cream edge on the sunny side, warm lanterns, soft distance */
const GL=`
uniform float uTime,uFar,uFlick,uLow;uniform vec3 uSun;uniform sampler2D tNoise,tGlow;
const vec3 SHADE=vec3(.50,.73,.86),SUNC=vec3(1.05,1.005,.93),RIMC=vec3(1.,.965,.87),LAMP=vec3(1.,.58,.22),HAZE=vec3(.945,.80,.60);
vec2 wuv(vec3 p){return (p.xz-vec2(${(F.x*80).toFixed(3)},${(F.z*80).toFixed(3)}))/${SPAN.toFixed(1)}+.5;}
vec2 here; /* lantern light and tree cover at this spot. Every shader calls spotAt first */
void spotAt(vec3 p){here=texture2D(tGlow,wuv(p)).rg;}
/* soft moving patches of shade, stronger near the trees */
float canopy(vec3 p){vec2 q=p.xz-uSun.xz/uSun.y*p.y;float a=texture2D(tNoise,q*.021+vec2(uTime*.0012,0.)).r,b=texture2D(tNoise,q*.085-vec2(0.,uTime*.002)).g,k=here.g;
  return 1.-smoothstep(.50,.57,a*.72+b*.28+(k-.5)*.62)*.92;}
float castLight(vec3 p){
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
  if(!receiveShadow)return 1.;
  vec3 s=vDirectionalShadowCoord[0].xyz/vDirectionalShadowCoord[0].w;s.z+=directionalLightShadows[0].shadowBias;
  if(s.x<.002||s.x>.998||s.y<.002||s.y>.998||s.z>1.)return 1.;
  vec2 z=directionalLightShadows[0].shadowMapSize;
  s.xy+=(texture2D(tNoise,p.xz*.30).rg-.5)*vec2(.0042,.0030); /* a slightly hand-painted edge */
  vec2 q=s.xy*z-.5,f=fract(q),b=(floor(q)+.5)/z,e=1./z;
  float v=mix(mix(texture2DCompare(directionalShadowMap[0],b,s.z),texture2DCompare(directionalShadowMap[0],b+vec2(e.x,0.),s.z),f.x),
              mix(texture2DCompare(directionalShadowMap[0],b+vec2(0.,e.y),s.z),texture2DCompare(directionalShadowMap[0],b+e,s.z),f.x),f.y);
  return smoothstep(.15,.85,v);
#else
  return 1.;
#endif
}
vec3 lamps(vec3 a,vec3 p){float g=here.r*uFlick*exp(-max(p.y-1.4,0.)*.9);return (a*LAMP*g*.44+LAMP*g*.035)*mix(1.,.40,smoothstep(.50,.92,max(a.r,a.g)));}
#ifdef VELVET
#define KEY(d) smoothstep(-.38,.52,d)
#else
#define KEY(d) smoothstep(-.04,.12,d)
#endif
/* the dark at work. xy: where it stands, z: how far it has spread, w: how strong */
uniform vec4 uGloom;
/* evening and night. uEve: the color of the light, and how much of it. uGlim: small lights in it: where, how far, how strong */
uniform vec4 uEve;uniform vec4 uGlim[4];
vec3 eve(vec3 p){if(uEve.w<.004)return vec3(1.);vec3 c=mix(vec3(1.),uEve.rgb,uEve.w);for(int i=0;i<4;i++){float d=distance(p.xz,uGlim[i].xy)/uGlim[i].z;c+=vec3(1.,.70,.36)*uGlim[i].w*exp(-d*d*1.6);}return min(c,vec3(1.16,1.08,1.02));}
vec3 dusk(vec3 p){return mix(vec3(1.),vec3(.33,.31,.55),uGloom.w*(1.-smoothstep(uGloom.z*.68,uGloom.z,distance(p.xz,uGloom.xy))))*eve(p);}
vec3 lit(vec3 a,vec3 n,vec3 p,float s,vec3 turned,vec3 shaded){
  float d=dot(n,uSun),k=KEY(d);
  vec3 day=a*SUNC*mix(.97,1.04,smoothstep(.35,.8,d));
  return mix(a*shaded*mix(.88,1.,k),mix(a*turned,day,k),s)*dusk(p)+lamps(a,p)*mix(1.,.22,s)*(1.+uEve.w*1.1);}
vec3 far(vec3 c,vec3 p){float d=distance(cameraPosition,p)/uFar;/* close to going down the colors go */c=mix(c,vec3(dot(c,vec3(.30,.59,.11)))*vec3(1.03,.95,.99),uLow);return mix(c,HAZE*mix(vec3(1.),uEve.rgb*.8,uEve.w),smoothstep(1.12,2.1,d)*.62);}
`;
const VS_HEAD=`#include <common>
#include <shadowmap_pars_vertex>
uniform float uTime,uWind;varying vec3 vP,vN;
vec3 breeze(vec3 p,float k){float a=sin(uTime*1.3+p.x*.35+p.z*.22),b=sin(uTime*2.9+p.x*1.1-p.z*.8);return vec3(a*.7+b*.3,0.,b*.5+a*.2)*k*uWind;}
`;
const FS_HEAD=`#include <common>
#include <packing>
#include <bsdfs>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
varying vec3 vP,vN;
`+GL;
const mk=(vs,fs,own,o)=>{const u=THREE.UniformsUtils.clone(THREE.UniformsLib.lights);Object.assign(u,U,own);return new THREE.ShaderMaterial(Object.assign({uniforms:u,vertexShader:vs,fragmentShader:fs,lights:true},o))};

/* solid things: characters, stones, wood, pumpkins. Color is painted per point; "glo" points shine by themselves.
   lift: characters look for shade a little way toward the sun, so a hat never throws a hard shadow on its own face.
   Every solid also has an "edge" twin: the same shape nudged a couple of pixels toward the sun, in cream, which leaves an even bright line */
const EDGE={uRes:{value:new THREE.Vector2(828,1792)}};
function paint({map=null,side=THREE.FrontSide,grain=.10,lift=0,turned=[.65,.81,.90],shaded=[.50,.73,.86],px=2.0,light=null,lining=[0,0,0,0],velvet=0,fear=0,pop=0,pack=0,cut=0}={}){
  const e=new THREE.Color(0),own={emissive:{value:e},uGrain:{value:grain},tMap:{value:map},uLift:{value:lift},uTurned:{value:new THREE.Vector3(...turned)},uShaded:{value:new THREE.Vector3(...shaded)},uPx:{value:px},uRes:EDGE.uRes,
    uHeat:{value:1},uAir:{value:0},uRim:{value:light?new THREE.Vector4(...hex(light),.72):new THREE.Vector4(1,.965,.87,0)},uLining:{value:new THREE.Vector4(...lining)}};if(pop){own.uPop={value:new THREE.Vector4()};own.uBox={value:new THREE.Vector3()}}if(fear)own.uFear={value:0};
  const vs=VS_HEAD+`
#ifdef PACK
/* the world: ns is direction and sway, tg is color and glow */
attribute vec4 ns,tg;
#define tint tg.rgb
#define glo tg.a
#define sway (max(ns.w,0.)*.25)
#else
attribute vec3 tint;attribute float glo,sway;
#endif
varying vec3 vT;varying float vG;varying vec2 vUv;uniform float uLift,uPx;uniform vec2 uRes;uniform vec3 uSun;
#ifdef POP
/* pv: across or angle, along, turn, size. mo: lean at first, lean when up, a random number, how it moves. uPop: seconds since the hit began, how long the front travels, how long shapes stay and take to go. uBox: width or radius, length or hole, 1 when round */
attribute vec4 pv,mo;uniform vec4 uPop;uniform vec3 uBox;
void pop(inout vec3 p,inout vec3 n){
  float age=uPop.x-pv.y*uPop.y,u=clamp(age/.06,0.,1.),up=1.-(1.-u)*(1.-u),dn=smoothstep(0.,1.,(age-uPop.z-mo.z*.06)/uPop.w),k=up*(1.-dn),big=1.+.16*sin(u*3.1416);
  if(k<.004){p=vec3(0.,-9.,0.);return;}
  p*=pv.w;
  if(mo.w>3.5){float cut=1.8-2.2*clamp(age/.08,0.,1.),out_=1.8-1.9*clamp((age-.10)/.11,0.,1.);p.y=clamp(p.y,max(cut,0.),max(out_,.02));}
  else if(mo.w<.5||mo.w>1.5)p*=vec3(mix(.5,1.,k),k*big,mix(.5,1.,k));else p.y=p.y*big-(1.-k)*1.25*pv.w;
  if(mo.w>1.5&&mo.w<2.5){float h=max(p.y,0.);p.x+=sin(uTime*23.+mo.z*40.+h*4.)*.10*h;p.z+=cos(uTime*19.+mo.z*70.+h*5.)*.08*h;}
  vec3 D=vec3(viewMatrix[0][2],0.,viewMatrix[2][2])*mat3(modelMatrix);D=normalize(vec3(D.x,0.,D.z));
  /* those that would lean right at you stand up straighter, so you still see their shape */
  float l=mix(mo.x,mo.y,k);if(uBox.z>.5&&abs(pv.z)<1.)l-=(mo.w>.5&&mo.w<1.5?.62:.34)*max(0.,sin(pv.x)*D.x+cos(pv.x)*D.z)*k;
  float c=cos(l),d=sin(l);p.yz=vec2(p.y*c-p.z*d,p.y*d+p.z*c);n.yz=vec2(n.y*c-n.z*d,n.y*d+n.z*c);
  if(mo.w>2.5){p=vec3(D.z,0.,-D.x)*p.x+vec3(0.,p.y,0.)+D*(p.z+.30);n=D;}
  else{float h=pv.z+(uBox.z>.5?pv.x:0.);c=cos(h);d=sin(h);p.xz=vec2(p.x*c+p.z*d,p.z*c-p.x*d);n.xz=vec2(n.x*c+n.z*d,n.z*c-n.x*d);}
  p.xz+=uBox.z>.5?vec2(sin(pv.x),cos(pv.x))*mix(uBox.y,uBox.x,pv.y):vec2(pv.x*uBox.x,pv.y*uBox.y);}
#endif
void main(){vec3 at=position;
#ifdef PACK
  vec3 nor=ns.xyz;vUv=vec2(step(ns.w,-.9),0.);
  /* below 0 it isn't the wind: a flame if it glows, otherwise foam. And -1 is water that runs, its strokes are painted below */
  if(ns.w<0.&&ns.w>-.9){float k=-ns.w*.25,t=uTime*(glo>.9?8.5:3.1)+position.x*6.1+position.z*4.3;at+=glo>.9?vec3(sin(t)*.7+sin(t*2.7)*.4,.5+sin(t*1.9)*1.1,cos(t*1.3)*.7)*k:(nor*sin(t)+vec3(0.,sin(t*.63+position.x*2.),0.))*k;}
#else
  vec3 nor=normal;
#endif
#ifdef POP
  pop(at,nor);
#endif
  vec4 worldPosition=modelMatrix*vec4(at,1.);worldPosition.xyz+=breeze(worldPosition.xyz,sway);
  vec3 wn=normalize(mat3(modelMatrix)*nor);vP=worldPosition.xyz;vN=wn;vT=tint;vG=glo;
#ifndef PACK
  vUv=uv;
#endif

  vec4 v=viewMatrix*worldPosition;
#ifdef EDGE
  /* it's a little further away than the shape itself. From close by it would slide towards the middle of the picture, and the line would get as wide as a ribbon. So there only its depth changes */
  vec4 w0=projectionMatrix*v;v.z-=.10;gl_Position=projectionMatrix*v;gl_Position.xy=mix(gl_Position.xy,w0.xy*gl_Position.w/w0.w,smoothstep(12.,7.,-v.z));gl_Position.xy+=vec2(-.86,.51)*uPx*2./uRes*gl_Position.w*min(1.,30./-v.z);
#else
  gl_Position=projectionMatrix*v;
#endif
  vec3 transformedNormal=(viewMatrix*vec4(wn,0.)).xyz;worldPosition.xyz+=uSun*uLift;
  #include <shadowmap_vertex>
}`,fs=FS_HEAD+`varying vec3 vT;varying float vG;varying vec2 vUv;uniform vec3 emissive,uTurned,uShaded;uniform vec4 uRim,uLining;uniform float uGrain,uHeat;
#ifdef FEAR
uniform float uFear;
#endif
#ifndef PACK
/* inside the coven the light was worked out beforehand and hangs in the air: from six sides, at two heights, on two storeys */
uniform float uIn,uAir;uniform sampler2D tAir;
vec3 lin(vec3 c){return pow(max(c,0.),vec3(1.95));}
vec3 film(vec3 x){x=x*(2.51*x+.03)/(x*(2.43*x+.59)+.14);return pow(clamp(x,0.,1.),vec3(1./2.2));}
vec3 airAt(vec2 g,float L,float q){vec3 t=texture2D(tAir,vec2((q*26.+.5+g.x)/156.,(L*24.+.5+g.y)/96.)).rgb;return t*t*16.;}
vec3 air(vec3 p,vec3 n){vec2 g=clamp((p.xz+4.2)/.48,vec2(0.),vec2(25.,23.));float s=step(3.9,p.y)*2.,h=clamp((p.y-texture2D(tAir,vec2((.5+g.x)/156.,(s*24.+.5+g.y)/96.)).a*7.+1.9)/.75,0.,1.),a=n.x>0.?0.:1.,b=n.y>0.?2.:3.,c=n.z>0.?4.:5.;vec3 w=n*n;
  return mix(airAt(g,s,a)*w.x+airAt(g,s,b)*w.y+airAt(g,s,c)*w.z,airAt(g,s+1.,a)*w.x+airAt(g,s+1.,b)*w.y+airAt(g,s+1.,c)*w.z,h);}
#endif
/* devils: how hot their light burns. Below 1 it dims, above 1 the bright parts whiten and pupils stay dark */
vec3 burn(vec3 c,float a){return c*min(uHeat,1.)+(vec3(a)-c)*clamp((uHeat-1.)*.26,0.,1.)*smoothstep(.30,.68,dot(c,vec3(.30,.59,.11)));}
#ifdef SKIN
uniform sampler2D tMap;
#endif
#ifdef CUT
uniform vec3 uHero,uFoe;uniform float uOpen;
#if CUT>1
/* houses: only for somebody who's behind one. x: the witch, y: the other one, 1 when a house is in the way, see BEHIND */
uniform vec2 uHid;
#else
const vec2 uHid=vec2(1.);
#endif
/* walls and roofs between you and the witch (or your target) open up around them, like the leaves do */
float gape(vec3 who,float hid){if(hid<.004)return 9.;vec3 h=(viewMatrix*vec4(who,1.)).xyz,v=(viewMatrix*vec4(vP,1.)).xyz;float ahead=v.z-h.z;if(ahead<.35)return 9.;vec2 q=v.xy*(h.z/v.z)-h.xy;return length(q*vec2(1.,.82))-(1.05+uOpen*.9)*hid*smoothstep(.35,1.4,ahead)+(1.-hid)*.6;}
#endif
void main(){
#ifdef FEAR
  float coal=0.,ash=0.;
  if(uFear>1.){float q=texture2D(tNoise,vec2(vP.x*.46+vP.z*.30,vP.y*.40)).r*.55+texture2D(tNoise,vec2(vP.z*1.0-vP.x*.70,vP.y*.95+.3)).g*.45,e=q*.75+(1.-clamp(vP.y/1.3,0.,1.))*.62-(uFear-1.)*1.32;if(e<0.)discard;coal=smoothstep(.085,.0,e);ash=smoothstep(.44,.07,e);}
#endif
#ifdef CUT
  /* the edge of the opening is soft. Whatever is lower than her chest stays, so fences, parapets and the foot of a tree never vanish */
  float open=min(gape(uHero,uHid.x),gape(uFoe,uHid.y)),high=vP.y-uHero.y+.8,seen=max(smoothstep(-.05,.55,open),1.-smoothstep(.7,1.4,high));
  /* and you never look into the hollow inside of a roof or a tree */
  if(!gl_FrontFacing&&open<1.3&&high>.25)discard;
  seen=clamp(seen*1.25-.12+(texture2D(tNoise,gl_FragCoord.xy/256.).a-.5)*.22,0.,1.);
#ifdef EDGE
  if(seen<.75)discard;
#else
  if(seen<.05)discard;
#endif
#endif
  spotAt(vP);vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 a=vT;float s=castLight(vP)*canopy(vP);
#ifdef EDGE
#ifndef PACK
  if(uIn>.5){gl_FragColor=vec4(film(mix(lin(a),vec3(.95,.86,.76),.45)*air(vP,n)*1.25)+emissive,1.);return;}
#endif
  gl_FragColor=vec4(far(mix(a*uShaded*1.15+.04,uRim.rgb,max(s,uRim.a)*.94)*dusk(vP)+emissive,vP),1.);
#else
#ifdef SKIN
  vec4 k=texture2D(tMap,vUv);a=a*(1.-k.a)+k.rgb;
#endif
#ifdef FEAR
  /* fear: dark smoke that crawls up its body */
  float veil=0.;if(uFear>.01){float f1=texture2D(tNoise,vec2(vP.x*.21+vP.z*.13,vP.y*.17-uTime*.10)).g,f2=texture2D(tNoise,vec2(vP.z*.43-vP.x*.31+.3,vP.y*.36-uTime*.21)).r;veil=smoothstep(.30,.62,f1*.62+f2*.42)*min(uFear,1.);a=mix(a,a*vec3(.40,.29,.58)+vec3(.030,.010,.062),veil*.86);}
  a=mix(a,vec3(.095,.065,.085),ash);
#endif
#ifdef PACK
  if(vUv.x>.5){float u=vP.x*${RT.x.toFixed(4)}+vP.z*${RT.z.toFixed(4)};
    if(n.y>.6){
      /* in the fountain rings run out from where the seven jets come down. Elsewhere it's a few soft patches that drift */
      vec2 f=vP.xz-vec2(${LIST.raised[0][1].toFixed(3)},${LIST.raised[0][3].toFixed(3)});float q=texture2D(tNoise,vP.xz*.115+vec2(uTime*.012,-uTime*.017)).r;a=mix(a,vec3(.86,.96,.95),smoothstep(.52,.55,q)*.34);
      if(dot(f,f)<4.){float w=6.28319/7.,g=mod(atan(f.x,f.y)-.2+w*.5,w)-w*.5,r=length(f),d=length(vec2(sin(g),cos(g))*r-vec2(0.,vP.y>1.?.0:1.3)),k=vP.y>1.?.55:1.;a=mix(a,vec3(.93,1.,.98),smoothstep(.55,.80,sin(d*21.*k-uTime*5.2))*exp(-d*(vP.y>1.?1.6:3.1))*.95);}}
    else{float q=texture2D(tNoise,vec2(u*.55,vP.y*.085+uTime*.40)).r*.55+texture2D(tNoise,vec2(u*1.25+.4,vP.y*.15+uTime*.66)).g*.45;a=mix(a,vec3(.96,1.,.99),smoothstep(.50,.56,q)*.80);a*=1.-.17*smoothstep(.46,.39,q);}}
#endif
  a*=1.+(texture2D(tNoise,vP.xz*.23+vP.y*vec2(.31,.17)).b-.5)*uGrain;
  if(!gl_FrontFacing)a*=vec3(.62,.60,.70);
  vec3 c=lit(a,n,vP,s,uTurned,uShaded);
#ifndef PACK
  if(uIn>.5)c=film(lin(a)*(air(vP,n)+uAir*vec3(1.,.93,.88)*(.42+.58*max(0.,dot(n,normalize(vec3(.35,.55,.75)))))));
#endif
#ifdef VELVET
  /* a plush glow where the surface turns away from you */
  {float f=1.-abs(dot(n,normalize(cameraPosition-vP)));c=mix(c,min(c*1.22+.05,vec3(1.)),f*f*.75);
#ifdef FEAR
  c=mix(c,vec3(.47,.30,.86),f*f*f*min(uFear,1.)*.80*(1.-ash));
#endif
  }
#endif
#ifdef LIGHT
  if(!gl_FrontFacing)c=mix(c,burn(uLining.rgb,1.),uLining.a);c=mix(c,burn(vT,1.),vG);vec4 q=texture2D(tMap,vUv+vec2(0.,.5));c=c*(1.-q.a)+burn(q.rgb,q.a);
#else
  c=mix(c,vT*mix(1.,1.12,uFlick-.5),vG);
#endif
#ifdef FEAR
  c=mix(c,mix(vec3(1.,.30,.05),vec3(1.,.80,.34),coal*coal),coal);
#endif
  gl_FragColor=vec4(far(c+emissive,vP),1.);
#endif
#ifdef CUT
  gl_FragColor.a=seen;
#endif
}`;
  const mat=mk(vs,fs,own,{side,shadowSide:THREE.DoubleSide,defines:Object.assign(light?{SKIN:1,LIGHT:1}:map?{SKIN:1}:{},velvet?{VELVET:1}:{},fear?{FEAR:1}:{},pop?{POP:1}:{},pack?{PACK:1}:{},cut?{CUT:cut}:{}),alphaToCoverage:!!cut});
  mat.emissive=e;if(px){const h=mk(vs,fs,{},{side:THREE.DoubleSide,defines:Object.assign({EDGE:1},pack?{PACK:1}:{},cut?{CUT:cut}:{}),alphaToCoverage:!!cut});Object.assign(h.uniforms,own);mat.userData.edge=h}return mat}

/* leaves: flat paper-like clusters that always face you, colored light on the sunny side and deep below */
const LEAF_V=`uniform float uTime,uWind,uOpen;uniform vec3 uHero,uFoe;attribute vec4 ns,ou,hi,lo;varying vec2 vUv;
/* ns: direction and sway, ou: corner of the leaf and its picture, hi: light color and a random number, lo: deep color */
#define off (ou.xy*4.)
#define rs vec2(hi.a,ns.w*.25)

vec3 breeze(vec3 p,float k){float a=sin(uTime*1.3+p.x*.35+p.z*.22),b=sin(uTime*2.9+p.x*1.1-p.z*.8);return vec3(a*.7+b*.3,0.,b*.5+a*.2)*k*uWind;}
/* leaves between you and the witch (or your target) fold away so they never hide the action */
float part(vec3 v,vec3 who){vec3 h=(viewMatrix*vec4(who,1.)).xyz;float ahead=v.z-h.z;vec2 q=v.xy*(h.z/v.z)-h.xy;return mix(1.,smoothstep(.7+uOpen*1.5,1.9+uOpen*1.7,length(q*vec2(1.,.8))),smoothstep(.12,.85,ahead));}
`;
const leafMat=mk(LEAF_V+`varying vec3 vP,vN,vHi,vLo;varying float vR;
void main(){vec4 w=vec4(position,1.);w.xyz+=breeze(w.xyz,rs.y);vec4 v=viewMatrix*w;float s=min(part(v.xyz,uHero),part(v.xyz,uFoe));
  float a=sin(uTime*1.7+rs.x*40.)*.05*rs.y*8.;vec2 o=vec2(off.x*cos(a)-off.y*sin(a),off.x*sin(a)+off.y*cos(a));
  v.xy+=o*s;vUv=ou.zw;vN=ns.xyz;vP=w.xyz;vHi=hi.rgb;vLo=lo.rgb;vR=rs.x;gl_Position=projectionMatrix*v;}`,
`#include <common>
varying vec3 vP,vN,vHi,vLo;varying float vR;varying vec2 vUv;uniform sampler2D tLeaf;
#define receiveShadow false
`+GL.replace(/float castLight[\s\S]*?\n}\n/,'')+`
void main(){spotAt(vP);vec4 t=texture2D(tLeaf,vUv);float cut=clamp((t.a-.5)/max(fwidth(t.a),.001)+.5,0.,1.);if(cut<.05)discard;vec3 n=normalize(vN);
  float d=dot(n,uSun)*.5+.5,l=d+(vR-.5)*.20+(t.r-.86)*1.1,s=canopy(vP+n*.4);
  vec3 mid=mix(vLo,vHi,.52),c=mix(vLo,mid,smoothstep(.34,.44,l));c=mix(c,vHi,smoothstep(.66,.76,l));
  c*=mix(.94,1.05,t.r);c=mix(c*vec3(.60,.74,.84),c*SUNC,mix(.35,1.,s)*smoothstep(.12,.42,d)*.6+.4*s);
  c+=lamps(c,vP)*mix(.8,.14,s);vec3 w=(viewMatrix*vec4(n,0.)).xyz;c=mix(c,RIMC,smoothstep(.62,.95,dot(w.xy,vec2(-.80,.60)))*smoothstep(.80,.98,t.r)*.34*s);
  gl_FragColor=vec4(far(c*dusk(vP),vP),cut);}`,{},{side:THREE.DoubleSide,alphaToCoverage:true,extensions:{derivatives:true}});
const leafDepth=new THREE.ShaderMaterial({uniforms:U,side:THREE.DoubleSide,vertexShader:LEAF_V+`void main(){vec4 w=vec4(position,1.);w.xyz+=breeze(w.xyz,rs.y);vec4 v=viewMatrix*w;v.xy+=off*.92;vUv=ou.zw;gl_Position=projectionMatrix*v;}`,
  fragmentShader:`#include <packing>
varying vec2 vUv;uniform sampler2D tLeaf;void main(){if(texture2D(tLeaf,vUv).a<.5)discard;gl_FragColor=packDepthToRGBA(gl_FragCoord.z);}`});

/* the ground: grass in soft painted patches, a worn path, old paving, fallen leaves, and a darker touch where things stand */
const groundMat=mk(VS_HEAD+`void main(){vec4 worldPosition=modelMatrix*vec4(position,1.);vP=worldPosition.xyz;vN=vec3(0.,1.,0.);gl_Position=projectionMatrix*viewMatrix*worldPosition;
  vec3 transformedNormal=(viewMatrix*vec4(vN,0.)).xyz;
  #include <shadowmap_vertex>
}`,FS_HEAD+`uniform sampler2D tField,tStone,tLand,tZone;
void main(){spotAt(vP);vec2 p=vP.xz;vec4 k=texture2D(tField,wuv(vP)),n1=texture2D(tNoise,p*.030),n2=texture2D(tNoise,p*.115+.37),n3=texture2D(tNoise,p*.46);
  float n0=texture2D(tNoise,p*.0063+.13).r-.5,soft=(n1.r-.5)*.42+n0*.40+(n2.g-.5)*.32,rough=(n2.r-.5)*.30+(n3.g-.5)*.20,brush=n3.b-.5;
  vec4 ld=texture2D(tLand,wuv(vP));float wd=(ld.r-.5)*8.+rough*.55;bool low=vP.y<-.1;
  float lake=0.;if(!low&&wd>0.)discard;if(low&&vP.y>-.45&&ld.b>.5)discard;if(vP.y<-.45)wd=max(wd,.5);
  /* grass: three painted tones */
  vec3 g=mix(vec3(.560,.612,.270),vec3(.682,.662,.292),smoothstep(-.14,.05,soft+brush*.04));g=mix(g,vec3(.795,.712,.342),smoothstep(.07,.22,soft+brush*.05));
  g=mix(g,vec3(.470,.550,.268),smoothstep(.12,.27,-soft+brush*.04));
  /* leaf litter stains */
  g=mix(g,vec3(.760,.470,.225),smoothstep(.34,.52,k.b+rough*.9)*.55);
  /* kinds of country: forest floor, fresh meadow, dark marsh, russet heath */
  vec4 zn=texture2D(tZone,wuv(vP));
  g=mix(g,mix(vec3(.350,.430,.270),vec3(.505,.485,.255),smoothstep(-.12,.18,soft+brush*.05)),zn.r*.84);
  g=mix(g,mix(vec3(.545,.650,.300),vec3(.735,.750,.375),smoothstep(-.10,.14,soft+brush*.06)),zn.g*.80);
  g=mix(g,mix(vec3(.345,.415,.285),vec3(.500,.505,.300),smoothstep(-.10,.14,soft+brush*.06)),zn.b*.85);
  g=mix(g,mix(vec3(.585,.455,.350),vec3(.755,.630,.395),smoothstep(-.14,.10,soft+brush*.08)),zn.a*.80);
  /* tilled ground in rows */
  {float ro=abs(fract(p.x*.62+brush*.12)-.5)*2.;vec3 so=mix(vec3(.440,.285,.215),vec3(.640,.440,.310),smoothstep(.22,.80,ro+brush*.35));g=mix(g,so,smoothstep(.45,.55,ld.g+rough*.16));}
  /* path: cream where it is worn, rust at the edges */
  float e=k.r+rough*.42;vec3 d=mix(vec3(.720,.500,.330),vec3(.880,.745,.560),smoothstep(.52,.80,k.r+(n1.g-.5)*.5+brush*.10));
  d=mix(d,vec3(.930,.815,.640),smoothstep(.74,.95,k.r+(n2.r-.5)*.5)*.7);
  d*=1.-smoothstep(.80,.86,n3.a*.5+n2.a*.5)*.13;
  vec3 c=mix(g,d,smoothstep(.44,.53,e));c=mix(c,mix(g,d,.5)*vec3(.90,.86,.80),(1.-smoothstep(.0,.055,abs(e-.485)))*.45);
  /* paving */
  vec4 q=texture2D(tStone,p*.205);float st=k.g+rough*.35-(q.g-.5)*.22,gap=smoothstep(.10,.24,q.r+brush*.05);
  vec3 s=mix(vec3(.700,.610,.545),vec3(.855,.765,.660),q.g);s=mix(s,vec3(.640,.570,.590),step(.78,q.g));s*=mix(.88,1.10,q.b);s=mix(vec3(.430,.385,.300),s,gap);
  c=mix(c,s,smoothstep(.46,.52,st));
  float cobb=0.;{vec4 q3=texture2D(tStone,p*.205+.37);float m=ld.a+rough*.26-(q3.g-.5)*.20,gp=smoothstep(.10,.24,q3.r+brush*.05);vec3 co=mix(vec3(.700,.610,.545),vec3(.855,.765,.660),q3.g);co=mix(co,vec3(.640,.570,.590),step(.78,q3.g));co*=mix(.88,1.10,q3.b);
    co=mix(mix(vec3(.430,.385,.300),vec3(.400,.420,.250),smoothstep(-.02,.20,-soft)*.7),co,gp);cobb=smoothstep(.46,.52,m);c=mix(c,co,cobb);}
  c*=1.+brush*.085+(n3.a-.5)*.045;
  c=mix(c,c*vec3(.60,.66,.66),clamp(k.a,0.,1.)*.75);
  /* where grass meets water it darkens to a lip */
  if(!low)c*=mix(1.,.66,smoothstep(-.62,-.02,wd));
  else{vec2 w=vec2(dot(p,vec2(0.70711,-0.70711)),dot(p,vec2(-0.70711,-0.70711)));
    if(wd<0.){float up=clamp(-wd/.56,0.,1.);vec4 q2=texture2D(tStone,vec2(w.x*.27,w.y*.42));float gp=smoothstep(.10,.26,q2.r+brush*.05);
      vec3 b=mix(vec3(.520,.455,.480),vec3(.735,.665,.655),q2.g);b=mix(vec3(.255,.205,.250),b,gp);b*=mix(.52,1.02,smoothstep(.0,.8,up));c=mix(b,vec3(.330,.380,.200),smoothstep(.80,1.,up+rough));}
    else{
    float a=texture2D(tNoise,vec2(w.x*.012+uTime*.0025,w.y*.052-uTime*.002)).g,b=texture2D(tNoise,vec2(w.x*.034-uTime*.004,w.y*.14)).r;
    float big=texture2D(tNoise,p*.0041+.37).r-.5;
    vec3 wa=mix(vec3(.570,.755,.745),vec3(.410,.620,.650),smoothstep(.2,3.8,wd));wa=mix(wa,vec3(.665,.825,.815),smoothstep(.55,.68,a+big*.5)*.46);wa=mix(wa,vec3(.340,.545,.595),smoothstep(.56,.72,b-big*.4)*.30);
    wa=mix(wa,vec3(.930,.850,.700),smoothstep(.63,.68,a*.55+b*.45+big*.5)*.42*smoothstep(.5,1.4,wd));
    wa=mix(wa,vec3(.930,.910,.830),(1.-smoothstep(.05,.17,abs(wd-.16-.10*sin(uTime*.8+w.x*.9+b*9.))))*.75);
    c=wa*mix(.72,1.,smoothstep(.0,.35,wd));lake=max(.5*smoothstep(.0,.4,wd),smoothstep(1.2,3.6,wd));}}
  float sh=castLight(vP)*mix(canopy(vP),1.,lake);gl_FragColor=vec4(far(lit(c,vec3(0.,1.,0.),vP,sh,vec3(1.),mix(SHADE,vec3(.555,.625,.735),cobb*.7)),vP),1.);}`,{},{});

/* ---------- modelling kit ---------- */
/* Models are rings of points joined into one smooth low-poly skin, painted per point.
   A ring: y height, r width, rz depth, x/z offset, tx/tz tilt, c color, g glow, k(angle,i) pushes points in or out, cut starts a new color */
const hex=c=>Array.isArray(c)?c:[(c>>16&255)/255,(c>>8&255)/255,(c&255)/255];
const mixc=(a,b,t)=>{a=hex(a);b=hex(b);return[0,1,2].map(i=>lerp(a[i],b[i],t))};
function clay(){
  const p=[],n=[],t=[],g=[],u=[],s=[],ix=[];
  const vert=(x,y,z,c,gl,uu,vv,sw)=>{p.push(x,y,z);n.push(0,0,0);t.push(c[0],c[1],c[2]);g.push(gl||0);u.push(uu||0,vv||0);s.push(sw||0);return g.length-1};
  const smoothNormals=(v0,i0)=>{const m=new Map(),key=i=>`${p[i*3].toFixed(3)},${p[i*3+1].toFixed(3)},${p[i*3+2].toFixed(3)}`;
    for(let i=i0;i<ix.length;i+=3){const[a,b,c]=[ix[i]*3,ix[i+1]*3,ix[i+2]*3],ux=p[b]-p[a],uy=p[b+1]-p[a+1],uz=p[b+2]-p[a+2],vx=p[c]-p[a],vy=p[c+1]-p[a+1],vz=p[c+2]-p[a+2];
      const N=[uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx];for(let q=0;q<3;q++){const kk=key(ix[i+q]),o=m.get(kk)||[0,0,0];o[0]+=N[0];o[1]+=N[1];o[2]+=N[2];m.set(kk,o)}}
    for(let i=v0;i<g.length;i++){const o=m.get(key(i))||[0,1,0],l=Math.hypot(...o)||1;n[i*3]=o[0]/l;n[i*3+1]=o[1]/l;n[i*3+2]=o[2]/l}};
  const k={p,n,t,g,u,s,ix,get tris(){return ix.length/3},
    loft(sides,rings,{wrap=false,flip=false,turn=0}={}){const v0=g.length,i0=ix.length,cols=wrap?sides+1:sides;let prev=null,c=[1,1,1],gl=0;
      for(const q of rings){if(q.c!==undefined)c=typeof q.c==='function'?q.c:hex(q.c);if(q.g!==undefined)gl=q.g;
        const rx=q.r,rz=q.rz===undefined?rx:q.rz,cx=Math.cos(q.tx||0),sx=Math.sin(q.tx||0),cz=Math.cos(q.tz||0),sz=Math.sin(q.tz||0),X=q.x||0,Z=q.z||0;let row;
        if(rx<1e-5&&rz<1e-5)row=Array(cols).fill(vert(X,q.y,Z,typeof c==='function'?c(0,0):c,gl,.5,q.v,q.sw));
        else row=[...Array(cols)].map((_,i)=>{const a=turn+i/sides*TAU,m=q.k?q.k(a,i%sides):1,f=Array.isArray(m)?m[0]:m,dy=Array.isArray(m)?m[1]:0;
          const x=Math.sin(a)*rx*f,z=Math.cos(a)*rz*f,y1=dy*cx-z*sx,z1=dy*sx+z*cx;return vert(X+x*cz-y1*sz,q.y+x*sz+y1*cz,Z+z1,typeof c==='function'?c(a,i%sides):c,gl,i/sides,q.v,q.sw)});
        if(prev&&!q.cut)for(let i=0;i<sides;i++){const j=(i+1)%cols,A=prev[i],B=prev[j],C=row[i],D=row[j];if(A!==B)flip?ix.push(A,C,B):ix.push(A,B,C);if(C!==D)flip?ix.push(B,C,D):ix.push(B,D,C)}
        prev=row}
      smoothNormals(v0,i0);return k},
    /* a bendy tube along a path of [x,y,z,radius,flatness]. Radius 0 closes an end. c: one color per point */
    tube(m,path,c,{gl=0,uv=null,up=[0,0,1]}={}){const v0=g.length,i0=ix.length,cols=uv?m+1:m,V=(a,b)=>new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),N=new THREE.Vector3(...up),B=new THREE.Vector3(),L=path.length-1;let prev=null;
      path.forEach((q,i)=>{const T=V(path[Math.max(0,i-1)],path[Math.min(L,i+1)]).normalize();N.addScaledVector(T,-N.dot(T)).normalize();B.crossVectors(T,N);const C=hex(Array.isArray(c)?c[Math.min(i,c.length-1)]:c),e=Array.isArray(gl)?gl[Math.min(i,gl.length-1)]:gl,vv=uv?lerp(uv[1],uv[3],i/L):0,f=q[4]===undefined?1:q[4];
        const row=q[3]<1e-5?Array(cols).fill(vert(q[0],q[1],q[2],C,e,uv?(uv[0]+uv[2])/2:0,vv)):[...Array(cols)].map((_,j)=>{const a=j/m*TAU,x=Math.cos(a)*q[3],y=Math.sin(a)*q[3]*f;return vert(q[0]+N.x*x+B.x*y,q[1]+N.y*x+B.y*y,q[2]+N.z*x+B.z*y,C,e,uv?lerp(uv[0],uv[2],j/m):0,vv)});
        if(prev)for(let j=0;j<m;j++){const k=(j+1)%cols,A=prev[j],D=prev[k],E=row[j],F=row[k];if(A!==D)ix.push(A,D,E);if(E!==F)ix.push(D,F,E)}prev=row});
      smoothNormals(v0,i0);return k},
    /* one flat shape, points counter-clockwise from the front */
    face(pts,c,{g:gl=0,up=false,sw=0}={}){const v0=g.length,i0=ix.length,C=Array.isArray(c)&&Array.isArray(c[0])?c:null,one=C?null:hex(c);
      pts.forEach((q,i)=>vert(q[0],q[1],q[2],C?C[i%C.length]:one,gl,0,0,Array.isArray(sw)?sw[i]:sw));for(let i=1;i<pts.length-1;i++)ix.push(v0,v0+i,v0+i+1);
      smoothNormals(v0,i0);if(up)for(let i=v0;i<g.length;i++){n[i*3]=0;n[i*3+1]=1;n[i*3+2]=0}return k},
    /* a cut-out board or slab: outline is [x,y] counter-clockwise from the front */
    slab(out,z0,z1,c,{bevel=.04,side=c,shape=.9,back=false}={}){const n0=out.length,mx=out.reduce((q,o)=>q+o[0],0)/n0,my=out.reduce((q,o)=>q+o[1],0)/n0,inn=out.map(([x,y])=>[mx+(x-mx)*shape,my+(y-my)*(1-(1-shape)*.7)]);
      k.face(inn.map(([x,y])=>[x,y,z1]),c);const v0=g.length,i0=ix.length,C=hex(typeof c==='number'?c:hex(c)),S=hex(side);
      const a=inn.map(([x,y])=>vert(x,y,z1,C)),b=out.map(([x,y])=>vert(x,y,z1-bevel,S)),d=out.map(([x,y])=>vert(x,y,z0,S));
      for(let i=0;i<n0;i++){const j=(i+1)%n0;if(out[i][1]<.001&&out[j][1]<.001)continue;ix.push(a[i],b[i],b[j],a[i],b[j],a[j],b[i],d[i],d[j],b[i],d[j],b[j])}
      smoothNormals(v0,i0);if(back)k.face([...out].reverse().map(([x,y])=>[x,y,z0]),side);return k},
    /* faceted boulder */
    rock(r,sx,sy,sz,top,low,rough=.22){const G=new THREE.IcosahedronGeometry(1,0).attributes.position,h=(x,y,z)=>{const q=Math.sin(x*12.99+y*78.23+z*37.72+r*91.7)*43758.55;return q-Math.floor(q)};
      const a=[];for(let i=0;i<G.count;i++){const x=G.getX(i),y=G.getY(i),z=G.getZ(i),m=1+(h(x.toFixed(2),y.toFixed(2),z.toFixed(2))-.5)*2*rough;a.push([x*m*sx*r,Math.max(-.12*r,(y*m+.55)*sy*r),z*m*sz*r])}
      for(let i=0;i<a.length;i+=3){const[A,B,C]=[a[i],a[i+1],a[i+2]],ny=(B[2]-A[2])*(C[0]-A[0])-(B[0]-A[0])*(C[2]-A[2]),L=Math.hypot((B[1]-A[1])*(C[2]-A[2])-(B[2]-A[2])*(C[1]-A[1]),ny,(B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0]))||1;
        if(Math.max(A[1],B[1],C[1])<.02*r)continue;k.face([A,B,C],mixc(low,top,clamp(ny/L*.75+.35)))}return k},
    /* copy another model in, moved, turned, scaled and tinted */
    add(o,M,mul){const b=g.length,e=M.elements,V=new THREE.Vector3(),NM=new THREE.Matrix3().getNormalMatrix(M);
      for(let i=0;i<o.g.length;i++){const x=o.p[i*3],y=o.p[i*3+1],z=o.p[i*3+2];p.push(e[0]*x+e[4]*y+e[8]*z+e[12],e[1]*x+e[5]*y+e[9]*z+e[13],e[2]*x+e[6]*y+e[10]*z+e[14]);
        V.set(o.n[i*3],o.n[i*3+1],o.n[i*3+2]).applyMatrix3(NM).normalize();n.push(V.x,V.y,V.z);t.push(o.t[i*3]*(mul?mul[0]:1),o.t[i*3+1]*(mul?mul[1]:1),o.t[i*3+2]*(mul?mul[2]:1));g.push(o.g[i]);u.push(o.u[i*2],o.u[i*2+1]);s.push(o.s[i])}
      for(const i of o.ix)ix.push(i+b);return k},
    geo(){const G=new THREE.BufferGeometry(),A=(a,q)=>new THREE.BufferAttribute(new Float32Array(a),q);G.setAttribute('position',A(p,3));G.setAttribute('normal',A(n,3));G.setAttribute('tint',A(t,3));G.setAttribute('glo',A(g,1));G.setAttribute('uv',A(u,2));G.setAttribute('sway',A(s,1));G.setIndex(ix);return G}};
  return k}
const mat4=(x,y,z,yaw=0,s=1,tx=0,tz=0)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(tx,yaw,tz,'YXZ')),Array.isArray(s)?new THREE.Vector3(...s):new THREE.Vector3(s,s,s));

/* leaf clusters: each is one flat square that always faces the camera */
function foliage(){const p=[],n=[],o=[],u=[],h=[],l=[],q=[],ix=[];
  const k={get tris(){return ix.length/3},
    card(x,y,z,N,size,kind,hi,lo,sway,rot=R()*TAU){const b=p.length/3,c=Math.cos(rot)*size*.5,s=Math.sin(rot)*size*.5,rr=R(),a=(kind%2)*.5,v=(kind>>1)*.5;
      for(const[i,j]of[[-1,-1],[1,-1],[1,1],[-1,1]]){p.push(x,y,z);n.push(...N);o.push(i*c-j*s,i*s+j*c);u.push(a+.004+(i+1)*.246,v+.004+(j+1)*.246);h.push(...hi);l.push(...lo);q.push(rr,sway)}ix.push(b,b+1,b+2,b,b+2,b+3)},
    ball(x,y,z,rx,ry,rz,count,size,hi,lo,{kind=0,sway=.05,low=-.55,mix=null}={}){hi=hex(hi);lo=hex(lo);const off=R()*TAU;
      for(let i=0;i<count;i++){const ny=1-(1-low)*(i+.5)/count,a=off+i*2.39996+jit(.4),s=Math.sqrt(Math.max(0,1-ny*ny)),nx=Math.cos(a)*s,nz=Math.sin(a)*s,d=.78+R()*.24,v=1+jit(.07),m=mix&&R()<mix.p;
        const H=(m?hex(mix.hi):hi).map(c=>c*v),L=(m?hex(mix.lo):lo).map(c=>c*v);k.card(x+nx*rx*d,y+ny*ry*d,z+nz*rz*d,[nx,ny,nz],size*(.84+R()*.36),kind,H,L,sway*(.6+.8*(ny+1)*.5))}},
    geo(){const G=new THREE.BufferGeometry(),A=(a,c)=>new THREE.BufferAttribute(new Float32Array(a),c);G.setAttribute('position',A(p,3));G.setAttribute('normal',A(n,3));G.setAttribute('off',A(o,2));G.setAttribute('uv',A(u,2));G.setAttribute('hi',A(h,3));G.setAttribute('lo',A(l,3));G.setAttribute('rs',A(q,2));G.setIndex(ix);
      G.computeBoundingSphere();G.boundingSphere.radius+=1.2;return G}};return k}

/* ---------- props ---------- */
const STONE=0xb3a6a4,STONE_D=0x7d7076,MOSS=0x7f8a45,WOOD=0xc98f62,WOOD_D=0x8a5a43,BARK=0x7a5140,BARK_D=0x4f3437,PUMP=0xf08a35,PUMP_D=0xc25a25,CREAM=0xf6e3c0;
const arch=(w,h,k=5)=>{const o=[[-w,0],[w,0],[w,h-w*.9]];for(let i=1;i<k;i++){const a=i/k*Math.PI;o.push([Math.cos(a)*w,h-w*.9+Math.sin(a)*w*.9])}o.push([-w,h-w*.9]);return o};
const mossy=(o,h=.28,c=MOSS)=>{const m=hex(c);for(let i=0;i<o.g.length;i++){const a=smooth(h,0,o.p[i*3+1])*.8;for(let q=0;q<3;q++)o.t[i*3+q]=lerp(o.t[i*3+q],m[q],a)}return o};
const M_={};
M_.graveA=(()=>{const o=clay().slab(arch(.36,.98),-.11,.12,STONE,{side:STONE_D,shape:.84,bevel:.05});
  /* a crescent moon cut into the stone */
  const c=mixc(STONE_D,0x4d4350,.45),z=.124,mo=[];for(let i=0;i<=5;i++){const a=.6+i/5*4.0;mo.push([Math.cos(a)*.13,.62+Math.sin(a)*.13,z])}for(let i=4;i>0;i--){const a=.6+i/5*4.0;mo.push([.055+Math.cos(a)*.095,.625+Math.sin(a)*.095,z])}
  for(let i=0;i<5;i++){const a=mo[i],b=mo[i+1],q=mo[(10-i)%10],w=i===4?null:mo[9-i];o.face(w?[a,b,w,q]:[a,b,q],c)}
  return mossy(o)})();
M_.graveB=(()=>{const o=clay();o.slab([[-.11,0],[.11,0],[.09,1.16],[-.09,1.16]],-.08,.09,STONE,{side:STONE_D,shape:.8,bevel:.035});o.slab([[-.34,.72],[.34,.72],[.34,.9],[-.34,.9]],-.07,.1,STONE,{side:STONE_D,shape:.9,bevel:.035});
  o.slab([[-.24,0],[.24,0],[.2,.16],[-.2,.16]],-.18,.2,STONE_D,{shape:.9});return mossy(o,.34)})();
M_.graveC=mossy(clay().slab([[-.36,0],[.36,0],[.35,.5],[.12,.66],[.02,.55],[-.14,.74],[-.34,.62]],-.12,.12,STONE,{side:STONE_D,shape:.86,bevel:.05}),.3);
M_.graveD=mossy(clay().slab([[-.27,0],[.27,0],[.27,.72],[0,1.02],[-.27,.72]],-.12,.12,0xc0b1a6,{side:0x8a7a78,shape:.82,bevel:.05}).slab([[-.36,0],[.36,0],[.33,.14],[-.33,.14]],-.2,.22,STONE_D,{shape:.92}),.3);
M_.mound=clay().loft(9,[{y:0,r:.5,rz:.8,c:0x8a5c42},{y:.09,r:.36,rz:.62,c:0xa87551},{y:.13,r:0,rz:0}]);
M_.post=clay().loft(6,[{y:0,r:.085,c:WOOD_D},{y:.12,r:.078,c:WOOD},{y:.78,r:.072,c:0xe0ab7c},{y:.80,r:.072,cut:1,c:0xf0c79a},{y:.83,r:0}]);
M_.rails=(()=>{const o=clay();for(const[y,a]of[[.62,.03],[.34,-.02]])o.add(clay().loft(5,[{y:-1.02,r:.045,c:WOOD_D},{y:0,r:.052,c:WOOD},{y:1.02,r:.045,c:0xd9a274}]),new THREE.Matrix4().makeRotationZ(-Math.PI/2+a).setPosition(1,y,0));return o})();
/* crooked garden fence, two metres of it */
M_.picket=(()=>{const o=clay();for(let i=0;i<6;i++){const x=-.86+i*.345,h=.82+[.05,-.06,.02,.09,-.03,-.09][i],w=.062;const q=clay().slab([[-w,0],[w,0],[w,h-.1],[0,h],[-w,h-.1]],-.02,.03,i%2?0xa67a63:0xb58668,{side:0x7c5650,shape:.8,bevel:.015});o.add(q,mat4(x,0,.03,0,1,0,[.05,-.03,.08,-.05,.02,-.07][i]))}
  for(const y of[.24,.56])o.slab([[-1.02,y],[1.02,y+.03],[1.02,y+.1],[-1.02,y+.08]],-.05,.005,0x94685a,{side:0x6b4a49,shape:.97,bevel:.01});return o})();
const lobes=(a,i)=>i%2?.9:1.03;
const pumpkin=(c,d)=>clay().loft(12,[{y:0,r:0,c:d},{y:.03,r:.2,k:lobes,c:d},{y:.17,r:.36,k:lobes,c:(a,i)=>i%2?hex(d):hex(c)},{y:.36,r:.32,k:lobes,c:(a,i)=>i%2?mixc(d,c,.35):mixc(c,0xffc46a,.35)},{y:.47,r:.14,k:lobes,c:(a,i)=>i%2?mixc(d,c,.2):hex(c)},{y:.43,r:0,c:d}])
  .loft(5,[{y:.41,r:.055,c:0x5b6b33},{y:.52,r:.04,x:.01,c:0x7d8a42},{y:.6,r:.045,x:.05,z:.02,c:0xa3a85a},{y:.6,r:0,x:.055,z:.02}]);
M_.pumpkin=pumpkin(PUMP,PUMP_D);M_.pumpkinB=pumpkin(0xe9b04a,0xb8762b);M_.pumpkinC=pumpkin(0xf3ddb0,0xc9a071);
/* lit jack-o'-lantern: the face sits just above the skin */
M_.jack=(()=>{const o=pumpkin(PUMP,PUMP_D),G=0xffd45c,s=(x,y)=>{const a=x/.36,r=.375-Math.pow(Math.abs(y-.21)/.25,2)*.05;return[Math.sin(a)*r,y,Math.cos(a)*r+.006]};
  o.face([s(-.17,.25),s(-.05,.26),s(-.1,.35)],G,{g:1});o.face([s(.05,.26),s(.17,.25),s(.1,.35)],G,{g:1});o.face([s(-.025,.2),s(.025,.2),s(0,.245)],G,{g:1});
  const y=[.19,.12,.16,.105,.16,.12,.19],x=[-.2,-.13,-.07,0,.07,.13,.2];for(let i=0;i<6;i++)o.face([s(x[i],y[i]-.02),s(x[i+1],y[i+1]-.02),s(x[i+1],y[i+1]+.035),s(x[i],y[i]+.035)],G,{g:1});return o})();
const shroom=(c,d,h,r)=>{const o=clay().loft(6,[{y:0,r:r*.3,c:0xd9b98f},{y:h*.6,r:r*.2,c:CREAM},{y:h,r:r*.24}]).loft(9,[{y:h*.9,r:r*.2,c:mixc(d,0x6b3a30,.4)},{y:h*.88,r:r,cut:1,c:d},{y:h*.88+r*.36,r:r*.8,c},{y:h*.88+r*.62,r:0,c:mixc(c,0xffe3a0,.3)}]);
  for(const[a,e]of[[.6,.5],[2.3,.62],[3.9,.45],[5.3,.7],[.1,.12]]){const q=e*r,y=h*.88+r*(.62-.42*e*e)+.012,w=r*.12;o.face([0,1,2,3,4].map(i=>{const b=i/5*TAU;return[Math.sin(a)*q+Math.sin(b)*w,y-Math.cos(b)*Math.cos(a)*e*.02,Math.cos(a)*q+Math.cos(b)*w]}),CREAM,{up:true})}return o};
M_.shroom=shroom(0xe8963a,0xb5572c,.42,.34);M_.shroomR=shroom(0xd0503c,0x8e2f33,.3,.24);M_.shroomB=shroom(0xa8674a,0x6b3c36,.24,.26);
M_.stump=clay().loft(9,[{y:0,r:.5,k:(a,i)=>i%3?.92:1.18,c:BARK_D},{y:.14,r:.4,c:BARK},{y:.46,r:.37,c:0x9a6a50},{y:.46,r:.37,cut:1,c:0xe6bd8a},{y:.47,r:.22,c:0xd19f6c},{y:.47,r:.22,cut:1,c:0xf3d5a6},{y:.475,r:0,c:0xc78f5e}]);
M_.log=new THREE.Matrix4()&&clay().add(clay().loft(8,[{y:-1,r:0,c:0xe0b483},{y:-1,r:.25},{y:-1,r:.25,cut:1,c:BARK_D},{y:-.2,r:.27,c:BARK},{y:.7,r:.24,c:0x8f624a},{y:1,r:.25,c:BARK},{y:1,r:.25,cut:1,c:0xecc594},{y:1.01,r:.13,c:0xcf9c68},{y:1.01,r:0,c:0xf0cf9f}]),new THREE.Matrix4().makeRotationZ(-Math.PI/2).setPosition(0,.24,0));
/* lantern on a bent pole */
M_.lantern=(()=>{const o=clay(),c=0x4b3a4a,d=0x37293a;o.loft(5,[{y:0,r:.09,c:d},{y:.1,r:.045,c},{y:1.5,r:.035},{y:1.85,r:.033,x:.04},{y:2.02,r:.03,x:.16,tz:-.9},{y:2.03,r:.028,x:.32,tz:-1.6},{y:1.95,r:.02,x:.42,tz:-2.3},{y:1.94,r:0,x:.43}]);
  o.loft(4,[{y:1.42,r:.13,c:d,x:.42},{y:1.47,r:.14,x:.42},{y:1.47,r:.115,cut:1,g:1,c:0xffd07a,x:.42},{y:1.72,r:.125,c:0xffe7a6,x:.42},{y:1.72,r:.19,cut:1,g:0,c,x:.42},{y:1.86,r:.04,c:mixc(c,0x8a6a70,.4),x:.42},{y:1.93,r:0,x:.42}],{turn:Math.PI/4});return o})();
M_.candle=clay().loft(5,[{y:0,r:.055,c:0xe9d7b2},{y:.15,r:.05,c:0xfff0cf,g:.35},{y:.16,r:0}]).loft(4,[{y:.17,r:.012,c:0xffb84a,g:1},{y:.21,r:.028},{y:.3,r:0,c:0xfff0b0}]);
M_.rock=clay().rock(1,1.1,.72,.9,0xb7a9a9,0x786d7c);M_.rockB=clay().rock(1.31,.8,1,.85,0xa99da3,0x6c6273);
M_.pine=(()=>{const o=clay().loft(6,[{y:0,r:.2,c:BARK_D},{y:.7,r:.13,c:BARK}]);const j=(a,i)=>i%2?[.74,.07]:[1.04,-.08];
  for(const[y,r,h,c,d]of[[.55,1.12,1.25,0x49786a,0x2c5151],[1.25,.92,1.2,0x558571,0x33595a],[1.95,.7,1.15,0x6c9a78,0x3b6660],[2.6,.45,1.05,0x8bb283,0x4a7a69]])o.loft(12,[{y,r,k:j,c:(a,i)=>i%2?hex(d):hex(c),sw:.02+y*.015},{y:y+h*.45,r:r*.5,c:mixc(d,c,.45),sw:.03+y*.018},{y:y+h,r:0,c,sw:.04+y*.02}]);return o})();
/* trunks: a leaning tapered tube with a few arms */
const limb=(o,sides,pts,c)=>{const r=pts.map(([x,y,z,w],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2];return{x,y,z,r:w,tz:-Math.atan2(dx,Math.hypot(dy,dz)||1e-3)*(dy<0?-1:1),tx:Math.atan2(dz,dy||1e-3),c:mixc(BARK_D,c,clamp(.15+i/(pts.length-1)))}});return o.loft(sides,r)};
M_.trunk=(()=>{const o=clay();o.loft(7,[{y:0,r:.34,k:(a,i)=>i%2?.78:1.1,c:BARK_D},{y:.22,r:.2,c:BARK},{y:.9,r:.15,x:.04,c:0x8a5c48},{y:1.7,r:.12,x:-.02,z:.03},{y:1.86,r:0,x:-.02,z:.03}]);limb(o,4,[[0,1.1,0,.08],[.35,1.6,.05,.06],[.6,2,.1,.03]],0x8a5c48);limb(o,4,[[0,1.3,0,.08],[-.32,1.75,-.08,.055],[-.55,2.1,-.12,.03]],0x8a5c48);return o})();
M_.bare=(()=>{const o=clay(),c=0x7b5a57;limb(o,6,[[0,0,0,.26],[.05,.35,0,.17],[-.1,1.1,.05,.13],[.12,1.9,.02,.1],[-.05,2.6,-.05,.06],[-.3,3.1,-.1,.012]],c);
  limb(o,4,[[-.02,1.2,.04,.08],[.5,1.7,.1,.055],[.72,2.3,.1,.035],[1.1,2.6,.12,.01]],c);limb(o,4,[[.08,1.7,.02,.075],[-.42,2.05,.0,.05],[-.9,2.05,.05,.03],[-1.15,2.4,.05,.008]],c);limb(o,4,[[.1,2,.02,.05],[.35,2.6,-.1,.03],[.25,3.05,-.15,.008]],c);limb(o,3,[[.66,2.1,.1,.03],[.95,2.0,.2,.02],[1.2,2.15,.25,.006]],c);return o})();
M_.straw=(()=>{const o=clay();for(let i=0;i<9;i++){const a=i*2.4,l=.55+R()*.75,b=.12+R()*.3,x=Math.cos(a)*.07,z=Math.sin(a)*.07,ex=Math.cos(a)*b+x,ez=Math.sin(a)*b+z,w=.028;const A=hex(0xb58a4c),B=hex(0xeccf8e),C=hex(0xfbe9bd);
  o.face([[x-w,0,z+w],[x+w,0,z-w],[(x+ex*1.1)/2+w*.8,l*.62,(z+ez*1.1)/2-w*.8],[ex,l,ez],[(x+ex*1.1)/2-w*.8,l*.62,(z+ez*1.1)/2+w*.8]],[A,A,B,C,B],{sw:[0,0,.06,.16,.06]})}return o})();

/* ---------- the world ---------- */
/* Everything is laid out the way you see it: r = right on screen, f = up the screen. The village square is 0,0.
   Where each thing stands was worked out beforehand and comes packed at the end of this page. Only the ground around you is built, patch by patch, while you walk */
const LIST=JSON.parse($('world-list').textContent),RAW=PACK('world-data'),MID=80,OX=F.x*MID,OZ=F.z*MID,LOW=.42,COT=1/Math.tan(EL),TREE=1,ICON=1,BIG=1;
const[R0,F0,TS,TW,TH]=LIST.grid;$('world-list').remove();
/* one column of numbers: a byte each, or two bytes each (all the low ones first, then all the high ones) */
const col=n=>{const[o,l,t,k=1,z=0]=LIST.at[n],a=new Float32Array(l);if(t==='b')for(let i=0;i<l;i++)a[i]=RAW[o+i]/k+z;else for(let i=0;i<l;i++)a[i]=(RAW[o+i]|RAW[o+l+i]<<8)/k+z;return a};
/* a list sorted by patch: the things on patch t are the ones from at[t] up to at[t+1] */
const table=(n,k,...cs)=>{const c=col(n+'.n'),r=col(n+'.r'),f=col(n+'.f'),N=r.length,at=new Int32Array(TW*TH+1),x=new Float32Array(N),z=new Float32Array(N),o={at,x,z,N};
  for(let t=0,i=0;t<TW*TH;t++){at[t]=i;const a=R0+t%TW*TS,b=F0+Math.floor(t/TW)*TS;for(let q=c[t];q>0;q--,i++){const[X,Z]=W(a+r[i]/k,b+f[i]/k);x[i]=X;z[i]=Z}at[t+1]=i}
  for(const q of cs)o[q]=col(n+'.'+q);return o};
/* a map: every point is stored as how far it is off from a guess made from its neighbours */
const chart=n=>{const[o,N]=LIST.at[n],a=RAW.subarray(o,o+N*N);for(let j=0,i=0;j<N;j++)for(let k=0;k<N;k++,i++){const l=k?a[i-1]:0,u=j?a[i-N]:0,g=l+u-(k&&j?a[i-N-1]:0);a[i]+=g<0?0:g>255?255:g}return a};
const pathM=chart('path'),waterM=chart('water'),tillM=chart('till'),gorgeM=chart('gorge'),cobbleM=chart('cobble'),rimM=chart('rim');
/* soft round brush for the world maps: keeps the stronger value */
function dab(map,n,ch,x,z,rad,amt){const s=n/SPAN,cx=(x-OX+SPAN/2)*s,cz=(z-OZ+SPAN/2)*s,q=rad*s;for(let j=Math.max(0,Math.floor(cz-q));j<=Math.min(n-1,Math.ceil(cz+q));j++)for(let i=Math.max(0,Math.floor(cx-q));i<=Math.min(n-1,Math.ceil(cx+q));i++){
  const u=i+.5-cx,v=j+.5-cz,d=(u*u+v*v)/(q*q);if(d>=1)continue;const a=amt*(1-d)*(1-d*.4)*255,o=(j*n+i)*4+ch;if(a>map[o])map[o]=a}}
{const f=new Uint8Array(MN*MN*4);for(let i=0;i<pathM.length;i++)f[i*4]=pathM[i];
  /* old flagstones, where the forgotten house stood */
  {const[x,z]=W(143.6,258.8),s=MN/SPAN,cx=(x-OX+SPAN/2)*s|0,cz=(z-OZ+SPAN/2)*s|0;for(let j=cz-14;j<cz+14;j++)for(let i=cx-14;i<cx+14;i++)f[(j*MN+i)*4+1]=clamp(.5-(Math.hypot((i+.5)/s-SPAN/2+OX-x,(j+.5)/s-SPAN/2+OZ-z)-1.5)/3)*255}
  const a=table('ao',20,'d','v'),l=table('litter',20,'d','v');for(let i=0;i<a.N;i++)dab(f,MN,3,a.x[i],a.z[i],a.d[i],a.v[i]);for(let i=0;i<l.N;i++)dab(f,MN,2,l.x[i],l.z[i],l.d[i],l.v[i]);U.tField.value=dataTex(f,MN,{wrap:false,mip:false});
  const n=1024,q=new Uint8Array(n*n*4);for(let i=0;i<n*n;i++){q[i*4]=waterM[i];q[i*4+1]=tillM[i];q[i*4+2]=gorgeM[i];q[i*4+3]=cobbleM[i]}U.tLand.value=dataTex(q,n,{wrap:false,mip:false});
  const Z=512,k=new Uint8Array(Z*Z*4);['wood_','meadow','marsh','heath'].forEach((m,c)=>{const v=chart(m);for(let i=0;i<Z*Z;i++)k[i*4+c]=v[i]});U.tZone.value=dataTex(k,Z,{wrap:false,mip:false});
  /* lantern light, and how much of the sky the trees cover */
  const g=new Uint8Array(GN*GN*4);for(let j=0;j<GN;j++)for(let i=0;i<GN;i++){const o=(Math.floor(j*Z/GN)*Z+Math.floor(i*Z/GN))*4;g[(j*GN+i)*4+1]=.36*(255-.62*Math.min(255,k[o+1]+k[o+3]))}
  const b=table('lampg',20,'d'),w=table('wood',20,'d');for(let i=0;i<b.N;i++)dab(g,GN,0,b.x[i],b.z[i],b.d[i],1);for(let i=0;i<w.N;i++)dab(g,GN,1,w.x[i],w.z[i],w.d[i],.62);U.tGlow.value=dataTex(g,GN,{wrap:false,mip:false})}
/* reading a map at one spot, in metres */
const look=(a,n)=>(x,z)=>{const s=n/SPAN,u=clamp((x-OX+SPAN/2)*s-.5,0,n-1.01),v=clamp((z-OZ+SPAN/2)*s-.5,0,n-1.01),i=u|0,j=v|0,p=u-i,q=v-j,o=j*n+i;return(a[o]*(1-p)+a[o+1]*p)*(1-q)+(a[o+n]*(1-p)+a[o+n+1]*p)*q};
const wAt=look(waterM,1024),pAt=look(pathM,MN),cAt=look(cobbleM,1024),tAt=look(tillM,1024),eAt=look(rimM,360);
const waterAt=(x,z)=>(127.5-wAt(x,z))/31.875,pathAt=(x,z)=>(127.5-pAt(x,z))/134.2,cobbleAt=(x,z)=>(127.5-cAt(x,z))/85,tillAt=(x,z)=>(127.5-tAt(x,z))/127.5,rimAt=(x,z)=>(eAt(x,z)-60)/6;
const glows=LIST.lamps,SMOKE=LIST.smoke;

/* ---------- models of buildings and things ---------- */
seed=664333522;
