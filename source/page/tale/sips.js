/* ================= something to eat, something to drink =================
   What people give her to eat, and the potions she brews for herself. While she's out they lie right under her health, one tap each, and they are in her bag, too.
   Food heals a bit. A healing potion heals everything, Second wind keeps her from getting tired for a while, and with Quick fingers her spells come back twice as fast.
   t: how much longer it works. left: what still has to heal, it doesn't come all at once. sip: she has something at her mouth */
const SIPS=(()=>{
  const LONG=45,BITE=35,ORDER=['heal','wind','quick'],TINT={heal:0xff8fa3,wind:0x9fdcff,quick:0xffd76a};
  const s={t:{wind:0,quick:0},left:0,sip:0,k:0,c:0};let shown='',ringT=0,it=null;
  const el=document.createElement('nav');el.id='sips';el.hidden=true;$('bars').append(el);
  const on=k=>s.t[k]>0,food=()=>Object.keys(BAG.FOOD).filter(k=>BAG.has(k));
  /* down it goes */
  function take(k){if(!BAG.has(k)||me.down||dg||s.sip>0||TALK.talks()||BAG.cooking||climb||trip)return false;const eat=!!BAG.FOOD[k],heals=eat||k==='heal';
    if(heals&&me.hp+s.left>=99.5){say('You’re not hurt. Save it for later.',2.4);return false}if(!heals&&s.t[k]>LONG-6){say('You just had one.',2);return false}
    BAG.add(k,-1);s.sip=.85;s.c=eat?0xffe0a0:TINT[k];if(heals)s.left+=eat?BITE:100;else{s.t[k]=LONG;if(k==='wind'){st.v=100;st.wait=0}}
    if(!eat)say(k==='heal'?'You’re as good as new.':BAG.THINGS[k][1],2.6);try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}draw();return true}
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(b)take(b.dataset.k)});
  /* a glow all around her while something still works */
  const glow=(dt,c,n)=>{if(Math.random()<n*dt){const p=P.position,a=Math.random()*6.283;art.spark(p.x+Math.sin(a)*.42,p.y+.2+Math.random()*1.1,p.z+Math.cos(a)*.42,c,1,.7,.05)}};
  function step(dt){s.sip=Math.max(0,s.sip-dt);s.k+=((s.sip>.25?1:0)-s.k)*(1-Math.exp(-(s.sip>.25?15:9)*dt));if(s.k<.003)s.k=0;
    if(me.down){s.left=0;s.t.wind=s.t.quick=0}
    if(s.left>0&&s.sip<.4){const a=Math.min(s.left,60*dt);s.left-=a;me.hp=Math.min(100,me.hp+a);glow(dt,s.c,46)}
    for(const k in s.t)if(s.t[k]>0){s.t[k]=Math.max(0,s.t[k]-dt);glow(dt,TINT[k],s.t[k]<4?3:7);if(!s.t[k]&&!room)say(k==='wind'?'Second wind is over.':'Quick fingers is over.',2)}
    draw(dt)}
  /* what's there, and for how much longer it works */
  function draw(dt=0){const show=!room&&!TUTOR.holds&&!SCENE.busy&&!trip&&!TUTOR.on,f=show?food():[],n=f.reduce((a,k)=>a+BAG.count(k),0),l=show?[...(n?[[f[0],n]]:[]),...ORDER.filter(k=>BAG.has(k)||on(k)).map(k=>[k,BAG.count(k)])]:[],key=l.join();
    if(key!==shown){shown=key;el.hidden=!l.length;el.innerHTML=l.map(([k,n])=>`<button data-k="${k}" aria-label="${BAG.FOOD[k]?'Eat':'Drink'}: ${BAG.THINGS[k][0]}"${n?'':' disabled'}>${BAG.svg(k,31)}${n>1?`<b>${n}</b>`:''}</button>`).join('');ringT=0}
    if((ringT-=dt)<=0){ringT=.2;for(const b of el.children){const t=s.t[b.dataset.k]||0;b.style.setProperty('--u',(t/LONG*360).toFixed(0)+'deg')}}}
  return{take,step,on,s,/* her hand goes up to her mouth, and her head goes back a little */
    pose(){const K=s.k;if(!K){if(it)it.visible=false;return}if(!it){it=new THREE.Mesh(new THREE.OctahedronGeometry(.075,0),new THREE.MeshBasicMaterial({color:0xffffff}));it.scale.set(1,1.5,1);it.position.set(0,-.455,.03);hero.arms[1].add(it)}it.visible=K>.35;it.material.color.set(s.c);const a=hero.arms[1];a.rotation.x+=(-1.98-a.rotation.x)*K;a.rotation.y+=(0-a.rotation.y)*K;a.rotation.z+=(-.40-a.rotation.z)*K;hero.head.rotation.x-=.17*K;hero.hat.rotation.x+=.05*K},clear(){s.t.wind=s.t.quick=s.left=s.sip=0}}})();
