    /* ================= things that aren't tea =================
       Not everybody who needs her needs something from the pot. Each of these happens once, on its own day, and she can say no. MORE_ holds the ones that are still going on, the day isn't over before they are (see people_).
       'seek1': hide and seek. 'loaf': bread for the hunter. 'posies': flowers for the graves */
    const no_way=(p,l)=>{if(p&&crew[p.kind]===p){p.idle=null;leaves(p,l||[from(p,6,26)],p.kind==='girl'?3:1.9)}};
    /* somebody who is there for one of these, and stays there until it's over */
    function*other_(k,f){if(did(k))return;MORE_.add(k);try{while(!DAY.day)yield .3;yield*f()}finally{MORE_.delete(k)}}

    /* ---- hide and seek ----
       She hides three times. You can see the top of her head, and every now and then you hear her giggle */
    const HIDEAWAY=[[-4,21.45],[29.2,12.7],[0,2.95],[21.6,8.95],[2.1,11.4]];let seek_n=0,seek_at=null;
    const seek_=()=>other_('seek1',function*(){let yes=null;const ASK=[['Do you want to play hide and seek? I hide, and you look for me!','happy',[['I’ll count to ten',()=>{yes=true;return null}],['Not right now',()=>{yes=false;return[['… All right. Then I’ll play with the cat.']]}]]]];
        while(!did('hat')&&(did('pointy')||sv.look.hat==='witch')&&sv.ch<4)yield .5;const p0=yield*comesUp_('girl',ASK,'Apothecary! Hey!',[1.6,6.9]);note('seek1');if(!yes){no_way(p0);return}
        let G_=p0;const low=W=>{W.y-=.20;W.ux+=.16;W.mood='happy'};const L=[];seek_n=0;QUEST.kick&&QUEST.kick();
        for(let i=0;i<3;i++){/* not the one she was behind just now, and not right next to her */const c=HIDEAWAY.map(h=>at(...h)).filter(h=>!L.includes(h)&&L.every(o=>gap(o,h)>1)&&gap(h,you)>9);const s=c[dice()*c.length|0]||at(...HIDEAWAY[i]);L.push(s);
          yield*staged(function*(){SCENE.about(you,.50,{v:2.4});yield .5;face_='blink';if(crew.girl===G_){G_.idle=null;G_.face=null;const q=from(G_,7,20);G_.to=q?{x:q.x,z:q.z,v:4}:null}yield*tells_(i?'… eight, nine, ten!':'One, two, three … eight, nine, ten!',i?1.9:2.9);face_=null;G_=crew.girl||lead('girl');put(G_,s.x,s.z,YAW);G_.to=G_.then=null;G_.face=YAW;G_.idle=null;G_.tell=null;G_.wear=low;G_.hid_=true;seek_at=s;yield .35});
          let w=1.4,t=0,found=false;while(!found){yield 0;if(crew.girl!==G_){G_=lead('girl');put(G_,s.x,s.z,YAW);G_.face=YAW;G_.wear=low}if(!DAY.day){yield .4;continue}if(room||trip||acts){continue}t+=D;if((w-=D)<0){w=3.4+dice()*1.6;const l=gap(s,you);SND.play('girl.ha',{x:s.x,z:s.z,far:40,v:.7,gap:0});if(l<16)for(let k=0;k<3;k++)art.spark(s.x+(dice()-.5)*.5,ground(s.x,s.z)+1.1,s.z+(dice()-.5)*.5,0xffe2a0,1,1,.045)}
            /* she can't find her: then the lights help */if(t>22&&!aim)goto_(...RF(s),'the giggling');if(gap(s,you)<2.5&&free_()&&!TALK.on())found=true}
          unaim();seek_n=i+1;seek_at=null;G_.wear=null;G_.hid_=false;G_.wave=1.3;SND.play('pop',{v:.5,x:s.x,z:s.z});puff(s.x,s.z,.4,0);for(let k=0;k<.4;k+=D){G_.o.g.position.y=ground(s.x,s.z)+S(k/.4*Math.PI)*.34;yield 0}
          if(i<2){shout(G_,['You found me!','How did you do that?'][i],1.7);G_.face=null;for(let k=0;k<1.7;k+=D){if(!acts)G_.face=way(G_,you);yield 0}}}
        yield*talkTo(G_,[['You’re good at this! Mama never finds me.','happy'],...GIFTS.from('girl','apple',[])]);tick('happy','The little girl','I found her three times.');no_way(G_)});

    /* ---- a loaf for the hunter ----
       He's out by his fire, and he says he isn't hungry */
    const LOAF_FIRE=2;
    const loaf_=()=>other_('loaf',function*(){let yes=null;const ASK=[['The hunter’s out by his fire again. He says he isn’t hungry. He’s always hungry.'],['Could you take him this loaf? Say I made too many.',null,[['I’ll take it to him',()=>{yes=true;return[['You’re a lifesaver!','happy']]}],['Not right now',()=>{yes=false;return[['Another time, then.']]}]],BAG.svg('bread',66)]];
        const p0=yield*comesUp_('baker',ASK,HEY.baker,[-12.6,-9.2]);note('loaf');no_way(p0);if(!yes)return;loaf_k=1;if(!host&&!camp_){sv.fire=LOAF_FIRE;pitch(LOAF_FIRE);keep()}QUEST.kick&&QUEST.kick();let H=null;
        for(;;){yield 0;const s=at(...SEAT_);if(!DAY.day){yield .4;continue}if(!H||crew.hunter!==H){if(!room&&gap(s,you)<48&&!trip&&!acts&&!crew.hunter){H=lead('hunter');put(H,s.x,s.z,look_(...SEAT_,...FIRE_,.35));H.face=H.yaw;H.eye=null;H.fear=0;host={p:H,was:null,t:0};sits_(H,true);H.idle=()=>[['I’m not hungry.']]}else continue}
          if(room||trip||acts||gap(H,you)>5||!free_())continue;
          yield*talkTo(H,[['I’m not hungry.',null,[['The baker made too many',()=>[['… Is that the one with the seeds?','happy',null,BAG.svg('bread',66)],['He never makes too many. … Tell him it was all right.']]]]]]);break}
        loaf_k=2;H.idle=()=>[BYE[0]];yield .5;let t=0;for(;;){yield .2;if(DAY.day&&!room)break}
        signs.baker='talk';yield*hear('baker',()=>[['And? Did he eat it?',null,[['All of it',()=>[['I knew it!','happy'],...(GIFTS.had('neck:kerchief')?GIFTS.from('baker','bread',[]):GIFTS.from('baker','neck:kerchief',[]))]]]]],{seek:true});loaf_k=0;tick('bread','The baker','The hunter ate all of it.')});let loaf_k=0;

    /* ---- flowers for the graves ----
       The old apothecary's stone has been there from the beginning. He goes there every week, and this time he doesn't want to go alone */
    const POSY=[[-3.3,-67.72,'She was ninety-one. She outlived four cats.'],[-8.0,-68.42,'The baker’s father. His rye bread was the best. Don’t tell his son I said that.'],[-7.85,-71.0,null]];let posy_n=-1;
    const posyAt=i=>{const[r,f]=POSY[i],q=at(r,f),o=STAGE().posy();o.position.set(q.x,ground(q.x,q.z)+.15,q.z);o.rotation.y=YAW+.4+i*.7;scene.add(o);STAGE().mine.push(o);return o};
    const posies_=()=>other_('posies',function*(){let yes=null;const ASK=[['It’s flower day. I put fresh ones on the graves, every week.'],['I’d rather not do it alone today. Would you come with me?','scared',[['I’ll come with you',()=>{yes=true;return[['Good. Here, these are yours. I’ve got mine.','happy']]}],['Not right now',()=>{yes=false;return[['Another time, then.']]}]]]];
        const p0=yield*comesUp_('digger',ASK,HEY.digger,[-13.5,-12.5]);note('posies');if(!yes){no_way(p0);return}posy_n=0;QUEST.kick&&QUEST.kick();no_way(p0,[at(-26,-44),at(-12.2,-73.0),at(-6.2,-69.4)].map((q,i)=>q));let D_=null;
        for(let i=0;i<3;i++){const[r,f,t]=POSY[i],q=at(r,f),by_=at(r+(i===1?-1.25:1.3),f-.55),o={g:{position:new THREE.Vector3(q.x,ground(q.x,q.z)+.35,q.z),scale:{x:1}},k:{h:0}},T_='Put the flowers down';let put_it=false;
          while(!put_it){yield 0;const d=room||trip?1e9:gap(q,you);/* he's there before her */if(!D_||crew.digger!==D_){if(d<42&&!acts&&(!crew.digger||crew.digger.off)){D_=lead('digger');if(gap(D_,by_)>16||D_.x>9e3)put(D_,by_.x,by_.z,way(by_,q));D_.idle=()=>[['That’s the next one.']];D_.to={x:by_.x,z:by_.z,v:1.7}}}else if(!D_.to&&gap(D_,by_)>.4&&!D_.talk){D_.face=null;D_.to={x:by_.x,z:by_.z,v:1.7}}else if(!D_.to)D_.face=way(D_,q);
            if(!DAY.day||me.down||acts||!free_()||d>6.5){if(tip_&&tip_.text===T_&&d>7.5)done();continue}if(!tip_&&sayT<=0)hint(T_,SHOW.tap(()=>({x:q.x,y:ground(q.x,q.z)+.35,z:q.z,h:0}),()=>[[o,()=>{put_it=true}]]))}
          done();yield*staged(function*(){/* he's on one side and she's on the other, so you can see the stone between them */const s=at(r+(D_&&crew.digger===D_&&RF(D_)[0]<r?.95:-.95),f-.50);SCENE.shot({x:q.x,z:q.z,y:ground(q.x,q.z)+.55,k:cw<ch?.46:.38,v:2});yield*goes(s.x,s.z,2.2,3.5);for(let t=0;t<.3;t+=D){turnsTo(q,9);yield 0}DOES.set({bow:1});yield .5;put_('posy'+i,()=>posyAt(i));SND.play('rustle',{v:.5});DOES.set({bow:0});yield .7;
            if(t&&D_){yield*speaks(D_,t,2.6+t.length*.045)}else if(D_){for(let k=0;k<.5;k+=D){turnsTo(D_,7);yield 0}D_.face=way(D_,you);SCENE.about([D_,you],cw<ch?.52:.44,{v:2});yield .6;yield*says([...by(D_,['He’d have liked you. He’d have let you win at checkers. … Once.','happy'],['Thank you. It’s easier with two.']),...(GIFTS.had('r:dye:black')?GIFTS.from('digger','biscuit',[]):GIFTS.from('digger','r:dye:black',[])).map(l=>Object.assign([...l],{by:D_}))],true)}});posy_n=i+1}
        posy_n=-1;tick('chamomile','The churchyard','There are fresh flowers on the graves.');if(D_&&crew.digger===D_)no_way(D_,[at(...TOWN.HOME.digger)])});
    /* his stone, for as long as there aren't two of them */
    function graveStep(){const on=sv.ch<12&&!room&&Math.hypot(...RF(you).map((v,i)=>v-[-7.85,-70.45][i]))<58,has_=sets.some(s=>s.name==='tomb0');if(on&&!has_&&!acts){put_('tomb0',()=>STAGE().tomb(-7.85,-70.45,[['The apothecary',50,150,.62]],{old:1}));const q=at(-7.85,-70.45);if(!art.EXTRA.some(e=>e[0]===q.x&&e[1]===q.z))art.EXTRA.push([q.x,q.z,.40])}else if(!on&&has_&&!acts){drop('tomb0');for(let i=0;i<3;i++)drop('posy'+i)}}
    /* what the card says about these. N: see notes_ */
    function moreNotes(N){if(MORE_.has('seek1')&&did('seek1')&&seek_at)N('happy','Hide and seek',['She’s giggling somewhere.','She’s giggling somewhere. I’ve found her once.','She’s giggling somewhere. I’ve found her twice.'][seek_n]||'',{go:null});
      if(MORE_.has('loaf')&&loaf_k===1)N('bread','A loaf for the hunter','He’s out by his fire.',{go:()=>[...SEAT_,'the hunter’s fire']});if(MORE_.has('loaf')&&loaf_k===2)N('talk','The baker','He’ll want to know if the hunter ate it.',{go:()=>{const p=crew.baker||folk_('baker');return p.x<9e3?[...RF(p),'the baker']:null}});
      if(MORE_.has('posies')&&posy_n>=0){const q=POSY[Math.min(2,posy_n)];N('chamomile','Flowers for the graves',posy_n+' of 3. The gravedigger doesn’t want to do it alone.',{go:()=>[q[0],q[1],'the churchyard']})}}
