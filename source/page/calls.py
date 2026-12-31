# whoever needs something walks to her place, waits at the door, and walks back. She can run into them anywhere on the way. See tale/calls.js. Runs after shun.py
r("    /* ---- what comes next ---- */\n    const calm__=",open(ROOT+'/page/tale/calls.js').read().replace("/*LANE*/",open(ROOT+'/page/tale/lane.txt').read().strip())+"\n    /* ---- what comes next ---- */\n    const calm__=")
r("tools:{move,turnTo,sight},","tools:{move,turnTo,sight,nearest},")
# how long they wait
r("last:2,jobs:2,","last:2,jobs:2,visits:100,linger:90,")
r("  ['Her job'],['jobs','People to help before the story goes on',0,6,1,''],","  ['Her job'],['jobs','People to help before the story goes on',0,6,1,''],['visits','Time between people who need something',20,300,10,'s'],['linger','How long somebody waits at your door',20,300,10,'s'],")
# the story takes whoever it needs, also from the road
r("  function lead(kind){let p=crew[kind];if(p)return p;","  function lead(kind,own){if(!own)TALE.taken(kind);let p=crew[kind];if(p)return p;")
r("sign:p=>signs[p.kind]||null,stays:","/* somebody on the way to her: is there one, do they have something to say, and off they go */called:k=>!!called(k),wants:p=>{const c=called(p.kind);return!!c&&c.p===p&&wants_(c)},comes:k=>!!called(k)||jobs_()&&!TIED.test(k)&&!!comes__(k,null),taken:taken_,/* for testing */come_:comes__,get coming(){return COMING},sign:p=>signs[p.kind]||null,stays:")
# at the door: a knock, whichever way it hangs, and a look around
r("    /* outside her door: from one foot to the other, and is that a noise? */","    /* at her door */\n    knock(t,o){const u=t%8,k=beat(u,.3,1.5);o.rx=-(1.5+.32*A(S(u*10)))*k;o.ux=.05*k;o.hy=u>2.3?.55*S((u-2.3)*1.1):0;o.hx=.04;o.y=u>5.4&&u<7?.03*A(S(t*4.2)):0},\n    /* outside her door: from one foot to the other, and is that a noise? */")
# ---- what they say out there is the same as inside
r("(p.actor?p===s.guest:!j.door||j.st));","(p.actor?p===s.guest:!j.door||j.st||j.out));")
r("if(!ready)return j.door&&!p.actor?null:","if(!ready)return j.door&&!p.actor&&!j.out?null:")
r("j&&!(j.st&&(j.door&&!p.actor||!BAG.has(job(j).k)))","j&&!(j.st&&(j.door&&!p.actor&&!j.out||!BAG.has(job(j).k)))")
r("const about=p=>TUTOR.on||p.led?null:","const about=p=>TUTOR.on||p.led&&!TUTOR.tale.wants(p)?null:")
r("(p.actor?FRIGHT.inside:FRIGHT.door)[(q.i+30)%3]","p.actor?FRIGHT.inside[(q.i+30)%3]:FRIGHT.door[2]")
r("  return{of,about,waits,visit,show}})();","  return{of,about,waits,visit,show,fright}})();")
# ---- the ones who can't leave wait right where they are until she has time for them
r("  const stop=p=>{if(!l().some(","  const stop=p=>{const w=l().find(j=>!j.st&&!j.door&&j.n>=0&&job(j).w===p.kind);if(w)return w.n;if(!l().some(")
# ---- somebody who has had a fright runs all the way. Nobody simply stands there any more
r("who=TOWN.folk.filter(p=>!/priest|hunter|baker|seamstress|shepherd/.test(p.kind)&&!p.led&&!JOBS.mine(p)","who=TOWN.folk.filter(p=>!/priest|hunter|baker|seamstress|shepherd/.test(p.kind)&&!(home&&p.kind==='innkeeper')&&!p.led&&!TUTOR.tale.called(p.kind)&&!JOBS.mine(p)")
cut("  function call(p){const q=now();if(q.door&&q.st===0){","  /* she says yes */","  function call(p){const q=now();if(q.door&&q.st===0){if(TUTOR.tale.comes(p.kind))return;q.door=false}\n    if(p.far&&!p.led)TOWN.back(p);if(!p.led)p.t=Math.min(p.t,.5)}\n")
# nobody has a fright right after somebody else has been there, and the other way around
r("rest=22+die()*20}","rest=T.visits*(1.2+die()*.8)}")
r("if(!q){if(MILL.state()===4&&!trip&&","if(!q&&TUTOR.tale.coming.length)rest=Math.max(rest,T.visits*.4);\n    if(!q){if(MILL.state()===4&&!trip&&")
# ---- in the house. c: see COMING
r("    function*knocks(j){const q0=WORRY.now(),","    function*knocks(c){const j=c.j,q0=WORRY.now(),")
r("yield .45;hideAll();yield 1.7;if(!room)return;","yield .45;hideAll();yield 1.7;if(!room){/* they're still outside, and she's out there now, too */hush_();return}")
r("for(let t=0;t<5&&room&&Math.hypot(you.x-HALL.x,you.z-HALL.z)<1.5&&A(you.y-lower())<.9;t+=D)yield 0;if(!room)return;\n","for(let t=0;t<5&&room&&Math.hypot(you.x-HALL.x,you.z-HALL.z)<1.5&&A(you.y-lower())<.9;t+=D)yield 0;if(!room)return;c.st='in';c.knocked=true;\n")
r("      if(!room){drop_(p);if(j&&!j.st)JOBS.drop(j);return}\n","      /* she has gone out. They come after her */if(!room){drop_(p);there_(c);c.out_=true;c.loose=true;if(ok){c.asked=true;turnBack(c)}return}\n")
r("shout(p,j?'I’ll come back later.':'I’ll wait outside.',2);if(j)JOBS.drop(j);yield 1.2}yield .35;p.face=null;","shout(p,j?'I’ll come back later.':'I’ll wait outside.',2);yield 1.2}else if(!ok&&j&&j.st)yield .2;yield .35;p.face=null;")
r("drop_(p);yield .5;comeOut();yield .9;\n","drop_(p);/* back down the road, or they wait out there until she comes out */if(ok||j){c.asked=ok||!j.st;turnBack(c)}else{there_(c);c.t=c.pat*.4}yield .5;comeOut();yield .9;\n")
# ---- who comes when
r("if(r.done){jr=null;break}","if(r.done){jr=jrc=null;break}")
r("p.y+=(coven.floor(p.x,p.z,0)-p.y)*(1-Math.exp(-14*dt));p.o.g.position.y=p.y}\n","p.y+=(coven.floor(p.x,p.z,0)-p.y)*(1-Math.exp(-14*dt));p.o.g.position.y=p.y}callStep(dt);\n")
r("if(!ok){s.rest=Math.max(s.rest,room?2.2:1.2);return}\n","""if(!ok){s.rest=Math.max(s.rest,room?2.2:1.2);return}
      /* somebody's at the door, or right in front of her */
      {const c=athome()?COMING.find(c=>c.st==='waits'&&!c.knocked&&(c.j?!c.j.st||BAG.has(JOBS.job(c.j).k):WORRY.now()&&WORRY.now().who===c.w&&WORRY.now().st===0)):room?null:COMING.find(c=>c.p&&c.st!=='in'&&c.cool<=0&&wants_(c)&&(!c.j||!c.j.st||BAG.has(JOBS.job(c.j).k))&&gap(c.p,you)<(c.st==='waits'?10.5:8.5)&&!unseen(c.p)&&free_());
        if(c){jr=athome()?knocks(c):meets(c);jrc=c;jw=0;return}}
      if(athome()){/* she goes out and comes back: they knock again */}else for(const c of COMING)c.knocked=false;
""")
r("go=(j,g)=>{jr=g;jw=0};\n","go=(j,g)=>{jr=g;jw=0},busy_=active_().length,/* one at a time, and then nobody for a while. When the story waits for it they come a little sooner */later__=()=>T.visits*(.75+dice()*.5)*(gate_?.45:1);\n")
cut("        const fr=WORRY.now();if(!room)came_=null;\n","        else s.rest=4}\n","""        /* somebody comes to pick it up: when it's done, or when she has everything for it and is about to make it */
        const b=!busy_&&JOBS.open().find(j=>{const q=JOBS.job(j);return j.door&&may(q.w)&&(BAG.has(q.k)||athome()&&BAG.ready(q.k))});
        if(b&&(athome()||gap(PORCH,you)<70)){s.rest=Math.max(12,later__()*.5);comes__(JOBS.job(b).w,b)}
        /* in the village they come over to her, or call her over if they can't get away */
        else if(!room&&near(0,0,34)){if(open<2&&!busy_){const c=k=>{const p=folk_(k),q=gap(p,you);return may(k)&&!p.run&&(TIED.test(k)?!p.path&&q>3&&!sv.jobs.some(j=>!j.st):q<24&&q>4)},j=JOBS.next(c);if(j){const p=folk_(JOBS.job(j).w);s.rest=later__();if(TIED.test(p.kind))j.n=p.n;else go(j,stops(j))}else s.rest=5}else s.rest=5}
        /* and everywhere else they set off to her place. While she's far away nobody does that all the time */
        else if(!busy_&&open<2&&(athome()||dice()<.5)){const j=JOBS.next(k=>!TIED.test(k)&&may(k));if(j){s.rest=later__();if(!comes__(JOBS.job(j).w,j))JOBS.drop(j)}else s.rest=12}
        else s.rest=athome()?8:16
""")
r("        else s.rest=athome()?8:16\n        else s.rest=4}\n","        else s.rest=athome()?8:16}\n")
r("&&!talks[k]&&!WORRY.mine(p)&&!TALK.with(p)","&&!talks[k]&&!called(k)&&!WORRY.mine(p)&&!TALK.with(p)")
r("const jobHalt=()=>{const g=jr;jr=null;jw=0;if(g)try{g.return()}catch(e){}","const jobHalt=()=>{const g=jr;jr=jrc=null;jw=0;if(g)try{g.return()}catch(e){}for(const c of COMING){if(c.j)c.j.out=false;if(c.p)Object.assign(c.p,{idle:null,hid:false})}COMING.length=0;")
