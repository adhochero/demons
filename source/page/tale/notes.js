/* ================= her notes =================
   Next to the map: what people have asked her for, and what she has set out to do. Only what she has been told herself. An order gets its check mark as soon as it's made, and it's gone once they have it.
   A tap on one, and the lights lead to where it goes on: where the things for it grow, to the pot, or to whoever is waiting for it */
const NOTES=(()=>{
  const E_='#251b38',O_=`stroke="${E_}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`,p=(d,f)=>`<path d="${d}" fill="${f}" ${O_}/>`,l=(d,c,w=3)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const PIC={
    sheep:p('M14 42c-8-1-9-12-1-14 0-9 10-12 15-6 4-6 14-5 15 1 7-2 13 4 10 11 5 4 1 12-5 11-3 5-11 5-14 1-4 4-11 3-14-1-2 1-5 0-6-3Z','#fff6e6')+p('M45 27c6-3 13 1 13 8s-5 10-9 9-7-5-6-10Z','#5a4860')+'<circle cx="51" cy="34" r="2" fill="#fff"/>'+l('M22 47v8M37 48v7',E_,5),
    web:`<circle cx="32" cy="32" r="26" fill="#efe6ff" ${O_}/>`+l('M32 7v50M7 32h50M14 14l36 36M50 14L14 50','#7d6aa8',2.600)+l('M32 19l9 4 4 9-4 9-9 4-9-4-4-9 4-9ZM32 26l4 2 2 4-2 4-4 2-4-2-2-4 2-4Z','#7d6aa8',2.600),
    silk:`<circle cx="32" cy="32" r="23" fill="#cbbaf7" ${O_}/>`+l('M14 24c10-8 26-8 36 2M11 34c12-9 32-8 42 3M17 45c8-9 24-9 32-1M22 13c-6 12-4 28 6 40M36 10c10 12 12 28 4 42','#9b86d6',2.600)+l('M50 47c5 2 8 5 9 9',E_,3.400),
    bell:p('M11 45c6-4 6-10 6-18 0-10 7-16 15-16s15 6 15 16c0 8 0 14 6 18Z','#f0b63a')+l('M21 39c1-3 1-7 1-12 0-5 2-8 5-10','#ffe39a',3.600)+p('M26 45c0 8 12 8 12 0Z','#b9802a')+p('M29 5h6v6h-6Z','#b9802a'),
    lamp:l('M23 19c0-14 18-14 18 0',E_,5)+p('M20 19h24l5 8v26c0 3-2 5-5 5H20c-3 0-5-2-5-5V27Z','#7a659c')+p('M22 29h20v22H22Z','#ffd97a')+p('M32 33c5 5 5 9 5 11 0 3-2 5-5 5s-5-2-5-5c0-3 3-5 5-11Z','#f2893a'),
    cross:l('M15 16C25 24 38 38 49 50M48 14C38 24 25 38 14 51',E_,15)+l('M15 16C25 24 38 38 49 50M48 14C38 24 25 38 14 51','#d0405f',8.500)},
    svg=k=>PIC[k]?`<svg viewBox="0 0 64 64" width="34" height="34" aria-hidden="true">${PIC[k]}</svg>`:BAG.svg(k,34),cap=t=>t[0].toUpperCase()+t.slice(1),RF=o=>[o.x*RT.x+o.z*RT.z,o.x*F.x+o.z*F.z],the=w=>TALK.NAME[w].replace('The ','the ');
  const did=k=>sv.did.includes(k),home=()=>[...RF(PORCH),'home'],church=()=>[NAVE.DOOR.or,NAVE.DOOR.of,'the church'],folk=w=>{const q=TOWN.folk.find(o=>o.kind===w);return q&&q.x<9e3?[...RF(q),the(w)]:null};
  /* one order. for_: who it's for, made: is it in her bag already, to: where they are waiting for it */
  function order(k,for_,made,to,small){const m=made?{}:BAG.missing([k]),left=Object.keys(m),name=BAG.BOOK[k].n,known=JOBS.knows(k)||small;
    return{k,t:name,done:made,s:made?(small||'It’s ready.'):'For '+for_+'. '+(!known?'It’s in your recipe book.':left.length?cap(left.map(i=>BAG.THINGS[i][0].toLowerCase()+' '+BAG.count(i)+'/'+BAG.BOOK[k].need.find(q=>q[0]===i)[1]).join(', ')):'You have everything.'),
      go(){if(made)return to&&to();if(!left.length)return home();const b=left.map(i=>[i,BAG.best(i,1)[0]]).filter(q=>q[1]).sort((a,c)=>a[1].s-c[1].s)[0];return b&&[b[1].r,b[1].f,'the '+BAG.THINGS[b[0]][0].toLowerCase()]}}}
  function all(){if(TUTOR.on)return[];const L=[],left={...sv.bag},take=k=>left[k]>0&&!!left[k]--,T_=TUTOR.tale,aim=T_.aim;
    /* what the story is about right now */
    if(sv.ch>1&&sv.ch<6&&!did('knees'))L.push(order('salve','the farmer',take('salve'),()=>folk('farmer'),'It’s ready. She’s at her stall in the village.'));
    if(sv.ch===6){
      if(MILL.state()===1)L.push({k:'web',t:'The mill',s:'The wheel stands still. Something’s in there.',go:()=>[-48,77,'the mill']});
      if(MILL.state()===3)L.push({k:'silk',t:'A ball of silk',s:'The seamstress should see it.',go:()=>folk('seamstress')});
      if(did('sheepAsk')&&!did('sheep')){const n=T_.herd();L.push({k:'sheep',t:'The shepherd’s sheep',s:n[0]>8?'All nine! He’s waiting by the signpost.':(n[0]?n[0]+' of nine. The others are':'They’re')+' all over the meadow.',done:n[0]>8,go:()=>n[1]})}
      if(did('burnAsk')&&!did('burn'))L.push(order('burn','the baker',take('burn'),()=>folk('baker'),'It’s ready. The baker is waiting for it.'));
      if(aim&&aim[2]==='the church'&&!did('mass'))L.push({k:'bell',t:'The church',s:'The bell is ringing. Everybody’s going there.',go:church})}
    if(did('missing')&&!did('girl')&&sv.ch<8)L.push({k:'lamp',t:'The little girl',s:did('lamp')?'Her lantern was lying in the deep forest.':'She went into the woods, and she isn’t back.',go:()=>aim});
    if(did('teaAsk')&&!did('slept'))L.push(order('tea','the priest',take('tea'),church,'It’s ready. He’s in the church.'));
    /* and what people are waiting for. Two of them can need the same thing */
    for(const j of JOBS.open()){const q=JOBS.job(j);L.push(order(q.k,the(q.w),take(q.k),()=>j.door?home():folk(q.w),'It’s ready. '+(j.door?cap(the(q.w))+' will come and pick it up.':'For '+the(q.w)+(q.w==='digger'?', in the churchyard.':', by the fountain.'))))}
    /* wherever else it goes on */
    if(aim&&sv.ch>6&&!L.some(o=>o.k==='lamp'||o.k==='tea'))L.unshift({k:'cross',t:cap(aim[2]),s:aim[2]==='the church'&&did('sent')&&!did('teaAsk')?'The priest can’t sleep.':aim[2]==='the old ruin'&&!did('calmed')?'That’s where the last apothecary died.':'',go:()=>aim});
    if(sv.lost.length)L.push({k:'lost',t:'What you dropped',s:'It’s still lying where you fell.',go:()=>[...RF(sv.lost[sv.lost.length-1]),BAG.LOST]});
    return L}
  const el=document.createElement('section');el.id='notes';el.hidden=true;el.setAttribute('aria-label','Your notes');document.body.append(el);let L=[];
  const wide=()=>innerWidth>innerHeight&&innerHeight<600,TICK='<path d="M5 12.500l5 5L19.500 7" fill="none" stroke="#3f9a55" stroke-width="4.200" stroke-linecap="round" stroke-linejoin="round"/>';
  function paint(){const m=TRAIL.mark;el.innerHTML=`<h3>Your notes</h3><div>${L.map((o,i)=>{const g=o.go();return`<button data-i="${i}"${m&&g&&m.n===g[2]?' class="now"':''}>${svg(o.k)}<span>${o.t}${o.s?`<small>${o.s}</small>`:''}</span>${o.done===undefined?'':`<svg class="ck" viewBox="0 0 24 24" width="24" height="24" role="img" aria-label="${o.done?'Done':'Not done yet'}"><rect x="2" y="3" width="19" height="19" rx="5" fill="#fffaf0" stroke="${E_}" stroke-width="2.400"/>${o.done?TICK:''}</svg>`}</button>`}).join('')}</div>`}
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const g=L[+b.dataset.i].go();if(!g)return;const m=TRAIL.mark;if(m&&m.n===g[2])TRAIL.clear();else TRAIL.set(...g);paint()});
  return{all,
    /* the map opens or closes. It moves up a little, so there is room for them under it. On its side a phone has room next to it */
    show(v){L=v?all():[];el.hidden=!L.length;let low=0;if(L.length){paint();const w=wide();el.style.maxHeight=w?'':Math.round(Math.min(innerHeight*.30,36+L.length*58+8))+'px';low=w?0:el.offsetHeight+2}const d=$('desk').style;d.setProperty('--low',low+'px');d.setProperty('--side',L.length&&wide()?'62px':'0px')},
    /* she has picked another place on the map */
    mark(){if(!el.hidden)paint()}}})();
