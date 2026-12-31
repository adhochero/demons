/* ================= the home screen =================
   Before anything else: her in front of her house, with whoever is with her. Go on, start a new game, or pick another one. Every game saves itself, each in its own place (GAMES).
   A new game begins with making your witch, then the boat comes. When another game is running already the page opens once more for it, so nothing of the old one is left.
   After that an iPhone is silent until somebody taps, and a thumb on the stick isn't a tap. So for a new game the page opens again before she's made (MAKE), and there are plenty of taps until the boat comes. For another game it waits for one */
const HOME=(()=>{
  const el=$('home'),cover=$('hcover'),C=Math.cos,S=Math.sin,at_=(r,f)=>[RT.x*r+F.x*f,RT.z*r+F.z*f];
  /* what every part of the story is called */
  const PART=['The first day','Your new place','Down at the river','The knee salve','The knee salve','The farmer’s knees','People who need you','The girl in the woods','The priest can’t sleep','The old ruin','The burial','The angel','After it all'];
  let on=false,used=false,last=0,props=null;
  /* how she looks before anybody has chosen anything */
  const FIRST_={skin:1,eyes:0,tone:0,hair:'long',hat:'witch',coat:'witch',neck:'scarf',hatC:'',coatC:'',neckC:''};
  const time=s=>{const m=Math.round((s||0)/60);return m<1?'':m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+m%60+' min':'')},when=t=>{if(!t)return'';const d=(Date.now()-t)/6e4;if(d<2)return'just now';if(d<60)return Math.round(d)+' min ago';if(d<1440)return Math.round(d/60)+' h ago';const n=Math.round(d/1440);return n<2?'yesterday':n+' days ago'};
  /* the ones there are, the last one first */
  const games=()=>GAMES.map(k=>[k,read_(k)]).filter(q=>q[1]&&(q[1].ch>0||q[1].tut>0||q[1].road>0||q[1].bound&&q[1].bound.length)).sort((a,b)=>(b[1].at||0)-(a[1].at||0)),name=o=>PART[Math.max(0,Math.min(12,o.ch|0))];
  const dark=(f,t='')=>{cover.hidden=false;cover.firstChild.textContent=t;void cover.offsetWidth;cover.classList.add('on');setTimeout(f,400)},light=()=>{cover.classList.remove('on');setTimeout(()=>{if(!cover.classList.contains('on'))cover.hidden=true},420)};
  /* where she stands: right, up, which way she looks, and what lies around */
  const PLACE={door:{at:at_(-90,-96.6),yaw:YAW,pitch:.13},dock:{at:at_(52.4,-138.9),yaw:-.78,pitch:.13}};
  function stand(k){const q=PLACE[k],[x,z]=q.at;goOut(x,z,q.yaw);art.near(x,z,1e9);P.position.y=ground(x,z);yaw=q.yaw;rig.rotation.set(0,yaw,0);if(!props){props=[];const boat=art.prop('boat'),[a,b]=at_(49.9,-140.1);boat.position.set(a,-.12,b);boat.rotation.y=2.8;const trunk=art.prop('trunk'),[c,d]=at_(53.85,-138.15);trunk.position.set(c,ground(c,d),d);trunk.rotation.y=-.35;for(const o of[boat,trunk]){scene.add(o);props.push(o)}}
    for(const o of props)o.visible=k==='dock';for(const p of TOWN.folk)if(p.o)p.o.g.visible=false;if(pet){pet.g.visible=k==='door';const p=pet.g.position,s=pet.k.r+.80;p.set(x+C(q.yaw)*s-S(q.yaw)*.30,0,z-S(q.yaw)*s-C(q.yaw)*.30);p.y=ground(p.x,p.z);pet.grow=1;pet.g.scale.setScalar(1);pet.g.rotation.y=pet.yaw=q.yaw-.18}
    const w=k==='door'&&pet?pet.k.r*2.5+.75:0,o=w?w/2:0;return{at:o?new THREE.Vector3(x+C(q.yaw)*o,P.position.y,z-S(q.yaw)*o):P.position,yaw:q.yaw,pitch:q.pitch,wide:1.75+w,near:1}}
  let low=0;const free=()=>{const s=getComputedStyle($('safe')),t=parseFloat(s.paddingTop)||0,W=innerWidth,H=innerHeight,b=$('hbtn');if(!b.hidden)low=b.getBoundingClientRect().top;return W>H*1.15?[W*.46,t+12,W-14,H-14]:[10,t+H*.29,W-10,low-8]};
  /* the one to go on with: the one that's running, or else the last one that was played */
  let mine=null;
  function show(){const g=games();mine=NEW?null:g.find(q=>q[0]===SAVE)||g[0]||null;$('hgo').hidden=!mine;if(mine)$('hgo').querySelector('small').textContent=name(mine[1]);if(wiped||mine&&mine[0]!==SAVE)hero.dress({...FIRST_,...(mine&&mine[1].look||{})});
    /* the one that was running has just been deleted: so whoever was with her is gone too. Now it's the next one, as if the page had opened with her: familiars only show themselves here after the end */if(wiped){const o=mine?mine[1]:{},k=o.ch>=12&&KINDS[o.active]&&(o.bound||[]).includes(o.active)?o.active:null;if(pet)pet.g.visible=false;pet=k?pets[k]||(pets[k]=Object.assign(body(k),{kind:k,k:KINDS[k]})):null}
    $('hold').hidden=g.length<2;$('hlist').hidden=true;$('hbtn').hidden=false;document.body.classList.add('title');VIEW.to({tall:Math.max(2.35,pet?pet.k.h*1.25:0),mid:.98,...stand('door'),free},1);el.hidden=false;void el.offsetWidth;el.classList.remove('off')}
  const hide=()=>{el.classList.add('off');setTimeout(()=>{if(el.classList.contains('off'))el.hidden=true},360)};
  /* into the game that's running already */
  function play(){hide();dark(()=>{on=false;VIEW.free(1);for(const o of props||[])o.visible=false;document.body.classList.remove('title');hero.dress(sv.look);if(pet)pet.g.visible=true;last_();light()})}
  let last_=()=>{};
  /* another one: the page opens again and goes straight there. make: to where she's made. Can this browser remember that */
  const open_=(k,make)=>{try{sessionStorage.setItem('demons-go',k);if(make)sessionStorage.setItem('demons-make','1')}catch(e){}location.reload()},minds=()=>{try{sessionStorage.setItem('demons-t','1');sessionStorage.removeItem('demons-t');return true}catch(e){return false}};
  function other(k){if(k===SAVE&&!wiped)return play();hide();dark(()=>open_(k),'One moment …')}
  /* first the witch, then the boat. taken_: this page belongs to another game already, even if that one has been deleted by now */
  const taken_=()=>!NEW&&(wiped||games().some(q=>q[0]===SAVE));
  function fresh(){hide();if(taken_()&&minds()){dark(()=>open_(GAMES.find(k=>!games().some(q=>q[0]===k)),1),'One moment …');return}dark(()=>{const v=stand('dock');WARD.open(v,true,{...FIRST_},L=>{const here=!taken_(),k=here?SAVE:GAMES.find(k=>!games().some(q=>q[0]===k));
      if(here){sv.look=L;keep();dark(()=>{on=false;VIEW.free(1);for(const o of props)o.visible=false;document.body.classList.remove('title');document.body.classList.add('fresh');last_();light()});return}
      try{localStorage.setItem(k,JSON.stringify({ch:0,tut:0,look:L,at:Date.now()}))}catch(e){}dark(()=>open_(k),'The boat is on its way …')});light()})}
  /* ---- all the games ---- */
  const X=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14l-1.200 14H6.200ZM3 7h18M9 7V3.500h6V7M10 11v6M14 11v6" fill="none" stroke="#a04a62" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
  let todo=[],calm_=0;
  function list(full){const g=games();$('hfull').hidden=!(full===true&&g.length>=GAMES.length);if(!g.length){$('hlist').hidden=true;$('hbtn').hidden=false;show();return}$('hgames').innerHTML=g.map(([k,o])=>{const n=(o.bound||[]).length;return`<div class="hg${k===SAVE?' now':''}" data-k="${k}" role="button" tabindex="0"><canvas width="124" height="124"></canvas><span>${name(o)}<small>${[n?n+(n>1?' devils':' devil'):'',time(o.time),when(o.at)].filter(Boolean).join(' · ')}</small></span><button class="hx" aria-label="Delete">${X}</button></div>`}).join('');todo=g.map(([k,o])=>[k,o.look||{}]);$('hbtn').hidden=true;$('hlist').hidden=false}
  /* a little portrait of everybody, one with every picture that is drawn */
  function portrait(){const[k,L]=todo.shift(),c=$('hgames').querySelector(`[data-k="${k}"] canvas`);if(!c)return;const was=hero.look,q=VIEW.q,s=pet&&pet.g.visible;hero.dress({...FIRST_,...L});if(pet)pet.g.visible=false;VIEW.q={...q,at:P.position,tall:1.35,wide:1.2,mid:1.30,pitch:.10,free:()=>[innerWidth/2-90,innerHeight/2-90,innerWidth/2+90,innerHeight/2+90]};const f=VIEW.f;VIEW.f=null;VIEW.apply();VIEW.f=f;renderer.render(scene,cam);const e=renderer.domElement,r=e.width/innerWidth;const x=c.getContext('2d');x.drawImage(e,(innerWidth/2-90)*r,(innerHeight/2-90)*r,180*r,180*r,0,0,124,124);hero.dress(was);VIEW.q=q;if(pet)pet.g.visible=s}
  $('hgo').addEventListener('click',()=>mine&&other(mine[0]));$('hnew').addEventListener('click',()=>{if(!NEW&&games().length>=GAMES.length){list(true);return}fresh()});$('hold').addEventListener('click',()=>list());$('hshut').addEventListener('click',()=>{$('hlist').hidden=true;$('hbtn').hidden=false;todo=[]});
  $('hgames').addEventListener('click',e=>{const c=e.target.closest('.hg');if(!c||performance.now()<calm_)return;const b=e.target.closest('button'),k=c.dataset.k,q=c.querySelector('.hq');
    if(b&&b.classList.contains('hx')){const d=document.createElement('div');d.className='hq';d.innerHTML='<span>Delete this game?</span><button class="call">Keep</button><button class="call bad">Delete</button>';c.append(d);return}
    if(q){if(b&&b.classList.contains('bad')){try{localStorage.removeItem(k)}catch(_){}/* that was the one that's running: nothing may write it down again */if(k===SAVE)wiped=true;/* the next one moves up right under the finger, and a second tap would start it */calm_=performance.now()+500;show();if(games().length)list()}else if(b)q.remove();return}
    other(k)});
  /* ---- while it's there: she stands and breathes, the leaves fall, and that's all that happens ---- */
  function frame(now){const dt=Math.max(0,Math.min((now-last)/1000,.05));last=now;now2+=dt;vel.set(0,0,0);WARD.step(dt);VIEW.step(dt);rig.rotation.set(0,yaw,0);bob.position.y=0;tip.rotation.x=0;tip.rotation.z=S(now2*1.3)*.05;pose(dt,0,1,0);
    if(pet&&pet.g.visible){const w=S(now2*2.2)*.02;pet.b.scale.set(1-w*.5,1+w,1-w*.5);art.act(pet,dt,now2,{calm:true,wind:0})}
    art.airStep(dt);art.bitStep(dt);cam.position.copy(P.position).addScaledVector(camDir,DIST);cam.lookAt(P.position.x,P.position.y+.6,P.position.z);
    art.frame(dt,P.position,P.position,pet&&pet.g.visible?pet.g.position:null,DIST,1);if(todo.length)portrait();VIEW.apply();renderer.render(scene,cam)}
  return{PLACE,get on(){return on},frame,show,list,games,PART,name,
    /* the page has just opened. Is there something to choose first? f: what happens when it's over */
    first(now,f){if(used)return false;used=true;last=now;last_=f;const make=NEW||MAKE;if(GO&&!make){if(!SND.mute)return false;
      /* one tap, and everything is there from the first moment */
      on=true;cover.hidden=false;cover.classList.add('on','tap');cover.firstChild.textContent='Tap to go on';cover.onclick=()=>{cover.onclick=null;cover.classList.remove('tap');play()};return true}
    on=true;document.body.classList.remove('fresh');if(make){document.body.classList.add('title');cover.hidden=false;cover.classList.add('on');fresh()}else show();return true}}})();
