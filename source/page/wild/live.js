  /* ================= when she comes near ================= */
  /* they look up, each in its own way, and after a while they go back to what they were doing. m: its mind, q: how far away she is, v: how fast she goes */
  const MEET={
    /* a new friend! Runs along if she runs */
    *imp(d,m){const H=her(),side=dice()<.5?1:-1,T0=rnd(3,6);peek(d,H,12);if(dice()<.4)mark(d,'!');m.aim=way(at(d),H);pose(d,POSE.imp.wag);yield rnd(.2,.7);let ran=0;
      for(let t=0;t<T0;t+=m.dt){const v=Math.hypot(vel.x,vel.z),q=gapTo(at(d),H);if(gapTo(at(d),m.g)>m.g.R+5)break;if(v>3.2){const a=Math.atan2(vel.x,vel.z);ran=1;pose(d,null);m.go={x:H.x+SN(a)*1.5+CS(a)*1.4*side,z:H.z+CS(a)*1.5-SN(a)*1.4*side,v:Math.min(5.4,v+(q>2.4?1:0)),near:.3,run:1};if(!m.leap&&dice()<.72*m.dt){const p=at(d);jump(d,p.x+SN(d.yaw)*1.5,p.z+CS(d.yaw)*1.5,.4,.3)}}
        else if(q>2){const a=way(H,at(d));pose(d,null);m.go={x:H.x+SN(a)*1.5,z:H.z+CS(a)*1.5,v:q>4?2.8:1.6,near:.3,run:q>4}}else{m.go=null;m.aim=way(at(d),H);pose(d,ran?POSE.imp.wag:(t%3<1.6?POSE.imp.nose:POSE.imp.wag))}yield 0}
      m.go=null;m.aim=way(at(d),H);yield*hold(d,POSE.imp.bow,1.1);if(dice()<.6){const q=exit_(d,H,1.3);yield*leap(d,q.x,q.z,.35,.3,{face:way(at(d),H)});yield*hold(d,POSE.imp.bow,.8)}yield*hold(d,POSE.imp.beg,rnd(1.2,2.4))},
    /* looks. Decides it can't be bothered. Come too close and it makes itself big */
    *brute(d,m){const H=her();peek(d,H,8);m.aim=way(at(d),H);pose(d,POSE.brute.watch,.5);yield rnd(1,1.8);if(gapTo(at(d),H)<3.6){mark(d,'!');m.aim=way(at(d),H);pose(d,POSE.brute.warn,.15);yield 1.3}yield*hold(d,POSE.brute.huff,1.2);const q=exit_(d,H,rnd(3.5,5.5));pose(d,POSE.brute.four,.5);yield*go(d,q.x,q.z,1.25,.4,6)},
    /* does everything she does */
    *hexer(d,m){const H=her();peek(d,H,14);m.aim=way(at(d),H);yield .4;pose(d,POSE.hexer.bow);yield 1.6;const T0=rnd(5,8.5);let still=0,was=null;for(let t=0;t<T0;t+=m.dt){const p=at(d),q=gapTo(p,H),v=Math.hypot(vel.x,vel.z);m.aim=way(p,H);if(q>9||q<1.5)break;
        if(dg&&was!==dg&&!m.leap){was=dg;const w=dg.x*CS(d.yaw)-dg.z*SN(d.yaw)>0?1:-1,x=p.x+dg.x*1.9,z=p.z+dg.z*1.9;m.turnWay=w;pose(d,POSE.hexer.wheel,.16);if(free(x,z,d.r))jump(d,x,z,.12,.5)}
        else if(!m.leap){const x=p.x+vel.x*.35,z=p.z+vel.z*.35,ok=v>.4&&free(x,z,d.r)&&Math.hypot(x-m.g.x,z-m.g.z)<m.g.R+2,k=Math.min(1,3.2/Math.max(.1,v));m.slip=ok?[vel.x*k,vel.z*k]:null;if(ok){still=0;pose(d,null)}else if((still+=m.dt)>.7)pose(d,still%3<1.5?POSE.hexer.wave:POSE.hexer.ta)}yield 0}
      m.slip=null;yield*hold(d,POSE.hexer.bow,1.6);if(dice()<.5)yield*hold(d,POSE.hexer.laugh,1.3)},
    /* a hug! */
    *fire(d,m){const H=her(),T0=rnd(4,7);peek(d,H,12);m.aim=way(at(d),H);pose(d,POSE.fire.wave);yield rnd(.5,1);mark(d,'heart');for(let t=0,held=0;t<T0;t+=m.dt){const q=gapTo(at(d),H);if(gapTo(at(d),m.g)>m.g.R+3)break;if(q<d.r+.62){m.go=null;m.aim=way(at(d),H);pose(d,POSE.fire.hug,.15);if((held+=m.dt)>1.5){mark(d,'heart');yield*hold(d,POSE.fire.cheer,1.3);return}}else{pose(d,POSE.fire.open,.2);send(d,H.x,H.z,q>3?2.9:2,.3)}yield 0}m.go=null;yield*hold(d,POSE.fire.sad,2)},
    /* hides, and peeks. When she looks away it comes a little closer. When she looks back, it was never there */
    *dark(d,m){const H=her();peek(d,H,20);mark(d,'!');const l=m.g.spots.tree.filter(s=>gapTo(s,at(d))<9&&gapTo(s,H)>1.5).sort((a,b)=>gapTo(a,at(d))-gapTo(b,at(d)));let hid=false;for(const s of l.slice(0,3)){const q=beside(d,s,way(H,s));if(gapTo(q,H)<gapTo(at(d),H)*.6||!open_(at(d),q.x,q.z,d.r*.7))continue;yield*go(d,q.x,q.z,2.3,.35,5);m.aim=way(at(d),H);hid=true;break}
      if(hid){pose(d,POSE.dark.hide);yield rnd(.6,1.2);for(let i=0;i<4&&gapTo(at(d),H)>2;i++){m.aim=way(at(d),H);pose(d,dice()<.5?POSE.dark.peekL:POSE.dark.peekR);yield rnd(.8,1.6);pose(d,POSE.dark.hide);yield rnd(.4,.9)}}
      const T0=rnd(4,7);for(let t=0;t<T0;t+=m.dt){const p=at(d),q=gapTo(p,H),seen=AB(wrap(way(H,p)-yaw))<1.15;m.aim=way(p,H);if(q>10||gapTo(p,m.g)>m.g.R+3)break;if(q<1.7&&seen){const e=exit_(d,H,4);mark(d,'!');yield*go(d,e.x,e.z,2.5,.4,3);break}if(seen){m.go=null;pose(d,POSE.dark.hide,.1)}else if(q>1.9){pose(d,POSE.dark.creep);send(d,H.x,H.z,1.5,1.7)}else{m.go=null;pose(d,POSE.dark.sway)}yield 0}m.go=null;yield*hold(d,POSE.dark.lump,1.4)},
    *snake(d,m){const H=her();peek(d,H,12);m.aim=way(at(d),H);pose(d,POSE.snake.tall,.3);const T0=rnd(3,5.5);for(let t=0;t<T0;t+=m.dt){const q=gapTo(at(d),H);m.aim=way(at(d),H);if(q>8)break;if(q<2.6){pose(d,POSE.snake.hiss,.12);const a=way(H,at(d)),x=at(d).x+SN(a)*.7,z=at(d).z+CS(a)*.7;m.slip=free(x,z,d.r)?[SN(a)*.8,CS(a)*.8]:null}else{m.slip=null;pose(d,t>1.2?POSE.snake.sway:POSE.snake.tall,.4)}yield 0}m.slip=null;yield*hold(d,POSE.snake.low,1)},
    /* keeps a few steps between them, and never turns her back */
    *spider(d,m){const H=her();peek(d,H,14);m.aim=way(at(d),H);yield .3;const T0=rnd(4,7);for(let t=0;t<T0;t+=m.dt){const p=at(d),q=gapTo(p,H);m.aim=way(p,H);if(q>9.5)break;const a=way(H,p);if(q<2.4){pose(d,POSE.spider.threat,.12);m.slip=free(p.x+SN(a)*.8,p.z+CS(a)*.8,d.r)?[SN(a)*1.6,CS(a)*1.6]:null}else if(q<4.2){pose(d,POSE.spider.tiptoe,.25);m.slip=free(p.x+SN(a)*.8,p.z+CS(a)*.8,d.r)&&Math.hypot(p.x+SN(a)-m.g.x,p.z+CS(a)-m.g.z)<m.g.R+2?[SN(a)*.8,CS(a)*.8]:null}else{m.slip=null;pose(d,POSE.spider.preen)}yield 0}m.slip=null;pose(d,null);yield .5},
    /* after you, ma'am */
    *knife(d,m){const H=her();peek(d,H,10);yield*face_(d,way(at(d),H));yield*hold(d,POSE.knife.bow,1.75);pose(d,POSE.knife.usher);const T0=rnd(2.4,2.9);for(let t=0;t<T0;t+=m.dt){m.aim=way(at(d),H);yield 0}yield*hold(d,POSE.knife.nod,1);yield*hold(d,POSE.knife.stand,1)},
    /* sheep stare. Then the first one goes, and they all go */
    *storm(d,m){const H=her();peek(d,H,10);m.aim=way(at(d),H);pose(d,POSE.storm.stare,.2);yield rnd(.9,2);const v=Math.hypot(vel.x,vel.z);if(gapTo(at(d),H)<4.4||v>4){mark(d,'!');yield rnd(.05,.3);const q=exit_(d,H,rnd(4.5,7));pose(d,null);yield*go(d,q.x,q.z,3.4,.6,3.5);yield*face_(d,way(at(d),H));yield*hold(d,POSE.storm.stare,1.4);if(dice()<.5)yield*zap(d)}else{yield*hold(d,POSE.storm.chew,1.5)}}};
  /* it is in no hurry. It looks at her for a good while, one way and the other. Then it bows, and shows her both its wings */
  MEET.boss=function*(d,m){const H=her();peek(d,H,12);m.aim=way(at(d),H);yield*hold(d,POSE.boss.stand,rnd(.8,1.4),.5);const T0=rnd(2.6,4);pose(d,POSE.boss.tilt,.5);for(let t=0;t<T0;t+=m.dt){m.aim=way(at(d),H);yield 0}yield*hold(d,POSE.boss.bow,3,.1);if(gapTo(at(d),H)<4.5){m.aim=way(at(d),H);m.mood='wind';yield*hold(d,POSE.boss.warm,2.4,.5);m.mood=null;yield .6}};
  /* ---- from further off ---- the curious ones come to have a look. Not all the way: a few steps from her they stop, and watch */
  const CURIOUS={imp:.85,fire:.75,hexer:.7,knife:.45,storm:.35,dark:.5,spider:.25,snake:.15,brute:.15,boss:.3},TROT={imp:3.2,fire:2.5,hexer:1.9,knife:1.9,storm:1.7,dark:1.5,spider:1.6,snake:1.3,brute:1.2,boss:1.1},
    COMES={imp:'nose',hexer:'sneak',dark:'creep',spider:'tiptoe',brute:'four'},STAYS={imp:['sit','wag','beg'],fire:['wave','open'],hexer:['wave','ta','bow'],knife:['stand','judge'],storm:['stare','chew'],dark:['sway','hide'],spider:['preen','crouch'],snake:['tall'],brute:['sniff','huff'],boss:['stand','tilt','bow']};
  const dry=(p,x,z)=>{const l=Math.hypot(x-p.x,z-p.z);for(let k=1;k<l;k++){const u=p.x+(x-p.x)*k/l,v=p.z+(z-p.z)*k/l;if(art.waterAt(u,v)<.5&&art.lift(u,v)<=.01)return false}return true};
  /* it heads her off: a spot a few steps beside the way she's going, that it can reach before she gets there */
  function ahead_(d,late=0){const m=d.mind,H=her(),p=at(d),v=TROT[d.kind],still=Math.hypot(vel.x,vel.z)<.5;for(const T of still?[0,0,0]:[1.5,2.5,3.5,5,6.5])for(let i=0;i<7;i++){const X=H.x+vel.x*T,Z=H.z+vel.z*T,a=dice()*6.283,l=rnd(3.4,8),x=X+SN(a)*l,z=Z+CS(a)*l,q=Math.hypot(x-p.x,z-p.z);
      if((!still&&q>v*(T+.8-late))||q>17||Math.hypot(x-m.g.x,z-m.g.z)>m.g.R+8||!shown(x,z,T)||hidden(m.g,x,z)||!free(x,z,d.r+.1)||!dry(p,x,z))continue;return{x,z}}return null}
  function*comeLook(d,q){const m=d.mind,H=her(),p=at(d);peek(d,H,5);m.aim=way(p,H);yield rnd(.15,.5);const c=COMES[d.kind];pose(d,c&&!(d.kind==='imp'&&gapTo(p,q)>4)?own(d,c):null);yield*go(d,q.x,q.z,TROT[d.kind],.6,8);
    for(let i=0;i<2;i++){m.aim=way(p,H);peek(d,H,3);yield*hold(d,own(d,any(STAYS[d.kind])),rnd(1.2,2.4))}}
  /* the others don't come to her. They just happen to wander across, on business of their own, and don't look twice */
  function*passBy(d,q){const m=d.mind,c=COMES[d.kind];pose(d,c&&dice()<.7?own(d,c):null,.4);if(d.kind==='snake')m.weave=.5;yield*go(d,q.x,q.z,TROT[d.kind]*.9,.6,12);m.weave=0;yield rnd(.2,.9)}
  /* friends don't want to miss it either */
  function wonder(d){const m=d.mind,g=m.g,y=g.play;m.cur=rnd(.8,1.8);if(g.fear||shown(at(d).x,at(d).z,.8)||m.askT>now2||trouble(at(d),20)||m.play&&dice()<.6)return;const q=ahead_(d);if(!q)return;m.askT=now2+rnd(14,28);if(y)stop(g);if(dice()>CURIOUS[d.kind]){start(d,passBy(d,q));return}start(d,comeLook(d,q));
    for(const o of others(d))if(o.kind===d.kind&&!o.mind.busy&&o.mind.deaf<.5&&!o.mind.leap&&gapTo(at(o),her())<26&&dice()<.8){const e=ahead_(o,.4);if(e){o.mind.askT=now2+rnd(14,28);start(o,comeLook(o,e));o.mind.wait=rnd(.1,.7)}}}
  /* the whole herd notices at once */
  const HERD={storm:1};

  /* what it does when she walks right into it */
  const GRUMP={imp:'shake',brute:'warn',hexer:'ta',fire:'wave',dark:'lump',snake:'hiss',spider:'threat',knife:'bow',storm:'shake',boss:'tilt'};
  function*makeWay(d){const m=d.mind,H=her(),big=d.kind==='brute'||d.kind==='boss';const q=exit_(d,H,big?1.1:1.5);yield*leap(d,q.x,q.z,big?.05:.24,big?.42:.28,{face:way(at(d),H)});m.aim=way(at(d),H);peek(d,H,3);yield*hold(d,own(d,GRUMP[d.kind]),1.3,.15)}
  function nudge(d){const m=d.mind;if(!m||m.busy>1||m.leap||m.bump>now2)return;m.bump=now2+2.4;if(m.play){if(d.kind==='fire')return;stop(m.g)}if(m.busy&&(d.kind==='fire'||d.kind==='imp'))return;if(m.deaf>=1)mark(d,'!');start(d,makeWay(d),1)}

  function react(d){const m=d.mind,g=m.g,N=m.N,H=her();if(me.down||trip||room||m.busy>1)return;const q=gapTo(at(d),H),v=Math.hypot(vel.x,vel.z);
    if(m.h.friend&&q<13&&m.meet<=0&&!m.busy&&!m.leap&&m.deaf<1&&!m.play&&!trouble(at(d),20)){m.meet=rnd(35,60);start(d,greet(d),1);return}
    if(q>3.5&&q<26&&!m.busy&&!m.leap&&m.deaf<.5&&m.cur<0)wonder(d);if(q>N.see*1.7){m.seen=0;return}
    if(q>N.see*(m.deaf>=1?(v>4?.5:.24):m.deaf?.6:v>4?1.2:1))return;
    if(!m.seen){m.seen=1;if(!m.busy&&m.deaf<1)peek(d,H,rnd(1,2.6))}
    if(m.busy||m.meet>0||m.leap)return;
    if(m.play){if(q>2.7)return;stop(g)}
    if(g.meet>0||trouble(at(d),16)){m.meet=1;return}
    if(m.deaf>=1)mark(d,'!');
    if(HERD[d.kind]){for(const o of mates(g))if(o!==d&&o.mind.deaf<1&&!o.mind.busy&&!o.mad&&gapTo(at(o),H)<N.see*1.7){if(o.mind.play)stop(g);o.mind.meet=rnd(12,24);start(o,MEET[o.kind](o,o.mind),1);o.mind.wait=rnd(.05,.5)}}
    m.meet=rnd(14,30);g.meet=HERD[d.kind]?rnd(5,9):rnd(1.5,5);start(d,MEET[d.kind](d,m),1)}

  /* ================= when she attacks one ================= */
  /* its friends make up their minds right then: help or run. Nobody changes it later, and strangers only watch from a safe distance */
  function hit(d){const m=d.mind,g=m.g,p=at(d);if(g.play)stop(g);quit(d);m.was=true;d.home={x:p.x,z:p.z};let n=demons.filter(o=>o.mad&&!o.dead&&!o.stun).length;const help=m.N.help.slice();
    for(const o of others(d).filter(o=>!o.mad&&!o.fear&&o.mind.busy<2).sort((a,b)=>gapTo(at(a),p)-gapTo(at(b),p))){const near=gapTo(at(o),p)<13,/* nobody touches the Bear's little one */mine=o.kind==='brute'&&d.kind==='imp',k=near&&n<GANG?mine?1:o.kind===d.kind&&help.length?help.shift():0:0;if(dice()<k){n++;start(o,charge(o,d),3)}else if(near)start(o,bolt(o,p,rnd(8,12)),2)}
    for(const o of demons)if(o.mind&&!o.mad&&o.mind.g!==g&&o.mind.busy<2&&gapTo(at(o),p)<11){if(o.mind.play)stop(o.mind.g);start(o,bolt(o,p,rnd(4,6)),2)}}
  function rouse(d){d.mad=true;d.wait=.4+dice()*.7;float(at(d).x,at(d).z,d.k.h+.3,'!','#ff7d9a');quit(d);d.mind.was=true;d.home={x:at(d).x,z:at(d).z}}
  function*charge(d,from){const m=d.mind;m.aim=way(at(d),her());peek(d,her(),4);pose(d,null,.1);yield rnd(.15,.5);d.fear=.8;d.caught=true;fogOff(d);fogOn(d,from);yield*hold(d,POSE[d.kind].panic,.55,.12);pose(d,null,.1);yield*leap(d,at(d).x,at(d).z,.3,.26,{face:way(at(d),her())});if(trouble(at(d),22)&&!me.down)rouse(d);else{d.fear=0;d.caught=false}}
  const COWER={imp:'lie',brute:'huff',hexer:'peek',fire:'sad',dark:'hide',snake:'low',spider:'wait',knife:'stand',storm:'stare',boss:'stand'};
  function*bolt(d,from,l){const m=d.mind,N=m.N,f={x:from.x,z:from.z};mark(d,'!');peek(d,her(),2);yield rnd(.02,.22);yield*leap(d,at(d).x,at(d).z,.3,.24,{face:way(at(d),f)});const e=exit_(d,f,l);pose(d,d.kind==='imp'?POSE.imp.scoot:null);yield*go(d,e.x,e.z,N.run*1.15,.6,5);m.aim=way(at(d),f);
    for(let t=0;t<45;t+=.5){m.aim=way(at(d),her());peek(d,her(),2);const c=COWER[d.kind];pose(d,d.kind==='hexer'?POSE.hexer.off:own(d,c));if(gapTo(at(d),her())<3.4&&!m.leap){const q=exit_(d,her(),5);pose(d,null);yield*go(d,q.x,q.z,N.run,.6,3)}if(!trouble(at(d),30)&&t>1.5)break;yield .5}
    yield rnd(.5,2);
    /* and comes back to see what happened */
    pose(d,d.kind==='imp'?POSE.imp.nose:null);const q=gapTo(f,m.g)<m.g.R+4?f:m.g;yield*go(d,q.x+rnd(-1,1),q.z+rnd(-1,1),N.walk*1.1,.8,16);if(haunts.some(h=>h.g===m.g&&h.back>now2)){pose(d,null);for(let i=0;i<3;i++){peek(d,fly(d,rnd(-1.4,1.4),5),1.5);yield .7}mark(d,'?');yield 1.2;const s=own(d,SULK[d.kind]);yield*hold(d,s,1.6)}}
  /* she got away, or let it be: it looks after her, and trots home */
  function calmed(d){if(!d.mind)return;d.mind.was=true;if(d.caught){d.caught=false;d.fear=0}}
  function*comeDown(d){const m=d.mind;if(d.fear){m.rest=2.5;yield .3;const q=m.g.fear||m.g;yield*go(d,q.x,q.z,m.N.run*.8,1,14);return}m.aim=way(at(d),her());peek(d,her(),3);yield .5;yield*hold(d,own(d,SULK[d.kind]),1.4);const q=gapTo(at(d),m.g);if(q>m.g.R)yield*go(d,m.g.x+rnd(-2,2),m.g.z+rnd(-2,2),m.N.walk*1.5,1,24)}

  /* ================= every step ================= */
  function glance(d){const m=d.mind,r=dice(),l=others(d);m.eyeT=rnd(.9,3.2);m.eye=r<.34?null:r<.6&&l.length?at(any(l)):r<.74&&gapTo(at(d),her())<11?her():fly(d,rnd(-1.1,1.1),5)}
  function live(d,dt){const m=d.mind;m.dt=dt;if(m.was){m.was=false;start(d,comeDown(d),1)}
    if(d.fear){m.rest=(m.rest||0)-dt;m.eye=null;if(m.rest<=0&&!d.caught&&!me.down&&!trip&&!room&&gapTo(at(d),her())<GOES&&!demons.some(o=>o.mad&&!o.dead&&!o.stun)){wake(d);return}}
    m.meet-=dt;m.cur-=dt;if((m.eyeT-=dt)<0&&!d.fear)glance(d);if(target===d&&!m.busy&&m.deaf<1){m.eye=her();m.eyeT=.5}
    if(!d.fear)react(d);
    if(!m.play){m.wait-=dt;if(!m.run&&d.fear){m.run=fury(d,m,m.g);m.wait=0}else if(!m.run&&m.g.fear&&m.g.fear.h.d&&dice()<.45){pose(d,null);m.go=m.aim=null;m.busy=0;m.wait=0;m.run=worry(d,m,m.g)}
      else if(!m.run){const l=HABIT[d.kind],i=pickOf(l,m.last,m.last2);m.last2=m.last;m.last=i;pose(d,null);m.go=m.aim=null;m.busy=0;m.wait=0;m.run=l[i][1](d,m,m.g)}
      for(let i=0;i<5&&m.run&&m.wait<=0;i++){const r=next(m.run);if(d.mad)return;if(r.done){quit(d);break}if(!r.value){m.wait=0;break}m.wait+=r.value}}
    move(d,dt)}

  /* ================= coming and going ================= */
  const takeBody=h=>{const l=spare[h.kind]||(spare[h.kind]=[]);if(!l.length)newBody(h);return l.pop()};
  function place_(h,x,z,yaw_){const d=takeBody(h);h.d=d;h.on=true;d.pack=h.pack;d.home={x,z};reset(d);d.yaw=yaw_;d.g.rotation.y=yaw_;d.burn=0;if(d.w)d.w.rage=0;at(d).y=ground(x,z);think(d,h);demons.push(d);if(h.g.fear&&h.g.fear.h===h){d.fear=1;d.dark.value=1}return d}
  /* she comes into the neighborhood: they are already there, in the middle of something */
  function settle(g,who){g.on=true;g.t=rnd(1.5,8);g.meet=0;g.play=null;if(!g.spots)lookAround(g);const taken=[];for(const h of who){let x=g.x,z=g.z;const e=g.fear&&g.fear.h===h?g.fear:null;if(e){x=e.x;z=e.z}else for(let i=0;i<30;i++){const a=dice()*6.283,q=Math.sqrt(dice())*g.R*.8;x=g.x+SN(a)*q;z=g.z+CS(a)*q;if(!hidden(g,x,z)&&free(x,z,.7)&&!taken.some(t=>Math.hypot(t[0]-x,t[1]-z)<1.4))break}taken.push([x,z]);place_(h,x,z,dice()*6.283)}
    /* sometimes she finds them fast asleep in a heap */
    if(who.length>2&&!g.fear&&dice()<.2){const l=PLAY[g.kinds[0]],f=l&&l.find(q=>q[2]===heap);if(f)begin(g,heap,mates(g))}}
  function away(g,who){stop(g);g.on=false;for(const h of who)if(h.on)hush(h)}
  /* she took one: a while later another one wanders in from somewhere she can't see */
  function gone_(d){const h=d.mind.h;if(berserk[d.kind]&&berserk[d.kind].h===h)eased(d.kind);h.friend=false;d.dead=1e9;h.back=now2+rnd(45,85);stop(h.g)}
  const unseen=(x,z)=>{const[a,b]=onScreen(x,.8,z);return a<-50||b<-60||a>cw+50||b>ch+90};
  function moveIn(h){const g=h.g;for(let i=0;i<14;i++){const a=dice()*6.283,q=g.R*rnd(.7,1.7),x=g.x+SN(a)*q,z=g.z+CS(a)*q;if(!free(x,z,.7)||!unseen(x,z)||gapTo({x,z},her())<9)continue;const d=place_(h,x,z,way({x,z},g));start(d,(function*(){yield*go(d,g.x+rnd(-2,2),g.z+rnd(-2,2),d.mind.N.walk*1.2,1,26);const o=others(d);if(o.length){peek(d,at(o[0]),2);yield .8;mark(d,'heart')}})(),1);return}h.back=now2+4}

  /* ================= what floats over their heads ================= */
  const INKED='#251b38';
  function draw(dt){for(let i=marks.length;i--;){const q=marks[i],T0=q.k==='z'?1.9:1.25;q.t+=dt;const d=q.d,p=d.g?d.g.position:d;if(q.t>T0||d.g&&(!d.mind||d.mad&&q.k!=='!')){marks.splice(i,1);continue}
      const u=q.t/T0,h=d.g?(d.k.h*d.g.scale.x*(d.mind.deaf>=1?.72:1.02)):.75,[X,Y]=onScreen(p.x,(room&&p.y!==undefined?p.y:ground(p.x,p.z))+h,p.z);if(X<-30||Y<-30||X>cw+30||Y>ch+30)continue;const s=q.s*(q.k==='z'?.7+.5*u:Math.min(1,.4+q.t*6)),x=X+q.x*60+(q.k==='z'||q.k==='note'?SN(q.t*3+q.x*20)*5+u*9:0),y=Y-6-u*(q.k==='z'?32:q.k==='!'||q.k==='?'?9:20);
      ctx.save();ctx.globalAlpha=Math.min(1,q.t*8)*Math.min(1,(1-u)*3);ctx.translate(x,y);ctx.scale(s,s);ctx.lineJoin=ctx.lineCap='round';
      if(q.k==='z'||q.k==='!'||q.k==='?')words(q.k,0,0,'700 21px '+TITLE,q.k==='z'?'#dcd2ff':'#fff1d9');
      else{const go_=(c)=>{ctx.lineWidth=5;ctx.strokeStyle=INKED;ctx.stroke();ctx.fillStyle=c;ctx.fill()};ctx.beginPath();
        if(q.k==='heart'){ctx.moveTo(0,7);ctx.bezierCurveTo(-12,-1,-7,-10,0,-4);ctx.bezierCurveTo(7,-10,12,-1,0,7);go_('#ff7f9d')}
        else if(q.k==='note'){ctx.ellipse(-3,6,4.2,3.2,-.4,0,6.283);ctx.moveTo(.8,5);ctx.lineTo(.8,-8);ctx.quadraticCurveTo(6,-6,7,-1);ctx.quadraticCurveTo(4,-4,2.6,-4);ctx.lineTo(2.6,5);ctx.closePath();go_('#ffe0a0')}
        else if(q.k==='star'){for(let k=0;k<10;k++){const a=k*.6283+q.t*3,r=k%2?3.6:8.4;ctx.lineTo(SN(a)*r,-CS(a)*r)}ctx.closePath();go_('#ffe08a')}
        else if(q.k==='fish'){ctx.moveTo(-9,0);ctx.quadraticCurveTo(-2,-7.5,5,0);ctx.lineTo(10,-4.5);ctx.lineTo(10,4.5);ctx.lineTo(5,0);ctx.quadraticCurveTo(-2,7.5,-9,0);ctx.closePath();go_('#8fd0f0');ctx.beginPath();ctx.arc(-4.5,-1,1.1,0,6.283);ctx.fillStyle=INKED;ctx.fill()}}
      ctx.restore()}}
