# there's always something in her notes that the story is about, on top, and under it what people need. With what she'll get for it. Runs after speak.py
i=s.index("  function all(){if(TUTOR.on)return[];const L=[],left={...sv.bag}");j=s.index("  const el=document.createElement('section');el.id='notes';")
s=s[:i]+"""  /* what the story is about right now. There's always something, and it always comes first */
  const STONES=[-185.6,205.6,'the standing stones'],SQUARE=[0,-7.5,'the village'];
  function main(take){const L=[],T_=TUTOR.tale,aim=T_.aim,c=sv.ch,at_=(...o)=>()=>aim||o,RUIN=[146.6,252,'the old ruin'],ask=(w,s)=>L.push({k:'talk',t:TALK.NAME[w],s,go:()=>folk(w)}),add=(k,t,s,go,r)=>L.push({k,t,s,go,r}),brew=(k,w,s,r)=>{const o=order(k,the(w),take(k),k==='tea'?church:()=>folk(w),s);o.r=r;L.push(o)};
    if(c<2)add('home','Your new place','Have a look around.',home);
    else if(c<6){if(!did('knees'))brew('salve','farmer','It’s ready. She’s at her stall in the village.','hat:straw')}
    else if(c===6){const m=MILL.state();
      if(aim&&aim[2]==='the church'&&!did('mass'))add('bell','The church','The bell is ringing. Everybody’s going there.',church);
      if(m<1)ask('seamstress','She can’t sleep.');else if(m<3)add('web','The mill','The wheel stands still. Something’s in there.',()=>[-48,77,'the mill'],'neck:silk');else if(m===3)add('silk','A ball of silk','The seamstress should see it.',()=>folk('seamstress'),'neck:silk');
      if(!did('sheepAsk'))ask('shepherd','He came back without his sheep.');else if(!did('sheep')){const n=T_.herd();L.push({k:'sheep',t:'The shepherd’s sheep',s:n[0]>8?'All nine! He’s waiting by the signpost.':(n[0]?n[0]+' of nine. The others are':'They’re')+' all over the meadow.',done:n[0]>8,go:()=>n[1],r:'neck:wool'})}
      if(!did('burnAsk'))ask('baker','He burned his hand.');else if(!did('burn'))brew('burn','baker','It’s ready. The baker is waiting for it.','neck:kerchief');
      if(did('wish'))add('moon','A flower that glows',did('buds')?'For the little girl. It only opens at night.':'For the little girl. It grows by the standing stones.',()=>did('buds')?null:STONES);
      if(!L.length)add('talk','The village','Somebody there always needs something.',()=>SQUARE)}
    else if(c===7){if(!did('missing'))add('bell','The village','It’s getting dark, and everybody’s standing on the square.',at_(.1,-8.6,'the square'));else if(!did('girl'))add('lamp','The little girl',did('lamp')?'Her lantern was lying in the deep forest.':'She wanted that flower. It grows by the standing stones.',at_(...STONES))}
    else if(c===8){if(!did('sent'))add('talk','The priest',did('pace')?'He has locked himself in, and he’s walking up and down.':'He went so pale when she said that it isn’t evil. Why?',()=>did('pace')?null:church());else if(!did('teaAsk'))add('talk','The priest','He wants to see you in the church.',church);else if(!did('slept'))brew('tea','priest','It’s ready. He’s in the church.')}
    else if(c===9)add('ruin','The old ruin',!did('calmed')?'He talked about it in his sleep.':!did('bones')?'Death wants to show you something.':'It wasn’t a devil.',at_(...RUIN));
    else if(c===10)did('grave')?add('home','Home','It’s getting dark, and the church bell is ringing.',home):add('ruin','The last apothecary','He’s still lying up there, by the old ruin.',at_(...RUIN));
    else if(c===11)add('home','Your place','They’re all standing at your door.',home);
    else{const n=sv.bound.filter(k=>NOOK[k]).length,all=Object.keys(NOOK).length;add('book','Your grimoire',n<all?n+' of '+all+' are in it. The others are still out there.':'All of them are in it.',()=>null)}
    return L.map(o=>({...o,main:true}))}
  function all(){if(TUTOR.on)return[];const left={...sv.bag},L=main(k=>left[k]>0&&!!left[k]--);
    /* and what people are waiting for. Two of them can need the same thing */
    for(const j of JOBS.open()){const q=JOBS.job(j),o=order(q.k,the(q.w),left[q.k]>0&&!!left[q.k]--,()=>j.door?home():folk(q.w),'It’s ready. '+(j.door?cap(the(q.w))+' will come and pick it up.':'For '+the(q.w)+(q.w==='digger'?', in the churchyard.':', by the fountain.')));o.r=JOBS.pays(j);L.push(o)}
    if(sv.lost.length)L.push({k:'lost',t:'What you dropped',s:'It’s still lying where you fell.',go:()=>[...RF(sv.lost[sv.lost.length-1]),BAG.LOST]});
    return L}
"""+s[j:]
# ---- pictures for the new ones
r("  const PIC={\n    sheep:p(","""  const PIC={
    talk:p('M32 8C16 8 5 17 5 29c0 9 6 16 16 19l-3 11 13-10c17 1 28-8 28-20C59 17 48 8 32 8Z','#fff4d8')+'<circle cx="20" cy="29" r="3.6" fill="#5d3a5c"/><circle cx="32" cy="29" r="3.6" fill="#5d3a5c"/><circle cx="44" cy="29" r="3.6" fill="#5d3a5c"/>',
    home:p('M12 30h40v28H12Z','#f0dcae')+p('M4 34L32 8l28 26-5 5-23-21L9 39Z','#7a65a8')+p('M26 58V44c0-8 12-8 12 0v14Z','#8a5f48')+p('M42 40h6v7h-6Z','#ffd97a'),
    moon:'<circle cx="32" cy="28" r="28" fill="#c9b6ff" opacity=".45"/>'+l('M32 34C31 45 31 52 32 61',E_,7)+l('M32 34C31 45 31 52 32 61','#6f9a5a',3)+p('M31 58C21 58 15 53 13 45c10 0 16 4 18 13Z','#7fb266')+[0,1,2,3,4,5].map(i=>`<ellipse cx="32" cy="14.500" rx="6.800" ry="11.500" fill="#f3eeff" ${O_} transform="rotate(${i*60} 32 27)"/>`).join('')+'<circle cx="32" cy="27" r="5.500" fill="#ffd86a"/>',
    ruin:p('M8 60V30C8 14 18 6 32 6s24 8 24 24v30H43V32c0-7-4-12-11-12s-11 5-11 12v28Z','#b9aec6')+l('M8 44h13M43 40h13M17 15l8 9M47 15l-8 9M32 6v14','#251b38',2.600)+p('M43 60V48h13v12Z','#8f84a4'),
    book:p('M12 8h36c3 0 5 2 5 5v38H17c-3 0-5 2-5 5Z','#7352b8')+p('M12 56c0-3 2-5 5-5h36v7H17c-3 0-5 0-5-2Z','#efe0b8')+'<path d="M37 18a11 11 0 1 0 5 15 9 9 0 0 1-5-15Z" fill="#ffd97a"/>',
    sheep:p(""")
# ---- the story on top, then a line, and what people need. r: what she gets
r("function paint(){const m=TRAIL.mark;el.innerHTML=`<h3>Your notes</h3><div>${L.map((o,i)=>{const g=o.go();return`<button data-i=\"${i}\"${m&&g&&m.n===g[2]?' class=\"now\"':''}>${svg(o.k)}<span>${o.t}${o.s?`<small>${o.s}</small>`:''}</span>","function paint(){const m=TRAIL.mark,first=L.findIndex(o=>!o.main);el.innerHTML=`<h3>Your notes</h3><div>${L.map((o,i)=>{const g=o.go(),n=[m&&g&&m.n===g[2]?'now':'',o.main?'main':'',g?'':'still'].filter(Boolean).join(' ');return`${i===first&&i?'<p>What people need</p>':''}<button data-i=\"${i}\"${n?` class=\"${n}\"`:''}>${svg(o.k)}<span>${o.t}${o.s?`<small>${o.s}</small>`:''}${o.r?`<small class=\"get\">You get: ${GIFTS.pic(o.r)}${o.r==='neck:silk'?'New scarf':GIFTS.name(o.r)}</small>`:''}</span>")
r("#notes small{display:block;margin-top:2px;font:500 12.8px/1.2 Fredoka,sans-serif;color:#8a6a62}","#notes small{display:block;margin-top:2px;font:500 12.8px/1.2 Fredoka,sans-serif;color:#8a6a62}#notes .main{border-color:#8a6fb8;background:#fffdf6}#notes p{margin:3px 4px -2px;font:600 12.8px/1.2 Fredoka,sans-serif;color:#8a6250}#notes .get{display:flex;align-items:center;gap:4px;color:#6a4a78}#notes .get svg,#notes .get .wi,#notes .get .wi i{width:19px;height:19px;flex:none;border:0;background-color:#0000;box-shadow:none}#notes .get .wi{padding:0;margin:0;min-height:0;border-radius:0;background:none}#notes .still{cursor:default}")
r("Math.round(Math.min(innerHeight*.30,36+L.length*58+8))","Math.round(Math.min(innerHeight*.34,36+L.length*70+8))")
# ---- the farmer has heard about all three of them
r("[['The others could use you, too, dear. The seamstress can’t sleep.'],['And the baker burned his hand. He won’t say on what.'],","[['The others could use you, too, dear. The seamstress can’t sleep, and the shepherd came back without his sheep.'],['And the baker burned his hand. He won’t say on what.'],")
# ---- people come by less often now, so the story only waits for one of them each time
r("last:2,jobs:2,","last:2,jobs:1,")
# ---- everybody calls it the old ruin, so that's what it says on her map, too
r("['Forgotten house',147,262,19]","['The old ruin',147,262,19]")
r("'Forgotten house':['by','the forgotten house']","'The old ruin':['by','the old ruin']")
r("where==='Forgotten house'?'ruin'","where==='The old ruin'?'ruin'")
r("name('Forgotten',147,262,14.3,5,14.5);name('house',147,","name('The old',147,262,14.3,5,14.5);name('ruin',147,")
r("Forgotten:'the forgotten house',house:'the forgotten house'","'The old':'the old ruin',ruin:'the old ruin'")
r("['Forgotten house',147,257.5]","['The old ruin',147,257.5]")
