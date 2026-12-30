  /* ---- more to brew than remedies ----
     Dyes: brewed once, and the color is hers for good, for every hat and everything else she owns. Some of them she knows how to make from the start. For the others somebody has to give her the recipe, that's lock.
     Potions: those are for herself */
  const HEX=c=>'#'+c.toString(16).padStart(6,'0'),PAINT=art.looks.dye,shade_=(c,k,t=0x2a1830)=>'rgb('+art.mixc(c,t,k).map(v=>Math.round(v*255))+')';
  /* a pot full of color that has run over */
  const paintpot=c=>P_('M10 25c-3 9-2 18 3 26 3 6 9 9 19 9s16-3 19-9c5-8 6-17 3-26Z','#ead9b6',OUT)+P_('M15 40c1 7 4 13 9 16-7-1-11-6-12-15Z','#fff6df')+P_('M10 24c0 5 2 8 5 9 1 5 1 9 4 9s3-4 3-8c2 .6 4 .9 6 1 0 7 .6 15 4.400 15s4-8 4-15c2-.2 4-.6 6-1.200 0 3 .8 6 3.200 6s3-4 3.200-9c3-1 5-3 5-7Z',HEX(c),THIN)+`<ellipse cx="32" cy="22" rx="23" ry="9.500" fill="#cbb387" ${OUT}/><ellipse cx="32" cy="23" rx="18" ry="6.200" fill="${HEX(c)}" ${THIN}/>`+P_('M19 23c2-3 7-4.500 13-4.500-5 1-9 2.500-10 5.500Z',shade_(c,.45,0xffffff))+P_('M27 38c0 4 0 7 .8 9','none',`stroke="${shade_(c,.5,0xffffff)}" stroke-width="2" stroke-linecap="round"`);
  for(const[c,n,tale,need,lock]of[
    ['red','Red dye','You can’t eat them, but they make a lovely red.',[['redcap',3]]],
    ['green','Green dye','Leaves in, green out.',[['knitbone',3]]],
    ['purple','Purple dye','They stain everything. This time on purpose.',[['berries',3]]],
    ['orange','Orange dye','As orange as a fox.',[['foxcap',3]],1],
    ['yellow','Yellow dye','Looks like butter. Doesn’t taste like it.',[['foxcap',1],['cattail',3]],1],
    ['blue','Blue dye','A handful of small flowers for a whole coat.',[['skullcap',3]],1],
    ['pink','Pink dye','Pink, and it stays pink. Even in the rain.',[['mallow',3]],1],
    ['brown','Brown dye','For everybody who ends up in the mud anyway.',[['bun',2],['bark',1]],1],
    ['black','Black dye','As black as the bottom of your pot.',[['berries',2],['bark',1]],1],
    ['white','White dye','Takes all the color out again.',[['cattail',3],['lavender',1]],1]]){const k='dye:'+c;BOOK[k]={n,tale,need,have:[],s:'dye',lock};THINGS[k]=[n,'It’s yours for good.'];ICON[k]=paintpot(PAINT[c]);DYE[k]=PAINT[c]}
  /* ---- for herself ---- */
  for(const[k,n,tale,say_,need,have,c,l,p,lock]of[
    ['heal','Healing potion','For when it hurts and there’s no time to sit down.','Heals you, even in the middle of a fight.',[['mallow',2],['knitbone',1]],['honey'],'#e2506a','#ffc2cc',P_('M32 54c-7-4.500-10-8-10-12.500 0-5.500 7.500-6.500 10-2 2.500-4.500 10-3.500 10 2C42 46 39 49.500 32 54Z','#fff1ec')],
    ['wind','Second wind','You run and run, and you just don’t get tired.','You don’t get tired for a while.',[['lavender',2],['foxcap',1]],['honey'],'#4f9fd0','#d3f1ff',L_('M20 45c4-5 10-5 14-3 5 2 8-5 3-6.500M23 52c5-2.500 11-1.500 16 .5','#f2fbff',3.400),1],
    ['quick','Quick fingers','Makes your fingers so quick you can hardly see them.','Your spells come back twice as fast for a while.',[['skullcap',1],['berries',2]],['honey'],'#e8a62e','#fff0b8',P_('M32 36l3 6.800 7.200.7-5.400 4.800 1.700 7L32 51.500l-6.500 3.800 1.700-7-5.400-4.800 7.200-.7Z','#fffbe6'),1]]){BOOK[k]={n,tale,need,have,s:'drink',lock};THINGS[k]=[n,say_];ICON[k]=bottle(c,l)+p;DYE[k]=parseInt(c.slice(1),16)}
  /* ---- what people give her to eat. It heals a bit, so it's good to have some along ---- */
  const nut=(x,y)=>P_(`M${x} ${y-13}c2 4 13 5 13 14.500 0 6.500-6 10-13 10s-13-3.500-13-10c0-9.500 11-10.500 13-14.500Z`,'#8a4a2c',OUT)+P_(`M${x-11} ${y+4.500}c5 3 17 3 22 0 0 4-5 5.500-11 5.500s-11-1.500-11-5.500Z`,'#e9c9a0')+P_(`M${x-8} ${y-1}c1-4 4-6 7-6.500-2 3-4 5-4.500 9Z`,'#c98a5c'),
    bone=(x,y,a)=>`<g transform="translate(${x} ${y}) rotate(${a})">`+P_('M-13-4.500C-13-11-23-11-23-4-29-3-29 5-23 6c0 7 10 7 10 .5h26C13 13 23 13 23 6c6-1 6-9 0-10 0-7-10-7-10-.5Z','#e2b26c',OUT)+P_('M-20-3c2-3 5-3 5 1h26c-8 2-20 2-30 1.500Z','#f7d9a2')+'</g>',
    carrot=(x,y,a)=>`<g transform="translate(${x} ${y}) rotate(${a})">`+L_('M0-13C-3-20-7-23-11-25M0-13c0-7 0-11 1-16M0-13c3-6 6-9 11-11',EDGE,7)+L_('M0-13C-3-20-7-23-11-25M0-13c0-7 0-11 1-16M0-13c3-6 6-9 11-11','#7fb266',3.200)+P_('M-9-8c0-8 18-8 18 0 0 12-4 26-9 36-5-10-9-24-9-36Z','#f08a2c',OUT)+P_('M-5-9c0-3 4-4 6-4-3 5-3 16-2 26-3-7-4-15-4-22Z','#ffc06e')+L_('M3-1h5M2 8h4','#c4631a',2.200)+'</g>',
    FOOD={carrots:['Carrots','From the farmer. An apothecary has to eat.',carrot(21,31,14)+carrot(43,31,-10)],
      bread:['Fresh bread','Still warm. Smell it!',P_('M5 40C3 26 16 17 32 17s29 9 27 23c-1 10-8 14-27 14S6 50 5 40Z','#d9964e',OUT)+P_('M10 38c1-9 9-14 20-15-8 3-13 8-14 16Z','#f5c884')+[[21,24],[33,21.500],[45,24.500]].map(([x,y])=>L_(`M${x} ${y}c3 4 4 8 3 13`,'#9a5626',3.400)).join('')],
      pie:['Pumpkin pie','The farmer won’t say how much butter is in it.',P_('M9 34h46l-6 17c-1 4-4 6-8 6H23c-4 0-7-2-8-6Z','#a86d47',OUT)+P_('M4 33c0-5 4-8 9-8 4-10 34-10 38 0 5 0 9 3 9 8 0 4-5 5.500-9 5.500H13c-4 0-9-1.500-9-5.500Z','#e9b06a',OUT)+P_('M17 28c4-7 26-7 30 0Z','#f08a2c',THIN)+L_('M24 22.500l7 5M34 21.500l7 6M43 23.500l-6 4M31 21.500l-7 6','#fbdca6',3)],
      cheese:['Sheep’s cheese','The sheep made it. The shepherd only helped.',P_('M5 35L42 13c9 3 15 11 17 22v18H5Z','#ffd873',OUT)+P_('M5 35h54v18H5Z','#f2b03c',OUT)+DOT(17,44,4.200,'#d08a22','')+DOT(35,42,5,'#d08a22','')+DOT(50,47,3.400,'#d08a22','')+DOT(38,25,3.600,'#f2b03c','')],
      soup:['Soup in a jar','The innkeeper calls it the good soup.',P_('M14 21h36c4 4 6 9 6 16 0 14-6 22-13 22H21c-7 0-13-8-13-22 0-7 2-12 6-16Z','#e6f3f1',OUT)+P_('M10.500 35h43c1 13-4 22-10.500 22H21c-6.500 0-11.500-9-10.500-22Z','#ef8f38')+DOT(22,43,3.200,'#ffd36a','')+DOT(33,49,3.200,'#8fc06a','')+DOT(42,42,3.200,'#ffd36a','')+P_('M15 32c-2 3-3 6-3 10','none','stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"')+P_('M10 12c6-6 38-6 44 0l2 9c-9 4.500-39 4.500-48 0Z','#c85a66',OUT)+L_('M12 20c10 3.500 30 3.500 40 0','#f0a0a0',2.400)],
      apple:['Toffee apple','She only licked it once.',L_('M32 30V5',EDGE,8)+L_('M32 30V5','#ecc98e',3.600)+P_('M32 23c8-7 23-3 23 12 0 14-10 24-17 24-2.500 0-3.500-1-6-1s-3.500 1-6 1C19 59 9 49 9 35c0-15 15-19 23-12Z','#cc3838',OUT)+P_('M15 36c0-7 3-10 9-11-3 4-5 8-5 14Z','#ffa48e')+DOT(43,46,2.200,'#ff8d78','')],
      sausage:['Dried sausage','It keeps for months. It never gets that old.',P_('M7 23C5 12 18 7 27 14c9 8 17 9 26 6 9-3 13 9 5 15-13 10-31 8-42-3-4-3-8-4-9-9Z','#b8553c',OUT)+P_('M12 19c3-4 8-3 12 .5 6 6 13 9 20 9-10 3-19 0-26-6-2-1.500-5-1.500-6-3.500Z','#e08c66')+L_('M22 27l4-5M33 32l2.500-5M44 32l0-5','#8a3626',2.600)+L_('M58 19l4-5M7 25l-4 3',EDGE,3.400)],
      nuts:['Roasted chestnuts','Careful, they’re hot.',nut(18,40)+nut(46,40)+nut(32,25)],
      cake:['Plum cake','One piece is never enough. She knows.',P_('M4 31L38 14l22 10-31 18Z','#fff0d8',OUT)+P_('M4 31l25 11v15L4 46Z','#eec088',OUT)+P_('M29 42l31-18v15L29 57Z','#d99a58',OUT)+L_('M6 39l23 10 29-17','#9a4a86',3.200)+DOT(22,30.500,4.200,'#7d3a8c',THIN)+DOT(35,23.500,4.200,'#7d3a8c',THIN)+DOT(40,31,4.200,'#7d3a8c',THIN)],
      biscuit:['Bone biscuits','They’re only called that.',bone(31,22,-12)+bone(33,44,9)]};
  for(const k in FOOD){THINGS[k]=[FOOD[k][0],FOOD[k][1]];ICON[k]=FOOD[k][2]}
  /* something she can have right away */
  const treat=k=>!!k&&(!!FOOD[k]||!!BOOK[k]&&part(k)==='drink');
  /* a sheet of paper with something on it: a recipe somebody gives her */
  const paper_=k=>P_('M10 5h33l12 12v42H10Z','#fff3d4',OUT)+P_('M43 5v12h12Z','#e2cda0',OUT)+`<g transform="translate(17 13) scale(.44)">${pic(k)}</g>`+L_('M18 47h28M18 53h19','#b99b72',2.600);
  /* ---- the parts of the book ---- */
  const PARTS={cure:['Remedies',P_('M9 47C4 25 18 9 53 8c3 28-12 43-33 42l-9 9Z','#7fb266',OUT)+L_('M13 55C22 40 32 28 44 18','#3f6b4a',3)],dye:['Dyes',paintpot(PAINT.red)],drink:['Potions',bottle('#e2506a','#ffc2cc')]},
    part=k=>BOOK[k].s||'cure',inPart=s=>ALL.filter(k=>part(k)===s),open_to=k=>!BOOK[k].lock||sv.pages.includes(k),mine_=k=>part(k)==='dye'&&given(k);
  /* somebody has given her a recipe. sv.news: what she hasn't looked at yet */
  function teach(k){if(!BOOK[k]||sv.pages.includes(k))return false;sv.pages.push(k);sv.news.push(k);keep();nudge('bagb');return true}
  /* who needs one of these: the story first, then everybody who has asked. And how many */
  const TALE_={salve:['The farmer',()=>sv.ch>1&&sv.ch<6&&!sv.did.includes('knees')],burn:['The baker',()=>sv.did.includes('burnAsk')&&!sv.did.includes('burn')],tea:['The priest',()=>sv.did.includes('teaAsk')&&!sv.did.includes('slept')]},
    asked=k=>[...(TALE_[k]&&TALE_[k][1]()?[TALE_[k][0].replace('The','the')]:[]),...JOBS.open().filter(j=>JOBS.job(j).k===k).map(j=>TALK.NAME[JOBS.job(j).w].replace('The ','the '))],
    for_=k=>{const l=asked(k);return l.length?'For '+l.join(' and '):''};
