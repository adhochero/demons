/* ================= rooms: the church, and where people live =================
   Each of them is a room of its own, in the place where the room in her house is: only one of them is there at a time. Whoever is in there is put there by the story.
   ROOMS: how to make it, how it's lit, the door from outside (right, up, which way she pushes to get in, where she stands after), what's in the way, and where she comes in.
   out: where the door is from inside, and whether she walks down to it (1) or up to it (-1), and how far next to it still counts. a: which way she looks when she comes in
   NAVE is whichever one she's in, or for the story the church */
const NAVE=(()=>{
  const xz=(r,f)=>[RT.x*r+F.x*f,RT.z*r+F.z*f],R=.24;
  const rects=(p,r,l)=>{for(const[x0,x1,z0,z1]of l){const x=Math.max(x0,Math.min(x1,p.x)),z=Math.max(z0,Math.min(z1,p.z)),dx=p.x-x,dz=p.z-z,d=Math.hypot(dx,dz);if(d>=r)continue;if(d>1e-4){p.x=x+dx/d*r;p.z=z+dz/d*r}else{const o=[p.x-x0,x1-p.x,p.z-z0,z1-p.z],i=o.indexOf(Math.min(...o));if(i===0)p.x=x0-r;else if(i===1)p.x=x1+r;else if(i===2)p.z=z0-r;else p.z=z1+r}}},rings=(p,r,l)=>{for(const[x,z,q]of l){const dx=p.x-x,dz=p.z-z,d=Math.hypot(dx,dz)||1e-4;if(d<q+r){p.x=x+dx/d*(q+r);p.z=z+dz/d*(q+r)}}};
  /* a door: right and up, and which way the house looks (ur, uf: the way in) */
  const door_=(r,f,ur,uf,off=.9)=>({r,f,ur,uf,or:r-ur*off,of:f-uf*off,a:Math.atan2(-(RT.x*ur+F.x*uf),-(RT.z*ur+F.z*uf))});
  /* the door is where it is from outside, too: at the front. You don't see the front of a room, so there's a mat on the floor. She comes in over it, and goes out over it. way: where it lies */
  const mat_={start:c=>[c.way,c.ez-1.12],out:c=>[c.way,c.ez-.52,1,.56]};
  const ROOMS={
    church:{name:'Church',C:()=>STAGE().CH,make:S=>S.church(),light:S=>S.churchLight(),
      door:(()=>{const at=(u,v)=>{const[x,z]=art.fromChurch(u,v);return[x*RT.x+z*RT.z,x*F.x+z*F.z]},[r,f]=at(1.2,5.2),[or,of]=at(1.2,5.75);return{r,f,ur:.707,uf:.707,or,of,a:0}})(),
      floor:(x,z,c)=>c.y+(z<-.96?.34:z<-.60?.17:0),start:c=>[c.cx,5.95],out:c=>[c.cx,5.9],
      bump(p,r,c){const l=[[c.cx-1.04,c.cx+1.04,c.az-.42,c.az+.42],[-3.6,-2.66,-2.45,.42],[2.05,4.05,-3,-2.12],[1.80,3.00,-1.64,-1.08]];for(let i=0;i<4;i++)for(const s of[-1,1]){const a=c.cx+s*.86,e=c.cx+s*3.55,z=1.55+i*1.22;l.push([Math.min(a,e)-.05,Math.max(a,e)+.05,z-.28,z+.30])}for(let k=0;k<2;k++){rects(p,r,l);rings(p,r,[[c.px,c.pz,.72],[3.45,.35,.44],[c.game.x,c.game.z,.46],...c.stools.map(([x,z])=>[x,z,.18])]);p.x=Math.max(c.wx+.12+r,Math.min(c.ex-.05-r,p.x));p.z=Math.max(c.wz+.14+r,Math.min(c.ez-.10-r,p.z))}}},
    sew:{name:'The seamstress',C:()=>STAGE().SEW,make:S=>S.sewing(),light:S=>S.sewLight(),door:door_(-16.55,18.1,.707,.707,.75),floor:(x,z,c)=>c.y,...mat_,
      bump(p,r,c){for(let k=0;k<2;k++){rects(p,r,[[.95,2.62,c.wz,c.wz+1.06],[c.wx,c.wx+.50,-1.4,.3],[c.wx,c.wx+1.06,.50,2.6]]);rings(p,r,[[.36,c.wz+.46,.24],[1.62,c.wz+1.50,.20],[-1.10,c.wz+.34,.18],[2.58,-.95,.16],[2.55,1.35,.16],[2.35,2.45,.16],[-1.25,2.50,.16],[-1.42,.10,.16],[c.wx+.24,-1.50,.16]]);p.x=Math.max(c.wx+.10+r,Math.min(c.ex-.05-r,p.x));p.z=Math.max(c.wz+.14+r,Math.min(c.ez-.08-r,p.z))}}},
    inn:{name:'The inn',C:()=>STAGE().INN,make:S=>S.tavern(),light:S=>S.tavernLight(),door:door_(4.47,10.49,.707,.707,.75),floor:(x,z,c)=>c.y,...mat_,
      bump(p,r,c){const[a,b]=c.at;for(let k=0;k<2;k++){rects(p,r,[[1.84,c.ex,c.wz,-1.26],[c.wx,-2.60,c.wz,2.16]]);rings(p,r,[[a,b,.58],[a-.84,b+.30,.20],[a+.10,b-.88,.20],[2.35,.30,.56],[1.55,2.05,.56],[-.95,2.12,.52],[-1.94,c.wz+.30,.14]]);p.x=Math.max(c.wx+.10+r,Math.min(c.ex-.05-r,p.x));p.z=Math.max(c.wz+.14+r,Math.min(c.ez-.08-r,p.z))}}}};
  /* the story leads her in and out of this one, there's no way in by herself */
  ROOMS.hut={name:'The gravedigger',C:()=>STAGE().HUTR,make:S=>S.hutRoom(),light:S=>S.hutLight(),door:door_(-37.75,-54.70,.707,.707,.95),shut:1,floor:(x,z,c)=>c.y,...mat_,
    bump(p,r,c){for(let k=0;k<2;k++){rects(p,r,[[c.wx,-1.26,-.42,1.78],[c.candle[0]-.46,c.candle[0]+.46,c.wz,c.candle[2]+.32]]);rings(p,r,[[1.30,-.38,.21],[-.50,c.wz+.34,.12]]);p.x=Math.max(c.wx+.10+r,Math.min(c.ex-.05-r,p.x));p.z=Math.max(c.wz+.14+r,Math.min(c.ez-.08-r,p.z))}}};
  /* the inn in the evening. She's led in there, too */
  ROOMS.feast={...ROOMS.inn,make:S=>S.tavern({eve:1}),shut:1};
  const made={};let on=null,was=null,lit=null;
  const room_=k=>{const q=ROOMS[k];if(!made[k]){const S=STAGE();made[k]={b:S.batch(()=>q.make(S)),air:q.light(S)};made[k].b.show(false)}return made[k]};
  function make(k='church'){room_(k)}
  /* only what you see */
  function show(v,k=on||'church'){if(v)make(k);for(const n in made)made[n].b.show(v&&n===k);const u=art.U.tAir;if(v){if(!lit)was=u.value;lit=k;u.value=made[k].air;coven.home.visible=false}else if(lit){u.value=coven.air();lit=null}}
  const now_=()=>ROOMS[on||'church'],C=()=>now_().C(),floor=(x,z)=>now_().floor(x,z,C()),bump=(p,r=R)=>now_().bump(p,r,C());
  function enter(k='church',x,z,a=ROOMS[k].a===undefined?Math.PI:ROOMS[k].a){calm();empty();fearT=0;fearStep(0);if(pet&&sv.ch<12)SHADE.hide(true);for(const p of TOWN.folk)if(p.o)p.o.g.visible=false;on=k;room=true;up=0;const c=C(),q=now_().start(c);for(const o of guests)o.g.visible=false;guests.length=0;art.goIn(true);show(true);arrive(x===undefined?q[0]:x,z===undefined?q[1]:z,a)}
  function off(){if(!on)return;on=null;show(false)}
  /* she has just come out: for the first few steps only a push right at the door takes her back in, so she can go anywhere from there */
  let fresh=null;
  function leave(){const d=now_().door;const[x,z]=xz(d.or,d.of);goOut(x,z,d.a);fresh=[x,z]}
  /* up to the door and pushing on */
  function door(wx,wz){const p=P.position;if(on){const q=now_(),[x,z,d=1,w=1]=q.out(C());if((p.z-z)*d>-.05&&Math.abs(p.x-x)<w&&wz*d>.5){SND.play('door',{r:.8});travel(leave)}return true}
    if(fresh&&Math.hypot(p.x-fresh[0],p.z-fresh[1])>2.4)fresh=null;const need=fresh?.88:.5;
    for(const k in ROOMS){const d=ROOMS[k].door;if(!d||ROOMS[k].shut)continue;const[x,z]=xz(d.r,d.f),[ux,uz]=xz(d.ur,d.uf);if(Math.hypot(p.x-x,p.z-z)<.85&&wx*ux+wz*uz>need){if(k==='church'?TUTOR.church():TUTOR.tale.opens(k)){SND.play('door',{r:.8});travel(()=>{enter(k);TUTOR.inside(k)})}return true}}return false}
  return{ROOMS,door_,DOOR:ROOMS.church.door,get outside(){const d=now_().door,[x,z]=xz(d.or,d.of);return{x,z}},make,show,floor,bump,enter,off,leave,door,get C(){return C()},get in(){return!!on},get kind(){return on},get name(){return on?now_().name:''}}})();

/* ---------- movement ---------- */
/* k is the share it closes in 1/60 s. Closes the same distance in the same time at any frame rate */
const share=(k,dt)=>1-Math.pow(1-k,dt*60);
const vel=new THREE.Vector3();let rollX=0,rollZ=0,yaw=0,phase=0,dg=null,cool=0,dustT=0,lean=0;
const camT=new THREE.Vector3(),fcam={o:null,t:0,x:0,z:0,big:null};let zoom=0,now2=0,running=false;
/* stamina: it never blocks anything. Empty just means a slower run; any use restarts the wait before it refills */
const st={v:100,wait:0,slop:0};
function spend(n){if(SIPS.on('wind'))return;st.v=Math.max(0,st.v-n);st.wait=st.v>0?0:T.rwait}
