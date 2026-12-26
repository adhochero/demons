/* ================= somebody had a fright =================
   One of the villagers was somewhere, and something came after them. She never just knows about it: they tell her on the square, or they come and wait outside her door while she's at home.
   Mostly it's one of the berserk ones. Now and then it wasn't a devil at all. There is one of these at a time, and only once the mill turns again. What they say is in LINES (FRIGHT).
   sv.worry: who, what, i: which home it is berserk in, r, f: where that is, door: waits outside the coven.
   st: 0 they want to tell her, 1 she'll have a look, 2 it's taken care of, and they want to hear about it */
const WORRY=(()=>{
  let luck_=1+Math.floor(performance.now()*379)%2147483645;const die=()=>(luck_=luck_*16807%2147483647)/2147483647;
  const xz=(r,f)=>[RT.x*r+F.x*f,RT.z*r+F.z*f],far=(x,z)=>Math.hypot(P.position.x-x,P.position.z-z);
  /* what wasn't a devil: where it is, the spot it's best seen from (the lights end there), how close she has to come, how high up it is, how far she has to be past it if it hangs over the way, what she says when she sees it, and who would have known better */
  const NOT={
    goose:{r:-10.5,f:35,s:[-10.6,33.6],q:4.6,y:.4,at:'on the mill road',found:'A goose. A very angry goose.',not:['farmer','shepherd']},
    crow:{r:154.5,f:-35.8,s:[154.4,-38],q:2.8,y:1,at:'in the field at the far farm',found:'It’s only the scarecrow.',not:['farmer']},
    cat:{r:51.1,f:-30,s:[51.7,-30.9],q:3.6,y:.25,at:'outside the last house on the farm road',found:'It’s a cat. It still hasn’t blinked.',not:['girl','farmer']},
    wash:{r:12.2,f:-21.1,s:[12.4,-25],q:7,y:1.8,under:1.2,at:'in the alley by the stone stairs',found:'It’s the washing.',not:['seamstress']}};
  /* how people call a place they have been to. A bit further out it's past it */
  const WHERE={'Berry woods':['in','the berry woods'],'Deep forest':['in','the deep forest'],'The marsh':['in','the marsh'],'The coven':['near','the coven'],'The mill':['behind','the mill'],'The village':['just outside','the village'],'Lakeside':['down by','the lake'],'Travelling show':['by','the travelling show'],
    'Far farm':['by','the far farm'],'The meadow':['in','the meadow'],'The gorge':['by','the gorge'],'Forgotten house':['by','the forgotten house'],'Ember fields':['in','the Ember fields'],'Waterfall':['by','the waterfall'],'Standing stones':['by','the standing stones']};
  function where(r,f){let b=null,l=1e9;for(const[n,a,c,R]of PLACES){if(!WHERE[n])continue;const q=Math.hypot(r-a,f-c)-R;if(q<l){l=q;b=WHERE[n]}}return(l<=6?b[0]:l<=22?'near':'out past')+' '+b[1]}
  const now=()=>sv.worry,put=q=>{sv.worry=q;keep()},someone=()=>{const q=now();return q?TOWN.folk.find(p=>p.kind===q.who):null};
  /* in front of the coven, to the side of the path, so she sees them when she comes out */
  const STEPS=[[-88.4,-90.0],[-90.9,-90.4],[-87.6,-89.0]];
  let rest=9,note=0,look=0,last=null,lastWho=null;
  const known=b=>!!b&&(b.told||b.seen);
  /* it's on the screen, and not under the words that are about to come up. If she just stands there it takes a moment longer */
  let stare=0;const sees=(x,y,z)=>{const[a,b]=onScreen(x,art.lift(x,z)+y,z);return a>innerWidth*.06&&a<innerWidth*.94&&b>innerHeight*.1&&b<$('tip').getBoundingClientRect().top-6};

  /* somebody new. home: she's in the coven, so they can be outside when she opens the door */
  function begin(home){
    const l=[];let sum=0;
    if(!home&&last&&KINDS[last]&&die()<.34)for(const k in NOT){const o=NOT[k];if(far(...xz(o.r,o.f))>14){l.push([k,o,1]);sum++}}
    if(!l.length)for(const k in berserk){const b=berserk[k];if(!b||k==='boss'||k===last)continue;const v=(b.seen?.3:1)/(70+Math.min(Math.hypot(b.r,b.f),Math.hypot(b.r+92,b.f+89)));l.push([k,b,v]);sum+=v}
    if(!l.length)return false;let u=die()*sum,n=0;while(n<l.length-1&&(u-=l[n][2])>0)n++;
    const[what,o]=l[n],no=NOT[what]?NOT[what].not:[],who=TOWN.folk.filter(p=>p.kind!=='priest'&&p.kind!==lastWho&&p.w.fear!==what&&!no.includes(p.kind)&&!p.run&&!TALK.with(p)),p=who[Math.floor(die()*who.length)];if(!p)return false;
    last=what;lastWho=p.kind;put({who:p.kind,what,i:o.g?o.g.i:-1,r:o.r,f:o.f,door:!!home,st:0});call(p);return true}
  /* they come to where she'll find them */
  function call(p){const q=now();if(q.door&&q.st===0){for(const[r,f]of STEPS){const[x,z]=xz(r,f),t={x,z};solid(t,.4);if(Math.hypot(t.x-x,t.z-z)<.02){const[a,b]=xz(-89.9,-87.7);TOWN.send(p,x,z,Math.atan2(a-x,b-z));return}}q.door=false}
    if(p.far)TOWN.back(p);p.t=Math.min(p.t,.5)}
  /* she says yes */
  function yes(){const q=now();put({...q,st:1});show()}
  /* the way there, and from now on its smoke is on the map */
  function show(){const q=now(),b=berserk[q.what];if(b&&b.g.i===q.i)b.told=true;chartFear();TRAIL.set(...NOT[q.what]&&NOT[q.what].s||[q.r,q.f],b?'the dark smoke':'')}
  /* that's that, whatever it was. The one who had the fright will want to hear about it */
  function solved(){const q=now(),m=TRAIL.mark;if(m&&Math.hypot(m.r-q.r,m.f-q.f)<8)TRAIL.clear();put({...q,st:2});note=3.2;const p=someone();if(p)call(p)}
  function calmed(kind){const q=now();if(!q||q.what!==kind||q.st>1)return;if(q.st===1)solved();else{/* it was gone before anybody asked her */put(null);rest=6}}
  function done(){put(null);note=0;rest=22+die()*20}

  const spot=p=>{const n=near(p)[0],s=p.day[n];return s};
  /* the places on their round that are close to the fountain */
  const near=p=>{const l=p.day.map((s,i)=>[Math.hypot(s.x,s.z),i]).sort((a,b)=>a[0]-b[0]);return now().st===2?[l[0][1]]:l.filter(([q],i)=>!i||q<12).map(q=>q[1])};
  function step(dt){
    /* once she has seen one with her own eyes she knows where it is */
    if((look-=dt)<=0){look=.4;if(!room){let c=false;for(const k in berserk){const b=berserk[k];if(!b||b.seen)continue;const d=b.h.d,p=d?d.g.position:null;if(p&&far(p.x,p.z)<13){b.seen=true;c=true}}if(MILL.state()===1&&berserk.spider&&!berserk.spider.told)berserk.spider.told=c=true;if(c)chartFear()}}
    const q=now();
    for(const p of TOWN.folk)if(p.far&&!TALK.with(p)&&(!q||q.who!==p.kind||q.st>0)&&(room||far(p.x,p.z)>24))TOWN.back(p);
    if(!q){if(MILL.state()===4&&!trip&&!me.down&&!emb&&!TALK.on()&&!unrest()&&(rest-=dt)<=0){if(room){if(die()<.65?begin(true):false)return;rest=7}else if(!begin(false))rest=5}return}
    const p=someone();if(!p)return;
    /* a saved game: things are the way they were */
    if(q.st===0&&q.door&&!p.far&&(room||far(...xz(...STEPS[0]))>40))call(p);
    const b=berserk[q.what];if(q.st===1&&b&&b.g.i===q.i&&!b.told){b.told=true;chartFear()}
    if(q.st===1&&NOT[q.what]&&!room&&!trip&&!unrest()){const o=NOT[q.what];let[x,z]=xz(q.r,q.f);if(q.what==='goose')for(const g of HERD.near)if(g.k==='goose'&&Math.hypot(g.x-xz(q.r,q.f)[0],g.z-xz(q.r,q.f)[1])<12&&far(g.x,g.z)<far(x,z)){x=g.x;z=g.z}
      if(far(x,z)>o.q)stare=0;else if(sees(x,o.y,z)&&(!o.under||F.x*(x-P.position.x)+F.z*(z-P.position.z)>o.under)||Math.hypot(vel.x,vel.z)<1&&(stare+=dt)>1.8){stare=0;say(o.found,3);solved()}}
    if(note>0&&q.st>1&&!room&&!trip&&!me.down&&!unrest()&&!emb&&(note-=dt)<=0){note=0;const s=spot(p);say(TALK.NAME[p.kind]+' will want to hear about this.',4.2);TRAIL.set(RT.x*s.x+RT.z*s.z,F.x*s.x+F.z*s.z,TALK.NAME[p.kind].replace('The ','the '))}}
  /* for testing: the next one right away */
  function again(){if(MILL.state()<4)MILL.set(4);stop();rest=1.5}
  function stop(){for(const p of TOWN.folk)if(p.far)TOWN.back(p);put(null);TRAIL.clear();rest=9;note=stare=0}
  /* is it standing next to her while they talk about it */
  const here=()=>{const q=now();return!!q&&!!pet&&pet.kind===q.what&&pet.g.visible&&dist2(pet.g.position,P.position)<4};
  return{NOT,step,yes,show,done,calmed,known,where,near,again,stop,here,now,mine:p=>{const q=now();return!!q&&q.who===p.kind},at:()=>{const q=now();return NOT[q.what]?NOT[q.what].at:where(q.r,q.f)},
    /* while somebody is waiting for her to do something about it, it stays where it is */
    den:(g,kind)=>{const q=sv.worry;return q&&q.st<2&&q.what===kind?q.i===g.i?DENS[g.i]:null:MILL.den(g,kind)},
    load:o=>o&&typeof o==='object'&&MILL.state()===4&&TOWN.folk.some(p=>p.kind===o.who&&p.kind!=='priest')&&(NOT[o.what]||KINDS[o.what])&&[0,1,2].includes(o.st)&&isFinite(o.r)&&isFinite(o.f)&&Number.isInteger(o.i)?{who:o.who,what:o.what,i:o.i,r:+o.r,f:+o.f,door:!!o.door,st:o.st}:null}})();
sv.worry=WORRY.load(sv.worry);
