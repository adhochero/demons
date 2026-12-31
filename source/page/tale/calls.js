
    /* ================= on the way to her =================
       Whoever needs something and can get away from their work comes to her place. On foot: out of the village, down the road, along the shore and up to her door, and later the same way back. If she isn't there they wait for a while.
       Wherever she runs into them they stop and ask right there. The baker, the seamstress and the innkeeper can't leave, so they wait until she comes to the village. The priest would never come.
       As long as she can't see somebody, all that happens is that they get further along their way.
       w: who, j: what they need, or null if something has scared them (see WORRY), way: where they walk, s: how many metres of it they've done, asked: whether she has heard them out
       st: comes, waits (at her door), in (in her house, see knocks), talks (somewhere outside), goes (back home) */
    const COMING=[],TIED=/baker|seamstress|innkeeper|priest/,PACE_={girl:2.7,farmer:1.9,digger:1.9,shepherd:2.3,woodcutter:2.2,hunter:2.5},eyed={};let jrc=null,eye__=0,idle_=0;
    const LANE='/*LANE*/'.split(' ').map(q=>at(...q.split(',').map(Number))),KNOCK=at(-90.55,-88.0),ASIDE=[at(-91.15,-88.75),at(-88.2,-89.75)],called=k=>COMING.find(c=>c.w===k),active_=()=>COMING.filter(c=>c.st!=='goes');
    const unseen_=q=>unseen(q)||gap(q,you)>34,athome=()=>room&&!NAVE.in,yard=()=>athome()||!room&&gap(PORCH,you)<26;
    const line_=l=>{const o=[{x:l[0].x,z:l[0].z,s:0}];for(const q of l){const a=o[o.length-1],d=gap(a,q);if(d>.05)o.push({x:q.x,z:q.z,s:a.s+d})}return o};
    const spot_=(w,s)=>{let i=1;while(i<w.length-1&&w[i].s<s)i++;const a=w[i-1],b=w[i]||a,t=lim((s-a.s)/(b.s-a.s||1),0,1);return{x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t}};
    const laneAt=p=>{let b=0,d=1e9;LANE.forEach((q,i)=>{const m=gap(q,p);if(m<d){d=m;b=i}});return[b,d]};
    /* from wherever somebody is to her door: through the streets first, if they're still in the village */
    function wayTo(p,end){const off=p.x>9e3,[i,d]=off?[0,0]:laneAt(p),l=off?[]:[p];if(!off&&i<2&&d>1.5){const k=TOWN.tools.nearest(p);if(k)for(const n of TOWN.route(k,'w3'))l.push(TOWN.N[n])}
      return line_([...l,...LANE.slice(i<2?0:i+(gap(LANE[i],p)<1.2?1:0)),end])}
    const wayBack=p=>line_([p,...LANE.slice(0,laneAt(p)[0]+1).reverse()]);
    const sets_=(c,w)=>{c.way=w;c.L=w[w.length-1].s;c.s=0;c.s1=-9;c.due=2.5};
    /* somebody sets off. If nobody has looked at them for a while they may have done that long ago */
    function comes__(w,j){const p=folk_(w);if(!p||called(w)||crew[w]||gone.has(w))return null;const c={w,j,p:null,st:'comes',t:0,v:j?PACE_[w]||2.2:3.3,asked:false,cool:0,knocked:false,pat:j?T.linger:T.linger*1.5};sets_(c,wayTo(p,KNOCK));
      let s=Math.min(c.v*(now2-(eyed[w]===undefined?-1e4:eyed[w])),athome()?c.L-c.v*(5+dice()*9):c.L*(.4+.9*dice()));if(!athome())while(s>0&&(s=Math.min(s,c.L))>0&&(!unseen_(spot_(c.way,s))||gap(spot_(c.way,s),you)<24))s-=2;
      c.s=Math.max(0,s);if(j){j.door=true;j.out=true}else JOBS.s.rest=Math.max(JOBS.s.rest,T.visits*.8);COMING.push(c);if(c.s>=c.L-.4)there_(c);return c}
    const there_=c=>{c.st='waits';c.t=0;c.s=c.L;if(c.p){c.p.act='knock';c.p.since=0}};
    const turnBack=c=>{JOBS.s.rest=Math.max(JOBS.s.rest,T.visits*.55*(gate_?.45:1));sets_(c,wayBack(c.p&&!room?c.p:KNOCK));c.st='goes';c.v=PACE_[c.w]||2.2;c.t=0};
    /* she can see them: from here on they really walk */
    function body_(c){let p=c.p;if(p&&crew[c.w]===p&&!c.loose)return p;p=c.p=lead(c.w,true);c.loose=false;let q=spot_(c.way,c.s);const w=c.st==='waits',b=spot_(c.way,Math.min(c.L,c.s+1));if(w)q=c.out_?ASIDE[0]:active_().indexOf(c)>0?ASIDE[1]:KNOCK;
      put(p,q.x,q.z,w?c.out_?way(q,you):way(q,PORCH):way(q,b));Object.assign(p,{v:w?0:c.v*.8,face:w?p.yaw:null,eye:null,hid:false,fear:0,act:w&&!c.out_?'knock':'stand',since:0,idle:()=>says_(c)});c.out_=false;return p}
    /* is there something to talk about: what they came for, or what she has made for them */
    const wants_=c=>!c.asked&&!c.over||!!(c.j&&c.j.st&&sv.jobs.includes(c.j)&&BAG.has(JOBS.job(c.j).k));
    const says_=c=>{const q=WORRY.now();return wants_(c)&&(c.j?JOBS.says(c.p):q&&q.who===c.w&&LINES.fright(c.p))||[[c.j&&c.j.st?'I’ll come by later and pick it up.':'Have a good day!','happy']]};
    /* home again, or not needed any more. Where she can see it they just go on with their day from there */
    function home_(c){COMING.splice(COMING.indexOf(c),1);const j=c.j,p=c.p,q=WORRY.now();if(j){j.out=false;if(!j.st)JOBS.drop(j)}else if(!c.asked&&q&&q.who===c.w&&q.st===0)q.door=false;
      if(!p||crew[c.w]!==p)return;const o={x:p.x,z:p.z,yaw:p.yaw},near_=!room&&gap(p,you)<60;p.idle=null;p.hid=false;release(c.w);TOWN.late(p,0);if(near_&&p.x<9e3){Object.assign(p,o,{t:0,v:0});TOWN.setOff(p,p.n,laneAt(p)[0]<4?'w3':TOWN.tools.nearest(p)||'w3');p.o.g.visible=true}}
    /* the story needs everybody, or this one */
    function taken_(k){const c=called(k);if(!c)return;if(jrc===c){const g=jr;jr=jrc=null;jw=0;if(g)try{g.return()}catch(e){}}COMING.splice(COMING.indexOf(c),1);if(c.j){c.j.out=false;if(!c.j.st)JOBS.drop(c.j)}const p=crew[k];if(p)Object.assign(p,{to:null,then:null,idle:null,face:null,eye:null,act:'stand',hid:false,fear:0})}
    function callsOff(){for(const c of[...COMING]){if(c===jrc||c.st==='in')continue;if(room||!c.p||unseen(c.p)&&gap(c.p,you)>6)home_(c);else if(!c.over){c.over=true;c.asked=true;if(c.st!=='goes')turnBack(c)}}}
    const HEY={comes:['Apothecary! I was on my way to you!','Oh good, there you are!'],waits:['There you are!','I’ve been knocking!'],goes:['There you are! I was just at your door.']},hey_=(c,s)=>{const l=HEY[s]||HEY.comes;return c.j&&c.j.st&&s!=='goes'?'There you are!':l[(c.w.length+sv.cures)%l.length]};
    /* outside: they've seen her, come over and ask. tapped: she came to them */
    function*meets(c,tapped){const p=c.p,was=c.st;c.st='talks';let ok=false;const scare_=()=>unrest()||demons.some(d=>d.mad&&!d.dead&&!d.stun&&gap(d.g.position,p)<9.5),gone__=()=>room||crew[c.w]!==p;p.to=p.then=null;p.act='stand';p.since=0;
      if(!tapped){p.face=way(p,you);p.wave=1.4;shout(p,hey_(c,was),2.2);yield .5;let st=0,sx=p.x,sz=p.z;
        for(let t=0;t<8&&!gone__()&&!scare_()&&!trip&&!p.talk;t+=D){const q=gap(p,you),v=q>6?3.8:2.6;if(q<2.3||q>15)break;if((st+=D)>.7){const m=Math.hypot(p.x-sx,p.z-sz);sx=p.x;sz=p.z;st=0;if(m<.5&&q>3)break}p.then=null;p.to={x:you.x+(p.x-you.x)/q*1.8,z:you.z+(p.z-you.z)/q*1.8,v};yield 0}
        if(crew[c.w]===p)p.to=null;if(!p.talk)TALK.forget(p)}
      if(!gone__()&&!scare_()&&(gap(p,you)<5||p.talk))for(let t=0,n=0;t<14&&!ok&&!gone__()&&!scare_()&&(gap(p,you)<8||p.talk);t+=D){p.face=way(p,you);if(!TALK.on()&&free_()&&Math.hypot(vel.x,vel.z)<3.6&&gap(p,you)<3.6&&(n-=D)<=0){n=5;TALK.ask(p)}if(TALK.with(p)){t=0;while(TALK.on())yield 0;if(TALK.heard(p))ok=true;else{TALK.forget(p);t=8}}yield 0}
      if(crew[c.w]!==p||!COMING.includes(c))return;p.face=null;if(ok){c.asked=true;const j=c.j;yield .3;turnBack(c);if(j&&j.st&&sv.jobs.includes(j)){yield .6;look_up()}return}
      /* she had no time. They go on to her door and wait there, or on home */
      c.cool=14;if(was==='goes')turnBack(c);else{const d=gap(p,KNOCK);sets_(c,d<9?line_([p,KNOCK]):wayTo(p,KNOCK));c.st='comes'}}
    function callStep(dt){
      if(!room&&(eye__-=dt)<0){eye__=.3;for(const p of TOWN.folk)if(p.x<9e3&&!unseen_(p))eyed[p.kind]=now2}
      /* the ones who can't get away call her over when she comes by */
      if(!room&&!on&&!acts)for(const j of sv.jobs)if(!j.st&&!j.door){const p=folk_(JOBS.job(j).w),q=gap(p,you);if(q>30)j.hi=0;else if(!j.hi&&q<9&&!p.led&&!p.talk&&!p.run&&!unseen(p)&&calm__()&&sayT<=0){j.hi=1;p.wave=1.5;shout(p,{baker:'Apothecary! Do you have a minute?',seamstress:'Over here, dear!',innkeeper:'Love! Do you have a minute?'}[p.kind]||'Apothecary!',2.2)}}
      if(!COMING.length)return;idle_=jobs_()?0:idle_+dt;if(idle_>1.5)callsOff();for(const c of[...COMING])oneCall(c,dt)}
    function oneCall(c,dt){c.cool-=dt;if(c.st==='in')return;const moves=c.st==='comes'||c.st==='goes';
      if(room){c.loose=true;c.out_=athome();if(moves)c.s+=c.v*dt}
      else{const p=body_(c);if(c.st==='talks')return;/* she has tapped them */if(p.talk){p.to=p.then=null;if(!jr&&wants_(c)){jr=meets(c,true);jrc=c;jw=0}return}
        const far_=gap(p,you)>80,n=SHUN.on?SHUN.near(p.x,p.z):null;
        /* something is raging close by: they stay away from it */
        if(n&&n.q<15&&!far_){p.then=null;p.fear=Math.min(1,p.fear+dt*3);if(n.q<9.5){const a=way(n,p);p.to={x:p.x+S(a)*3,z:p.z+C(a)*3,v:3.6}}else{p.to=null;p.face=way(p,n)}c.s1=-9;return}
        p.fear=Math.max(0,p.fear-dt*.8);
        if(moves&&far_){c.s+=c.v*dt;const q=spot_(c.way,c.s);p.x=q.x;p.z=q.z;p.to=null}
        else if(moves){/* how far they've come: the closest spot of the way, not far from the last one */let b=c.s,bd=1e9;for(let s=Math.max(0,c.s-1.6);s<=Math.min(c.L,c.s+4);s+=.4){const d=gap(spot_(c.way,s),p);if(d<bd){bd=d;b=s}}c.s=b;
          const q=spot_(c.way,Math.min(c.L,c.s+2.6)),e=c.L-c.s<2.6,a=way(p,q),h=wrap(way(p,you)-a),k=gap(p,you),o=k<2.4&&A(h)<1&&!e?(h>0?-1:1)*1.15*lim((2.4-k)/1.1,0,1):0;p.face=null;p.then=null;p.to={x:q.x+C(a)*o,z:q.z-S(a)*o,v:c.v,hard:!e};if(p.act!=='stand')p.act='stand';
          /* stuck on something */if((c.due-=dt)<0){c.due=2.5;if(c.s-c.s1<.8&&c.s1>=0&&k>1.6){if(unseen_(p)){c.s=Math.min(c.L,c.s+2.5);const u=spot_(c.way,c.s);p.x=u.x;p.z=u.z}else p.ghost=1.3}c.s1=c.s}}
        else if(c.st==='waits'){const q=active_().indexOf(c)>0?ASIDE[1]:KNOCK,l=gap(p,q),k=gap(p,you);/* she's right there: a step to the side, and they look at her */const to_=c.cool>0&&k<7;if(l>(to_?1.8:.6)){if(!p.to)p.to={x:q.x,z:q.z,v:1.6}}else if(!p.to){p.face=to_?way(p,you):way(p,PORCH);const act=to_?'stand':'knock';if(p.act!==act){p.act=act;p.since=0}}}}
      if(c.st==='comes'&&c.s>=c.L-.45)there_(c);else if(c.st==='goes'&&c.s>=c.L-.6){home_(c);return}
      if(c.st==='waits'){/* while she's here they have time, unless what they've come for isn't done yet */if(!yard()||c.j&&c.j.st&&!BAG.has(JOBS.job(c.j).k))c.t+=dt;/* long enough. Another time */if(c.t>c.pat&&c!==jrc)turnBack(c)}}
