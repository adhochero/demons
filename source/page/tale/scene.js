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

/* ================= the church, from the inside =================
   A room of its own, in the place where the coven's room is: only one of them is there. IN: where she comes in, OUT: where she stands in front of the door after.
   Whoever is in there is put there by the story. Otherwise it's empty */
const NAVE=(()=>{
  let b=null,two=null,air=null,was=null,on=false,seen=false;const xz=(r,f)=>[RT.x*r+F.x*f,RT.z*r+F.z*f],/* the door, which way she pushes to get in, and where she stands when she comes out again */DOOR={r:29.05,f:17.05,ur:.707,uf:.707,or:28.05,of:16.05,a:0},outside={x:RT.x*28+F.x*16,z:RT.z*28+F.z*16},R=.24;
  function make(){if(b)return;const S=STAGE();b=S.batch(()=>S.church());two=S.batch(()=>{const[x,h,z]=S.spots[1];return S.stands(x,h,z,.55,1.02)});b.show(false);two.show(false);air=S.churchLight()}
  /* only what you see. also: the second candlestick is there, too */
  function show(v,also=false){if(v)make();if(!b)return;b.show(v);two.show(v&&also);const u=art.U.tAir;if(v&&u.value!==air){was=u.value;u.value=air}else if(!v&&was)u.value=was;if(v)coven.home.visible=false}
  const C=()=>STAGE().CH;
  function floor(x,z){return C().y+(z<-.96?.34:z<-.60?.17:0)}
  /* walls, and whatever stands around */
  function bump(p,r=R){const c=C(),rect=(x0,x1,z0,z1)=>{const x=Math.max(x0,Math.min(x1,p.x)),z=Math.max(z0,Math.min(z1,p.z)),dx=p.x-x,dz=p.z-z,d=Math.hypot(dx,dz);if(d>=r)return;if(d>1e-4){p.x=x+dx/d*r;p.z=z+dz/d*r}else{const o=[p.x-x0,x1-p.x,p.z-z0,z1-p.z],i=o.indexOf(Math.min(...o));if(i===0)p.x=x0-r;else if(i===1)p.x=x1+r;else if(i===2)p.z=z0-r;else p.z=z1+r}},ring=(x,z,q)=>{const dx=p.x-x,dz=p.z-z,d=Math.hypot(dx,dz)||1e-4;if(d<q+r){p.x=x+dx/d*(q+r);p.z=z+dz/d*(q+r)}};
    for(let k=0;k<2;k++){for(let i=0;i<4;i++)for(const s of[-1,1]){const a=c.cx+s*.86,e=c.cx+s*3.55,z=1.55+i*1.22;rect(Math.min(a,e)-.05,Math.max(a,e)+.05,z-.28,z+.30)}
      rect(c.cx-1.04,c.cx+1.04,c.az-.42,c.az+.42);ring(c.px,c.pz,.72);rect(-3.6,-2.66,-2.45,.42);ring(3.45,.35,.44);rect(2.75,3.95,-2.55,-1.95);
      p.x=Math.max(c.wx+.12+r,Math.min(c.ex-.05-r,p.x));p.z=Math.max(c.wz+.14+r,Math.min(c.ez-.10-r,p.z))}}
  function enter(x,z,a=Math.PI){const c=C();calm();empty();fearT=0;fearStep(0);if(pet&&sv.ch<12)SHADE.hide(true);for(const p of TOWN.folk)if(p.o)p.o.g.visible=false;on=room=true;up=0;for(const o of guests)o.g.visible=false;guests.length=0;art.goIn(true);show(true);arrive(x===undefined?c.cx:x,z===undefined?5.95:z,a)}
  function off(){if(!on)return;on=false;show(false)}
  function leave(){const[x,z]=xz(DOOR.or,DOOR.of);goOut(x,z,DOOR.a)}
  /* up to the door and pushing on */
  function door(wx,wz){const p=P.position;if(on){if(p.z>5.9&&Math.abs(p.x-C().cx)<1&&wz>.5){travel(leave);return true}return true}
    const[x,z]=xz(DOOR.r,DOOR.f),[ux,uz]=xz(DOOR.ur,DOOR.uf);if(Math.hypot(p.x-x,p.z-z)<.85&&wx*ux+wz*uz>.5){if(TUTOR.church())travel(()=>{enter();TUTOR.inside()});return true}return false}
  return{DOOR,outside,make,show,floor,bump,enter,off,leave,door,get C(){return C()},get in(){return on},step(dt){}}})();
