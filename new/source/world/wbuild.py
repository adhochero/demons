# the game page with the big world in place of the small one. For pictures only, nothing here touches the live game
import sys,re
s=open('/home/claude/work/index.html').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
i=s.index('/* ---------- the world ---------- */');m=s.index('/* ---------- air: lantern halos');w=s[i:m]
def part(a,b,inc=False):
    x=w.index(a);y=w.index(b,x);return w[x:y]
tools=part('function put(name,','/* ---- composed by hand along the way you walk ---- */')
tools=tools.replace("function put(name,r,f,{yaw=YAW,s=1,y=0,tx=0,tz=0,solid=0,dark=0,room=0,mul=null}={}){","const GROW={graveA:1.7,graveB:1.7,graveC:1.7,graveD:1.7,sheep:2.2,pumpkin:1.7,pumpkinB:1.7,pumpkinC:1.7,menhir:2,cauldron:2.4,hay:1.7,cart:1.8,cabbage:1.6,straw:1.5,hive:2,scarecrow:2.2,pillar:2,lantern:1.5,logs:1.6,jack:1.7,duck:2.4,duckB:2.4,hen:2,henB:2,rails:1,gatepost:1.8};\nfunction put(name,r,f,{yaw=YAW,s=1,y=0,tx=0,tz=0,solid=0,dark=0,room=0,mul=null}={}){if(BIG>1){const g=GROW[name]||1;s=Array.isArray(s)?s.map(v=>v*g):s*g}")
tools=tools.replace("[x,z]=W(r,f),k=Array.isArray(s)?","[x,z]=W(r,f),k=Array.isArray(s)?",1).replace("mat4(x,y,z,yaw,s,tx,tz),mul","mat4(x,y===0&&!/^fall/.test(name)?sink(r,f):y,z,yaw,s,tx,tz),mul")
tools=tools.replace("function maple(r,f,s=1,pal='orange'){","function maple(r,f,s=1,pal='orange'){s*=TREE;TREES.push([r,f]);").replace("function poplar(r,f,s=1,pal='gold'){","function poplar(r,f,s=1,pal='gold'){s*=TREE;TREES.push([r,f]);").replace("function pine(r,f,s=1){","function pine(r,f,s=1){s*=TREE;TREES.push([r,f]);").replace("function bare(r,f,s=1){","function bare(r,f,s=1){s*=TREE;TREES.push([r,f]);")
assert tools.count('s*=TREE;TREES.push')==4
small=part('/* ---- small things on the grass','/* turn it all into as few meshes as possible */')
small=small.replace("if(near(r,f)>44)continue;const w=wornAt(r,f);if(Math.hypot(r,f-27)<7.6)continue;","if(rim(r,f)<-1||pavedAt(r,f)<.4||wet(r,f)<.35||fieldD(r,f)<.4)continue;const w=wornAt(r,f);")
assert 'fieldD(r,f)<.4' in small,small[:200]
a=small.index('scatter(1150');small=small[:a]+"for(const[r0,f0,R0,n]of VIEW)for(let i=0;i<n;i++){const a=R()*TAU,d=Math.sqrt(R())*R0;one(r0+Math.cos(a)*d,f0+Math.sin(a)*d)}for(let i=0;i<BASE;i++)one(-215+R()*430,-140+R()*450)}\n"
small=small.replace("const scatter=(n,rm,f0,f1)=>{for(let i=0;i<n;i++){const r=jit(rm),f=lerp(f0,f1,R());","const one=(r,f)=>{for(let once=0;once<1;once++){")
end=part('/* turn it all into as few meshes as possible */','THE END') if 'THE END' in w else w[w.index('/* turn it all into as few meshes as possible */'):]
import json
view=json.loads(sys.argv[2]) if len(sys.argv)>2 else []
base=int(sys.argv[3]) if len(sys.argv)>3 else 15000
fill=open(sys.argv[4]).read() if len(sys.argv)>4 else open('fill.js').read()
new=open('core.js').read()+tools+f"const VIEW={json.dumps(view)},BASE={base};\n"+open('props.js').read()+open('props2.js').read()+open('props3.js').read()+open('town.js').read()+open('kit.js').read()+open('houses.js').read()+open('story_models.js').read()+fill+small+(open('coven.js').read() if '@coven' in sys.argv else open('room.js').read()+open('room2.js').read() if '@room' in sys.argv else '')+end
s=s[:i]+new+s[m:]
r("const SPAN=132;","const SPAN=720;")
r("vec2 wuv(vec3 p){return p.xz/${SPAN.toFixed(1)}+.5;}","vec2 wuv(vec3 p){return (p.xz-vec2(${(F.x*80).toFixed(3)},${(F.z*80).toFixed(3)}))/${SPAN.toFixed(1)}+.5;}")
r("const MN=512,","const MN=2048,");r("GN=128,","GN=640,")
r("tField:{value:null},","tField:{value:null},tLand:{value:null},tZone:{value:null},")
r("U.tField.value=dataTex(q,MN,{wrap:false,mip:false});","U.tField.value=dataTex(q,MN,{wrap:false,mip:false});const q2=new Uint8Array(MN*MN*4);for(let i=0;i<q2.length;i++)q2[i]=clamp(land[i])*255;U.tLand.value=dataTex(q2,MN,{wrap:false,mip:false});const q3=new Uint8Array(ZN*ZN*4);for(let i=0;i<q3.length;i++)q3[i]=clamp(zone[i])*255;U.tZone.value=dataTex(q3,ZN,{wrap:false,mip:false});")
r("new THREE.PlaneGeometry(360,360)","new THREE.PlaneGeometry(1100,1100)")
r("FS_HEAD+`uniform sampler2D tField,tStone;","FS_HEAD+`uniform sampler2D tField,tStone,tLand,tZone;")
r("  /* grass: three painted tones */\n","""  vec4 ld=texture2D(tLand,wuv(vP));float wd=(ld.r-.5)*8.+rough*.55;bool low=vP.y<-.1;
  float lake=0.;if(!low&&wd>0.)discard;if(low&&vP.y>-.45&&ld.b>.5)discard;if(vP.y<-.45)wd=max(wd,.5);
  /* grass: three painted tones */
""")
r("  /* path: cream where it is worn, rust at the edges */","""  /* kinds of country: forest floor, fresh meadow, dark marsh, russet heath */
  vec4 zn=texture2D(tZone,wuv(vP));
  g=mix(g,mix(vec3(.350,.430,.270),vec3(.505,.485,.255),smoothstep(-.12,.18,soft+brush*.05)),zn.r*.84);
  g=mix(g,mix(vec3(.545,.650,.300),vec3(.735,.750,.375),smoothstep(-.10,.14,soft+brush*.06)),zn.g*.80);
  g=mix(g,mix(vec3(.345,.415,.285),vec3(.500,.505,.300),smoothstep(-.10,.14,soft+brush*.06)),zn.b*.85);
  g=mix(g,mix(vec3(.585,.455,.350),vec3(.755,.630,.395),smoothstep(-.14,.10,soft+brush*.08)),zn.a*.80);
  /* tilled ground in rows */
  {float ro=abs(fract(p.x*.62+brush*.12)-.5)*2.;vec3 so=mix(vec3(.440,.285,.215),vec3(.640,.440,.310),smoothstep(.22,.80,ro+brush*.35));g=mix(g,so,smoothstep(.45,.55,ld.g+rough*.16));}
  /* path: cream where it is worn, rust at the edges */""")
r("  c*=1.+brush*.085+(n3.a-.5)*.045;\n","""  float cobb=0.;{vec4 q3=texture2D(tStone,p*.205+.37);float m=ld.a+rough*.26-(q3.g-.5)*.20,gp=smoothstep(.10,.24,q3.r+brush*.05);vec3 co=mix(vec3(.700,.610,.545),vec3(.855,.765,.660),q3.g);co=mix(co,vec3(.640,.570,.590),step(.78,q3.g));co*=mix(.88,1.10,q3.b);
    co=mix(mix(vec3(.430,.385,.300),vec3(.400,.420,.250),smoothstep(-.02,.20,-soft)*.7),co,gp);cobb=smoothstep(.46,.52,m);c=mix(c,co,cobb);}
  c*=1.+brush*.085+(n3.a-.5)*.045;
""")
r("  c=mix(c,c*vec3(.60,.66,.66),clamp(k.a,0.,1.)*.75);\n","""  c=mix(c,c*vec3(.60,.66,.66),clamp(k.a,0.,1.)*.75);
  /* where grass meets water it darkens to a lip */
  if(!low)c*=mix(1.,.66,smoothstep(-.62,-.02,wd));
  else{vec2 w=vec2(dot(p,vec2(%.5f,%.5f)),dot(p,vec2(%.5f,%.5f)));
    if(wd<0.){float up=clamp(-wd/.56,0.,1.);vec4 q2=texture2D(tStone,vec2(w.x*.27,w.y*.42));float gp=smoothstep(.10,.26,q2.r+brush*.05);
      vec3 b=mix(vec3(.520,.455,.480),vec3(.735,.665,.655),q2.g);b=mix(vec3(.255,.205,.250),b,gp);b*=mix(.52,1.02,smoothstep(.0,.8,up));c=mix(b,vec3(.330,.380,.200),smoothstep(.80,1.,up+rough));}
    else{
    float a=texture2D(tNoise,vec2(w.x*.012+uTime*.0025,w.y*.052-uTime*.002)).g,b=texture2D(tNoise,vec2(w.x*.034-uTime*.004,w.y*.14)).r;
    float big=texture2D(tNoise,p*.0041+.37).r-.5;
    vec3 wa=mix(vec3(.570,.755,.745),vec3(.410,.620,.650),smoothstep(.2,3.8,wd));wa=mix(wa,vec3(.665,.825,.815),smoothstep(.55,.68,a+big*.5)*.46);wa=mix(wa,vec3(.340,.545,.595),smoothstep(.56,.72,b-big*.4)*.30);
    wa=mix(wa,vec3(.930,.850,.700),smoothstep(.63,.68,a*.55+b*.45+big*.5)*.42*smoothstep(.5,1.4,wd));
    wa=mix(wa,vec3(.930,.910,.830),(1.-smoothstep(.05,.17,abs(wd-.16-.10*sin(uTime*.8+w.x*.9+b*9.))))*.75);
    c=wa*mix(.72,1.,smoothstep(.0,.35,wd));lake=max(.5*smoothstep(.0,.4,wd),smoothstep(1.2,3.6,wd));}}
""" % (0.70711,-0.70711,-0.70711,-0.70711))
r("ground.receiveShadow=true;ground.renderOrder=4;scene.add(ground);","ground.receiveShadow=true;ground.renderOrder=4;scene.add(ground);{const l=new THREE.Mesh(ground.geometry,groundMat);l.position.y=-LOW;l.receiveShadow=true;l.renderOrder=4;scene.add(l);const g=new THREE.Mesh(gorgeWater(),groundMat);g.receiveShadow=true;g.renderOrder=4;scene.add(g)}")
if '@coven' in sys.argv:r('return{U,EDGE,W,cols,paint,','return{covenRoom,COVEN,U,EDGE,W,cols,paint,')
if '@room' in sys.argv:r('return{U,EDGE,W,cols,paint,','return{covenRoom,ROOM_MESH,tNoise,tLeaf,U,EDGE,W,cols,paint,')
r("float sh=castLight(vP)*canopy(vP);gl_FragColor=vec4(far(lit(c,vec3(0.,1.,0.),vP,sh,","float sh=castLight(vP)*mix(canopy(vP),1.,lake);gl_FragColor=vec4(far(lit(c,vec3(0.,1.,0.),vP,sh,")
r("vP,sh,vec3(1.),SHADE),vP),1.);}`,{},{});","vP,sh,vec3(1.),mix(SHADE,vec3(.555,.625,.735),cobb*.7)),vP),1.);}`,{},{});")
if '@room' not in sys.argv:r("return{U,EDGE,W,cols,paint," if "@coven" not in sys.argv else "return{covenRoom,COVEN,U,EDGE,W,cols,paint,",("return{rim,TREES,landAt,kind,STAND,PLACED,U,EDGE,W,cols,paint," if "@coven" not in sys.argv else "return{STAND,PLACED,covenRoom,COVEN,U,EDGE,W,cols,paint,"))
r("P.position.x=Math.max(-40,Math.min(40,P.position.x));P.position.z=Math.max(-40,Math.min(40,P.position.z));","")
r("float soft=(n1.r-.5)*.62+(n2.g-.5)*.34,","float n0=texture2D(tNoise,p*.0063+.13).r-.5,soft=(n1.r-.5)*.42+n0*.40+(n2.g-.5)*.32,")
MAPMODE='@map' in sys.argv
s=s.replace("/* ---------- the big world ---------- */","const BIG=%s,TREE=%s,ROADW=%s,ICON=%s;\n/* ---------- the big world ---------- */"%((2.15,1.28,1.5,1.8) if MAPMODE else (1,1,1,1)),1)
r("count={solid:0,leaf:0,flat:0};","houseMat=paint({side:THREE.DoubleSide,px:0,grain:.08,turned:[.82,.82,.88],shaded:[.60,.63,.76]}),trimMat=paint({side:THREE.DoubleSide,px:1.9,turned:[.82,.82,.88],shaded:[.60,.63,.76]}),count={solid:0,leaf:0,flat:0};")
r("add(t.solid,solidMat,true,true);","add(t.solid,solidMat,true,true);add(t.house,houseMat,true,true);add(t.trim,trimMat,true,true);count.solid+=t.house.tris+t.trim.tris;")
open(sys.argv[1] if len(sys.argv)>1 else 'world.html','w').write(s);print(len(s))
