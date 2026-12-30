/* ================= fear =================
   The village has been scared for so long that its fear has soaked into nearly everything out there. A devil that carries too much of it goes berserk: dark smoke all over it,
   and it goes for anybody who comes close. At the beginning that's most of them. But they don't like the roads, and whoever stays on one can walk right past them.
   Wear one out, slash the smoke off, and it is itself again, and stays that way. And once people stop being afraid of something, all of that kind calm down.
   The calm ones can't be hurt, spells pass them by. The smoke is what the wisps are */
/* the spots in their home that berserk ones keep to: right and up from the village square. The first one is for the worst of them. page/dens.py finds them: off the roads, but in sight of them wherever that works */
const DENS={0:[[-88.2,22.4],[-85.7,24.3],[-90.7,24.3]], 1:[[-111.7,46.3]], 2:[[-128,71],[-126.8,68],[-129.8,74]], 3:[[-118.8,-1.6]], 4:[[-156.4,-27.8],[-154.1,-25.5]], 8:[[-184,-60]], 9:[[-180.5,8.1]], 10:[[-76,-50]], 11:[[-95.6,64.4]], 12:[[-172,48]], 13:[[-197.6,89.6],[-194.4,89.2]], 14:[[-71,101]], 15:[[-25,-80.6],[-25,-77.4]], 16:[[-27.3,-53.3],[-25.4,-50.8]], 19:[[42,-118.2]], 20:[[98.4,-116.2],[100,-113.4],[95.6,-117.8]], 21:[[141.4,-73]], 22:[[121,-22.4],[117.8,-22]], 23:[[94,-13.6]], 24:[[165.2,10.2],[167.7,8.3],[166.4,13.2]], 25:[[85.6,-56.4]], 26:[[186,-60],[189.2,-60.4]], 27:[[151.4,40.8],[149.5,43.3]], 28:[[83.7,32.9],[86.2,34.8]], 29:[[122.8,72.6],[121.2,69.8],[125.3,74.5],[119.6,72.6],[122.4,75.8]], 30:[[154.8,86.8],[158,86.4]], 31:[[175,130.2],[178.2,129.8],[172,129]], 32:[[193.1,110.9]], 33:[[166.4,183.8]], 34:[[144.6,209],[141.8,210.6]], 35:[[122.2,257.8],[119.4,256.2]], 36:[[94,232],[95.9,229.5]], 37:[[100.1,275.1]], 38:[[164,235]], 39:[[96.1,148.1]], 40:[[136,155]], 41:[[190.2,56.6],[193.4,56.2]], 42:[[60.2,75.2],[58.3,77.7]], 43:[[59.7,217.7],[60.1,214.5]], 44:[[12.1,229.1],[14.4,231.4],[15.2,228.3]], 45:[[1.8,189.4],[3.4,186.6],[-0.1,191.9]], 46:[[19,168],[19.4,164.8]], 47:[[6,126.8],[5.2,123.7],[5.6,130],[2.9,127.6]], 48:[[7.8,94.8]], 49:[[-14.9,83.9]], 50:[[-53,211.4]], 51:[[-52.2,282.8]], 52:[[53.6,122.2],[51.7,124.7],[55.9,124.5]], 53:[[62,178],[62.4,174.8]], 54:[[-35,135]], 55:[[27.2,273.6],[26.8,276.8],[28.8,270.8]], 56:[[-22.9,249.1],[-22.5,245.9]], 57:[[-89.9,227.1]], 58:[[-133.2,235],[-135.5,232.7],[-130,234.6]], 59:[[-136.9,186.3]], 60:[[-112.6,155.8]], 62:[[-159.2,113.6],[-158,110.6]], 63:[[-180.8,156.8],[-179.2,159.6]], 64:[[-176.4,191],[-176.4,187.8]], 65:[[-134.4,270.6]], 66:[[-90.2,146.8]], 67:[[-187,248]], 68:[[-98.8,287.6],[-97.2,284.8]], 69:[[155.5,247.7]]};
/* homes far out, where nobody ever goes. None of it has reached them. And the one next to Death (38), so that one really is alone */
const QUIET=new Set([8,13,26,33,35,37,38,41,43,45,50,55,64]);
/* how near she can come before it goes for her. They don't like the roads: whoever stays on one is left alone, unless she all but runs into one */
const GOES=8,PASSES=2.4,/* two steps next to it still count: nobody walks in the middle all the time, and everybody cuts a corner */onRoad=()=>{const{x,z}=P.position;if(art.pathAt(x,z)<.9)return true;for(let i=0;i<8;i++)if(art.pathAt(x+Math.sin(i*.785)*1.5,z+Math.cos(i*.785)*1.5)<.9)return true;return false};
/* every home where they are berserk. The key is its number in HOMES. h: the worst of them, x, z, r, f: where, told, seen: does she know about it */
const berserk={},SEEN=new Set();let fearT=0;
/* what nobody is afraid of any more. If she has let the first one go, there's still one out there that hasn't noticed yet, so she can have a Spider after all */
const over=g=>g.kinds[0]==='spider'&&MILL.state()>3&&(g.i!==1||owns('spider'));
/* how many of those in there still have too much of it */
const restless=g=>!TUTOR.on&&!!DENS[g.i]&&!QUIET.has(g.i)&&!over(g),ragers=g=>restless(g)?g.who.filter(h=>!h.free):[];
function fearStep(dt){if((fearT-=dt)>0)return;fearT=.5;for(const g of packs)moodOf(g)}
/* what it's like at one of their homes right now */
function moodOf(g){const l=ragers(g),b=g.fear;if(b&&b.guest)return;
  if(!l.length){if(b){g.fear=null;delete berserk[g.i];for(const h of g.who){const d=h.d;if(d&&d.fear&&!d.stun&&!d.vow)WILD.relieve(d)}chartFear();WORRY.calmed(g.i)}return}
  if(!b){const[r,f]=MILL.den(g)||DENS[g.i][0];g.fear=berserk[g.i]={g,h:l[0],x:RT.x*r+F.x*f,z:RT.z*r+F.z*f,r,f,kind:g.kinds[0],told:false,seen:SEEN.has(g.i)};chartFear()}
  else if(!l.includes(b.h))b.h=l[0]}
/* where in there it rages */
const denOf=h=>{const g=h.g,l=DENS[g.i],b=g.fear,n=b&&b.h===h?0:Math.max(1,g.who.indexOf(h)),q=n&&l&&(l[n]||l[l.length-1]);return q?{x:RT.x*q[0]+F.x*q[1],z:RT.z*q[0]+F.z*q[1]}:{x:b.x,z:b.z}};
/* this one is over it, and that's remembered: 32 times the number of its home, plus a bit for each of them */
function eased(h){if(h.free||h.g.i<0)return;h.free=true;const i=h.g.i,l=sv.free.filter(n=>n>>5!==i);let m=0;h.g.who.forEach((o,j)=>{if(o.free)m|=1<<j});l.push(i*32+m);sv.free=l;moodOf(h.g)}

/* the smoke on a devil: as many wisps as she'll get out of it, going round and round, and more smoke rising off its back */
function fogOn(d,from){d.fog=[];d.fogT=0;const n=d.easy?2:Math.min(5,PERK[d.kind].soot),p=(from||d).g.position;for(let i=0;i<n;i++)d.fog.push({o:art.wisp(),a:i/n*6.283+dice()*.6,h:i*2.1+dice(),x:p.x,z:p.z,y:p.y,k:from?0:1})}
function fogOff(d){if(!d.fog)return;for(const q of d.fog)q.o.userData.fade=.001;d.fog=null}
function fogStep(dt){for(const d of demons){if(d.ash!==undefined)continue;const on=d.fear>0&&!d.dead;d.dark.value+=((on?d.bye>0?0:d.stun?.75:d.easy?.85:1:0)-d.dark.value)*(1-Math.exp(-(on?3:4.5)*dt));
    if(!on||!d.g.visible||dist2(d.g.position,P.position)>(d.easy?18:26)){fogOff(d);continue}if(!d.fog)fogOn(d);
    const p=d.g.position,h=d.k.h,low=d.low=(d.low||0)+((d.stun?1:0)-(d.low||0))*(1-Math.exp(-5*dt)),s=d.g.scale.x;
    d.fog.forEach((q,i)=>{q.k=Math.min(1,q.k+dt*1.7);const t=(now2+q.h)*(1+i*.07),a=q.a+now2*3,r=(d.r*1.02+.20+.07*Math.sin(t*1.7))*(1-.12*low)*s,y=(h*(.50+.40*Math.sin(t*1.25))*(1-.42*low)+.1)*s,u=q.k*q.k*(3-2*q.k);
      q.r=r;q.at=a;q.o.position.set(q.x+(p.x+Math.sin(a)*r-q.x)*u,q.y+(p.y-q.y)*u+y,q.z+(p.z+Math.cos(a)*r-q.z)*u)});
    if(d.bye>0)continue;d.fogT-=dt;while(d.fogT<=0){d.fogT+=d.stun?.11:d.easy&&!d.mad?.15:.075;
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
  if(room||trip||(flowT-=dt)>0)return;let b=null,q=46;for(const k in berserk){const e=berserk[k];if(!e.told)continue;const d=e.h.d,p=d?d.g.position:e,l=Math.hypot(p.x-P.position.x,p.z-P.position.z);if(d&&(d.mad||d.stun||d.offer)){flowT=1;return}if(l<q){q=l;b=p}}
  if(!b||q<11){flowT=.5;return}const u=(q-11)/35,x=(b.x-P.position.x)/q,z=(b.z-P.position.z)/q,v=6+dice()*1.6,l=Math.min(16,q+5.5);flowT=.55+.95*u+dice()*.3;
  flow.push({o:art.wisp(),t:0,T:l/v,v,dx:x,dz:z,x:P.position.x+vel.x*.9-x*6.5,z:P.position.z+vel.z*.9-z*6.5,s:(dice()<.5?-1:1)*(1.1+dice()*2.6),h:.95+dice()*.9,p:0})}

//== in
  /* ================= too much fear ================= */
  /* it runs about, lashes out at nothing, and in between it just stands there and shakes. It isn't angry. It is scared out of its mind */
  function*fury(d,m,g){const S=m.den||g.fear||g,wide=d.easy?1.8:2.6;for(;;){for(let i=0,n=1+(dice()*2.2|0);i<n;i++){let q=null;for(let j=0;j<8&&!q;j++){const a=dice()*6.283,l=rnd(wide*.35,wide),x=S.x+SN(a)*l,z=S.z+CS(a)*l;if(free(x,z,d.r+.1)&&gapTo(at(d),{x,z})>1.2)q={x,z}}if(q)yield*go(d,q.x,q.z,m.N.run*.85,.4,2)}
      for(let i=0,n=1+(dice()*2|0);i<n;i++){m.aim=d.yaw+rnd(-1.8,1.8);m.mood='wind';yield rnd(.45,.8);m.mood=null;const p=at(d),[x,z]=ahead(d,.5);if(d.kind!=='dark')show(d.kind==='imp'||d.kind==='snake'||d.kind==='knife'?'cut':d.kind,'c',x,z,0,d.r+.55,d.r+.55,.1);for(let k=0;k<3;k++)puff(x,z,rnd(-1.4,1.4),rnd(-1.4,1.4));drop(x,.3,z,3,GRASS,1.8);knock(d,8);yield rnd(.25,.5)}
      yield*hold(d,POSE[d.kind].panic,rnd(1.3,2.6),.18)}}
  /* its friends don't know what to do. They keep away from it, and look over */
  function*worry(d,m,g){const e=others(d).find(o=>o.fear);if(!e)return;const q=gapTo(at(d),at(e));if(q<5.5){const o=exit_(d,at(e),rnd(3,5));yield*go(d,o.x,o.z,m.N.run*.8,.5,4)}m.aim=way(at(d),at(e));peek(d,at(e),4);pose(d,d.kind==='hexer'?POSE.hexer.sneak:own(d,COWER[d.kind]));yield rnd(1.6,3.4);if(dice()<.5)mark(d,'?');yield rnd(.4,1)}
  /* the smoke is off. Where was it? What happened? Oh. It's you */
  function*thanks(d){const m=d.mind,H=her(),K=POSE[d.kind];m.aim=way(at(d),H);peek(d,H,9);yield*hold(d,K.shake||shudder,.75,.1);yield*hold(d,null,.35);mark(d,'?');yield .75;m.aim=way(at(d),H);mark(d,'heart');yield .3;
    let near=false;for(let t=0;t<3.4&&!me.down&&!trip&&!trouble(at(d),14);t+=m.dt){const q=gapTo(at(d),H);if(q>9)break;if(q<d.r+.95){near=true;break}send(d,H.x,H.z,m.N.walk*1.9,d.r+.7);yield 0}m.go=null;m.aim=way(at(d),H);
    /* the ones that are like that hug her right away. The others say it in their own way */
    if(near&&HUGGERS[d.kind]&&HUG.from(d)){while(HUG.with(d))yield 0}else yield*hold(d,K.thanks,1.9);
    yield .3;yield*goBack(d)}
  const HUGGERS={fire:1,imp:1,hexer:1,brute:1};
  /* home, to its friends. They have been worried */
  function*goBack(d){const m=d.mind,g=m.g;pose(d,null);m.aim=null;if(gapTo(at(d),g)>g.R*.6)yield*go(d,g.x+rnd(-2,2),g.z+rnd(-2,2),m.N.walk*1.5,1,24);const o=others(d).filter(e=>!e.mind.busy&&!e.fear).sort((a,b)=>gapTo(at(a),at(d))-gapTo(at(b),at(d)))[0];if(!o)return;if(gapTo(at(o),at(d))>2.4)yield*go(d,at(o).x,at(o).z,m.N.walk*1.5,o.r+d.r+.5,8);m.aim=way(at(d),at(o));peek(d,at(o),2);peek(o,at(d),2);mark(o,'heart');yield .7;mark(d,'heart');yield .8}
  function freed_(d){const h=d.mind.h;h.friend=true;eased(h);d.mind.was=false;start(d,thanks(d),3)}
  /* nobody is afraid of its kind any more: the smoke just goes */
  function relieve(d){d.fear=0;d.easy=false;d.hp=d.max=tough(d);if(d.mad){d.mad=false;d.run=null;d.wind=0;clearOf(d)}if(d.mind){d.mind.was=false;start(d,hold(d,POSE[d.kind].shake||shudder,.8,.1),2)}}
  /* it doesn't forget who helped it */
  function*greet(d){const m=d.mind,H=her();peek(d,H,9);m.aim=way(at(d),H);mark(d,'heart');pose(d,d.kind==='imp'?POSE.imp.wag:null);yield .4;pose(d,null);for(let t=0;t<5;t+=m.dt){const q=gapTo(at(d),H);if(q<1.6||gapTo(at(d),m.g)>m.g.R+8)break;send(d,H.x,H.z,q>3.5?m.N.run*.8:m.N.walk*1.6,1.35);yield 0}m.go=null;m.aim=way(at(d),H);yield*hold(d,POSE[d.kind].thanks,1.9)}
  /* she wants to hug it: it comes to her. The shy ones need a moment */
  function*invited(d){const m=d.mind,H=her(),shy=SHY[d.kind]||0;m.go=null;peek(d,H,12);m.aim=way(at(d),H);pose(d,null);yield .12+shy;if(shy)mark(d,'heart');while(HUG.with(d)&&!HUG.on()){const q=gapTo(at(d),H);m.aim=way(at(d),H);if(q>d.r+.62)send(d,H.x,H.z,q>4?m.N.run*.7:m.N.walk*(shy?1.2:1.7),d.r+.5);else m.go=null;yield 0}m.go=null;const hug=HUG.with(d);while(HUG.with(d))yield 0;pose(d,null);yield .35;
    /* there's none like it with her yet, so it would come along */if(hug&&!owns(d.kind)&&TUTOR.tale.offers(d))yield*offer(d,1);else if(hug)TUTOR.tale.whyNot(d);
    yield*hold(d,POSE[d.kind].thanks,1.5);yield*goBack(d)}
  const SHY={dark:.9,boss:.8,spider:.7,snake:.5,storm:.35,knife:.2,brute:.3};
  function invite(d){if(d.mind.play)stop(d.mind.g);if(d.mind.deaf>=1)mark(d,'!');start(d,invited(d),3)}
  /* ---- the ones at home and the one that comes along can hold a pose too ---- */
  function wear(o){if(!o.mind){limbsOf(o);o.mind={pose:null,pt:9,pd:.3,idle:false,eye:null,ey:0,ex:0,deaf:0,air:0,flame:0,v:0,leap:null,N:NATURE[o.kind]||NATURE.brute}}return o.mind}
  const shudder=(s,t)=>{const k=Math.max(0,1-t/.75);s('up',0,SN(t*42)*.10*k,0);s('head',0,SN(t*42+1)*.16*k,-SN(t*42+.7)*.18*k);return 1};
