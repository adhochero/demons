/* ================= the mill =================
   One Spider has had too much of other people's fear and wrapped up the whole mill. The seamstress saw it, and in the morning the hunter wants to burn it out, with a torch, in a mill full of flour.
   Nobody asks the new apothecary to do anything about it. She hears of it, from whoever she talks to, and goes there before he does. What they say about it is in LINES. She doesn't have to have heard of it, either.
   sv.mill: 0 it's none of her business, 1 she's on her way there, 2 the Spider is itself again and cleans up, 3 the witch has the silk, 4 it's a scarf, and the seamstress has stopped being afraid of spiders.
   Below 2 the wheel stands still. From 2 on nothing can go wrong any more: if she walks off in the middle of it, she still gets the silk */
const MILL=(()=>{
  const S=Math.sin,C=Math.cos,lim=(v,a,b)=>v<a?a:v>b?b:v,ease=u=>{u=lim(u,0,1);return u*u*(3-2*u)},xz=(r,f)=>[RT.x*r+F.x*f,RT.z*r+F.z*f],spot=(r,f)=>{const[x,z]=xz(r,f);return{x,z}};
  /* where it rages, where it stands to clean up, what the camera shows meanwhile and when the wheel gets going, and the Spider's own home, a little further on */
  const DEN=[-48.2,82],LAIR=spot(-48.2,82),CORNER=spot(-49.5,81.2),SHOW=spot(-51.6,81.2),WHEEL=spot(-53.4,81.7),hub=spot(-54.4,82.6),YARD=spot(-46,81),home=packs.find(g=>g.kinds[0]==='spider'&&Math.hypot(g.x-YARD.x,g.z-YARD.z)<26);
  /* k: how far the camera has moved over, x, z: by how much */
  const s={k:0,x:0,z:0},V=new THREE.Vector3(),Q=new THREE.Vector3();
  let M=null,who=null,ball=null,strand=null,size=0,v=0,held=true,burst=0,push=0,pull=null,hops=[],fly=null,note=0,watch=0,reach=3.6,clock=0,left=false,seen=false,look=null;
  const state=()=>sv.mill||0,set=n=>{sv.mill=n;keep()};
  const den=g=>g===home&&state()<2?DEN:null;
  function build(){if(M)return;M=art.millk();ball=art.silk();strand=art.strand();scene.add(ball,strand);ball.visible=strand.visible=false}
  /* is it this one */
  const mine=d=>d===who;
  function calmed(d){if(d.kind==='spider'&&state()<2&&d.mind&&d.mind.h.g===home){who=d;d.chore=1;set(2)}}
  /* its hands, above its head */
  const hands=d=>{const p=d.g.position,y=d.g.rotation.y;return V.set(p.x+S(y)*.52,p.y+d.k.h*.95+d.b.position.y,p.z+C(y)*.52)};
  function reel(i){const m=M.webs[i];pull={m,t:0,T:i?.62:.95,a:(i%2?-1:1)*(i?1.6:2.6)};for(const j of i===0?[0,1]:i===1?[2]:[])hops.push({m:M.sacks[j],t:-.12-j*.16})}
  function give(){if(!ball.visible)return;fly={t:0,x:ball.position.x,y:ball.position.y,z:ball.position.z}}
  /* the silk is hers. later: a moment afterwards it's said where to take it */
  function got(){fly=null;ball.visible=false;if(state()===2){set(3);note=9;left=false;say('The Spider gives you a ball of silk.',3);const p=P.position;art.spark(p.x,p.y+.9,p.z,0xd9c8ff,9,2.2,.06)}}
  /* she's gone, or it is: everything is the way it would have been in the end */
  function finish(){who=null;watch=0;pull=null;hops.length=0;fly=null;if(ball)ball.visible=strand.visible=false;if(state()===2){set(3);note=9;left=true}}
  function step(dt){
    if(who&&(!who.chore||who.dead||!who.mind))finish();
    if(note>0&&!room&&!trip&&!me.down&&!unrest()&&!TUTOR.quiet&&!emb&&!vowing()&&(note-=dt)<=0){note=0;if(state()===3){say(left?'The Spider left you a ball of silk. The seamstress should see it.':'The seamstress should see this silk.',4.5);left=false;TRAIL.set(-.6,-10,'the seamstress')}}
    if(!M)return;const p=P.position,near=!room&&Math.hypot(p.x-YARD.x,p.z-YARD.z)<46;M.g.visible=near;
    /* the first time she comes into the yard she stops, and the camera shows what has happened to the mill */
    if(!seen&&state()<2&&near&&!unrest()&&!target&&!emb&&!dg&&!me.down&&!trip&&Math.hypot(p.x-LAIR.x,p.z-LAIR.z)<12.5){seen=true;if(!state())set(1);look={t:0,hold:true};say('Webs everywhere. No wonder it stopped.',3.4)}
    if(look&&((look.t+=dt)>3||unrest()||me.down||trip||room))look=null;
    /* the camera: while the Spider cleans up it goes over there, too, unless she walks around, then she stays in the picture. And it comes back together with the Spider */
    const at=watch===2&&who?who.g.position:null,on=who&&!held?WHEEL:SHOW,x=at?(at.x-p.x)*.6:on.x-p.x,z=at?(at.z-p.z)*.6:on.z-p.z,l=Math.hypot(x,z)||1,k=room||target||unrest()?0:look||who&&watch&&l<17?1:0;s.k+=(k-s.k)*(1-Math.exp(-2.6*dt));if(s.k<.002)s.k=0;reach+=((look||who&&Math.hypot(vel.x,vel.z)<.5?18:3.6)-reach)*(1-Math.exp(-3*dt));const w=Math.min(1,reach/l)*s.k;s.x=x*w;s.z=z*w;
    /* she watches it */
    {const o=look?hub:who&&watch&&!emb&&!dg&&Math.hypot(vel.x,vel.z)<.3?who.g.position:null;if(o)yaw=turn(yaw,Math.atan2(o.x-p.x,o.z-p.z),1-Math.exp(-5*dt))}
    if(!near){if(who)finish();ball.visible=strand.visible=false;return}
    const done=state()>=2;if(!who||!done){M.webs.forEach(m=>{m.visible=!done;m.scale.setScalar(1);m.rotation.z=0;m.position.set(...m.userData.at)});M.sacks.forEach(m=>{m.visible=done;m.position.set(...m.userData.to)})}
    /* while the webs hold the wheel, the water pushes against it and it strains a little. The moment the last one is off it breaks loose, faster than it should at first, and then turns with the river */
    const stuck=!done||M.webs[0].visible;if(held&&!stuck&&who){burst=1;const o=Q.set(-.4+1.1,-.4,3.4);M.g.localToWorld(o);for(let j=0;j<7;j++)puff(o.x+S(j*2.1)*.5,o.z+C(j*2.1)*.5,S(j*2.1)*1.6,C(j*2.1)*1.6);art.spark(o.x,.2,o.z,0xe9f8f6,14,3.2,.07)}held=stuck;
    burst*=Math.exp(-.55*dt);v+=((stuck?0:.62+burst*1.05)-v)*(1-Math.exp(-(stuck?6:2.4)*dt));const w0=push;push=stuck?(S(clock*1.35)*.6+S(clock*2.6+1)*.4)*.016:push*Math.exp(-4*dt);clock+=dt;M.wheel.rotation.z=(M.wheel.rotation.z+v*dt+push-w0)%6.2832;
    const wet=Math.min(1,v/.55);M.foam.visible=wet>.04;if(wet>.04)M.foam.scale.set(.5+.5*wet,wet,.5+.5*wet);
    /* a web comes off and flies into its hands, and the ball gets bigger */
    if(who&&size>0){hands(who);if(!fly){ball.visible=true;ball.position.copy(V);ball.rotation.y+=dt*(pull?7:.8);const c=ball.scale.x;ball.scale.setScalar(c+(size-c)*(1-Math.exp(-8*dt)))}}
    strand.visible=false;
    if(pull){const q=pull,m=q.m,A=m.userData.at;q.t+=dt;const u=Math.min(1,q.t/q.T),e=u*u*(1.6-.6*u);Q.copy(V);M.g.worldToLocal(Q);m.position.set(lerp(A[0],Q.x,e),lerp(A[1],Q.y,e)+S(e*Math.PI)*.5,lerp(A[2],Q.z,e));m.scale.setScalar(1-.95*e);m.rotation.z=q.a*e*e;
      const o=m.position.clone();M.g.localToWorld(o);strand.visible=true;strand.position.copy(V);strand.lookAt(o);strand.scale.set(1,1,Math.max(.01,V.distanceTo(o)));
      if(dice()<34*dt)art.spark(o.x+(dice()-.5)*m.scale.x*2.4,o.y+(dice()-.5)*m.scale.x*2.4,o.z,0xe6dcff,1,.7,.05);
      if(u>=1){m.visible=false;pull=null;size+=.44;who.sq=.7;art.spark(V.x,V.y,V.z,0xe6dcff,6,2,.055)}}
    /* the sacks hop down next to the door */
    for(let i=hops.length;i--;){const h=hops[i],a=h.m.userData.from,b=h.m.userData.to;h.t+=dt;if(h.t<0)continue;const u=Math.min(1,h.t/.62);h.m.visible=true;h.m.position.set(lerp(a[0],b[0],u),lerp(a[1],b[1],u)+S(u*Math.PI)*1.0,lerp(a[2],b[2],u));if(u>=1){hops.splice(i,1);const o=h.m.position.clone();M.g.localToWorld(o);for(let j=0;j<4;j++)puff(o.x,o.z,S(j*1.6)*1.1,C(j*1.6)*1.1)}}
    if(fly){fly.t+=dt;const u=Math.min(1,fly.t/.6),h=P.position;ball.visible=true;ball.position.set(lerp(fly.x,h.x,u),lerp(fly.y,h.y+.75,u)+S(u*Math.PI)*.6,lerp(fly.z,h.z,u));ball.scale.setScalar(1.5*(1-.55*u*u));ball.rotation.y+=dt*9;if(u>=1)got()}}
  /* for testing: all over again */
  function again(){finish();note=0;left=seen=false;look=null;sv.mill=0;sv.scarf=null;hero.wear(null);const h=home.who[0];h.free=h.friend=false;h.back=0;sv.free=sv.free.filter(n=>n>>5!==home.i);if(home.fear){delete berserk[home.i];home.fear=null}keep()}
  /* it's busy with its webs, so you get to see them before it sees you */
  const wakes=d=>state()<2&&d.kind==='spider'&&d.mind.h.g===home?look?0:6.4:onRoad()?PASSES:GOES;
  /* does the thumb end the look at the mill. One that was already down doesn't */
  const enough=v=>{if(!(v>0)){look.hold=false;return false}return!look.hold};
  return{s,state,set,den,home,YARD,wakes,enough,skip(){look=null},get looks(){return!!look},build,step,mine,calmed,reel,give,finish,again,hub,CORNER,start(){size=.5;ball.scale.setScalar(.05)},show(v){watch=v},stop(d){if(d===who){who=null;d.chore=0;if(state()===2)finish()}size=watch=0},busy:()=>!!pull||hops.length>0,get flying(){return!!fly},get wheel(){return M&&M.wheel}}})();
//== in
  /* the mill's Spider sees what it has done. In it all comes, web by web, until it's a ball of silk. The sacks go next to the door, the wheel turns again, and the silk is for her */
  function*tidy(d){const m=d.mind,p=at(d),H=her(),K=POSE.spider,hub=MILL.hub,Q=MILL.CORNER;
    peek(d,{x:hub.x,z:hub.z,tip:-.2},20);pose(d,null,.2);yield*face_(d,way(p,hub),.7);mark(d,'!');yield .55;MILL.show(1);
    const off=()=>!MILL.mine(d);if(off())return;
    if(gapTo(p,Q)>.5)yield*go(d,Q.x,Q.z,gapTo(p,Q)>4?m.N.run*1.2:2.9,.4,8);
    yield*face_(d,way(p,hub),.6);if(off())return;MILL.start();
    for(const i of[1,2,0]){m.aim=way(p,i===2?{x:p.x+RT.x*2+F.x*1.5,z:p.z+RT.z*2+F.z*1.5}:hub);pose(d,K.mend,.16);yield .2;if(off())return;MILL.reel(i);while(MILL.busy()&&!off())yield 0;yield .1}
    /* and there it goes */
    m.aim=way(p,hub);pose(d,K.show,.3);yield 2.9;MILL.show(2);peek(d,H,20);
    for(let t=0;t<7&&!off();t+=m.dt){const q=gapTo(p,H);m.aim=way(p,H);if(q<d.r+1.15||q>16||me.down||trip||room)break;send(d,H.x,H.z,q>3?m.N.run*1.15:m.N.walk*2.2,d.r+.95);yield 0}
    m.go=null;m.aim=way(p,H);if(off()){pose(d,null);return}yield .55;mark(d,'heart');MILL.give();for(let t=0;t<1.5&&MILL.flying;t+=m.dt)yield 0;pose(d,null,.3);MILL.stop(d);yield .5}
