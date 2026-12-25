# things that ought to move do: water runs, flames flicker, cloth and signs swing, boats and lily pads bob, the pot boils, and the animals are alive
# ---- the paint of the world gets three more ways to move, next to the wind
r("#define sway (ns.w*.25)","#define sway (max(ns.w,0.)*.25)")
r("#ifdef PACK\n  vec3 nor=ns.xyz;\n#else","""#ifdef PACK
  vec3 nor=ns.xyz;vUv=vec2(step(ns.w,-.9),0.);
  /* below 0 it isn't the wind: a flame if it glows, otherwise foam. And -1 is water that runs, its strokes are painted below */
  if(ns.w<0.&&ns.w>-.9){float k=-ns.w*.25,t=uTime*(glo>.9?8.5:3.1)+position.x*6.1+position.z*4.3;at+=glo>.9?vec3(sin(t)*.7+sin(t*2.7)*.4,.5+sin(t*1.9)*1.1,cos(t*1.3)*.7)*k:(nor*sin(t)+vec3(0.,sin(t*.63+position.x*2.),0.))*k;}
#else""")
r("  a*=1.+(texture2D(tNoise,vP.xz*.23+vP.y*vec2(.31,.17)).b-.5)*uGrain;","""#ifdef PACK
  if(vUv.x>.5){float u=vP.x*${RT.x.toFixed(4)}+vP.z*${RT.z.toFixed(4)};
    if(n.y>.6){
      /* in the fountain rings run out from where the seven jets come down. Elsewhere it's a few soft patches that drift */
      vec2 f=vP.xz-vec2(${LIST.raised[0][1].toFixed(3)},${LIST.raised[0][3].toFixed(3)});float q=texture2D(tNoise,vP.xz*.115+vec2(uTime*.012,-uTime*.017)).r;a=mix(a,vec3(.86,.96,.95),smoothstep(.52,.55,q)*.34);
      if(dot(f,f)<4.){float w=6.28319/7.,g=mod(atan(f.x,f.y)-.2+w*.5,w)-w*.5,r=length(f),d=length(vec2(sin(g),cos(g))*r-vec2(0.,vP.y>1.?.0:1.3)),k=vP.y>1.?.55:1.;a=mix(a,vec3(.93,1.,.98),smoothstep(.55,.80,sin(d*21.*k-uTime*5.2))*exp(-d*(vP.y>1.?1.6:3.1))*.95);}}
    else{float q=texture2D(tNoise,vec2(u*.55,vP.y*.085+uTime*.40)).r*.55+texture2D(tNoise,vec2(u*1.25+.4,vP.y*.15+uTime*.66)).g*.45;a=mix(a,vec3(.96,1.,.99),smoothstep(.50,.56,q)*.80);a*=1.-.17*smoothstep(.46,.39,q);}}
#endif
  a*=1.+(texture2D(tNoise,vP.xz*.23+vP.y*vec2(.31,.17)).b-.5)*uGrain;""")
# ---- what moves, and how far
r("/* all of them while the game loads: about half a second, and then no house makes you wait */",rdw('wind.js')+"/* all of them while the game loads: about half a second, and then no house makes you wait */")
r("B=STAND[n]=BUILD[n]();skinned(B);","B=STAND[n]=BUILD[n]();if(WIND[n])WIND[n](B);skinned(B);")
# signs hang from their hooks, and the points of the awnings flutter
r("SIGN[kind](b);const p=W.f(u,y-.48,.60);","SIGN[kind](b);for(let i=0;i<b.s.length;i++)b.s[i]=.05*clamp((.34-b.p[i*3+1])/.66);const p=W.f(u,y-.48,.60);")
r("mixc(c,0x5a3a48,.12),W.f(u,y-drop-.1,0))}for(const s of[-1,1])","mixc(c,0x5a3a48,.12),W.f(u,y-drop-.1,0));for(let j=o.s.length-4;j<o.s.length;j++)if(o.p[j*3+1]<y-drop-.1)o.s[j]=.035}for(const s of[-1,1])")
# the waterfall in the gorge is a shape of its own: its strokes glow a bit (76), and so does its foam (64)
r("N[w+3]=Math.min(127,q.s[i]);C[w]=q.cr[i];","N[w+3]=q.g[i]===76?-127:q.g[i]===64?-44:Math.min(127,q.s[i]);C[w]=q.cr[i];")
# ---- the animals: out of the ground they were built into, and alive. wild/beasts.js has what they are made of, wild/herd.js what they do
r("/* called every frame: keeps the sun's shadow map on what you see, and moves the air */",rdw('beasts.js')+"\n/* called every frame: keeps the sun's shadow map on what you see, and moves the air */")
r("for(let i=inst.at[t];i<inst.at[t+1];i++)J.solid.add(M_[LIST.names[inst.m[i]]],spin(inst.x[i],inst.y[i],inst.z[i],inst.a[i]/4096*TAU,inst.sx[i],inst.sx[i]+inst.sy[i],inst.sx[i]+inst.sz[i],inst.tx[i],inst.tz[i]),1+jit(.05));",
  "for(let i=inst.at[t];i<inst.at[t+1];i++){const q=LIST.names[inst.m[i]],l=1+jit(.05);if(LIVES.has(q))continue;const big=q==='candle'&&inst.sx[i]>2.5;J.solid.add(M_[big?'campfire':q],big?spin(inst.x[i],inst.y[i],inst.z[i],0,1,1,1,0,0):spin(inst.x[i],inst.y[i],inst.z[i],inst.a[i]/4096*TAU,inst.sx[i],inst.sx[i]+inst.sy[i],inst.sx[i]+inst.sz[i],inst.tx[i],inst.tz[i]),l)}")
r("function bump(p,r){","function bump(p,r,swims){")
r("const s=spanAt(p.x,p.z);if(!s)push(rimAt,1.2+r);","const s=swims?null:spanAt(p.x,p.z);if(!s)push(rimAt,1.2+r);")
r("p.x-=q.ux*k;p.z-=q.uz*k}}}else push(waterAt,r)}","p.x-=q.ux*k;p.z-=q.uz*k}}}else if(!swims)push(waterAt,r)}")
r("folk:FOLK.make,millk:MILLK,","folk:FOLK.make,beasts:BEASTS,millk:MILLK,")
r("const WILD=(()=>{\n",rdw('herd.js')+"\nconst WILD=(()=>{\n")
r("TOWN.step(dt);MILL.step(dt);","TOWN.step(dt);MILL.step(dt);HERD.step(dt);")
r("if(room){guestStep(dt);","if(room){guestStep(dt);HERD.indoors(dt);")
r("pet&&!room?pet.g.position:null,FAR,zoom);","pet&&!room?pet.g.position:null,FAR,zoom);HERD.draw();")
# ---- the coven: the brew, the fire, the candles and the cat
import roomparts
a,b=rdw('brew.js').split('//== in\n')
r("  const at=new THREE.BufferAttribute(P,3),V={tNoise:U.tNoise,uRes:EDGE.uRes};",a.replace("/*MOVE*/null",json.dumps(roomparts.parts(rd('coven.meta.json'),zlib.decompress(open(ROOT+'/page/coven.bin','rb').read(),-15)),separators=(',',':')))+"  const at=new THREE.BufferAttribute(P,3),V={tNoise:U.tNoise,uRes:EDGE.uRes};")
# the steam and the sparks were meant to be right over the pot. They were 80 metres up
r("  /* dust in the sunbeam, sparks over the brew */","  Q.brew[1]=MID+1.6;\n"+b+"  /* dust in the sunbeam, sparks over the brew */")
