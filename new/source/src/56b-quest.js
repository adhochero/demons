/* ================= the way to the next familiar =================
   One bar under the others, in the color of fear. What comes off a devil goes into her, and from there into the bar. When it's full, one of them may come along. See sv.help, and the end of the first fight, where it fills up with a single one.
   In the last night it's the faces of everybody who came with her. Whoever has to rest goes dark. See falls4 */
const HELPBAR=(()=>{const el=$('helps'),al=$('mates'),PIC='<svg viewBox="0 0 34 34" aria-hidden="true"><path d="M7 15C5 9 4 5 5 2c4 1 7 3 9 5M27 15c2-6 3-10 2-13-4 1-7 3-9 5" fill="#b2305a" stroke="#251b38" stroke-width="3.400" stroke-linejoin="round"/><path d="M17 31C8 25 4 20 4 14.500A7 7 0 0 1 17 11a7 7 0 0 1 13 3.500C30 20 26 25 17 31Z" fill="#ff8fb2" stroke="#251b38" stroke-width="3.700" stroke-linejoin="round"/><circle cx="12.500" cy="17" r="2.200" fill="#251b38"/><circle cx="21.500" cy="17" r="2.200" fill="#251b38"/></svg>';
  /* own: how full it is in the first fight. late: it waits until the last wisp has reached her */
  let was='',with_='',t=0,own=0,late=null,now_=0;
  function paint(pop){const T_=TUTOR.tale,q=T_.help,m=T_.mates,k_=m?m.map(o=>o.join()).join('|'):'';al.hidden=!m;if(k_!==with_){with_=k_;al.className=m&&m.length>6?'many':'';al.innerHTML=m?m.map(([k,r])=>`<b class="${r?'off':''}${r&&k===pop?' pop':''}">${badge(k)}</b>`).join(''):''}
    const v=!m&&!TUTOR.no('meter')&&!q.all;el.hidden=!v;if(!v){was='';late=null;there();return}if(late&&!late.in)return;
    const k=TUTOR.on?own:Math.min(1,q.n/q.need),full=TUTOR.on?own>=1:q.full,key='bar'+k.toFixed(3)+(full?'!':'');if(key===was)return;if(!was){el.className='new';el.innerHTML='<i style="width:'+(now_*100).toFixed(1)+'%"></i>'+PIC;void el.offsetWidth}was=key;now_=k;el.firstChild.style.width=(k*100).toFixed(1)+'%';el.classList.toggle('full',full)}
  /* one more wisp, the same as all the others: out of her, and up into the bar. It stays as far away from the camera as she is, so it doesn't get bigger on the way */
  const T_IN=.72,GAP=.10,V_=new THREE.Vector3();let ws=[];
  function goes(t){const r=el.getBoundingClientRect(),X=r.left+r.width*Math.max(.15,now_),Y=r.top+r.height/2,H=P.position;V_.set(H.x,H.y+.95,H.z).project(cam);const z=V_.z,x0=V_.x,y0=V_.y,x1=X/cw*2-1,y1=1-Y/ch*2;
    ws.forEach((w,i)=>{const u=Math.min(1,(t-i*GAP)/T_IN);if(u<0||w===0)return;if(!w)w=ws[i]=art.wisp();const k=u*u*(3-2*u),e=Math.sin(u*Math.PI),s=i===1?-1:1;V_.set(x0+(x1-x0)*k+e*(.16-.07*i)*s,y0+(y1-y0)*k-e*.05*(i-1),z).unproject(cam);w.position.copy(V_);if(u>=1){w.userData.fade=.001;ws[i]=0}})}
  const there=()=>{for(const w of ws)if(w)w.userData.fade=.001;ws=[]};
  return{paint,/* another one helped */pop(){if(TUTOR.tale.mates)paint();else if(late&&late.in)late.again=true;else late=late||{t:0,f:0}},
    /* the first fight: how full, and whether a wisp brings it */first(k,wisp){own=k;there();late=wisp?{t:9,f:0}:null;if(!wisp)paint()},
    step(dt){const L=late;if(!L){if((t-=dt)<=0){t=.5;paint()}return}
      if(!L.f){/* the last ones are still on their way to her */if((L.t+=dt)>.35&&!wisps.length||L.t>3){L.f=.0001;ws=el.hidden?[]:[null,null,null]}return}
      L.f+=dt;goes(L.f);if(!L.in&&L.f>=T_IN){L.in=true;paint();SND.play('got',{i:2,v:.6});SND.play('wisp',{v:.7,r:.8,gap:0})}if(L.f>T_IN+GAP*2+.03){there();late=L.again?{t:0,f:0}:null}}}})();
/* ================= what she's doing right now =================
   One card under the map, the book and the bag: the thing she's after at the moment. The lights lead there, and the cross on the map is where it is. A tap opens the rest of her list under it. Whatever she taps there is what it's about from then on, and the list closes again.
   When something is done the card says so for a moment, and then it goes on with the next one. What's new slides in underneath, and after that it's in the list.
   Everything the lights do is decided here, and nowhere else. First the place she has tapped on the map herself (mine), until she's there. Then the one on the card.
   sv.act: which one it is, sv.mine: her own place */
const QUEST=(()=>{
  const el=document.createElement('section');el.id='quest';el.hidden=true;el.setAttribute('aria-label','What to do next');el.innerHTML='<button class="card" aria-expanded="false"></button><div class="new" hidden></div><div class="more" hidden></div>';document.body.append(el);
  const[card,slip,more]=el.children,key=o=>(o.night?'n|':'')+o.t,TICK='<svg class="ck" viewBox="0 0 24 24" width="21" height="21" role="img" aria-label="Done"><path d="M5 12.500l5 5L19.500 7" fill="none" stroke="#3f9a55" stroke-width="4.400" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  let cur=null,now_=[],later=[],open=false,look=0,msg=null,slipT=0,was=null,hour='',shown='',L=[],st=0,own=false,there=null,asked=null,off=null,/* she has picked this one herself */hand=null;const ticks=[],news=[];
  const fight=()=>demons.some(d=>d.mad&&!d.dead&&!d.stun&&dist2(d.g.position,P.position)<18),
    /* not in a scene, and not while there's a window */
    ready=()=>!TUTOR.on&&sv.tut>=99&&sv.ch>1&&!HOME.on&&!WARD.on&&!trip&&!me.down&&!TALK.on()&&!SCENE.busy&&!TUTOR.holds&&!TUTOR.tale.acts&&!BAG.open&&!BAG.cooking&&chart.hidden&&book.hidden;
  const pic=(k,n)=>NOTES.pic(k).replace(/"34"/g,`"${n}"`),tx=(o,pre='')=>`<span><b>${o.t}</b>${o.s?`<small>${pre}${o.s}</small>`:''}</span>`;
  /* what there is to do. Something small to fall back on never stays on the card once there's anything else, and neither does what has to wait until it's dark (or until the morning). Unless she has picked it herself */
  function read(){const q=NOTES.lists();now_=q.now;later=q.later;const all=[...now_,...later],h=sv.hour+':'+(sv.day||0);let o=all.find(o=>key(o)===sv.act);if(hour!==h){hour=h;was=null;hand=null;if(o&&!now_.includes(o))o=null}
    if(o&&(o.low||!now_.includes(o))&&hand!==key(o)&&now_.some(q=>!q.low))o=null;if(!o)o=now_.find(q=>!q.low)||now_[0]||later.find(q=>!q.low)||null;if(!cur||!o||key(cur)!==key(o)){there=null;st=Math.min(st,.1)}cur=o;const k=o?key(o):null;if(sv.act!==k){sv.act=k;keep()}
    const s=new Set(all.map(key));if(was)for(const q of now_)if(!was.has(key(q))&&!q.low&&q!==o)news.push(q);was=s}
  function paint(){const o=msg||cur;if(!o){card.hidden=true;return}card.hidden=false;const n=msg?0:now_.length+later.length-1,t=pic(o.k,30)+tx(o,!msg&&later.includes(o)?later.wait||'':'')+(msg?TICK:n>0?`<i>${open?'':'+'+n}<svg viewBox="0 0 16 10" width="11" height="7" aria-hidden="true"><path d="M2 2l6 6 6-6" fill="none" stroke="#7a5a4a" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/></svg></i>`:'');
    if(t!==shown){const a=shown;shown=t;card.innerHTML=t;card.className='card'+(msg?' ok':'');if(a&&!open&&!lazy.matches)card.animate([{transform:'translateX(14px)',opacity:.2},{transform:'none',opacity:1}],{duration:260,easing:'ease-out'})}}
  /* the rest of it. What has to wait is further down, and at the very end is what's done already */
  function rows(){L=[];const row=(o,pre)=>{const g=o.go&&o.go();L.push(o);return`<button data-i="${L.length-1}"${g?'':' class="still"'}>${pic(o.k,28)}<span><b>${o.t}</b>${o.s?`<small>${pre||''}${o.s}</small>`:''}${o.r?`<small class="get">You get: ${GIFTS.pic(o.r)}${o.r==='neck:silk'?'New scarf':GIFTS.name(o.r)}</small>`:''}</span></button>`},n=DAY.night,a=now_.filter(o=>o!==cur),b=later.filter(o=>o!==cur),d=(sv.today||[]).filter(q=>!!q.n===n);
    more.innerHTML=a.map(o=>row(o)).join('')+(b.length?`<p>${n?'Tomorrow':'Tonight'}</p>`+b.map(o=>row(o)).join(''):'')+(d.length?'<p>Done</p>'+d.map(q=>`<div class="did">${pic(q.k,22)}<span><b>${q.t}</b><small>${q.s}</small></span>${TICK}</div>`).join(''):'')}
  function toggle(v){open=v;card.setAttribute('aria-expanded',v);el.classList.toggle('open',v);more.hidden=!v;if(v){slip.hidden=true;slipT=0;rows();more.scrollTop=0;if(!lazy.matches)more.animate([{transform:'translateY(-10px)',opacity:0},{transform:'none',opacity:1}],{duration:200,easing:'ease-out'})}shown='';paint();SND.play(v?'page':'tap',{v:.5})}
  card.addEventListener('click',()=>{if(msg)return;if(open)toggle(false);else if(now_.length+later.length>1||(sv.today||[]).length)toggle(true);else{off=null;own=false;sv.mine=null;st=0}});
  more.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const o=L[+b.dataset.i];if(!o||b.classList.contains('still')&&!o.go)return;pick(o);toggle(false)});
  function pick(o){hand=sv.act=key(o);cur=o;off=null;own=false;sv.mine=null;there=null;st=0;keep();shown='';paint()}
  addEventListener('pointerdown',e=>{if(open&&!el.contains(e.target))toggle(false)},true);
  /* where it goes on. The story sometimes knows better than the list: one step of what's on the card */
  function goal(){const a=TUTOR.tale.aim;if(!cur)return a;const g=cur.go&&cur.go();return cur.main&&a&&(!g||a[2]===g[2])?a:g}
  function steer(dt){if((st-=dt)>0)return;st=.3;if(trip||climb||me.down)return;const m=TRAIL.mark;if(own){if(m)return;own=false;sv.mine=null;keep();st=1.5;return}
    const g=goal(),athome=room&&!NAVE.in;if(!g||off===g[2]||TUTOR.tale.still||athome&&/^(home|your place|your pot)$/.test(g[2])){if(m)TRAIL.clear();if(!g)there=null;return}
    const p=room&&NAVE.in?NAVE.outside:P.position,d=athome?99:Math.hypot(p.x*RT.x+p.z*RT.z-g[0],p.x*F.x+p.z*F.z-g[1]);
    if(m){if(!asked||asked[2]!==g[2]||Math.hypot(asked[0]-g[0],asked[1]-g[1])>6&&d>9){asked=g;TRAIL.set(...g)}return}
    /* she's there. They come back if she walks away again */if(there===g[2]){if(d<14)return;there=null}if(d<4||asked&&asked[2]===g[2]&&d<6.5){there=g[2];return}asked=g;TRAIL.set(...g)}
  /* how far down the card goes, for whatever is between x0 and x1 on the screen. Nobody's words end up under it */
  let box_=null;const under=(x0,x1)=>!el.hidden&&box_&&x1>box_.left-5&&x0<box_.right+5?box_.bottom+8:0;
  function step(dt){const v=ready();if(el.hidden===v){el.hidden=!v;if(!v&&open)toggle(false)}steer(dt);if(TUTOR.on||sv.ch<2){cur=null;was=null;return}
    if((look-=dt)<=0){look=.35;read();if(!open)paint();box_=v&&!card.hidden?card.getBoundingClientRect():null}if(!v)return;el.classList.toggle('dim',!open&&fight());
    if(msg){if((msg.T-=dt)<=0){msg=null;read();paint()}}else if(ticks.length&&!open){const[k,t,s]=ticks.shift();msg={k,t,s,T:2.6};paint();SND.play('page',{v:.45})}
    else if(slipT>0){slipT-=dt;if(slipT<=0){slip.classList.remove('on');setTimeout(()=>{if(slipT<=0)slip.hidden=true},320)}}
    else if(news.length&&!open){const l=news.splice(0).filter(o=>o!==cur&&now_.some(q=>key(q)===key(o))).slice(-2);if(l.length){slip.innerHTML=l.map(o=>`<div>${pic(o.k,24)}${tx(o)}</div>`).join('');slip.hidden=false;void slip.offsetWidth;slip.classList.add('on');slipT=3+l.length;SND.play('page',{v:.45})}}
    /* once: what this is */if(!open&&!msg&&now_.length+later.length>1&&sayT<=0&&!MIND.on&&!sv.know.includes('card')&&!TUTOR.tip){sv.know.push('card');TUTOR.has.add('card');keep();say('What you’re doing now is up here. Tap it to see everything else.',4.4)}}
  return{step,pick,under,get cur(){return cur},get open(){return open},get list(){return[...now_,...later]},get goal(){return goal()},
    /* something's done */done(k,t,s){ticks.push([k,t,s])},
    /* the one with this name, if it's on the list */to(t){read();const o=[...now_,...later].find(o=>o.t===t);if(o)pick(o)},
    /* her own place on the map, and away with it */mine(r,f,n){own=true;off=null;sv.mine=[r,f,n||''];TRAIL.set(r,f,n);keep()},off(){const g=goal();if(!own&&g)off=g[2];own=false;sv.mine=null;TRAIL.clear()},get own(){return own},
    /* look again right away */kick(){st=0},again(){cur=null;was=null;msg=null;hour='';shown='';off=there=asked=null;own=false;sv.mine=null;ticks.length=news.length=0;slipT=0;slip.hidden=true;if(open)toggle(false)}}})();
