/* ================= fear =================
   What people are afraid of drifts out of the village like smoke, and each kind of devil soaks up its own. One that carries too much of it goes berserk:
   dark smoke all over it, and it goes for anybody who comes close. There is always one of each kind out there somewhere, off the roads and away from people.
   The calm ones can't be hurt, spells pass them by. Wear a berserk one out, slash the smoke off, and it is itself again. The smoke is what the wisps are */
/* the spot in its home that a berserk one keeps to: right and up from the village square */
const DENS={0:[-87.7,32.5], 1:[-107.2,51.2], 2:[-124.3,76.9], 3:[-111.3,-19.7], 4:[-144.8,-42.6], 8:[-184,-60], 9:[-180,8], 10:[-75.4,-47.7], 11:[-98,62], 12:[-171.3,48], 13:[-197,89], 14:[-72.9,98.5], 15:[-26.9,-99.4], 16:[-19.1,-68.2], 19:[34.4,-117.1], 20:[97.4,-124.5], 21:[148.4,-73.9], 22:[117.1,-42.6], 23:[97.7,-4.1], 24:[174.2,11.8], 25:[85.8,-55.9], 26:[186,-60], 27:[131.4,30.2], 28:[101.5,17], 29:[121.1,83.3], 30:[156.7,76.9], 31:[180.6,137.2], 32:[187.9,106.8], 33:[172.1,187.7], 34:[131.6,195.5], 35:[131.3,239.1], 36:[94.9,226.9], 37:[98.5,274.7], 38:[163.5,236.7], 39:[96,148], 40:[136,155], 41:[189,56], 42:[60,75], 43:[64.4,208.3], 44:[11,238], 45:[-17.1,183.3], 46:[26.1,172], 47:[-2,130.5], 48:[14.1,88], 49:[-24,92.7], 50:[-52.4,202.8], 51:[-53.7,282.6], 52:[54,127.4], 53:[62,178], 54:[-34.8,133.8], 55:[27.2,272.7], 56:[-21.9,246.9], 57:[-88,221], 58:[-120.4,215.7], 59:[-134.9,194.6], 60:[-131.8,155], 62:[-160.1,127.3], 63:[-161.8,156], 64:[-197.9,191.4], 65:[-134.2,271.1], 66:[-98.3,152.8], 67:[-186,246], 68:[-98.2,289.2], 69:[155.5,247.7]};
/* how near she can come before it goes for her */
const GOES=8;
const berserk={},quiet={},lastDen={};let fearT=0;
function fearStep(dt){if((fearT-=dt)>0)return;fearT=.5;for(const k in NATURE)if(!berserk[k]&&now2>=(quiet[k]||0))darken(k)}
/* another one has had too much: somewhere she isn't, and not where the last one was. The first Fire is an easy walk from home */
function darken(kind){if(kind==='boss'&&sv.bound.includes(kind))return;let best=null,bs=-1;for(const g of packs){if(!DENS[g.i]||g.on||g.kinds[0]!==kind||g.i===lastDen[kind]&&packs.some(o=>o!==g&&o.kinds[0]===kind&&DENS[o.i]))continue;const[r,f]=DENS[g.i],x=RT.x*r+F.x*f,z=RT.z*r+F.z*f;let far=90;for(const k in berserk)if(berserk[k])far=Math.min(far,Math.hypot(berserk[k].x-x,berserk[k].z-z));
    const s=(far<40?-2:0)+far/90+dice()*.8+(g.i===16&&!sv.bound.length&&lastDen.fire===undefined?3:0);if(s>bs){bs=s;best={g,x,z,r,f,kind}}}
  if(!best)return;const who=haunts.filter(h=>h.g===best.g);best.h=who[Math.floor(dice()*who.length)];best.h.back=0;berserk[kind]=best.g.fear=best;lastDen[kind]=best.g.i;chartFear()}
/* that one is over it. It takes a while until the next one has had too much. There is only one Death, and it needs a good while longer */
function eased(kind){const b=berserk[kind];if(!b)return;b.g.fear=null;berserk[kind]=null;quiet[kind]=now2+(kind==='boss'?420:60)+dice()*50;chartFear()}

/* the smoke on a devil: as many wisps as she'll get out of it, going round and round, and more smoke rising off its back */
function fogOn(d,from){d.fog=[];d.fogT=0;const n=Math.min(6,PERK[d.kind].soot),p=(from||d).g.position;for(let i=0;i<n;i++)d.fog.push({o:art.wisp(),a:i/n*6.283+dice()*.6,h:i*2.1+dice(),x:p.x,z:p.z,y:p.y,k:from?0:1})}
function fogOff(d){if(!d.fog)return;for(const q of d.fog)q.o.userData.fade=.001;d.fog=null}
function fogStep(dt){for(const d of demons){const on=d.fear>0&&!d.dead;d.dark.value+=((on?d.bye>0?0:d.stun?.4:d.caught?.8:1:0)-d.dark.value)*(1-Math.exp(-(on?3:4.5)*dt));
    if(!on||!d.g.visible||dist2(d.g.position,P.position)>30){fogOff(d);continue}if(!d.fog)fogOn(d);
    const p=d.g.position,h=d.k.h,low=d.low=(d.low||0)+((d.stun?1:0)-(d.low||0))*(1-Math.exp(-5*dt)),s=d.g.scale.x;
    d.fog.forEach((q,i)=>{q.k=Math.min(1,q.k+dt*1.7);const t=(now2+q.h)*(1+i*.07),a=q.a+now2*3,r=(d.r*1.02+.20+.07*Math.sin(t*1.7))*(1-.12*low)*s,y=(h*(.50+.40*Math.sin(t*1.25))*(1-.42*low)+.1)*s,u=q.k*q.k*(3-2*q.k);
      q.r=r;q.at=a;q.o.position.set(q.x+(p.x+Math.sin(a)*r-q.x)*u,q.y+(p.y-q.y)*u+y,q.z+(p.z+Math.cos(a)*r-q.z)*u)});
    if(d.bye>0)continue;d.fogT-=dt;while(d.fogT<=0){d.fogT+=d.stun?.19:.075;
      if(dice()<.24){const a=dice()*6.283;art.smoke(p.x+Math.sin(a)*d.r*.8,p.y+.12,p.z+Math.cos(a)*d.r*.8,Math.sin(a)*.75,-.25,Math.cos(a)*.75,.46+d.r*.36,1.5+dice()*.7,.55);continue}
      /* behind it, so its eyes stay clear */
      const b=d.r*(.30+dice()*.55),c=(dice()-.5)*d.r*2;art.smoke(p.x+F.x*b+RT.x*c,p.y+h*(.30+.66*dice())*(d.stun?.6:1),p.z+F.z*b+RT.z*c,RT.x*.22+(dice()-.5)*.3,.75+dice()*.6,RT.z*.22+(dice()-.5)*.3,.34+d.r*.46+dice()*.18,1.7+dice()*.8,d.stun?.5:.8)}}}
/* every hit knocks some of it off */
function knock(d,n){const p=d.g.position,a=Math.atan2(p.x-P.position.x,p.z-P.position.z);for(let i=0,k=Math.min(8,3+n/8|0);i<k;i++){const b=a+(dice()-.5)*2.1,v=1.5+dice()*2.3;art.smoke(p.x+Math.sin(b)*d.r*.7,p.y+d.k.h*(.35+dice()*.5),p.z+Math.cos(b)*d.r*.7,Math.sin(b)*v,.5+dice()*1.1,Math.cos(b)*v,.32+dice()*.26,.7+dice()*.5,.95)}}
/* the last of it comes off. The devil is still there, and it is itself again */
function freed(d){const p=d.g.position,a=d.yaw,q=d.sq;for(let i=0;i<12;i++){const b=i/12*6.283,v=1.4+dice()*1.6;art.smoke(p.x+Math.sin(b)*d.r*.6,p.y+d.k.h*(.2+dice()*.6),p.z+Math.cos(b)*d.r*.6,Math.sin(b)*v,.7+dice()*1.2,Math.cos(b)*v,.40+dice()*.3,.8+dice()*.6,.95)}
  d.home={x:p.x,z:p.z};reset(d);d.yaw=a;d.sq=q;if(d.mind)WILD.freed(d)}
/* people's fear on its way to the one that can't take any more of it: dark wisps that fly past her now and then, always towards it. Whoever follows them finds it */
const flow=[];let flowT=1;
function flowStep(dt){for(let i=flow.length;i--;){const w=flow[i];w.t+=dt;const u=w.t/w.T;if(u>=1||room){if(room)w.o.userData.fade=.55;flow.splice(i,1);continue}if(!w.f&&w.T-w.t<.5){w.f=1;w.o.userData.fade=.001}
    const l=w.v*w.t,s=w.s*(1-.45*u)+Math.sin(w.t*2.6+w.h*9)*.45;w.o.position.set(w.x+w.dx*l+w.dz*s,w.h+Math.sin(w.t*3.1+w.h*5)*.22+ground(w.x+w.dx*l,w.z+w.dz*l),w.z+w.dz*l-w.dx*s);
    if((w.p-=dt)<0){w.p+=.13;const p=w.o.position;art.smoke(p.x,p.y,p.z,w.dx*.9,.05,w.dz*.9,.30+dice()*.22,1.1+dice()*.6,.5)}}
  if(room||trip||(flowT-=dt)>0)return;let b=null,q=46;for(const k in berserk){const e=berserk[k];if(!e)continue;const d=e.h.d,p=d?d.g.position:e,l=Math.hypot(p.x-P.position.x,p.z-P.position.z);if(d&&(d.mad||d.stun)){flowT=1;return}if(l<q){q=l;b=p}}
  if(!b||q<11){flowT=.5;return}const u=(q-11)/35,x=(b.x-P.position.x)/q,z=(b.z-P.position.z)/q,v=6+dice()*1.6,l=Math.min(16,q+5.5);flowT=.55+.95*u+dice()*.3;
  flow.push({o:art.wisp(),t:0,T:l/v,v,dx:x,dz:z,x:P.position.x+vel.x*.9-x*6.5,z:P.position.z+vel.z*.9-z*6.5,s:(dice()<.5?-1:1)*(1.1+dice()*2.6),h:.95+dice()*.9,p:0})}

//== in
  /* ================= too much fear ================= */
  /* it runs about, lashes out at nothing, and in between it just stands there and shakes. It isn't angry. It is scared out of its mind */
  function*fury(d,m,g){const S=g.fear||g;for(;;){for(let i=0,n=1+(dice()*2.2|0);i<n;i++){let q=null;for(let j=0;j<8&&!q;j++){const a=dice()*6.283,l=rnd(1.2,3.4),x=S.x+SN(a)*l,z=S.z+CS(a)*l;if(free(x,z,d.r+.1)&&gapTo(at(d),{x,z})>1.2)q={x,z}}if(q)yield*go(d,q.x,q.z,m.N.run*.85,.4,2)}
      for(let i=0,n=1+(dice()*2|0);i<n;i++){m.aim=d.yaw+rnd(-1.8,1.8);m.mood='wind';yield rnd(.45,.8);m.mood=null;const p=at(d),[x,z]=ahead(d,.5);if(d.kind!=='dark')show(d.kind==='imp'||d.kind==='snake'||d.kind==='knife'?'cut':d.kind,'c',x,z,0,d.r+.55,d.r+.55,.1);for(let k=0;k<3;k++)puff(x,z,rnd(-1.4,1.4),rnd(-1.4,1.4));drop(x,.3,z,3,GRASS,1.8);knock(d,8);yield rnd(.25,.5)}
      yield*hold(d,POSE[d.kind].panic,rnd(1.3,2.6),.18)}}
  /* its friends don't know what to do. They keep away from it, and look over */
  function*worry(d,m,g){const e=g.fear&&g.fear.h.d;if(!e)return;const q=gapTo(at(d),at(e));if(q<5.5||gapTo(at(d),g.fear)<5.5){const o=exit_(d,g.fear,rnd(3,5));yield*go(d,o.x,o.z,m.N.run*.8,.5,4)}m.aim=way(at(d),at(e));peek(d,at(e),4);pose(d,d.kind==='hexer'?POSE.hexer.sneak:own(d,COWER[d.kind]));yield rnd(1.6,3.4);if(dice()<.5)mark(d,'?');yield rnd(.4,1)}
  /* the smoke is off. Where was it? What happened? Oh. It's you */
  function*thanks(d){const m=d.mind,H=her(),K=POSE[d.kind];m.aim=way(at(d),H);peek(d,H,9);yield*hold(d,K.shake||shudder,.75,.1);yield*hold(d,null,.35);mark(d,'?');yield .75;m.aim=way(at(d),H);mark(d,'heart');yield .3;
    let near=false;for(let t=0;t<3.4&&!me.down&&!trip&&!trouble(at(d),14);t+=m.dt){const q=gapTo(at(d),H);if(q>9)break;if(q<d.r+.95){near=true;break}send(d,H.x,H.z,m.N.walk*1.9,d.r+.7);yield 0}m.go=null;m.aim=way(at(d),H);
    /* the ones that are like that hug her right away. The others say it in their own way */
    if(near&&HUGGERS[d.kind]&&HUG.from(d)){while(HUG.with(d))yield 0}else yield*hold(d,K.thanks,1.9);
    yield .3;yield*goBack(d)}
  const HUGGERS={fire:1,imp:1,hexer:1,brute:1};
  /* home, to its friends. They have been worried */
  function*goBack(d){const m=d.mind,g=m.g;pose(d,null);m.aim=null;if(gapTo(at(d),g)>g.R*.6)yield*go(d,g.x+rnd(-2,2),g.z+rnd(-2,2),m.N.walk*1.5,1,24);const o=others(d).filter(e=>!e.mind.busy&&!e.fear).sort((a,b)=>gapTo(at(a),at(d))-gapTo(at(b),at(d)))[0];if(!o)return;if(gapTo(at(o),at(d))>2.4)yield*go(d,at(o).x,at(o).z,m.N.walk*1.5,o.r+d.r+.5,8);m.aim=way(at(d),at(o));peek(d,at(o),2);peek(o,at(d),2);mark(o,'heart');yield .7;mark(d,'heart');yield .8}
  function freed_(d){const h=d.mind.h;h.friend=true;if(berserk[d.kind]&&berserk[d.kind].h===h)eased(d.kind);d.mind.was=false;start(d,thanks(d),3)}
  /* it doesn't forget who helped it */
  function*greet(d){const m=d.mind,H=her();peek(d,H,9);m.aim=way(at(d),H);mark(d,'heart');pose(d,d.kind==='imp'?POSE.imp.wag:null);yield .4;pose(d,null);for(let t=0;t<5;t+=m.dt){const q=gapTo(at(d),H);if(q<1.6||gapTo(at(d),m.g)>m.g.R+8)break;send(d,H.x,H.z,q>3.5?m.N.run*.8:m.N.walk*1.6,1.35);yield 0}m.go=null;m.aim=way(at(d),H);yield*hold(d,POSE[d.kind].thanks,1.9)}
  /* she wants to hug it: it comes to her. The shy ones need a moment */
  function*invited(d){const m=d.mind,H=her(),shy=SHY[d.kind]||0;m.go=null;peek(d,H,12);m.aim=way(at(d),H);pose(d,null);yield .12+shy;if(shy)mark(d,'heart');while(HUG.with(d)&&!HUG.on()){const q=gapTo(at(d),H);m.aim=way(at(d),H);if(q>d.r+.62)send(d,H.x,H.z,q>4?m.N.run*.7:m.N.walk*(shy?1.2:1.7),d.r+.5);else m.go=null;yield 0}m.go=null;while(HUG.with(d))yield 0;pose(d,null);yield .35;yield*hold(d,POSE[d.kind].thanks,1.5);yield*goBack(d)}
  const SHY={dark:.9,boss:.8,spider:.7,snake:.5,storm:.35,knife:.2,brute:.3};
  function invite(d){if(d.mind.play)stop(d.mind.g);if(d.mind.deaf>=1)mark(d,'!');start(d,invited(d),3)}
  /* ---- the ones at home and the one that comes along can hold a pose too ---- */
  function wear(o){if(!o.mind){limbsOf(o);o.mind={pose:null,pt:9,pd:.3,idle:false,eye:null,ey:0,ex:0,deaf:0,air:0,flame:0,v:0,leap:null,N:NATURE[o.kind]||NATURE.brute}}return o.mind}
  const shudder=(s,t)=>{const k=Math.max(0,1-t/.75);s('up',0,SN(t*42)*.10*k,0);s('head',0,SN(t*42+1)*.16*k,-SN(t*42+.7)*.18*k);return 1};
