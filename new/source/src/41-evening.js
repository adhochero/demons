/* ================= the evening, and the night =================
   One light for everything out there: how dark, which colour. A few small lights shine through it: her own, a lantern, torches. EVE.to(k, night) goes there by itself, k from 0 to 1 */
const EVE=(()=>{
  const u=art.U.uEve.value,l=art.U.uGlim.value,DUSK=[1.02,.66,.56],NIGHT=[.34,.36,.70];DEEP=[.085,.085,.205];/* every light is out, and only hers is left */let deep=0,deepT=0;let k=0,n=0,kt=0,nt=0,v=.25,fire=null;/* the church window */let church=null;/* the lantern next to her door */let hook=null;const own=[];
  function step(dt){const e=dt*v;k+=lim_(kt-k,-e,e);n+=lim_(nt-n,-e,e);const q=k*k*(3-2*k);deep+=lim_(deepT-deep,-dt*.9,dt*.9);const X=i=>lerp(lerp(DUSK[i],NIGHT[i],n),DEEP[i],deep);u.set(X(0),X(1),X(2),q*lerp(.86,1,n));
    /* a little light goes with her, or nobody would find her */
    const p=P.position;const c=LAMP.k;l[0].set(p.x,p.z,4.6+2.4*c,q*lerp(.10+.45*c,.42+.50*c,n));for(let i=0;i<3;i++){const o=own[i]||(i===2?fire||church:i===1?hook:null);if(o){const f=1+.07*Math.sin(now2*11+i*2)+.05*Math.sin(now2*17.3+i);l[i+1].set(o.x,o.z,o.R||4,q*(o.k||1)*f)}else l[i+1].w=0}}
  const lim_=(v,a,b)=>v<a?a:v>b?b:v;
  return{step,deep(v,now){deepT=v;if(now)deep=v},/* the hunter's fire has a light of its own */get fire(){return fire},set fire(o){fire=o},get hook(){return hook},set hook(o){hook=o},get church(){return church},set church(o){church=o},to(a,b=0,s=.25){kt=a;nt=b;v=s},now(a,b=0){k=kt=a;n=nt=b},lights(a){own.length=0;own.push(...a)},get k(){return k},get night(){return n}}})();

/* ================= what the camera shows =================
   In a scene it leaves the witch and looks at whatever matters. It goes over there by itself, or it's simply there (cut), while the screen is dark.
   x, y, z: what it looks at, k: how far away, 1 is as far as ever, v: how quickly it goes, hero: whatever may never be hidden behind a wall.
   on: who it's about, one or a few of them. Then they're in the middle of the picture, wherever they go. dr, df: a bit to the right, a bit further up.
   While somebody is talking the paper covers the lower part of the screen. So everything moves up, into the middle of what's left */
const SCENE=(()=>{
  const s={on:false,w:0,x:0,y:0,z:0,k:1,tx:0,ty:0,tz:0,tk:1,v:2.6,hero:null,open:2,who:null,dr:0,df:0,lift:0},p=new THREE.Vector3(),up=new THREE.Vector3();let paper=0,seen=0,keep_=0;
  /* the middle of everybody it's about */
  const mid=()=>{let n=0,x=0,y=0,z=0;for(const q of s.who){const g=q.g?q.g.position:q.o&&q.o.g?{x:q.x,y:q.o.g.position.y,z:q.z}:q;if(!(g.x<9e3))continue;n++;x+=g.x;z+=g.z;y+=(g.y===undefined?ground(g.x,g.z):g.y)+(q.k&&q.k.h?q.k.h*.5:q.up===undefined?.85:q.up)}if(!n)return;s.tx=x/n+RT.x*s.dr+F.x*s.df;s.tz=z/n+RT.z*s.dr+F.z*s.df;s.ty=y/n-.6};
  function lifts(dt){if((seen-=dt)<0){seen=.15;const t=TALK.talks()?$('talk').getBoundingClientRect().top:ch;paper=Math.max(0,Math.min(ch*.6,ch-t))}const to=paper>40?paper*.36:0;keep_=to?2.6:keep_-dt;if(to||keep_<0)s.lift+=(to-s.lift)*(1-Math.exp(-(to>s.lift?3.2:1.3)*dt))}
  return{s,get on(){return s.on},get busy(){return s.on||s.w>.03},
    shot(o){const c=camT;if(!s.on&&s.w<.03){s.x=c.x;s.y=c.y;s.z=c.z;s.k=1}s.on=true;s.tx=o.x;s.tz=o.z;s.ty=o.y===undefined?ground(o.x,o.z):o.y;s.tk=o.k||1;s.v=o.v||2.6;s.hero=o.hero||null;s.open=o.open||2;s.w=1;s.who=o.on||null;s.dr=o.dr||0;s.df=o.df||0;if(s.who)mid();if(o.cut){if(!TALK.talks())s.lift=0;s.x=s.tx;s.y=s.ty;s.z=s.tz;s.k=s.tk}},
    /* right and up from the village square */
    at(r,f,k=1,o={}){const[x,z]=[RT.x*r+F.x*f,RT.z*r+F.z*f];this.shot({x,z,k,...o})},
    /* on whoever it's about */
    about(who,k=1,o={}){const on=Array.isArray(who)?who:[who];this.shot({x:0,z:0,y:0,k,...o,on})},
    free(cut){s.on=false;s.hero=null;s.who=null;if(cut){s.w=0;s.lift=0}},
    look(dt,c,far){lifts(dt);if(s.on){if(s.who)mid();const e=1-Math.exp(-s.v*dt);s.x+=(s.tx-s.x)*e;s.y+=(s.ty-s.y)*e;s.z+=(s.tz-s.z)*e;s.k+=(s.tk-s.k)*e;p.set(s.x,s.y,s.z);if(s.lift>.5)p.addScaledVector(up.set(0,1,0).applyQuaternion(cam.quaternion),-s.lift*2*DIST*s.k*Math.tan(cam.fov*Math.PI/360)/ch);return[p,DIST*s.k]}
      if(s.w>0){s.w=s.w>.004?s.w*Math.exp(-3.2*dt):0;const w=s.w*s.w*(3-2*s.w);p.set(c.x+(s.x-c.x)*w,c.y+(s.y-c.y)*w,c.z+(s.z-c.z)*w);if(s.lift>.5)p.addScaledVector(up.set(0,1,0).applyQuaternion(cam.quaternion),-s.lift*w*2*DIST*s.k*Math.tan(cam.fov*Math.PI/360)/ch);return[p,far+(DIST*s.k-far)*w]}p.copy(c);return[p,far]}}})();


/* ================= day and night =================
   There is no clock, and nobody can switch it, not even she can. Every day has its list. Once all of that is done it slowly gets dark (fall): people say good night and walk home. If she goes home as well the sun goes down behind her big window (sets). If she stays outside it gets dark around her as soon as they're all in (falls). It stays night until what the night is about is done and she goes to bed (rise).
   sv.hour: 0 day, 1 evening, 2 night. sv.day: which day it is. g: the same for the light in her house, with everything in between, and where it's going */
const DAY=(()=>{
  const DUSK=20;let g=0,to_=0,v=1;
  const look=(k,n,v)=>EVE.to(k,n,v),glass=(t,s)=>{to_=t;if(s)v=Math.abs(t-g)/s;else coven.light(g=t)};
  function fall(){if(sv.hour)return;sv.hour=1;keep();look(1,0,1/DUSK);TOWN.home();/* she's home already */if(room)glass(1,7)}
  /* she has been inside for so long that it's evening already when she comes out */
  function late(){if(sv.hour)return;sv.hour=1;keep();EVE.now(1,0);TOWN.home();glass(1,5)}
  /* s: how long the sun takes. It counts as night from here on, even if the page is closed in the middle of it */
  function sets(s){if(sv.hour!==1)return;sv.hour=2;keep();glass(2,s);EVE.now(1,.86);turn_();TOWN.home(true)}
  /* the same out there, where she can see it: s seconds, and then it's night all around her */
  function falls(s){if(sv.hour!==1)return;sv.hour=2;keep();glass(2);EVE.to(1,.86,1/s);turn_();TOWN.home(true)}
  /* a new day. She's in bed when this happens */
  function rise(s){sv.hour=0;sv.day=(sv.day||0)+1;sv.today=[];TUTOR.tale.wakesUp();keep();glass(0,s);EVE.now(0);turn_();TOWN.morning()}
  /* the same while she's outside: it gets light all around her. s: how long that takes */
  function dawn(s){sv.hour=0;sv.day=(sv.day||0)+1;sv.today=[];keep();glass(0);EVE.to(0,0,1/s);turn_();TOWN.morning()}
  /* the way it is right now: after a reload, when a scene has changed the light, or when she comes home */
  function back(){glass(sv.hour);if(sv.hour)EVE.now(1,sv.hour>1?.86:0);else EVE.now(0)}
  function soft(){if(sv.hour)look(1,sv.hour>1?.86:0,.12);else look(0,0,.06)}
  /* only the light in there, for a scene. back() brings the real one */
  function show(t,s){glass(t,s)}
  function step(dt){if(g===to_)return;g=g<to_?Math.min(to_,g+v*dt):Math.max(to_,g-v*dt);coven.light(g)}
  return{fall,late,sets,falls,rise,dawn,back,soft,show,step,inside(){glass(sv.hour)},get glass(){return g},get night(){return sv.hour===2},get dusk(){return sv.hour===1},get day(){return!sv.hour},/* for tests */to(n){if(n===2){sv.hour=1;sets();EVE.now(1,.86)}else if(!n)rise();else fall()}}})();
/* some get sick again, others are well for a while. See SICK */
function turn_(){if(typeof haunts==='undefined')return;WILD_.turn()}
