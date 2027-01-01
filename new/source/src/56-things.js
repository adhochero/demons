/* ================= her things: the grimoire and the map ================= */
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
    BAG.add(k,-1);s.sip=.85;if(eat){SND.play('berry');SND.play('berry',{at:.22,v:.7,r:.9})}else SND.play('drink');s.c=eat?0xffe0a0:TINT[k];if(heals)s.left+=eat?BITE:100;else{s.t[k]=LONG;if(k==='wind'){st.v=100;st.wait=0}}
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
/* ================= what people give her =================
   Nobody pays her. When she has helped somebody they give her what they have: something to wear, a recipe that has been in the family, or something to eat. Everybody has a few things of their own, each of them once, and after that there's always something to eat.
   They say what it is when they ask her, so she knows what it's for before she says yes.
   What it is: 'hat:straw' and so on is something to wear, 'r:' and a recipe is a page for her recipe book, everything else goes into her bag. After that: how they offer it, and what they say when they hand it over.
   story: what she gets for the big things, with the word for what has to be done for that. If somebody still owes her that they tell her when she comes by */
const GIFTS=(()=>{
  /* story: what she gets for the big things. list: each of them once, food: always. After each: what they say when they hand it over, if anything */
  const OF={
    farmer:{story:['hat:straw','knees'],list:[['r:dye:orange','My grandmother dyed everything with this. Even the goat.']],food:['pie'],nice:'It suits you, dear!'},
    girl:{list:[['r:dye:pink']],food:['apple','+I only licked it once.']},
    digger:{list:[['coat:robe','It has only been worn once.'],['r:dye:black']],food:['biscuit','They’re only called that.'],nice:'It looks a lot better on you.'},
    seamstress:{story:['neck:silk','scarf'],list:[['r:dye:blue'],['coat:long','With stars on it. I don’t know why, dear. You look like somebody who’s up at night.']],food:['cake'],nice:'Turn around, dear. Oh, lovely!'},
    shepherd:{story:['coat:wool','coat'],list:[['r:dye:white']],food:['cheese','The sheep made it. I only helped.'],nice:'It looks better on you than on them!'},
    baker:{list:[['r:dye:yellow','We had a lot of yellow curtains.'],['neck:kerchief']],food:['bread'],nice:'Now you look like one of us!'},
    woodcutter:{list:[['r:dye:brown','You don’t see the mud anymore.'],['hat:rope']],food:['nuts'],nice:'Good. It fits.'},
    innkeeper:{list:[['r:quick']],food:['soup']},
    hunter:{list:[['r:wind','I drink this when something’s after me.'],['coat:rope']],food:['sausage'],nice:'Looks good. Watch the ropes when you climb.'}};
  /* the robe has a hood */
  const WITH={'coat:robe':['hat:hood']},wear_=k=>/^(hat|coat|neck):/.test(k),had=k=>k.startsWith('r:')?BAG.knows(k.slice(2)):given(k);
  let note=null;
  /* something to eat. The first time she also hears what it's good for */
  const bite=(k,n=1)=>{BAG.add(k,n);if(!sv.did.includes('ate')){sv.did.push('ate');note='Eat something when you’re hurt. It’s in your bag.';keep()}};
  const pic=k=>k.startsWith('r:')?`<svg viewBox="0 0 64 64" width="70" height="70" aria-hidden="true">${BAG.paper(k.slice(2))}</svg>`:wear_(k)?`<span class="wi">${WARD.icon(...k.split(':'))}</span>`:BAG.svg(k,66);
  /* what it's called, and its picture with that under it: what she'll get */
  const name=k=>k.startsWith('r:')?BAG.BOOK[k.slice(2)].n:wear_(k)?WARD.NAME[k]:BAG.THINGS[k][0],tag=(k,n)=>`<span class="deal">${pic(k)}<b>${k.startsWith('r:')?'<i>Recipe</i>':''}${n||name(k)}</b></span>`;
  /* it's hers from this moment on, even if she runs off in the middle of it. The last line has the picture */
  function hand(kind,k,l,then){const o=OF[kind],q=l.map(v=>[...v]),z=q[q.length-1];z[1]=z[1]||null;z[2]=null;z[3]=pic(k);
    if(k.startsWith('r:')){const n=k.slice(2);BAG.teach(n);note='A new page in your recipe book: '+BAG.BOOK[n].n+'.'}
    else if(wear_(k)){const all=[k,...(WITH[k]||[])],first=!sv.own.some(wear_);for(const v of all)gets(v);
      z[2]=[['Put it on',()=>{const n={};for(const v of all){const[a,b]=v.split(':');n[a]=b;n[a+'C']=''}wear(n);const p=P.position;for(const[c,m]of[[0xffe7b0,8],[0xd9c8ff,5]])art.spark(p.x,p.y+1,p.z,c,m,1.9,.055);note=first?'You can change at your wardrobe, upstairs.':null;const r=[...(o.nice?[[o.nice,'happy']]:[]),...(then||[])];return r.length?r:null}],['Save it for later',()=>{note='It’s in your wardrobe, upstairs.';return then||null}]]}
    else bite(k);
    keep();return q}
  /* only something to wear has a question after it. Everything else simply goes on */
  const tail_=(k,l,then)=>wear_(k)?l:[...l,...(then||[])];
  const owes=kind=>{const s=OF[kind]&&OF[kind].story;return!!s&&sv.did.includes(s[1])&&!had(s[0])};
  /* something of theirs that she could still get. next: what they'd offer her now */
  const all=o=>[...(o.story?[o.story]:[]),...o.list,o.food],find=(kind,k)=>all(OF[kind]).find(q=>q[0]===k),still=(kind,k)=>!!find(kind,k)&&(k===OF[kind].food[0]||!had(k)),next=kind=>(OF[kind].list.find(q=>!had(q[0])&&!(q[0]==='r:wind'&&!sv.did.includes('pepper')&&sv.ch<6))||OF[kind].food)[0],/* what she gets for the big thing */big=kind=>OF[kind].story&&!had(OF[kind].story[0])?OF[kind].story[0]:next(kind);
  /* the words that go with it. Without any the picture is next to whatever they say last */
  const words_=(t,l)=>t?[...(l||[]),LINES.bubble(t)]:l&&l.length?l:[['Here. For you.']];
  return{OF,had,pic,name,tag,bite,still,next,food:kind=>OF[kind].food[0],story_:kind=>OF[kind].story[0],big,/* for the big things. l: what they say with it, then: after that */story(kind,l,then){const s=OF[kind].story;return s&&!had(s[0])?tail_(s[0],hand(kind,s[0],l,then),then):[...l,...(then||[])]},
    /* for a small one. k: what they've promised her, l: what they say first */from(kind,k,l){if(!OF[kind])return l||[];const q=find(kind,k&&still(kind,k)?k:next(kind));return hand(kind,q[0],words_(k===OF[kind].story?.[0]?null:q[1],l))},
    asks:()=>null,
    /* where it is now, once they've finished talking */step(){if(note&&!TALK.on()&&sayT<=0&&!SCENE.busy&&!busy()){say(note,4);note=null}}}})();
/* ================= her notes =================
   Next to the map: what she wants to do today, and what has to wait until it's dark. When the light changes the list changes with it. Only what she has been told herself. What's done gets a check mark and stays until the next morning.
   A tap on one, and the lights lead to where it goes on: where the things for it grow, to the pot, or to whoever is waiting for it */
const NOTES=(()=>{
  const E_='#251b38',O_=`stroke="${E_}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`,p=(d,f)=>`<path d="${d}" fill="${f}" ${O_}/>`,l=(d,c,w=3)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const PIC={
    talk:p('M32 8C16 8 5 17 5 29c0 9 6 16 16 19l-3 11 13-10c17 1 28-8 28-20C59 17 48 8 32 8Z','#fff4d8')+'<circle cx="20" cy="29" r="3.6" fill="#5d3a5c"/><circle cx="32" cy="29" r="3.6" fill="#5d3a5c"/><circle cx="44" cy="29" r="3.6" fill="#5d3a5c"/>',
    home:p('M12 30h40v28H12Z','#f0dcae')+p('M4 34L32 8l28 26-5 5-23-21L9 39Z','#7a65a8')+p('M26 58V44c0-8 12-8 12 0v14Z','#8a5f48')+p('M42 40h6v7h-6Z','#ffd97a'),
    moon:'<circle cx="32" cy="28" r="28" fill="#c9b6ff" opacity=".45"/>'+l('M32 34C31 45 31 52 32 61',E_,7)+l('M32 34C31 45 31 52 32 61','#6f9a5a',3)+p('M31 58C21 58 15 53 13 45c10 0 16 4 18 13Z','#7fb266')+[0,1,2,3,4,5].map(i=>`<ellipse cx="32" cy="14.500" rx="6.800" ry="11.500" fill="#f3eeff" ${O_} transform="rotate(${i*60} 32 27)"/>`).join('')+'<circle cx="32" cy="27" r="5.500" fill="#ffd86a"/>',
    moon_:p('M41 7C25 8 15 20 15 33s11 24 26 24c5 0 9-1 13-4-15-1-23-10-23-22S38 11 48 9c-2-1-4-2-7-2Z','#ffe08a')+p('M49 20l2.400 5.400 5.600.6-4.200 4 1.200 5.600-5-2.800-5 2.800 1.200-5.600-4.200-4 5.600-.6Z','#fff3c8'),
    ruin:p('M8 60V30C8 14 18 6 32 6s24 8 24 24v30H43V32c0-7-4-12-11-12s-11 5-11 12v28Z','#b9aec6')+l('M8 44h13M43 40h13M17 15l8 9M47 15l-8 9M32 6v14','#251b38',2.600)+p('M43 60V48h13v12Z','#8f84a4'),
    book:p('M12 8h36c3 0 5 2 5 5v38H17c-3 0-5 2-5 5Z','#7352b8')+p('M12 56c0-3 2-5 5-5h36v7H17c-3 0-5 0-5-2Z','#efe0b8')+'<path d="M37 18a11 11 0 1 0 5 15 9 9 0 0 1-5-15Z" fill="#ffd97a"/>',
    sheep:p('M14 42c-8-1-9-12-1-14 0-9 10-12 15-6 4-6 14-5 15 1 7-2 13 4 10 11 5 4 1 12-5 11-3 5-11 5-14 1-4 4-11 3-14-1-2 1-5 0-6-3Z','#fff6e6')+p('M45 27c6-3 13 1 13 8s-5 10-9 9-7-5-6-10Z','#5a4860')+'<circle cx="51" cy="34" r="2" fill="#fff"/>'+l('M22 47v8M37 48v7',E_,5),
    sun:`<g ${O_}>`+[0,1,2,3,4,5,6,7].map(i=>`<path d="M32 3l5 10h-10Z" fill="#ffb53f" transform="rotate(${i*45} 32 32)"/>`).join('')+'<circle cx="32" cy="32" r="15" fill="#ffe08a"/></g>',
    odd:p('M32 5C19 5 11 13 11 24h11c0-6 4-9 10-9s10 3 10 8c0 9-15 9-15 21h11c0-8 15-9 15-22C53 12 45 5 32 5Z','#ffd97a')+'<circle cx="32" cy="54" r="6" fill="#ffd97a" stroke="#251b38" stroke-width="3"/>',
    web:`<circle cx="32" cy="32" r="26" fill="#efe6ff" ${O_}/>`+l('M32 7v50M7 32h50M14 14l36 36M50 14L14 50','#7d6aa8',2.600)+l('M32 19l9 4 4 9-4 9-9 4-9-4-4-9 4-9ZM32 26l4 2 2 4-2 4-4 2-4-2-2-4 2-4Z','#7d6aa8',2.600),
    silk:`<circle cx="32" cy="32" r="23" fill="#cbbaf7" ${O_}/>`+l('M14 24c10-8 26-8 36 2M11 34c12-9 32-8 42 3M17 45c8-9 24-9 32-1M22 13c-6 12-4 28 6 40M36 10c10 12 12 28 4 42','#9b86d6',2.600)+l('M50 47c5 2 8 5 9 9',E_,3.400),
    /* a good week: a small garland with flags. And the sled with its logs */
    happy:l('M4 14C18 26 46 26 60 14','#251b38',5)+l('M4 14C18 26 46 26 60 14','#c99a5a',2.200)+p('M9 20l12 5-3 17-5-5-6 3Z','#e0587c')+p('M26 26h12l1 18-7-4-7 4Z','#ffd35a')+p('M43 25l12-5 2 20-6-3-5 5Z','#6fae8a'),
    sled:p('M14 30a8 8 0 0 1 8-8h22a8 8 0 0 1 0 16H22a8 8 0 0 1-8-8Z','#a8714a')+'<circle cx="44" cy="30" r="5" fill="#ecc594"/>'+p('M8 44a7 7 0 0 1 7-7h34a7 7 0 0 1 0 14H15a7 7 0 0 1-7-7Z','#8a5a40')+'<circle cx="49" cy="44" r="4.400" fill="#ecc594"/>'+l('M5 57h48c5 0 7-3 7-8','#251b38',7)+l('M5 57h48c5 0 7-3 7-8','#d0a26e',3),
    bell:p('M11 45c6-4 6-10 6-18 0-10 7-16 15-16s15 6 15 16c0 8 0 14 6 18Z','#f0b63a')+l('M21 39c1-3 1-7 1-12 0-5 2-8 5-10','#ffe39a',3.600)+p('M26 45c0 8 12 8 12 0Z','#b9802a')+p('M29 5h6v6h-6Z','#b9802a'),
    lamp:l('M23 19c0-14 18-14 18 0',E_,5)+p('M20 19h24l5 8v26c0 3-2 5-5 5H20c-3 0-5-2-5-5V27Z','#7a659c')+p('M22 29h20v22H22Z','#ffd97a')+p('M32 33c5 5 5 9 5 11 0 3-2 5-5 5s-5-2-5-5c0-3 3-5 5-11Z','#f2893a'),
    /* the church door, with what's under the paint. And the way he went */
    paint:p('M13 59V27C13 13 21 6 32 6s19 7 19 21v32Z','#2f7a52')+l('M32 9v47','#173d2a',3)+l('M19 22l2 29M25 17l2 34M39 17l1 32M45 22v27','#9bdcb6',2.200)+'<circle cx="28" cy="37" r="2.400" fill="#ffd97a"/><circle cx="36" cy="37" r="2.400" fill="#ffd97a"/>',
    road_:p('M36 30V18L48 7l12 11v12Z','#f0dcae')+p('M33 20L48 5l15 15-4 4-11-11-11 11Z','#7a65a8')+`<path d="M8 56c10-1 8-12 16-15s14-2 20-6" fill="none" stroke="${E_}" stroke-width="8" stroke-linecap="round" stroke-dasharray=".1 10"/><path d="M8 56c10-1 8-12 16-15s14-2 20-6" fill="none" stroke="#e0506c" stroke-width="4.600" stroke-linecap="round" stroke-dasharray=".1 10"/>`,
    /* and the one with the ribbon */
    lamp_:l('M23 17c0-14 18-14 18 0',E_,5)+p('M20 17h24l5 8v24c0 3-2 5-5 5H20c-3 0-5-2-5-5V25Z','#6a5f78')+p('M22 27h20v20H22Z','#ffd97a')+p('M32 22l-11-5-2 9 13 3 13-3-2-9Z','#d83552')+p('M30 27l-7 15 6-2 3-10 3 10 6 2-7-15Z','#d83552'),
    cross:l('M15 16C25 24 38 38 49 50M48 14C38 24 25 38 14 51',E_,15)+l('M15 16C25 24 38 38 49 50M48 14C38 24 25 38 14 51','#d0405f',8.500)},
    svg=k=>PIC[k]?`<svg viewBox="0 0 64 64" width="34" height="34" aria-hidden="true">${PIC[k]}</svg>`:KINDS[k]?`<svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">${FACE[k]}</svg>`:BAG.svg(k,34),cap=t=>t[0].toUpperCase()+t.slice(1),RF=o=>[o.x*RT.x+o.z*RT.z,o.x*F.x+o.z*F.z],the=w=>TALK.NAME[w].replace('The ','the ');
  const did=k=>sv.did.includes(k),home=()=>[...RF(PORCH),'home'],church=()=>[NAVE.DOOR.or,NAVE.DOOR.of,'the church'],folk=w=>{const q=TOWN.folk.find(o=>o.kind===w);return q&&q.x<9e3?[...RF(q),the(w)]:null};
  /* one order. for_: who it's for, made: is it in her bag already, to: where they are waiting for it */
  function order(k,for_,made,to,small){const m=made?{}:BAG.missing([k]),left=Object.keys(m),name=BAG.BOOK[k].n,known=JOBS.knows(k)||small;
    return{k,t:name,done:made,s:made?(small||'It’s ready.'):'For '+for_+'. '+(!known?'It’s in your recipe book.':left.length?cap(left.map(i=>BAG.THINGS[i][0].toLowerCase()+' '+BAG.count(i)+'/'+BAG.BOOK[k].need.find(q=>q[0]===i)[1]).join(', ')):'You have everything.'),
      go(){if(made)return to&&to();if(!left.length)return home();const b=left.map(i=>[i,BAG.best(i,1)[0]]).filter(q=>q[1]).sort((a,c)=>a[1].s-c[1].s)[0];return b&&[b[1].r,b[1].f,'the '+BAG.THINGS[b[0]][0].toLowerCase()]}}}
  /* what the story is about right now. There's always something, and it always comes first. What it says is in the tale, see NOTE_ there */
  function main(take){return(TUTOR.tale.notes||[]).map(o=>{const time={night:!!o.night,late:!!o.late};const q=o.brew?order(o.brew,'',take(o.brew),null,o.s):{k:o.k,done:o.done,go:()=>{const g=typeof o.go==='function'?o.go():o.go;return g==='home'?home():g==='church'?church():typeof g==='string'?folk(g):g||null}};if(o.brew){const g=q.go;q.go=()=>{const m=take.had(o.brew);return m?typeof o.go==='string'?folk(o.go):o.go:g()};q.s=o.s+' '+q.s.replace(/^For \. /,'')}else q.s=o.s;return{...q,...time,t:o.t,r:o.r,main:true}})}
  function all(){if(TUTOR.on)return[];const left={...sv.bag},take=k=>left[k]>0&&!!left[k]--;take.had=k=>BAG.has(k);const L=main(take);
    /* and what people are waiting for. Two of them can need the same thing */
    for(const j of JOBS.open()){const q=JOBS.job(j),o=order(q.k,the(q.w),left[q.k]>0&&!!left[q.k]--,()=>folk(q.w),'It’s ready. For '+the(q.w)+'.');o.r=JOBS.pays(j);L.push(o)}
    if(sv.lost.length)L.push({k:'lost',t:'What you dropped',s:'It’s still lying where you fell.',go:()=>[...RF(sv.lost[sv.lost.length-1]),BAG.LOST]});
    return L}
  const el=document.createElement('section');el.id='notes';el.hidden=true;el.setAttribute('aria-label','Your notes');document.body.append(el);let L=[];
  const wide=()=>innerWidth>innerHeight&&innerHeight<600,TICK='<path d="M5 12.500l5 5L19.500 7" fill="none" stroke="#3f9a55" stroke-width="4.200" stroke-linecap="round" stroke-linejoin="round"/>';
  /* by day what can wait until tonight is further down, and at night it's what can wait until tomorrow. wait: it can't be done right now, and why */
  function parts(){const l=all(),n=DAY.night,done=(sv.today||[]).map(q=>({...q,tick:true})),now_=l.filter(o=>n?o.night:!o.night),later=l.filter(o=>n?o.late||!o.night:o.night);
    return[{t:n?'Tonight':'Today',k:n?'moon_':'sun',items:[...now_,...done.filter(o=>!!o.n===n)]},{t:n?'Tomorrow':'Tonight',k:n?'sun':'moon_',wait:n?'':'Not before dark. ',items:later}].filter(q=>q.items.length)}
  const row=(o,i,w)=>{if(o.tick)return`<div class="did">${svg(o.k)}<span>${o.t}<small>${o.s}</small></span><svg class="ck" viewBox="0 0 24 24" width="22" height="22" role="img" aria-label="Done">${TICK}</svg></div>`;const m=TRAIL.mark,g=w===undefined?o.go():null,n=[m&&g&&m.n===g[2]?'now':'',o.main?'main':'',g?'':'still'].filter(Boolean).join(' '),tx=`${svg(o.k)}<span>${o.t}${o.s?`<small>${w||''}${o.s}</small>`:''}${o.r?`<small class="get">You get: ${GIFTS.pic(o.r)}${o.r==='neck:silk'?'New scarf':GIFTS.name(o.r)}</small>`:''}</span>${o.done?`<svg class="ck" viewBox="0 0 24 24" width="22" height="22" role="img" aria-label="Done">${TICK}</svg>`:''}`;
    return w===undefined?`<button data-i="${i}"${n?` class="${n}"`:''}>${tx}</button>`:`<div class="wait">${tx}</div>`};
  function paint(){L=[];el.innerHTML=`<h3>Your notes</h3><div>${parts().map((q,j)=>`<p class="t${q.k==='moon_'?' n':''}">${svg(q.k).replace(/34/g,'19')}${q.t}</p>`+q.items.map(o=>{if(!o.tick&&!j)L.push(o);return row(o,L.length-1,j?q.wait:undefined)}).join('')).join('')}</div>`}
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const g=L[+b.dataset.i].go();if(!g)return;const m=TRAIL.mark;if(m&&m.n===g[2])TRAIL.clear();else TRAIL.set(...g);paint()});
  return{pic:svg,all,parts,
    /* the map opens or closes. It moves up a little, so there is room for them under it. On its side a phone has room next to it */
    show(v){const q=v?parts():[],n=q.reduce((a,o)=>a+o.items.length,0);el.hidden=!n;let low=0;if(n){paint();const w=wide();el.style.maxHeight=w?'':Math.round(Math.min(innerHeight*.38,36+n*66+q.length*26))+'px';low=w?0:el.offsetHeight+2}const d=$('desk').style;d.setProperty('--low',low+'px');d.setProperty('--side',n&&wide()?'62px':'0px')},
    /* she has picked another place on the map */
    mark(){if(!el.hidden)paint()}}})();
/* ================= what's new on her list =================
   A small sheet of paper comes in from the side for a moment: in the morning with everything for that day, when something is done or somebody has asked her for something, when it gets dark, and when the night begins. It isn't a window and it never stays. A tap on it opens the map, and her notes with it */
const SLIP=(()=>{
  const el=document.createElement('button');el.id='slip';el.hidden=true;document.body.append(el);let on=false,t=0,look=.6,hour=null,was=new Set(),held=0;const ticks=[];
  const key=(q,o)=>q.k+'|'+o.t+'|'+o.k+(o.done?'|ready':''),ready=()=>!TUTOR.on&&sv.tut>=99&&!TUTOR.no('map')&&(sv.ch>2||sv.did.includes('kneeAsk')),
    quiet=()=>!trip&&!me.down&&!TALK.on()&&!SCENE.busy&&!busy()&&!TUTOR.holds&&!TUTOR.tale.acts&&!BAG.open&&!BAG.cooking&&!CAST_()&&!HOME.on&&!WARD.on;
  const CAST_=()=>demons.some(d=>d.mad&&!d.dead&&!d.stun&&dist2(d.g.position,P.position)<18);
  const line=(k,t,s,c='')=>`<span class="l ${c}">${NOTES.pic(k).replace(/34/g,'25')}<span><b>${t}</b>${s?`<small>${s}</small>`:''}</span>${c==='ok'?'<svg class="ck" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 12.500l5 5L19.500 7" fill="none" stroke="#3f9a55" stroke-width="4.400" stroke-linecap="round" stroke-linejoin="round"/></svg>':''}</span>`;
  function put(title,k,rows){el.innerHTML=`<span class="h${k==='moon_'?' n':''}">${NOTES.pic(k).replace(/34/g,'20')}${title}</span>`+rows.join('');el.hidden=false;void el.offsetWidth;el.classList.add('on');on=true;t=3+rows.length*1.15;SND.play('page',{v:.45})}
  const off=()=>{if(!on)return;on=false;el.classList.remove('on');setTimeout(()=>{if(!on)el.hidden=true},320)};
  function step(dt){if(on){t-=dt;if(t<=0||!quiet())off();return}if((look-=dt)>0)return;look=.35;if(!ready()){hour=null;was.clear();ticks.length=0;return}if(!quiet())return;
    const q=NOTES.parts(),h=sv.hour+':'+(sv.day||0),now_=new Set(),fresh=[];for(const p of q)for(const o of p.items){if(o.tick)continue;const k=key(p,o);now_.add(k);if(!was.has(k))fresh.push([p,o])}
    /* another part of the day: all of it. Otherwise only what's new, and what has just been done */
    const all=hour!==h,p=q[0];/* that was the last one, so it's about to get dark. It says so then */if(!all&&ticks.length&&p&&p.items.every(o=>o.tick)&&(held+=.35)<4.5)return;held=0;const done=ticks.splice(0);hour=h;was=now_;if(!all&&!fresh.length&&!done.length)return;
    if(all){const open=p?p.items.filter(o=>!o.tick):[];if(open.length)put(DAY.dusk?'Evening':p.t,DAY.dusk?'moon_':p.k,[...(DAY.day?[]:done.slice(-2).map(d=>line(d[0],d[1],d[2],'ok'))),...open.slice(0,4).map(o=>line(o.k,o.t,(DAY.dusk&&o.k==='home'?'That’s everything for today. ':'')+o.s))]);return}
    const s=p||{t:DAY.night?'Tonight':'Today',k:DAY.night?'moon_':'sun',items:[]},left=s.items.filter(o=>!o.tick);
    if(done.length){const n=fresh.filter(([a])=>a===p).map(a=>a[1]);put(s.t,s.k,[...done.slice(-2).map(d=>line(d[0],d[1],d[2],'ok')),...(n.length?n:left).slice(0,2).map(o=>line(o.k,o.t,o.s))]);return}
    const a=fresh[0][0];put(a.t,a.k,fresh.filter(f=>f[0]===a).slice(0,3).map(([,o])=>line(o.k,o.t,(a===p?'':a.wait||'')+o.s)))}
  el.addEventListener('click',()=>{off();if(chart.hidden&&quiet())$('mapb').click()});
  return{step,done(k,t,s){ticks.push([k,t,s])},off,/* as if nothing had been on it yet */again(){hour=null;was.clear();ticks.length=0;off()},get on(){return on}}})();
const OUTFIT_=art.looks;
/* ================= the camera comes down to her =================
   In the wardrobe, on the home screen, and while somebody makes a new character. It looks at her from close by and from almost as low as she is, so you see her and not her hat.
   at: where her feet are, yaw: from which side, pitch: from how high up, tall and wide: how many metres have to fit, mid: how high the middle of that is, open: what's between her and the camera goes away, near: nothing in the way right in front of the camera, like the leaves of a tree, free: the part of the screen that nothing lies over, left, top, right, bottom, in pixels.
   k: how far the camera has come over from where it usually is */
const VIEW={k:0,on:false,q:null,s:1.5,fov:0,p:new THREE.Vector3(),r:new THREE.Vector3(),u:new THREE.Vector3(),d:new THREE.Vector3(),m:new THREE.Matrix4(),o:new THREE.Quaternion(),/* where on the screen she is, and how big: it changes softly */f:null,
  /* now: without the way over there */
  to(q,now){VIEW.q=q;VIEW.on=true;VIEW.f=null;if(now)VIEW.k=1},free(now){VIEW.on=false;if(now)VIEW.k=0},
  step(dt){VIEW.k=Math.max(0,Math.min(1,VIEW.k+(VIEW.on?dt:-dt)*VIEW.s));const q=VIEW.q;if(!q||!VIEW.k)return;if(VIEW.on||!VIEW.f){const w=[...q.free(),q.tall,q.mid===undefined?.95:q.mid],f=VIEW.f,e=1-Math.exp(-11*dt);VIEW.f=f?f.map((v,i)=>v+(w[i]-v)*e):w}},
  apply(){const q=VIEW.q;if(!VIEW.k||!q){if(VIEW.fov){cam.fov=VIEW.fov;VIEW.fov=0;cam.near=2;coven.gone.y=hero.skin.uniforms.uAir.value=0;cam.updateProjectionMatrix()}return}
    if(!VIEW.fov)VIEW.fov=cam.fov;const e=VIEW.k*VIEW.k*(3-2*VIEW.k),[x0,y0,x1,y1,tall,mid]=VIEW.f||[...q.free(),q.tall,q.mid===undefined?.95:q.mid],W=innerWidth,H=innerHeight,F_=q.fov||24,m=Math.min((y1-y0)/tall,(x1-x0)/(q.wide||1.5)),D=H/2/Math.tan(F_*Math.PI/360)/m,y=q.yaw,p=q.pitch||.14,{d,r,u}=VIEW;
    d.set(Math.sin(y)*Math.cos(p),Math.sin(p),Math.cos(y)*Math.cos(p));r.set(Math.cos(y),0,-Math.sin(y));u.crossVectors(d,r);
    const a=q.at,P_=VIEW.p.set(a.x,a.y+mid,a.z).addScaledVector(r,(W/2-(x0+x1)/2)/m).addScaledVector(u,((y0+y1)/2-H/2)/m);
    VIEW.m.lookAt(d,VIEW.r.set(0,0,0),VIEW.u.set(0,1,0));VIEW.o.setFromRotationMatrix(VIEW.m);
    cam.position.lerp(P_.addScaledVector(d,D),e);cam.quaternion.slerp(VIEW.o,e);if(q.open){coven.gone.set(a.y,e);hero.skin.uniforms.uAir.value=e*q.open}/* as far as the ground starts at the bottom of the picture */if(q.near)cam.near=Math.max(2,.8*(D*Math.sin(p)+mid)/Math.tan(p+F_*Math.PI/360));cam.fov=VIEW.fov+(F_-VIEW.fov)*e;cam.updateProjectionMatrix()}};

/* ================= the wardrobe =================
   Here she changes: a hat, clothes, something around her neck, her hair, her face. At home it's upstairs, next to the mirror. In a new game it comes first of all, before the boat, but only with what she owns by then.
   Everything she gets is hers for good. sv.own: what people gave her, and the dyes she has made. */
const WARD=(()=>{
  const el=$('ward'),grid=$('wgrid'),tabs=$('wtabs'),box=$('wbox'),EDGE='#251b38',O=`stroke="${EDGE}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
  const FREE=['hat:witch','hat:none','coat:witch','neck:scarf','neck:none'],ICONS=['hat:witch','hat:rope','hat:pages','hat:hood','hat:straw','coat:witch','coat:rope','coat:long','coat:robe','neck:scarf','neck:silk','neck:wool','neck:kerchief','hair:long','hair:braids','hair:bob','hair:curls','hair:short'];
  const NAME={'hat:witch':'Witch hat','hat:rope':'Rope hat','hat:pages':'Hat with old notes','hat:hood':'Hood','hat:straw':'Straw hat','hat:none':'No hat','coat:witch':'Witch coat','coat:rope':'Rope coat','coat:long':'Starry coat','coat:robe':'Worn robe','coat:wool':'Warm coat','neck:scarf':'Scarf','neck:silk':'Silk scarf','neck:wool':'Wool scarf','neck:kerchief':'Kerchief','neck:none':'Nothing','hair:long':'Long hair','hair:braids':'Braids','hair:bob':'Bob','hair:curls':'Curls','hair:short':'Short hair'};
  const DYE={red:'Red',orange:'Orange',yellow:'Yellow',green:'Green',blue:'Blue',purple:'Purple',pink:'Pink',brown:'Brown',black:'Black',white:'White'};
  /* the pictures on the tabs */
  const TAB={
    face:['Face',`<svg viewBox="0 0 40 40"><path d="M7 19C7 9 12 4 20 4s13 5 13 15c0 10-5 17-13 17S7 29 7 19Z" fill="#f9cda6" ${O}/><ellipse cx="14.500" cy="19" rx="2.500" ry="3.600" fill="${EDGE}"/><ellipse cx="25.500" cy="19" rx="2.500" ry="3.600" fill="${EDGE}"/><path d="M16 28c2.500 2 5.500 2 8 0" fill="none" ${O}/><ellipse cx="10.500" cy="25" rx="2.600" ry="1.500" fill="#ec7a5c" opacity=".6"/><ellipse cx="29.500" cy="25" rx="2.600" ry="1.500" fill="#ec7a5c" opacity=".6"/></svg>`],
    hair:['Hair',`<svg viewBox="0 0 40 40"><path d="M4 33C6 26 4 21 6 15 8 7 14 3 20 3s12 4 14 12c2 6 0 11 2 18-4 0-7-1-9-3H13c-2 2-5 3-9 3Z" fill="#cf4f2a" ${O}/><path d="M11 21c3-1 5-4 6-7 3 4 7 6 12 6-1 8-4 13-9 13s-8-5-9-12Z" fill="#f9cda6" ${O}/><path d="M10 12c2-3 5-5 8-5" fill="none" stroke="#f2904a" stroke-width="2.500" stroke-linecap="round"/></svg>`],
    hat:['Hats',`<svg viewBox="0 0 40 40"><path d="M9 29C12 22 13 15 17 9c2-4 6-6 12-6-1 2 0 4 3 6-4 0-6 1-6 4 0 6 2 11 5 16Z" fill="#5f4a94" ${O}/><path d="M10.500 25c6 2.500 13 2.500 19 0l1.500 5c-7 3-15 3-22 0Z" fill="#f5b04c" ${O}/><path d="M2.500 33c3-3 5-4 7-4 6.500 2.200 14.500 2.200 21 0 2 0 4 1 7 4-9 5-26 5-35 0Z" fill="#4d3b7c" ${O}/></svg>`],
    coat:['Clothes',`<svg viewBox="0 0 40 40"><path d="M14 5h12l8 11-5 4-2-2 4 17H9l4-17-2 2-5-4Z" fill="#6d599b" ${O}/><path d="M20 5l-5 30h10Z" fill="#8a3f62" ${O}/><path d="M14 5c2 5 10 5 12 0l1.500 4c-4 5-11 5-15 0Z" fill="#8a3f62" ${O}/></svg>`],
    neck:['Scarves',`<svg viewBox="0 0 40 40"><path d="M23 19l3 16 5-3 4 3-5-17Z" fill="#d98a3c" ${O}/><path d="M19 20l-2 13 5-1 3 3 2-15Z" fill="#f2ae48" ${O}/><path d="M4 13C4 6 11 4 20 4s16 2 16 9-7 10-16 10S4 20 4 13Z" fill="#f2ae48" ${O}/><path d="M10 11c4-3 16-3 20 0-3 4-17 4-20 0Z" fill="#9a4a28" ${O}/><path d="M7 16c4 3 9 4 14 4" fill="none" stroke="#ffd98a" stroke-width="2.200" stroke-linecap="round"/></svg>`]};
  $('wluck').innerHTML=`<svg viewBox="0 0 36 36" aria-hidden="true"><path d="M18 3l13 7v15l-13 8-13-8V10Z" fill="#fff6e2" ${O}/><path d="M5 10l13 7 13-7M18 17v16" fill="none" ${O}/><g fill="${EDGE}"><ellipse cx="18" cy="10" rx="2.600" ry="1.600"/><ellipse cx="9.300" cy="17.500" rx="1.500" ry="2.200"/><ellipse cx="13.500" cy="25.500" rx="1.500" ry="2.200"/><ellipse cx="22.500" cy="20" rx="1.500" ry="2.200"/><ellipse cx="26.500" cy="23" rx="1.500" ry="2.200"/><ellipse cx="22.500" cy="28" rx="1.500" ry="2.200"/><ellipse cx="26.800" cy="16.500" rx="1.500" ry="2.200"/></g></svg>`;
  let on=false,make=false,done=null,L=null,tab='hat',spin=0,vs=0,drag=null,seen=null;
  const has=(k,v)=>k==='hair'||FREE.includes(k+':'+v)||!make&&given(k+':'+v),dyes=()=>make?[]:Object.keys(OUTFIT_.dye).filter(k=>given('dye:'+k));
  const css=c=>'#'+c.toString(16).padStart(6,'0'),WOOL='<svg viewBox="0 0 40 40" aria-hidden="true"><g stroke="#251b38" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M12.500 11.500L5 24.500l5.500 3 3.200-5.500-2.200 12h17L26.300 22l3.200 5.500 5.500-3L27.500 11.500Z" fill="#cfae88"/><path d="M3.600 24.600c-.6 1.700.4 2.900 1.900 3-.1 1.700 1.400 2.600 2.800 1.900 1 1.100 2.900.5 3-1.100Z" fill="#fff6e4"/><path d="M36.400 24.600c.6 1.700-.4 2.900-1.900 3 .1 1.700-1.400 2.600-2.800 1.900-1 1.100-2.900.5-3-1.100Z" fill="#fff6e4"/><path d="M10.800 33c-1.900.3-2.600 2.700-.9 3.700.5 1.700 3 1.900 4 .5 1.200 1.300 3.200 1.100 4-.2 1.100 1.200 3.100 1.200 4.200 0 .9 1.300 2.900 1.500 4 .2 1.100 1.400 3.500 1.200 4-.5 1.700-1 1-3.400-.9-3.700Z" fill="#fff6e4"/><path d="M12.200 8.300c-2 .5-2.400 3.100-.7 4.200.3 1.900 2.800 2.500 4 1.100 1.100 1.400 3.200 1.500 4.500.3 1.300 1.200 3.400 1.100 4.500-.3 1.200 1.400 3.700.8 4-1.100 1.700-1.100 1.300-3.700-.7-4.200-1.300-2-3.800-1.800-4.600-.5-1.900-1.300-4.500-1.300-6.400 0-.8-1.300-3.300-1.500-4.600.5Z" fill="#fff6e4"/><path d="M20 16v16" stroke-width="1.600"/><path d="M17.400 20h5.200M17.400 25h5.200M17.400 30h5.200" stroke="#7a4f3a" stroke-width="2.600"/></g></svg>',icon=(k,v)=>{if(k==='coat'&&v==='wool')return WOOL;const i=ICONS.indexOf(k+':'+v);return i<0?`<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="14" fill="none" stroke="#b04a5e" stroke-width="4.500"/><path d="M10.500 29.500l19-19" stroke="#b04a5e" stroke-width="4.500"/></svg>`:`<i style="background-position:${i%6*20}% ${Math.floor(i/6)*50}%"></i>`};
  const tile=(k,v)=>has(k,v)?`<button class="wi" data-k="${k}" data-v="${v}" aria-label="${NAME[k+':'+v]}" aria-pressed="${L[k]===v}">${icon(k,v)}</button>`:`<button class="wi no" data-no="${k}" aria-label="Not yours yet">${icon(k,v)}</button>`,tiles=k=>`<div class="wrow">${[...OUTFIT_[k]].sort((a,b)=>(a==='none')-(b==='none')||has(k,b)-has(k,a)).filter(v=>!make||has(k,v)).map(v=>tile(k,v)).join('')}</div>`;
  const dot=(k,v,c,x='',n='')=>`<button class="wc ${x}" data-k="${k}" data-v="${v}" style="--c:${c[0]};--e:${c[1]||c[0]}" aria-label="${n}" aria-pressed="${L[k]===v}"></button>`,row=(t,l)=>`<h3>${t}</h3><div class="wcol">${l.join('')}</div>`;
  /* the colors for what she has on. The first one is how it came */
  const colors=k=>{if(L[k]==='none')return'';const own=hero.cloth(k,L[k]),d=dyes();if(make)return'';return row('Color',[dot(k+'C','',own.map(css),'own','The way it came'),...d.map(c=>dot(k+'C',c,[css(OUTFIT_.dye[c])],'',DYE[c])),...Object.keys(OUTFIT_.dye).filter(c=>!d.includes(c)).map(c=>`<button class="wc no" data-dye="${c}" style="--c:${css(OUTFIT_.dye[c])}" aria-label="${DYE[c]}, not yours yet"></button>`)])};
  const PAGE={
    face:()=>row('Skin',OUTFIT_.skin.map((c,i)=>dot('skin',i,[css(c.s)],'','Skin '+(i+1))))+row('Eyes',OUTFIT_.eyes.map((c,i)=>dot('eyes',i,[css(c.i)],'eye','Eyes '+(i+1)))),
    hair:()=>tiles('hair')+row('Color',OUTFIT_.tone.map((c,i)=>dot('tone',i,[css(c.m)],'','Hair color '+(i+1)))),
    hat:()=>tiles('hat')+colors('hat'),coat:()=>tiles('coat')+colors('coat'),neck:()=>tiles('neck')+colors('neck')};
  const shown=()=>Object.keys(TAB).filter(k=>!make||k!=='coat');
  function draw(){tabs.innerHTML=shown().map(k=>`<button role="tab" data-t="${k}" aria-label="${TAB[k][0]}" aria-selected="${k===tab}">${TAB[k][1]}${fresh_(k)?'<u></u>':''}</button>`).join('');grid.innerHTML=PAGE[tab]()}
  /* what she has been given since she last looked */
  const fresh_=k=>!make&&sv.fresh.some(q=>q.startsWith(k+':')||q.startsWith('dye:')&&k!=='face'&&k!=='hair');
  const glitter=()=>{const p=P.position;for(const[c,n]of[[0xffe7b0,7],[0xd9c8ff,4]])art.spark(p.x,p.y+1.0,p.z,c,n,1.9,.028)};
  function put(k,v){if(L[k]===v)return;SND.play('cloth');SND.play('gift',{v:.6,at:.08});L={...L,[k]:v};if(make)hero.dress(L);else wear({[k]:v});fit();glitter();draw()}
  tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;leave_();tab=b.dataset.t;$('wsheet').scrollTop=0;draw()});
  grid.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.no||b.dataset.dye){let p=grid.querySelector('.hint');if(!p){p=document.createElement('p');p.className='hint'}b.parentNode.after(p);const c=b.dataset.dye,o=c&&BAG.BOOK['dye:'+c];p.textContent=!c?'Not yours yet. People in town give you things like that when you help them.':BAG.knows('dye:'+c)?o.n+'. You can brew it in your pot, it’s in your recipe book.':o.n+'. You don’t know how to make it yet. Somebody in town might.';return}const v=b.dataset.v;put(b.dataset.k,/^(skin|eyes|tone)$/.test(b.dataset.k)?+v:v)});
  /* somebody nobody has chosen, and every time another one. That's how a new game begins, too, so even those who never pick anything don't all look the same */
  const luck=o=>{const any=l=>l[Math.floor(Math.random()*l.length)],n={...o};for(const k of['skin','eyes','tone'])n[k]=Math.floor(Math.random()*OUTFIT_[k].length);n.hair=any(OUTFIT_.hair);n.hat=Math.random()<.75?'witch':'none';n.neck=Math.random()<.75?'scarf':'none';return n};
  $('wluck').addEventListener('click',()=>{L=luck(L);hero.dress(L);fit();glitter();draw()});
  $('wdone').addEventListener('click',()=>shut());$('wshut').addEventListener('click',()=>shut());
  /* a finger on her turns her around */
  const sp=$('wspin');sp.addEventListener('pointerdown',e=>{drag={id:e.pointerId,x:e.clientX};try{sp.setPointerCapture(e.pointerId)}catch(_){}});sp.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const d=(e.clientX-drag.x)*.014;drag.x=e.clientX;spin+=d;vs=d*24});for(const k of['pointerup','pointercancel'])sp.addEventListener(k,()=>{drag=null});
  /* the part of the screen that is hers */
  const free=()=>{const r=box.getBoundingClientRect(),s=getComputedStyle($('safe')),t=parseFloat(s.paddingTop)||0,l=parseFloat(s.paddingLeft)||0,side=r.left>innerWidth*.3;return side?[l+6,t+10,r.left-4,innerHeight-12]:[8,t+12,innerWidth-8,r.top-4]};
  const leave_=()=>{if(!make&&sv.fresh.length){const n=sv.fresh.filter(q=>!q.startsWith(tab+':')&&!q.startsWith('dye:'));if(n.length!==sv.fresh.length){sv.fresh=n;keep()}}};
  /* at: her feet. m: she's being made, before a new game. L is hers then, and nothing is saved */
  let was=null;
  /* how much of the picture her hat needs */
  const TALL={witch:2.12,rope:2.16,pages:2.46,hood:1.96,straw:1.96,none:1.96},fit=()=>{const t=TALL[L.hat]||2.12;VIEW.q.tall=t;VIEW.q.mid=t*.5-.13};
  function open(view,m,look,f){on=true;make=!!m;/* at home she takes a step back, away from the railing */was=view.step?{x:P.position.x,z:P.position.z}:null;if(view.step){P.position.x=view.step[0];P.position.z=view.step[1];vel.set(0,0,0);latch=null}done=f||null;L={...hero.look,...(look||{})};/* until now she may have been wearing what somebody else has on, in another game */if(m)hero.dress(L);tab=m?'face':sv.fresh.length?sv.fresh[0].split(':')[0]:'hat';if(!TAB[tab])tab='hat';spin=vs=0;$('wend').hidden=!m;$('wshut').hidden=!!m;el.setAttribute('aria-label',m?'Your witch':'Wardrobe');document.body.classList.add('dressing');draw();el.hidden=false;void el.offsetWidth;el.classList.remove('off');VIEW.to({tall:2.12,wide:1.6,mid:.93,...view,free},m);fit()}
  function shut(){if(!on)return;leave_();on=false;const f=done;done=null;el.classList.add('off');document.body.classList.remove('dressing');setTimeout(()=>{if(!on)el.hidden=true},300);if(was){P.position.x=was.x;P.position.z=was.z;was=null}if(f)f(L);else VIEW.free()}
  addEventListener('keydown',e=>{if(e.code==='Escape'&&on&&!make)shut()});
  return{open,shut,luck,get on(){return on},get look(){return L},FREE,NAME,DYE,ICONS,icon,
    step(dt){if(!on)return;/* she stays the way you turned her, whatever she puts on */if(!drag){spin+=vs*dt;vs*=Math.exp(-3.2*dt)}else vs*=Math.exp(-14*dt);yaw=VIEW.q.yaw+spin}}})();

/* ================= the home screen =================
   Before anything else: her in front of her house, with whoever is with her. Go on, start a new game, or pick another one. Every game saves itself, each in its own place (GAMES).
   A new game begins with making your witch, then the boat comes. When another game is running already the page opens once more for it, so nothing of the old one is left.
   After that an iPhone is silent until somebody taps, and a thumb on the stick isn't a tap. So for a new game the page opens again before she's made (MAKE), and there are plenty of taps until the boat comes. For another game it waits for one */
const HOME=(()=>{
  const el=$('home'),cover=$('hcover'),C=Math.cos,S=Math.sin,at_=(r,f)=>[RT.x*r+F.x*f,RT.z*r+F.z*f];
  /* what every part of the story is called */
  const PART=['The road','The return','His house','The first patients','Better days','Tea for the priest','The sermon','A bad night','The church door','The gravedigger','Nobody talks','The last night','The lanterns'];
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
  const open_=(k,make)=>{try{sessionStorage.setItem('demons2-go',k);if(make)sessionStorage.setItem('demons2-make','1')}catch(e){}location.reload()},minds=()=>{try{sessionStorage.setItem('demons2-t','1');sessionStorage.removeItem('demons2-t');return true}catch(e){return false}};
  function other(k){if(k===SAVE&&!wiped)return play();hide();dark(()=>open_(k),'One moment …')}
  /* first the witch, then the boat. taken_: this page belongs to another game already, even if that one has been deleted by now */
  const taken_=()=>!NEW&&(wiped||games().some(q=>q[0]===SAVE));
  function fresh(){hide();if(taken_()&&minds()){dark(()=>open_(GAMES.find(k=>!games().some(q=>q[0]===k)),1),'One moment …');return}dark(()=>{const v=stand('dock');WARD.open(v,true,WARD.luck(FIRST_),L=>{const here=!taken_(),k=here?SAVE:GAMES.find(k=>!games().some(q=>q[0]===k));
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
  function frame(now){const dt=Math.max(0,Math.min((now-last)/1000,.05));last=now;now2+=dt;EARS.title();vel.set(0,0,0);WARD.step(dt);VIEW.step(dt);rig.rotation.set(0,yaw,0);bob.position.y=0;tip.rotation.x=0;tip.rotation.z=S(now2*1.3)*.05;pose(dt,0,1,0);
    if(pet&&pet.g.visible){const w=S(now2*2.2)*.02;pet.b.scale.set(1-w*.5,1+w,1-w*.5);art.act(pet,dt,now2,{calm:true,wind:0})}
    art.airStep(dt);art.bitStep(dt);cam.position.copy(P.position).addScaledVector(camDir,DIST);cam.lookAt(P.position.x,P.position.y+.6,P.position.z);
    art.frame(dt,P.position,P.position,pet&&pet.g.visible?pet.g.position:null,DIST,1);if(todo.length)portrait();VIEW.apply();renderer.render(scene,cam)}
  return{PLACE,get on(){return on},frame,show,list,games,PART,name,
    /* the page has just opened. Is there something to choose first? f: what happens when it's over */
    first(now,f){if(used)return false;used=true;last=now;last_=f;const make=NEW||MAKE;if(GO&&!make){if(!SND.mute)return false;
      /* one tap, and everything is there from the first moment */
      on=true;cover.hidden=false;cover.classList.add('on','tap');cover.firstChild.textContent='Tap to go on';cover.onclick=()=>{cover.onclick=null;cover.classList.remove('tap');play()};return true}
    on=true;document.body.classList.remove('fresh');if(make){document.body.classList.add('title');cover.hidden=false;cover.classList.add('on');fresh()}else show();return true}}})();

