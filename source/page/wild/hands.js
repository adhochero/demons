/* ================= both hands out =================
   When she binds a devil or calls one she turns to it and holds both arms out, so you can see that it's her doing it.
   o: what she's turning to, t: for how much longer, k: how much of it shows */
const HANDS={o:null,t:0,k:0,
  at(o,t){HANDS.o=o;HANDS.t=Math.max(HANDS.t,t)},
  step(dt){const on=HANDS.t>0&&!!HANDS.o&&!dg&&!me.down&&!trip&&!climb&&!emb&&!TALK.talks()&&!(me.cast>0);HANDS.t=Math.max(0,HANDS.t-dt);
    HANDS.k+=((on?1:0)-HANDS.k)*(1-Math.exp(-(on?14:7)*dt));if(HANDS.k<.003)HANDS.k=0;if(!on)return;
    const p=P.position,q=HANDS.o.g.position,x=q.x-p.x,z=q.z-p.z,l=Math.hypot(x,z);
    /* in the middle of a fight, or when she's running, only her arms do it */
    if(l>.2&&!(target&&target.mad)&&Math.hypot(vel.x,vel.z)<1.2)yaw=turn(yaw,Math.atan2(x,z),1-Math.exp(-15*dt));
    /* and something goes over there from her hands */
    if(Math.random()<34*dt*HANDS.k){const u=.18+Math.random()*.8,w=(Math.random()-.5)*.34*(1-u*.4);art.spark(p.x+x*u-z/(l||1)*w,p.y+1.0-.55*u+(Math.random()-.5)*.2,p.z+z*u+x/(l||1)*w,Math.random()<.5?0xcdb4ff:0x9d7bf5,1,1.1,.05)}},
  /* straight out in front of her, and a little shaky, because it takes some doing */
  pose(){const K=HANDS.k;if(!K)return;const w=Math.sin(now2*31)*.028;hero.up.rotation.x-=.09*K;hero.head.rotation.x+=.05*K;hero.hat.rotation.x-=.07*K;
    hero.arms.forEach((a,i)=>{const q=i?1:-1;a.rotation.x+=(-1.52+w*q-a.rotation.x)*K;a.rotation.z+=(q*.20-a.rotation.z)*K})}};

/* ================= calling one from the grimoire =================
   The book closes first, so you can see it happen: a ring on the ground next to her, and there it comes.
   k: who, t: how long until then, o: who is just coming, u: how far along the ring is */
const CALL={k:null,t:0,o:null,u:0,ring:null,
  /* the book may still be open. It's closed when this starts */
  from(k){CALL.k=k;CALL.t=.30},
  step(dt){
    if(CALL.k&&book.hidden&&(trip||(CALL.t-=dt)<=0)){const k=CALL.k;CALL.k=null;if(owns(k)){summon(k);if(pet&&pet.kind===k&&!trip){pet.grow=-1.25;pet.g.visible=false;CALL.o=pet;CALL.u=0;HANDS.at(pet,1.05)}}}
    const o=CALL.o;if(!o){if(CALL.ring)CALL.ring.visible=false;return}
    if(o!==pet||trip||me.down){CALL.o=null;o.g.visible=o===pet;if(o===pet&&o.grow<1)o.grow=Math.max(o.grow,.01);return}
    const R=CALL.ring||(CALL.ring=art.bindRing(),scene.add(CALL.ring),CALL.ring),p=o.g.position,b=CALL.u;CALL.u+=dt/1.15;const u=CALL.u;o.g.visible=o.grow>-.02;
    if(b<.32&&u>=.32)for(let i=0;i<10;i++){const a=i*.628,q=o.k.r*.7;art.spark(p.x+Math.sin(a)*q,p.y+.25,p.z+Math.cos(a)*q,i%2?0xcdb4ff:0xffe2a0,2,2.4,.07)}
    if(Math.random()<26*dt&&u<.8){const a=Math.random()*6.283,q=o.k.r+.5;art.spark(p.x+Math.sin(a)*q,p.y+.1,p.z+Math.cos(a)*q,0x9d7bf5,1,1.5,.055)}
    /* it opens quickly, stays for a moment, and closes under it */
    const g=u<.26?1-(1-u/.26)**3:u<.62?1:Math.max(0,1-((u-.62)/.38)**2),r=(o.k.r*1.15+.62)*g;R.visible=u<1&&!!g;R.position.set(p.x,p.y+.05,p.z);R.scale.set(Math.max(.01,r),1,Math.max(.01,r));R.rotation.y=now2*2.6;
    if(u>=1){R.visible=false;CALL.o=null}}};

/* ================= sweat =================
   When she has been running for a while with no breath left, drops fly off her. t: how long she has been at it */
const SWEAT={t:0,n:0,s:1,l:[],
  step(dt,on){SWEAT.t=on?SWEAT.t+dt:Math.max(0,SWEAT.t-dt*3);
    if(on&&SWEAT.t>1.8){SWEAT.n-=dt;while(SWEAT.n<=0){SWEAT.n+=.13+Math.random()*.08;SWEAT.s*=-1;const p=P.position,s=SWEAT.s,b=.7+Math.random()*.6;SWEAT.l.push({x:p.x+RT.x*s*.25,y:p.y+1.12+Math.random()*.22,z:p.z+RT.z*s*.25,vx:RT.x*s*b-vel.x*.10,vy:1.7+Math.random()*.9,vz:RT.z*s*b-vel.z*.10,t:0,r:.8+Math.random()*.45})}}
    for(let i=SWEAT.l.length-1;i>=0;i--){const q=SWEAT.l[i];q.t+=dt;q.vy-=7.5*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;if(q.t>.62)SWEAT.l.splice(i,1)}},
  draw(){if(!SWEAT.l.length)return;ctx.save();ctx.lineJoin='round';for(const q of SWEAT.l){const[x,y]=onScreen(q.x,q.y,q.z),[a,b]=onScreen(q.x+q.vx*.06,q.y+q.vy*.06,q.z+q.vz*.06),[,y1]=onScreen(q.x,q.y+1,q.z),m=Math.abs(y1-y)/62*q.r*Math.min(1,q.t*14)*Math.min(1,(.62-q.t)*7);if(m<=.05)continue;
      ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(b-y,a-x)+Math.PI/2);ctx.scale(m,m);ctx.beginPath();ctx.moveTo(0,8.2);ctx.quadraticCurveTo(3.9,2.2,3.7,-.7);ctx.arc(0,-.7,3.7,0,Math.PI,true);ctx.quadraticCurveTo(-3.9,2.2,0,8.2);ctx.closePath();ctx.lineWidth=2.6;ctx.strokeStyle='#2c4a78';ctx.stroke();ctx.fillStyle='#aee3ff';ctx.fill();ctx.beginPath();ctx.ellipse(-1.2,-1.6,.95,1.5,.5,0,6.3);ctx.fillStyle='#fff';ctx.fill();ctx.restore()}ctx.restore()}};

/* Fire is glad to be hugged. It's also on fire */
function singe(o){const p=P.position,q=o.g.position,x=(p.x+q.x)/2,z=(p.z+q.z)/2,n=Math.min(4,me.hp-5);if(n>0){me.hp-=n;float(p.x,p.z,2.0,'-'+Math.round(n),'#ff9d5c')}me.hit=Math.max(me.hit,.8);
  for(let i=0;i<9;i++)art.spark(x+(Math.random()-.5)*.5,p.y+.7+Math.random()*.9,z+(Math.random()-.5)*.5,[0xff7a2a,0xffb347,0xffe08a][i%3],1,2.1,.075)}
