# fear: some devils go berserk under dark smoke and come at her. A slash takes the smoke off and they are fine again. And the calm ones like a hug
F=lambda n:open(ROOT+'/page/wild/'+n).read()
# ---- art: the smoke itself, and what it does to a devil's body
r("velvet=0,pop=0,pack=0,cut=0}={}){","velvet=0,fear=0,pop=0,pack=0,cut=0}={}){")
r("own.uBox={value:new THREE.Vector3()}}\n","own.uBox={value:new THREE.Vector3()}}if(fear)own.uFear={value:0};\n")
r("""  a*=1.+(texture2D(tNoise,vP.xz*.23+vP.y*vec2(.31,.17)).b-.5)*uGrain;
""","""#ifdef FEAR
  /* fear: dark smoke that crawls up its body */
  float veil=0.;if(uFear>.01){float f1=texture2D(tNoise,vec2(vP.x*.21+vP.z*.13,vP.y*.17-uTime*.10)).g,f2=texture2D(tNoise,vec2(vP.z*.43-vP.x*.31+.3,vP.y*.36-uTime*.21)).r;veil=smoothstep(.30,.62,f1*.62+f2*.42)*uFear;a=mix(a,a*vec3(.40,.29,.58)+vec3(.030,.010,.062),veil*.86);}
#endif
  a*=1.+(texture2D(tNoise,vP.xz*.23+vP.y*vec2(.31,.17)).b-.5)*uGrain;
""")
r("""  {float f=1.-abs(dot(n,normalize(cameraPosition-vP)));c=mix(c,min(c*1.22+.05,vec3(1.)),f*f*.75);}
#endif
""","""  {float f=1.-abs(dot(n,normalize(cameraPosition-vP)));c=mix(c,min(c*1.22+.05,vec3(1.)),f*f*.75);
#ifdef FEAR
  c=mix(c,vec3(.47,.30,.86),f*f*f*uFear*.80);
#endif
  }
#endif
""")
r("uniform vec4 uRim,uLining;uniform float uGrain,uHeat;\n#ifndef PACK","uniform vec4 uRim,uLining;uniform float uGrain,uHeat;\n#ifdef FEAR\nuniform float uFear;\n#endif\n#ifndef PACK")
r("velvet?{VELVET:1}:{},pop?{POP:1}:{},pack?{PACK:1}:{},cut?{CUT:cut}:{}),alphaToCoverage:!!cut});\n  mat.emissive=e;","velvet?{VELVET:1}:{},fear?{FEAR:1}:{},pop?{POP:1}:{},pack?{PACK:1}:{},cut?{CUT:cut}:{}),alphaToCoverage:!!cut});\n  mat.emissive=e;")
s=s.replace("paint({...SOFT,velvet:1,px:big?1.5:1.4,map,light,lining,lift:big||1.2})","paint({...SOFT,velvet:1,fear:1,px:big?1.5:1.4,map,light,lining,lift:big||1.2})")
r("return{g,b:same.get(p.b),ms:[skin],tris:p.tris,w,kind,heat:skin.uniforms.uHeat}}","return{g,b:same.get(p.b),ms:[skin],tris:p.tris,w,kind,heat:skin.uniforms.uHeat,dark:skin.uniforms.uFear}}")
r("/* it has reached the witch: the head is gone, and the last of the smoke is drawn in after it */",F('smoke.js')+"/* it has reached the witch: the head is gone, and the last of the smoke is drawn in after it */")
r("const bitStep=dt=>{moteStep(dt);warmStep();wispAir(dt);","const bitStep=dt=>{moteStep(dt);warmStep();wispAir(dt);smokeStep(dt);")
r("witch,demon,act,spot,puffMesh,gust,airStep,orb,wisp,wispIn,","witch,demon,act,spot,puffMesh,gust,airStep,orb,wisp,wispIn,smoke,")
r("const warmUp=[()=>wisp(true),","const warmUp=[()=>wisp(true),()=>{smoke(0,-9,0,0,0,0,.1,.3,0);return wisp(true)},")
# ---- the game: where they go berserk, what they do then, and what comes after
a,b=F('fear.js').split('//== in\n')
r("//DENS\n",a);r("//FEAR\n",b)
r("+(o.w.lit||0);o.heat.value+=","+(o.w.lit||0)+(o.fear&&!stun?.7:0);o.heat.value+=")
r("d.yaw=.8;d.g.visible=true;d.g.position.set(d.home.x,0,d.home.z);clearOf(d)}","d.yaw=.8;d.fear=0;d.caught=false;fogOff(d);d.g.visible=true;d.g.position.set(d.home.x,0,d.home.z);clearOf(d)}")
r("function hush(h){h.on=false;const d=h.d;h.d=null;if(!d)return;WILD.leave(d);d.g.visible=false;","function hush(h){h.on=false;const d=h.d;h.d=null;if(!d)return;WILD.leave(d);d.fear=0;d.caught=false;d.dark.value=0;fogOff(d);d.g.visible=false;")
r("if(room){guestStep(dt);stock(dt)}else{stir(dt);WILD.step(dt)}","HUG.step(dt);if(room){guestStep(dt);stock(dt)}else{fearStep(dt);stir(dt);WILD.step(dt);flowStep(dt)}")
r("function goOut(x=PORCH.x+1.35,z=PORCH.z,a=Math.PI/2){calm();empty();room=false;up=0;","function goOut(x=PORCH.x+1.35,z=PORCH.z,a=Math.PI/2){calm();empty();room=false;up=0;fearT=0;fearStep(0);")
# the bar is how much fear is on it, and every hit knocks some off. Calm ones can't be hurt
r("d.hp-=n;d.flash=.12;float(d.g.position.x,d.g.position.z,d.k.h,String(Math.round(n)),v?'#d9f77a':'#fff');wake(d);","d.hp-=n;d.flash=.12;float(d.g.position.x,d.g.position.z,d.k.h,String(Math.round(n)),v?'#d9f77a':'#fff');if(d.fear)knock(d,n);wake(d);")
r("gauge(x,y,w,Math.max(0,d.hp/d.max),d===target?'#ffb655':'#e4546a');","gauge(x,y,w,Math.max(0,d.hp/d.max),d===target?'#b99bff':'#8d6bd0');")
r("function nearest(r){let b=null,bd=r;for(const d of demons){if(d.dead||d.stun||!d.mad)continue;","function nearest(r,any){let b=null,bd=r;for(const d of demons){if(d.dead||d.stun||!d.mad&&!(any&&d.fear))continue;")
r("if(!target)target=nearest(RANGE);\n  if(!target){say('Tap a devil to lock on first.');","if(!target)target=nearest(RANGE,1);\n  if(!target){say('No berserk devil close enough.');")
r("    if(d.mind&&!d.mad&&!me.down){const s=dist2(p,P.position),R=d.r+.3;","    if(d.mind&&!d.mad&&!d.fear&&!me.down&&!HUG.with(d)){const s=dist2(p,P.position),R=d.r+.3;")
r("    if(!d.dash&&!d.hop&&!dg&&!me.down){const s=dist2(p,P.position),R=d.r+.3;","    if(!d.dash&&!d.hop&&!dg&&!me.down&&!HUG.with(d)){const s=dist2(p,P.position),R=d.r+.3;")
r("  for(let i=teles.length;i--;){const t=teles[i];t.t+=dt*","  fogStep(dt);\n  for(let i=teles.length;i--;){const t=teles[i];t.t+=dt*")
# ---- slash: the smoke comes off, and the devil stays
r("""  const n=PERK[d.kind].soot;for(let i=0;i<n;i++){const o=art.wisp();o.position.set(p.x,d.k.h*.5,p.z);
    wisps.push({o,t:-i*.05,a:i/n*6.283+now2,x:p.x,z:p.z,s:1})}
  for(let i=0;i<8;i++)puff(p.x,p.z,Math.sin(i*.785)*2,Math.cos(i*.785)*2);gone(d)}""","""  const n=PERK[d.kind].soot,fog=d.fog||[];d.fog=null;
  /* the ones that went round and round it let go and fly on from where they are */
  for(let i=0;i<n;i++){const q=fog[i];if(q){const t=.7*(1-Math.sqrt(Math.max(0,1-Math.min(1,q.r))));wisps.push({o:q.o,t,a:q.at-t*5,x:p.x,z:p.z,s:1});continue}
    const o=art.wisp();o.position.set(p.x,p.y+d.k.h*.5,p.z);wisps.push({o,t:-i*.05,a:i/n*6.283+now2,x:p.x,z:p.z,s:1})}
  float(p.x,p.z,d.k.h+.25,'+'+n+' wisps','#d8c6ff');freed(d)}""")
r("if(d.mind){/* left alone, it gets up where it is */d.home={x:p.x,z:p.z};const a=d.yaw;reset(d);d.yaw=a;WILD.calmed(d)}else reset(d)","if(d.mind){/* left alone, it gets up where it is, and the fear is still on it */d.home={x:p.x,z:p.z};const a=d.yaw,f=d.fear,c=d.caught;reset(d);d.yaw=a;d.fear=f;d.caught=c;WILD.calmed(d)}else reset(d)")
r("line('Slash for '+PERK[d.kind].soot+' wisps','#ffd391',y);if(!own)line('Circle to bind','#d8c6ff',y+20);","line('Slash to free it','#ffd391',y);if(!own)line('Circle to take it home','#d8c6ff',y+20);")
r("say('That one is already in your grimoire. Slash it for wisps.')","say('You already have one like that. Slash the smoke off to free it.')")
r("else say(own?'Slash straight through the devil.':'Slash straight through the devil, or draw a circle around it.')}","else say(own?'Slash straight through the smoke.':'Slash straight through the smoke, or draw a circle around it.')}")
r("say(d.k.n+' is bound! '+PERK[k].d+'.')","say(d.k.n+' comes with you! '+PERK[k].d+'.')")
r("/* rites on a stunned devil: slash to exorcise, circle to bind.","/* rites on a worn-out devil: slash to free it, circle to take it home.")
# ---- hugs
r("/* legs, arms, coat and hat. Only what is above her hips bobs, so her feet stay on the ground */",F('hug.js')+"/* legs, arms, coat and hat. Only what is above her hips bobs, so her feet stay on the ground */")
r("  hero.blink(dt)}\n","""  /* both arms around somebody, her head to one side, eyes shut */
  const hk=HUG.s.k,hs=HUG.s;hero.up.rotation.x=hs.bend*hk;hero.head.rotation.y=-.42*hs.side*hk;hero.hat.rotation.x=-.20-.34*hk;if(hk>0){hero.arms.forEach((a,i)=>{const q=i?1:-1;a.rotation.x+=(hs.arm-a.rotation.x)*hk;a.rotation.z+=(q*hs.wrap-a.rotation.z)*hk});hero.head.rotation.z+=(-.20*hs.side+hs.rock)*hk;hero.head.rotation.x-=hs.bend*.5*hk;hero.up.rotation.z+=hs.rock*hk;
    if(hs.lift>.02)hero.legs.forEach((l,i)=>{l.rotation.x+=Math.sin(now2*11+i*2.6)*.55*Math.min(1,hs.lift*5)*e})}
  hero.blink(dt);if(hk>.65&&hs.hat<.3)hero.skin.uniforms.uShift.value=.5}
""")
r("bob.position.y=dg?Math.sin(Math.min(dg.t/dg.dur,1)*Math.PI)*.25:0;","bob.position.y=dg?Math.sin(Math.min(dg.t/dg.dur,1)*Math.PI)*.25:HUG.s.lift;")
r("  if(me.cast>0||me.down||trip||climb){spd=0;mode=climb?'climb':'idle'}\n","  /* hugging somebody. The thumb ends it */\n  if(emb){if(dg||me.down||trip||climb||me.cast>0||HUG.enough(spd))HUG.stop();else[ix,iy,spd,mode]=HUG.steer()}\n  if(me.cast>0||me.down||trip||climb){spd=0;mode=climb?'climb':'idle'}\n")
r("const[x,y,z,a,s]=NOOK[k],o=pets[k]||(pets[k]=Object.assign(body(k),{kind:k,k:KINDS[k]}));o.g.scale.setScalar(s);","const[x,y,z,a,s]=NOOK[k],o=pets[k]||(pets[k]=Object.assign(body(k),{kind:k,k:KINDS[k]}));if(o.mind){WILD.undress(o);o.mind=o.limbs=null}o.hop=null;o.spot=[x,y,z];o.g.scale.setScalar(s);")
r("o.yaw=turn(o.yaw,near?Math.atan2(x,z):o.at,1-Math.exp(-4*dt));o.g.rotation.y=o.yaw;art.act(o,dt,now2,{calm:true});const w=Math.sin(now2*3+p.z)*.02;o.b.scale.set(1-w*.5,1+w,1-w*.5);","if(o.mind)WILD.undress(o);HUG.hop(o,dt);const mine=HUG.with(o);o.yaw=turn(o.yaw,near||mine?Math.atan2(x,z):o.at,1-Math.exp(-(mine?13:4)*dt));o.g.rotation.y=o.yaw;art.act(o,dt,now2,{calm:!(o.mind&&o.mind.mood),wind:o.mind&&o.mind.mood==='wind'?1:0});const w=Math.sin(now2*3+p.z)*.02;o.b.scale.set(1-w*.5,1+w,1-w*.5);if(o.mind)WILD.dress(o,dt);if(mine||o.hop)continue;")
r("  const p=pet.g.position;pet.cd=Math.max(0,pet.cd-dt);pet.t-=dt;\n","""  const p=pet.g.position;pet.cd=Math.max(0,pet.cd-dt);pet.t-=dt;if(pet.mind)WILD.undress(pet);
  /* hugging her */
  if(HUG.with(pet)){HUG.hop(pet,dt);pet.sq*=Math.exp(-16*dt);pet.g.rotation.y=pet.yaw=turn(pet.yaw,Math.atan2(P.position.x-p.x,P.position.z-p.z),1-Math.exp(-13*dt));const w=Math.sin(now2*3)*.02;pet.b.scale.set(1-w*.5,1+w,1-w*.5);pet.b.rotation.x=0;art.act(pet,dt,now2,{calm:!pet.mind.mood,wind:pet.mind.mood==='wind'?1:0});WILD.dress(pet,dt);return}
""")
r("  if(pet.kind==='brute'&&pet.cd<=0){guardM.visible=true;","  if(pet.mind)WILD.dress(pet,dt);\n  if(pet.kind==='brute'&&pet.cd<=0){guardM.visible=true;")
r("  }else if(pet.mode==='hold'){sq=pet.t>.3?1:0;if(pet.t<=0)pet.mode='follow'}","  }else if(pet.mode==='hold'){sq=pet.t>.3?1:0;const y=ground(p.x,p.z);if(p.y>y+.01)p.y=Math.max(y,p.y-4*dt);if(pet.t<=0)pet.mode='follow'}")
r("  if(pet){pet.g.visible=false;puff(pet.g.position.x,pet.g.position.z,0,0)}\n","  HUG.stop();if(pet){pet.g.visible=false;puff(pet.g.position.x,pet.g.position.z,0,0)}\n")
r("function calm(){target=null;","function calm(){HUG.stop();target=null;")
# ---- taps: a berserk one gets locked on to, a calm one gets a hug
r("""  let b=null,bd=1e9;for(const d of demons){if(d.dead||d.stun)continue;const p=d.g.position,[x,y]=onScreen(p.x,d.k.h*.5,p.z),[,top]=onScreen(p.x,d.k.h,p.z);
    const q=Math.hypot(e.clientX-x,e.clientY-y);if(q<Math.max(44,(y-top)*1.5)&&q<bd){bd=q;b=d}}
  if(b){if(dist2(b.g.position,P.position)>LEASH)say('Too far away to lock on.');else{target=b===target?null:b;tipEl.classList.add('gone')}}});""","""  let b=null,bd=1e9;for(const d of demons){if(d.dead||d.stun||!d.fear&&!d.mad)continue;const q=tapOn(d,e.clientX,e.clientY);if(q<bd){bd=q;b=d}}
  if(b){if(dist2(b.g.position,P.position)>LEASH)say('Too far away to lock on.');else{HUG.stop();target=b===target?null:b;tipEl.classList.add('gone')}}
  else HUG.tap(e.clientX,e.clientY)});""")
r("say('Tap a devil to lock on, then swipe to cast. Dodge out of the red.',5)}}","say('The calm devils like a hug. Just tap one.',5)}}")
r("ctx.globalAlpha=1;if(!room)WILD.draw(dt);","ctx.globalAlpha=1;WILD.draw(dt);")
# ---- the map: dark smoke where one has gone berserk. A tap on it marks the spot
r('<div id="land"><canvas id="ink"></canvas>','<div id="land"><canvas id="ink"></canvas><div id="fears" aria-hidden="true"></div>')
r("#cross{position:absolute;width:26px;height:26px;","#fears svg{position:absolute;width:23px;height:23px;margin:-12px 0 0 -11px;overflow:visible;pointer-events:none;animation:rise 1.9s ease-in-out infinite alternate;filter:drop-shadow(0 0 1.5px #f6e4ba)}#fears svg:nth-child(2n){animation-duration:2.3s}@keyframes rise{to{translate:0 -3px}}@media(prefers-reduced-motion:reduce){#fears svg{animation:none}}\n#cross{position:absolute;width:26px;height:26px;")
r("return null};\n  return{W,H,X,Y,draw,nameAt,","return null};\n  /* is there no name under a patch this big */\n  const bare=(x,y,q)=>LABEL.every(([t,a,b,s])=>Math.abs(x-a)>t.length*s*.25+q||Math.abs(y-b)>s*.36+q);\n  return{W,H,X,Y,draw,nameAt,bare,")
r("/* tap the map to put a cross on it, and tap the cross to take it away. A name takes you to that place */","""/* dark smoke over the places where one has gone berserk. It moves aside a little where a name would be under it */
function chartFear(){const l=Object.values(berserk).filter(Boolean),q=11*CHART.W/($('land').clientWidth||360);l.forEach((b,i)=>{const x=CHART.X(b.r),y=CHART.Y(b.f)-q*.6;b.on=[x,y];for(let n=0;n<240;n++){const r=q*.14*Math.floor((n+15)/16),a=n*.3927,X=x+Math.sin(a)*r,Y=y+Math.cos(a)*r;if(CHART.bare(X,Y,q*.8)&&!l.some((o,j)=>j<i&&Math.hypot(o.on[0]-X,o.on[1]-Y)<q*1.7)){b.on=[X,Y];break}}});
  $('fears').innerHTML=l.map(b=>`<svg viewBox="0 0 24 24" style="left:${(b.on[0]/CHART.W*100).toFixed(2)}%;top:${(b.on[1]/CHART.H*100).toFixed(2)}%"><use href="#wisp"/></svg>`).join('')}
/* tap the map to put a cross on it, and tap the cross to take it away. A name takes you to that place, and so does the smoke */""")
r("return TRAIL.clear();const n=CHART.nameAt(x,y);","return TRAIL.clear();for(const f of Object.values(berserk))if(f&&f.on&&Math.hypot(x-f.on[0],y-f.on[1])*b.width/CHART.W<17)return TRAIL.set(f.r,f.f,'the dark smoke');const n=CHART.nameAt(x,y);")
r("$('land').style.height=L+'px';mapStep();","$('land').style.height=L+'px';mapStep();chartFear();")
r("function goHome(x=.95,z=1.75,u=0,a=.75){calm();empty();","function goHome(x=.95,z=1.75,u=0,a=.75){calm();empty();fearT=0;fearStep(0);")
# her whole hat can tip back now, not only the tip of it. It looks the same as long as it sits
r("const all=clay().add(H,down).add(plain(hair),down).add(B,down.clone().multiply(hatAt)).add(crown,down.clone().multiply(hatAt)).add(band,down.clone().multiply(hatAt));","const all=clay().add(H,down).add(plain(hair),down),flat=new THREE.Matrix4(),felt=clay().add(B,flat).add(crown,flat).add(band,flat);")
r("w.hat=group(0,.345,-.02,w.tip);","w.hat=group(0,.345,-.02,M(felt),w.tip);")
r("const at=(o,m)=>clay().add(o,m),hatAt=new THREE.Matrix4().compose(new THREE.Vector3(0,1.325,-.02),new THREE.Quaternion().setFromEuler(new THREE.Euler(-.20,0,.09)),new THREE.Vector3(1,1,1)),down=","const down=")
# hair under the hat, now that you can see in when it tips back
r("{y:1.09,r:.300,rz:.255,z:-.058,c:HAIR},{y:1.38,r:.25,rz:.21,z:-.03}]","{y:1.09,r:.300,rz:.255,z:-.058,c:HAIR},{y:1.38,r:.25,rz:.21,z:-.03},{y:1.455,r:0,z:-.03,c:HAIR}]")
# ---- words
r("Weaken one, then draw a circle around it to bind it.","Wear out a berserk one, then draw a circle around it to take it home.")
r("Stun a devil, then draw a circle to bind it as a companion or slash to exorcise it for wisps.","Most devils out there are calm and like a hug. The ones covered in dark smoke have gone berserk and attack when you come close: wear one out, then slash the smoke off to free it, or draw a circle to take it home as a companion.")
r("  if(!told){told=1;say(","  if(!(told&1)){told|=1;say(")
r("let told=0;","/* a hint the first time only. 1: outside, 2: near a berserk one, 4: next to one at home */\nlet told=0;")
r("function fearStep(dt){if((fearT-=dt)>0)return;fearT=.5;","function fearStep(dt){if((fearT-=dt)>0)return;fearT=.5;if(!(told&2))for(const d of demons)if(d.fear&&!d.stun&&dist2(d.g.position,P.position)<12.5){told|=2;say('Dark smoke means it has gone berserk. Swipe to cast, roll out of the red.',5.5)}")
r("near=q<2.6&&Math.abs(p.y-P.position.y)<1.2;","near=q<2.6&&Math.abs(p.y-P.position.y)<1.2;if(near&&!emb&&!(told&4)){told|=4;say('Tap it for a hug.',4)}")
r("'Tap a place you want to go to.'","'Tap a place to go there, or follow the dark smoke.'")
