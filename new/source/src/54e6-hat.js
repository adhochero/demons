    /* ================= his thinking hat =================
       Whenever the old apothecary needed peace and quiet he walked out to the old ruin, sat down under the big tree and put on another hat. It's still there, on what's left of a pillar, with all his notes stuck in it.
       They talk about it on that evening at the inn, see theFeast, and from then on it's in her list, all the way at the bottom. Whoever comes by finds it, told or not. It goes with the story: the joke about the goat, the baker's hands, and the game nobody has finished */
    const NOOK_=at(150.75,273.0),byNook_=(r,f)=>({x:NOOK_.x+RT.x*r+F.x*f,z:NOOK_.z+RT.z*r+F.z*f}),hatThere=()=>sv.ch>2&&!given('hat:pages'),hatTip=()=>({x:NOOK_.x,y:ground(NOOK_.x,NOOK_.z)+.60,z:NOOK_.z}),/* his stone, and the spot in front of it */HISTONE_=byNook_(-1.10,-.18),hatSpot=()=>byNook_(-.72,-1.15);
    let nook_=null,hat2_=null;
    LEFT.think={at:[NOOK_.x,0,NOOK_.z],out:1,on:()=>!room&&!!hat2_&&hatThere()&&gap(you,NOOK_)<26,act:()=>together_(findsHat_())};
    /* the place is there as long as she's anywhere near, the hat only until she takes it */
    function nookStep(){const on=!room&&sv.ch>2&&gap(you,NOOK_)<58;
      if(on&&!nook_)nook_=STAGE().batch(()=>STAGE().think(...RF(NOOK_)));else if(!on&&nook_&&!acts){nook_.drop();nook_=null}
      if(on&&hatThere()&&!hat2_){const q=hatTip();hat2_=hero.hatOnly('pages');hat2_.position.set(q.x,q.y,q.z);hat2_.rotation.set(.05,YAW-.35,-.07);scene.add(hat2_);LEFT.think.at=[q.x,q.y+.42,q.z]}else if(hat2_&&!acts&&(!on||!hatThere())){hat2_.drop();hat2_=null}
      if(hat2_&&!looks_&&!acts&&!trip&&!me.down&&!SCENE.busy&&hatThere()&&gap(you,NOOK_)<2.3&&free_())looks_=together_(findsHat_())}
    function*findsHat_(){yield*staged(function*(){if(!hat2_||!hatThere())return;const H=hat2_,q=hatTip(),s=hatSpot(),g0=ground(HISTONE_.x,HISTONE_.z),c=byNook_(-.55,-.25);SCENE.shot({...c,y:g0+.72,k:cw<ch?.40:.33,v:1.8});yield*goes(s.x,s.z,2,3);for(let t=0;t<.45;t+=D){turnsTo(q,8);yield 0}
        yield*thinks(did('feast')?'His thinking hat! It’s full of notes.':'I know that handwriting. It’s the one from the recipe book.',2.8);
        /* she sits down where he always sat, takes it, and has a look at what it says */yield*hops_(HISTONE_,g0+.215,YAW+.12,.45);sitsOn(HISTONE_,g0+.215,YAW+.12);DOES.set({sit:1});SND.play('bump',{v:.2,r:1.2});yield .7;
        DOES.set({reach:1});yield .25;const a=H.position.clone(),r=H.rotation.clone(),b=byNook_(-.56,-.66);b.y=g0+.42;SND.play('cloth',{v:.6});for(let t=0;t<.75;t+=D){const e=ease(t/.75);H.position.set(lerp(a.x,b.x,e),lerp(a.y,b.y,e)+.20*S(e*Math.PI),lerp(a.z,b.z,e));H.rotation.set(lerp(r.x,.20,e),lerp(r.y,YAW-.10,e),lerp(r.z,-.34,e));yield 0}
        for(let i=0;i<8;i++)art.spark(b.x,b.y+.3,b.z,[0xffe7b0,0xd9c8ff][i%2],1,1.3,.05);yield .5;gets('hat:pages');
        yield*tells('door',[['“The goat counts sheep. But she knows them all!”'],['“The baker hides his hands. Ask him why. Gently.”'],['“My move: left corner. Then he’s stuck.”',null,[['Put it on',()=>{wear({hat:'pages',hatC:''});for(let i=0;i<9;i++)art.spark(you.x,you.y+1.2,you.z,[0xffe7b0,0xd9c8ff][i%2],1,1.9,.055);return null}],['Save it for later',()=>null]],GIFTS.pic('hat:pages')]]);
        H.visible=false;DOES.set({reach:0});yield .5;yield*thinks(did('digAsk')?'He never got to make that move.':'I wonder who he was playing with.',2.8);
        const e=byNook_(-.95,-.95);yield*hops_(e,ground(e.x,e.z),undefined,.4);DOES.set({sit:0});yield .3});
      if(!hatThere())tick('ruin','His thinking hat','It was still out there, by the old ruin.')}
    /* two of them knew that hat. Each of them says so once */
    const KNOWS_={innkeeper:'That’s his thinking hat! … He’d have liked that, love.',farmer:'Oh! For a moment I thought it was him. … It suits you, dear.'};let know_t=0;
    function knowsStep(dt){if((know_t-=dt)>0)return;know_t=.3;if(sv.look.hat!=='pages'||room||!DAY.day||shut_()||acts||trip||sh||sayT>0||/* somebody's on the way to her already */asks__||jr||!free_()||!TOWN.folk)return;
      for(const k in KNOWS_){if(did('h:'+k)||crew[k]||signs[k]||talks[k])continue;const p=folk_(k);if(p.x>9e3||p.inside||p.led||!p.o||!p.o.g.visible||p.run||p.talk||p.hid||gap(p,you)>6.4||unseen(p))continue;note('h:'+k);p.hi=Math.max(p.hi||0,16);p.wave=k==='farmer'?0:1.4;shout(p,KNOWS_[k],2.6+KNOWS_[k].length*.05);know_t=6;return}}

    /* ================= somebody brings her something =================
       Nobody's ill, and nobody needs anything. They've only come by because they have something for her, early in the morning, and they're standing on the path when she comes out of her house. Once in the good days, and once when it takes some courage.
       'white': the shepherd's secret, on the last of the good mornings. 'brown': what the woodcutter has written down, on the morning she asks the priest. If she runs past them it isn't lost, it's still on their list, see GIFTS */
    const BRINGS_={
      white:{k:'shepherd',g:'r:dye:white',hey:'Good morning! Over here!',on:()=>sv.ch===4&&did('teaLeft')||sv.ch===5&&!did('cupTalk'),l:give=>[['Everybody asks me how I get my wool so white. I’ve never told anyone.'],['Here. Now there’s two of us.','happy',[['I won’t tell a soul',()=>{give();return[['Not even the sheep. They think it’s all their own work.','happy']]}]],GIFTS.pic('r:dye:white')]]},
      brown:{k:'woodcutter',g:'r:dye:brown',hey:'… Psst. Morning.',on:()=>sv.ch===8&&did('told')||sv.ch===9&&!did('asked12'),l:give=>[['I’ve written something down for you. It took me two days.'],['That’s how you get brown. You don’t see the mud anymore.',null,[['Thank you',()=>{give();return[['Good. I wasn’t sure about the spelling.','happy']]}]],GIFTS.pic('r:dye:brown')]]}};
    let bring_=null;const brought_=n=>{const B=BRINGS_[n];return!on&&B.on()&&!did(n)&&!GIFTS.had(B.g)};
    function bringStep(){if(bring_){if(bring_.next().done)bring_=null}else if(!NAVE.in)for(const n in BRINGS_)if(brought_(n)){bring_=together_(presents_(n));break}}
    /* on the road ahead of her, or around the corner in the village, where she can't see it yet */
    const ahead_=()=>{if(near(0,0,42))return from(you,10,20,0,false);const[i0,d]=laneAt(you);if(d<14)for(let i=i0;i>=0;i--){const g=gap(LANE[i],you);if(g>28)break;if(g>10&&unseen(LANE[i]))return LANE[i]}return null};
    function*presents_(n){const B=BRINGS_[n],k=B.k,q=at(-86.5,-87.0);let p=null,n_=0;const mine_=()=>p&&crew[k]===p,to=s=>{p=lead(k);p.idle=p.wear=null;p.inside=0;put(p,s.x,s.z,way(s,room?PORCH:you));p.face=p.yaw;p.act='stand';p.since=0;/* you can see that there's something they want to say */signs[k]='talk'};
      try{while(brought_(n)){yield .2;if(!DAY.day||trip||acts||NAVE.in)continue;
          /* they've come while she was still inside */if(room){if(!mine_()||gap(p,q)>.5)to(q);continue}
          /* and if she's out already, or somewhere else, they walk towards her */if(!mine_()||gap(p,you)>26&&unseen(p)){const s=ahead_();if(!s)continue;to(s)}
          if(asks__||!free_()||SCENE.busy||gap(p,you)>34)continue;
          asks__=true;p.tell=B.l(()=>{GIFTS.from(k,B.g,[]);note(n)});try{if(yield*comesTo_(p,B.hey,36)){note(n);return}}finally{asks__=false;if(mine_())p.tell=null}
          if(++n_>3)return;if(mine_())p.face=way(p,you);yield 4}}
      finally{if(p)delete signs[k];if(mine_()){p.tell=p.idle=null;if(room||unseen(p)&&gap(p,you)>14)release(k);else leaves(p,[from(p,6,26)],2.1)}}}
