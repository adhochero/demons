/* ================= nobody may see it =================
   People are scared of devils, and of anybody who gets along with them. So as soon as somebody is near, her familiar slips into her shadow, and once nobody is around any more it comes out again. All of that goes by itself, and nobody has to tap on anything.
   It only stays away if she has sent it away herself, in the grimoire. After the end nobody is scared, and it doesn't hide at all.
   who: which one is in her shadow */
const SHADE=(()=>{
  const S=Math.sin,C=Math.cos,NEAR=11.5,ALONE=14.5,IN=.68,OUT=.80,ease=u=>{u=u<0?0:u>1?1:u;return u*u*(3-2*u)};
  let who=null,calls=false,wait=0,slip=null,pool=null,look=0,cool=0,since=0;
  /* how far away the closest person is */
  const eyes=()=>{let b=1e9;if(!room&&sv.ch<12)for(const p of TOWN.folk){const q=Math.hypot(p.x-P.position.x,p.z-P.position.z);if(q<b)b=q}return b};
  /* and how close somebody gets in the next three seconds, if everybody keeps going. Otherwise it would come out just to hide again */
  const soon=()=>{let b=1e9;if(sv.ch<12)for(const p of TOWN.folk){const x=p.x-P.position.x,z=p.z-P.position.z;if(Math.abs(x)>60||Math.abs(z)>60)continue;const v=p.v||0,u=S(p.yaw)*v-vel.x,w=C(p.yaw)*v-vel.z,s=u*u+w*w,t=s>.01?Math.max(0,Math.min(3,-(x*u+z*w)/s)):0,q=Math.hypot(x+u*t,z+w*t);if(q<b)b=q}return b};
  /* a dark puddle with a violet rim, on the ground */
  function puddle(){if(pool)return pool;const G=new THREE.CircleGeometry(1,28);G.rotateX(-Math.PI/2);pool=new THREE.Mesh(G,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},k:{value:0}},vertexShader:'varying vec2 q;void main(){q=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec2 q;uniform float t,k;void main(){float a=atan(q.y,q.x),d=length(q)+.045*sin(a*3.+t*2.)+.035*sin(a*5.-t*3.1),e=1.-smoothstep(.90,.96,d);if(e<.02)discard;vec3 c=mix(vec3(.075,.040,.17),vec3(.20,.10,.42),smoothstep(.25,.85,d));c=mix(c,vec3(.80,.64,1.),smoothstep(.83,.90,d));gl_FragColor=vec4(c,e*k*.95);}'}));pool.renderOrder=3;pool.visible=false;scene.add(pool);return pool}
  function lay_(x,z,r,k){const m=puddle();m.visible=r>.02;m.position.set(x,BESIDE.floor(x,z)+.03,z);m.scale.setScalar(Math.max(.01,r));m.material.uniforms.t.value=now2;m.material.uniforms.k.value=k}
  function drops(x,z,r,dt){if(dice()<40*dt){const a=dice()*6.283,q=r*(.5+dice()*.5);art.spark(x+S(a)*q,BESIDE.floor(x,z)+.08,z+C(a)*q,[0xc9a2ff,0x9a6bff,0xe9d8ff,0x5a35a8][dice()*4|0],1,1.5,.055)}}
  /* whatever was going on with it is over at once: the screen went dark, or somebody needs it */
  function over(){const q=slip;if(!q)return;slip=null;if(pool)pool.visible=false;const p=q.o.g.position;p.y=BESIDE.floor(p.x,p.z);if(!q.up)q.o.g.visible=false}
  function hide(now){const o=pet;if(!o)return;HUG.stop();/* it had only just begun to come out */const d=slip&&slip.up&&slip.o===o?slip.d:0;slip=null;who=o.kind;wait=0;cool=o.cd||0;since=now2;if(o.mode!=='follow'){o.mode='follow';o.sq=0}pet=null;const p=o.g.position;
    slip={o,up:false,t:0,d,x:p.x-P.position.x,z:p.z-P.position.z};if(now)over();else puff(p.x,p.z,0,0);paintBook();keep();TUTOR.hid()}
  /* it goes down into the puddle and keeps up with her while it does. What's left of the puddle slips under her feet */
  function sink(dt){const q=slip,o=q.o,h=P.position,u=Math.min(1,(q.t+=dt)/IN),p=o.g.position,far=Math.abs(BESIDE.floor(h.x+q.x,h.z+q.z)-h.y)>.9,s=far?0:ease((u-.48)/.52),x=h.x+q.x*(1-s),z=h.z+q.z*(1-s),R=o.k.r+.42,r=R*ease(u*3.4)*(1-.72*s)*(far?1-ease((u-.75)/.25):1);
    p.set(x,BESIDE.floor(x,z)-o.k.h*1.08*(q.d+(1-q.d)*ease((u-.05)/.62)),z);o.g.rotation.y+=dt*2.4*u;art.act(o,dt,now2,{calm:true});lay_(x,z,r,ease(u*4)*(1-ease((u-.88)/.12)));drops(x,z,R,dt);if(u>=1)over()}
  /* and out again: the puddle comes from under her feet to its place next to her, and up it goes. now: it's simply there */
  function back(now){const k=who;if(!k)return;who=null;calls=true;summon(k);calls=false;if(!pet)return;pet.cd=Math.max(.9,cool-(now2-since));pet.grow=1;pet.g.scale.setScalar(1);if(!now)slip={o:pet,up:true,t:0,d:1}}
  /* after everything has moved. It walks along with her all the time, there's just not much of it to see yet */
  function late(dt){const q=slip;if(!q||!q.up)return;const o=q.o;if(o!==pet||trip||HUG.with(o)||o.mode!=='follow')return over();
    const u=Math.min(1,(q.t+=dt)/OUT),h=P.position,p=o.g.position,s=Math.abs(p.y-h.y)>.9?1:ease(u/.40),x=h.x+(p.x-h.x)*s,z=h.z+(p.z-h.z)*s,R=o.k.r+.42,up=(u-.24)/.50;
    q.d=1-ease(up);p.y-=o.k.h*1.08*q.d;if(up>0&&up<1)o.sq=-.45*S(up*Math.PI);else if(up>=1&&!q.top){q.top=true;o.sq=.55}
    lay_(x,z,R*(.28+.72*s)*ease(u*6)*(1-ease((u-.74)/.26)),ease(u*6));drops(x,z,R,dt);if(u>=1){slip=null;pool.visible=false}}
  /* the one with her has changed. k: who it is now, or nobody. Somebody could see it: then it stays in her shadow for now */
  function meet(k){if(slip)over();who=null;if(k&&!room&&!trip&&eyes()<NEAR){who=k;wait=0;cool=0;since=now2;say('It waits in your shadow until you’re alone.',3);return true}return false}
  function step(dt){
    if(slip&&!slip.up){if(trip)over();else sink(dt)}
    if((look-=dt)>0)return;look=.12;
    if(pet&&!room&&eyes()<NEAR&&!vowing()){hide(!!trip);return}
    if(!who||slip)return;
    /* at home nobody is looking, so it's simply there. In the church and while somebody is visiting it stays where it is */
    if(room){if(!TUTOR.tale.company&&!(NAVE.in&&sv.ch<12)&&!(trip&&trip.f))back(!!trip);return}
    /* she's alone when nobody has been near for a moment. Never in the middle of a scene or a talk */
    wait=eyes()>ALONE&&soon()>NEAR+.5?wait+.12:0;if(wait>.6&&!trip&&!me.down&&!TUTOR.holds&&!TUTOR.tale.acts&&!TUTOR.tale.lies&&!TALK.on()&&!$('fin'))back()}
  return{step,late,hide,back,meet,eyes,soon,get who(){return who},get slips(){return!!slip},/* it comes up out of the shadow, not out of a cloud of dust */get calls(){return calls},drop(){who=null;paintBook()}}})();
