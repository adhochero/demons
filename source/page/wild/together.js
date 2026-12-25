  /* ================= together ================= */
  const send=(d,x,z,v,near=.35)=>{d.mind.go={x,z,v:v||d.mind.N.walk,near,run:v>2}};
  function*until(g,f,max){let t=0;while(t<max&&!f()){yield 0;t+=g.dt}}
  const there=(...who)=>()=>who.every(d=>!d.mind.go&&!d.mind.leap),turnTo=(d,e)=>{d.mind.aim=way(at(d),e)};
  const jump=(d,x,z,h=.3,T=.32,o={})=>{const m=d.mind,p=at(d);m.go=null;m.v=0;m.leap={vx:(x-p.x)/T,vz:(z-p.z)/T,t:0,T,h,dust:1,...o}};
  /* somewhere the whole group fits */
  function room_(g,who,R=1.2){const look=watched(who[0]);let other=null;for(let i=0;i<(look?30:20);i++){const a=dice()*6.283,q=dice()*g.R*.75,x=g.x+SN(a)*q,z=g.z+CS(a)*q,s=!look||shown(x,z);if(!s&&other)continue;if(hidden(g,x,z)||!free(x,z,R)||who.some(d=>!open_(at(d),x,z,d.r*.7)))continue;if(s)return{x,z};other={x,z}}return other}
  /* how each of them tells another one off, and how that one takes it */
  const SNAP={imp:'snap',brute:'swat',hexer:'bonk',fire:'puff',snake:'snap',spider:'threat',knife:'cut',storm:'butt',dark:'boo',boss:'tilt'},SULK={imp:'shake',brute:'huff',hexer:'off',fire:'sad',snake:'low',spider:'preen',knife:'dust',storm:'shake',dark:'lump',boss:'sad'};
  const own=(d,k)=>POSE[d.kind][k];

  /* moving on to another spot. One goes, the others notice and come after it: in a bunch, one behind the other, or side by side */
  function*roam(g,who,style){const[lead,...rest]=who,q=place(lead,4.5,9);if(gapTo(at(lead),q)<2.5)return;for(const d of rest)peek(d,at(lead),2);pose(lead,null);peek(lead,q,1);turnTo(lead,q);yield .7;
    const v=lead.mind.N.walk*(style==='file'?1.1:1.2),trail=[{...at(lead)}];send(lead,q.x,q.z,v);if(style==='pair')for(const d of who)pose(d,own(d,d.kind==='knife'?'stand':'creep'));if(lead.kind==='hexer')for(const d of who)pose(d,POSE.hexer.sneak);
    let t=0;const off=rest.map((d,i)=>[rnd(-1.1,1.1),1+i*.55+rnd(0,.5)]);
    while(lead.mind.go&&t<16){const p=at(lead),l=trail[trail.length-1];if(Math.hypot(p.x-l.x,p.z-l.z)>.18)trail.push({x:p.x,z:p.z});
      rest.forEach((d,i)=>{if(t<.3+i*.4)return;let e;if(style==='file'){const k=trail.length-1-Math.round((i+1)*(d.r*2+.25)/.18);if(k<0)return;e=trail[k]}else{const s=SN(lead.yaw),c=CS(lead.yaw),[a,b]=style==='pair'?[(i%2?1:-1)*(d.r*2+.2),.05]:off[i];e={x:p.x+c*a-s*b,z:p.z-s*a-c*b}}
        const q=gapTo(at(d),e);if(q>.3)send(d,e.x,e.z,Math.min(d.mind.N.run*.7,v*(q>1.6?1.7:q>.6?1.15:.85)),.22);else d.mind.go=null});yield 0;t+=g.dt}
    yield rnd(.2,.8)}
  /* tag. The one that gets nipped is it */
  function*tag(g,who){let[a,b]=who;const N=a.mind.N;pose(a,own(a,a.kind==='imp'?'crouch':'open'));turnTo(a,at(b));peek(a,at(b),2);yield .9;mark(b,'!');jump(b,...exitOf(b,a,.7),.3,.26);pose(a,null,.1);pose(b,null,.1);yield .25;
    for(let r=0;r<2+(dice()*2|0);r++){let t=0,near=0;while(t<4.5){if(!b.mind.go||gapTo(at(b),b.mind.go)<.8){const q=place(b,3,6);send(b,q.x,q.z,N.run,.5)}if(!b.mind.leap)b.mind.go.v=N.run*(gapTo(at(a),at(b))<1.6?1.02:.8);send(a,at(b).x,at(b).z,N.run*1.04,.1);if(a.kind==='fire'&&dice()<9*g.dt)art.spark(at(a).x,.8,at(a).z,0xffb04a,1,1.6,.05);if(t>1.1&&gapTo(at(a),at(b))<a.r+b.r+.22){near=1;break}yield 0;t+=g.dt}
      a.mind.go=b.mind.go=null;if(!near)break;pose(a,own(a,SNAP[a.kind]),.04);mark(b,'!');jump(b,...exitOf(b,a,.9),.42,.3);yield .35;pose(a,null,.1);[a,b]=[b,a];turnTo(a,at(b));yield .3}
    turnTo(a,at(b));turnTo(b,at(a));yield .3;pose(a,own(a,a.kind==='imp'?'bow':'cheer'));pose(b,own(b,a.kind==='imp'?'beg':'cheer'));yield 1.6}
  const exitOf=(d,from,l)=>{const p=at(d),a=way(at(from),p)+rnd(-.5,.5),x=p.x+SN(a)*l,z=p.z+CS(a)*l;return free(x,z,d.r)?[x,z]:[p.x,p.z]};
  /* one minds its own business, another one comes too close, and gets told off */
  const BUSY={imp:'gnaw',storm:'graze',hexer:'jig',fire:'sit',knife:'whet',snake:'bask',dark:'lump'},NOSY={imp:'nose',storm:'graze',hexer:'sneak',fire:'open',knife:'judge',snake:'low',dark:'creep'};
  function*spat(g,who){const[a,b]=who,A=a.mind,B=b.mind;pose(a,own(a,BUSY[a.kind]));yield rnd(1,2);const s=.785+rnd(-1,1),p=at(a),k=a.r+b.r+.12;pose(b,own(b,NOSY[b.kind]));send(b,p.x+SN(s)*k,p.z+CS(s)*k,B.N.walk,.3);yield*until(g,()=>!B.go||gapTo(at(b),p)<k+.25,7);B.go=null;turnTo(b,p);yield rnd(.7,1.4);
    peek(a,at(b),2);turnTo(a,at(b));yield .45;pose(a,own(a,SNAP[a.kind]),.05);if(a.kind==='storm'||a.kind==='fire')art.spark((p.x+at(b).x)/2,.7,(p.z+at(b).z)/2,a.kind==='fire'?0xffa53a:0xffe25a,7,2.6,.06);mark(b,'!');jump(b,...exitOf(b,a,.8),.36,.3);yield .32;
    /* off it goes, chased for a few steps */
    pose(b,null,.1);const q=exit_(b,p,rnd(3,4.5));send(b,q.x,q.z,B.N.run);pose(a,null,.1);if(dice()<.7){const x=p.x+(q.x-p.x)*.45,z=p.z+(q.z-p.z)*.45,h={x:p.x,z:p.z};send(a,x,z,A.N.run*.8,.4);yield*until(g,()=>!A.go,1.6);A.go=null;turnTo(a,at(b));yield .7;send(a,h.x,h.z,A.N.walk)}
    yield*until(g,there(b),4);B.go=null;turnTo(b,at(a));yield .3;if(dice()<.5)B.aim=b.yaw+3;pose(b,own(b,SULK[b.kind]));yield*until(g,there(a),4);pose(a,own(a,BUSY[a.kind]));yield rnd(1.5,2.6)}
  /* everybody in one pile */
  function*heap(g,who){const c=room_(g,who,.9);if(!c)return;const n=who.length,k=who[0].kind,r=who[0].r,R=n<2?0:Math.max(r*1.02/SN(Math.PI/Math.max(2,n)),r*1.02),P0=dice()*6.283,lie=k==='imp'?'nap':k==='storm'?'loaf':k==='brute'?'nap':'nap';
    who.forEach((d,i)=>{const a=P0+i/n*6.283;const K=R*(k==='storm'?rnd(1,1.35):1),b=a+(k==='storm'?rnd(-.25,.25):0);d.mind.spot={x:c.x+SN(b)*K,z:c.z+CS(b)*K}});for(const d of who){send(d,d.mind.spot.x,d.mind.spot.z,d.mind.N.walk*1.1,.2);yield rnd(.1,.6)}yield*until(g,there(...who),9);
    for(const d of who){d.mind.go=null;if(k==='storm')d.mind.aim=P0+rnd(-1.3,1.3);else turnTo(d,c);if(k==='imp'&&dice()<.6)pose(d,POSE.imp.yawn);if(k==='storm')pose(d,null);yield rnd(.2,.7)}yield .8;for(const d of who){pose(d,own(d,lie),.6);d.mind.deaf=1;yield rnd(.2,.8)}
    for(let t=0;t<rnd(8,15);t+=.7){mark(any(who),'z',rnd(.8,1.1));yield .7}
    for(const d of who){d.mind.deaf=0;pose(d,own(d,k==='storm'?'shake':k==='imp'?'yawn':SULK[k]));yield rnd(.3,.8)}yield 1}
  /* one starts, and nobody can keep quiet */
  function*howl(g,who){const[a,...rest]=who;pose(a,POSE.imp.sit);yield .8;pose(a,POSE.imp.howl);mark(a,'note');for(const d of rest){yield rnd(.5,1.1);turnTo(d,at(a));pose(d,POSE.imp.howl);mark(d,'note')}for(let i=0;i<4;i++){yield .6;mark(any(who),'note')}yield .5;for(const d of who)pose(d,dice()<.5?POSE.imp.beg:POSE.imp.wag);yield 1.6}
  /* a scuffle, for fun */
  function*tussle(g,who){const[a,b]=who,p=at(a),q=at(b);if(!open_(p,q.x,q.z,a.r*.8))return;const mx=(p.x+q.x)/2,mz=(p.z+q.z)/2,s=way(p,q);send(a,mx-SN(s)*.75,mz-CS(s)*.75,2);send(b,mx+SN(s)*.75,mz+CS(s)*.75,2);yield*until(g,there(a,b),4);a.mind.go=b.mind.go=null;turnTo(a,q);turnTo(b,p);pose(a,POSE.imp.bow);yield .7;pose(b,POSE.imp.bow);yield .8;
    for(let i=0;i<3;i++){const[x,y]=i%2?[b,a]:[a,b],P0=at(x),Q=at(y),w=way(P0,Q);pose(x,POSE.imp.snap,.05);const f=[Q.x+SN(w)*.72,Q.z+CS(w)*.72];if(free(...f,x.r))jump(x,...f,.6,.42,{face:w+3.14});pose(y,POSE.imp.roll,.15);for(let k=0;k<3;k++)puff(Q.x,Q.z,rnd(-1,1),rnd(-1,1));yield .9;turnTo(x,Q);pose(x,dice()<.5?POSE.imp.bow:POSE.imp.wag,.15);pose(y,null,.2);yield .45;turnTo(y,P0);yield .35}
    pose(a,POSE.imp.shake);pose(b,POSE.imp.shake);yield 1;pose(a,POSE.imp.beg);pose(b,POSE.imp.wag);yield 1.2}
  /* hand in hand, round and round */
  function*ring_(g,who){const c=room_(g,who,1.5);if(!c)return;const n=who.length,R=n<3?.62:.85,k=who[0].kind;let a=dice()*6.283;who.forEach((d,i)=>{const b=a+i/n*6.283;send(d,c.x+SN(b)*R,c.z+CS(b)*R,d.mind.N.walk*1.3,.2)});yield*until(g,there(...who),8);for(const d of who){d.mind.go=null;turnTo(d,c);pose(d,own(d,k==='fire'?'cheer':'jig'))}yield .6;
    const T0=rnd(4,6.5),dir=dice()<.5?1:-1;let sp=0;for(let t=0;t<T0;){sp+=(1.5*dir-sp)*(1-Math.exp(-2*g.dt));a+=sp*g.dt;who.forEach((d,i)=>{const b=a+i/n*6.283,p=at(d),x=c.x+SN(b)*R,z=c.z+CS(b)*R;const l=Math.hypot(x-p.x,z-p.z),q=Math.min(1-Math.exp(-9*g.dt),3.2*g.dt/Math.max(l,.01));p.x+=(x-p.x)*q;p.z+=(z-p.z)*q;d.mind.aim=way(p,c)});if(dice()<1.2*g.dt)mark(any(who),'note');if(k==='fire'&&dice()<7.2*g.dt){const d=any(who);art.spark(at(d).x,.9,at(d).z,0xffb04a,1,1.8,.05)}yield 0;t+=g.dt}
    /* and all fall down */
    for(const d of who){const b=way(c,at(d)),p=at(d),x=p.x+SN(b)*.5,z=p.z+CS(b)*.5;pose(d,own(d,k==='fire'?'sit':'off'),.15);if(free(x,z,d.r))jump(d,x,z,.2,.26,{face:d.yaw});mark(d,'star')}yield 2}
  /* one performs, the others are very polite about it */
  function*show_(g,who){const c=room_(g,who,1.6);if(!c)return;const[a,...rest]=who,s=.785+rnd(-.4,.4);send(a,c.x,c.z,1.3,.2);rest.forEach((d,i)=>{const b=s+(i-(rest.length-1)/2)*.75;send(d,c.x+SN(b)*2.1,c.z+CS(b)*2.1,1.3,.25)});yield*until(g,there(...who),9);for(const d of who)d.mind.go=null;a.mind.aim=s;for(const d of rest){turnTo(d,c);peek(d,at(a),20);pose(d,POSE.hexer.sit,.4)}yield .7;
    pose(a,POSE.hexer.bow);yield 1.6;for(let i=0;i<2;i++){pose(a,any([POSE.hexer.jig,POSE.hexer.wall,POSE.hexer.wave]));yield rnd(2,3)}a.mind.turnWay=1;pose(a,POSE.hexer.wheel,.16);jump(a,at(a).x+CS(a.yaw)*1.2,at(a).z-SN(a.yaw)*1.2,.12,.62);yield .65;pose(a,POSE.hexer.ta,.05);yield .4;for(const d of rest){pose(d,POSE.hexer.clap,.2);if(dice()<.6)mark(d,'heart')}yield 1.8;pose(a,POSE.hexer.bow);yield 1.5;for(const d of rest)pose(d,POSE.hexer.laugh);yield .8}
  /* fencing. Very polite fencing */
  function*duel(g,who){const c=room_(g,who,1.4);if(!c)return;const[a,b]=who,s=rnd(-.3,.3)+2.356;send(a,c.x-SN(s)*.95,c.z-CS(s)*.95,1.3,.18);send(b,c.x+SN(s)*.95,c.z+CS(s)*.95,1.3,.18);yield*until(g,there(a,b),9);a.mind.go=b.mind.go=null;turnTo(a,at(b));turnTo(b,at(a));yield .7;pose(a,POSE.knife.bow);pose(b,POSE.knife.bow);yield 1.8;pose(a,POSE.knife.guard);pose(b,POSE.knife.guard);yield .8;
    for(let i=0,n=4+(dice()*4|0);i<n;i++){const[x,y]=dice()<.5?[a,b]:[b,a],P0=at(x),Q=at(y),w=way(P0,Q);pose(x,null,.01);pose(x,dice()<.6?POSE.knife.thrust:POSE.knife.cut,.06);jump(x,P0.x+SN(w)*.3,P0.z+CS(w)*.3,0,.12,{dust:0,face:w});yield .12;pose(y,null,.01);pose(y,POSE.knife.block,.04);art.spark((P0.x+Q.x)/2,1.05,(P0.z+Q.z)/2,0xfff0c0,6,2.6,.05);yield .3;jump(x,P0.x-SN(w)*.3,P0.z-CS(w)*.3,.03,.2,{dust:0,face:w});pose(x,POSE.knife.guard,.12);yield .22;pose(y,POSE.knife.guard,.12);/* they circle */const z=rnd(-.5,.5);for(const d of who)d.mind.slip=[CS(d.yaw)*z,-SN(d.yaw)*z];const T1=rnd(.45,.65);for(let t=0;t<T1;t+=g.dt){turnTo(a,at(b));turnTo(b,at(a));yield 0}for(const d of who)d.mind.slip=null}
    pose(a,POSE.knife.stand);pose(b,POSE.knife.stand);yield .5;pose(a,POSE.knife.bow);pose(b,POSE.knife.bow);yield 1.8}
  /* the same moves at the same time */
  function*drill(g,who){const c=room_(g,who,1.4);if(!c)return;const[a,b]=who,s=.785+rnd(-.4,.4);send(a,c.x+CS(s)*.6,c.z-SN(s)*.6,1.3,.18);send(b,c.x-CS(s)*.6,c.z+SN(s)*.6,1.3,.18);yield*until(g,there(a,b),9);for(const d of who){d.mind.go=null;d.mind.aim=s}yield .8;for(const k of['guard','cut','guard','thrust','crane','cut','guard'])for(const d of who){pose(d,POSE.knife[k],.08);yield d===a?.07:k==='crane'?1.8:.62}for(const d of who)pose(d,POSE.knife.bow);yield 1.8}
  /* heads down, and run */
  function*butt(g,who){const c=room_(g,who,1.6);if(!c)return;const[a,b]=who,s=rnd(-.3,.3)+2.356,K=1.75;send(a,c.x-SN(s)*K,c.z-CS(s)*K,1.5,.2);send(b,c.x+SN(s)*K,c.z+CS(s)*K,1.5,.2);yield*until(g,there(a,b),9);a.mind.go=b.mind.go=null;
    for(let i=0,n=1+(dice()*3|0);i<n;i++){turnTo(a,at(b));turnTo(b,at(a));pose(a,POSE.storm.paw);yield .4;pose(b,POSE.storm.paw);yield .9;const mx=(at(a).x+at(b).x)/2,mz=(at(a).z+at(b).z)/2;for(const d of who){pose(d,POSE.storm.butt,.12);send(d,mx,mz,3.6,.1)}yield*until(g,()=>gapTo(at(a),at(b))<1.62,1.6);
      art.spark(mx,.75,mz,0xffe25a,12,3.4,.075);puff(mx,mz,.8,0);puff(mx,mz,-.8,0);for(const d of who){const w=way({x:mx,z:mz},at(d));mark(d,'star');jump(d,at(d).x+SN(w)*.8,at(d).z+CS(w)*.8,.16,.24,{face:d.yaw})}pose(a,null,.1);pose(b,null,.1);yield .4;pose(a,POSE.storm.shake,.05);pose(b,POSE.storm.shake,.05);yield 1;if(i<n-1){for(const d of who){const w=way({x:mx,z:mz},at(d));if(free(mx+SN(w)*K,mz+CS(w)*K,d.r)){d.mind.slip=[SN(w)*.9,CS(w)*.9]}}pose(a,null);pose(b,null);yield .8;for(const d of who)d.mind.slip=null}}
    pose(a,POSE.storm.chew);pose(b,POSE.storm.graze);yield 1.4}
  /* one jumps, so they all have to */
  function*springs(g,who){for(let r=0;r<2;r++)for(const d of who){if(d.mind.leap)continue;const p=at(d),a=d.yaw+rnd(-.8,.8),x=p.x+SN(a)*.85,z=p.z+CS(a)*.85;pose(d,POSE.storm.spring,.06);jump(d,...(free(x,z,d.r)?[x,z]:[p.x,p.z]),.44,.38,{face:a});yield rnd(.12,.4)}yield .5;for(const d of who)pose(d,POSE.storm.chew);yield 1}
  /* side by side: snakes sway, the dark leans on the dark */
  function*duet(g,who){const[a,b]=who,k=a.kind,c=room_(g,who,1);if(!c)return;const s=.785+rnd(-.5,.5),K=(a.r+b.r)*(k==='dark'?.46:.56);send(a,c.x+CS(s)*K,c.z-SN(s)*K,a.mind.N.walk*1.2,.15);send(b,c.x-CS(s)*K,c.z+SN(s)*K,b.mind.N.walk*1.2,.15);yield*until(g,there(a,b),12);for(const d of who){d.mind.go=null;d.mind.aim=s}yield .9;
    if(k==='dark'){a.mind.turnWay=1;b.mind.turnWay=-1;pose(a,POSE.dark.stars,.6);pose(b,POSE.dark.stars,.6);yield rnd(2,4);pose(a,POSE.dark.lean,.8);yield .6;pose(b,POSE.dark.lean,.8);yield .7;mark(b,'heart');for(let t=0;t<rnd(5,9);t+=1.2){mark(any(who),'z',.8);yield 1.2}}
    else{for(const d of who)pose(d,POSE.snake.sway,.5);yield rnd(4,7);mark(a,'note');yield .4;for(const d of who)d.mind.aim=way(at(d),at(d===a?b:a));yield .6;pose(a,POSE.snake.tall);pose(b,POSE.snake.tall);yield .7;if(dice()<.4){pose(b,POSE.snake.snap,.04);mark(a,'!');yield .5;const q=exit_(a,at(b),2.6);send(a,q.x,q.z,1.6);yield*until(g,there(a),4)}else{mark(b,'heart');yield 1}}}
  /* hide and seek. It counts with its eyes shut, honestly */
  function*seek(g,who){const[a,b]=who,l=g.spots.tree.filter(s=>gapTo(s,at(b))<9&&gapTo(s,at(a))>2);if(!l.length)return;const s=oneOf(b,l),q=beside(b,s,way(at(a),s));if(!open_(at(b),q.x,q.z,b.r*.7))return;turnTo(a,{x:at(a).x*2-s.x,z:at(a).z*2-s.z});pose(a,POSE.dark.lump);yield .8;send(b,q.x,q.z,2.2);yield*until(g,there(b),7);b.mind.go=null;turnTo(b,s);pose(b,POSE.dark.hide);yield .8;pose(a,null);mark(a,'?');for(let i=0;i<3;i++){peek(a,fly(a,rnd(-1.4,1.4),5),2);yield .7}
    pose(b,POSE.dark.peekL);yield .8;pose(b,POSE.dark.hide);pose(a,POSE.dark.creep);const p=at(b),w=way(p,at(a));send(a,p.x+SN(w)*1.5,p.z+CS(w)*1.5,1,.3);yield*until(g,()=>!a.mind.go||gapTo(at(a),p)<1.9,8);a.mind.go=null;turnTo(a,p);turnTo(b,at(a));yield .4;b.mind.mood='wind';pose(b,POSE.dark.boo,.1);mark(a,'!');jump(a,...exitOf(a,b,.7),.3,.28,{face:way(at(a),p)});yield .9;b.mind.mood=null;pose(b,POSE.dark.sway);pose(a,POSE.dark.sway);mark(b,'heart');yield 2.4}
  /* the bear and the little one that won't leave it alone */
  function*pester(g,who){const a=who.find(d=>d.kind==='brute'),b=who.find(d=>d.kind==='imp');if(!a||!b)return;const p=at(a);pose(a,POSE.brute.sit,.5);send(b,...ringAt(a,b,.785,2),2.4);yield*until(g,there(b),5);turnTo(b,p);peek(b,p,4);pose(b,POSE.imp.bow);yield 1.1;mark(b,'heart');
    for(let i=0;i<2;i++){const s=way(p,at(b))+rnd(-1.4,1.4);pose(b,POSE.imp.scoot);send(b,...ringAt(a,b,s,a.r+b.r+.1),2.6,.2);yield*until(g,there(b),3);turnTo(b,p);yield .3;pose(b,POSE.imp.snap,.05);yield .3;peek(a,at(b),2);turnTo(a,at(b));if(!i){pose(a,POSE.brute.swat,.08);mark(b,'!');jump(b,...exitOf(b,a,1.3),.5,.38);yield .7;pose(a,POSE.brute.sit,.4);pose(b,POSE.imp.wag);yield 1.2}}
    mark(a,'!');pose(a,POSE.brute.warn,.15);yield .5;const q=exit_(b,p,5);pose(b,POSE.imp.scoot);send(b,q.x,q.z,3.9);yield .35;const h={x:p.x,z:p.z};pose(a,null,.2);send(a,p.x+(q.x-p.x)*.45,p.z+(q.z-p.z)*.45,2.4,.5);yield*until(g,()=>!a.mind.go,1.7);a.mind.go=null;pose(a,POSE.brute.huff);yield 1.3;pose(a,null);send(a,h.x,h.z,.9);turnTo(b,at(a));pose(b,POSE.imp.sit);yield*until(g,there(a),5);pose(a,POSE.brute.sit,.5);yield 1}
  const ringAt=(a,b,s,k)=>[at(a).x+SN(s)*k,at(a).z+CS(s)*k];
  /* it warms its back on the bear, and the bear lets it */
  function*warm(g,who){const a=who.find(d=>d.kind==='brute'),b=who.find(d=>d.kind==='imp');if(!a||!b)return;pose(a,POSE.brute.sit,.5);yield .8;a.mind.deaf=1;pose(a,POSE.brute.nap,.8);const s=a.yaw+1.35,q=ringAt(a,b,s,a.r+b.r-.02);pose(b,POSE.imp.nose);send(b,...q,1.2,.15);yield*until(g,there(b),7);b.mind.go=null;b.mind.aim=s+2.6;yield .8;pose(b,POSE.imp.yawn);yield 1.5;b.mind.deaf=1;pose(b,POSE.imp.nap,.6);mark(b,'heart');for(let t=0;t<rnd(9,15);t+=.9){mark(dice()<.6?a:b,'z',dice()<.5?1.1:.8);yield .9}b.mind.deaf=a.mind.deaf=0;pose(b,POSE.imp.shake);yield .8;pose(a,POSE.brute.yawn);yield 2}

  /* how often, how many take part (0: everybody), and what */
  const PLAY={
    imp:[[2.4,0,(g,w)=>roam(g,w,'herd')],[2.6,2,tag],[1.5,0,heap],[1.1,0,howl],[2.2,2,spat],[1.7,2,tussle]],
    storm:[[2.6,0,(g,w)=>roam(g,w,'herd')],[2.4,2,butt],[1.2,0,heap],[1.4,0,springs],[1.8,2,spat]],
    hexer:[[1.8,0,(g,w)=>roam(g,w,'file')],[2.6,0,show_],[2,0,ring_],[1.6,2,spat]],
    fire:[[1.8,0,(g,w)=>roam(g,w,'file')],[2.2,0,ring_],[2.2,2,tag],[1.6,2,spat],[1,0,heap]],
    knife:[[1.6,2,(g,w)=>roam(g,w,'pair')],[2.8,2,duel],[1.8,2,drill],[1.2,2,spat]],
    snake:[[2.6,2,duet],[1.2,2,spat]],
    dark:[[1.6,2,(g,w)=>roam(g,w,'pair')],[2.4,2,duet],[2.4,2,seek],[.9,2,spat]],
    'brute+imp':[[3,2,pester],[2,2,warm]]};
  const pickOf=(l,no,no2)=>{let s=0;for(let i=0;i<l.length;i++)if(i!==no&&i!==no2)s+=l[i][0];let r=dice()*s;for(let i=0;i<l.length;i++){if(i===no||i===no2)continue;if((r-=l[i][0])<=0)return i}return l.length-1};
  /* ends whatever they were doing together */
  function stop(g){const y=g.play;if(!y)return;g.play=null;for(const d of y.who)if(d.mind&&d.mind.play===y){d.mind.play=null;if(!d.mad)quit(d)}}
  function begin(g,f,who){stop(g);const y={who,wait:0,gen:null};g.play=y;for(const d of who){quit(d);d.mind.play=y}g.dt=.016;y.gen=f(g,who)}
  /* a mistake in a habit ends that habit, not the game */
  const oops=[],next=q=>{try{return q.next()}catch(e){if(oops.length<20)oops.push(String(e.stack||e).slice(0,400));return{done:true}}};
  const trouble=(p,R=14)=>demons.some(d=>d.mad&&!d.dead&&!d.stun&&gapTo(at(d),p)<R);
  function step(dt){for(const g of packs){if(!g.on)continue;g.dt=dt;g.meet-=dt;const y=g.play;
    if(y){if(y.who.some(d=>!d.mind||d.mad||d.dead||d.stun||d.mind.play!==y)){stop(g);continue}y.wait-=dt;for(let i=0;i<5&&y.wait<=0&&g.play===y;i++){const r=next(y.gen);if(r.done){stop(g);g.t=rnd(6,16);break}if(!r.value){y.wait=0;break}y.wait+=r.value}}
    else if((g.t-=dt)<0){g.t=rnd(2.5,6);const kinds=[...new Set(g.kinds)].join('+'),l=PLAY[kinds],who=mates(g).filter(d=>!d.mad&&!d.fear&&!d.mind.busy&&d.mind.deaf<1&&d.mind.air===0&&!d.mind.leap);if(!l||who.length<2||trouble(g,20))continue;
      const i=pickOf(l,g.last),[,n,f]=l[i];g.last=i;for(let k=who.length;k-->1;){const j=dice()*(k+1)|0;[who[k],who[j]]=[who[j],who[k]]}begin(g,f,n?who.slice(0,n):who)}}}
