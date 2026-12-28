/* ================= how it begins =================
   You're the new apothecary, and a boat brings you in. The farmer has volunteered to walk you to your place. On the way a Fangs comes running with its stick. She gets scared,
   it goes berserk, and that's how you learn to run, to roll and to attack: each time everything slows down until you've done it. Then the hunter comes, kills it and gives you
   his map. The farmer comes back and takes you to your place after all, and once you've seen it she tells you that the priest wants to meet you. That's PARTS, a list of scripts. Each goes on until you've done what it is about. sv.tut is the one you're in, 99 means it's over.
   After a reload it starts at the beginning of that part. Nobody goes down for good in here, and whoever knows their way around can say so.
   Everything else you learn the first time it comes up, that's LATER: the other three spells, the smoke, the slash, the circle, hiding your familiar and calling it back.
   sv.know has what you've got and what you've learned. Nothing is on the screen before you need it */
const TUTOR=(()=>{
  const S=Math.sin,C=Math.cos,A=Math.abs,wrap=a=>Math.atan2(S(a),C(a)),lim=(v,a,b)=>v<a?a:v>b?b:v,ease=u=>{u=lim(u,0,1);return u*u*(3-2*u)};
  const xz=(r,f)=>[RT.x*r+F.x*f,RT.z*r+F.z*f],at=(r,f)=>{const[x,z]=xz(r,f);return{x,z}},gap=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),way=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z),you=P.position;
  const $c=document.body.classList,box=$('shout'),poke=$('poke'),dusk=$('slow');
  /* the road from the docks to the coven's door, every two metres: right, up. Where Fangs plays with its stick: next to the road, in the grass, that many metres from the docks */
  const ROAD=/*ROAD*/[[52.4,-131],[52.1,-129],[51.7,-127.1],[51.3,-125.1],[50.8,-123.2],[50.3,-121.2],[49.8,-119.3],[49.2,-117.4],[48.5,-115.5],[47.7,-113.7],[46.9,-111.8],[46,-110],[45.1,-108.3],[44.1,-106.5],[43.1,-104.8],[42.1,-103.1],[41.1,-101.3],[40.1,-99.6],[39,-97.9],[38,-96.2],[37,-94.5],[35.9,-92.8],[34.9,-91.1],[33.1,-90.2],[31.3,-89.3],[29.5,-89.1],[27.6,-89.7],[25.7,-90.3],[23.8,-90.9],[21.8,-91.5],[19.9,-92],[18,-92.5],[16,-93],[14.1,-93.4],[12.1,-93.7],[10.1,-93.9],[8.1,-94],[6.1,-93.9],[4.1,-93.7],[2.1,-93.4],[0.2,-93.1],[-1.8,-92.6],[-3.7,-92.2],[-5.6,-91.7],[-7.6,-91.1],[-9.5,-90.6],[-11.4,-90],[-13.4,-89.5],[-15.3,-89],[-17.2,-88.5],[-19.2,-88.1],[-21.2,-87.8],[-23.2,-87.5],[-25.1,-87.3],[-27.1,-87.1],[-29.1,-86.9],[-31.1,-86.7],[-33.1,-86.5],[-35.1,-86.4],[-37.1,-86.3],[-39.1,-86.2],[-41.1,-86.1],[-43.1,-86.2],[-44.5,-87.4],[-46.3,-88.2],[-48.2,-89],[-50,-89.7],[-51.9,-90.5],[-53.7,-91.2],[-55.6,-92],[-57.4,-92.9],[-59.2,-93.6],[-61.2,-94],[-63.1,-94.4],[-65.1,-94.9],[-67.1,-95.2],[-69,-95.6],[-71,-95.8],[-73,-96],[-75,-96],[-77,-95.9],[-79,-95.7],[-81,-95.4],[-83,-95.1],[-84.9,-94.8],[-86.9,-94.5],[-88.4,-93.2],[-89.1,-91.5],[-89.2,-89.6]]/*END*/.map(([r,f])=>at(r,f)),FANGS=26,LAWN=[43.05,-108.55];
  /* what you've got and what you've learned */
  const has=new Set(sv.know),no=k=>!has.has(k);
  function dress(){for(const k of['map','stam','mana','heart','book'])$c.toggle('no-'+k,no(k))}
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
  function clock(dt){rt+=dt;if(slowly&&(trip||me.down))slowly=null;const a=slowly?lim(slowly(),0,1):1;if(a<pace)pace+=(a-pace)*(1-Math.exp(-13*dt));else pace=Math.min(a,pace+dt*(.26+2.2*pace));if(a===1&&pace>.995)pace=1;
    const v=ease((1-pace)/.93);if(v>0!==!dusk.hidden)dusk.hidden=!(v>0);if(v>0)dusk.style.opacity=v.toFixed(3);return dt*pace}

  /* ================= people who take part =================
     While the story needs somebody they don't go about their day. They go to a spot (to, then the ones in then), or along the road a few steps ahead of you (road), or wait there (waits).
     eye: what they look at. fear: how scared they are, 0 to 1 */
  /* how far along the road somebody is. Looks around where they were, and everywhere if that is far off */
  function far(o,p,w=16){let b=0,bd=1e9;const look=(i0,i1)=>{for(let i=Math.max(0,i0);i<=Math.min(ROAD.length-2,i1);i++){const a=ROAD[i],c=ROAD[i+1],x=c.x-a.x,z=c.z-a.z,l=x*x+z*z||1,t=lim(((p.x-a.x)*x+(p.z-a.z)*z)/l,0,1),d=Math.hypot(p.x-a.x-x*t,p.z-a.z-z*t);if(d<bd){bd=d;b=(i+t)*2}}};
    look(Math.floor((o.s-w)/2),Math.ceil((o.s+w)/2));if(bd>9)look(0,ROAD.length);o.s=b;o.d=bd;return b}
  const on_=s=>{const k=lim(s/2,0,ROAD.length-1.001),i=k|0,t=k-i,a=ROAD[i],b=ROAD[i+1];return{x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t}};
  const me_={s:0,d:0},crew={};
  function lead(kind){let p=crew[kind];if(p)return p;p=TOWN.folk.find(p=>p.kind===kind);if(TALK.with(p))TALK.stop();if(!p.o)TOWN.arrive();if(!p.far)p.far=p.day;
    Object.assign(p,{led,jam:0,ghost:0,day:[{x:p.x,z:p.z,at:p.yaw,act:'stand',t0:1e9,t1:1e9,node:null}],n:0,act:'stand',path:null,run:null,scare:0,dodge:0,start:0,sx:0,sz:0,sv:0,wave:0,v:0,since:0,s:0,foot:0,to:null,then:null,road:null,waits:false,eye:null,face:null,fear:0,off:false,wear:null});
    if(kind==='hunter'){p.stab=null;p.after=()=>wield(p);if(!p.hand){const h=new THREE.Group();h.position.set(.012,-.350,.300);p.o.arms[0].add(h);const m=art.prop('map');m.rotation.set(.1,.1,Math.PI/2-.12);h.add(m);p.hand=h}p.hand.visible=false}
    p.wear=W=>{if(p.fear>.02){W.mood='scared';W.hx-=.10*p.fear;W.ux-=.08*p.fear;W.lx=lerp(W.lx,-2.45,p.fear);W.lz=lerp(W.lz,-.35+.12*S(now2*17),p.fear);if(kind!=='hunter')W.rx=lerp(W.rx,-1.0,p.fear);W.y+=.010*p.fear*A(S(now2*31))}
      if(kind==='hunter'&&p.hand.visible)W.lx=-.62};
    return crew[kind]=p}
  function put(p,x,z,a){Object.assign(p,{x,z,yaw:a,to:null,then:null,road:null,v:0,path:null});far(p,p);p.o.g.position.set(x,art.lift(x,z),z);p.o.g.rotation.y=a;p.o.g.visible=true}
  /* back to what they do all day. Nobody sees that */
  function release(kind){const p=crew[kind];if(!p)return;delete crew[kind];if(p.stab){p.stab=null;wield(p)}p.led=p.wear=p.after=null;p.fear=0;if(p.hand)p.hand.visible=false;p.o.arms.forEach(a=>a&&a.rotation.set(0,0,0));TOWN.back(p);/* she was out of breath a moment ago, so she can't be at her stall before you are */if(kind==='farmer')TOWN.late(p,75)}
  /* they walk off, and are gone once they're off the screen */
  function leaves(p,l,v){p.waits=false;p.road=null;p.eye=p.face=null;p.off={v,t:0,n:0,x:p.x,z:p.z};p.then=l.map(q=>({x:q.x,z:q.z,v}));p.to=p.then.shift()}
  /* something is in the way, or she has come after them and they're still on the screen: then they go somewhere else. If there's no way at all they walk through whatever it is */
  function onward(p,dt){const o=p.off;if(p.talk){o.t=0;return}if(p.to&&(o.t+=dt)<1.3)return;const stuck=p.to&&Math.hypot(p.x-o.x,p.z-o.z)<.7;o.t=0;o.x=p.x;o.z=p.z;if(p.to&&!stuck)return;if(stuck)o.n++;const q=from(p,5,26);p.jam=0;p.then=null;p.to={x:q.x,z:q.z,v:o.v}}
  const unseen=p=>{const[a,b]=onScreen(p.x,.8,p.z);return a<-50||a>cw+50||b<-70||b>ch+90};
  function led(p,dt){const hx=you.x-p.x,hz=you.z-p.z,q=Math.hypot(hx,hz)||1e-3,toHer=Math.atan2(hx,hz),K=TOWN.tools;let want=0,go=null;p.since+=dt;p.hi=p.t=99;p.wave=Math.max(0,p.wave-dt);
    if(p.talk);
    else if(p.to){const x=p.to.x-p.x,z=p.to.z-p.z,l=Math.hypot(x,z),on_=p.then&&p.then.length;if(l<(on_?.6:.12)){if(on_)p.to=p.then.shift();else{if(p.to.a!==undefined)p.face=p.to.a;p.to=null}}else{go=Math.atan2(x,z);want=Math.min(p.to.v||1.8,on_?99:.4+l*(p.to.hard?9:2.6))}
      /* something is in the way: around it */
      if(go!==null){if(p.v<want*.35&&p.since>.5){p.jam=(p.jam||0)+dt}else p.jam=Math.max(0,(p.jam||0)-dt*2);if(p.jam>.25)go+=1.15*(p.jam%2.4<1.2?1:-1)}}
    else if(p.road!==null){far(p,p,8);const a=on_(p.s),b=on_(p.s+2),x=b.x-a.x,z=b.z-a.z,l=Math.hypot(x,z)||1,side=A(x*RT.x+z*RT.z)/l,
        /* she stays on the screen: closer when the road goes sideways and the phone is held upright */
        L=lim(lerp(4.6,Math.tan(cam.fov*Math.PI/360)*cam.aspect*DIST*.62,side),2.1,6)*(p.rush?1.25:1)+(p.rush?.8:0),/* next to the road that says nothing: there it's how far away you are */ahead_=p.d>2.5||me_.d>4?gap(p,you):p.s-me_.s,hv=Math.max(0,(vel.x*x+vel.z*z)/l);
      let v=ahead_>L+2.6?0:hv+(L-ahead_)*1.5+.8;v=p.waits||p.s>=p.road-.06?0:Math.min(v,p.rush||6.4,(p.road-p.s)*2.4+.5);want=p.v>.1?(v<.15?0:v):v>.45?v:0;
      if(want>.5&&p.v<want*.3){if((p.jam=(p.jam||0)+dt)>1.1){p.jam=0;p.ghost=1.4}}else p.jam=Math.max(0,(p.jam||0)-dt*2);if(want){const t=on_(Math.min(p.s+1.5,p.road)),up=(-z*F.x+x*F.z)/l>0?1:-1,o=.55*lim((p.road-p.s)/2,0,1);go=Math.atan2(t.x-z/l*up*o-p.x,t.z+x/l*up*o-p.z)}}
    const e=p.eye,toIt=e?Math.atan2(e.x-p.x,e.z-p.z):0,f=p.talk?toHer+lim(wrap(YAW-toHer),-.80,.80):e?toIt:p.face!==null?p.face:toHer+lim(wrap(YAW-toHer),-.45,.45);K.turnTo(p,go===null?f:go,go===null?6:9,dt);
    const u=wrap((e?toIt:toHer)-p.yaw),n=p.talk?lim(u,-.5,.5)*.6:(e||q<9)&&A(u)<2.2?lim(u,-1,1)*(go===null?1:.75):0;p.look+=(n-p.look)*(1-Math.exp(-5*dt));
    p.v+=(want-p.v)*(1-Math.exp(-(want>p.v?7:9)*dt));if(p.v<.02&&!want)p.v=0;p.path=p.v>.3?1:null;const x0=p.x,z0=p.z;if(p.v>.02&&go!==null){if(p.off&&p.off.n>5||p.ghost>0){p.ghost=Math.max(0,(p.ghost||0)-dt);p.x+=S(go)*p.v*dt;p.z+=C(go)*p.v*dt}else K.move(p,go,p.v,dt);const m=Math.hypot(p.x-x0,p.z-z0)/Math.max(1e-6,dt);if(m<p.v*.4)p.v=Math.max(.3,m)}
    if(q<.74&&!p.talk)K.move(p,toHer+Math.PI,Math.min(2.2,(.74-q)*9),dt);
    if(p.v>3.6&&(p.foot-=dt)<0){p.foot=.11;puff(p.x-S(p.yaw)*.3,p.z-C(p.yaw)*.3,-S(p.yaw)*.4,-C(p.yaw)*.4)}}

  /* ================= what they say ================= */
  let lines=null,talker=null,sh=null;
  /* in passing, over somebody's head */
  function shout(p,t,T){sh={p,t:0,T:T||1.5+t.length*.052};box.textContent=t;box.hidden=false;sh.w=box.offsetWidth;sh.h=box.offsetHeight;box.classList.remove('off')}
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
      if(TALK.cut(p)){left=true;shout(p,p.hand&&p.hand.visible?'Don’t forget the map!':'I wasn’t finished!',2)}yield .3}}
  /* somebody stands with the two of them while they talk: further up on the screen, where you see her */
  function*trio(g,E,p){for(let was=false;;){const r=g.next();if(r.done)return r.value;const is=TALK.talks();if(is&&!was){const x=(you.x+p.x)/2,z=(you.z+p.z)/2;for(const[a,b]of[[0,1.5],[-.7,1.4],[.7,1.4],[-1.8,.5],[1.8,.5]]){const q={x:x+RT.x*a+F.x*b,z:z+RT.z*a+F.z*b},c={x:q.x,z:q.z};solid(c,.35);if(gap(c,q)<.05){E.road=E.then=E.face=null;E.to={x:q.x,z:q.z,v:2.6};E.eye=p;break}}}was=is;yield r.value}}
  /* they come over, and stop next to you */
  const come=(p,r,f,v=2.4)=>{const q={x:you.x+RT.x*r+F.x*f,z:you.z+RT.z*r+F.z*f};solid(q,.35);p.road=null;p.face=p.eye=null;p.then=null;p.to={x:q.x,z:q.z,v}};
  function say_(p){return p===talker&&lines||(on||p.off&&p.off.stay)&&crew[p.kind]===p&&(p.idle?p.idle():[['Not now!','scared']])||null}

  /* ================= what to do next ================= */
  /* a few words, and a hand that shows how. Both are gone as soon as you've done it */
  let tip_=null;
  const hint=(text,g=null)=>{tip_={text,g,t:0,rest:slowly?.12:.5,el:null};tipEl.classList.toggle('high',g===SHOW.run);tipEl.classList.toggle('now',!!slowly);say(text,1e9)},done=()=>{if(!tip_)return;tip_=null;if(sayT>1e6)sayT=.01;tipEl.classList.remove('high','now')};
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
    swipe:[0,1,2,3].map(i=>t=>{const[x,y]=[[0,-1],[1,0],[0,1],[-1,0]][i],[a,b]=wh;stroke(t,[a-x*30,b-y*30],[a+x*36,b+y*36],.35,.62,1.7)}),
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
    if(sh){const p=sh.p,[X,Y]=onScreen(p.x,p.o.g.position.y+p.o.tall+.42,p.z),w=sh.w/2+9,x=lim(X,w,cw-w),y=lim(Y,Math.max(sh.h+(has.has('map')?100:20),under_(dt)+sh.h+12),Math.max(ch-250,sh.h+130));box.style.transform=`translate(${(x-sh.w/2).toFixed(1)}px,${(y-sh.h-12).toFixed(1)}px)`;box.style.setProperty('--at',lim(50+(X-x)/sh.w*100,12,88).toFixed(1)+'%');box.classList.toggle('far',A(X-x)>sh.w*.5||A(Y-y)>26)}}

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
  function away(h){if(h.d)hush(h);const i=mine.indexOf(h);if(i>=0)mine.splice(i,1)}
  const foe=()=>mine.length&&mine[0].d?mine[0].d.g.position:null;
  /* a spot just off the screen that somebody can run from, straight to p */
  function from(p,l0,l1,up=0,must=true,shun=null){let b=null,bs=-1e9;for(let i=0;i<28;i++){const a=i*.2244;let q=null,l=l0;for(;l<l1&&!q;l+=.8){q={x:p.x+S(a)*l,z:p.z+C(a)*l};if(!unseen(q)||art.waterAt(q.x,q.z)<.6)q=null}if(!q)continue;l-=.8;const s=(S(a)*F.x+C(a)*F.z)*up-l*.16;if(s<=bs)continue;let ok=true;for(let k=0;k<l&&ok;k+=.45){const t={x:p.x+S(a)*Math.max(k,1.2),z:p.z+C(a)*Math.max(k,1.2)},x=t.x,z=t.z;solid(t,.30);if(Math.hypot(t.x-x,t.z-z)>.03||shun&&shun.some(o=>Math.hypot(o.x-x,o.z-z)<.95))ok=false}if(ok){bs=s;b=q}}return b||(must?{x:p.x+F.x*l1,z:p.z+F.z*l1}:null)}
  /* it's right behind her again, just off the screen, and nobody sees how it got there. If there's no way to her at all, between walls and hedges, it's suddenly next to her */
  function again_(d){let o=from(you,8,17,0,false);const p=d.g.position,near=!o;for(let i=0;!o&&i<14;i++){const a=YAW+2.4+i*.45,q={x:you.x+S(a)*2.6,z:you.z+C(a)*2.6},c={x:q.x,z:q.z};solid(c,.35);if(i>12||gap(c,q)<.05&&art.waterAt(q.x,q.z)>.4)o=q}
    p.set(o.x,ground(o.x,o.z),o.z);d.yaw=way(o,you);if(near)for(let i=0;i<12;i++){const a=i*.524;art.smoke(p.x+S(a)*.3,p.y+.3+dice()*.6,p.z+C(a)*.3,S(a)*1.3,.5+dice(),C(a)*1.3,.45+dice()*.3,.8+dice()*.5,.9)}}
  const props={};
  const prop=(k,x,z,a=0,y=0)=>{const m=props[k]||(props[k]=art.prop(k));if(m.parent!==scene)scene.add(m);m.position.set(x,y,z);m.rotation.set(0,a,0);m.scale.setScalar(1);m.visible=true;return m},drop_=k=>{const m=props[k];if(m){m.parent&&m.parent.remove(m);delete props[k]}};
  /* the stick: in its mouth, or on the ground. It falls out when it opens its mouth to scream */
  let falls=null;/* flat on the ground, so you see all of it */const LIES=Math.atan2(-RT.z,RT.x)+.42;
  function carry(d){const m=prop('stick',0,0);d.w.head.add(m);m.position.set(.02,.004,.405);m.rotation.set(0,0,0);m.scale.setScalar(1.05)}
  function lets(){const m=props.stick;if(!m||m.parent===scene)return;const p=m.getWorldPosition(new THREE.Vector3()),q=m.getWorldQuaternion(new THREE.Quaternion());scene.add(m);m.position.copy(p);m.quaternion.copy(q);m.scale.setScalar(1);falls={t:0,x:p.x,y:p.y,z:p.z,a:dice()*6,y0:m.rotation.y,y1:m.rotation.y+4.5+wrap(LIES-m.rotation.y-4.5)}}
  const K=()=>WILD.POSE.imp,DO=()=>WILD.do;
  /* it's busy: shakes it, bites it, goes round and round with it */
  function*fun(d){const m=d.mind,p=d.g.position,c={x:p.x,z:p.z},see=()=>WILD.peek(d,{x:c.x+RT.x*2-F.x*3,z:c.z+RT.z*2-F.z*3},2);for(;;){see();WILD.pose(d,K().gnaw,.2);yield 1.2;WILD.pose(d,K().shake,.1);yield .8;WILD.pose(d,K().bow,.2);yield .7;WILD.pose(d,null,.15);const a=dice()*6.283;yield*DO().go(d,c.x+S(a)*.9,c.z+C(a)*.9,2.6,.25,1.6);m.spin=7.5;yield .75;m.spin=0;see();WILD.pose(d,K().wag,.2);yield .8}}
  /* somebody new! It brings you the stick, so you can throw it. Nobody tells you that */
  function*fetch(d){const m=d.mind,p=d.g.position;WILD.peek(d,you,1e9);m.spin=0;m.aim=way(p,you);WILD.pose(d,null,.1);WILD.mark(d,'!');yield .5;WILD.pose(d,K().wag,.15);yield .55;WILD.pose(d,null,.1);
    for(;;){const q=gap(p,you);if(q>2.2)DO().send(d,you.x,you.z,q>6?5.2:4.4,1.9);else{m.go=null;m.aim=way(p,you);WILD.pose(d,K().bow,.15)}yield 0}}
  /* dark wisps come in from all around, and close in on it */
  function gather(d){const p=d.g.position;fogOff(d);d.fear=1;d.fog=[];d.fogT=0;for(let i=0;i<5;i++){const a=i*1.257+dice()*.6,l=2.4+dice()*1.3,o=art.wisp();o.position.set(p.x+S(a)*l,p.y+.7+dice()*1.4,p.z+C(a)*l);d.fog.push({o,a:i/5*6.283,h:i*2.1+dice(),x:p.x+S(a)*l,z:p.z+C(a)*l,y:p.y+.5+dice()*1.2,k:-.25*dice()})}}
  /* and now it's after you. q.ph: what it's doing right now, q.go: you're running, q.u: how far into its leap it is */
  function*hunt(d,q){const m=d.mind,p=d.g.position;WILD.peek(d,you,1e9);q.ph='runs';WILD.pose(d,null,.1);
    /* first it stays a few steps behind you, then it's faster than you */
    for(let t=0;;t+=m.dt){const l=gap(p,you);if(q.go)q.t=(q.t||0)+m.dt;DO().send(d,you.x,you.z,!q.go?3.6:q.t<1.7?lim(5.6+(l-4.4)*1.3,3.5,7.6):10,.4);if(q.go&&(q.t>1.7&&l<4.6||q.t>7))break;yield 0}
    /* red under you. It follows you for a moment, then it jumps */
    q.ph='aims';const W=1,e=tele(d,'c',you.x,you.z,0,1.10,0,W,.14);for(let t=0;t<W-.48;t+=m.dt){const k=1-Math.exp(-18*m.dt),o=e.o.position;o.x+=(you.x+vel.x*.22-o.x)*k;o.z+=(you.z+vel.z*.22-o.z)*k;const l=gap(p,you);if(l>2.5)DO().send(d,you.x,you.z,9,2.3);else m.go=null;m.aim=way(p,you);yield 0}
    m.go=null;const x=e.o.position.x,z=e.o.position.z;q.ph='leaps';q.x=x;q.z=z;DO().jump(d,x,z,.85,.50,{face:way(p,{x,z})});while(m.leap){q.u=m.leap.t/m.leap.T;yield 0}
    q.ph='missed';float(p.x,p.z,1.4,'Missed!','#fff1d9');for(let i=0;i<5;i++)puff(p.x,p.z,S(i*1.26)*1.8,C(i*1.26)*1.8);m.aim=null;yield*DO().hold(d,K().shake,.45,.08);WILD.mark(d,'star');m.aim=way(p,you);WILD.pose(d,K().dizzy,.12);yield .35;q.ph='dizzy';/* it stays close, however far she has rolled, and never right below her or behind her: that's where the thumbs are, and nobody would see it */for(;;){const l=gap(p,you);if(l>4.6||l<1.7||!inView(d)){const x=p.x-you.x,z=p.z-you.z,r=(x*RT.x+z*RT.z)/(l||1),f=Math.max(.15,(x*F.x+z*F.z)/(l||1)),b=Math.sqrt(1-f*f)*(r<0?-2.8:2.8);/* she may still be running */DO().send(d,you.x+RT.x*b+F.x*f*2.8,you.z+RT.z*b+F.z*f*2.8,l>7?11:Math.max(5,Math.hypot(vel.x,vel.z)*1.55),.3)}else m.go=null;m.aim=way(p,you);yield 0}}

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
  /* a spot next to it, left or right on the screen so you see what he does, and a straight way there from somewhere nobody sees him yet */
  function beside(p,l){let b=null,bs=-1e9;for(let i=0;i<24;i++){const a=i*.2618,r=S(a),f=C(a),q={x:p.x+(RT.x*r+F.x*f)*l,z:p.z+(RT.z*r+F.z*f)*l},t={x:q.x,z:q.z},g=gap(q,you);solid(t,.32);if(gap(t,q)>.03||g<1||art.waterAt(q.x,q.z)<.5)continue;
      const s=A(r)+r*.12-A(f-.22)*.8-(g<1.5?.4:0);if(s<=bs)continue;const o=from(q,7,20,.2,false,[you,p]);if(o){bs=s;b={at:q,from:o}}}return b}
  /* he lifts it over his head with both hands, comes down on it with all he has, and there it stays until there's nothing left but ash. hit: at the moment it goes in, over: is there anything left */
  function*stab(H,d,hit,over){const p=d.g.position,w=H.stab,l0=gap(H,p),u={x:(H.x-p.x)/l0,z:(H.z-p.z)/l0},stands=l=>{H.x=p.x+u.x*l;H.z=p.z+u.z*l},soft_=k=>k*k*(3-2*k),slows=k=>1-(1-k)*(1-k);w.side=C(H.yaw)*camDir.x-S(H.yaw)*camDir.z<0?-1:1;
    yield*moves_(H,HIGH,.24,soft_);yield*moves_(H,BACK,.22,slows,k=>stands(lerp(l0,1.12,k)));yield .07;yield*moves_(H,IN,.11,k=>k*k,k=>stands(lerp(1.12,1.0,k)));yield 0;
    w.pin=sticks(H);const dir=w.pin.dir.clone(),shake=V(-u.z,0,u.x);kick=1;d.flash=.12;d.sq=3.4;hit();art.spark(p.x,p.y+.45,p.z,0xfff3cf,12,4.2,.085);art.spark(p.x,p.y+.45,p.z,0xffc24a,8,2.8,.07);
    for(let i=0;i<8;i++)puff(p.x,p.z,S(i*.785)*2.6,C(i*.785)*2.6);for(let i=0;i<9;i++)art.smoke(p.x,p.y+.45,p.z,S(i*.7)*1.5,.7+dice()*1.2,C(i*.7)*1.5,.40+dice()*.25,.8+dice()*.5,.9);
    /* it still shakes, and he straightens up */
    let t=0;const trembles=()=>{t+=D;w.pin.dir.copy(dir).addScaledVector(shake,.10*Math.exp(-6*t)*S(t*46)).normalize()};
    for(let q=0;q<.10;q+=D){trembles();yield 0}yield*moves_(H,HELD,.42,soft_,k=>{trembles();stands(lerp(1.0,1.08,k))});while(!over()){trembles();yield 0}
    /* and out of the ground again */
    yield .30;{const a=w.pin.tip.clone();yield*moves_(H,{bend:-.08},.20,slows,k=>w.pin.tip.copy(a).addScaledVector(dir,-.42*k))}yield*moves_(H,REST,.40,soft_);H.stab=null}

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
  function ride(dt){const q=rides;if(q.hop===undefined){const m=props.boat,p=m.position;you.set(p.x,p.y+.06,p.z);yaw=turn(yaw,q.face,1-Math.exp(-4*dt));return}
    q.hop+=dt;const u=Math.min(1,q.hop/.52),b=q.b;you.set(lerp(q.a.x,b.x,u),lerp(q.a.y,ground(b.x,b.z),u)+S(u*Math.PI)*.62,lerp(q.a.z,b.z,u));roll.rotation.x=0;yaw=turn(yaw,Math.atan2(b.x-q.a.x,b.z-q.a.z),1-Math.exp(-14*dt));if(u>=1){for(let i=0;i<5;i++)puff(you.x,you.z,S(i*1.26)*1.2,C(i*1.26)*1.2);vel.set(0,0,0);rides=null}}
  function luggage(){prop('trunk',...xz(53.3,-129.6),.35);boat(LAND.x,LAND.z,NOSE+Math.PI)}

  /* ================= every step ================= */
  let leaving=null;const oops=[];
  function step(dt){try{step_(dt)}catch(e){/* whatever went wrong in here, the game goes on */oops.push(String(e.stack||e));if(on)finish();else quit_();if(!room&&art.waterAt(you.x,you.z)<.3&&!art.lift(you.x,you.z))goOut()}}
  function step_(dt){D=dt;if(sh&&((sh.t+=dt/Math.max(.12,pace))>sh.T||TALK.talks()||trip||!sh.p.o))hush_();
    if(on)far(me_,you);
    for(const k in crew){const p=crew[k];if(!p.off)continue;if(p.off.stay){if(room||unseen(p)&&gap(p,you)>26)release(k);continue}if(room||unseen(p)&&gap(p,you)>6||!p.to&&gap(p,you)>24)release(k);else onward(p,dt)}
    for(let i=mine.length;i--;){const h=mine[i];if(h.gone)away(h)}
    {const k=1-Math.exp(-3.4*dt/Math.max(.12,pace)),o=look&&look.o?look.o.g?look.o.g.position:look.o:null,/* the camera leans towards what you're aiming at by itself, that counts */l=o?gap(o,you):0,m=o?Math.min(Math.max(0,look.k-(target?.35*zoom:0)),(look.max||(hold?14:4.6))/(l||1)):0;s.x+=((o?(o.x-you.x)*m:0)-s.x)*k;s.z+=((o?(o.z-you.z)*m:0)-s.z)*k;if(o&&hold)yaw=turn(yaw,Math.atan2(o.x-you.x,o.z-you.z),1-Math.exp(-6*dt))}
    near_+=(close-near_)*(1-Math.exp(-2.6*dt));if(near_<.002)near_=0;kick=kick>.01?kick*Math.exp(-11*dt):0;
    if(props.boat&&props.boat.visible&&!rides)rock(props.boat,0);
    /* what's still lying around goes once you're far away */
    if(!on)for(const k in props){const p=props[k].position;if(room||gap(p,you)>70)drop_(k)}
    if(falls){const q=falls,m=props.stick;if(!m)falls=null;else{q.t+=dt;const u=Math.min(1,q.t/.42),y=q.y+(.055-q.y)*u*u+.35*S(u*Math.PI);m.position.set(q.x+S(q.a)*.5*u,y,q.z+C(q.a)*.5*u);m.rotation.set(m.rotation.x*(1-u),lerp(q.y0,q.y1,u),m.rotation.z*(1-u));if(u>=1){m.rotation.set(0,LIES,0);falls=null;puff(m.position.x,m.position.z,.6,.2)}}}
    /* somebody else had something to say in between: the hint comes back */
    if(tip_&&!TALK.on()&&!trip&&(sayT<=0||tipEl.classList.contains('gone')))say(tip_.text,1e9);
    if(leaving&&!TALK.on()&&!trip){const f=leaving;leaving=null;travel(f)}
    if(!on&&sv.tut>=99)later(dt);
    wait-=dt;for(let i=0;i<4&&run&&wait<=0;i++){const r=run.next();if(r.done){run=null;still=deep=false;break}if(!r.value){wait=0;break}wait=Math.max(0,wait)+r.value}}

  /* ================= the parts ================= */
  /* you follow her along the road. She tells you things on the way: [metres from the docks, what, not any more after]. If you wander off she stops and calls after you */
  const CALLS=['Hey, this way!','Where are you going?','The road is over here!','Not that way!'];let calls=0;
  function*follow(E,to,tells,off_,quiet=0){E.to=E.eye=E.face=null;E.road=to;goal=E;const l=tells.slice();let out=0,idle=0,lost=false;say('Follow the farmer.',3);for(;;){if(off_())break;
      /* about something right there, and she's past it already */while(l.length&&me_.s>(l[0][2]||l[0][0]+34))l.shift();if(l.length&&me_.s>l[0][0]&&!sh&&!lost)shout(E,l.shift()[1]);
      /* it's a long way, nobody should have to walk all of it again */if(part===WAY&&me_.d<4&&me_.s>sv.road+20){sv.road=Math.round(me_.s);keep()}
      /* off the road, or back where you came from */
      const q=gap(you,E),w=q>4.4&&(me_.d>4.2||E.s-me_.s>9.5)||q>12,v=Math.hypot(vel.x,vel.z);E.waits=w||lost;quiet-=D;
      if(w||lost){out+=D;if(quiet<=0&&!sh){shout(E,CALLS[calls++%CALLS.length],2.2);quiet=4.6;if(out>5&&!tip_)hint('Back to the farmer',SHOW.drag)}lost=me_.d>3&&q>4||q>7;if(!lost){done();out=0;quiet=1}}
      else{out=0;if(v<.3&&!TALK.on()){if((idle+=D)>7&&!sh){idle=-5;shout(E,'Are you coming?')}}else idle=0}yield 0}done();E.waits=false}
  /* a jump into the middle of it: where you are, and where she is, metres from the docks */
  function stand(a,b){const p=on_(a),q=on_(b),n=on_(a+1),E=lead('farmer');goOut(p.x,p.z,way(p,n));put(E,q.x,q.z,way(q,p));E.s=b;me_.s=a;luggage();return E}
  const YES_='Lead the way',GREET=()=>[['You must be the new apothecary!','happy'],['I volunteered to walk you to your place.','happy'],['Stay close to me. It isn’t what it used to be out there.','scared',[answer(YES_),['I know my way around',()=>[['Do you? Then I’ll go back to my carrots.','happy',[answer('See you around',skip),['No, show me',()=>null]]]]]]]];
  function answer(t,f){return[t,()=>{if(f)f();return null}]}
  /* the hunter is done with it */
  const AFTER=(took)=>{const map_=()=>{took();return[['She’ll take you home from here. Stay on the road, you two. They don’t like the roads.']]},rest=[['Here, take my map. Your place is on it.','happy',[['Take the map',map_]]]];
    return[['It’s gone. That was a devil.'],['They’ve been a real problem lately. You handled yourself well, though.','happy',[['Did it have to die?',()=>[['It’s a devil. It would have had your leg off.'],...rest]],['Thank you',()=>rest]]]]};
  /* at your door, and when you've seen it */
  const HERE=()=>{const go=[['Go on, have a look. I’ll wait right here.','happy']];return[['Here we are! This is your place.','happy'],['It’s been empty for a while, so don’t mind the dust.',null,[['Thank you for bringing me',()=>[['I’d do it again. Well. Not the part with the teeth.','happy'],...go]],['Aren’t you coming in?',()=>[['Oh no. The cat doesn’t like me.','scared'],...go]]]]]};
  const NEXT=()=>{const next=[['Now, the priest wants to meet you. He’s in the village, by the fountain.'],['You go ahead. I’ll catch my breath here for a bit.','happy']];return[['And? Do you like it?','happy',[['It’s perfect',()=>[['I knew it!','happy'],...next]],['It’s very dusty',()=>[['Dust never hurt anybody. Look at me.','happy'],...next]]]]]};
  /* the part with the long way */
  const WAY=6;
  /* right in front of the house, next to the path */
  const STEP=at(-88.9,-89.2);
  const PARTS=[
    /* 0: the boat brings you in, and somebody is already waiting */
    function*(){const a=at(57.2,-158),b=LAND,T_=7.2,dir=way(a,b),E=lead('farmer');goOut(a.x,a.z,dir);TRAIL.clear();{const p=at(51.55,-128.1);put(E,p.x,p.z,YAW+.1)}luggage();const m=boat(a.x,a.z,dir);rides={y:WATER,face:dir};hold=true;let v=0;
      for(let t=0,said=0;t<T_;t+=D){const u=t/T_,k=1-(1-u)*(1-u)*(1+.35*u),o=m.position,x=lerp(a.x,b.x,k),z=lerp(a.z,b.z,k);v=D>0?Math.hypot(x-o.x,z-o.z)/D:0;o.x=x;o.z=z;rock(m,v);bow(m,v,D);if(t>5.9&&!said){said=1;E.wave=1.5}yield 0}
      rides.a={x:you.x,y:you.y,z:you.z};rides.b=at(52.4,-138.9);rides.hop=0;while(rides)yield 0;hold=false},
    /* 1: up the dock to her, and she tells you why she's here */
    function*(){const E=lead('farmer');if(fresh){const p=at(52.4,-138.9),q=at(51.55,-128.1);goOut(p.x,p.z,YAW+Math.PI);put(E,q.x,q.z,YAW+.1);luggage()}goal=E;E.idle=GREET;TALK.forget(E);
      give('stick');yield .25;E.wave=1.5;shout(E,'Over here!',2.4);hint('Drag to walk',SHOW.drag);let l=0;while(l<1.8){l+=Math.hypot(vel.x,vel.z)*D;yield 0}done();
      let t=0,near=false,idle=0;while(!TALK.heard(E)){if(TALK.on()){done();t=0;near=false;const was=TALK.talks();yield 0;/* you left in the middle of it. She waits */if(was&&!TALK.on()&&!TALK.heard(E))shout(E,'I wasn’t finished!',2);continue}const q=gap(you,E);/* still standing there: once more */if(!near){if(Math.hypot(vel.x,vel.z)>.4){idle=0;if(tip_)done()}else if((idle+=D)>7&&!tip_)hint('Drag to walk',SHOW.drag)}/* she has walked off again */else if(q>7||q>2.4&&!reach_(E)){near=false;t=3;idle=4;done()}
        if(q<4.8&&!near&&(q<2.4||reach_(E))){near=true;hint('Tap her to talk',SHOW.tap(()=>({x:E.x,y:E.o.g.position.y,z:E.z,h:E.o.tall}),()=>[[E.o,()=>TALK.ask(E)]]))}
        if(!near&&!sh&&(t+=D)>7){t=0;E.wave=1.5;shout(E,'Over here!',2)}/* she can start, too */if(near&&(t+=D)>12&&q<3.2&&!TALK.on()){t=0;TALK.ask(E)}yield 0}
      done();E.idle=null;if(!on||gone_)return;yield .15},
    /* 2: she walks you home. By the road a Fangs plays with its stick, and it's happy to see you. She isn't happy to see it */
    function*(){const E=fresh?stand(4,8):lead('farmer');give('stick');E.idle=()=>[['Come on. It isn’t far. Well. It is a bit far.']];const h=guest('imp',...LAWN),d=h.d,p=d.g.position;h.wakes=()=>0;d.easy=true;carry(d);WILD.start(d,fun(d),4);
      yield*follow(E,FANGS-1.5,[[7,'Nobody has lived there since the last apothecary left.'],[15,'We could use one. Half the village can’t sleep any more.']],()=>gap(you,p)<7.2||gap(E,p)<3.4&&gap(you,p)<10.5);
      E.waits=true;E.eye=p;shout(E,'Oh no. Don’t look at it.',2);look={o:d,k:.42};for(let t=0;t<1.5;t+=D){E.fear=Math.min(.35,E.fear+D);yield 0}
      WILD.start(d,fetch(d),4);let t=0;while(gap(p,you)>3.1&&t<5){t+=D;yield 0}
      /* and that's all it takes */
      E.fear=1;shout(E,'A DEVIL!',1.7);{const a=way(p,E),q=on_(me_.s+7);E.to={x:q.x,z:q.z,v:3.4}}yield .5;WILD.start(d,(function*(){const m=d.mind;m.go=null;m.aim=way(p,you);WILD.pose(d,K().dizzy,.2);yield 1e9})(),4);gather(d);yield .85;lets();WILD.mark(d,'!');WILD.start(d,(function*(){WILD.pose(d,K().panic,.12);yield 1e9})(),4);yield .75;look=null},
    /* 3: it goes for you. Run, roll, attack. The rest of it is a fight */
    function*(){let h=mine[0];const E=fresh?stand(FANGS+4,FANGS+9):lead('farmer');give('stick');if(!h){const q=on_(FANGS-1.5);h=guest('imp',RT.x*q.x+RT.z*q.z,F.x*q.x+F.z*q.z);h.d.fear=h.d.dark.value=1;prop('stick',h.d.g.position.x+.5,h.d.g.position.z,LIES,.055);yield .4}
      const d=h.d,p=d.g.position,q={},R=ROAD.length*2-4;let ready=false;h.wakes=()=>ready?30:0;d.easy=true;d.max=d.hp=78;E.idle=null;E.fear=1;E.to=E.eye=null;E.waits=false;E.road=me_.s+40;E.rush=7.4;goal=E;
      /* run */
      WILD.start(d,hunt(d,q),4);while(gap(p,you)>5.4)yield 0;give('stam');shout(E,'Run!',1.4);slow(()=>.05*lim((gap(p,you)-1.1)/1.2,0,1),you);hint('Pull it well past the edge to run!',SHOW.run);
      /* a thumb that is out there already shouldn't be done before you've read it */
      yield*real(.9);give('run');while(!running){if(pad.id!==null)evalPad();yield 0}done();fast();q.go=true;
      /* roll */
      while(q.ph!=='leaps')yield 0;give('roll');/* the first one goes all the way */st.v=Math.max(st.v,60);E.road=null;E.rush=0;E.eye=p;const r0=rolls;slow(()=>lim((.60-(q.u||0))*.35,0,.05),{x:q.x,z:q.z});hint('Flick to roll!',SHOW.flick);while(rolls===r0)yield 0;done();fast();while(q.ph!=='dizzy')yield 0;/* well in the picture, or nobody knows what to tap on */for(let t=0,w=0;!(inView(d)&&gap(p,you)>1.5||t>5&&sees(d))||gap(p,you)>5.4||dg;t+=D){/* it has lost her, or can't get to her from there */if(gap(p,you)<5.4){w=0;/* right there, but at the edge of the picture */if(t>2.5)look={o:d,k:.5}}else{look=null;if((w+=D)>5||gap(p,you)>13){w=0;again_(d)}}yield 0}
      /* lock on, and attack */
      look={o:d,k:.5};yield .15;give('heart','mana');me.mp=100;slow(()=>.05,p);aims=true;const aim=()=>hint('Tap it to lock on',SHOW.tap(()=>({x:p.x,y:0,z:p.z,h:d.k.h}),()=>d.stun?[]:[[d,()=>{target=d}]]));target=null;aim();while(target!==d)yield 0;give('s0');hint('Swipe up to attack!',SHOW.swipe[0]);const sent=()=>me.cd[0]>0||shots.length>0||d.hp<d.max;
      while(!sent()){if(target!==d){aim();while(target!==d)yield 0;hint('Swipe up to attack!',SHOW.swipe[0])}yield 0}done();fast();look=null;ready=true;
      /* and from here on you know everything you need */
      let idle=0,told_=false,help=0;while(!d.stun){me.hp=Math.max(me.hp,24);d.home.x=p.x;d.home.z=p.z;
        /* nobody gets away from it */
        if(gap(p,you)>14&&!d.run&&!d.dash&&!d.rush&&!d.wind&&!me.down){again_(d);if(gap(E,you)>22&&unseen(E)){const u=from(you,8,17);put(E,u.x,u.z,way(u,you))}}
        if(!d.mad&&!shots.length&&!me.down)wake(d);const e=way(p,E),l=gap(p,E);E.eye=p;if(l<5.5&&!E.to){const o={x:E.x+S(e)*3,z:E.z+C(e)*3};solid(o,.4);E.to={x:o.x,z:o.z,v:3}}
        /* she seems to have forgotten how */idle=me.cd[0]>0||shots.length?0:idle+D;{const n=idle>3.6&&!me.down?target===d?1:2:0;if(n!==help){help=n;if(!n)done();else if(n===1)hint('Swipe up to attack!',SHOW.swipe[0]);else aim()}}
        if(!told_&&!sh&&d.hp<d.max*.45){told_=true;shout(E,'Keep going!',1.6)}yield 0}done();target=null},
    /* 4: before you can do anything, the hunter is there */
    function*(){let h=mine[0];const E=fresh?stand(FANGS+8,FANGS+13):lead('farmer');give('stick','stam','run','roll','heart','mana','s0');if(!h){const q=on_(FANGS+5.5);h=guest('imp',RT.x*q.x+RT.z*q.z,F.x*q.x+F.z*q.z);h.d.fear=h.d.dark.value=1;h.d.easy=true;prop('stick',h.d.g.position.x-1.2,h.d.g.position.z+.4,LIES,.055);yield .1;stun(h.d)}
      const d=h.d,p=d.g.position,H=lead('hunter');hold=true;E.eye=p;E.fear=.6;let b=beside(p,1.24);if(!b){const a=from(p,8,20,.5),l=gap(a,p);b={from:a,at:{x:p.x+(a.x-p.x)/l*1.24,z:p.z+(a.z-p.z)/l*1.24}}}look={o:{x:(p.x+b.at.x)/2,z:(p.z+b.at.z)/2},k:.94};close=flat()?.48:.36;yield .6;
      put(H,b.from.x,b.from.z,way(b.from,b.at));H.stab={...LOW,at:{x:p.x,y:p.y+.22,z:p.z},side:1};H.eye=p;H.to={...b.at,v:6.6,hard:1};
      let t=0;while(H.to&&t<5){t+=D;if(!sh&&t>.05&&!H.said&&(!unseen(H)||t>.7)){H.said=1;shout(H,'Stay back!',1.5)}yield 0}H.said=0;H.to=null;
      /* up with it, and through */
      yield .06;const x=p.x,z=p.z;yield*stab(H,d,()=>burnUp(d,()=>{prop('ash',x,z,dice()*6);h.gone=1},.46),()=>!mine.length);yield .1;hold=false;look=null;close=0;},
    /* 5: she comes back, now that it's over. And he isn't a bad one, he gives you his map */
    function*(){const E=fresh?stand(FANGS+8,FANGS+11.5):lead('farmer'),H=lead('hunter');give('stick','stam','run','roll','heart','mana','s0');if(fresh){const q=on_(FANGS+6);prop('ash',q.x,q.z,1);prop('stick',q.x+1.1,q.z-.3,LIES,.055);const o=on_(FANGS+9.6);put(H,o.x-1.2,o.z+.3,0)}
      E.fear=.25;E.idle=()=>[['It had so many teeth!','scared']];if(!fresh){shout(E,'Is it … gone?',2.2);for(let t=0;t<4&&gap(E,you)>2.5;t+=.2){const r=(you.x-H.x)*RT.x+(you.z-H.z)*RT.z;come(E,r<0?-1.5:1.5,.8,3.6);yield .2}yield .3}
      E.fear=0;E.eye=H;H.eye=null;let took=false;const give_=()=>{took=true;H.hand.visible=false;const p=H.hand.getWorldPosition(new THREE.Vector3());art.spark(p.x,p.y,p.z,0xffe2a0,8,2,.06);give('map')};
      const l=AFTER(give_);/* he holds it out when he gets to it */const hold_=q=>{for(const o of q)if(o[2])for(const a of o[2]){if(a[0]==='Take the map')o.gives=1;const f=a[1];a[1]=()=>{const r=f();if(r)hold_(r);return r}}};hold_(l);H.gives=true;
      yield*trio(chat(H,l),E,H);if(!on)return;H.gives=false;H.hand.visible=false;if(!took)give('map');yield .2;
      {const a=way(E,H),q=from(H,9,22,-.4);leaves(H,[q],2.6)}E.eye=null;shout(E,'Come on! It isn’t far any more.',2.4);yield .5},
    /* 6: the rest of the way. It's quiet out there now, and she has a lot to say */
    function*(){const s0=Math.max(FANGS+8,sv.road),E=fresh?stand(s0,s0+4):lead('farmer');give('stick','stam','run','roll','heart','mana','s0','map');E.fear=0;E.rush=0;E.idle=()=>[['Keep going, dear. It isn’t far.','happy']];
      /* the fight has taken you somewhere else altogether: back to the road, while the screen is dark */far(me_,you);if(me_.d>7){const s=lim(me_.s,FANGS+2,150),p=on_(s),q=on_(s+4);yield .9;let there=false;while(trip)yield 0;travel(()=>{there=true;goOut(p.x,p.z,way(p,q));put(E,q.x,q.z,way(q,p));E.s=s+4;me_.s=s});while(!there||trip)yield 0}
      yield*follow(E,171,[[FANGS+11,'I haven’t run like that in forty years!'],[44,'That’s the way to the village. But your place first.',60],[66,'The priest came up with that name. Devils.'],[84,'They used to run away from us, you know.'],[102,'Now one of them sits in our mill. No flour, no bread!'],[121,'That one goes to the village, too. Remember it!',136],[142,'Can you make something for my knees?',160]],
        /* the house comes into the picture */()=>{look=me_.s>162&&me_.d<6?{o:PORCH,k:.5,max:2.3}:null;return me_.s>166&&gap(you,E)<5},3)},
    /* 7: your place. She waits outside while you have a look at it, and then there's one more thing */
    function*(){const E=fresh?stand(166,171):lead('farmer');give('stick','stam','run','roll','heart','mana','s0','map');E.road=null;E.waits=false;E.then=E.eye=E.face=null;E.fear=0;E.idle=()=>[['Go on in! It’s all yours.','happy']];if(fresh)put(E,STEP.x,STEP.z,way(STEP,you));else{E.to={x:STEP.x,z:STEP.z,v:3};if(no('home'))shout(E,'There it is!',2.2)}
      if(no('home')){look={o:PORCH,k:.5,max:2.3};goal=E;aside={x:-RT.x*.6+F.x*.3,z:-RT.z*.6+F.z*.3,near:.36};/* right up to the house */for(let t=0;t<14&&(E.to||gap(you,E)>2.9)&&gap(you,E)<14;t+=D){if(t>4&&!tip_&&!E.to)hint('Follow the farmer.',SHOW.drag);yield 0}done();yield*chat(E,HERE());look=null;if(!on)return;
        open_=true;goal={x:PORCH.x-1.8,z:PORCH.z};for(let t=0;!room;t+=D){if(!tip_&&!TALK.on()&&!trip)hint('Go in and have a look',SHOW.drag);if(TALK.on()||trip)done();if(t>16&&!sh&&!TALK.on()){t=0;shout(E,'Just walk up to the door!',2.4)}yield 0}
        done();give('home');say('Your new place. The cat was here first.',5);
        /* there's a lot to look at. But nobody should wonder what's next */
        for(let t=0,told_=false;room;t+=D){if(t>10&&!told_){told_=true;say('The farmer is waiting outside.',4.5);TRAIL.set(STEP.x*RT.x+STEP.z*RT.z,STEP.x*F.x+STEP.z*F.z,'the farmer')}yield 0}TRAIL.clear()}
      open_=true;while(trip)yield 0;yield*chat(E,NEXT());if(!on)return;/* she stays where she is, until you're gone */E.idle=()=>[['You go ahead, dear. My knees need a moment.','happy']];E.off={stay:true};aside=TIGHT}];

  function*play(k){for(;on&&k<PARTS.length;k++){part=k;sv.tut=k;if(!fresh)sv.road=0;keep();yield*PARTS[k]();fresh=false;if(gone_)return}if(on){finish();TRAIL.set(6.2,-2.4,'the priest');say('Follow the lights to the village.',5)}}
  /* nobody has a part in it any more */
  function quit_(){run=null;hold=false;look=null;close=0;aside=TIGHT;rides=null;lines=talker=null;slowly=null;still=deep=false;done();hush_();showPoke(false)}
  /* the beginning is over */
  function finish(){if(!on)return;on=gone_=false;run=leaving=null;hold=false;rides=null;look=null;close=0;lines=talker=null;slowly=null;tip_=null;if(sayT>1e6)sayT=0;tipEl.classList.add('gone');tipEl.classList.remove('high','now');hush_();showPoke(false);
    has.add('stick');give('run','roll','stam','heart','mana','s0','map');sv.tut=99;keep();dress();for(const h of[...mine])away(h);/* whoever is still here goes home */for(const k in crew)if(!crew[k].off)release(k);told|=1;fearT=0}
  /* where the story goes on. After a reload, or when she went down, nobody should have to look for it */
  function next(){if(on||TRAIL.mark)return;const n=MILL.state();if(n===1)LINES.show();else if(n===3)TRAIL.set(-.6,-10,'the seamstress');else if(n===0&&no('priest'))TRAIL.set(6.2,-2.4,'the priest');else if(n===0)bakes()}
  const folk_=k=>TOWN.folk.find(p=>p.kind===k),bakes=()=>{const p=folk_('baker');TRAIL.set(p.x*RT.x+p.z*RT.z,p.x*F.x+p.z*F.z,'the baker')}
  /* somebody who has done all this before */
  let gone_=false,/* the door */open_=false;function skip(){gone_=true;leaving=()=>{finish();give(...KNOW.filter(k=>k!=='priest'));goHome();say('Your new place. Whenever you’re ready, the priest wants to see you in the village.',6)}}
  /* kept: goes on where she was when the page was closed */
  function begin(k,kept){quit_();open_=false;if(!kept)sv.road=0;for(const q in crew)release(q);for(const h of[...mine])away(h);for(const q in props)drop_(q);on=true;gone_=asked=false;told=15;tipHide=1;calls=0;/* it's quiet out there for now */fearT=0;fearStep(0);fresh=k>0;
    const been=kept&&k>6&&!no('home');has.clear();if(k>0)has.add('stick');if(k>3)for(const q of['run','roll','stam','heart','mana','s0'])has.add(q);if(k>5)has.add('map');if(been)has.add('home');sv.know=[...has];pace=1;dusk.hidden=true;dress();$('tip').classList.add('gone');sayT=0;TRAIL.clear();run=play(k);wait=0;step(1/60);trip={t:.27,f:null};tripStep(0)}

  /* ================= later: everything else, the first time it comes up ================= */
  let war=0,since=0,calm_=0,first_=null,asked=false,/* the baker: she has overheard him, how often he has called her, when again */mutters=false,psst=0,next_=0;
  /* a phone that is held sideways */
  const flat=()=>cw>ch&&ch<600;
  /* well in the picture, so you see what this is about */
  const inView=(d,low=250)=>{const p=d.g.position,[x,y]=onScreen(p.x,d.k.h*.5,p.z);if(!(x>46&&x<cw-46))return false;/* held sideways the thumbs are in the corners, and everything in between is free */if(flat())return y>88&&y<ch-54&&Math.hypot(x-cx,y-cy)>T.R*1.3&&Math.hypot(x-wh[0],y-wh[1])>78;return y>120&&y<ch-low};
  /* in the picture at all, that has to do when it can't get anywhere better */
  const sees=d=>{const p=d.g.position,[x,y]=onScreen(p.x,d.k.h*.5,p.z);return x>24&&x<cw-24&&y>84&&y<ch-54&&Math.hypot(x-cx,y-cy)>T.R*1.3&&Math.hypot(x-wh[0],y-wh[1])>78};
  const lies=()=>{let b=null,bd=14;for(const d of demons)if(d.stun&&!d.bye){const q=gap(d.g.position,you);if(q<bd){bd=q;b=d}}return b},stays=()=>demons.find(d=>d.offer&&!d.vow);
  /* is this mark about to hit you */
  const under=t=>{if(!t.d.mad||t.kind==='o')return false;const c=t.o.position,x=you.x-c.x,z=you.z-c.z,a=t.o.rotation.y;if(t.kind==='c')return Math.hypot(x,z)<t.w+.25;const u=x*S(a)+z*C(a),v=x*C(a)-z*S(a);return u>-.3&&u<t.l+.3&&A(v)<t.w/2+.35};
  const fill=i=>{me.mp=Math.max(me.mp,Math.min(100,T['c'+i]+6))};
  const L={
    /* the other three spells: one at a time, each when it helps most. As long as the hint is there she has the mana for it, whatever else she casts in between. And if something should still keep her from it, time goes on after a while */
    *blast(d){give('s1');const r0=rt;target=d;slow(()=>rt-r0>15?1:.05,d.g.position);aims=true;hint('Swipe right for a Blast. It hits hard!',SHOW.swipe[1]);while(!(me.cast>0||me.cd[1]>0)&&d.mad&&!me.down){fill(1);if(target!==d)target=d;yield 0}done();fast();since=0;yield 1},
    *ward(t){give('s2');me.cd[2]=0;const r0=rt,left=()=>t.dur-t.t;slow(()=>rt-r0>15?1:lim((left()-.12)*.35,0,.05),you);hint('Swipe down for a Ward. It blocks the next hit!',SHOW.swipe[2]);const r=rolls;while(!(me.ward>0)&&rolls===r&&t.d.mad&&!me.down){fill(2);yield 0}done();fast();if(!(me.ward>0))lose('s2');since=0;yield 1},
    *frost(d){give('s3');const r0=rt;target=d;slow(()=>rt-r0>15?1:.05,d.g.position);aims=true;hint('Swipe left for Frost. The cold slows it down!',SHOW.swipe[3]);while(!(me.cd[3]>0)&&d.mad&&!me.down){fill(3);if(target!==d)target=d;yield 0}done();fast();since=0;yield 1},
    /* the first one that nobody kills: something isn't right about that smoke */
    *smoke(d){let p=d.g.position;still=deep=true;yield .55;look={o:d,k:lean_(p,.5)};hold=true;yield .5;say('That smoke … it isn’t part of it.',2.7);yield 2.6;say('What if it comes off?',1.9);yield 1.7;hold=false;look={o:d,k:.35};still=false;goal=p;
      /* it has to be right in front of her */let near=null;while(!me.down){/* there's another one lying there, and she went to that one */const o=lies();if(o&&o!==d&&gap(o.g.position,you)<gap(p,you)-.8){d=o;p=d.g.position;goal=p;look={o:d,k:.35};near=null}
        if(!d.stun||d.bye||gap(p,you)>16)break;/* somebody else goes for her: that first */if(unrest()){if(near!==null){near=null;look=null;done()}yield 0;continue}if(near===null)look={o:d,k:.35};/* close enough: the camera moves over, so a slash doesn't start on the thumbstick */look.k=gap(p,you)<6?flat()?.95:.58:.35;const n=gap(p,you)<(near?5.5:4)&&inView(d,170);if(n!==near){near=n;if(n)hint('Slash it off!',SHOW.slash(()=>d.stun?d:null));else hint('Go closer to it',SHOW.drag)}yield 0}done();look=null;if(!d.fear&&d.g.visible&&!d.stun){give('smoke');yield .4}},
    /* it looks at you, and it isn't a monster at all */
    *circle(d){deep=true;look={o:d,k:flat()?.9:.4};yield 1.6;let seen=0;if(d.offer&&!d.vow)hint('Draw a circle to make it your familiar. Or just let it go.',SHOW.circle(()=>d.offer&&!d.vow&&!unrest()?d:null));while(d.offer&&!d.vow){if(!unrest())seen+=D;yield 0}done();/* she was gone before she could read it: next time, then */if(d.vow||seen>4)give('circle');look=null;if(d.vow)while(d.vow&&!me.down)yield 0},
    /* the first time she comes to the square. Nobody tells her any of this, she just hears it */
    *square(){const a=folk_('baker'),b=folk_('priest');mutters=true;for(const[p,t]of[[a,'Two more days of flour, Father. Two!'],[b,'The hunter will burn it out in the morning.'],[a,'With a torch? In a mill full of flour?'],[b,'Have faith, my son.']]){for(let w=0;w<2.6&&!TALK.on();w+=D){if(!w)shout(p,t,2.4);yield 0}if(TALK.on()||gap(you,b)>16||unrest())break}},
    *read(){hint('Your familiars are in your grimoire',press(()=>book.hidden&&chart.hidden?mid('bookb'):null));for(let t=0;t<14&&book.hidden&&!unrest()&&!TALK.on();t+=D)yield 0;done();give('read')},
    /* the seamstress couldn't wait. She's coming up the road to see for herself */
    *visit(){deep=true;const p=lead('seamstress'),a=from({x:you.x+RT.x*2.2,z:you.z+RT.z*2.2},10,24,.2);put(p,a.x,a.z,way(a,you));p.idle=LINES.visit;for(let t=0;t<14&&gap(p,you)>3.2;t+=D){const l=gap(p,you),q={x:you.x+(p.x-you.x)/l*1.9,z:you.z+(p.z-you.z)/l*1.9};if(l>34)break;p.to={x:q.x,z:q.z,v:3.1};if(!p.said&&!unseen(p)){p.said=1;p.wave=1.5;shout(p,'Hello? Is somebody there?',2.2)}yield 0}p.said=0;p.to=null;
      yield*chat(p,LINES.visit(),true);p.idle=null;yield .2;shout(p,'The baker has to hear about this!',2.4);leaves(p,[a],2.5);yield 2;
      if(MILL.state()===4){say('She isn’t afraid of spiders any more. They’re all calming down.',4.5);chartFear()}}};
  function start(g,name){run=g;run.name_=name;wait=0}
  function later(dt){const w=unrest();war=w?war+dt:0;since+=dt;calm_=w||TALK.on()||emb||vowing()||me.down||trip||busy()?0:calm_+dt;if(run||trip||me.down||leaving||TALK.on())return;
    if(w){const d=target&&target.mad&&!target.stun?target:nearest(RANGE-1);if(!d||d.stun||me.cast>0||dg||emb)return;
      /* the very first one you're on your own with isn't quite as tough */
      if(no('smoke')&&first_!==d&&d.max>190){first_=d;d.hp=d.hp/d.max*190;d.max=190}
      /* first the ward, right when something is about to hit her. If she's too good at getting out of the way, then with the next thing that comes down anywhere. After that the cold, and the big one last */
      const fits=q=>gap(d.g.position,you)<RANGE-1.5&&inView(d)&&!teles.some(t=>t.dur-t.t<q);
      if(no('s2')){const t=war>1&&teles.find(t=>t.d.mad&&t.kind!=='o'&&t.dur-t.t<.42&&t.dur-t.t>.14&&(under(t)||war>6));if(t)start(L.ward(t))}
      else if(no('s3')){if(since>2.2&&me.cd[3]<=0&&fits(.5))start(L.frost(d))}
      else if(no('s1')&&since>2.6&&me.cd[1]<=0&&fits(.6))start(L.blast(d));return}
    if(room){if(no('home')){give('home');say(sv.mill?'Your new place. The cat was here first.':'Your new place. The cat was here first.'+(no('priest')?' And the priest is still waiting for you.':''),5)}else if(no('read')&&!no('book')&&calm_>2.5)start(L.read());return}
    const d=lies();if(d&&no('smoke'))return start(L.smoke(d));
    if(no('circle')){const o=stays();if(o)return start(L.circle(o))}
    if(MILL.state()===3&&calm_>1.6&&!MILL.looks&&gap(you,MILL.YARD)<24&&!demons.some(d=>d.chore)&&!crew.seamstress)return start(L.visit());
    /* it has come out again by itself, so now she knows how that goes */
    if(!no('hide')&&no('call')&&pet){give('call');calm_=0}
    if(no('read')&&!no('book')&&!no('call')&&calm_>3.5)return start(L.read());
    /* the mill still stands still */
    if(MILL.state()===0){const a=folk_('baker'),b=folk_('priest');if(no('priest')){if(TALK.heard(b)){give('priest');next_=.4;calm_=0;/* and off they go: the priest over to the fountain, the baker around the corner */a.t=b.t=0;TALK.forget(a)}else if(!mutters&&a.o&&b.o&&gap(you,b)<11&&gap(a,b)<4&&!unseen(a))start(L.square());return}
      /* he waits until the priest is far enough away. And whoever has walked off gets reminded, once */
      if(psst<3&&!TALK.cut(a)&&!TALK.heard(a)&&!a.path&&gap(you,a)<9&&(gap(a,b)>4.6||calm_>14)){if((next_-=dt)<=0){next_=9;psst++;a.wave=1.5;shout(a,'Psst! Apothecary!',2.4)}}
      else if(calm_>26&&gap(you,a)>16&&!TRAIL.mark&&psst<9){psst=9;say('The baker wanted to tell you something.',4.5);bakes()}return}
    /* and she still hasn't seen her own place */
    if(no('home')&&(no('book')||!no('read'))&&calm_>5&&MILL.state()>3&&!TRAIL.mark&&!asked){asked=true;say('You haven’t even seen your new place yet.',4.5);TRAIL.set(PORCH.x*RT.x+PORCH.z*RT.z,PORCH.x*F.x+PORCH.z*F.z,'your new place')}}

  return{/* they're saying something in passing */says:p=>!!sh&&sh.p===p,dbg:()=>({wait,war,calm_,since,still,deep,hold,sayT}),s,view,get wide(){return wide},get near(){return near_+kick*.05},get aside(){return aside},no,step,draw,ride,clock,say:say_,skip,oops,begin,give,stop:finish,quit:quit_,forget(){asked=mutters=false;psst=0;lose('s1','s2','s3','book','smoke','circle','hide','call','read','home','priest')},
    get on(){return on},get holds(){return hold||!!rides},get rides(){return!!rides},get part(){return part},get run(){return run},has,PARTS,crew,on_,get mine(){return mine},props,me:me_,get pace(){return pace},get slow(){return!!slowly},/* she's taking aim: no rolling out of the picture */get aims(){return aims&&!!slowly},/* the hint says it already, and the hand shows it */get tells(){return!!(tip_&&tip_.g&&tip_.g.ring)},get sunk(){return sunk<.004?0:sunk*190},get tip(){return tip_},
    /* no signs over a devil that lies there: the beginning has no use for them, and later she has to notice something first */
    get mute(){return on||still},
    /* something is going on that nobody should walk into */
    get quiet(){return on||deep},
    /* with the first picture. Nothing in the grimoire, nothing done yet: then it starts here */
    boot(){TRAIL.ready();if(sv.tut<99&&!on)begin(Math.min(sv.tut,PARTS.length-1),true);else{dress();next()}},next,
    /* nobody goes in before the farmer has shown her the way */
    locked(){if(!on||open_)return false;say('The farmer wanted to show you the way first.',2.6);return true},
    /* a tap goes to what the hint is about first, even if somebody else stands right behind it, and it doesn't have to be a perfect one */
    tap(x,y){const g=tip_&&tip_.g&&tip_.g.who;if(!g)return false;let b=null,bd=90;for(const[o,f]of g()){const p=o.g.position,[a,c]=onScreen(p.x,p.y+o.k.h*o.g.scale.x*.5,p.z),q=Math.hypot(x-a,y-c);if(q<bd){bd=q;b=f}}if(!b)return false;HUG.stop();b();return true},
    /* on a small phone the devil is often right above the thumbstick. A finger next to it draws, unless it's on the stick itself */
    draws(x,y){if(tip_&&tip_.g&&tip_.g.who)return Math.hypot(x-cx,y-cy)>T.R*1.15&&tip_.g.who().some(([o])=>{const p=o.g.position,[a,b]=onScreen(p.x,p.y+o.k.h*o.g.scale.x*.5,p.z);return Math.hypot(x-a,y-b)<64});const d=tip_&&tip_.g&&tip_.g.ring&&riteAt(x,y);if(!d)return false;const q=riteSpot(d);return Math.hypot(x-q.x,y-q.y)<q.R+60&&Math.hypot(x-cx,y-cy)>T.R*1.15},
    /* they are the one who wants to talk: then your thumb doesn't end it before it has begun */
    keeps(p){return!!lines&&p===talker},
    rolled(){rolls++},
    /* the map comes out when he gets to it */
    talk(p){},line(q){const H=crew.hunter;if(H&&H.gives&&H.hand)H.hand.visible=!!q.gives},
    /* her familiar has just slipped into her shadow */
    hid(){if(no('hide')){give('hide');say('Nobody may see it. It hides in your shadow while people are around.',5)}},
    /* nobody is hurt much in here, and nobody goes home beaten */
    get soft(){return on?.5:1},
    down(){if(!on)return false;const E=crew.farmer;if(E)shout(E,'Get up! It’s still there!',2.4);return true},
    up(){if(!on)return false;me.down=0;me.hp=me.mp=100;me.cd.fill(0);me.ward=0;me.inv=2.2;st.v=100;return true},
    wakes(d){if(on)for(const h of mine)if(h.d===d&&h.wakes)return h.wakes();return-1}}})();
