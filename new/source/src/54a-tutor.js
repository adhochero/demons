/* ================= the story: how things are done =================
   You're the new apothecary, and a boat brings you in. Everything that happens is a script: it says what comes next, waits until it's done, and plays its scenes.
   This file is for how things are done: time that slows down, people who take part, what they say, the hand that shows how, the camera. What happens is in the files after it: 54c the road, 54d the rest of Part 1, and so on.
   The road (TALE.ROAD) is a list of parts. sv.tut is the one you're in, 99 means it's over. After that sv.ch is the chapter and sv.did what has happened in it. After a reload it goes on from there.
   sv.know has what you've got and what you've learned. Nothing is on the screen before you need it */
const TUTOR=(()=>{
  const S=Math.sin,C=Math.cos,A=Math.abs,wrap=a=>Math.atan2(S(a),C(a)),lim=(v,a,b)=>v<a?a:v>b?b:v,ease=u=>{u=lim(u,0,1);return u*u*(3-2*u)};
  const xz=(r,f)=>[RT.x*r+F.x*f,RT.z*r+F.z*f],at=(r,f)=>{const[x,z]=xz(r,f);return{x,z}},gap=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),way=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z),you=P.position;
  const $c=document.body.classList,box=$('shout'),poke=$('poke'),dusk=$('slow');
  /* the way from the docks to her door, every two metres: right, up. Through the village and past the church. STOP: where the farmer stops to talk, and where the bushes start to shake, that many metres from the docks */
  const ROAD0=[[52.4,-131.0],[51.9,-129.0],[51.5,-127.0],[51.0,-124.9],[50.6,-123.1],[50.1,-121.3],[49.6,-119.3],[49.0,-117.3],[48.3,-115.3],[47.6,-113.4],[46.9,-111.8],[46.0,-109.8],[45.1,-108.2],[44.1,-106.3],[43.2,-104.7],[42.2,-102.9],[41.1,-101.2],[40.1,-99.4],[39.0,-97.7],[38.0,-96.1],[36.9,-94.3],[35.9,-92.7],[34.8,-90.9],[33.8,-89.4],[32.8,-87.6],[31.7,-85.9],[30.7,-84.2],[29.7,-82.4],[28.6,-80.6],[27.6,-79.0],[26.5,-77.1],[25.6,-75.5],[24.5,-73.7],[23.5,-72.1],[22.4,-70.4],[21.4,-68.6],[20.3,-67.0],[19.3,-65.4],[18.2,-63.7],[17.0,-62.0],[15.9,-60.4],[14.5,-58.7],[13.4,-57.4],[11.9,-55.7],[10.7,-54.3],[9.4,-52.9],[7.9,-51.4],[6.6,-50.0],[5.3,-48.5],[4.2,-46.8],[3.0,-45.0],[2.0,-43.3],[1.2,-41.5],[0.5,-39.7],[0.2,-37.7],[0.2,-35.6],[0.2,-33.6],[0.1,-31.8],[0.0,-29.7],[-0.0,-27.8],[-0.1,-25.8],[-0.2,-23.7],[-0.2,-21.8],[-0.3,-19.7],[-0.4,-17.7],[-0.4,-15.7],[-0.5,-13.7],[-0.6,-11.6],[-0.8,-9.8],[-1.1,-7.7],[-1.5,-5.8],[-2.3,-3.8],[-3.5,-2.5],[-5.5,-3.1],[-6.9,-4.2],[-8.4,-5.5],[-10.2,-6.6],[-11.9,-7.6],[-13.2,-9.1],[-14.2,-10.7],[-15.4,-12.5],[-17.0,-13.7],[-18.7,-14.3],[-20.8,-14.9],[-22.6,-15.6],[-24.3,-16.6],[-25.8,-17.9],[-26.9,-19.6],[-27.6,-21.4],[-28.2,-23.5],[-28.6,-25.4],[-29.0,-27.3],[-29.3,-29.2],[-29.5,-31.2],[-29.7,-33.2],[-29.8,-35.2],[-29.9,-37.2],[-29.9,-39.3],[-29.8,-41.3],[-29.7,-43.3],[-29.5,-45.3],[-29.2,-47.3],[-28.9,-49.3],[-28.7,-51.3],[-28.6,-53.2],[-28.6,-55.2],[-28.7,-57.2],[-28.8,-59.2],[-29.1,-61.2],[-29.4,-63.2],[-29.9,-65.2],[-30.3,-67.1],[-30.8,-69.0],[-31.5,-70.9],[-32.1,-72.6],[-32.9,-74.6],[-33.8,-76.4],[-34.7,-78.1],[-35.7,-79.9],[-36.8,-81.6],[-37.9,-83.3],[-39.2,-84.9],[-40.4,-86.2],[-42.0,-87.6],[-43.5,-88.7],[-45.4,-89.8],[-47.2,-90.8],[-48.8,-91.5],[-50.8,-92.3],[-52.8,-93.0],[-54.5,-93.6],[-56.5,-94.3],[-58.4,-94.8],[-60.4,-95.3],[-62.2,-95.7],[-64.3,-96.1],[-66.2,-96.4],[-68.2,-96.6],[-70.2,-96.8],[-72.2,-97.0],[-74.3,-97.0],[-76.3,-96.9],[-78.1,-96.7],[-80.1,-96.3],[-82.2,-95.8],[-83.9,-95.3],[-86.0,-94.8],[-88.2,-94.1],[-88.8,-92.5],[-89.2,-90.6]].map(([r,f])=>at(r,f)),STOP=40,
    /* and from where the first one came out of the bushes straight to the church: along the shore, and then across the grass */ROAD1=[...ROAD0.slice(0,21),...[[35.8,-92.6],[34.6,-91.1],[32.9,-90.0],[31.0,-89.5],[29.0,-89.5],[27.0,-89.9],[25.1,-90.5],[23.2,-91.1],[21.3,-91.7],[19.4,-92.2],[17.4,-92.7],[15.5,-93.2],[13.5,-93.7],[11.6,-94.0],[9.6,-94.3],[7.6,-94.5],[5.6,-94.6],[3.6,-94.6],[1.6,-94.6],[-0.4,-94.5],[-2.4,-94.3],[-4.4,-94.2],[-6.4,-94.0],[-8.3,-93.8],[-10.3,-93.5],[-12.3,-93.0],[-14.2,-92.4],[-16.0,-91.6],[-17.7,-90.6],[-19.3,-89.3],[-20.8,-88.0],[-22.2,-86.6],[-23.5,-85.0],[-24.7,-83.4],[-25.8,-81.8],[-26.9,-80.1],[-27.9,-78.4],[-28.8,-76.6],[-29.6,-74.8],[-30.3,-72.9],[-30.9,-71.0],[-31.0,-69.0],[-30.7,-67.0]].map(([r,f])=>at(r,f))];let ROAD=ROAD0,walk_=false;
  /* what you've got and what you've learned */
  const has=new Set(sv.know),no=k=>!has.has(k);
  function dress(){for(const k of['map','stam','heart','book','bag'])$c.toggle('no-'+k,no(k))}
  function give(...l){let n=0;for(const k of l){if(has.has(k))continue;n++;has.add(k);if(/^s\d/.test(k))pop.t[+k[1]]=1;if(k==='map')nudge('mapw');if(k==='book')nudge('bookb')}if(n){sv.know=[...has];keep();dress()}}
  const lose=(...l)=>{for(const k of l)has.delete(k);sv.know=[...has];dress()};
  let on=false,part=0,run=null,wait=0,hold=false,aims=false,rides=null,rolls=0,fresh=false,D=0,still=false,deep=false;

  /* ================= time =================
     For the few things that can't wait until you've read how they work it nearly stands still, and once you've done it it picks up speed again. The hands on the screen keep their own time */
  let pace=1,slowly=null,rt=0;
  /* waits, by the clock on the wall */
  function*real(s){const e=rt+s;while(rt<e)yield 0}
  /* f: how fast it goes meanwhile, 0 to 1. o: what stays bright */
  function slow(f,o){slowly=f;const[x,y]=onScreen(o.x,.8,o.z);dusk.style.setProperty('--x',lim(x,40,cw-40).toFixed(0)+'px');dusk.style.setProperty('--y',lim(y,90,ch-150).toFixed(0)+'px');/* what's holding on to the screen from before lets go */sh&&(sh.T=Math.min(sh.T,sh.t+.5))}
  const fast=()=>{slowly=null;aims=false};
  function clock(dt){rt+=dt;COMPASS.step(dt);if(slowly&&(trip||me.down))slowly=null;const a=slowly?lim(slowly(),0,1):1;if(a<pace)pace+=(a-pace)*(1-Math.exp(-13*dt));else pace=Math.min(a,pace+dt*(.26+2.2*pace));if(a===1&&pace>.995)pace=1;
    const v=ease((1-pace)/.93);if(v>0!==!dusk.hidden)dusk.hidden=!(v>0);if(v>0)dusk.style.opacity=v.toFixed(3);return dt*pace}

  /* ================= people who take part =================
     While the story needs somebody they don't go about their day. They go to a spot (to, then the ones in then), or along the road a few steps ahead of you (road), or wait there (waits).
     eye: what they look at. fear: how scared they are, 0 to 1 */
  /* how far along the road somebody is. Looks around where they were, and everywhere if that is far off */
  function far(o,p,w=16){let b=0,bd=1e9;const look=(i0,i1)=>{for(let i=Math.max(0,i0);i<=Math.min(ROAD.length-2,i1);i++){const a=ROAD[i],c=ROAD[i+1],x=c.x-a.x,z=c.z-a.z,l=x*x+z*z||1,t=lim(((p.x-a.x)*x+(p.z-a.z)*z)/l,0,1),d=Math.hypot(p.x-a.x-x*t,p.z-a.z-z*t);if(d<bd){bd=d;b=(i+t)*2}}};
    look(Math.floor((o.s-w)/2),Math.ceil((o.s+w)/2));if(bd>9)look(0,ROAD.length);o.s=b;o.d=bd;return b}
  const on_=s=>{const k=lim(s/2,0,ROAD.length-1.001),i=k|0,t=k-i,a=ROAD[i],b=ROAD[i+1];return{x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t}};
  const me_={s:0,d:0},crew={};
  function lead(kind,own){if(!own)TALE.taken(kind);let p=crew[kind];if(p){if(p.off){p.off=false;p.to=p.then=null}return p}p=TOWN.folk.find(p=>p.kind===kind);if(TALK.with(p))TALK.stop();if(!p.o)TOWN.arrive();if(!p.far)p.far=p.day;
    Object.assign(p,{led,jam:0,ghost:0,day:[{x:p.x,z:p.z,at:p.yaw,act:'stand',t0:1e9,t1:1e9,node:null}],n:0,act:'stand',path:null,run:null,scare:0,dodge:0,start:0,sx:0,sz:0,sv:0,wave:0,v:0,since:0,s:0,foot:0,to:null,then:null,road:null,waits:false,eye:null,face:null,fear:0,off:false,wear:null,aside:false,hides_:false,idle:null});
    if(kind==='hunter'){p.stab=null;p.after=()=>wield(p)}
    p.wear=W=>{const q=Math.max(p.fear,p.shy||0);if(q>.02){W.mood='scared';W.hx-=.10*q;W.ux-=.08*q;W.lx=lerp(W.lx,-2.45,q);W.lz=lerp(W.lz,-.35+.12*S(now2*17),q);if(kind!=='hunter')W.rx=lerp(W.rx,-1.0,q);W.y+=.010*q*A(S(now2*31))}};
    return crew[kind]=p}
  function put(p,x,z,a){Object.assign(p,{x,z,yaw:a,to:null,then:null,road:null,v:0,path:null});far(p,p);p.o.g.position.set(x,art.lift(x,z),z);p.o.g.rotation.y=a;p.o.g.visible=true}
  /* back to what they do all day. Nobody sees that */
  function release(kind){const p=crew[kind];if(!p)return;delete crew[kind];if(p.stab){p.stab=null;wield(p)}p.led=p.wear=p.after=null;p.fear=0;p.o.arms.forEach(a=>a&&a.rotation.set(0,0,0));if(p.path===1)p.path=null;TOWN.back(p);/* she was out of breath a moment ago, so she can't be at her stall before you are */if(kind==='farmer'&&JOBS.stop(p)<0)TOWN.late(p,75)}
  /* they walk off, and are gone once they're off the screen */
  function leaves(p,l,v){p.waits=false;p.road=null;p.eye=p.face=null;p.off={v,t:0,n:0,x:p.x,z:p.z};p.then=l.map(q=>({x:q.x,z:q.z,v}));p.to=p.then.shift()}
  /* a sick devil turns up right where somebody is standing, and there's nothing that keeps them there any more: off they go. Otherwise they'd stand there and watch, and she could never dispel it */
  function scared_(p,dt){const o=p.off,d=p.talk||TALK.with(p)?null:demons.find(d=>!d.dead&&(d.mad||d.stun&&!d.odd&&!d.bye)&&d.g.visible&&gap(d.g.position,p)<10);o.w=d?(o.w||0)+dt:0;if(o.w<.8)return;if(now2>(p.eek||0)){p.eek=now2+40;float(p.x,p.z,(p.o.tall||1.6)+.35,'!','#ff7d9a')}p.fear=1;leaves(p,[from(p,6,26,0,true,[d.g.position])],3.8)}
  /* something is in the way, or she has come after them and they're still on the screen: then they go somewhere else. If there's no way at all they walk through whatever it is */
  function onward(p,dt){const o=p.off;if(p.talk){o.t=0;return}if(p.to&&(o.t+=dt)<1.3)return;const stuck=p.to&&Math.hypot(p.x-o.x,p.z-o.z)<.7;o.t=0;o.x=p.x;o.z=p.z;if(p.to&&!stuck)return;if(stuck)o.n++;const q=from(p,5,26);p.jam=0;p.then=null;p.to={x:q.x,z:q.z,v:o.v}}
  const unseen=p=>{const[a,b]=onScreen(p.x,.8,p.z);return a<-50||a>cw+50||b<-70||b>ch+90};
  function led(p,dt){const hx=you.x-p.x,hz=you.z-p.z,q=Math.hypot(hx,hz)||1e-3,toHer=Math.atan2(hx,hz),K=TOWN.tools;let want=0,go=null;p.since+=dt;p.hi=p.t=99;p.wave=Math.max(0,p.wave-dt);
    if(p.talk);
    else if(p.to){const x=p.to.x-p.x,z=p.to.z-p.z,l=Math.hypot(x,z),on_=p.then&&p.then.length;if(l<(on_?p.to.v>3?.8:.6:.12)){if(on_)p.to=p.then.shift();else{if(p.to.a!==undefined)p.face=p.to.a;p.to=null}}else{go=Math.atan2(x,z);want=Math.min(p.to.v||1.8,on_?99:.4+l*(p.to.hard?9:2.6))}
      /* something is in the way: around it */
      if(go!==null){if(p.v<want*.35&&p.since>.5){p.jam=(p.jam||0)+dt}else p.jam=Math.max(0,(p.jam||0)-dt*2);if(p.jam>.25)go+=1.15*(p.jam%2.4<1.2?1:-1)}}
    else if(p.road!==null){far(p,p,8);const a=on_(p.s),b=on_(p.s+2),x=b.x-a.x,z=b.z-a.z,l=Math.hypot(x,z)||1,side=A(x*RT.x+z*RT.z)/l,
        /* she stays on the screen: closer when the road goes sideways and the phone is held upright */
        L=lim(lerp(4.6,Math.tan(cam.fov*Math.PI/360)*cam.aspect*DIST*.62,side),2.1,6)*(p.rush?1.25:1)+(p.rush?.8:0),/* next to the road that says nothing: there it's how far away you are */ahead_=p.d>2.5||me_.d>4?gap(p,you):p.s-me_.s,hv=Math.max(0,(vel.x*x+vel.z*z)/l);
      let v=ahead_>L+2.6?0:hv+(L-ahead_)*1.5+.8;v=p.waits||p.s>=p.road-.06?0:Math.min(v,p.rush||6.4,(p.road-p.s)*2.4+.5);want=p.v>.1?(v<.15?0:v):v>.45?v:0;
      if(want>.5&&p.v<want*.3){if((p.jam=(p.jam||0)+dt)>1.1){p.jam=0;p.ghost=1.4}}else p.jam=Math.max(0,(p.jam||0)-dt*2);if(want){const t=on_(Math.min(p.s+1.5,p.road)),up=(-z*F.x+x*F.z)/l>0?1:-1,o=.55*lim((p.road-p.s)/2,0,1);go=Math.atan2(t.x-z/l*up*o-p.x,t.z+x/l*up*o-p.z)}}
    /* a hit is about to land right there: out of it first, whatever the story wants */
    let x_=p.talk||p.sits||p.stab?null:SHUN.person(p,dt);/* but somebody who has somewhere to be only waits for a moment, and then runs past. Or they'd stand there for as long as she fights, and she couldn't even cast, because they're watching */if(x_&&p.to){p.held=(p.held||0)+dt;if(p.held>4.2)p.held=0;else if(p.held>1.6)x_=null}else p.held=Math.max(0,(p.held||0)-dt*.4);p.shy=x_?1:Math.max(0,(p.shy||0)-dt*1.4);if(x_){go=x_.a;want=x_.a===null?0:x_.v;p.jam=0}
    const e=p.eye,toIt=e?Math.atan2(e.x-p.x,e.z-p.z):0,/* aside: somebody who says something to the others */f=p.talk&&!p.aside?toHer+lim(wrap(YAW-toHer),-.80,.80):e?toIt:p.face!==null?p.face:toHer+lim(wrap(YAW-toHer),-.45,.45);K.turnTo(p,go===null?f:go,go===null?6:9,dt);
    const u=wrap((e?toIt:toHer)-p.yaw),n=p.talk?lim(u,-.5,.5)*.6:(e||q<9)&&A(u)<2.2?lim(u,-1,1)*(go===null?1:.75):0;p.look+=(n-p.look)*(1-Math.exp(-5*dt));
    /* she's standing right in the way: around her */if(go!==null&&!p.talk){const k=wrap(toHer-go);if(q<1.3&&A(k)<1.05||p.by&&q<1.6&&A(k)<1.5){if(!p.by)p.by=k>0?-1:1;go+=p.by*lim(1.9-q*.75,.5,1.35)}else p.by=0}
    p.v+=(want-p.v)*(1-Math.exp(-(want>p.v?7:9)*dt));if(p.v<.02&&!want)p.v=0;p.path=p.v>.3?1:null;const x0=p.x,z0=p.z;if(p.v>.02&&go!==null){if(p.off&&p.off.n>5||p.ghost>0){p.ghost=Math.max(0,(p.ghost||0)-dt);p.x+=S(go)*p.v*dt;p.z+=C(go)*p.v*dt}else K.move(p,go,p.v,dt);const m=Math.hypot(p.x-x0,p.z-z0)/Math.max(1e-6,dt);if(m<p.v*.4)p.v=Math.max(.3,m)}
    if(q<.74&&!p.talk&&!p.sits)K.move(p,toHer+Math.PI,Math.min(2.2,(.74-q)*9),dt);
    if(p.v>3.6&&(p.foot-=dt)<0){p.foot=.11;puff(p.x-S(p.yaw)*.3,p.z-C(p.yaw)*.3,-S(p.yaw)*.4,-C(p.yaw)*.4)}}

  /* ================= what they say ================= */
  let lines=null,talker=null,sh=null;
  /* in passing, over somebody's head */
  function shout(p,t,T){sh={p,t:0,T:T||1.5+t.length*.052};EARS.shout(p,t,sh.T);box.textContent=t;box.hidden=false;sh.w=box.offsetWidth;sh.h=box.offsetHeight;box.classList.remove('off')}
  const hush_=()=>{if(sh){sh=null;box.classList.add('off')}};
  /* a proper talk with somebody. They come over to you and start, and nothing goes on before you've heard them out. If you leave in the middle of it they wait for you, and a tap on them picks up where you left off. If you walk off they come after you.
     loose: it isn't that important. If you're far away by then, never mind (false) */
  /* where a finger can get to them: in the picture, and not under the thumbstick */
  const reach_=p=>{const[x,y]=onScreen(p.x,p.o.g.position.y+p.o.tall*.55,p.z);return x>26&&x<cw-26&&y>62&&y<ch-34&&Math.hypot(x-cx,y-cy)>T.R*1.2};
  const asks=p=>hint(/seamstress|farmer|girl|innkeeper/.test(p.kind)?'Tap her to talk':'Tap him to talk',SHOW.tap(()=>({x:p.x,y:p.o.g.position.y,z:p.z,h:p.o.tall}),()=>[[p.o,()=>TALK.ask(p)]]));
  function*chat(p,l,loose){TALK.forget(p);lines=l;talker=p;for(let late=0,left=false,t=0;;){
      if(room||trip){if(tip_)done();yield .2;continue}
      while(gap(you,p)>(left?6.5:3.4)||left&&gap(you,p)>2.4&&!reach_(p)||unrest()){if(tip_)done();t=0;if(gap(you,p)>32){if(loose){lines=null;return false}if(unseen(p)){const u=from(you,8,17);put(p,u.x,u.z,way(u,you))}}
        if(!me.down&&!unrest()){const a=way(you,p);come(p,(S(a)*RT.x+C(a)*RT.z)*1.9,(S(a)*F.x+C(a)*F.z)*1.9,left?4.6:3.4);/* something is in the way */if((late+=.25)>6){late=0;p.x=p.to.x;p.z=p.to.z}}yield .25}late=0;
      /* you left. They don't start again by themselves, unless you just stand there */
      if(left&&!TALK.on()&&(t+=D)<14){if(!tip_)asks(p);yield 0;continue}
      if(!TALK.on()&&!TALK.ask(p)){yield .1;continue}
      done();t=0;while(TALK.on())yield 0;if(TALK.heard(p)){lines=null;return true}
      if(TALK.cut(p)){left=true;shout(p,'I wasn’t finished!',2)}yield .3}}
  /* somebody stands with the two of them while they talk: further up on the screen, where you see her */
  function*trio(g,E,p){for(let was=false;;){const r=g.next();if(r.done)return r.value;const is=TALK.talks();if(is&&!was){const x=(you.x+p.x)/2,z=(you.z+p.z)/2;for(const[a,b]of[[0,1.5],[-.7,1.4],[.7,1.4],[-1.8,.5],[1.8,.5]]){const q={x:x+RT.x*a+F.x*b,z:z+RT.z*a+F.z*b},c={x:q.x,z:q.z};solid(c,.35);if(gap(c,q)<.05){E.road=E.then=E.face=null;E.to={x:q.x,z:q.z,v:2.6};E.eye=p;break}}}was=is;yield r.value}}
  /* they come over, and stop next to you */
  const come=(p,r,f,v=2.4)=>{const q={x:you.x+RT.x*r+F.x*f,z:you.z+RT.z*r+F.z*f};solid(q,.35);p.road=null;p.face=p.eye=null;p.then=null;p.to={x:q.x,z:q.z,v}};
  function say_(p){return p.tell||p===talker&&lines||(on||p.off&&p.off.stay||p.idle)&&crew[p.kind]===p&&(p.idle?p.idle():[['Not now!','scared']])||TALE.says(p)||null}

  /* ================= what to do next ================= */
  /* a few words, and a hand that shows how. Both are gone as soon as you've done it */
  let tip_=null;
  const hint=(text,g=null)=>{tip_={text,g,t:0,rest:slowly?.12:.5,el:null};tipEl.classList.toggle('high',g===SHOW.run);tipEl.classList.toggle('now',!!slowly);say(text,1e9)},done=()=>{if(!tip_)return;tip_=null;if(sayT>1e6)sayT=.01;tipEl.classList.remove('high','now');COMPASS.show(-1)};
  const HAND=new Path2D('M19 31V8.5a5 5 0 0 1 10 0V24c.6-2 2-3.200 4.300-3.200 3 0 4.200 2.300 4.200 2.300s1.700-1.500 4.100-1.200c3 .4 3.600 3.500 3.600 3.500V38.500c0 9.500-6.200 15.500-15 15.500-8.200 0-11.700-3.700-14.700-8.800L8.900 36.400c-2-3.500 2.400-7.200 5.500-4.500z'),FOLD=new Path2D('M29 24v7M37.500 23.500V31');
  function hand(x,y,al,down){ctx.save();ctx.globalAlpha=al;ctx.translate(x,y);const k=down?1:1.10;if(down){ctx.beginPath();ctx.arc(0,0,15,0,6.3);ctx.strokeStyle='#ffd98a';ctx.lineWidth=3.500;ctx.stroke()}else ctx.translate(5,8);ctx.scale(k,k);ctx.translate(-24,-6);ctx.lineJoin=ctx.lineCap='round';ctx.fillStyle='#fff4d8';ctx.fill(HAND);ctx.strokeStyle=INK;ctx.lineWidth=3.200;ctx.stroke(HAND);ctx.lineWidth=2.400;ctx.stroke(FOLD);ctx.restore()}
  /* where the finger has been */
  function trace(p,al){if(p.length<2)return;ctx.save();ctx.globalAlpha=al;ctx.lineCap=ctx.lineJoin='round';for(const[w,c]of[[11,INK],[5.500,'#ffd98a']]){ctx.beginPath();p.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.lineWidth=w;ctx.strokeStyle=c;ctx.stroke()}ctx.restore()}
  /* one stroke from here to there. t0, t1: when it moves, T: when it starts over */
  function stroke(t,a,b,t0,t1,T,out=.25){const u=t%T,k=ease((u-t0)/(t1-t0)),x=a[0]+(b[0]-a[0])*k,y=a[1]+(b[1]-a[1])*k,al=ease(u/.18)*(1-ease((u-T+out)/(out*.8)));trace([a,[x,y]],al*.9);hand(x,y,al,u>t0*.55&&u<T-out)}
  const toward=o=>{const x=o.x-you.x,z=o.z-you.z,l=Math.hypot(x,z)||1;return[(x*RT.x+z*RT.z)/l,-(x*F.x+z*F.z)/l]};
  /* who the thumb should push towards */
  let goal=null;
  const SHOW={
    drag(t){const[x,y]=toward(goal);stroke(t,[cx,cy],[cx+x*T.R*.74,cy+y*T.R*.74],.45,.95,2.3)},
    /* well past the edge: a dotted line shows how far. Is the thumb down already, the line is where that thumb is heading */
    run(t){const down=pad.id!==null,[x,y]=down?[C(pad.ang),S(pad.ang)]:toward(goal),a=Math.atan2(y,x),R0=T.R+T.pop,d=down?Math.hypot(pad.x,pad.y):0,near=lim((d-T.R)/T.pop,0,1),dots=(w,c)=>{ctx.beginPath();ctx.arc(cx,cy,R0+4,a-.62,a+.62);ctx.lineWidth=w;ctx.strokeStyle=c;ctx.stroke()};
      ctx.save();ctx.lineCap='round';dots(11+near*3,INK);ctx.setLineDash([1,10.5]);ctx.lineDashOffset=0;dots(5.5+near*2.5,near>.6?'#fff1d9':'#ffb655');ctx.setLineDash([]);
      if(down){/* this much further */const u=(t*1.6)%1;ctx.lineJoin='round';for(let i=0;i<3;i++){const r=T.R+12+((i+u)/3)*(T.pop-16),q=.13;if(r<d-6)continue;ctx.globalAlpha=S(((i+u)/3)*Math.PI);ctx.beginPath();ctx.moveTo(cx+C(a-q)*(r-7),cy+S(a-q)*(r-7));ctx.lineTo(cx+C(a)*r,cy+S(a)*r);ctx.lineTo(cx+C(a+q)*(r-7),cy+S(a+q)*(r-7));ctx.lineWidth=8;ctx.strokeStyle=INK;ctx.stroke();ctx.lineWidth=4;ctx.strokeStyle='#ffd98a';ctx.stroke()}ctx.restore();return}
      ctx.restore();stroke(t,[cx,cy],[cx+x*(R0+8),cy+y*(R0+8)],.35,1.15,2.3,.45)},
    /* quick, and off. Sideways, out of the way of whatever is coming */
    flick(t){let x=1,y=-.42;const o=foe();if(o){const q=toward(o);x=-q[1];y=q[0];if(x<0){x=-x;y=-y}}const u=t%1.5,k=u<.4?0:lim((u-.4)/.13,0,1),r=T.R*1.25*k+(u>.53?Math.min(26,(u-.53)*150):0),al=ease(u/.16)*(1-ease((u-.60)/.25));trace([[cx+x*Math.max(0,r-70),cy+y*Math.max(0,r-70)],[cx+x*r,cy+y*r]],al);hand(cx+x*r,cy+y*r,al,u>.2&&u<.56)},
    swipe:[0,1,2,3].map(i=>t=>{const[x,y]=[[0,-1],[1,0],[0,1],[-1,0]][i],[a,b]=wh,z=COMPASS.z;/* on its way to the middle there's nothing to show yet */if(COMPASS.on&&COMPASS.k<1)return;stroke(t,[a-x*30*z,b-y*30*z],[a+x*40*z,b+y*40*z],.35,COMPASS.on?.80:.62,COMPASS.on?1.9:1.7)}),
    /* on something out there */
    tap(f,who){const g=t=>{const p=f();if(!p)return;const[x,y]=onScreen(p.x,(p.y||0)+(p.h||1)*.55,p.z),u=t%1.35,down=u>.38&&u<.62;if(x<20||x>cw-20||y<60||y>ch-60)return;if(u>.38){const k=(u-.38)/.5;if(k<1){ctx.save();ctx.globalAlpha=1-k;ctx.beginPath();ctx.arc(x,y,12+k*24,0,6.3);ctx.lineWidth=7;ctx.strokeStyle=INK;ctx.stroke();ctx.lineWidth=3.500;ctx.strokeStyle='#ffd98a';ctx.stroke();ctx.restore()}}hand(x,y,1,down)};g.who=who;return g},
    /* straight through it */
    slash:f=>Object.assign(t=>{const d=f();if(!d)return;const q=riteSpot(d),L=q.R*1.35;stroke(t,[q.x-L*.8,q.y+L*.6],[q.x+L*.8,q.y-L*.6],.40,.70,1.8)},{ring:f}),
    /* once around it */
    circle:f=>Object.assign(t=>{const d=f();if(!d)return;const q=riteSpot(d),R=q.R*1.08,u=t%2.7,n=ease((u-.35)/1.35)*6.5,a0=-1.35,al=ease(u/.2)*(1-ease((u-2.2)/.35)),l=[];for(let i=0;i<=30;i++){const a=a0+n*i/30;l.push([q.x+C(a)*R,q.y+S(a)*R*.96])}trace(l,al*.95);hand(...l[30],al,u>.2&&u<2)},{ring:f})};
  /* the hand on a button of the page. f gives [x, y] on the screen */
  const press=f=>{const g=()=>{};g.el=f;return g},mid=e=>{const r=(typeof e==='string'?$(e):e).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height*.62]};
  /* how far down a hint at the top of the screen goes. Whatever somebody says is below it */
  let tipLow=0,tipT=0;const under_=dt=>{if((tipT-=dt)<=0){tipT=.15;const r=tipEl.classList.contains('gone')?null:tipEl.getBoundingClientRect();tipLow=r&&r.top<ch*.3?r.bottom+6:0}return tipLow};
  let sunk=0,poked=false;const showPoke=v=>{if(v!==poked){poked=v;poke.toggleAttribute('hidden',!v)}};
  function draw(dt){sunk+=((hold?1:0)-sunk)*(1-Math.exp(-(hold?9:6)*dt));let el=null;if(tip_&&tip_.g&&!TALK.on()&&!trip&&!hold){const g=tip_.g,win=!book.hidden||!chart.hidden,stick=g===SHOW.drag||g===SHOW.flick;
      if(g.el)el=g.el();
      else if(!win){/* it steps aside while your finger is down */const busy_=stick?pad.id!==null&&g!==SHOW.flick:g===SHOW.run?false:gest.size>0;tip_.rest=busy_?slowly?.35:.9:Math.max(0,tip_.rest-dt);if(tip_.rest<=0){tip_.t+=dt;ctx.setTransform(dpr,0,0,dpr,0,0);g(tip_.t);ctx.globalAlpha=1}else tip_.t=0}}
    showPoke(!!el);if(el)poke.style.transform=`translate(${(el[0]-24).toFixed(1)}px,${(el[1]-6).toFixed(1)}px)`;
    if(sh){const p=sh.p,[X,Y]=onScreen(p.x,p.o.g.position.y+p.o.tall+.42,p.z),w=sh.w/2+9,x=lim(X,w,cw-w),y=lim(Y,Math.max(sh.h+(has.has('map')?100:20),under_(dt)+sh.h+12,QUEST.under(x-w,x+w)+sh.h+12),Math.max(ch-250,sh.h+130));box.style.transform=`translate(${(x-sh.w/2).toFixed(1)}px,${(y-sh.h-12).toFixed(1)}px)`;box.style.setProperty('--at',lim(50+(X-x)/sh.w*100,12,88).toFixed(1)+'%');box.classList.toggle('far',A(X-x)>sh.w*.5||A(Y-y)>26)}}

  /* ================= the camera ================= */
  /* s: how far it has moved over. o: what it leans towards, k: how much */
  const s={x:0,z:0};let look=null;
  /* close: how much closer the camera comes for something that is worth a closer look, near_: how much it is right now. kick: it feels a blow, too */
  let close=0,near_=0,kick=0;
  /* while somebody talks: where it looks, next to the middle between the two, and how close it comes */
  const TIGHT={x:0,z:0,near:.47};let aside=TIGHT;
  /* what has to be seen right now: whatever stands in front of it opens up. wide: how far */
  const spot={x:0,z:0};let wide=0;/* how much the camera has to lean so that it's in the picture, however far away it is */const lean_=(p,k=.45)=>Math.max(k,1-2.6/Math.max(.1,gap(p,you)));
  function view(dt){const o=look&&look.o,p=o?o.g?o.g.position:o:null,H=crew.hunter;wide+=((p?1:0)-wide)*(1-Math.exp(-6*dt));if(!p)return null;spot.x=p.x;spot.z=p.z;/* him too */if(hold&&H&&gap(H,p)<3.4){spot.x=(p.x+H.x)/2;spot.z=(p.z+H.z)/2}return spot}

  /* ================= the Fangs, and what it's up to ================= */
  /* a devil that is only here for this */
  const mine=[];
  function guest(kind,r,f){const[x,z]=xz(r,f),g={i:-1,n:1,top:1e9,kinds:[kind],x,z,R:7,on:false,spots:null,play:null,t:1e9,meet:0},h={kind,pack:98,g,j:0,x,z,d:null,on:false,back:0,free:false};g.who=[h];WILD.settle(g,[h]);h.d.g.position.set(x,ground(x,z),z);h.d.home={x,z};mine.push(h);return h}
  function away(h){for(const k in BITES)if(props[k]&&h.d&&props[k].parent===h.d.w.head)drop_(k);if(h.d)hush(h);const i=mine.indexOf(h);if(i>=0)mine.splice(i,1)}
  const foe=()=>mine.length&&mine[0].d?mine[0].d.g.position:null;
  /* a spot just off the screen that somebody can run from, straight to p */
  function from(p,l0,l1,up=0,must=true,shun=null){let b=null,bs=-1e9;for(let i=0;i<28;i++){const a=i*.2244;let q=null,l=l0;for(;l<l1&&!q;l+=.8){q={x:p.x+S(a)*l,z:p.z+C(a)*l};if(!unseen(q)||art.waterAt(q.x,q.z)<.6)q=null}if(!q)continue;l-=.8;const s=(S(a)*F.x+C(a)*F.z)*up-l*.16;if(s<=bs)continue;let ok=true;for(let k=0;k<l&&ok;k+=.45){const t={x:p.x+S(a)*Math.max(k,1.2),z:p.z+C(a)*Math.max(k,1.2)},x=t.x,z=t.z;solid(t,.30);if(Math.hypot(t.x-x,t.z-z)>.03||shun&&shun.some(o=>Math.hypot(o.x-x,o.z-z)<.95))ok=false}if(ok){bs=s;b=q}}return b||(must?{x:p.x+F.x*l1,z:p.z+F.z*l1}:null)}
  /* it's right behind her again, just off the screen, and nobody sees how it got there. If there's no way to her at all, between walls and hedges, it's suddenly next to her */
  function again_(d){let o=from(you,8,17,0,false);const p=d.g.position,near=!o;for(let i=0;!o&&i<14;i++){const a=YAW+2.4+i*.45,q={x:you.x+S(a)*2.6,z:you.z+C(a)*2.6},c={x:q.x,z:q.z};solid(c,.35);if(i>12||gap(c,q)<.05&&art.waterAt(q.x,q.z)>.4)o=q}
    p.set(o.x,ground(o.x,o.z),o.z);d.yaw=way(o,you);if(near)for(let i=0;i<12;i++){const a=i*.524;art.smoke(p.x+S(a)*.3,p.y+.3+dice()*.6,p.z+C(a)*.3,S(a)*1.3,.5+dice(),C(a)*1.3,.45+dice()*.3,.8+dice()*.5,.9)}}
  const props={};
  const prop=(k,x,z,a=0,y=0)=>{const m=props[k]||(props[k]=art.prop(k));if(m.parent!==scene)scene.add(m);m.position.set(x,y,z);m.rotation.set(0,a,0);m.scale.setScalar(1);m.visible=true;return m},drop_=k=>{const m=props[k];if(m){m.parent&&m.parent.remove(m);delete props[k]}};

  /* something in its mouth, and how it lets go of it: it falls to the ground and lies there, turned so you see all of it */
  let falls=null;const LIES=Math.atan2(-RT.z,RT.x)+.42,BITES={shoe:[0,-.055,.50,.25,1.5708,0,.92],stick:[.02,.004,.405,0,0,0,1.05]};
  function carry(d,k){const m=prop(k,0,0),q=BITES[k];d.w.head.add(m);m.position.set(q[0],q[1],q[2]);m.rotation.set(q[3],q[4],q[5]);m.scale.setScalar(q[6])}
  function lets(k,to=null){const m=props[k];if(!m||m.parent===scene)return;const p=m.getWorldPosition(new THREE.Vector3()),q=m.getWorldQuaternion(new THREE.Quaternion());scene.add(m);m.position.copy(p);m.quaternion.copy(q);m.scale.setScalar(1);const a=to?way(p,to):dice()*6;falls={k,t:0,x:p.x,y:p.y,z:p.z,a,l:to?Math.min(1.2,gap(p,to)):.5,y0:m.rotation.y,y1:m.rotation.y+4.5+wrap(LIES-m.rotation.y-4.5)}}
  const K=()=>WILD.POSE.imp,DO=()=>WILD.do;
  /* dark wisps come in from all around, and close in on it */
  function gather(d){const p=d.g.position;fogOff(d);d.fear=1;d.fog=[];d.fogT=0;for(let i=0;i<5;i++){const a=i*1.257+dice()*.6,l=2.4+dice()*1.3,o=art.wisp();o.position.set(p.x+S(a)*l,p.y+.7+dice()*1.4,p.z+C(a)*l);d.fog.push({o,a:i/5*6.283,h:i*2.1+dice(),x:p.x+S(a)*l,z:p.z+C(a)*l,y:p.y+.5+dice()*1.2,k:-.25*dice()})}}
  /* a big one: red all around her, and it takes its time. That's enough to run out of it. q.x, q.z, q.R: where the red is and how wide. q.ran: she got out of it on her feet */
  function*wide_(d,q){const m=d.mind,p=d.g.position;q.told=false;q.ph='gets up';WILD.pose(d,null,.1);
    /* not from too far away, and not from right on top of her */
    for(let t=0;t<2.4;t+=m.dt){const l=gap(p,you);if(l<5&&l>2.2&&inView(d,170))break;const a=way(you,p);DO().send(d,you.x+S(a)*3.6,you.z+C(a)*3.6,l>7?10:5,.3);yield 0}m.go=null;m.aim=way(p,you);
    WILD.pose(d,K().shake,.1);SND.play('imp.mad',{x:p.x,z:p.z,v:.8,r:.82,far:30,gap:0});yield .3;WILD.pose(d,null,.1);
    const R=2.6,W=2.1,x=you.x,z=you.z,r0=rolls;tele(d,'c',x,z,0,R,0,W,.14);q.x=x;q.z=z;q.R=R;q.ph='wide';let run_=0;const on_=()=>{if(running&&rolls===r0)run_+=m.dt};
    for(let t=0;t<W-.56;t+=m.dt){on_();m.aim=way(p,you);yield 0}DO().jump(d,x,z,2.1,.56,{face:way(p,{x,z})});while(m.leap){on_();yield 0}
    kick=1;SND.play('bump',{r:.7});strike(d.kind,'c',x,z,0,R,R,.1,9);for(let i=0;i<14;i++){const a=i*.449;puff(p.x+S(a)*.9,p.z+C(a)*.9,S(a)*3.4,C(a)*3.4)}
    /* if she rolled out of it she still doesn't know that she can run, so there's another one */
    if(gap(you,{x,z})>R-.1){float(p.x,p.z,1.4,'Missed!','#fff1d9');if(run_>.08)q.ran=true}q.ph='missed';m.aim=null;yield*DO().hold(d,K().shake,.5,.08)}
  /* and now it's after you. q.ph: what it's doing right now, q.go: you're running, q.u: how far into its leap it is */
  function*hunt(d,q){const m=d.mind,p=d.g.position;WILD.peek(d,you,1e9);q.ph='runs';WILD.pose(d,null,.1);
    /* first it stays a few steps behind you, then it's faster than you */
    for(let t=0;;t+=m.dt){const l=gap(p,you);if(q.go)q.t=(q.t||0)+m.dt;DO().send(d,you.x,you.z,!q.go?3.6:q.t<1.7?lim(5.6+(l-4.4)*1.3,3.5,7.6):10,.4);if(q.go&&(q.t>1.7&&l<4.6||q.t>7))break;yield 0}
    for(let n=0;n<=(q.again||0);n++){if(n)yield*backs_(d,1.7);yield*pounce_(d,q,n)}
    for(let n=0;n<4&&(n<(q.wide||0)||q.wide&&!q.ran);n++){yield*breath_(d,n?1.5:1.8);yield*wide_(d,q)}
    WILD.mark(d,'star');m.aim=way(p,you);WILD.pose(d,K().dizzy,.12);yield .9;q.ph='dizzy';/* it stays close, however far she has rolled, and never right below her or behind her: that's where the thumbs are, and nobody would see it */for(;;){const l=gap(p,you);if(l>4.6||l<1.7||!inView(d)){const x=p.x-you.x,z=p.z-you.z,r=(x*RT.x+z*RT.z)/(l||1),f=Math.max(.15,(x*F.x+z*F.z)/(l||1)),b=Math.sqrt(1-f*f)*(r<0?-2.8:2.8);/* she may still be running */DO().send(d,you.x+RT.x*b+F.x*f*2.8,you.z+RT.z*b+F.z*f*2.8,l>7?11:Math.max(5,Math.hypot(vel.x,vel.z)*1.55),.3)}else m.go=null;m.aim=way(p,you);yield 0}}
  /* it has to shake that off first. T: how long */
  function*breath_(d,T){const m=d.mind,p=d.g.position;m.go=null;WILD.mark(d,'star');WILD.pose(d,K().dizzy,.15);yield T*.64;m.aim=way(p,you);WILD.pose(d,K().shake,.1);SND.play('imp.mad',{x:p.x,z:p.z,v:.5,r:.9,far:30,gap:0});yield T*.36;WILD.pose(d,null,.1)}
  /* the same, and then it gets into the right distance: not too far away, and not right on top of her */
  function*backs_(d,T){const m=d.mind,p=d.g.position;yield*breath_(d,T);for(let t=0;t<2.4;t+=m.dt){const l=gap(p,you);if(l<5.2&&l>2.6&&inView(d,170))break;const a=way(you,p);DO().send(d,you.x+S(a)*3.9,you.z+C(a)*3.9,l>7?10:5,.3);yield 0}m.go=null;m.aim=way(p,you)}
  /* red under you. It follows you for a moment, then it jumps. n: the how manieth time */
  function*pounce_(d,q,n){const m=d.mind,p=d.g.position;q.n=n;q.u=0;q.ph='aims';const W=1,e=tele(d,'c',you.x,you.z,0,1.10,0,W,.14);for(let t=0;t<W-.48;t+=m.dt){const k=1-Math.exp(-18*m.dt),o=e.o.position;o.x+=(you.x+vel.x*.22-o.x)*k;o.z+=(you.z+vel.z*.22-o.z)*k;const l=gap(p,you);if(l>2.5)DO().send(d,you.x,you.z,9,2.3);else m.go=null;m.aim=way(p,you);yield 0}
    m.go=null;const x=e.o.position.x,z=e.o.position.z;q.ph='leaps';q.x=x;q.z=z;DO().jump(d,x,z,.85,.50,{face:way(p,{x,z})});while(m.leap){q.u=m.leap.t/m.leap.T;yield 0}
    q.ph='missed';float(p.x,p.z,1.4,'Missed!','#fff1d9');for(let i=0;i<5;i++)puff(p.x,p.z,S(i*1.26)*1.8,C(i*1.26)*1.8);m.aim=null;yield*DO().hold(d,K().shake,.45,.08)}

  /* ================= the spear =================
     In the hunter's hand it goes along with his arm. For the kill it has a will of its own, and his hands and his body go along with it. All of it is seen from him: left, up, ahead.
     hand: where his right hand is. The spear points from there to the devil (sure 1) or just ahead of him (0). pin: it's stuck in something, and stays where it is. grip: how far from the tip his left and his right hand are, holds: which of them are on it.
     bend, twist: his body, step: how far apart his feet are, hop: how far off the ground he is, k: how much of all this counts. side: which side of him you see */
  const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),PALM=[V(-.023,-.350,.240),V(.208,-.085,.293)],mA=new THREE.Matrix4(),qA=new THREE.Quaternion(),qB=new THREE.Quaternion();
  const LOW={k:1,hand:[.36,.80,.06],sure:0,grip:[.80,1.12],holds:[0,1],bend:.14,twist:0,step:0,hop:0},
    /* up over his head, and his whole weight goes up with it */
    HIGH={k:1,hand:[.26,1.46,-.02],sure:1,grip:[.86,1.10],holds:[1,1],bend:-.16,twist:.36,step:.22,hop:.10},
    BACK={...HIGH,hand:[.26,1.56,-.04],bend:-.24,twist:.44,step:.40,hop:.36},
    /* and down. Then he stands there with it until there's nothing left to hold down */
    IN={...HIGH,hand:[.27,1.27,.62],grip:[.78,1.15],bend:.36,twist:0,step:.42,hop:-.04},
    HELD={grip:[.84,1.10],holds:[0,1],bend:.17,twist:-.22,step:.24,hop:0},
    REST={k:0,bend:0,twist:0,step:0,hop:0};
  function wield(p){const o=p.o,w=p.stab,G=o.gear,[l,r]=o.arms;r.rotation.y=r.rotation.z=l.rotation.y=0;if(!w){if(G.parent!==r){r.add(G);G.position.copy(G.userData.p);G.quaternion.copy(G.userData.q);l.scale.setScalar(1);r.scale.setScalar(1)}return}
    const k=w.k,a=p.yaw,u=o.up,here=(x,y,z)=>V(x*C(a)-z*S(a),y,x*S(a)+z*C(a));o.g.position.y+=w.hop*k;const gy=o.g.position.y;
    u.rotation.x=lerp(u.rotation.x,w.bend,k);u.rotation.y=w.twist*k;if(o.legs)o.legs.forEach((q,i)=>q.rotation.x+=(i?1:-1)*w.step*k);u.updateMatrix();r.updateMatrix();
    let tip,d;if(w.pin){tip=here(w.pin.tip.x-p.x,w.pin.tip.y-gy,w.pin.tip.z-p.z);d=here(w.pin.dir.x,w.pin.dir.y,w.pin.dir.z)}
    else{const hand=V(w.hand[0]*w.side,w.hand[1],w.hand[2]),to=here(w.at.x-p.x,w.at.y-gy,w.at.z-p.z);d=V(lerp(.15,to.x,w.sure),lerp(.70,to.y,w.sure),lerp(2.6,to.z,w.sure)).sub(hand).normalize();tip=hand.addScaledVector(d,w.grip[1])}
    /* where it would be if he just held it */
    mA.multiplyMatrices(u.matrix,r.matrix);const at_=G.userData.p.clone().applyMatrix4(mA);qA.copy(u.quaternion).multiply(r.quaternion).multiply(G.userData.q);
    /* and where it is. The broad side of the blade is always the one you see */
    const see=here(camDir.x,camDir.y,camDir.z),Z=see.addScaledVector(d,-see.dot(d)).normalize();qB.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V().crossVectors(d,Z),d,Z));
    if(G.parent!==o.g)o.g.add(G);G.position.copy(at_).lerp(tip,k);G.quaternion.copy(qA).slerp(qB,k);
    mA.copy(u.matrix).invert();[l,r].forEach((q,i)=>{const f=k*w.holds[i],h=PALM[i],g=V(0,-w.grip[i],0).applyQuaternion(G.quaternion).add(G.position).applyMatrix4(mA).sub(q.position),n=g.length();q.quaternion.slerp(qB.setFromUnitVectors(h.clone().normalize(),g.normalize()),f);q.scale.setScalar(lerp(1,lim(n/h.length(),.8,1.45),f))})}
  /* where the spear is right now, for everybody to see */
  function sticks(p){const G=p.o.gear,g=p.o.g;g.updateMatrixWorld(true);const q=G.getWorldQuaternion(new THREE.Quaternion());return{tip:G.getWorldPosition(V()),dir:V(0,1,0).applyQuaternion(q)}}
  /* from one way of holding it to another. f: what else happens on the way */
  function*moves_(p,to,T,e,f){const a={...p.stab},mix=(u,v,k)=>Array.isArray(v)?v.map((q,i)=>lerp(u[i],q,k)):lerp(u,v,k);for(let t=0;t<T;){t=Math.min(T,t+D);const k=e(t/T);for(const n in to)p.stab[n]=mix(a[n],to[n],k);if(f)f(k);if(t<T)yield 0}}
  const flees=(o,p,l,v)=>{const a=way(p,o);for(let i=0;i<9;i++){const b=a+(i%2?1:-1)*Math.ceil(i/2)*.5;let ok=true;for(let k=1;k<=l&&ok;k+=1.2){const q={x:o.x+S(b)*k,z:o.z+C(b)*k},t={...q};solid(t,.34);if(gap(t,q)>.03||art.waterAt(q.x,q.z)<.5)ok=false}if(ok||i===8)return{x:o.x+S(b)*l,z:o.z+C(b)*l,v}}};

  /* ================= the boat ================= */
  /* the boat. It has a mind of its own and no oars. u: how far along its way it is */
  const WATER=-.42,LAND=at(52.45,-141.75),NOSE=Math.PI+YAW;
  function boat(x,z,a){const m=props.boat||(props.boat=art.prop('boat'));if(!m.parent)scene.add(m);m.visible=true;m.position.set(x,WATER,z);m.rotation.set(0,a,0);return m}
  function rock(m,v){m.position.y=WATER+.02*S(now2*1.7)+.012*S(now2*2.9);m.rotation.z=.030*S(now2*1.3)*(1+v*.2);m.rotation.x=.014*S(now2*1.9)-.012*v}
  /* two lines of foam run back from the bow, and now and then something splashes */
  function foamOf(m){const P=[],Q=[],I=[],G=new THREE.BufferGeometry();for(const s of[-1,1]){const b=P.length/3;for(let i=0;i<=16;i++){const t=i/16,z=1.44-t*5.6,x=z>0?.62*Math.sqrt(Math.max(0,1-(z/1.55)**2*.92))+.02:.64-z*.17,w=.06+.13*t;P.push(s*x,.03,z,s*(x+w),.03,z);Q.push(t,0,t,1);if(i){const c=b+i*2;I.push(c-2,c-1,c,c-1,c+1,c)}}}
    G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(Q,2));G.setIndex(I);
    const f=new THREE.Mesh(G,new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{t:{value:0},k:{value:0}},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:'varying vec2 q;uniform float t,k;void main(){float u=q.x,n=sin(u*24.-t*7.)*.5+sin(u*43.-t*12.6+q.y)*.3+sin(u*11.-t*3.2)*.4,a=(1.-smoothstep(.3,1.,abs(q.y*2.-1.)))*smoothstep(-.4,.35,n+.45-u)*smoothstep(0.,.06,u)*(1.-smoothstep(.5,1.,u));if(a*k<.02)discard;gl_FragColor=vec4(.94,.99,.98,a*k);}'}));f.renderOrder=7;m.add(f);return m.userData.foam=f}
  function bow(m,v,dt){const f=(m.userData.foam||foamOf(m)).material.uniforms;f.t.value+=dt*v;f.k.value+=(Math.min(1,v/1.7)*.82-f.k.value)*(1-Math.exp(-4*dt));if(v<.4||dice()>v*16*dt)return;const a=m.rotation.y,s=dice()<.5?-1:1,b=1.1-dice()*.5;art.spark(m.position.x+S(a)*b+C(a)*s*.40,-.34,m.position.z+C(a)*b-S(a)*s*.40,dice()<.5?0xf2fbfa:0xbfe3e4,1,.8+v*.25,.085)}
  /* while the boat has you. Called instead of walking */
  function ride(dt){const q=rides;if(q.on)return q.on(dt);if(q.hop===undefined){const m=props.boat,p=m.position;SND.loop('stream',.42,0,.82);if(!(q.oar>0)){q.oar=1.5+Math.random()*.5;SND.play('oar',{v:.8});if(Math.random()<.5)SND.play('creak',{v:.55,r:.75,at:.5})}q.oar-=dt;you.set(p.x,p.y+.06,p.z);yaw=turn(yaw,q.face,1-Math.exp(-4*dt));return}
    q.hop+=dt;const u=Math.min(1,q.hop/.52),b=q.b;you.set(lerp(q.a.x,b.x,u),lerp(q.a.y,ground(b.x,b.z),u)+S(u*Math.PI)*.62,lerp(q.a.z,b.z,u));roll.rotation.x=0;yaw=turn(yaw,Math.atan2(b.x-q.a.x,b.z-q.a.z),1-Math.exp(-14*dt));if(u>=1){for(let i=0;i<5;i++)puff(you.x,you.z,S(i*1.26)*1.2,C(i*1.26)*1.2);vel.set(0,0,0);rides=null}}
  function luggage(){prop('trunk',...xz(53.3,-129.6),.35);boat(LAND.x,LAND.z,NOSE+Math.PI)}

  /* ================= every step ================= */
  let leaving=null;const oops=[];
  function step(dt){try{step_(dt)}catch(e){/* whatever went wrong in here, the game goes on */oops.push(String(e.stack||e));if(on)finish();else quit_();if(!room&&art.waterAt(you.x,you.z)<.3&&!art.lift(you.x,you.z))goOut()}}
  function step_(dt){D=dt;if(on)HELPBAR.step(dt);if(sh&&((sh.t+=dt/Math.max(.12,pace))>sh.T||TALK.talks()&&!sh.keep||trip&&!sh.keep||!sh.p.o))hush_();
    if(on||walk_)far(me_,you);
    for(const k in crew){const p=crew[k];if(!p.off)continue;if(p.off.stay){if(room||unseen(p)&&gap(p,you)>26)release(k);else scared_(p,dt);continue}if(room||unseen(p)&&gap(p,you)>6||!p.to&&gap(p,you)>24)release(k);else onward(p,dt)}
    for(let i=mine.length;i--;){const h=mine[i];/* gone home, or with her */if(h.gone||h.d&&h.d.dead>1e8){if(!h.gone)h.kept=true;away(h)}}
    {const k=1-Math.exp(-3.4*dt/Math.max(.12,pace)),o=look&&look.o?look.o.g?look.o.g.position:look.o:null,/* the camera leans towards what you're aiming at by itself, that counts */l=o?gap(o,you):0,m=o?Math.min(Math.max(0,look.k-(target?.35*zoom:0)),(look.max||(hold?14:4.6))/(l||1)):0;s.x+=((o?(o.x-you.x)*m:0)-s.x)*k;s.z+=((o?(o.z-you.z)*m:0)-s.z)*k;if(o&&hold&&!look.free)yaw=turn(yaw,Math.atan2(o.x-you.x,o.z-you.z),1-Math.exp(-6*dt))}
    near_+=(close-near_)*(1-Math.exp(-2.6*dt));if(near_<.002)near_=0;kick=kick>.01?kick*Math.exp(-11*dt):0;
    if(props.boat&&props.boat.visible&&!rides)rock(props.boat,0);
    /* what's still lying around goes once you're far away */
    if(!on)for(const k in props){const p=props[k].position;if(room||gap(p,you)>70)drop_(k)}
    if(falls){const q=falls,m=props[q.k];if(!m)falls=null;else{q.t+=dt;const u=Math.min(1,q.t/.42),x=q.x+S(q.a)*q.l*u,z=q.z+C(q.a)*q.l*u,g=ground(x,z)+(q.k==='stick'?.055:.005),y=q.y+(g-q.y)*u*u+.35*S(u*Math.PI);m.position.set(x,y,z);m.rotation.set(m.rotation.x*(1-u),lerp(q.y0,q.y1,u),m.rotation.z*(1-u));if(u>=1){m.rotation.set(0,q.y1,0);falls=null;puff(x,z,.6,.2)}}}
    /* somebody else had something to say in between: the hint comes back */
    if(tip_&&!TALK.on()&&!trip&&(sayT<=0||tipEl.classList.contains('gone')))say(tip_.text,1e9);
    if(leaving&&!TALK.on()&&!trip){const f=leaving;leaving=null;travel(f)}
    if(!on&&sv.tut>=99){TALE.step(dt);later(dt)}
    wait-=dt;for(let i=0;i<4&&run&&wait<=0;i++){const r=run.next();if(r.done){run=null;still=deep=false;break}if(!r.value){wait=0;break}wait=Math.max(0,wait)+r.value}}

  /* ================= the parts ================= */
  /* you follow her along the road. She tells you things on the way: [metres from the docks, what, not any more after]. If you wander off she stops and calls after you */
  /* who walks behind her */let tail_=[];
  const CALLS=['Hey, this way!','Where are you going?','The road is over here!','Not that way!'];let calls=0;
  function*follow(E,to,tells,off_,quiet=0,other=null){E.to=E.eye=E.face=null;E.road=to;goal=E;let l=tells.slice(),out=0,idle=0,lost=false,gets=0,got=false;for(;;){if(off_())break;
      /* about something right there, and she's past it already */while(l.length&&me_.s>(l[0][2]||l[0][0]+34))l.shift();if(l.length&&me_.s>l[0][0]&&!sh&&!lost){const q=l.shift();shout(q[3]&&crew[q[3]]||E,q[1])}/* whoever else comes along */for(const k of tail_)if(crew[k])tails(crew[k],k==='hunter'?2.7:3.6);
      /* it's a long way, nobody should have to walk all of it again */if(ROAD===ROAD0&&me_.d<4&&me_.s>sv.road+20){sv.road=Math.round(me_.s);keep()}
      /* off the road, or back where you came from */
      const q=gap(you,E),w=q>4.4&&(me_.d>4.2||E.s-me_.s>9.5)||q>12,v=Math.hypot(vel.x,vel.z);E.waits=w||lost;quiet-=D;
      if(w||lost){out+=D;if(quiet<=0&&!sh){shout(E,CALLS[calls++%CALLS.length],2.2);quiet=4.6;if(out>5&&!tip_)hint('Back to the farmer',SHOW.drag)}
        /* she doesn't just stand there. She comes and gets you, and then she goes back to the road */
        if(out>1.8&&q>2.8){got=true;const a=way(you,E);E.to={x:you.x+S(a)*1.5,z:you.z+C(a)*1.5,v:lim(2+q*.9,2.8,7.8)};if(q>22&&unseen(E)){const u=from(you,8,17);put(E,u.x,u.z,way(u,you));/* put() takes her off the road */E.road=to}}
        lost=me_.d>3&&q>4||q>7;if(!lost){done();out=0;quiet=1;E.to=null;if(got){got=false;gets++;
          /* you really want to go this way. All right, from here on it's a different road */const n=other&&gets>1&&me_.d>7&&other();if(n){l=n.tells;to=n.to;E.road=to;E.to=null;gets=0;quiet=4}}}}
      else{out=0;if(v<.3&&!TALK.on()){if((idle+=D)>7&&!sh){idle=-5;shout(E,'Are you coming?')}}else idle=0}yield 0}done();E.waits=false;if(got)E.to=null}
  /* you've walked off without a word. She comes running after you, and when she has caught up with you she starts talking. Whoever still doesn't want to hear it gets it on the way */
  function*after(E,l){let t=0,n=0;E.idle=l;E.road=null;E.wave=0;shout(E,'Wait! Wait for me!',2);
    for(;;){t+=D;if(TALK.on()){done();const was=TALK.talks();yield 0;if(TALK.on())continue;if(TALK.heard(E))break;if(was){t=0;if(++n>1){shout(E,'All right, all right. I’ll tell you on the way!',2.4);break}shout(E,'I wasn’t finished!',2)}continue}
      const q=gap(you,E),a=way(you,E);E.to=q>1.8?{x:you.x+S(a)*1.3,z:you.z+C(a)*1.3,v:lim(2.4+q*1.2,3,9)}:null;if(q>20&&unseen(E)){const u=from(you,8,16);put(E,u.x,u.z,way(u,you))}
      if(q<3.1&&t>(n?2.6:.5)&&!dg)TALK.ask(E);yield 0}E.to=E.idle=null}
  /* he walks a few steps behind, and keeps his eyes open */
  function tails(p,l0=2.7){const l=gap(p,you);if(l>17&&unseen(p)){const q=from(you,8,16,-.4);put(p,q.x,q.z,way(q,you));return}if(l>l0+.9||p.to&&l>l0+.15)p.to={x:you.x+(p.x-you.x)/l*l0,z:you.z+(p.z-you.z)/l*l0,v:lim((l-l0)*2.2+1.2,1.2,6.8),hard:1};else p.to=null}
  /* a jump into the middle of it: where you are, and where she is, metres from the docks */
  function stand(a,b){const p=on_(a),q=on_(b),n=on_(a+1),E=lead('farmer');goOut(p.x,p.z,way(p,n));put(E,q.x,q.z,way(q,p));E.s=b;me_.s=a;luggage();return E}
  function answer(t,f){return[t,()=>{if(f)f();return null}]}

  /* ================= how the fight is taught =================
     Each thing when it helps most, and everything slows down until it's done. If something should keep her from it, time goes on after a while */
  /* a phone that is held sideways */
  const flat=()=>cw>ch&&ch<600;
  /* well in the picture, so you see what this is about */
  const inView=(d,low=250)=>{const p=d.g.position,[x,y]=onScreen(p.x,d.k.h*.5,p.z);if(!(x>46&&x<cw-46))return false;/* held sideways the thumbs are in the corners, and everything in between is free */if(flat())return y>88&&y<ch-54&&Math.hypot(x-cx,y-cy)>T.R*1.3&&Math.hypot(x-wh[0],y-wh[1])>78;return y>120&&y<ch-low};
  /* in the picture at all, that has to do when it can't get anywhere better */
  const sees=d=>{const p=d.g.position,[x,y]=onScreen(p.x,d.k.h*.5,p.z);return x>24&&x<cw-24&&y>84&&y<ch-54&&Math.hypot(x-cx,y-cy)>T.R*1.3&&Math.hypot(x-wh[0],y-wh[1])>78};
  const lies=()=>{let b=null,bd=14;for(const d of demons)if(d.stun&&!d.bye&&!d.odd&&!(d.cry>0)&&d.kind!=='fallen'){const q=gap(d.g.position,you);if(q<bd){bd=q;b=d}}return b},stays=()=>demons.find(d=>d.offer&&!d.vow);
  /* is this mark about to hit you */
  const under=t=>{if(!t.d.mad||t.kind==='o')return false;const c=t.o.position,x=you.x-c.x,z=you.z-c.z,a=t.o.rotation.y;if(t.kind==='c')return Math.hypot(x,z)<t.w+.25;const u=x*S(a)+z*C(a),v=x*C(a)-z*S(a);return u>-.3&&u<t.l+.3&&A(v)<t.w/2+.35};
  let since=0;
  /* i: which spell, t: what the hint says */
  function*spell(d,i,t){give('s'+i);const r0=rt;target=d;slow(()=>rt-r0>15?1:.05,d.g.position);aims=true;COMPASS.show(i);hint(t,SHOW.swipe[i]);const sent=()=>i===1?me.cast>0||me.cd[1]>0:me.cd[i]>0;while(!sent()&&d.mad&&!me.down){if(target!==d)target=d;yield 0}done();fast();since=0;yield 1}
  const L={blast:d=>spell(d,1,'Swipe right for a Blast. It hits hard!'),frost:d=>spell(d,3,'Swipe left for Frost. The cold slows it down!'),bolt:d=>spell(d,0,'Swipe up to attack!'),
    *ward(t){give('s2');me.cd[2]=0;const r0=rt,left=()=>t.dur-t.t;slow(()=>rt-r0>15?1:lim((left()-.12)*.35,0,.05),you);COMPASS.show(2);hint('Can’t get out of the way? Swipe down for a Ward. It blocks the next hit.',SHOW.swipe[2]);const r=rolls;while(!(me.ward>0)&&rolls===r&&t.d.mad&&!me.down)yield 0;done();fast();if(!(me.ward>0))lose('s2');since=0;yield 1},
    /* the slash: it has to be right in front of her. first: the hand shows how */
    *slash(d,t='Slash to dispel it!'){let p=d.g.position;look={o:d,k:.35};still=false;goal=p;let near=null;while(!me.down){/* there's another one lying there, and she went to that one */const o=lies();if(o&&o!==d&&gap(o.g.position,you)<gap(p,you)-.8){d=o;p=d.g.position;goal=p;look={o:d,k:.35};near=null}
        if(!d.stun||d.bye||gap(p,you)>16)break;/* somebody else goes for her: that first */if(unrest()){if(near!==null){near=null;look=null;done()}yield 0;continue}if(near===null)look={o:d,k:.35};/* close enough: the camera moves over, so a slash doesn't start on the thumbstick */look.k=gap(p,you)<6?flat()?.95:.58:.35;const n=gap(p,you)<(near?5.5:4)&&inView(d,170);if(n!==near){near=n;if(n)hint(t,SHOW.slash(()=>d.stun?d:null));else hint('Go closer to it',SHOW.drag)}yield 0}done();look=null}};

  /* ================= from the boat to the end of the road ================= */
  function*play(k){const P_=TALE.ROAD;for(;on&&k<P_.length;k++){part=k;sv.tut=k;if(!fresh)sv.road=0;keep();yield*P_[k]();fresh=false;if(gone_)return}if(on){finish();keep()}}
  /* nobody has a part in it any more */
  function quit_(){TALE.halt();run=null;hold=false;look=null;close=0;aside=TIGHT;rides=null;lines=talker=null;slowly=null;still=deep=false;tail_=[];done();hush_();showPoke(false)}
  /* the road is over */
  const BASE=['stick','run','roll','stam','heart','s0','s1','s2','s3','odd','smoke','meter','circle','book'];
  function finish(){if(!on)return;on=gone_=false;run=leaving=null;hold=false;rides=null;look=null;close=0;lines=talker=null;slowly=null;tip_=null;COMPASS.show(-1);tail_=[];if(sayT>1e6)sayT=0;tipEl.classList.add('gone');tipEl.classList.remove('high','now');hush_();showPoke(false);
    for(const k of BASE)has.add(k);sv.tut=99;if(!(sv.ch>0))sv.ch=1;sv.know=[...has];keep();dress();for(const h of[...mine])away(h);/* whoever is still here goes home */for(const k in crew)if(!crew[k].off)release(k);told|=1;fearT=0}
  /* where the story goes on. After a reload, or when she went down, nobody should have to look for it */
  function next(){if(on||TRAIL.mark)return;TALE.goes_()}
  const folk_=k=>TOWN.folk.find(p=>p.kind===k);
  let gone_=false;
  /* kept: goes on where she was when the page was closed */
  function begin(k,kept){quit_();if(!kept){sv.ch=0;sv.did=[];sv.bag={};sv.brew=null;sv.lost=[];sv.left=null;sv.camp=sv.fire=0;sv.jobs=[];sv.heard=[];sv.read=[];sv.cures=0;sv.seen=[];sv.met=[];SEEN.clear();sv.own=[];sv.fresh=[];sv.pages=[];sv.news=[];sv.help=null;sv.tired=[];wear({hat:'witch',coat:'witch',neck:'scarf',hatC:'',coatC:'',neckC:''});sv.free=[];sv.hour=sv.day=0;MILL.again();for(const h of haunts){h.free=h.friend=false;h.back=0}for(const i in berserk)berserk[i].seen=false;DAY.back()}TALE.halt();if(!kept)sv.road=0;for(const q in crew)release(q);for(const h of[...mine])away(h);for(const q in props)drop_(q);on=true;gone_=false;told=15;tipHide=1;calls=0;/* it's quiet out there for now */fearT=0;fearStep(0);fresh=k>0;
    has.clear();if(k>0)has.add('stick');if(k>3)for(const q of['run','stam','roll','heart','s0','s1','s2','s3'])has.add(q);sv.know=[...has];pace=1;dusk.hidden=true;dress();$('tip').classList.add('gone');sayT=0;TRAIL.clear();run=play(k);wait=0;step(1/60);trip={t:.27,f:null};tripStep(0)}

  /* ================= what you hear about the first time it comes up ================= */
  let calm_=0,war=0,hint1=0;
  /* once. k: what it's called in sv.know */
  const tell1=(k,t,s=4)=>{if(!no(k))return false;give(k);say(t,s);calm_=0;hint1=2.5;return true};
  /* something that comes over and over: only the first few times */
  const few=(k,n=3)=>{for(let i=1;i<=n;i++)if(no(k+i)){give(k+i);return true}return false};
  function later(dt){const w=unrest();war=w?war+dt:0;since+=dt;hint1-=dt;calm_=w||TALK.on()||emb||vowing()||me.down||trip||busy()?0:calm_+dt;if(run||trip||me.down||leaving||TALK.on()||TALE.acts||tip_||hint1>0)return;
    if(w){/* the first fight on her own */const d=target;if(d&&d.fear&&!d.stun&&d.hp<d.max*.45&&sayT<=0)tell1('bar','The bar is the fear on it. When it’s empty, stop.',3.6);return}
    if(room){if(!NAVE.in&&sv.fresh.length&&calm_>3&&!TALE.want&&sayT<=0&&tell1('cloth','You can change at your wardrobe, upstairs.'))return;/* and from in there back to the village */if(!NAVE.in&&!no('fly')&&no('fly2')&&calm_>3&&!TALE.want&&sayT<=0&&TALE.canFly){const g=QUEST.goal;if(g&&Math.hypot(g[0]-2,g[1]+3)<46)tell1('fly2','From in here your map takes you to the village.')}return}
    const d=lies();if(d){if(no('crawl')&&gap(d.g.position,you)<7)tell1('crawl','Slash to dispel it, or the fear crawls back on.',3.6);return}
    const o=stays();if(o){if(no('ring')&&gap(o.g.position,you)<7)tell1('ring',demons.filter(d=>d.offer&&!d.vow).length>1?'Draw a circle around the one you want to take along.':'Draw a circle around it to keep it safe.',3.6);return}
    if(sayT>0)return;
    /* it's a long way, and she's on her way home */if(no('fly')&&calm_>3&&TALE.canFly&&gap(PORCH,you)>55){const g=QUEST.goal;if(g&&Math.hypot(g[0]-PORCH.x,g[1]-PORCH.z)<9&&tell1('fly','You can travel home from your map.'))return}
    if(DAY.night&&sv.ch>2&&sv.ch!==11&&calm_>3&&no('night')){give('night');calm_=0;hint1=3;MIND.think('There are more of them at night. That’s when people lie awake.',4.4);return}
    if(me.hp<50&&calm_>.8&&BAG.FOOD&&Object.keys(sv.bag).some(k=>BAG.FOOD[k]))if(tell1('eat','Eat something when you’re hurt. It’s in your bag.'))return;
    if(calm_>2.5&&no('hug')){const q=demons.find(d=>d.mind&&!d.mad&&!d.fear&&!d.dead&&!d.stun&&!d.vow&&!d.offer&&!d.chore&&!(d.mind&&d.mind.h.keeps_)&&d.g.visible&&gap(d.g.position,you)<5&&inView(d,170));if(q)tell1('hug','Tap it for a hug.',3.4)}}
