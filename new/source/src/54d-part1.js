    /* ================= Part 1, scene 2: the return =================
       'back': the three have found her. 'met': the priest has welcomed her */
    const does=(q,f)=>Object.assign(q,{does:f}),you_=(...l)=>by(ME,...l);
    const PEPPER_=hu=>[...you_(does(['Pepper and nettle. Right in the nose. It ran off sneezing.'],()=>{DOES.set({eat:0,up:1});DOES.hold('pouch')})),...by(hu,['… Pepper.'],does(['Can I have some of that?',null,[['I’ll make you a bag',()=>null]]],()=>{DOES.set({up:0});DOES.hold(null)}))];
    const FOUND_=(fa,hu,di)=>[...by(fa,['She was right here! It was as big as a barn, and … oh.','scared']),...by(di,['She’s alive.'],['I’ve brought a shovel. I’ll take it back.']),
      ...by(hu,['Where is it? What did you do?','scared',[['I threw pepper at it',()=>PEPPER_(hu)],['I’m an apothecary. I had something in my bag',()=>PEPPER_(hu)]]])];
    const SORRY_=fa=>{const shoe=['Here’s your shoe',()=>{sock_(fa,false);SND.play('cloth');return by(fa,['It’s been chewed!','scared',[['… It was like that',()=>null]]])}];return by(fa,['I left you there. I just ran.','scared',[['Everybody would have',()=>by(fa,['You didn’t.',null,[shoe]])],shoe]])};
    /* she sits on the stone by the road, and nothing moves her */
    const sitsOn=(p,y,a)=>{yaw=a;you.set(p.x,y,p.z);rides={on(dt){you.set(p.x,y,p.z);yaw=turn(yaw,a,1-Math.exp(-7*dt))}}};
    /* next to the road, this many metres from the docks, and looking up it */
    const puts=(p,s,o=0)=>{const a=on_(s),b=on_(s+1),x=b.x-a.x,z=b.z-a.z,l=Math.hypot(x,z)||1;put(p,a.x-z/l*o,a.z+x/l*o,Math.atan2(x,z));p.s=s};
    /* where the priest waits: on the steps, right in front of the door. And where the others stand */
    const ON_STEPS=(()=>{const[x,z]=art.fromChurch(1.2,5.35);return{x,z}})(),GREEN_={farmer:[-26.0,-66.4],hunter:[-26.3,-64.7],digger:[-25.7,-68.3],innkeeper:[-23.5,-69.3],baker:[-21.7,-70.1]};
    function*return_(){let fa,hu,di;
      yield*cut(()=>{for(const k in crew)release(k);walk_=false;ROAD=ROAD0;goOut(SEAT.x,SEAT.z,YAW);me.hp=100;prop('seat',SEAT.x,SEAT.z,YAW+.2,ground(SEAT.x,SEAT.z));{const b=at(40.35,-93.15),m=prop('bag',b.x,b.z,YAW-.35,ground(b.x,b.z)+.345);m.scale.setScalar(.86)}DOES.carries(false);drop_('shoe');
        fa=lead('farmer');hu=lead('hunter');di=lead('digger');puts(fa,53,.3);puts(hu,56,-.6);puts(di,59,.5);for(const p of[fa,hu,di])p.face=p.yaw;sock_(fa,true);
        sitsOn(SEAT,ground(SEAT.x,SEAT.z)+.15,look_(...RF(SEAT),36.2,-92.4,.5));DOES.set({sit:1,eat:1});DOES.hold('apple');SCENE.at(37.35,-92.7,.76,{cut:1})});
      while(trip)yield 0;yield 1.7;walks(fa,[[36.8,-92.7]],4.3);walks(hu,[[35.35,-93.85]],3.6);walks(di,[[35.75,-91.3]],2.9);for(const p of[fa,hu,di])p.face=null;for(let t=0;t<4&&gap(fa,you)>3.3;t+=D)yield 0;yield .25;
      yield*says(FOUND_(fa,hu,di),true);yield*thinks('That’s going to be a problem one day.',2.6);yield*says(SORRY_(fa),true);note('back');yield .3}
    /* through the village, and everybody has a look at her */
    function*toChurch(){let E,H,G,PR,bell=false;const all=()=>[E,H,G,...['innkeeper','baker'].map(k=>crew[k])].filter(Boolean);
      yield*cut(()=>{for(const k in crew)release(k);rides=null;DOES.end();SCENE.free(true);for(const k of['seat','bag','shoe'])drop_(k);ROAD=ROAD0;walk_=true;const p=on_(108),n=on_(110);goOut(p.x,p.z,way(p,n));me_.s=108;DOES.carries(true);
        E=lead('farmer');H=lead('hunter');G=lead('digger');PR=lead('priest');sock_(E,false);puts(E,112.5,.4);puts(H,105.4,.8);puts(G,103.4,-.7);put(PR,ON_STEPS.x,ON_STEPS.z,YAW);PR.face=YAW;PR.idle=()=>[['…']];
        for(const k of['innkeeper','baker']){const p=lead(k),[r,f]=GREEN_[k],q=at(r,f);put(p,q.x,q.z,look_(r,f,-27,-66.5));p.eye=you}for(const k in GREEN_)if(crew[k])crew[k].idle=()=>[['Welcome!','happy']];E.idle=()=>[['It’s not far. Well. It’s a bit far.','happy']];H.idle=()=>[['… Pepper.']];G.idle=()=>[['Welcome! No hurry.','happy']]});
      ends();acts=deep=false;while(trip)yield 0;tail_=['hunter','digger'];
      yield*follow(E,213,[],()=>{if(!bell&&me_.s>182){bell=true;EARS.toll(1)}return me_.s>206&&gap(you,E)<7||gap(you,PR)<8},3);if(!bell)EARS.toll(1);
      tail_=[];E.road=null;walks(E,[GREEN_.farmer],2.2);walks(H,[GREEN_.hunter],2.2);walks(G,[GREEN_.digger],1.7);
      /* he doesn't come to her. He never does */
      let t=0;while(gap(you,PR)>3.5||!free_()){t+=D;if(free_()){const[x,y]=onScreen(PR.x,1,PR.z),seen=x>20&&x<cw-20&&y>60&&y<ch-40;if(seen){unaim();goal=PR;if(t>3&&!tip_)hint('Go to the priest',SHOW.drag)}else{if(tip_)done();if(t>1.2){if(!aim)goto_(...RF(PR),'the church');else keepUp()}}}yield 0}done();unaim();goal=null;
      yield*staged(function*(){SCENE.at(-23.5,-66.7,.86);{const q=at(...RF(PR)),a=look_(...RF(PR),-23.6,-67.0),g={x:PR.x+S(a)*2.2,z:PR.z+C(a)*2.2};solid(g,.35);yield*goes(g.x,g.z,2.4,2.2)}for(const p of all()){p.eye=PR;p.face=null}PR.eye=null;PR.face=null;yield .2;
        const done_=()=>by(PR,['Be home before dark.']);
        yield*says([...by(PR,['So this is her. Alone on that road, and not a scratch.']),...by(H,['Pepper, Father.']),...by(PR,['Pepper.'])]);
        /* he smiles, and turns to the others */PR.aside=true;PR.face=look_(...RF(PR),-26.4,-68.6,.15);yield .55;
        yield*says([...by(PR,['God protected her. You see? He looks after those who don’t stray.','happy']),Object.assign(['Amen.'],{by:E,name:'Everybody',all:all()})]);PR.aside=false;PR.face=null;yield .3;
        yield*says(by(PR,['Welcome, my child. We’ve been without an apothecary for far too long.',null,[['I’m sorry about him',()=>[...by(PR,['So am I. More than you know.']),...done_()]],['Was he your friend?',()=>[...by(PR,['He was everybody’s friend.']),...done_()]]]]))});
      note('met');walk_=false;leaves(E,[on_(203),on_(186),on_(170)],1.9);leaves(H,[on_(206),on_(190),on_(170)],2.2);leaves(G,[at(-34.6,-58.6),at(...TOWN.HOME.digger)],1.5);for(const k of['innkeeper','baker'])if(crew[k])leaves(crew[k],[on_(204),on_(188),on_(170)],1.8);PR.idle=()=>[['Be home before dark.']];PR.off={stay:true}}
    CH[1]=function*(){want=null;if(no('book'))give('book');if(!did('back'))yield*staged(return_);if(!did('met'))yield*toChurch()};

    /* ================= scene 3: the house =================
       Everything he left can be tapped: it glimmers until she has had a look at it. l:…: what she has seen.
       'kneeAsk': the farmer was at the door, 'kneeRead': she has looked it up, 'knees': they bend again */
    const LEFT={coat:{at:[-4.22,-.22,6.10],t:'Still smells of tea.',k:.46},glasses:{at:[.94,2.78,-3.90],t:'He read with them right up to the last evening.',k:.50},cat:{at:[-.45,1.80,2.62],t:'It was here first.',k:.48},book:{at:[-3.9,2.45,1.75],t:'“Knee salve. For knees that have walked too far.”',then:'His handwriting is terrible. I like him.',k:.50},
      /* outside, next to the door */hook:{at:[-3.0,1.75,126.67],out:1,t:'Something hung here for years. A lantern, by the look of it.',k:.50}};
    let looks_=null,his=null,gl_=null;
    const there_is=k=>sv.ch>0&&(LEFT[k].out?!room&&!(k==='hook'&&did('hung')):room&&!NAVE.in&&!up)&&!(k==='book'&&did('kneeAsk'));
    function*lookAt_(k){const q=LEFT[k],[x,y,z]=q.at,p={x,z},T=1.7+q.t.length*.05;hold=true;try{SCENE.shot({x:x*.85+you.x*.15,y:y-.15,z:z*.85+you.z*.15,k:q.k,v:3.6});if(k==='cat')SND.play('cat',{at:.35,v:.7});else if(k==='book')SND.play('book.open',{v:.7});else SND.play('tap',{v:.7});
        say(q.t,T+.2);for(let t=0;t<T;t+=D){turnsTo(p,7);yield 0}note('l:'+k);if(q.then){say(q.then,2.8);yield 2.7}}finally{hold=false;SCENE.free()}}
    /* tapped. Only when nothing else is going on, and from wherever she stands */
    function touch(x,y){if(looks_||acts||!free_()||SCENE.busy||BAG.open)return false;let b=null,bd=44;for(const k in LEFT){if(!there_is(k))continue;const[a,c]=onScreen(...LEFT[k].at),d=Math.hypot(a-x,c-y);if(LEFT[k].out&&Math.hypot(LEFT[k].at[0]-you.x,LEFT[k].at[2]-you.z)>7.5)continue;if(d<bd){bd=d;b=k}}if(!b)return false;
      /* somebody stands closer to the finger */if(b!=='cat'&&HUG.at&&HUG.at(x,y))return false;looks_=lookAt_(b);return true}
    /* his things are there as long as she lives there */
    function hisStep(){const in_=room&&!NAVE.in&&sv.ch>0;if(in_&&!his)his=STAGE().batch(()=>({m:STAGE().his(),n:STAGE().nightView()}));if(his){if(his.on!==in_){his.on=in_;his.show(in_)}if(in_){const n=coven.moon>.5;his.v.n.v.visible=n;for(const m of his.v.n.lit)m.visible=n&&m.material.opacity>.02}}
      /* what she hasn't seen yet has a glint on it */
      if(!gl_){if(sv.ch<1)return;gl_={};for(const k in LEFT){const o=new THREE.Sprite(STAGE().glintM());o.renderOrder=9;o.visible=false;scene.add(o);gl_[k]=o}}
      let i=0;for(const k in LEFT){const o=gl_[k],v=there_is(k)&&!did('l:'+k)&&!acts&&!SCENE.on&&!(k==='book'&&did('kneeAsk'));i++;o.visible=v;if(!v)continue;const[x,y,z]=LEFT[k].at;o.position.set(x-F.x*.30,y+.12,z-F.z*.30);o.scale.setScalar(.58+.20*S(now2*3.6+i*1.7))}}
    /* ---- the farmer at the door. She doesn't come in ---- */
    const STEP=at(-88.75,-88.35),REST_=at(-88.35,-86.35);
    const KNEES_ASK=fa=>by(fa,['I’ve only come to say sorry. Again.'],['Ow.','scared',[['What’s wrong with your knees?',()=>by(fa,['I haven’t run like that in forty years.'],['And I ran the wrong way.',null,[['Sit down. I’ll make you something',()=>null]]])]]]);
    const KNEES_THX=()=>{BAG.add('salve',-1);note('knees');sv.brew=null;return[['What does it smell like? No, don’t tell me.','scared',null,BAG.svg('salve',66)],does(['Oh! Oh, look at that! They bend!','happy'],()=>{const p=crew.farmer;if(!p)return;sits_(p,false);SND.play('cheer',{v:.6});art.spark(p.x,p.o.g.position.y+.5,p.z,0xbfe09a,8,1.8,.06);p.wave=.01}),
      ...GIFTS.story('farmer',[['Here, take my hat. It’s old, but it’s a good one.','happy']],[['Next time I won’t run, dear. I promise.','happy']])]};
    /* she sits by the door and waits */
    function waits_(){const E=lead('farmer');if(!E.sits){put(E,REST_.x,REST_.z,look_(...RF(REST_),-90,-90,.5));E.face=E.yaw;prop('seat',REST_.x,REST_.z,E.yaw,ground(REST_.x,REST_.z));sits_(E,true)}E.idle=null;return E}
    /* what somebody needs: to where it grows, home with it, and into the pot. what: who it's for. true: it's in her bag */
    const grows=k=>{const m=Object.keys(BAG.missing([k])).map(i=>[i,BAG.best(i,1)[0]]).filter(q=>q[1]).sort((a,b)=>a[1].s-b[1].s)[0];return m&&[m[1].r,m[1].f,'the '+BAG.THINGS[m[0]][0].toLowerCase()]};
    const potAt=()=>[...RF(PORCH),'your pot'];
    function brews(k){if(BAG.has(k)){if(want==='pot')want=null;return true}if(sv.brew!==k){sv.brew=k;keep()}const r=BAG.ready(k);want=room&&!NAVE.in&&r&&!BAG.cooking?'pot':want==='pot'?null:want;if(!free_()||NAVE.in||room&&r)return false;
      /* the lights know the way out of the house, too */const q=r?potAt():grows(k);if(!q)return false;if(aim&&(aim[0]!==q[0]||aim[1]!==q[1]))unaim();if(near(q[0],q[1],r?3:8))return false;if(!aim||!TRAIL.mark)goto_(...q);return false}
    CH[2]=function*(){want=null;
      /* up the path, and in */
      if(!did('kneeAsk')){
        if(!room||NAVE.in){goto_(...RF(PORCH),'your new place');let t=0;while(!room||NAVE.in){keepUp();if(near(...RF(PORCH),9)&&free_()&&!looks_){if((t+=D)>5&&!tip_){goal={x:PORCH.x-1.8,z:PORCH.z};hint('Go in and have a look',SHOW.drag)}}else{t=0;if(tip_)done()}yield 0}done();unaim()}
        while(trip)yield 0;DOES.carries(false);if(no('home')){give('home');yield .8}
        /* a look around. Once she has read in his book, and had a moment for the rest, somebody knocks */
        let t=0,w=6;while(!did('l:book')||t<9&&Object.keys(LEFT).some(k=>!LEFT[k].out&&!did('l:'+k))){if(did('l:book')&&!looks_)t+=D;if((w-=D)<0&&quietly()&&!looks_&&room){w=16;say('Tap what glimmers to have a look at it.',4)}yield 0}while(looks_)yield 0;yield .8;
        const E=lead('farmer');put(E,STEP.x,STEP.z,way(STEP,PORCH));E.face=E.yaw;E.idle=null;sock_(E,false);
        if(room){const hall={x:HALL.x,z:HALL.z,o:{tall:1.7,g:{position:new THREE.Vector3(HALL.x,coven.floor(HALL.x,HALL.z,0),HALL.z),visible:true}}};let t=0;say('Somebody’s at the door!',3);while(room||trip){if((t-=D)<0&&room){t=9;shout(hall,'Knock, knock!',1.8);if(quietly())say('Somebody’s at the door!',3)}yield 0}}
        else{const q=from(you,8,15);put(E,q.x,q.z,way(q,you));E.to={x:STEP.x,z:STEP.z,v:2.2};E.wave=1.5;while(gap(you,E)>4.5||!free_()){if(!aim)goto_(...RF(STEP),'the farmer');yield .1}unaim()}
        yield*staged(function*(){SCENE.at(...RF(STEP).map((v,i)=>v+[-.45,.2][i]),.60);{const a=look_(...RF(STEP),-90.1,-88.9),g={x:STEP.x+S(a)*1.5,z:STEP.z+C(a)*1.5};solid(g,.3);yield*goes(g.x,g.z,2,1.6)}E.face=null;yield .2;yield*says(KNEES_ASK(E));note('kneeAsk');
          /* and she sits down right there */prop('seat',REST_.x,REST_.z,YAW,ground(REST_.x,REST_.z));E.to={x:REST_.x,z:REST_.z,v:1.3};for(let t=0;t<2.4&&E.to;t+=D)yield 0;E.to=null;waits_();yield .5})}
      let E=null;if(!did('knees')){E=waits_();E.idle=()=>[['Ow.','scared']]}
      /* his book says what helps, and what goes in. And there's a map */
      if(!did('kneeRead')&&!BAG.has('salve')){want='herbs';yield*until(()=>{if(!room&&!aim)goto_(...RF(PORCH),'your place');else if(room)unaim();return did('kneeRead')},'Something for that has to be in the recipe book.',{t:4.4})}
      if(no('map')){want='map';yield .4;yield*until(()=>!no('map'),'There’s a map on the round table.')}want=null;while(busy())yield .1;
      /* two things grow in the garden, and one by the lake */
      if(!did('knees')){let w=0;while(!brews('salve')){if(!did('glim')&&!room&&free_()&&BAG.round.some(n=>BAG.wants(n.k))){note('glim');say('What you can use glimmers a little. Tap it to pick it.',5)}if(room&&BAG.ready('salve')&&!BAG.cooking&&quietly()&&(w-=.2)<0){w=14;say('Put it all in the pot.',3.8)}yield .2}
        unaim();want=null;while(BAG.cooking||!free_())yield .1;if(!crew.farmer)waits_();E=crew.farmer;E.idle=null;goto_(...RF(E),'the farmer');yield*hear('farmer',KNEES_THX,{sign:'cure'});unaim();
        yield .3;yield*thinks('Everybody says that.',2.4)}
      E=crew.farmer;if(E){sits_(E,false);shout(E,'The seamstress hasn’t slept in days, you know!',3);E.wave=1.2;leaves(E,[on_(286),on_(262),on_(236)],1.9);yield 3.4;if(crew.farmer===E&&!room)shout(E,'And somebody should look at the shepherd’s hands!',3);yield 2}
      drop_('seat')};

    /* ================= scene 4: the first patients =================
       The seamstress and the shepherd, in any order. Once the first one has what they need it gets dark for the first time.
       'sewAsk', 'sewTea': the seamstress has asked, and has her tea. 'mill': the Spider is itself again. 'sewThx': she has slept.
       'shepAsk', 'drops': the same for the shepherd. 'cloud': Lightning is itself again. 'sheep': he has counted them.
       'window': she has seen the lights go out */
    const MILL_=[-46,81],MEADOW=[130.4,48.8],SIGN_=[120,68.4],DOOR_=()=>{const d=NAVE.ROOMS.sew.door;return[d.r,d.f]};
    const SEW_ASK=()=>{const tea=['I’ll make you a tea',()=>null];return[['Don’t mind the candles, dear. I like it bright.'],['I haven’t slept since the mill stopped. I was up there for my flour sacks.'],['There was something in the dark. It had so many eyes. And all of them were looking at me.','scared',[['What did you do?',()=>[['I ran, dear. And it’s still looking. Every night.','scared',[tea]]]],tea]]]};
    const SEW_THX=()=>{note('scarf');const end=()=>GIFTS.story('seamstress',[['And the mill’s turning! What a morning. Here, I’ve made you a scarf.','happy']]);return[['Eleven hours, dear! I slept for eleven hours! What was in that tea?','happy',[['Mostly chamomile',end],['It’s an old recipe',end]]]]};
    const SHEP_ASK=()=>{const help=['I’ll make you something for your hands',()=>null];return[['It’s nothing. They just do that.','scared'],['Since the storm. It was on the ground, you know. It ran after us!','scared'],['I’ve lost all nine of them. I ran. They ran. We ran in different directions.','scared',[help,['Where did you see it last?',()=>[['In the meadow. Don’t go there!','scared',[['Of course not',()=>null]]]]]]]]};
    const HANDS_=()=>[['Look! My hands! They’ve stopped!','happy'],...GIFTS.story('shepherd',[['Those are good drops. Here, a coat for you. Every one of them gave a little.','happy']])];
    /* ten of them, if Lightning is still there. Nine, and he's a little disappointed, if it's hers now */
    const COUNT_=ten=>ten?[['One … two … stand still! … nine, ten. All there!','happy',[['Didn’t you say nine?',()=>[['Nine, ten. They never stand still.','happy'],...HANDS_()]],['All there',HANDS_]]]]:[['One … two … stand still! … eight, nine. All there.'],...HANDS_()];
    const dusk_=()=>DAY.dusk||DAY.night;

    /* ---- the seamstress ---- */
    let tailor=null;
    const sewIn=()=>{const C_=NAVE.C,p=STAGE().inn('seamstress',.95,-.35,Math.PI*.10,'scared',C_.y);p.nave=p.still=true;p.act='sew';cast.push(p);return tailor=p};
    /* she's in there as long as somebody is there to see it */
    const sewStep=()=>{if(tailor&&!(NAVE.in&&NAVE.kind==='sew')){dismiss(tailor);tailor=null}};
    /* may she go in there. It's only open while the seamstress can't sleep */
    const opens=k=>{if(k==='sew'){if(sv.ch===3&&!did('sewTea')&&DAY.day)return true;if(sayT<=0)say(DAY.day?'Nobody’s home.':'It’s closed.',2.2);SND.play('log',{gap:1.2,r:.85})}return false};
    /* she walks over to her and they talk */
    function*inHere(l){while(trip)yield 0;const p=tailor;if(!p)return false;p.tell=l;TALK.forget(p);yield .7;for(let w=0;NAVE.in&&tailor===p;){if(TALK.with(p)){while(TALK.on())yield 0;if(TALK.heard(p)){p.tell=null;return true}TALK.forget(p);w=3}else if((w-=D)<0&&free_()&&gap(p,you)<5){w=.5;TALK.ask(p)}yield 0}return false}
    function*seamstress(){if(did('sewThx'))return;if(!did('mill'))gone.add('seamstress');
      enters=k=>{if(k==='sew'){sewIn();unaim()}};
      while(!did('sewAsk')){if(NAVE.in&&NAVE.kind==='sew'&&tailor&&!did('sewAsk')){if(yield*inHere(SEW_ASK())){note('sewAsk');yield .2;yield*thinks('A tea will help her for one night.',2.7);yield*thinks('But she’s that scared. So something out there must be very sick.',4)}}yield .1}
      while(!did('sewTea')){if(NAVE.in&&NAVE.kind==='sew'&&tailor&&BAG.has('tea')&&DAY.day){const ok=yield*inHere([['Go straight home, dear. Promise me.',null,[['I promise',()=>null]],BAG.svg('tea',66)]]);if(ok){BAG.add('tea',-1);note('sewTea');tailor.act='stand';yield .2;yield*thinks('I’m a terrible person.',2.3);DAY.fall()}}yield .1}
      yield*theMill();
      while(!DAY.day||room||trip)yield .2;gone.delete('seamstress');/* she's out of the house again */yield .4;
      yield*hear('seamstress',SEW_THX,{at:[0,2]});note('sewThx');yield 1}

    /* ---- the mill, in the moonlight ---- */
    const EYES_=[[-.52,.30,.20],[-.18,.42,.26],[.20,.42,.26],[.54,.30,.20],[-.36,.02,.15],[-.10,.10,.13],[.12,.10,.13],[.38,.02,.15]];
    let spider=null,sewn_=0;
    const sewn=n=>{sewn_=n};
    function*theMill(){if(did('mill'))return;let told_=false;sewn_=0;/* the page was closed right after she got her tea */if(DAY.day)DAY.fall();
      for(;;){
        /* somebody might still see her. Once she's on her way she should know */
        if(!told_&&dusk_()&&!room&&quietly()&&Math.hypot(you.x,you.z)>16){told_=true;say('Nobody may see you cast. If somebody’s close, get away from them first.',5.2)}
        if(room||trip){yield .2;continue}
        const n=near(...MILL_,7.5)&&TOWN.tools.sight(you.x,you.z,at(...MILL_).x,at(...MILL_).z,.2);if(n&&DAY.dusk)DAY.hurry(3);
        if(n&&DAY.night&&free_()&&!alive(spider)){if(!did('eyes')){yield*staged(eyes_);note('eyes')}else{spider=devil('spider',-48.2,82,{fear:1,wakes:60,hp:270});spider.mill=1;wake(spider.d)}}
        if(alive(spider)||spider&&kept_(spider)){if(me.down){drop_h(spider);spider=null;yield .5;continue}hot(spider);if(alive(spider)&&MILL.state()===2&&MILL.mine(spider.d)&&free_())yield*staged(cleans_);if(MILL.state()>3){yield .2;break}}
        yield .2}
      note('mill');while(!free_()&&!room)yield .2;yield .3}
    /* she stays where she is and watches it clean up. And then it has a look at her sleeve */
    function*cleans_(){const d=spider.d,p=d.g.position,q=at(-46.5,80.0);sewn_=0;if(gap(you,q)<9&&TOWN.tools.sight(you.x,you.z,q.x,q.z,.2)&&gap(you,MILL.LAIR)>5)yield*goes(q.x,q.z,2.6,3);SCENE.at(-51.4,81.1,.95,{v:1.5});
      for(let t=0;t<16&&sewn_<.5&&MILL.mine(d);t+=D){turnsTo(MILL.hub,4);yield 0}yield 2.2;SCENE.at(...RF(you),.56,{v:2});for(let t=0;t<14&&sewn_<2&&MILL.mine(d);t+=D){turnsTo(p,5);if(sewn_===1)SCENE.at(RF(you)[0]+(RF(p)[0]-RF(you)[0])*.4,RF(you)[1]+(RF(p)[1]-RF(you)[1])*.4,.50,{v:2});yield 0}
      yield .2;yield*thinks('Oh. Thank you.',2.4)}
    function*eyes_(){const{x,z}=MILL.hub,y=3.75;SCENE.at(-52.3,81.9,.86,{v:1.5});SND.play('creak',{x,z,far:40,v:.9,r:.62});yield 1.5;
      const E=put_('eyes',()=>EYES_.map(([a,b,s])=>{const X=x+RT.x*(a*1.5+.5)-F.x*1.15,Z=z+RT.z*(a*1.5+.5)-F.z*1.15;return[STAGE().eye(X,y+b*1.5,Z,s*1.9),s*1.9]})).v,set=(i,v)=>{const[m,k]=E[i];m.material.opacity=v;m.scale.set(k,k*Math.max(.08,v),1)};
      SND.play('creak',{x,z,far:40,v:.7,r:.5,at:.4});SND.play('spider.hurt',{x,z,far:40,v:.30,r:.80,at:1.3,gap:0});SND.play('spider.hurt',{x,z,far:40,v:.22,r:.72,at:2.6,gap:0});
      const on=[0,3,1,2,5,6,4,7],T_=3.1;for(let t=0;t<T_;t+=D){turnsTo({x,z},5);on.forEach((i,n)=>{const u=(t-n*.23)/.14,b=(t-1.9-n*.12)/.09;set(i,lim(u,0,1)*(b>0&&b<2?A(b-1):1))});yield 0}
      say('You’ve wrapped yourself up. You’re hiding.',3.4);yield 2.9;for(let t=0;t<.35;t+=D){on.forEach(i=>set(i,1-lim(t/.3,0,1)));yield 0}drop('eyes');
      /* and down it comes */
      SCENE.at(-48.9,81.0,.92,{v:2.6});const h=spider=devil('spider',...RF(MILL.hub),{fear:1,wakes:0,hp:270}),d=h.d,p=d.g.position;h.mill=1;d.yaw=way(p,you);h.x=MILL.LAIR.x;h.z=MILL.LAIR.z;d.home={x:MILL.LAIR.x,z:MILL.LAIR.z};SND.play('creak',{x,z,far:40,v:1.1,r:.8});SND.play('spider.mad',{x,z,far:40,v:.8,at:.35});
      let down=false;WILD.start(d,(function*(){const J=WILD.do.jump(d,MILL.LAIR.x,MILL.LAIR.z,3.4,.78,{face:way(MILL.LAIR,you)});if(J&&J.next)yield*J;while(d.mind.leap)yield 0;down=true;for(let i=0;i<9;i++)puff(p.x,p.z,S(i*.7)*2.2,C(i*.7)*2.2);kick=1;WILD.pose(d,WILD.POSE.spider.show,.15);for(;;)yield .2})(),5);
      for(let t=0;t<1.6&&!down;t+=D){turnsTo(p,7);yield 0}yield .9;h.sees=60;WILD.quit&&WILD.quit(d);wake(d);d.wait=.9}

    /* ---- the shepherd ----
       He tries to pour himself some milk, and his hands won't let him */
    let milk=null;
    function pours(p){const[l,r]=p.o.arms,J=art.prop('jug'),K_=art.prop('cup');r.add(J);J.position.set(.0,-.40,.20);J.rotation.set(.55,-1.57,0);J.scale.setScalar(.95);l.add(K_);K_.position.set(0,-.40,.16);K_.rotation.set(1.0,0,0);milk={p,J,K:K_,t:0,s:0};const w0=p.wear;
      p.wear=W=>{w0&&w0(W);const s=S(now2*38)*.045+S(now2*61)*.03,u=now2%5.2,k=ease((u-.5)/.4)*(1-ease((u-2.9)/.4));W.mood='scared';W.rx=-1.15+s*1.6-.10*k;W.lx=-1.05-s*1.4;W.lz=.28+s;W.hx=.24;W.ux=.06;W.hy=.05*S(now2*3)}}
    const noMilk=()=>{if(!milk)return;for(const m of[milk.J,milk.K])m.parent&&m.parent.remove(m);milk=null};
    /* most of it goes next to the cup */
    function milkStep(dt){const q=milk;if(!q)return;const p=q.p;if(!p.o||!p.o.g.visible||gap(p,you)>18)return;const u=now2%5.2,on=u>.9&&u<2.9;if(on&&!q.on)SND.play('pour',{x:p.x,z:p.z,v:.8,far:14});q.on=on;if(!on)return;q.J.rotation.x=.55+.75*ease((u-.7)/.4)*(1-ease((u-2.7)/.3));q.s+=dt*46;while(q.s>1){q.s--;const a=p.yaw,w=(dice()-.5)*.34;art.spark(p.x+S(a)*.47+C(a)*w,p.o.g.position.y+.98,p.z+C(a)*.47-S(a)*w,0xfff8ee,1,.7,.05)}}
    const flock=()=>HERD.all.filter(b=>b.k==='sheep').sort((a,b)=>Math.hypot(a.home.x-at(...MEADOW).x,a.home.z-at(...MEADOW).z)-Math.hypot(b.home.x-at(...MEADOW).x,b.home.z-at(...MEADOW).z)).slice(0,9);
    let sheep_=null,cloud=null;
    /* they've run off. Nobody sees them until the evening in the meadow */
    const loses=()=>{if(!sheep_)sheep_=flock();for(const b of sheep_){if(!b.was)b.was=b.home;b.tame=true;b.x=b.z=1e4;b.to=null;b.gen=b.own=(function*(){for(;;)yield 1})()}};
    /* back to where they always graze, once she's gone */
    const grazes=()=>{const L=sheep_;if(!L)return;sheep_=null;for(const b of L){b.tame=false;b.goal=null;b.gen=b.to=null;b.home={x:b.x,z:b.z}}const f=()=>{if(L.some(b=>gap(b,you)<40)&&!room){later_.push(f);return}for(const b of L)if(b.was){b.home=b.was;b.x=b.was.x;b.z=b.was.z;b.was=null;b.gen=b.to=null}};later_.push(f)};
    /* right behind the post. It's a thin post */const AT_SIGN=at(SIGN_[0]+.05,SIGN_[1]+.72);
    /* she's standing right there already: then he comes from somewhere she can't see */function hidesBehind(){const E=lead('shepherd');noMilk();if(E.hides_)return E;if(!room&&!trip&&gap(AT_SIGN,you)<26&&!unseen(AT_SIGN)){const q=from(AT_SIGN,8,18);put(E,q.x,q.z,way(q,AT_SIGN));E.to={x:AT_SIGN.x,z:AT_SIGN.z,v:3}}else put(E,AT_SIGN.x,AT_SIGN.z,YAW);E.hides_=true;E.fear=.45;E.eye=at(...MEADOW);return E}
    function*shepherd(){if(did('sheep'))return;loses();
      if(!did('shepAsk')){/* in front of his house */let E=null;const place=()=>{const[r,f]=TOWN.HOME.shepherd,p=lead('shepherd'),q=at(r+.9,f-1.2);put(p,q.x,q.z,YAW-.1);p.face=YAW-.1;pours(p);return p};while(!DAY.day)yield .3;E=place();
        /* at night he's in bed, like everybody else */
        {const g=hear('shepherd',SHEP_ASK);for(;;){if(!DAY.day&&crew.shepherd&&!TALK.with(crew.shepherd)&&(room||gap(crew.shepherd,you)>20)){noMilk();release('shepherd');while(!DAY.day)yield .3;E=place()}const r=g.next();if(r.done)break;yield r.value||0}}
        note('shepAsk');yield .4;noMilk();if(crew.shepherd===E){E.face=null;leaves(E,[on_(150),on_(140),at(20.5,-14.3)],2)}}
      while(!did('drops')){if(DAY.day){if(!crew.shepherd)hidesBehind();const E=crew.shepherd;if(E&&E.hides_&&BAG.has('drops')&&!room&&gap(E,you)<11&&free_()){
            yield*hear('shepherd',()=>{BAG.add('drops',-1);note('drops');return[['I’ll wait here. Behind the signpost.','scared',null,BAG.svg('drops',66)]]},{sign:'cure'});DAY.fall(18,null,()=>!did('sheep')&&sv.ch===3)}}
        else if(crew.shepherd&&crew.shepherd.hides_&&(room||gap(crew.shepherd,you)>26)){crew.shepherd.hides_=false;release('shepherd');gone.add('shepherd')}if(DAY.day)gone.delete('shepherd');yield .2}
      if(DAY.day&&!did('cloud'))DAY.fall(18,null,()=>!did('sheep')&&sv.ch===3);DAY.waits(()=>!did('sheep')&&sv.ch===3);yield*meadow()}
    /* ---- the meadow at dusk ---- */
    function*meadow(){const C0=at(...MEADOW),R_=3.9,ph={a:0,on:true},L=sheep_||(loses(),sheep_),line=[];let late=0,wait_=0;
      const E=hidesBehind();E.idle=()=>[['I’ll wait here. Behind the signpost.','scared']];
      /* round and round, and something crackles behind them */
      const circle=()=>{ph.on=true;L.forEach((b,i)=>{const s=i*.54;b.x=C0.x+S(ph.a-s)*R_;b.z=C0.z+C(ph.a-s)*R_;b.yaw=ph.a-s+1.57;b.gen=b.own=(function*(){for(;;){const t=ph.a-s+.42;b.to={x:C0.x+S(t)*R_,z:C0.z+C(t)*R_,v:4.6,near:.05};yield .07}})();b.wait=0})};
      const storm=()=>{const t=ph.a-5.05,h=devil('storm',...RF({x:C0.x+S(t)*R_,z:C0.z+C(t)*R_}),{fear:1,hp:265,wakes:0}),d=h.d;h.keeps_=true;d.home={x:C0.x,z:C0.z};WILD.start(d,(function*(){for(;;){const t=ph.a-5.05+.5;WILD.do.send(d,C0.x+S(t)*R_,C0.z+C(t)*R_,4.4,.1);yield 0}})(),4);return h};
      /* they run off to the side, and watch from there */
      const scatter=()=>{L.forEach((b,i)=>{const a=YAW+2.2+(i-4)*.17,l=8.6+(i%3)*1.15,q={x:C0.x+S(a)*l,z:C0.z+C(a)*l};b.tame=false;b.home={x:q.x,z:q.z};b.gen=b.own=(function*(){b.to={x:q.x,z:q.z,v:4.6,near:.4};for(;;){yield .4;b.lookT=lim(wrap(way(b,C0)-b.yaw),-1,1)}})();b.wait=0})};
      if(!did('cloud')){goto_(...MEADOW,'the meadow');let set_=false;/* the sun is going down when she gets there */DAY.glow();
        for(;;){if(!aim&&!alive(cloud))goto_(...MEADOW,'the meadow');keepUp();ph.a+=D*4.4/R_;
          if(!set_&&!room&&gap(C0,you)<46&&!trip){set_=true;circle();cloud=storm()}
          if(set_&&(room||gap(C0,you)>70)){set_=false;if(alive(cloud))drop_h(cloud);cloud=null;for(const b of L)b.x=b.z=1e4}
          if(set_&&!did('ring9')&&gap(C0,you)<13.5&&free_()){yield*staged(function*(){SCENE.at(...RF(C0),.80,{v:1.8});SND.play('sheep',{i:1,x:C0.x,z:C0.z,far:30});for(let t=0,n=0;t<3.1;t+=D){ph.a+=D*4.4/R_;turnsTo(C0,5);if((n-=D)<0){n=.55;const p=cloud.d.g.position;for(let i=0;i<3;i++)art.spark(p.x+(dice()-.5)*.8,p.y+.7+dice()*.5,p.z+(dice()-.5)*.8,[0xfff3a0,0xbfe3ff][i%2],1,2.2,.06);SND.play('storm.mad',{x:p.x,z:p.z,far:30,v:.35,gap:.9})}yield 0}
              say('You don’t want to hurt them. You want to come along.',4);for(let t=0;t<3.3;t+=D){ph.a+=D*4.4/R_;yield 0}});note('ring9');scatter();cloud.sees=60;wake(cloud.d);cloud.d.wait=1.1}
          else if(set_&&did('ring9')&&alive(cloud)&&cloud.sees!==60&&!me.down){scatter();cloud.sees=60;wake(cloud.d)}
          if(alive(cloud)&&cloud.sees===60){if(me.down||room){drop_h(cloud);cloud=null;set_=false;for(const b of L)b.x=b.z=1e4;yield .5;continue}hot(cloud);if(tamed(cloud))break}yield 0}
        note('cloud');unaim()}
      else if(!did('sheep')){/* closed in the middle of it */L.forEach((b,i)=>{const a=i*.7;b.x=C0.x+S(a)*3;b.z=C0.z+C(a)*3});if(!owns('storm')){cloud=devil('storm',...MEADOW);cloud.friend=true;cloud.keeps_=true}}
      const h=cloud;
      /* it's fluffy. One of them has a sniff, gets a shock, and stays anyway */
      const comesTo=(b,q,v,n)=>{b.tame=true;b.gen=b.own=(function*(){b.to={x:q.x,z:q.z,v,near:n};for(let t=0;b.to&&t<6;t+=.1)yield .1;b.to=null;for(;;)yield .5})();b.wait=0};
      if(alive(h)&&!did('sniff')){while(!free_()&&!room)yield .1;if(!room&&alive(h)){yield*staged(function*(){const d=h.d,p=d.g.position,b=[...L].sort((a,c)=>gap(a,p)-gap(c,p))[0];WILD.start(d,(function*(){const m=d.mind;m.go=null;for(;;){m.aim=way(p,b);yield .1}})(),5);SCENE.at(...RF(p),.52,{v:2});const a=way(p,b),q={x:p.x+S(a)*(d.r+.62),z:p.z+C(a)*(d.r+.62)};comesTo(b,q,2.6,.15);L.forEach((o,i)=>{if(o!==b){const c=a+(i-4)*.24;comesTo(o,{x:p.x+S(c)*(3.2+i%2),z:p.z+C(c)*(3.2+i%2)},2.2,.3)}});
            for(let t=0;t<4&&gap(b,q)>.5;t+=D)yield 0;b.yaw=way(b,p);b.nodT=.9;yield .8;SND.play('shock',{x:p.x,z:p.z,v:.55,r:1.5});for(let i=0;i<8;i++)art.spark((b.x+p.x)/2,p.y+.6,(b.z+p.z)/2,[0xfff3a0,0xffffff,0xbfe3ff][i%3],1,2.8,.06);b.nodT=0;b.flick=1;const x=b.x,z=b.z;for(let t=0;t<.3;t+=D){b.x=x+S(a)*.35*S(t/.3*1.57);b.z=z+C(a)*.35*S(t/.3*1.57);yield 0}SND.play('sheep',{i:2,x:b.x,z:b.z,v:.8});yield .7;comesTo(b,q,1.4,.1);yield 1;b.nodT=.5;WILD.mark(d,'heart');yield 1.1;b.nodT=0})}note('sniff')}
      /* it would like to come along with her, too */
      if(alive(h)){h.keeps_=false;if(!owns('storm')){const d=h.d;WILD.start(d,(function*(){yield .3;yield*WILD.offer(d);yield .3})(),4);yield .5;while(alive(h)&&(h.d.offer||h.d.vow)&&!room&&gap(h.d.g.position,you)<12)yield .1}}
      /* they all come with her, one after the other, and it trots along at the very end */
      goto_(...SIGN_,'the shepherd');
      const jumpTo=p=>{let b=null,bs=-1e9;for(let i=0;i<24;i++){const a=i*.2618;for(let l=7;l<15;l+=1){const q={x:you.x+S(a)*l,z:you.z+C(a)*l},t={...q};if(!unseen(q)||art.waterAt(q.x,q.z)<.6)continue;solid(t,.4);if(gap(t,q)>.03)continue;const s=-l-gap(q,p)*.2;if(s>bs){bs=s;b=q}break}}return b};
      const join=b=>{line.push(b);b.tame=true;b.gen=b.own=(function*(){let t=0,x=b.x,z=b.z;yield line.length*.12;for(;;){const q=b.goal?{...b.goal,l:gap(b,b.goal)}:follows(b,1.25+line.indexOf(b)*.72);if(q.l>(b.goal?.15:.35))b.to={x:q.x,z:q.z,v:lim(q.l*1.6,.6,6.4),near:.12};else b.to=null;if((t+=.12)>1.4){b.jam=q.l>2.5&&Math.hypot(b.x-x,b.z-z)<.5;x=b.x;z=b.z;t=0}yield .12}})();b.wait=0};
      for(const b of L)join(b);const trots=()=>{h.joined=true;const d=h.d;WILD.start(d,(function*(){const m=d.mind,p=d.g.position;yield .6;for(;;){const q=h.goal?{x:h.goal.x,z:h.goal.z,l:gap(p,h.goal)}:follows(p,1.25+line.length*.72+.5);if(!h.goal&&gap(p,you)>18){const u=jumpTo(p);if(u){p.x=u.x;p.z=u.z}}if(q.l>.5)WILD.do.send(d,q.x,q.z,lim(q.l*1.7,.7,7),.3);else{m.go=null;if(h.goal)m.aim=YAW-.25}yield 0}})(),4)};
      for(;;){treads();keepUp();if(room||me.down)late=.9;else if((late-=D)<=0){late=.3;for(const b of line)if(!b.goal&&(b.jam&&gap(b,you)>6||gap(b,you)>18)){const q=jumpTo(b);if(q){b.x=q.x;b.z=q.z;b.to=null;b.jam=false}}}
        if(h&&h.joined&&(!tamed(h)||h.d.mind.busy<3&&!h.d.offer&&!h.d.vow&&!HUG.with(h.d)))h.joined=false;if(h&&!h.joined&&tamed(h)&&!h.d.offer&&!h.d.vow&&!h.d.bye&&!HUG.with(h.d)&&h.d.mind.busy<3)trots();
        for(const b of line)if(b.gen!==b.own){b.gen=b.own;b.wait=Math.min(b.wait,.1)}
        if(near(...SIGN_,5.2)&&free_()&&(line.every(b=>gap(b,you)<13)||(wait_+=D)>5))break;yield 0}
      unaim();const S_=crew.shepherd||hidesBehind(),ten=tamed(h)&&gap(h.d.g.position,you)<26;S_.idle=null;
      yield*staged(function*(){const SP=[[.95,1.75],[2.05,1.55],[3.05,1.0],[.55,-.55],[3.0,-.75],[1.45,-1.45],[2.45,-1.95],[3.9,.2],[1.3,2.6]];line.forEach((b,i)=>{b.goal=at(SIGN_[0]+SP[i][0],SIGN_[1]+SP[i][1])});if(ten)h.goal=at(SIGN_[0]+1.75,SIGN_[1]+.15);S_.fear=0;S_.eye=null;
        /* he dares to come out from behind it */SCENE.at(SIGN_[0]+.8,SIGN_[1]+.1,.84);S_.to={...at(SIGN_[0]-.95,SIGN_[1]-.55),v:1.6};yield 1.8;if(ten)WILD.mark(h.d,'note');SCENE.free();hold=false;yield*talkTo(S_,COUNT_(ten))});
      note('coat','sheep');S_.hides_=false;grazes();if(alive(h)){h.d.home={x:h.d.g.position.x,z:h.d.g.position.z};h.joined=false;WILD.start(h.d,(function*(){for(;;){h.d.mind.go=null;yield 1}})(),1);fades(h)}cloud=null;fearT=0;S_.idle=()=>[['Ten! … Or nine. I don’t care. They’re all there!','happy']];if(crew.shepherd===S_)S_.off={stay:true};yield 2}

    /* ---- to bed ----
       Once everything that had to be done that night is done. The screen goes dark, and it's a new day */
    let sleep_=false;
    const late_=()=>DAY.night&&(sv.ch===3?!(did('sewTea')&&!did('mill'))&&!(did('drops')&&!did('sheep')):sv.ch>3);
    function*toBed(){while(DAY.day)yield .3;while(!late_()){if(want==='bed')want=null;yield .3}
      sleep_=false;if(!room)goto_(...RF(PORCH),'your place');while(DAY.night){if(!late_()){if(want==='bed')want=null;yield .3;continue}if(room&&!NAVE.in){unaim();if(!want)want='bed'}else{if(want==='bed')want=null;if(!aim)goto_(...RF(PORCH),'your place');else keepUp()}
        if(sleep_){sleep_=false;want=null;if(sv.ch===3&&did('mill')&&did('sheep')&&!did('window'))yield*staged(atWindow);yield*cut(()=>{rides=null;DOES.end();SCENE.free(true);DAY.rise();goHome(3.05,-3.75,1,YAW)});ends();break}
        yield .1}want=null;yield .6}
    /* she sits at the window, and in two houses the lights go out */
    function*atWindow(){const W={x:3.35,z:-4.55},y=coven.TOP+.38;yield*goes(3.1,-4.05,1.6,1.6);sitsOn(W,y,Math.PI*.82);DOES.set({sit:1});SCENE.shot({x:3.35,y:coven.TOP+1.35,z:-4.75,k:.36,v:1.5});yield 2.6;const l=his.v.n.lit;
      for(const[i,w]of[[0,1.5],[1,1.7]]){SND.play('pop',{v:.25,r:.6});for(let t=0;t<.7;t+=D){l[i].material.opacity=1-ease(t/.6);yield 0}l[i].material.opacity=0;yield w}
      yield*thinks('They’re asleep. Good.',2.6);yield*thinks('I’ve seen this before, now and then. Somebody’s scared, and something out there gets sick from it.',5.6);yield*thinks('But never so many. What is it with this place?',3.9);note('window');yield .3}
    /* the lights help her: to whoever she can do something for, to what's missing, or home to the pot. The other one can wait */
    let lean=null;
    function*guide(){for(;;){yield .4;if(sv.ch!==3)return;
        const sew=!did('sewAsk')?'ask':!did('sewTea')?'tea':null,shep=!did('shepAsk')?'ask':!did('drops')?'drops':null,l=[];if(DAY.day&&!NAVE.in&&!(DAY.day&&did('mill')&&!did('sewThx'))){
          const add=(k,who,st,door)=>{if(!st)return;if(st==='ask')l.push({k,go:door,w:null});else l.push({k:who,brew:st,go:door})};add('sew','sew',sew,()=>[...DOOR_(),'the seamstress']);add('shep','shep',shep,()=>{const p=crew.shepherd;return did('shepAsk')?[...SIGN_,'the shepherd']:p?[...RF(p),'the shepherd']:null})}
        if(!l.length){if(want==='pot')want=null;if(NAVE.in||want)continue;if(DAY.day&&did('mill')&&!did('sewThx')){if(aim&&aim[2]!=='the seamstress')unaim();track('seamstress')}else if(dusk_()&&did('sewTea')&&!did('mill')){if(!aim||aim[2]!=='the mill')goto_(...MILL_,'the mill');else if(!near(...MILL_,15))keepUp()}continue}
        /* whoever she has made something for comes first, then whatever she is in the middle of, and then who is closer */
        const dist=o=>{const g=o.go();return g?Math.hypot(RF(room?PORCH:you)[0]-g[0],RF(room?PORCH:you)[1]-g[1]):1e9},has_=l.find(o=>o.brew&&BAG.has(o.brew)),open=l.filter(o=>o.brew),o=has_||open.find(o=>o.brew===lean)||open.sort((a,b)=>dist(a)-dist(b))[0]||l.sort((a,b)=>dist(a)-dist(b))[0];lean=o.brew||null;
        if(o.brew&&!BAG.has(o.brew)){brews(o.brew);continue}if(want==='pot')want=null;const g=o.go();if(!g)continue;if(!aim||Math.hypot(aim[0]-g[0],aim[1]-g[1])>2){if(aim)unaim();if(!near(g[0],g[1],3.2))goto_(...g)}else keepUp()}}
    CH[3]=function*(){want=null;/* and if it was closed while the Spider was cleaning up, then that's done by now */if(MILL.state()>1&&did('sewTea')&&!did('mill'))note('mill');if(did('mill')&&MILL.state()<4)MILL.set(4);
      yield*together_(seamstress(),shepherd(),/* every night ends in her bed */(function*(){for(let i=0;i<9&&(!(did('sheep')&&did('mill')&&did('window'))||!DAY.day);i++)yield*toBed()})(),until_(guide(),()=>did('sheep')&&did('sewThx')&&did('window')));gone.clear();enters=null;unaim();yield 1};
    /* g, for as long as that isn't true yet */
    function*until_(g,ok){while(!ok()){const r=g.next();if(r.done)return;yield r.value||0}g.return()}

    /* ================= better days: that's as far as it goes for now =================
       She can roam and help people. After a few of them it gets dark, and it stays dark until she goes to bed */
    const ENOUGH=3;
    CH[4]=function*(){want=null;enters=null;if(!did('part1')){yield*calmly(1.2);note('part1');card('That was Part 1','Part 2 comes next. Until then you can gather, brew and help people.<br>After a few of them it gets dark. Then you can look for devils until you go to bed.')}
      for(let n0=sv.cures;;){if(DAY.day){if(sv.cures>=n0+ENOUGH&&free_()&&!JOBS.open().some(j=>BAG.has(JOBS.job(j).k))){DAY.fall()}yield .5;continue}yield*toBed();n0=sv.cures}};
    /* a few words in the middle of the screen */
    function card(t,l){const e=document.createElement('div');e.id='fin';e.innerHTML='<div><b>'+t+'</b><span>'+l+'</span></div>';document.body.append(e);let gone_=false;const off=()=>{if(gone_)return;gone_=true;e.classList.add('off');setTimeout(()=>e.remove(),700)};setTimeout(()=>e.classList.add('on'),30);setTimeout(()=>{e.onclick=off},1200);setTimeout(off,12000)}
