# puts the page together: base.html, the packed world and coven, game.py and screen.py. python3 build.py out.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys,re,json,base64,zlib
L=open(ROOT+'/base.html').read();s=L
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:170]);s=s.replace(a,b)
rd=lambda f:open(ROOT+'/page/'+f).read()
# ---- maps and light
r("const SPAN=132; /* metres covered by the world maps */","const SPAN=720; /* metres covered by the world maps */")
r("/* world maps, filled in while the world is built */\nconst MN=512,field=new Float32Array(MN*MN*4),GN=128,glow=new Float32Array(GN*GN*4);","/* the world maps: how many points across */\nconst MN=2048,GN=640;")
r("tField:{value:null},","tField:{value:null},tLand:{value:null},tZone:{value:null},tAir:{value:null},uIn:{value:0},")
r("vec2 wuv(vec3 p){return p.xz/${SPAN.toFixed(1)}+.5;}","vec2 wuv(vec3 p){return (p.xz-vec2(${(F.x*80).toFixed(3)},${(F.z*80).toFixed(3)}))/${SPAN.toFixed(1)}+.5;}")
# ---- paint: small points, and walls that open up
r("lining=[0,0,0,0],velvet=0,pop=0}={}){","lining=[0,0,0,0],velvet=0,pop=0,pack=0,cut=0}={}){")
r("const vs=VS_HEAD+`attribute vec3 tint;attribute float glo,sway;varying vec3 vT;","const vs=VS_HEAD+`\n#ifdef PACK\n/* the world: ns is direction and sway, tg is color and glow */\nattribute vec4 ns,tg;\n#define tint tg.rgb\n#define glo tg.a\n#define sway (ns.w*.25)\n#else\nattribute vec3 tint;attribute float glo,sway;\n#endif\nvarying vec3 vT;")
r("void main(){vec3 at=position,nor=normal;\n#ifdef POP\n  pop(at,nor);","void main(){vec3 at=position;\n#ifdef PACK\n  vec3 nor=ns.xyz;\n#else\n  vec3 nor=normal;\n#endif\n#ifdef POP\n  pop(at,nor);")
r("vT=tint;vG=glo;vUv=uv;","vT=tint;vG=glo;\n#ifndef PACK\n  vUv=uv;\n#endif\n")
r("""void main(){spotAt(vP);vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 a=vT;float s=castLight(vP)*canopy(vP);
#ifdef EDGE""","""#ifdef CUT
uniform vec3 uHero,uFoe;uniform float uOpen;
/* walls and roofs between you and the witch (or your target) open up around them, like the leaves do */
float gape(vec3 who){vec3 h=(viewMatrix*vec4(who,1.)).xyz,v=(viewMatrix*vec4(vP,1.)).xyz;float ahead=v.z-h.z;if(ahead<.35)return 9.;vec2 q=v.xy*(h.z/v.z)-h.xy;return length(q*vec2(1.,.82))-(1.05+uOpen*.9)*smoothstep(.35,1.4,ahead);}
#endif
void main(){
#ifdef CUT
  /* the edge of the opening is soft. Whatever is lower than her chest stays, so fences, parapets and the foot of a tree never vanish */
  float open=min(gape(uHero),gape(uFoe)),high=vP.y-uHero.y+.8,seen=max(smoothstep(-.05,.55,open),1.-smoothstep(.7,1.4,high));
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
#ifdef EDGE""")
r("defines:Object.assign(light?{SKIN:1,LIGHT:1}:map?{SKIN:1}:{},velvet?{VELVET:1}:{},pop?{POP:1}:{})});","defines:Object.assign(light?{SKIN:1,LIGHT:1}:map?{SKIN:1}:{},velvet?{VELVET:1}:{},pop?{POP:1}:{},pack?{PACK:1}:{},cut?{CUT:cut}:{}),alphaToCoverage:!!cut});")
r("const h=mk(vs,fs,{},{side:THREE.DoubleSide,defines:{EDGE:1}});","const h=mk(vs,fs,{},{side:THREE.DoubleSide,defines:Object.assign({EDGE:1},pack?{PACK:1}:{},cut?{CUT:cut}:{}),alphaToCoverage:!!cut});")
# how much of a wall is left, at the very end of the paint
r("  gl_FragColor=vec4(far(c+emissive,vP),1.);\n#endif\n}`;","  gl_FragColor=vec4(far(c+emissive,vP),1.);\n#endif\n#ifdef CUT\n  gl_FragColor.a=seen;\n#endif\n}`;")
# ---- people inside the coven stand in its light
r("varying vec3 vT;varying float vG;varying vec2 vUv;uniform vec3 emissive,uTurned,uShaded;uniform vec4 uRim,uLining;uniform float uGrain,uHeat;","""varying vec3 vT;varying float vG;varying vec2 vUv;uniform vec3 emissive,uTurned,uShaded;uniform vec4 uRim,uLining;uniform float uGrain,uHeat;
#ifndef PACK
/* inside the coven the light was worked out beforehand and hangs in the air: from six sides, at two heights, on two storeys */
uniform float uIn;uniform sampler2D tAir;
vec3 lin(vec3 c){return pow(max(c,0.),vec3(1.95));}
vec3 film(vec3 x){x=x*(2.51*x+.03)/(x*(2.43*x+.59)+.14);return pow(clamp(x,0.,1.),vec3(1./2.2));}
vec3 airAt(vec2 g,float L,float q){vec3 t=texture2D(tAir,vec2((q*26.+.5+g.x)/156.,(L*24.+.5+g.y)/96.)).rgb;return t*t*16.;}
vec3 air(vec3 p,vec3 n){vec2 g=clamp((p.xz+4.2)/.48,vec2(0.),vec2(25.,23.));float s=step(3.9,p.y)*2.,h=clamp((p.y-texture2D(tAir,vec2((.5+g.x)/156.,(s*24.+.5+g.y)/96.)).a*7.+1.9)/.75,0.,1.),a=n.x>0.?0.:1.,b=n.y>0.?2.:3.,c=n.z>0.?4.:5.;vec3 w=n*n;
  return mix(airAt(g,s,a)*w.x+airAt(g,s,b)*w.y+airAt(g,s,c)*w.z,airAt(g,s+1.,a)*w.x+airAt(g,s+1.,b)*w.y+airAt(g,s+1.,c)*w.z,h);}
#endif""")
r("  gl_FragColor=vec4(far(mix(a*uShaded*1.15+.04,uRim.rgb,max(s,uRim.a)*.94)*dusk(vP)+emissive,vP),1.);","""#ifndef PACK
  if(uIn>.5){gl_FragColor=vec4(film(mix(lin(a),vec3(.95,.86,.76),.45)*air(vP,n)*1.25)+emissive,1.);return;}
#endif
  gl_FragColor=vec4(far(mix(a*uShaded*1.15+.04,uRim.rgb,max(s,uRim.a)*.94)*dusk(vP)+emissive,vP),1.);""")
r("  vec3 c=lit(a,n,vP,s,uTurned,uShaded);","""  vec3 c=lit(a,n,vP,s,uTurned,uShaded);
#ifndef PACK
  if(uIn>.5)c=film(lin(a)*air(vP,n));
#endif""")
# ---- leaves in small points
r("uniform vec3 uHero,uFoe;attribute vec2 off;attribute vec3 hi,lo;attribute vec2 rs;varying vec2 vUv;","uniform vec3 uHero,uFoe;attribute vec4 ns,ou,hi,lo;varying vec2 vUv;\n/* ns: direction and sway, ou: corner of the leaf and its picture, hi: light color and a random number, lo: deep color */\n#define off (ou.xy*4.)\n#define rs vec2(hi.a,ns.w*.25)\n")
r("v.xy+=o*s;vUv=uv;vN=normal;vP=w.xyz;vHi=hi;vLo=lo;","v.xy+=o*s;vUv=ou.zw;vN=ns.xyz;vP=w.xyz;vHi=hi.rgb;vLo=lo.rgb;")
r("v.xy+=off*.92;vUv=uv;","v.xy+=off*.92;vUv=ou.zw;")
# ---- the ground: water, cobbles, fields, kinds of country (straight from the world draft)
W=open(ROOT+'/world/wbuild.py').read()
i=W.index('r("FS_HEAD+`uniform sampler2D tField,tStone;"');j=W.index("r(\"ground.receiveShadow=true;ground.renderOrder=4;scene.add(ground);\"");exec(W[i:j])
r("float sh=castLight(vP)*canopy(vP);gl_FragColor=vec4(far(lit(c,vec3(0.,1.,0.),vP,sh,","float sh=castLight(vP)*mix(canopy(vP),1.,lake);gl_FragColor=vec4(far(lit(c,vec3(0.,1.,0.),vP,sh,")
r("vP,sh,vec3(1.),SHADE),vP),1.);}`,{},{});","vP,sh,vec3(1.),mix(SHADE,vec3(.555,.625,.735),cobb*.7)),vP),1.);}`,{},{});")
r("float soft=(n1.r-.5)*.62+(n2.g-.5)*.34,","float n0=texture2D(tNoise,p*.0063+.13).r-.5,soft=(n1.r-.5)*.42+n0*.40+(n2.g-.5)*.32,")
# ---- the world itself
i=s.index('/* ---------- the world ---------- */');m=s.index('/* ---------- air: lantern halos');seeds=json.loads(rd('world.meta.json'))['seeds']
s=s[:i]+rd('rt_a.js')+"/* ---------- models of buildings and things ---------- */\nseed=%d;\n"%seeds['props.js']+rd('models.js')+rd('rt_b.js')+s[m:]
r("m.frustumCulled=false;m.renderOrder=6;scene.add(m);return m})();","m.frustumCulled=false;m.renderOrder=6;country.add(m);return m})();")
r("m.frustumCulled=false;scene.add(m);return{m,at}})();","m.frustumCulled=false;country.add(m);return{m,at}})();\n"+(lambda f:f[f.index("/* smoke from every chimney"):].replace("scene.add(m)","country.add(m)"))(open(ROOT+'/world/fill.js').read()))
r("  /* step in whole shadow pixels so edges never crawl */","  if(coven.home.visible){U.uFar.value=9000;return}\n  /* step in whole shadow pixels so edges never crawl */")
r("sun.target.updateMatrixWorld();drift.at.value.copy(focus)}","sun.target.updateMatrixWorld();drift.at.value.copy(focus);near(focus.x,focus.z,3);cull()}")
r("U.uHero.value.set(hero.x,.8,hero.z)","U.uHero.value.set(hero.x,hero.y+.8,hero.z)")
i=s.index('/* ---------- characters ---------- */');s=s[:i]+rd('rt_c.js')+"\nseed=2019408991; /* so everybody looks the way they always did */\n"+s[i:]
r("/* ================================= ART =================================",rd('rt_unpack.js')+"\n/* ================================= ART =================================")
r("return{U,EDGE,W,cols,paint,clay,","return{coven,goIn,U,EDGE,W,bump,survey,things,lift,near,patches,country,waterAt,rimAt,cobbleAt,pathAt,THREE,paint,clay,")
r("dirS,count,frame,","dirS,frame,")
# ---- data
pk=lambda n:'<script type="application/json" id="%s-list">'%n+rd(n+'.meta.json')+'</script>\n<script type="text/plain" id="%s-data" data-size="%d">'%(n,len(zlib.decompress(open(ROOT+'/page/%s.bin'%n,'rb').read(),-15)))+base64.b64encode(open(ROOT+'/page/%s.bin'%n,'rb').read()).decode()+'</script>\n'
data=pk('world')+pk('coven')
r('<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>',data+'<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>')
exec(open(ROOT+'/page/game.py').read())
exec(open(ROOT+'/page/screen.py').read())
exec(open(ROOT+'/page/steady.py').read())
exec(open(ROOT+'/page/fear.py').read())
exec(open(ROOT+'/page/death.py').read())
exec(open(ROOT+'/page/beside.py').read())
exec(open(ROOT+'/page/feel.py').read())
exec(open(ROOT+'/page/witch.py').read())
exec(open(ROOT+'/page/folk.py').read())
exec(open(ROOT+'/page/fierce.py').read())
exec(open(ROOT+'/page/circle.py').read())
exec(open(ROOT+'/page/talk.py').read())
exec(open(ROOT+'/page/mill.py').read())
exec(open(ROOT+'/page/lively.py').read())
exec(open(ROOT+'/page/asks.py').read())
exec(open(ROOT+'/page/tutor.py').read())
exec(open(ROOT+'/page/frost.py').read())
exec(open(ROOT+'/page/winded.py').read())
open(sys.argv[1],'w').write(s);print(len(s))
