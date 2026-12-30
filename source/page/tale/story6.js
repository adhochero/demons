
    /* ================= the village at her door =================
       He has brought them all. And everything they're afraid of becomes one, the biggest there has ever been */
    const HERE_=[-92.1,-89.9],SKY=[-89.7,-88.9],MOB=[['priest',-89.75,-90.7,null],['farmer',-88.5,-89.35,'fork'],['baker',-87.15,-90.5,'torch'],['shepherd',-88.1,-92.0,'fork'],['innkeeper',-86.6,-88.75,'torch'],['digger',-89.15,-93.3,'fork'],['woodcutter',-86.4,-92.4,'torch']],
      EDGE_={farmer:[-85.6,-91.6],baker:[-86.0,-94.6],shepherd:[-94.6,-92.6],innkeeper:[-84.2,-89.6],digger:[-88.2,-96.2],woodcutter:[-84.4,-93.6]};
    let god=null;/* the angel, as long as it only belongs to the scene: o, how it moves, how big it is */
    const kin=k=>cast.find(p=>p.kind===k),torches=()=>EVE.lights(cast.filter(p=>p.torch).map(p=>({x:p.x,z:p.z,R:3.8,k:.62})));
    function show_god(kind,r,f,{k=1.12,y=0,yaw=YAW}={}){hide_god();const o=art.demon(kind),q=at(r,f);o.g.position.set(q.x,ground(q.x,q.z)+y,q.z);o.g.rotation.y=yaw;o.g.scale.setScalar(k);scene.add(o.g);god={o,q:{calm:true},x:q.x,z:q.z};for(let i=0;i<30;i++)art.act(o,1/60,i/60,god.q);return god}
    const hide_god=()=>{if(god){scene.remove(god.o.g);god=null}};
    const crowd=(edge)=>{for(const[k,r,f,mob]of MOB){if(k==='priest')continue;const[a,b]=edge?EDGE_[k]:[r,f],p=hire(k,a,b,look_(a,b,...SKY,.4),'scared',mob);p.torch=mob==='torch'}};
    /* their shapes take a moment to make. Better while it's dark */
    const ready_=()=>{for(const k of['angel','fallen','cherub'])art.demon(k)};
    function*mobs(){yield*cut(()=>{ready_();const q=at(...HERE_);goOut(q.x,q.z,look_(...HERE_,-89,-91,.3));EVE.now(.85,.10);dismiss();for(const[k,r,f,mob]of MOB){const p=hire(k,r+7.5,f-2.4,look_(r+7,f-2,...HERE_),'scared',mob);p.torch=mob==='torch';walks(p,[[r,f,look_(r,f,...HERE_,.40)]],k==='priest'?2.5:2+dice()*.4)}SCENE.at(-89.3,-91.6,.96,{cut:1})});
      const pr=kin('priest'),fa=kin('farmer'),inn=kin('innkeeper'),L=cast.filter(p=>p!==pr);while(trip){torches();yield 0}for(let t=0;t<2.4;t+=D){torches();yield 0}
      yield*speaks(pr,'There she is!',1.7);yield*speaks(pr,'She’s a witch!',2);yield*speaks(inn,'A witch?',1.4);yield*speaks(fa,'But she’s our apothecary! My knees …',2.7);yield*speaks(pr,'She lives with devils. I saw it with my own eyes!',3.1);
      for(const p of L)p.panic=.35;const up_=()=>{const q=at(...SKY);return[q.x,ground(q.x,q.z)+3.4,q.z]};SCENE.at(-89.5,-90.4,1.08,{v:1.2});EVE.to(1,.35,.3);
      yield*together_(...cast.map((p,i)=>(function*(){yield i*.13;yield*stream(head(p,1.5),up_,3.2,{n:15,up:1.1,s:.50,w:.24})})()),(function*(){yield 1.9;for(const p of L)p.nod=-.28;yield*speaks(fa,'What is that?',1.6)})());
      /* and there it is */
      {const g=show_god('angel',...SKY,{k:.05,y:.55});put_('beam',()=>STAGE().beam(...SKY,{w:5.2,h:13,o:.42}));for(let i=0;i<16;i++){const a=i*.393,q=g.o.g.position;art.smoke(q.x+S(a)*.8,q.y+1.6+dice()*1.8,q.z+C(a)*.8,S(a)*2.6,.6+dice(),C(a)*2.6,.7+dice()*.4,1.2,.9)}for(let t=0;t<1.5;t+=D){const u=ease(t/1.5);g.o.g.scale.setScalar(.05+1.07*u);yield 0}}
      pr.mood='happy';{const q=at(-89.75,-92.3);pr.to={x:q.x,z:q.z,v:1.6,a:look_(-89.75,-92.3,...SKY,.6)}}for(const p of L){const q={x:p.x*2-at(...SKY).x,z:p.z*2-at(...SKY).z},l=gap(p,q)||1;p.to={x:p.x+(q.x-p.x)/l*1.6,z:p.z+(q.z-p.z)/l*1.6,v:1.7};p.face=way(p,at(...SKY))}
      yield .9;yield*speaks(pr,'God has heard me!',2.3);yield*speaks(pr,'Take her!',1.6);
      /* it doesn't even look at her */
      {const g=god,a0=g.o.g.rotation.y,a=way(g,pr);SCENE.at(-89.6,-90.6,.92,{v:1.4});for(let t=0;t<1.5;t+=D){g.o.g.rotation.y=a0+wrap(a-a0)*ease(t/1.5);yield 0}drop('beam');g.q={wind:1};pr.mood='scared';pr.panic=.0;pr.nod=-.30;yield 1.3;
       yield*stream(head(pr,1.5),()=>[g.x,g.o.g.position.y+2.2,g.z],1.5,{n:44,up:.5,s:.52,w:.26});
       /* he doesn't say anything */
       const x=pr.x,z=pr.z,y=ground(x,z),rf=RF(pr);kick=1.4;put_('beam2',()=>STAGE().beam(...rf,{w:2.1,h:12,o:.85}));STAGE().gone(pr);for(const p of L){p.panic=1;const[r,f]=EDGE_[p.kind];walks(p,[[r,f,look_(r,f,...SKY,.4)]],4.4+dice())}
       for(let t=0,q=0;t<2;t+=D){q+=D*70;while(q>1){q--;const a=dice()*6.283,k=dice()*.5;art.spark(x+S(a)*k,y+.2+dice()*2.1*(1-t/2.4),z+C(a)*k,[0xffc24a,0xff8a30,0xffe9a0,0xffd98a,0xff6a2a][dice()*5|0],1,1.6+dice(),.06+dice()*.05)}pr.o.g.scale.set(1-.25*t/2,Math.max(.02,1-ease(t/2)),1-.25*t/2);torches();yield 0}
       dismiss(pr);drop('beam2');put_('gold2',()=>STAGE().lies(rf[0]+.3,rf[1]-.2,.9,1));g.q={calm:true};yield 1}
      note('angel')}
    /* and somebody has to stop it. In front of everybody */
    function*fight(){let d=null;if(!cast.length)crowd(true);EVE.to(1,.30,.3);torches();const start=()=>{const g=god,q=g?{x:g.x,z:g.z}:at(...SKY);spawn('fallen',97,q.x,q.z);d=demons[demons.length-1];d.fear=1;d.home={x:q.x,z:q.z};if(g)d.yaw=g.o.g.rotation.y;for(let i=0;i<18;i++){const a=i*.35;art.smoke(q.x+S(a)*.9,ground(q.x,q.z)+.6+dice()*3,q.z+C(a)*.9,S(a)*2.4,.4+dice(),C(a)*2.4,.8+dice()*.4,1.3,.95)}hide_god();wake(d);d.wait=1.4;target=d};
      revive=()=>['Get up! Please!','Don’t stop now!','You can do it!'][calls++%3];start();if(!kin('girl')){const g=hire('girl',-87.6,-95.4,YAW,'scared');g.panic=.6}yield .6;shout(kin('innkeeper')||kin('farmer'),'It’s coming for us!',2);
      const said=[[.72,'girl','It’s only scared! Just like all of you!',['girl']],[.50,'farmer','Leave her alone, you overgrown goose!',['farmer','shepherd']],[.27,'baker','We … we’re not afraid of you!',['baker','innkeeper','digger','woodcutter']]];let n=0;
      for(;;){/* it doesn't let her go, and neither does the story. Going inside isn't winning */
        if(room){const q=at(...HERE_);yield*cut(()=>goOut(q.x,q.z,YAW));start();n=0;yield 0;continue}
        if(!demons.includes(d)||!d.fear)break;const p=d.g.position;d.home.x=p.x;d.home.z=p.z;torches();
        if(gap(p,you)>15.5&&!d.run&&!d.stun){const a=way(p,you),l=gap(p,you)-7;for(let i=0;i<10;i++)art.smoke(p.x,p.y+1+i*.3,p.z,S(i)*2,1,C(i)*2,.8,1,.9);p.x+=S(a)*l;p.z+=C(a)*l;solid(p,1)}
        if(!d.mad&&!d.stun&&!me.down)wake(d);
        if(n<3&&!d.stun&&d.hp<d.max*said[n][0]&&!me.down){const[,k,t,l]=said[n++];const p=kin(k);if(p){shout(p,t,3);for(const o of l){const q=kin(o);if(q){q.panic=0;q.mood='calm'}}/* and that gives her some of her magic back */const L=l.map(kin).filter(Boolean);if(T.cheer>0)for(let i=0;i<7;i++){const q=L[i%L.length].o.g.position;gifts.push({x:q.x,y:q.y+1.1,z:q.z,t:-i*.07,a:i*2.4,n:T.cheer/7})}}}
        if(d.stun&&!d.told){d.told=true;for(const p of cast){p.panic=0;p.mood='calm'}const g=kin('girl');if(g)shout(g,'Now take it off! Like the last time!',3)}
        yield 0}
      revive=null;return d}
    const SMALL_=[-89.3,-91.9];
    CH[11]=function*(){want=null;enters=null;for(const k of people)gone.add(k);locked='It’s locked.';if(owns('boss')||pet)SHADE.hide(true);
      if(!did('angel')){yield*calmly(0);yield*staged(mobs)}
      let d=null;if(!did('won')){if(room||!near(...SKY,20)){yield*cut(()=>{ready_();const q=at(...HERE_);goOut(q.x,q.z,YAW)});while(trip)yield 0}EVE.now(1,.3);d=yield*fight();note('won')}
      if(!did('small')){/* closed in the middle of it: they're all still there */if(room||!cast.length||!near(...SKY,24)){yield*cut(()=>{ready_();const q=at(...HERE_);goOut(q.x,q.z,YAW);EVE.now(1,.3)});while(trip)yield 0;if(!cast.length){crowd(true);hire('girl',-87.6,-95.4,YAW,'scared')}}
        yield*staged(function*(){const q=d?{x:d.g.position.x,z:d.g.position.z}:at(...SMALL_);if(d){const i=demons.indexOf(d);if(i>=0)demons.splice(i,1);fogOff(d);clearOf(d);d.g.visible=false;scene.remove(d.g)}
          for(let i=0;i<26;i++){const a=i*.2417,v=1.6+dice()*2;art.smoke(q.x+S(a)*.7,1+dice()*3,q.z+C(a)*.7,S(a)*v,.8+dice(),C(a)*v,.6+dice()*.4,1.2,.9);art.spark(q.x+S(a)*.5,1+dice()*3,q.z+C(a)*.5,0xffe6a0,1,2.4,.08)}
          const c=show_god('cherub',...RF(q),{k:1,y:1.2,yaw:YAW-.42}),b=at(...SMALL_),m=at(-90.85,-91.9);SCENE.at(-89.6,-91.4,.70,{v:1.4});for(const p of cast)p.torch=false;EVE.to(.55,0,.12);EVE.lights([{x:b.x,z:b.z,R:3.6,k:.5}]);
          path={x:m.x,z:m.z,v:2.6};for(let t=0;t<2.4;t+=D){const u=ease(t/2.2),g=c.o.g.position;g.x=lerp(q.x,b.x,u);g.z=lerp(q.z,b.z,u);g.y=ground(g.x,g.z)+lerp(1.2,.12,u)+.06*S(now2*2);yield 0}path=null;c.x=b.x;c.z=b.z;
          const W=[['girl',-87.95,-91.0,'happy'],['farmer',-92.3,-90.2,'calm'],['shepherd',-91.3,-89.1,'calm'],['innkeeper',-89.85,-88.6,'calm'],['baker',-87.25,-93.3,'calm'],['digger',-88.6,-94.6,'calm'],['woodcutter',-86.2,-90.2,'calm']];
          for(const[k,r,f,mood]of W){const p=kin(k);if(!p)continue;p.nod=0;p.panic=0;p.mood=mood;walks(p,[[r,f,look_(r,f,...SMALL_,.5)]],k==='girl'?3.2:1.9)}for(let t=0;t<2.6;t+=D){turnsTo(b);yield 0}
          yield*speaks(kin('girl'),'It’s so small!',2.1);const f=kin('farmer');yield*speaks(f,'And all of that was in there?',2.3);yield*speaks(kin('girl'),'That was in us.',2.2);yield*speaks(kin('innkeeper'),'Poor thing. Does it eat soup?',2.4);for(const p of cast)p.mood='happy';
          yield*talkTo(f,[['So we did all of that ourselves. All these years.',null,[['You were scared',()=>[['Well. Then we’ll have to stop that.','happy'],['I’m eighty-two. It’s about time.','happy']]],['You couldn’t have known',()=>[['He could have. The old one. I think he did know.'],['We’ll bring him home tomorrow. All of us.','happy']]]]]]);
          yield*speaks(kin('girl'),'Can it stay with you?',2);yield .4;yield*thinks('Of course it can.',1.8)});note('small')}
      yield*staged(function*(){yield*cut(()=>{dismiss();hide_god();drop('gold2');drop('beam');EVE.now(0);EVE.lights([]);SCENE.free(true);gone.clear();all_calm=true;fearT=0;fearStep(0);theEnd()})})};
    /* ---- the end ---- */
    function theEnd(){const e=document.createElement('div');e.id='fin';e.innerHTML='<div><b>The End</b><span>Nobody in the village is afraid any more.<br>You can stay as long as you like.</span></div>';document.body.append(e);let up=false;const off=()=>{if(up)return;up=true;e.classList.add('off');setTimeout(()=>e.remove(),700)};setTimeout(()=>e.classList.add('on'),30);setTimeout(()=>{e.onclick=off},1200);setTimeout(off,7000)}
    /* what they say from then on */
    const THEN={baker:[[['Look at me! I’m baking. It’s only me and the fire in here.','happy']],[['Bread for everybody!','happy'],['Even for the ones that eat the basket, too.']]],seamstress:[[['One of them holds my yarn now.','happy'],['With eight legs you never drop a stitch.','happy']],[['I sleep like a stone, dear.','happy']]],shepherd:[[['Ten sheep! One of them crackles when you pet it.','happy']],[['Is that a cloud?'],['Oh, good. She’s back.','happy']]],
      farmer:[[['Carrots for everybody! Even for the ones with the teeth.','happy']],[['I’ve been thinking about dancing. At my age!','happy']]],girl:[[['I told them. Didn’t I tell them?','happy']],[['I gave it my old blanket. The dark one, I mean.','happy']]],digger:[[['We’ve brought him home, the old one.'],['His grave isn’t empty any more. And it’s full of flowers.','happy']]],woodcutter:[[['Somebody ran towards me today.','happy'],['Towards!','happy']]],
      innkeeper:[[['Soup’s on the house, love. And bring the big hairy one.','happy']]],hunter:[[['I’ve hung up the spear.'],['Now I go looking for them to say that I’m sorry.']],[['They forgive you much too fast.','happy']]]},turn_={};
    /* the small one has moved in with her. It's mostly in front of the house */
    CH[12]=function*(){all_calm=true;locked=null;enters=null;want=null;EVE.to(0);fearT=0;for(let t=0;;){const h=!room&&near(-88.4,-90.6,30);if(h&&!god){show_god('cherub',-88.4,-90.4,{k:1,y:.12,yaw:YAW-.3})}else if(!h&&god)hide_god();if(god){t+=D;const b=at(-88.4,-90.4),g=god.o.g.position;g.x=b.x+S(t*.35)*.9;g.z=b.z+C(t*.27)*.7;g.y=ground(g.x,g.z)+.14+.07*S(t*1.8);const q=gap(god.o.g.position,you);god.o.g.rotation.y=turn(god.o.g.rotation.y,q<5?way(god.o.g.position,you):YAW+S(t*.4)*.8,1-Math.exp(-3*D))}yield 0}};

    /* ================= her map, and the grimoire ================= */
    /* something new flies up to its place in the corner, and there it shakes and flashes until she has opened it once. It never opens by itself.
       w: what flashes, i: what shakes, win: the window that belongs to it, did: she has opened it. on: only then.
       two: there are two devils now, and only one of them can come along. The book shows how to switch, until she has done it once */
    const NEWS={map:{w:'mapw',b:'mapb',win:()=>chart,did:'chart',on:()=>!no('map')&&sv.ch>0&&sv.ch<3,t:'Your map is up in the corner now. Tap it to open it.'},
      book:{w:'bookb',b:'bookb',win:()=>book,did:'leaf',on:()=>!no('book')&&did('tome'),t:'A grimoire! It’s up in the corner now. Tap it to open it.'},
      two:{w:'bookb',b:'bookb',win:()=>book,did:'two2',on:()=>swaps_()}};
    const swaps_=()=>did('two')&&!did('swap'),said_=new Set();let switched=false;
    let flies=null;const shows={},halo_={};
    function goesUp(k,at){mapOff();const e=document.createElement('div'),q=NEWS[k];e.className='mapup';e.append($(q.b).querySelector('svg').cloneNode(true));document.body.append(e);flies={e,k,at,t:0};$(q.w).classList.add('due');newsStep(0)}
    function takeMap(){if(want==='map')want=null;give('map');art.spark(2.3,2.6,.05,0xffe2a0,9,2,.06);goesUp('map',[2.3,2.55,.05])}
    function mapOff(){if(flies)flies.e.remove();flies=null;for(const k in NEWS){shows[k]=null;$(NEWS[k].w).classList.remove('due')}}
    function flash(k){const o=NEWS[k].w,w=$(o),h=halo_[o]||(halo_[o]=['glow','ring'].map(c=>{const e=document.createElement('i');e.className=c;w.append(e);return e}));
      h[0].animate([{opacity:0,transform:'scale(.5)'},{opacity:1,transform:'scale(1)',offset:.22},{opacity:.8,transform:'scale(1.02)',offset:.6},{opacity:0,transform:'scale(1.1)'}],{duration:1250,easing:'ease-out'});
      h[1].animate([{opacity:1,transform:'scale(.6)'},{opacity:0,transform:'scale(2.1)'}],{duration:900,easing:'cubic-bezier(.15,.6,.4,1)'});
      const q=(o,r,s,b)=>({offset:o,transform:`rotate(${r}deg) scale(${s})`,filter:`brightness(${b})`});if(!lazy.matches)$(NEWS[k].b).querySelector('svg').animate([q(0,0,1,1),q(.10,-15,1.24,1.45),q(.22,14,1.28,1.2),q(.35,-12,1.26,1.4),q(.48,10,1.22,1.15),q(.62,-7,1.15,1.2),q(.77,4,1.07,1),q(1,0,1,1)],{duration:860,easing:'linear'})}
    function newsStep(dt){
      if(switched&&book.hidden&&!trip&&!TALK.on()){switched=false;say('You can switch them any time.',4)}
      if(flies){const q=flies,b=$(NEWS[q.k].b).getBoundingClientRect(),[a,c]=onScreen(...q.at);q.t+=dt;const u=lim(q.t/.40,0,1),v=lim((q.t-.48)/.46,0,1),o=1-(1-u)**3,k=(.30+1.0*o+.18*S(u*Math.PI))*(1-v*.44),x=lerp(a,b.left+b.width/2,v*v),y=lerp(c-o*78,b.top+b.height/2,v*v)-S(v*Math.PI)*26;
        q.e.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${(S(q.t*7)*5*(1-v)).toFixed(1)}deg) scale(${k.toFixed(3)})`;if(v<1)return;mapOff();say(NEWS[q.k].t,6)}
      for(const k in NEWS){const q=NEWS[k];if(!q.on()||did(q.did)){shows[k]=null;continue}
        if(!q.win().hidden){note(q.did);shows[k]=null;continue}
        /* only while she can see it. A few times right away, and then every now and then */
        if(trip||acts||SCENE.busy||TALK.on()||BAG.open||!book.hidden||!chart.hidden)continue;const o=shows[k]||(shows[k]={t:.15,n:0});if((o.t-=dt)<=0){flash(k);o.t=o.n++<6?1.75:5}}}
    /* ================= running it ================= */
    let again=0;
    function*all(){while(CH[sv.ch]){const c=sv.ch;yield*CH[c]();unaim();if(sv.ch===c){sv.ch=c+1;keep();tries=0}}}
    /* everything the story has put anywhere goes away */
    function halt(){const g=run_;run_=null;rest=0;again=1.5;if(g)try{g.return()}catch(e){}ends();mapOff();tomeOff();if(down_)drop_h(down_);down_=null;all_calm=sv.ch>=12;dismiss();for(const s of sets)s.drop();sets.length=0;hide_god();path=null;want=null;enters=locked=revive=null;gone.clear();for(const o of[talks,signs,stay])for(const k in o)delete o[k];later_.length=0;cur=null;bell_=false;walk_=false;ROAD=ROAD0;EVE.lights([]);P.visible=true;for(const k in crew){crew[k].hid=false;release(k)}jobHalt();BAG.quit();NAVE.show(false);if(!room)art.goIn(false);all_calm=sv.ch>=12;
      for(let i=demons.length;i--;)if(demons[i].kind==='fallen'){const d=demons[i];fogOff(d);clearOf(d);scene.remove(d.g);demons.splice(i,1);if(target===d)target=null}for(const b of HERD.all)if(b.was){b.home=b.was;b.x=b.was.x;b.z=b.was.z;b.was=b.goal=null;b.tame=false;b.lost=0;b.gen=b.to=null}}
    function step(dt){step2(dt);jobStep(dt);leaving_()}
    function step2(dt){newsStep(dt);tomeStep(dt);fallen_();if(cast.length){for(const p of cast){if(p.mouth>0)p.mouth-=dt;/* the church and her place are drawn at the same spot */if(p.nave)p.o.g.visible=NAVE.in||acts}STAGE().act(cast,dt)}if(god)art.act(god.o,dt,now2,god.q);
      if(later_.length)for(const f of later_.splice(0))f();
      if(!run_&&!on&&sv.ch>0&&CH[sv.ch]&&tries<8&&!trip&&(again-=dt)<=0){tries++;run_=all();rest=0}
      if(run_&&(!run||acts)){rest-=dt;for(let i=0;i<6&&run_&&rest<=0;i++){const g=run_,r=g.next();if(run_!==g)break;if(r.done){run_=null;again=1e9;break}if(!r.value){rest=0;break}rest+=r.value}}}
    /* ---- straight to one of its parts, for testing ---- */
    const BASE=['run','roll','stam','heart','mana','s0'],ALL=[...BASE,'s1','s2','s3','home','map','book','bag','odd','smoke','why','circle','hide','call','read','priest'],THREE_=['river','knees','fearIn','people','sheepAsk','cloud','sheep','bakerTold','burnAsk','burn'],SEVEN=[...THREE_,'mass','missing','lamp','dark','girl'],NINE=[...SEVEN,'sent','teaAsk','slept'];
    const PARTS_=[['Your new place',1,BASE,[],{},0,[-89.4,-89.2]],['Gathering by the river',2,[...BASE,'home','map','bag'],[],{},0,[-72,-86]],['The pot',3,[...BASE,'home','map','bag','s1','s2','s3','odd'],['river'],{knitbone:3,bark:1},0,null],['It’s up again',4,[...BASE,'home','map','bag','s1','s2','s3','odd'],['river'],{salve:1},0,[-80,-95.4]],['The farmer’s knees',5,[...BASE,'home','map','bag','s1','s2','s3','odd','smoke','book','read'],['river'],{salve:1},0,[2.4,-10.5]],
      ['Who needs help?',6,ALL,THREE_.slice(0,4),{},0,[.4,-9]],['The shepherd’s sheep',6,ALL,[...THREE_.slice(0,4),'sheepAsk'],{},4,[108,66]],['The baker’s hand',6,ALL,[...THREE_.slice(0,4),'bakerTold'],{},4,[-13,-9]],['The sermon',6,ALL,[...THREE_.slice(0,7)],{},4,[26,10.4]],['The girl is missing',7,ALL,[...THREE_,'mass'],{},4,[8,-9]],['Her lantern',7,ALL,[...THREE_,'mass','missing'],{},4,[-150,112]],['The Dark at the standing stones',7,ALL,[...THREE_,'mass','missing','lamp'],{},4,[-181,193]],['“It isn’t evil!”',7,ALL,[...THREE_,'mass','missing','lamp','dark'],{},4,[0,-14]],
      ['The priest can’t sleep',8,ALL,[...SEVEN,'sent'],{},4,[29.5,12.8]],['The sleep tea',8,ALL,[...SEVEN,'sent','teaAsk'],{tea:1},4,[29.5,12.8]],['The old ruin',9,ALL,NINE,{},4,[141,226]],['The old apothecary',9,ALL,[...NINE,'calmed'],{},4,[146.4,254.5]],['The priest, and why he did it',9,ALL,[...NINE,'calmed','bones'],{},4,[146.4,254.5]],['The grave',10,ALL,[...NINE,'calmed','bones','why2','truth'],{},4,[146.4,254.5]],['The village at your door',11,ALL,[...NINE,'calmed','bones','why2','truth','grave','home2'],{},4,[-84,-89]],['The angel',11,ALL,[...NINE,'calmed','bones','why2','truth','grave','home2','angel'],{},4,[-91.4,-92.4]],['After the end',12,ALL,[...NINE,'calmed','bones','why2','truth','grave','home2','angel','won','small'],{},4,[.4,-9]]];
    const jump=i=>{if(trip){later_.push(()=>jump(i));return}const[,ch,know,d,bag,m,p]=PARTS_[i];travel(()=>{finish();quit_();halt();tries=0;again=.1;sv.tut=99;sv.know=['stick',...know];has.clear();for(const k of sv.know)has.add(k);dress();sv.ch=ch;all_calm=ch>=12;sv.did=[...d];sv.bag={...bag};sv.brew=ch===2||ch===3?'salve':d.includes('teaAsk')&&!bag.tea&&!d.includes('slept')?'tea':null;MILL.again();if(m)MILL.set(m);sv.free=[];for(const h of haunts){h.free=h.friend=false;h.back=0}fearT=0;fearStep(0);EVE.now(0);sv.jobs=[];sv.heard=[];sv.read=[];sv.cures=T.jobs*(ch>7?3:ch>6?2:d.includes('sheep')&&!d.includes('mass')?1:0);TRAIL.clear();told|=15;sayT=0;tipEl.classList.add('gone');sv.met=metBefore();keep();if(p){const q=at(...p);goOut(q.x,q.z,YAW)}else goHome()})};

    return{step,halt,jump,PARTS:PARTS_,did,note,/* the second one she has taken home. Only the first time */second(){if(sv.bound.length!==2||did('two')||did('swap'))return false;note('two');return true},get swaps(){return swaps_()},swapped(){if(swaps_()){note('swap');switched=true}},get acts(){return acts},/* the ones who are only there for the story */get cast(){return cast},get want(){return want||jobWant()},get company(){return company_},get path(){return path},steer,get aim(){return aim},goes_:()=>{if(aim)TRAIL.set(...aim)},offer:k=>{if(on||sv.ch<1||acts||sv.tut<99)return null;if(k==='herbs')return true;if(k==='map')return no('map')?'Take the map':null;if(k==='pot')return BAG.able().length?'Brew':null;return null},
      /* she uses something at her place */
      uses(k){const p=P.position;
        if(k==='map')takeMap()
        else if(k==='herbs'){const j=JOBS.unread()[0],n=sv.brew&&!BAG.has(sv.brew)?sv.brew:did('teaAsk')&&!did('slept')&&!BAG.has('tea')?'tea':did('burnAsk')&&!did('burn')&&!BAG.has('burn')?'burn':!did('knees')&&!BAG.has('salve')?'salve':null,b=n&&BAG.BOOK[n];if(j||!n){BAG.recipe(j||JOBS.recipes()[0]||BAG.page);return}BAG.recipe(n,BAG.ready(n)?null:sv.brew===n&&!no('map')?'Show me where':'Find these',(g)=>{if(sv.brew!==n){sv.brew=n;keep()}if(g&&!no('map')&&!BAG.ready(n))goto_(...b.at)})}
        else if(k==='pot'){const l=BAG.able(),n=BAG.next();if(!l.length)return;/* a list of everything she could make. Not the first time, and not when she has just picked something in the book */const go=n=>{if(n===sv.brew||sv.ch<4)want=null;hold=true;BAG.cook(n,()=>{hold=false;const dye=BAG.part(n)==='dye';for(let i=0;i<8;i++)art.spark(p.x,p.y+1+i*.06,p.z,[0xffe9a0,0xe3c8ff][i%2],1,1.6,.06);if(dye)say('That color is yours now. Use it at your wardrobe, upstairs.',4);else float(p.x,p.z,1.9,'+1 '+BAG.THINGS[n][0],'#fff1d9');/* whoever wants to pick it up doesn't make her wait for long */if(JOBS.ready().some(j=>j.door))JOBS.s.rest=Math.min(JOBS.s.rest,5)})};if(n&&(BAG.chosen===n||sv.ch<4))go(n);else BAG.choose(go)}},
      church(){if(locked){if(sayT<=0||tipEl.textContent!==locked)say(locked,3);return false}return true},inside(){if(enters)enters()},
      says(p){if(p.actor)return null;if(talks[p.kind])return talks[p.kind]();if(sv.ch>=12&&THEN[p.kind]){/* somebody who needs something says that first */const j=JOBS.says(p)||GIFTS.asks(p);if(j)return j;const l=THEN[p.kind],i=turn_[p.kind]=(turn_[p.kind]===undefined?-1:turn_[p.kind])+1;return l[i%l.length]}return null},
      sign:p=>signs[p.kind]||null,stays:p=>stay[p.kind]||null,hides,off:p=>gone.has(p.kind)&&!!p.off&&!p.off.stay,/* nobody runs inside while the angel is after her */shut:()=>!!revive,quiet:quiet_,get calm(){return all_calm||sv.ch>=12},
      /* what nobody is afraid of any more */
      over:k=>all_calm||sv.ch>=12||k==='storm'&&did('sheep')||k==='fire'&&did('burn')||k==='dark'&&did('girl'),
      /* would this one like to come along. Once she has the grimoire, and not the ones that are needed here. The one at the farmer's waits until she has thought it over */
      /* she hugs one and there's no circle: it says why, the first time for each kind */whyNot(d){if(no('book')||said_.has(d.kind))return;said_.add(d.kind);if(owns(d.kind))say('You already have one like that.',2.6);else if(d.mind&&d.mind.h.keeps_)say('It wants to stay with its friend for now.',3)},offers:d=>!no('book')&&!(d.mind&&(d.mind.h.keeps_||d.mind.h.fearful&&no('why'))),/* and before that it gets her the grimoire */fetches,brings,get tome(){return tome_&&{...tome_,m:tomeM}},revives(){return revive?revive():null},get revive(){return revive}}})();
