# the same game at every frame rate. Everything here either had a fixed share per frame, happened by chance per frame, or got
# coarse when frames were long. All of it is tuned so that nothing changes at 60 frames a second
# ---- long frames are taken in short steps
r("function update(dt){\n","""/* whole: how much time passed since the last picture. null means more steps follow, so the light and the scenery can wait */
function update(dt,whole=dt){
""")
r("  art.frame(dt,camT,P.position,target?target.g.position:null,DIST*(1+.14*zoom),zoom);\n","  if(whole===null)return;\n  art.frame(whole,camT,P.position,target?target.g.position:null,DIST*(1+.14*zoom),zoom);\n")
r("const dt=Math.min((now-last)/1000,.05);last=now;update(dt);drawPad(dt);","""const dt=Math.max(0,Math.min((now-last)/1000,.1));last=now;
  /* a phone that manages 30 pictures a second takes two steps for each, so it plays exactly like one that manages 60 */
  for(let n=stepsIn(dt),i=1;i<=n;i++)update(dt/n,i===n?dt:null);
  drawPad(dt);""")
r("let last=performance.now();\n","const stepsIn=dt=>Math.max(1,Math.ceil(dt*60-.35));\nlet last=performance.now();\n")
# ---- helpers: a share per 1/60 s, and things that happen so many times a second
r("/* ---------- movement ---------- */\n","""/* ---------- movement ---------- */
/* k is the share it closes in 1/60 s. Closes the same distance in the same time at any frame rate */
const share=(k,dt)=>1-Math.pow(1-k,dt*60);
""")
# ---- the roll: exactly as far at any frame rate. .952 is how long it always was at 60
r("  if(dg){dg.t+=dt;const u=Math.min(dg.t/dg.dur,1),sp=2*T.dodge/dg.dur*(1-u)+spd*u*.5;","  let far=0;\n  if(dg){const u0=dg.t/dg.dur;dg.t+=dt;const u=Math.min(dg.t/dg.dur,1),sp=2*T.dodge/dg.dur*(1-u)+spd*u*.5;\n    far=.952*T.dodge*(u-u0)*(2-u-u0)+spd*.5*((u*u-u0*u0)*dg.dur/2+Math.max(0,dg.t-dg.dur));")
r("    for(let n=Math.max(1,Math.ceil(vel.length()*dt/.16)),i=0;i<n;i++){P.position.x+=vel.x*dt/n;P.position.z+=vel.z*dt/n;block(P.position,.34)}","    const mx=far?rollX*far:vel.x*dt,mz=far?rollZ*far:vel.z*dt;for(let n=Math.max(1,Math.ceil(Math.hypot(mx,mz)/.16)),i=0;i<n;i++){P.position.x+=mx/n;P.position.z+=mz/n;block(P.position,.34)}")
r("    vel.set(dg.x*sp,0,dg.z*sp);roll.rotation.x","    rollX=dg.x;rollZ=dg.z;vel.set(dg.x*sp,0,dg.z*sp);roll.rotation.x")
r("const vel=new THREE.Vector3();let yaw=0,","const vel=new THREE.Vector3();let rollX=0,rollZ=0,yaw=0,")
# ---- dust
r("if(dustT<=0){dustT=.07;","if(dustT<=0){dustT+=.083;")
r("  for(const p of puffs){if(p.life<=0)continue;","  const drag=1-share(2/60,dt);for(const p of puffs){if(p.life<=0)continue;")
r("p.vx*=1-dt*2;p.vz*=1-dt*2;","p.vx*=drag;p.vz*=drag;")
# ---- fights. After a hit she can't be hurt for a moment. It was exactly as long as the wait between three quick bolts, so a hair decided whether two or three of them hurt
r("me.hp-=n;me.inv=.5;me.hit=1;","me.hp-=n;me.inv=.55;me.hit=1;")
# the Knives' cuts come just as quickly after each other, but there every one of them counts
r("function hurt(n){\n  if(dg||me.down||me.inv>0||busy())return;","function hurt(n,quick){\n  if(dg||me.down||me.inv>(quick?.1:0)||busy())return;")
r("hurt(h.dmg)}","hurt(h.dmg,h.quick)}")
r("strike(d.kind,'r',x,z,a,W,len+d.r,.09,dmg);yield .2;","strike(d.kind,'r',x,z,a,W,len+d.r,.09,dmg);hits[hits.length-1].quick=1;yield .2;")
r("if((me.sting-=dt)<=0){me.sting=.5;","if((me.sting-=dt)<=0){me.sting+=.5;")
r("if(d.burnT<=0){d.burnT=.8;","if(d.burnT<=0){d.burnT+=.8;")
r("  for(const d of demons){\n    if(d.mind)WILD.undress(d);","  const half=share(.5,dt);\n  for(const d of demons){\n    if(d.mind)WILD.undress(d);")
r("p.x+=(p.x-o.g.position.x)/s*(R-s)*.5;p.z+=(p.z-o.g.position.z)/s*(R-s)*.5","const k=(R-s)*half/s;p.x+=(p.x-o.g.position.x)*k;p.z+=(p.z-o.g.position.z)*k")
r("d.yaw=turn(d.yaw,a,.1);p.x+=Math.sin(a)*2.5*dt","d.yaw=turn(d.yaw,a,share(.1,dt));p.x+=Math.sin(a)*2.5*dt")
r("else d.yaw+=Math.sin(now2*.7+d.home.x)*.006}","else d.yaw+=Math.sin(now2*.7+d.home.x)*.36*dt}")
r("p.y+=(s.d.k.h*.55-p.y)*.1;if(Math.random()<.7)art.spark(","p.y+=(s.d.k.h*.55-p.y)*share(.1,dt);if(Math.random()<42*dt)art.spark(")
r("f=Math.min(1,dt*(5+m*60));","f=share(Math.min(1,(5+m*60)/60),dt);")
# ---- sparks: so many a second, not so many a picture
r("if(me.cast>0&&Math.random()<.5)art.spark(","if(me.cast>0&&Math.random()<30*dt)art.spark(")
r("d.burn-=dt;d.burnT-=dt;if(Math.random()<.7)","d.burn-=dt;d.burnT-=dt;if(Math.random()<42*dt)")
r("d.venom-=dt;if(Math.random()<.35)","d.venom-=dt;if(Math.random()<21*dt)")
r("if(!d.dead&&Math.random()<.5){const p=d.g.position;","if(!d.dead&&Math.random()<30*dt){const p=d.g.position;")
r("me.hp=Math.min(100,me.hp+3.75*dt);if(Math.random()<.5)","me.hp=Math.min(100,me.hp+3.75*dt);if(Math.random()<30*dt)")
r("  if(d.bye>0){if(Math.random()<.5)","  if(d.bye>0){if(Math.random()<30*dt)")
r("if(FX[o.kind])FX[o.kind](o,on&&!stun);","if(FX[o.kind])FX[o.kind](o,on&&!stun,dt);")
r("const FX={storm(o,on){if(on&&Math.random()<.5)","const FX={storm(o,on,dt){if(on&&Math.random()<30*dt)")
r("  boss(o,on){if(on&&Math.random()<.30)","  boss(o,on,dt){if(on&&Math.random()<18*dt)")
r("  fire(o,on){if(Math.random()<(on?.24:.03))","  fire(o,on,dt){if(Math.random()<(on?14.4:1.8)*dt)")
r("  dark(o,on){if(on&&Math.random()<.22)","  dark(o,on,dt){if(on&&Math.random()<13.2*dt)")
# ---- fingers: when it happened counts, not when the game got round to it
r("function feed(x,y){\n  const t=performance.now();pad.samples.push([t,x,y]);","""/* when the finger did it. While a picture takes long the news arrives late, and a good flick would look slow */
const when=e=>{const n=performance.now(),t=e.timeStamp;return t>n-400&&t<=n?t:n};
function feed(x,y,t){
  pad.samples.push([t,x,y]);""")
r("  feed(e.clientX,e.clientY);e.preventDefault();","  feed(e.clientX,e.clientY,when(e));e.preventDefault();")
r("if(e.pointerId===pad.id)feed(e.clientX,e.clientY)});","if(e.pointerId===pad.id)feed(e.clientX,e.clientY,when(e))});")
r("  feed(e.clientX,e.clientY);\n","  feed(e.clientX,e.clientY,when(e));\n")
r("const g={x:e.clientX,y:e.clientY,t:performance.now(),rite:","const g={x:e.clientX,y:e.clientY,t:when(e),rite:")
r("if(!g||g.done||performance.now()-g.t>450||inWheel(g.x,g.y))return;","if(!g||g.done||when(e)-g.t>450||inWheel(g.x,g.y))return;")
# ---- a circle drawn quickly while pictures are few leaves only a handful of points
r("function finishRite(g){\n  const d=g.rite,k=readRite(g.pts,d),","""/* a quick finger in a slow moment leaves only a few points. The curve through them is what was drawn, so a circle stays a circle */
function readShape(p,d){
  const k=readRite(p,d),n=p.length;if(k||n<4||n>8)return k;
  const o=[p[0]];for(let i=1;i<n;i++){const a=p[Math.max(0,i-2)],b=p[i-1],c=p[i],e=p[Math.min(n-1,i+1)];
    for(let j=1;j<=4;j++){const t=j/4,q=v=>b[v]+.5*t*(c[v]-a[v]+t*(2*a[v]-5*b[v]+4*c[v]-e[v]+t*(3*b[v]-a[v]-3*c[v]+e[v])));o.push([q(0),q(1)])}}
  return readRite(o,d)==='circle'?'circle':null}
function finishRite(g){
  const d=g.rite,k=readShape(g.pts,d),""")
