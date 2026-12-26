/* ================= nobody may see it =================
   People are scared of devils, and of anybody who gets along with them. So as soon as somebody is near, her familiar slips into her shadow.
   It doesn't come back by itself: once she's alone, a tap on its picture under the bars calls it out again. At home there's nobody, so there it just comes out.
   who: which one is in her shadow. open: nobody is around, it could come out */
const SHADE=(()=>{
  const S=Math.sin,C=Math.cos,NEAR=11.5,ALONE=14.5,btn=$('callb'),ease=u=>{u=u<0?0:u>1?1:u;return u*u*(3-2*u)};
  let who=null,open=false,calls=false,wait=0,slip=null,pool=null,seen=null,look=0;
  /* how far away the closest person is */
  const eyes=()=>{let b=1e9;if(!room)for(const p of TOWN.folk){const q=Math.hypot(p.x-P.position.x,p.z-P.position.z);if(q<b)b=q}return b};
  /* a dark puddle with a violet rim, on the ground */
  function puddle(){if(pool)return pool;const G=new THREE.CircleGeometry(1,28);G.rotateX(-Math.PI/2);pool=new THREE.Mesh(G,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},k:{value:0}},vertexShader:'varying vec2 q;void main(){q=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec2 q;uniform float t,k;void main(){float a=atan(q.y,q.x),d=length(q)+.045*sin(a*3.+t*2.)+.035*sin(a*5.-t*3.1),e=1.-smoothstep(.90,.96,d);if(e<.02)discard;vec3 c=mix(vec3(.075,.040,.17),vec3(.20,.10,.42),smoothstep(.25,.85,d));c=mix(c,vec3(.80,.64,1.),smoothstep(.83,.90,d));gl_FragColor=vec4(c,e*k*.95);}'}));pool.renderOrder=3;pool.visible=false;scene.add(pool);return pool}
  /* it goes down into it, or comes up out of it. o: who, up: which way */
  function sink(o,up){slip={o,up,t:0,x:o.g.position.x,z:o.g.position.z,y:o.g.position.y};const m=puddle();m.position.set(slip.x,slip.y+.03,slip.z);m.visible=true}
  function hide(now){const o=pet;if(!o)return;HUG.stop();who=o.kind;open=false;wait=0;if(o.mode!=='follow'){o.mode='follow';o.sq=0}pet=null;if(now)o.g.visible=false;else{puff(o.g.position.x,o.g.position.z,0,0);sink(o,false)}show_();paintBook();keep();TUTOR.hid()}
  /* from the picture, or from the grimoire */
  function call(){if(!who)return false;if(eyes()<ALONE&&!open){say('Not while somebody’s around.',2.4);btn.classList.remove('no');void btn.offsetWidth;btn.classList.add('no');return false}const k=who;who=null;calls=true;summon(k);calls=false;if(pet)sink(pet,true);return true}
  /* the one with her has changed. k: who it is now, or nobody. Somebody could see it: then it stays in her shadow for now */
  function meet(k){if(slip&&!slip.up){slip.o.g.visible=false;slip.o.g.position.y=slip.y}who=null;if(k&&!room&&!trip&&eyes()<NEAR){who=k;open=false;wait=0;show_();say('It waits in your shadow until you’re alone.',3);return true}show_();return false}
  function show_(){if(seen!==who){seen=who;btn.hidden=!who;if(who){btn.innerHTML=badge(who)+'<svg class="up" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3l6 7h-3.600v6H7.600v-6H4Z"/></svg>';btn.setAttribute('aria-label','Call '+KINDS[who].n)}}btn.classList.toggle('open',!!who&&open)}
  function step(dt){
    if(slip){const q=slip,o=q.o,m=pool,T=q.up?.55:.62,u=Math.min(1,(q.t+=dt)/T),k=q.up?1-u:u,h=o.k.h;m.material.uniforms.t.value=now2;m.material.uniforms.k.value=ease(k*3.2)*(q.up?1:1-ease((u-.82)/.18));m.scale.setScalar(Math.max(.01,(o.k.r+.42)*ease(q.up?(1-u)*2.6:u*3)));
      if(!q.up){o.g.position.y=q.y-h*1.08*ease((u-.12)/.80);o.g.rotation.y+=dt*3*u}
      if(dice()<44*dt){const a=dice()*6.283,r=(o.k.r+.3)*(.5+dice()*.5);art.spark(q.x+S(a)*r,q.y+.08,q.z+C(a)*r,[0xc9a2ff,0x9a6bff,0xe9d8ff,0x5a35a8][dice()*4|0],1,1.5,.055)}
      if(u>=1){m.visible=false;if(!q.up){o.g.visible=false;o.g.position.y=q.y}slip=null}}
    if((look-=dt)>0)return;look=.12;const q=eyes();
    if(pet&&!room&&q<NEAR&&!vowing()){hide(!!trip);return}
    if(!who)return;if(room){if(!trip){const k=who;who=null;summon(k)}return}
    /* she's alone when nobody has been near for a moment */
    wait=q>ALONE?wait+.12:0;const v=q>ALONE&&(open||wait>1.1);if(v!==open){open=v;show_()}}
  btn.addEventListener('click',()=>call());
  return{step,hide,call,meet,eyes,show:show_,rise:o=>sink(o,true),btn,get who(){return who},get open(){return open},get slips(){return!!slip},/* it comes up out of the shadow, not out of a cloud of dust */get calls(){return calls},drop(){who=null;show_()}}})();
