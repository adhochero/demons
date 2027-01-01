/* ================= the evening, and the night =================
   One light for everything out there: how dark, which colour. A few small lights shine through it: her own, a lantern, torches. EVE.to(k, night) goes there by itself, k from 0 to 1 */
const EVE=(()=>{
  const u=art.U.uEve.value,l=art.U.uGlim.value,DUSK=[1.02,.66,.56],NIGHT=[.34,.36,.70];let k=0,n=0,kt=0,nt=0,v=.25,fire=null;const own=[];
  function step(dt){const e=dt*v;k+=lim_(kt-k,-e,e);n+=lim_(nt-n,-e,e);const q=k*k*(3-2*k);u.set(lerp(DUSK[0],NIGHT[0],n),lerp(DUSK[1],NIGHT[1],n),lerp(DUSK[2],NIGHT[2],n),q*lerp(.86,1,n));
    /* a little light goes with her, or nobody would find her */
    const p=P.position;l[0].set(p.x,p.z,4.6,q*lerp(.10,.42,n));for(let i=0;i<3;i++){const o=own[i]||(i===2?fire:null);if(o){const f=1+.07*Math.sin(now2*11+i*2)+.05*Math.sin(now2*17.3+i);l[i+1].set(o.x,o.z,o.R||4,q*(o.k||1)*f)}else l[i+1].w=0}}
  const lim_=(v,a,b)=>v<a?a:v>b?b:v;
  return{step,/* the hunter's fire has a light of its own */get fire(){return fire},set fire(o){fire=o},to(a,b=0,s=.25){kt=a;nt=b;v=s},now(a,b=0){k=kt=a;n=nt=b},lights(a){own.length=0;own.push(...a)},get k(){return k},get night(){return n}}})();

/* ================= what the camera shows =================
   In a scene it leaves the witch and looks at whatever matters. It goes over there by itself, or it's simply there (cut), while the screen is dark.
   x, y, z: what it looks at, k: how far away, 1 is as far as ever, v: how quickly it goes, hero: whatever may never be hidden behind a wall */
const SCENE=(()=>{
  const s={on:false,w:0,x:0,y:0,z:0,k:1,tx:0,ty:0,tz:0,tk:1,v:2.6,hero:null,open:2},p=new THREE.Vector3();
  return{s,get on(){return s.on},get busy(){return s.on||s.w>.03},
    shot(o){const c=camT;if(!s.on&&s.w<.03){s.x=c.x;s.y=c.y;s.z=c.z;s.k=1}s.on=true;s.tx=o.x;s.tz=o.z;s.ty=o.y===undefined?ground(o.x,o.z):o.y;s.tk=o.k||1;s.v=o.v||2.6;s.hero=o.hero||null;s.open=o.open||2;s.w=1;if(o.cut){s.x=s.tx;s.y=s.ty;s.z=s.tz;s.k=s.tk}},
    /* right and up from the village square */
    at(r,f,k=1,o={}){const[x,z]=[RT.x*r+F.x*f,RT.z*r+F.z*f];this.shot({x,z,k,...o})},
    free(cut){s.on=false;s.hero=null;if(cut)s.w=0},
    look(dt,c,far){if(s.on){const e=1-Math.exp(-s.v*dt);s.x+=(s.tx-s.x)*e;s.y+=(s.ty-s.y)*e;s.z+=(s.tz-s.z)*e;s.k+=(s.tk-s.k)*e;p.set(s.x,s.y,s.z);return[p,DIST*s.k]}
      if(s.w>0){s.w=s.w>.004?s.w*Math.exp(-3.2*dt):0;const w=s.w*s.w*(3-2*s.w);p.set(c.x+(s.x-c.x)*w,c.y+(s.y-c.y)*w,c.z+(s.z-c.z)*w);return[p,far+(DIST*s.k-far)*w]}p.copy(c);return[p,far]}}})();


/* ================= day and night =================
   There is no clock, and nobody can switch it, not even she can. Once what a day is about is done it slowly gets dark (fall): people walk home, one after the other, and the last ones are inside before it's night.
   And it stays night until what the night is about is done and she goes to bed (rise).
   sv.hour: 0 day, 1 it's getting dark, 2 night. sv.day: which day it is. done: may she go to bed */
const DAY=(()=>{
  const LONG=38;let t=0,then=null,stay=null;
  const look=(k,n,v)=>EVE.to(k,n,v);
  /* it gets dark. s: how long that takes. f: what happens once it is. wait: as long as that's true the sun is still just going down */
  function fall(s=LONG,f=null,wait=null){then=f||then;stay=wait||stay;if(sv.hour)return;sv.hour=1;keep();t=s;look(1,0,1/(Math.min(s,LONG)*.55));TOWN.home()}
  function night_(){sv.hour=2;keep();look(1,.86,.05);turn_();const f=then;then=null;if(f)f()}
  /* a new day. The screen is dark when this happens */
  function rise(){stay=null;sv.hour=0;sv.day=(sv.day||0)+1;keep();t=0;then=null;EVE.now(0);turn_();TOWN.morning()}
  /* the way it is right now: after a reload, or when a scene has changed the light */
  function back(){if(sv.hour===2)EVE.now(1,.86);else if(sv.hour===1){EVE.now(1,.1);t=Math.max(t,6)}else EVE.now(0)}
  function soft(){if(sv.hour===2)look(1,.86,.12);else if(sv.hour===1)look(1,Math.max(0,.86*(1-t/12)),.12);else look(0,0,.06)}
  function step(dt){if(sv.hour!==1||trip)return;if(stay){if(stay()){if(t>LONG*.5)t-=dt;return}stay=null}t-=dt;if(t<LONG*.45&&t+dt>=LONG*.45)look(1,.86,1/Math.max(4,LONG*.45));if(t<=0)night_()}
  return{fall,rise,back,soft,step,/* somebody is where it only goes on at night, or at dusk */hurry(s=4){if(sv.hour===1)t=Math.min(t,s)},waits(f){stay=f},/* the sun is low already */glow(){if(sv.hour===1)look(1,0,.14)},get night(){return sv.hour===2},get dusk(){return sv.hour===1},get day(){return!sv.hour},/* for tests */to(n){if(n===2){sv.hour=1;t=0;night_();EVE.now(1,.86);TOWN.home(true)}else if(!n)rise();else fall()}}})();
/* some get sick again, others are well for a while. See SICK */
function turn_(){if(typeof haunts==='undefined')return;WILD_.turn()}
