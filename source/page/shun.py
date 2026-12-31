# people and animals get out of the way of a fight. Where a hit is about to land and which way is out: wild/shun.js
r("/* ================= the animals =================\n",open(ROOT+'/page/wild/shun.js').read()+"/* ================= the animals =================\n")
r("HUG.step(dt);TALK.step(dt);TUTOR.step(dt);","SHUN.step();HUG.step(dt);TALK.step(dt);TUTOR.step(dt);")
# ---- the animals. First out of whatever is about to hit, then well away from the one that rages, and there they wait until it's over. The sheep that follow her come back by themselves
r("  /* one of them, one step of time */\n  function live(b,dt,hs){","""  const RUN={sheep:5,hen:4.2,goose:3.8,duck:2.4},FAR={sheep:8.5,goose:6.5,hen:6.5,duck:5};
  function hides_(b,dt){b.esc=Math.max(0,(b.esc||0)-dt);if(b.k==='cat'||!SHUN.on)return false;const s=SIZE[b.k],D=FAR[b.k],n=SHUN.near(b.x,b.z);if(!n||n.q>D+6)return false;
    const go=(x,z,t)=>{b.nodT=b.lieT=b.dipT=b.hissT=b.lookT=0;b.to={x,z,v:RUN[b.k]*some(.9,1.1),near:.15};b.esc=t;if(b.k!=='sheep')b.flap=Math.max(b.flap,.8)};
    if(SHUN.risk(b.x,b.z,s+.45)>0){if(!b.esc||!b.to||SHUN.risk(b.to.x,b.to.z,s+.5)>0){const q=SHUN.out(b.x,b.z,s+.8,(x,z)=>clear(b,x,z));if(q)go(q.x,q.z,.25)}return true}
    if(n.q<D){if(!b.esc){const a=Math.atan2(b.x-n.x,b.z-n.z);for(const e of[0,.4,-.4,.8,-.8,1.2,-1.2,1.6,-1.6]){const l=D-n.q+some(1,2.4),x=b.x+S(a+e)*l,z=b.z+C(a+e)*l;if(SHUN.risk(x,z,s+.5)<=0&&clear(b,x,z)){go(x,z,.8);break}}}return true}
    /* far enough. It doesn't go any closer, and keeps an eye on it */
    if(b.to&&Math.hypot(b.to.x-n.x,b.to.z-n.z)-n.d.r<Math.min(n.q,D)-.3)b.to=null;
    if(!b.to){const a=turn_(b,n.x,n.z);b.nodT=b.lieT=0;if(Math.abs(a)>.5)b.yaw+=a*(1-Math.exp(-2.5*dt));b.lookT=lim(a,-1,1)}return true}
  /* one of them, one step of time */
  function live(b,dt,hs){""")
r("    if(!b.gen)b.gen=DO[b.k](b);\n    if((b.fear-=dt)<=0){","    if(!b.gen)b.gen=DO[b.k](b);const off=hides_(b,dt);\n    if(off)b.fear=Math.max(0,b.fear-dt);else if((b.fear-=dt)<=0){")
r("    if(b.hissT&&b.fear<=0){b.to=null;","    if(off);else if(b.hissT&&b.fear<=0){b.to=null;")
r("b.yaw+=e*(1-Math.exp(-(b.k==='duck'?2.6:b.to.v>2?11:6)*dt))","b.yaw+=e*(1-Math.exp(-(b.k==='duck'?2.6:b.esc>0?20:b.to.v>2?11:6)*dt))")
r("b.v=glide(b.v,v,b.k==='duck'?1.8:9,dt);","b.v=glide(b.v,v,b.k==='duck'?(b.esc>0?4:1.8):b.esc>0?15:9,dt);")
# ---- the people of the village. When it's close they run, and they don't go back before it's over
r("tools:{move,turnTo},","tools:{move,turnTo,sight},")
r("    const d=threat(p);\n","    const d=threat(p),out_=p.talk?null:SHUN.person(p,dt),eye_=SHUN.on&&(out_||p.run&&!d)?SHUN.near(p.x,p.z):null,to_=eye_?Math.atan2(eye_.x-p.x,eye_.z-p.z):0,watch=()=>{p.look+=(lim(wrap(to_-p.yaw),-1.1,1.1)-p.look)*(1-Math.exp(-9*dt))};\n")
r("    if(d){if(!p.run){p.run={t:0,a:null};p.path=null;p.wave=0}const r=p.run;","    if(out_){if(!p.run){p.run={t:0,a:null};p.path=null;p.wave=0}p.run.own=true;p.scare=Math.min(1,p.scare+dt*6);if(out_.a!==null){go=out_.a;want=out_.v}turnTo(p,want?go:to_,14,dt);watch()}\n    else if(d){if(!p.run){p.run={t:0,a:null};p.path=null;p.wave=0}const r=p.run;")
r("    else if(p.run){/* gone.","    else if(p.run&&eye_&&eye_.q<15){/* far enough, but it isn't over. They stay there and don't take their eyes off it */p.scare=Math.max(.3,p.scare-dt*.3);turnTo(p,to_,5,dt);watch()}\n    else if(p.run){/* gone.")
# ---- whoever is with her in the story
r("    const e=p.eye,toIt=e?","    /* a hit is about to land right there: out of it first, whatever the story wants */\n    const x_=p.talk||p.sits||p.stab?null:SHUN.person(p,dt);p.shy=x_?1:Math.max(0,(p.shy||0)-dt*1.4);if(x_){go=x_.a;want=x_.a===null?0:x_.v;p.jam=0}\n    const e=p.eye,toIt=e?")
a="p.wear=W=>{if(p.fear>.02){W.mood='scared';W.hx-=.10*p.fear;W.ux-=.08*p.fear;W.lx=lerp(W.lx,-2.45,p.fear);W.lz=lerp(W.lz,-.35+.12*S(now2*17),p.fear);if(kind!=='hunter')W.rx=lerp(W.rx,-1.0,p.fear);W.y+=.010*p.fear*A(S(now2*31))}"
r(a,"p.wear=W=>{const q=Math.max(p.fear,p.shy||0);"+a[len("p.wear=W=>{"):].replace("p.fear","q"))
# ---- and whoever is only there for one scene, like the village at her door. They go back to where they stood once it's safe there
a="if(p.panic>0){W.mood='scared';W.ux=.06;W.lx=lerp(W.lx,-2.5,p.panic);W.lz=lerp(W.lz,-.35+.12*Math.sin(now2*17+p.i),p.panic);if(!mob)W.rx=lerp(W.rx,-2.2,p.panic)}"
r(a,"{const q=Math.max(p.panic,p.shy||0);"+a.replace("p.panic","q")+"}")
r("if(p.asleep||!p.o.g.visible)continue;p.since+=dt;p.wave=Math.max(0,p.wave-dt);if(p.to){","""if(p.asleep||!p.o.g.visible)continue;p.since+=dt;p.wave=Math.max(0,p.wave-dt);
   const go=(a,v,k)=>{p.yaw=turn(p.yaw,a,1-Math.exp(-k*dt));p.v+=(v-p.v)*(1-Math.exp(-9*dt));if(p.v>.02)TOWN.tools.move(p,a,p.v,dt);TOWN.pose(p,dt)},x_=p.y!==null||p.bare||p.nave||p.talk?null:SHUN.person(p,dt,2.2);p.shy=x_?1:Math.max(0,(p.shy||0)-dt*1.4);
   if(x_){if(!p.post)p.post=p.to?{...p.to}:{x:p.x,z:p.z,face:p.face};p.to=p.then=null;if(x_.a===null){const n=SHUN.near(p.x,p.z);if(n)p.yaw=turn(p.yaw,Math.atan2(n.x-p.x,n.z-p.z),1-Math.exp(-8*dt));p.v*=Math.exp(-12*dt);TOWN.pose(p,dt)}else go(x_.a,x_.v,14);continue}
   if(p.post&&p.to)p.post=null;
   if(p.post){const b=p.post,l=Math.hypot(b.x-p.x,b.z-p.z),n=SHUN.on?SHUN.near(b.x,b.z):null;if(l<.15){p.face=b.a!==undefined?b.a:b.face;p.post=null}else if(!n||n.q>4&&SHUN.risk(b.x,b.z,1.4,2.2)<=0){go(Math.atan2(b.x-p.x,b.z-p.z),Math.min(2.8,.4+l*4),9);continue}else p.face=Math.atan2(n.x-p.x,n.z-p.z)}
   if(p.to){""")
# ---- the storm devils that trot along at the end of the line, too
r("for(;;){const q=h.goal?{x:h.goal.x,","for(;;){if(SHUN.on){const w=SHUN.risk(p.x,p.z,.9)>0?SHUN.out(p.x,p.z,1.2,(x,z)=>TOWN.tools.sight(p.x,p.z,x,z,.4)):null,f=SHUN.near(p.x,p.z);if(w){WILD.do.send(d,w.x,w.z,5,.3);yield .1;continue}if(f&&f.q<14){m.go=null;m.aim=way(p,f);yield 0;continue}}const q=h.goal?{x:h.goal.x,")
