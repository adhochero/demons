/* ================= what you pick, what you make of it, and your bag =================
   Things grow in a few places. What you can use glimmers a little. One tap, and she walks over and picks it. They grow back while you're somewhere else.
   The recipes are on the table with the herbs, and the pot is where it always was: first you cut it, then you stir it. It can't go wrong.
   sv.bag: what's in it and how much of it. sv.brew: the recipe you're working on */
const BAG=(()=>{
  const S=Math.sin,C=Math.cos,A=Math.abs,lim=(v,a,b)=>v<a?a:v>b?b:v,xz=(r,f)=>[RT.x*r+F.x*f,RT.z*r+F.z*f],wrap=a=>Math.atan2(S(a),C(a));
  const EDGE='#251b38',P_=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,L_=(d,c,w,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`,OUT=`stroke="${EDGE}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  /* what there is: its name, and what it says about it in the bag */
  const THINGS={knitbone:['Knitbone','It grows wherever your feet get wet.'],bark:['Willow bark','From a young willow by the water.'],wax:['Beeswax','There was still some on your shelf.'],fireweed:['Fireweed','It only grows where there has been a fire.'],skullcap:['Skullcap','Small and blue. It likes the shade of the woods.'],honey:['Honey','There was still some on your shelf.'],
    salve:['Knee salve','For the farmer’s knees.'],burn:['Burn salve','For the baker’s hand.'],tea:['Sleep tea','For somebody who can’t sleep.']};
  const ICON={honey:P_('M12 22h40l-2 30c-.4 5-3 7-8 7H22c-5 0-7.600-2-8-7Z','#f2a52e',OUT)+P_('M15 24h9l1.500 33H22c-3.500 0-5-1.500-5.300-5Z','#ffd36a')+P_('M10 12h44v10H10Z','#8a5f48',OUT)+P_('M13 14h16v3H13Z','#b98a66')+P_('M25 33h20v15H25Z','#fff3d6',`stroke="${EDGE}" stroke-width="2.200" stroke-linejoin="round"`)+P_('M35 36l5 3v4l-5 3-5-3v-4Z','#f2a52e'),
    fireweed:L_('M32 61C32 44 31 28 32 8',EDGE,7.500)+L_('M32 61C32 44 31 28 32 8','#a8504e',3)+P_('M31 55C21 55 14 50 11 42c10 0 18 4 20 13ZM33 51c3-8 10-11 19-10-3 7-10 11-19 10Z','#5f9a5c',OUT)+[[22,37,5.4],[42,35,5.4],[24,27,4.8],[40,25,4.8],[27,18,4],[37,16.500,4],[32,9,3.200]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#f07cc0" ${OUT}/><circle cx="${x-1}" cy="${y-1.200}" r="${r*.42}" fill="#ffd0ec"/>`).join(''),
    tea:P_('M50 30c12-3 14 16-1 17l-1.500-5c7 0 6-8 1.500-7Z','#8dbdb0',OUT)+P_('M9 26h42c1 17-5 30-14 30H23C14 56 8 43 9 26Z','#6f9f94',OUT)+P_('M13 29h8c0 11 3 20 8 25h-5c-7 0-12-11-11-25Z','#a9d3c8')+`<ellipse cx="30" cy="26" rx="21" ry="6" fill="#8dbdb0" ${OUT}/><ellipse cx="30" cy="26.500" rx="16" ry="3.600" fill="#8a4f2c"/>`+L_('M23 17c-4-5 3-7 0-12M35 17c-4-5 3-7 0-12','#fff1d9',3)};
  const pic=n=>{const I=STAGE().ICON;return ICON[n]||(n==='burn'?I.salve.replace('#f7b53c','#f07cc0').replace('#ffe39a','#ffd0ec'):I[n])},svg=(n,w,x='')=>`<svg viewBox="0 0 64 64" width="${w}" height="${w}" style="overflow:visible;display:block;${x}" aria-hidden="true">${pic(n)}</svg>`;
  const TICK='<svg viewBox="0 0 25 24" width="19" height="18" style="margin-left:auto;overflow:visible" aria-hidden="true">'+L_('M4 13l6 6.500L21 5',EDGE,8)+L_('M4 13l6 6.500L21 5','#5fbf7a',4)+'</svg>';
  /* need: what goes in. have: what's still on the shelf at home. at: where the rest of it grows */
  const BOOK={salve:{n:'Knee salve',tale:'Good for anybody<br>who had to run.',hint:'Look wherever<br>your feet get wet.',need:[['knitbone',3],['bark',1]],have:['wax'],at:[-57.2,-84.3,'the river']},
    burn:{n:'Burn salve',tale:'Takes the fire<br>out of a burn.',hint:'It grows where<br>there has been a fire.',need:[['fireweed',3]],have:['wax'],at:[-31.2,-61.2,'the burnt ground']},
    tea:{n:'Sleep tea',tale:'For a night<br>without dreams.',hint:'It likes the shade<br>of the big woods.',need:[['skullcap',3]],have:['honey'],at:[-121.5,24,'the skullcap']}};
  const count=k=>sv.bag[k]||0,has=(k,n=1)=>count(k)>=n,ready=k=>BOOK[k].need.every(([i,n])=>has(i,n));
  function add(k,n=1){sv.bag[k]=Math.max(0,count(k)+n);if(!sv.bag[k])delete sv.bag[k];keep();if(n>0){TUTOR.give('bag');nudge('bagb')}}

  /* ---- where things grow: right and up from the village, how big, which one ---- */
  const BEDS={knitbone:[[-56.8,-84.7,1.15,7],[-57.4,-82.4,1.05,9],[-59.0,-86.2,1.1,4],[-64.6,-60.8,1.1,5],[-66.7,-58.9,1.05,6]],bark:[[-59.4,-83.6,1.0,3]],fireweed:[[-31.3,-59.7,1.25,2],[-30.4,-60.9,1.1,6],[-32.3,-60.7,1.15,8],[-31.9,-58.7,1.05,12],[13.3,232.7,1.25,3],[13.95,233.55,1.1,4],[14.75,233.35,1.15,5],[12.75,233.65,1.05,7],[14.95,234.05,1.1,9]],skullcap:[[-121.5,24.4,1.2,5],[-119.6,22.8,1.1,6],[-123.4,23.1,1.15,8],[-120.9,26.6,1.1,9]]};
  /* the ground there is still black */const BURNT=[[-31.4,-60.1,2.3],[14.2,233.3,2.4]].map(([r,f,R])=>{const[x,z]=xz(r,f);return{r,f,R,x,z,b:null}});const nodes=[];for(const k in BEDS)for(const[r,f,s,i]of BEDS[k]){const[x,z]=xz(r,f);nodes.push({k,r,f,x,z,s,i,b:null,gone:0,far:false})}
  const wants=k=>{const b=sv.brew&&BOOK[sv.brew],q=b&&b.need.find(q=>q[0]===k);return!!q&&count(k)<q[1]};
  function plant(n){const T=STAGE();n.b=T.batch(()=>{const g=n.k==='bark'?T.willow(n.r,n.f,n.s,n.i):T[n.k](n.r,n.f,n.s,n.i),y=ground(n.x,n.z),h={knitbone:.42,bark:1.05,fireweed:.75,skullcap:.36}[n.k]*n.s;
      n.top=h;n.y=y;n.glow=[[.17,1.05,.40],[-.25,.62,.22],[.27,.40,.18],[-.05,1.45,.15]].map(([a,q,k])=>{const o=new THREE.Sprite(T.glintM());o.position.set(n.x+RT.x*a-F.x*.4,y+h*q+.12,n.z+RT.z*a-F.z*.4);o.userData.k=k*(n.k==='bark'?1.2:1);o.userData.y=o.position.y;o.renderOrder=9;scene.add(o);T.mine.push(o);return o});return g})}
  let go=null,bend=0;
  /* something is in the way: the ruin, a wall. Right in front of it is enough */
  function steer(){const n=go.n,x=n.x-P.position.x,z=n.z-P.position.z,l=Math.hypot(x,z)||1;if(go.pick||l<go.near)return[0,0,0,'idle'];return[(x*RT.x+z*RT.z)/l,-(x*F.x+z*F.z)/l,Math.min(T.walk*1.15,.6+l*2),'walk']}
  function pick(n){if(n.gone)return;n.gone=now2+45;n.far=false;for(const m of n.glow)m.visible=false;if(n.k!=='bark')n.b.v.visible=false;const q=[0xffe9a0,0xffd35a,0xbfe09a];for(let i=0;i<3;i++)art.spark(n.x,n.y+n.top*.7,n.z,q[i],4,1.7,.055);add(n.k);float(n.x,n.z,n.top+.5,'+1 '+THINGS[n.k][0],'#fff1d9')}
  function step(dt){bend+=((go&&go.pick?1:0)-bend)*(1-Math.exp(-14*dt));if(bend<.002)bend=0;
    if(go){const n=go.n,x=n.x-P.position.x,z=n.z-P.position.z,l=Math.hypot(x,z);go.t+=dt;if(room||me.down||unrest()||trip||go.t>9)go=null;
      else if(go.pick){go.pick+=dt;yaw=turn(yaw,Math.atan2(x,z),1-Math.exp(-14*dt));if(go.pick>.42&&!go.done){go.done=true;pick(n)}if(go.pick>.75)go=null}
      else if(l<go.near)go.pick=dt;else{if(l<go.best-.02){go.best=l;go.stuck=0}else if((go.stuck+=dt)>.6){if(l<2.2)go.pick=dt;else go=null}}}
    if(room)return;const quiet=unrest(),t=now2;for(const o of BURNT){const q=Math.hypot(o.x-P.position.x,o.z-P.position.z);if(q<44&&!o.b)o.b=STAGE().batch(()=>STAGE().burnt(o.r,o.f,o.R));else if(o.b&&(q>70)!==!!o.off){o.off=q>70;o.b.show(!o.off)}}
    for(const n of nodes){const q=Math.hypot(n.x-P.position.x,n.z-P.position.z);if(q>46){if(n.gone&&now2>n.gone)n.gone=0;if(n.b&&q>70)n.b.show(false);continue}if(!n.b)plant(n);else if(!n.b.v.visible&&!n.gone)n.b.show(true);
      const on=!n.gone&&!quiet&&!TUTOR.on;n.glow.forEach((m,i)=>{m.visible=on&&q<20;if(!m.visible)return;const w=wants(n.k)?1:.5,s=.5+.5*S(t*(2.2+i*.7)+i*1.9+n.i);m.scale.setScalar(m.userData.k*w*(i?.35+.75*s:.7+.35*s));m.position.y=m.userData.y+(i>1?.10*S(t*.9+i):0)})}}
  /* what the map shows: where whatever the recipe still needs grows */
  const pins=()=>{const b=sv.brew&&BOOK[sv.brew],l=[];if(b&&!has(sv.brew))for(const[k,n]of b.need)if(count(k)<n){for(const q of BEDS[k])if(!l.some(p=>Math.hypot(p.r-q[0],p.f-q[1])<14))l.push({r:q[0],f:q[1],n:THINGS[k][0].toLowerCase()})}return l};
  /* the closest one to a finger */
  function tap(x,y){if(room||unrest()||TUTOR.on)return false;let b=null,bd=62;for(const n of nodes){if(!n.b||n.gone)continue;const q=Math.hypot(n.x-P.position.x,n.z-P.position.z);if(q>11)continue;const[a,c]=onScreen(n.x,n.y+n.top*.6,n.z),d=Math.hypot(a-x,c-y);if(d<bd){bd=d;b=n}}if(!b)return false;/* a devil right there comes first */for(const o of[...demons,pet])if(o&&!o.dead&&o.g.visible&&tapOn(o,x,y)<bd)return false;HUG.stop();target=null;go={n:b,t:0,near:b.k==='bark'?.95:.72,best:1e9,stuck:0,hold:true};tipEl.classList.add('gone');return true}
  const enough=v=>{if(go.pick)return false;if(!(v>0)){go.hold=false;return false}return!go.hold};

  /* ---- the windows: the bag, the recipes, and the pot ---- */
  const css=document.createElement('style');css.textContent=`
  #pack{position:fixed;inset:0;z-index:30;display:grid;grid-template:minmax(0,1fr)/minmax(0,1fr);place-items:center;overflow:hidden;background:#140b26a8;font-family:Fredoka,sans-serif;color:#3d2a45;opacity:1;transition:opacity .18s}#pack[hidden]{display:none}#pack.off{opacity:0}
  #pack .w{position:relative;flex:none;transform:scale(var(--k,1))}#pack h2{font:700 26px/1 Almendra,serif;margin:0}
  #pack .cell{position:relative;width:62px;height:62px;box-sizing:border-box;padding:0;background:#f3e2b9;border:2px solid ${EDGE};border-radius:12px;box-shadow:inset 0 3px 0 #0000001c;display:grid;place-items:center}#pack .cell.no{background:#5a3a4c;box-shadow:inset 0 3px 0 #0003}#pack .cell.on{background:#fff3d4;box-shadow:0 0 0 3px #ffd98a}
  #pack .n{position:absolute;right:-5px;bottom:-6px;min-width:20px;height:20px;padding:0 4px;box-sizing:border-box;border-radius:10px;background:#eeb062;border:2px solid ${EDGE};font:600 12.5px/16px Fredoka,sans-serif;color:#2b1c3d;text-align:center}
  #pack .row{display:flex;align-items:center;gap:7px;font:500 14px/1.1 Fredoka,sans-serif;margin:0 0 9px}#pack .row b{margin-left:auto;font-weight:600;color:#8a4a6a}#pack .tale{font:700 15.5px/1.16 Almendra,serif;color:#8a4a6a;text-align:center;margin:0}
  #pack .go{position:absolute;left:12px;right:16px;bottom:16px;min-height:44px;border:2px solid ${EDGE};border-radius:12px;background:linear-gradient(#4f4069,#3b2e55);box-shadow:inset 0 1.5px 0 #ffffff33;color:#fff1d9;font:600 15px Fredoka,sans-serif}#pack .go:active{filter:brightness(1.15)}#pack .go[disabled]{opacity:.45}
  #pack .slip{position:absolute;background:#fff3d4;border:2px solid ${EDGE};border-radius:4px 9px 5px 8px;padding:7px 11px 8px;font:500 12.5px/1.45 Fredoka,sans-serif;box-shadow:0 4px 9px #2a143a59;rotate:-3deg}#pack .slip b{display:block;font:700 16px/1.1 Almendra,serif;color:#6a3557;margin-bottom:2px}#pack .slip s{color:#8a7a72;text-decoration-thickness:1.5px}#pack .slip i{position:absolute;left:50%;top:-8px;width:13px;height:13px;margin-left:-7px;border-radius:50%;background:#cf4a72;border:2px solid ${EDGE};box-sizing:border-box}
  #pack .x{position:absolute;width:46px;height:46px;padding:0;border:0;background:none}
  #use{position:fixed;left:0;top:0;z-index:12;margin:0;min-height:46px;padding:8px 20px;font-size:16px;white-space:nowrap;box-shadow:0 5px 14px #1a0d2a80,inset 0 1.5px 0 #ffffff33;animation:nudge .8s ease-in-out infinite alternate}#use[hidden]{display:none}body.talks #use{display:none}
  body.cooks #tip,body.cooks #pad,body.cooks #kit{opacity:0!important;pointer-events:none}#cook{position:fixed;inset:0;z-index:28;touch-action:none}#cook[hidden]{display:none}#cook *{pointer-events:none}#cook svg{position:absolute;overflow:visible}#cook p{position:absolute;left:50%;translate:-50% 0;bottom:calc(env(safe-area-inset-bottom) + 34px);width:min(calc(100vw - 32px),358px);box-sizing:border-box;margin:0;padding:13px 16px;border:2px solid ${EDGE};border-radius:14px;background:linear-gradient(#4f4069,#3b2e55);color:#fff1d9;font:500 16px/1.3 Fredoka,sans-serif;text-align:center}`;document.head.append(css);
  const mkEl=(t,id,cls)=>{const e=document.createElement(t);e.id=id;if(cls)e.className=cls;e.hidden=true;document.body.append(e);return e};
  const pack=mkEl('div','pack'),use=mkEl('button','use','call'),pot=mkEl('div','cook');
  /* the red seal that closes it */
  const SEAL=`<svg viewBox="0 0 46 46" width="46" height="46" aria-hidden="true"><path d="M23 3c5 0 6 3 10 4 5 1 8 4 8 9 0 4 2 5 2 8s-3 5-3 9c0 5-5 7-9 7-3 0-5 3-8 3s-5-2-9-3c-5-1-8-3-8-8 0-4-3-5-3-9s3-5 3-9c0-5 5-6 8-7 4-1 5-4 9-4Z" fill="#b8325c" ${OUT}/><path d="M16.500 16.500l13 13M29.500 16.500l-13 13" stroke="#ffe3ea" stroke-width="4.200" stroke-linecap="round"/></svg>`;
  let open_=null,then_=null;
  function shut(v){if(!open_)return;const f=then_;open_=then_=null;pack.classList.add('off');setTimeout(()=>{if(!open_)pack.hidden=true},190);const b=$('bagb');if(b)b.setAttribute('aria-expanded','false');if(f)f(v===true)}
  /* w, h: how big it is drawn. It gets smaller on small screens */
  function show_(what,w,h,html,x,y){open_=what;pack.innerHTML=`<div class="w" style="width:${w}px;height:${h}px">${html}<button class="x" aria-label="Close" style="left:${x}px;top:${y}px">${SEAL}</button></div>`;const fit=()=>pack.firstChild.style.setProperty('--k',Math.min(1.12,(innerWidth-26)/w,(innerHeight-70)/(h+70)).toFixed(3));fit();pack.hidden=false;void pack.offsetWidth;pack.classList.remove('off');pack.querySelector('.x').onclick=shut;HUG.stop();return pack.firstChild}
  pack.addEventListener('click',e=>{if(e.target===pack)shut()});addEventListener('keydown',e=>{if(e.code==='Escape'&&open_)shut()});
  /* what's in the bag. The recipe you're working on is pinned to it */
  function bag(sel){const l=Object.keys(THINGS).filter(k=>has(k)),b=sv.brew&&BOOK[sv.brew],n=Math.max(8,Math.ceil(l.length/4)*4),cells=Array.from({length:n},(_,i)=>{const k=l[i];return k?`<button class="cell${k===sel?' on':''}" data-k="${k}" aria-label="${THINGS[k][0]}">${svg(k,44)}<span class="n">${count(k)}</span></button>`:'<div class="cell no"></div>'}).join('');
    const w=show_('bag',360,330,`<svg viewBox="0 0 360 330" width="360" height="330" style="position:absolute;inset:0;overflow:visible" aria-hidden="true"><defs><linearGradient id="bg1" x2="0" y2="1"><stop offset="0" stop-color="#b87a4e"/><stop offset="1" stop-color="#7d4c34"/></linearGradient><linearGradient id="bg2" x2="0" y2="1"><stop offset="0" stop-color="#8f5c3f"/><stop offset="1" stop-color="#a86d47"/></linearGradient></defs>
      <path d="M44 78C30-34 330-34 316 78" fill="none" stroke="${EDGE}" stroke-width="21"/><path d="M44 78C30-34 330-34 316 78" fill="none" stroke="#7d4c34" stroke-width="15"/><path d="M41 70C36-28 324-28 319 70" fill="none" stroke="#a86d47" stroke-width="4"/>
      <path d="M30 66C34 40 60 34 90 34H270c30 0 56 6 60 32l8 44H22Z" fill="url(#bg2)" stroke="${EDGE}" stroke-width="3" stroke-linejoin="round"/><path d="M16 92C16 80 26 76 38 76H322c12 0 22 4 22 16l8 190c1 26-14 40-38 40H46c-24 0-39-14-38-40Z" fill="url(#bg1)" stroke="${EDGE}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M24 96c0-7 6-11 14-11H322c8 0 14 4 14 11" fill="none" stroke="#d9a070" stroke-width="3" stroke-linecap="round"/><path d="M30 118c0-9 6-14 15-14H315c9 0 15 5 15 14l6 152c1 20-9 30-27 30H51c-18 0-28-10-27-30Z" fill="#3b2540" stroke="${EDGE}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M162 302h36v18c0 6-4 9-9 9h-18c-5 0-9-3-9-9Z" fill="#eeb062" stroke="${EDGE}" stroke-width="3" stroke-linejoin="round"/></svg>
      <h2 style="position:absolute;left:0;right:0;top:45px;text-align:center;color:#fff1d9;font-size:27px">Your bag</h2><div style="position:absolute;left:43px;top:120px;display:grid;grid-template-columns:repeat(4,62px);gap:11px 9px">${cells}</div>
      <div style="position:absolute;left:30px;right:30px;top:266px;text-align:center;font:500 14px/1.2 Fredoka,sans-serif;color:#fff1d9">${sel?THINGS[sel][1]:l.length?'':'Nothing in it yet.'}</div>
      ${b?`<div class="slip" style="left:-4px;top:-58px;width:150px;box-sizing:border-box"><b>${b.n}</b>${b.need.map(([k,n])=>{const t=n+' '+THINGS[k][0].toLowerCase();return has(k,n)?`<s>${t}</s>`:t+` (${count(k)})`}).join('<br>')}<br><s>${b.have.map(k=>THINGS[k][0].toLowerCase()).join(', ')}</s><i></i></div>`:''}`,318,54);
    w.querySelectorAll('.cell[data-k]').forEach(e=>e.onclick=()=>bag(e.dataset.k));$('bagb').setAttribute('aria-expanded','true')}
  /* the recipe book, open at one page. go: what the button says, f: what it does */
  function recipe(k,go_,f){const b=BOOK[k],rows=b.need.map(([i,n])=>`<div class="row">${svg(i,30)}<span>${THINGS[i][0]}</span>${has(i,n)?TICK:`<b>${count(i)}/${n}</b>`}</div>`).join('')+b.have.map(i=>`<div class="row">${svg(i,30)}<span>${THINGS[i][0]}</span>${TICK}</div>`).join('');
    const w=show_('recipe',370,330,`<svg viewBox="0 0 370 330" width="370" height="330" style="position:absolute;inset:0;overflow:visible" aria-hidden="true"><defs><linearGradient id="pgl" x2="1"><stop offset="0" stop-color="#f7ecc9"/><stop offset=".86" stop-color="#ecd9a8"/><stop offset="1" stop-color="#c9ae78"/></linearGradient><linearGradient id="pgr" x1="1" x2="0"><stop offset="0" stop-color="#f7ecc9"/><stop offset=".86" stop-color="#ecd9a8"/><stop offset="1" stop-color="#c9ae78"/></linearGradient></defs>
      <path d="M185 320l-9 24 9-6 9 6Z" fill="#cf4a72" ${OUT}/><rect x="2" y="8" width="366" height="316" rx="15" fill="#4b7a5a" ${OUT}/><path d="M12 24C60 12 140 12 185 24V314C140 304 60 304 12 314Z" fill="url(#pgl)" ${OUT}/><path d="M358 24C310 12 230 12 185 24V314C230 304 310 304 358 314Z" fill="url(#pgr)" ${OUT}/>
      ${[[2,8,1,1],[368,8,-1,1],[2,324,1,-1],[368,324,-1,-1]].map(([x,y,a,c])=>`<path transform="translate(${x} ${y}) scale(${a} ${c})" d="M0 24V8Q0 0 8 0H24Z" fill="#eeb062" ${OUT}/>`).join('')}</svg>
      <div style="position:absolute;left:16px;top:24px;width:166px;height:286px;display:grid;align-content:center;justify-items:center;gap:20px">${svg(k,104)}<p class="tale">${b.tale}</p></div>
      <div style="position:absolute;left:190px;top:24px;width:164px;height:286px"><h2 style="color:#6a3557;margin:12px 0 14px 10px;font-size:24px">${b.n}</h2><div style="padding:0 14px 0 8px">${rows}</div><p class="tale" style="font-size:14.5px;padding:2px 8px 0 0">${ready(k)?'':b.hint}</p>${go_?`<button class="go">${go_}</button>`:''}</div>`,336,-16);
    then_=f||null;const g=w.querySelector('.go');if(g)g.onclick=()=>shut(true)}

  /* ---- the pot. First you swipe across it to cut it, then you draw circles to stir ---- */
  let brew_=null;
  function potOff(){pot.hidden=true;document.body.classList.remove('cooks')}
  function cook(k,done){brew_={k,ph:'cut',n:0,done,a:0,last:null,turn:0,from:null,t:0};pot.hidden=false;document.body.classList.add('cooks');board()}
  function board(){const q=brew_,k=Math.min(1,(innerWidth-30)/354,(innerHeight-250)/270),w=354*k,h=270*k,x=(innerWidth-w)/2,y=Math.max(56,innerHeight*.40-h/2),i0=BOOK[q.k].need[0][0];q.box=[x,y,w,h];
    const cuts=[...Array(q.n)].map((_,i)=>{const c=96+i*50;return L_(`M${c-16} 42L${c+14} 190`,'#fff3d4',5)}).join('');
    pot.style.background='#140b2699';pot.innerHTML=`<svg viewBox="0 0 354 270" width="${w}" height="${h}" style="left:${x}px;top:${y}px" aria-hidden="true"><defs><linearGradient id="bd" x2="1" y2="1"><stop offset="0" stop-color="#d9a672"/><stop offset="1" stop-color="#b07a4c"/></linearGradient></defs>
      ${P_('M20 40C20 28 28 22 40 22H262c14 0 22 8 22 20v24h36c16 0 24 8 24 20v38c0 12-8 20-24 20H284v84c0 14-8 22-22 22H40c-12 0-20-8-20-20Z','#7d5338',`stroke="${EDGE}" stroke-width="3" stroke-linejoin="round" transform="translate(0 9)"`)}${P_('M20 40C20 28 28 22 40 22H262c14 0 22 8 22 20v24h36c16 0 24 8 24 20v38c0 12-8 20-24 20H284v84c0 14-8 22-22 22H40c-12 0-20-8-20-20Z','url(#bd)',OUT)}
      ${L_('M34 62H150M176 62H268M34 104H92M34 156H130M232 156H270M34 206H210','#a06c42',2.2)}<circle cx="318" cy="105" r="9" fill="#3b2540" ${OUT}/><g transform="translate(58 34) scale(2.900)">${pic(i0)}</g>${cuts}</svg><p>${q.n?['','Two more','One more'][q.n]:'Swipe across it to cut it'}</p>`}
  function ring_(){const q=brew_,[X,Y]=q.c,R=q.R,u=lim(q.turn/3,0,1),n=u*6.2832,arc=(a)=>{const l=[];for(let i=0;i<=40;i++){const v=-1.57+a*i/40;l.push((C(v)*R).toFixed(1)+' '+(S(v)*R*.86).toFixed(1))}return'M'+l.join('L')};
    pot.style.background='none';if(!q.drawn){q.drawn=1;pot.innerHTML='<svg width="1" height="1" aria-hidden="true"></svg><p>Draw circles to stir</p>'}const s=pot.firstChild;s.style.left=X+'px';s.style.top=Y+'px';const h=q.last?0:1,v=-1.57+(q.t*2.6)%6.2832;
    s.innerHTML=L_(arc(6.28),EDGE,15,'opacity=".55"')+L_(arc(6.28),'#fff1d9',5,'stroke-dasharray="2 13" opacity=".9"')+(u>.01?L_(arc(n),EDGE,15)+L_(arc(n),'#ffd98a',8):'')+(h?`<circle cx="${(C(v)*R).toFixed(1)}" cy="${(S(v)*R*.86).toFixed(1)}" r="13" fill="#fff4d8" stroke="${EDGE}" stroke-width="3"/>`:'')}
  const XY=e=>[e.clientX,e.clientY];
  pot.addEventListener('pointerdown',e=>{if(!brew_)return;try{pot.setPointerCapture(e.pointerId)}catch(q){}brew_.from=XY(e);brew_.last=brew_.ph==='stir'?Math.atan2(e.clientY-brew_.c[1],e.clientX-brew_.c[0]):null;e.preventDefault()});
  pot.addEventListener('pointermove',e=>{const q=brew_;if(!q||!q.from)return;
    if(q.ph==='cut'){const l=Math.hypot(e.clientX-q.from[0],e.clientY-q.from[1]),[x,y,w,h]=q.box,mx=(e.clientX+q.from[0])/2,my=(e.clientY+q.from[1])/2;if(l>88*Math.min(1,w/354)&&mx>x&&mx<x+w&&my>y-20&&my<y+h+20){q.from=null;q.n++;try{navigator.vibrate&&navigator.vibrate(14)}catch(v){}if(q.n<3)board();else{board();q.ph='wait';q.t=0}}return}
    if(q.ph==='stir'){const a=Math.atan2(e.clientY-q.c[1],e.clientX-q.c[0]);if(q.last!==null&&Math.hypot(e.clientX-q.c[0],e.clientY-q.c[1])>14){const d=wrap(a-q.last);q.turn+=Math.min(.09,A(d)/6.2832);q.spin=lerp(q.spin||0,d,.4)}q.last=a}});
  const up_=()=>{if(brew_){brew_.from=null;brew_.last=null}};pot.addEventListener('pointerup',up_);pot.addEventListener('pointercancel',up_);
  function cookStep(dt){const q=brew_;if(!q)return;q.t+=dt;if(!room){brew_=null;potOff();SCENE.free();return}
    if(q.ph==='wait'&&q.t>.45){q.ph='pour';q.t=0;pot.innerHTML='';pot.style.background='none';SCENE.shot({x:-2.0,y:1.75,z:-.35,k:.52})}
    else if(q.ph==='pour'){/* in it goes */if(q.t<.8&&dice()<40*dt)art.spark(-2.05+(dice()-.5)*.5,3.1-q.t*.6,-.75+(dice()-.5)*.5,[0xd3b2f7,0xffe9a0,0x8dbd76][dice()*3|0],1,1.4,.06);if(q.t>1){q.ph='stir';q.t=0;q.turn=0}}
    else if(q.ph==='stir'){const c=onScreen(-2.05,2.62,-.75),e=onScreen(-1.45,2.62,-1.35);q.c=c;q.R=lim(Math.hypot(e[0]-c[0],e[1]-c[1])*1.0,54,104);ring_();if(q.last!==null&&dice()<30*dt)art.spark(-2.05+(dice()-.5)*.7,2.7,-.75+(dice()-.5)*.7,[0xe3c8ff,0xc99bff,0xfff1d9][dice()*3|0],1,1.3,.055);if(q.turn>=3){q.ph='end';q.t=0;pot.innerHTML='';for(let i=0;i<5;i++)art.spark(-2.05,2.8,-.75,[0xffe9a0,0xe3c8ff,0xffd35a][i%3],7,2.8,.075)}}
    else if(q.ph==='end'&&q.t>.7){const b=BOOK[q.k];brew_=null;potOff();for(const[i,n]of b.need)add(i,-n);add(q.k);if(sv.brew===q.k)sv.brew=null;keep();SCENE.free();q.done&&q.done()}}

  /* ---- things to use at home: where she stands next to them, and what the button says ---- */
  const SPOTS={herbs:{x:-3.35,z:2.15,at:[-3.9,2.45,1.75],t:'Recipes'},map:{x:2.9,z:-.45,at:[2.3,2.5,.05],t:'The map'},pot:{x:-.75,z:-.75,at:[-2.05,3.3,-.75],t:'Brew'},desk:{x:1.55,z:-3.25,at:[.9,2.6,-4.1],t:'Spells'}};
  let near_=null,glows=null;
  /* what she can do there right now. The story can want something else first */
  const offers=()=>{const l=[];for(const k in SPOTS){const t=TUTOR.offer(k);if(t)l.push([k,t===true?SPOTS[k].t:t])}return l};
  function useStep(dt){if(!room||SCENE.busy||NAVE.in||trip||climb||up||brew_||open_||TALK.on()||emb||busy()){if(near_){near_=null;use.hidden=true}if(glows)for(const g of glows)g.visible=false;return}
    const T=STAGE();if(!glows)glows=Object.keys(SPOTS).map(k=>{const o=new THREE.Sprite(T.glintM()),[x,y,z]=SPOTS[k].at;o.position.set(x+.5,y+.1,z+.5);o.renderOrder=9;o.userData.k=k;scene.add(o);return o});
    const l=offers(),want=TUTOR.wants();for(const g of glows){g.visible=g.userData.k===want;if(g.visible)g.scale.setScalar(.75+.25*S(now2*3.4))}
    let b=null,bd=1.25;for(const[k,t]of l){const s=SPOTS[k],q=Math.hypot(P.position.x-s.x,P.position.z-s.z);if(q<bd&&A(P.position.y-1.5)<.6){bd=q;b=[k,t]}}
    if(!b){if(near_){near_=null;use.hidden=true}return}if(!near_||near_[0]!==b[0]||near_[1]!==b[1]){near_=b;use.textContent=b[1];use.hidden=false}
    const[x,y,z]=SPOTS[b[0]].at,[a,c]=onScreen(x,y+.55,z),w=use.offsetWidth/2+8;use.style.transform=`translate(${(lim(a,w,cw-w)-use.offsetWidth/2).toFixed(1)}px,${lim(c-46,70,ch-240).toFixed(1)}px)`}
  use.addEventListener('click',()=>{if(near_){const k=near_[0];near_=null;use.hidden=true;HUG.stop();TUTOR.uses(k)}});
  /* for the ones who play with a keyboard */
  addEventListener('keydown',e=>{if(e.code==='KeyE'&&!e.repeat&&near_)use.click()});

  /* the first of her things, next to the grimoire and the map */
  const btn=document.createElement('button');btn.id='bagb';btn.setAttribute('aria-label','Bag');btn.setAttribute('aria-expanded','false');btn.innerHTML=`<svg viewBox="0 0 66 68" aria-hidden="true"><g ${OUT}>${L_('M13 27C10 2 56 2 53 27',EDGE,8.500)}${L_('M13 27C10 2 56 2 53 27','#a86d47',3.200)}${P_('M8 27C8 22 12 20 17 20H49c5 0 9 2 9 7l3 28c.5 6-3 9-9 9H14c-6 0-9.500-3-9-9Z','#9c6442')}${P_('M8 26C9 20.500 13 19 17 19H49c4 0 8 1.500 9 7 1 10-10 19-25 19S7 36 8 26Z','#c08355')}${P_('M27.500 40h11v11.500c0 2-1.500 3.500-3.500 3.500h-4c-2 0-3.500-1.500-3.500-3.500Z','#eeb062')}</g>${L_('M14 24.500C22 22.500 44 22.500 52 24.500','#e3b083',2)}</svg>`;
  $('kit').prepend(btn);btn.addEventListener('click',()=>{if(open_)shut();else if(!SCENE.busy)bag()});
  addEventListener('resize',()=>{if(brew_&&brew_.ph==='cut')board();if(open_)shut()});
  return{THINGS,BOOK,nodes,pins,count,has,add,ready,wants,step,tap,steer,enough,bag,recipe,cook,shut,svg,get going(){return!!go},stop(){go=null},get bend(){return bend},get open(){return open_},get cooking(){return brew_},indoors(dt){cookStep(dt);useStep(dt)},quit(){brew_=null;potOff();use.hidden=true;near_=null;shut()},SPOTS,use}})();
