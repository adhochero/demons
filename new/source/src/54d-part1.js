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
    /* she sits down on something, or gets up again: a small hop */
    function*hops_(p,y,a,T_=.42){const x=you.x,y0=you.y,z=you.z,a0=yaw;rides={on(){}};for(let t=0;t<T_;t+=D){const u=Math.min(1,t/T_),e=ease(u);you.set(lerp(x,p.x,e),lerp(y0,y,e)+S(u*Math.PI)*.15,lerp(z,p.z,e));if(a!==undefined)yaw=a0+wrap(a-a0)*e;yield 0}you.set(p.x,y,p.z);if(a===undefined){rides=null;latch=null}}
    /* picks something up from the ground, if it isn't far away */
    function*takes_(k,far_=12){const m=props[k];if(!m||m.parent!==scene){drop_(k);return}const q={x:m.position.x,z:m.position.z};if(gap(q,you)<far_){if(gap(q,you)>.62){const a=way(you,q);yield*goes(q.x-S(a)*.5,q.z-C(a)*.5,3.3,5)}for(let t=0;t<.22;t+=D){turnsTo(q,12);DOES.set({bow:1});yield 0}drop_(k);SND.play('cloth',{v:.8});DOES.set({bow:0});yield .12}else drop_(k)}
    /* right where the fight was, and without a cut: she picks up the shoe, sits down on the stone and has an apple, as if nothing had ever happened. And there they come running */
    function*return_(){const cold=!props.bag;if(cold){yield*cut(()=>{for(const k in crew)release(k);walk_=false;ROAD=ROAD0;const q=on_(STOP-1);goOut(q.x,q.z,YAW);me.hp=100;things_();bagDown();shoeDown();DOES.carries(false)});while(trip)yield 0}
      ROAD=ROAD0;far(me_,you);const near_=gap(you,SEAT)<15,[r0,f0]=near_?[37.35,-92.7]:RF(you).map((v,i)=>v+[-1.9,.5][i]);SCENE.at(r0+(near_?.35:0),f0,cw<ch?.92:.78,{v:1.5});yield .2;yield*takes_('shoe');
      const fa=lead('farmer'),hu=lead('hunter'),di=lead('digger'),all_=[fa,hu,di];sock_(fa,true);
      /* up the road, where nobody can see them yet */{let s=me_.s+11;while(s<me_.s+40&&!unseen(on_(s)))s+=1.5;puts(fa,s,.3);puts(hu,s+2.6,-.6);puts(di,s+5,.5)}
      const spots=near_?[[36.8,-92.7],[35.35,-93.85],[35.75,-91.3]]:[[-2.7,.7],[-4.1,-.5],[-3.7,2.1]].map(([a,b])=>{const[r,f]=RF(you),q=at(r+a,f+b);solid(q,.35);return RF(q)});all_.forEach((p,i)=>{p.face=null;walks(p,[spots[i]],[4.4,3.8,3.2][i])});
      if(near_){const a=way(SEAT,you),q={x:SEAT.x+S(a)*.62,z:SEAT.z+C(a)*.62};yield*goes(q.x,q.z,3.3,5);SND.play('cloth',{v:.6});DOES.set({sit:1});yield*hops_(SEAT,ground(SEAT.x,SEAT.z)+.15,look_(...RF(SEAT),36.2,-92.4,.5));sitsOn(SEAT,ground(SEAT.x,SEAT.z)+.15,look_(...RF(SEAT),36.2,-92.4,.5))}
      DOES.set({eat:1});DOES.hold('apple');for(let t=0;t<9&&gap(fa,you)>3.3;t+=D)yield 0;yield .25;
      yield*says(FOUND_(fa,hu,di),near_);yield*thinks('That’s going to be a problem one day.',2.6);yield*says(SORRY_(fa),near_);note('back');yield .2;
      /* up she gets, and her bag comes along */DOES.hold(null);DOES.set({eat:0,sit:0,up:0});if(rides){const q=at(38.15,-94.0);yield*hops_(q,ground(q.x,q.z))}yield*takes_('bag',18);DOES.carries(true)}
    /* to the church, all four of them: back to where the path turns off, along the shore, and up across the grass. cold: the page was closed in between */
    const END1=(ROAD1.length-1)*2;
    function*toChurch(){let E,H,G,PR,bell=false;const all=()=>[E,H,G,...['innkeeper','baker'].map(k=>crew[k])].filter(Boolean),cold=!crew.farmer||!crew.hunter||!crew.digger||room||gap(crew.farmer,you)>25;
      const there=()=>{PR=lead('priest');put(PR,ON_STEPS.x,ON_STEPS.z,YAW);PR.face=YAW;PR.idle=()=>[['…']];for(const k of['innkeeper','baker']){const p=lead(k),[r,f]=GREEN_[k],q=at(r,f);put(p,q.x,q.z,look_(r,f,-27,-66.5));p.eye=you}for(const k in GREEN_)if(crew[k])crew[k].idle=()=>[['Welcome!','happy']];E.idle=()=>[['It’s not far. Well. It’s a bit far.','happy']];H.idle=()=>[['… Pepper.']];G.idle=()=>[['Welcome! No hurry.','happy']]};
      if(cold)yield*cut(()=>{for(const k in crew)release(k);rides=null;DOES.end();SCENE.free(true);for(const k of['bag','shoe'])drop_(k);ROAD=ROAD1;walk_=true;const p=on_(46),n=on_(48);goOut(p.x,p.z,way(p,n));me_.s=46;DOES.carries(true);E=lead('farmer');H=lead('hunter');G=lead('digger');sock_(E,false);puts(E,50.5,.4);puts(H,43.4,.8);puts(G,41.4,-.7);there()});
      else{[E,H,G]=['farmer','hunter','digger'].map(k=>crew[k]);ROAD=ROAD1;walk_=true;for(const p of[E,H,G]){p.to=p.then=p.face=p.eye=null;far(p,p)}far(me_,you);there()}
      ends();acts=deep=false;while(trip)yield 0;tail_=['hunter','digger'];if(!cold)shout(E,'Come on, dear. The priest will want to see you.',3);
      let ran=0;yield*follow(E,END1,[],()=>{if(!bell&&me_.s>END1-34){bell=true;EARS.toll(1)}if(running)ran+=D;if(ran>.8&&ran<99&&!sh&&gap(you,E)<9){ran=99;shout(E,'You’re a quick one! My knees used to do that.',3.2)}return me_.s>END1-7&&gap(you,E)<7||gap(you,PR)<8},3);if(!bell)EARS.toll(1);
      tail_=[];E.road=null;walks(E,[GREEN_.farmer],2.2);walks(H,[GREEN_.hunter],2.2);walks(G,[GREEN_.digger],1.7);
      /* he doesn't come to her. He never does */
      let t=0;while(gap(you,PR)>3.5||!free_()){t+=D;if(free_()){const[x,y]=onScreen(PR.x,1,PR.z),seen=x>20&&x<cw-20&&y>60&&y<ch-40;if(seen){unaim();goal=PR;if(t>3&&!tip_)hint('Go to the priest',SHOW.drag)}else{if(tip_)done();if(t>1.2){if(!aim)goto_(...RF(PR),'the church');else keepUp()}}}yield 0}done();unaim();goal=null;
      yield*staged(function*(){SCENE.at(-23.5,-66.7,.86);{const q=at(...RF(PR)),a=look_(...RF(PR),-23.6,-67.0),g={x:PR.x+S(a)*2.2,z:PR.z+C(a)*2.2};solid(g,.35);yield*goes(g.x,g.z,2.4,2.2)}for(const p of all()){p.eye=PR;p.face=null}PR.eye=null;PR.face=null;yield .2;
        const done_=()=>by(PR,['Be home before dark.']);
        yield*says([...by(PR,['So this is her. Alone on that road, and not a scratch.']),...by(H,['Pepper, Father.']),...by(PR,['Pepper.'])]);
        /* he smiles, and turns to the others */PR.aside=true;PR.face=look_(...RF(PR),-26.4,-68.6,.15);yield .55;
        yield*says([...by(PR,['God protected her. You see? He looks after those who don’t stray.','happy']),Object.assign(['Amen.'],{by:E,name:'Everybody',all:all()})]);PR.aside=false;PR.face=null;yield .3;
        yield*says(by(PR,['Welcome, my child. We’ve been without an apothecary for far too long.',null,[['I’m sorry about him',()=>[...by(PR,['So am I. More than you know.']),...done_()]],['Was he your friend?',()=>[...by(PR,['He was everybody’s friend.']),...done_()]]]]))});
      note('met');ROAD=ROAD0;walk_=false;E.eye=E.face=null;leaves(H,[on_(206),on_(190),on_(170)],2.2);leaves(G,[at(-34.6,-58.6),at(...TOWN.HOME.digger)],1.5);for(const k of['innkeeper','baker'])if(crew[k])leaves(crew[k],[on_(204),on_(188),on_(170)],1.8);PR.idle=()=>[['Be home before dark.']];PR.off={stay:true}}
    CH[1]=function*(){want=null;if(no('book'))give('book');if(!did('back'))yield*staged(return_);if(!did('met'))yield*toChurch()};

    /* ================= scene 3: the house =================
       Everything he left can be tapped: it glimmers until she has had a look at it. l:…: what she has seen.
       'kneeAsk': the farmer has asked her, at the door. 'kneeRead': she has looked it up, 'knees': they bend again */
    const LEFT={coat:{at:[-4.22,-.22,6.10],t:'Still smells of tea.',k:.46},glasses:{at:[.94,2.78,-3.90],t:'He read with them right up to the last evening.',k:.50},cat:{at:[-.45,1.80,2.62],t:'It was here first.',k:.48},book:{at:[-3.9,2.45,1.75],t:'“Knee salve. For knees that have walked too far.”',then:'His handwriting is terrible. I like him.',k:.50},
      /* outside, next to the door */hook:{at:[-3.0,1.75,126.67],out:1,t:'Something hung here for years. A lantern, by the look of it.',k:.50}};
    let looks_=null,his=null,gl_=null,/* the two houses that are dark already, see atWindow */early_=false;
    const there_is=k=>sv.ch>0&&(LEFT[k].out?!room&&!(k==='hook'&&did('hung')):room&&!NAVE.in&&!up)&&!(k==='book'&&did('kneeRead'));
    function*lookAt_(k){const q=LEFT[k],[x,y,z]=q.at,p={x,z},T=1.7+q.t.length*.05;hold=true;try{SCENE.shot({x:x*.85+you.x*.15,y:y-.15,z:z*.85+you.z*.15,k:q.k,v:3.6});if(k==='cat')SND.play('cat',{at:.35,v:.7});else if(k==='book')SND.play('book.open',{v:.7});else SND.play('tap',{v:.7});
        say(q.t,T+.2);for(let t=0;t<T;t+=D){turnsTo(p,7);yield 0}note('l:'+k);if(q.then){say(q.then,2.8);yield 2.7}if(k==='book'){give('bag');note('kneeRead');if(!BAG.has('salve')&&!did('knees')){sv.brew='salve';keep()}nudge('bagb');say('The recipe book is in your bag now.',3.4);yield .6}}finally{hold=false;SCENE.free()}}
    /* tapped. Only when nothing else is going on, and from wherever she stands */
    function touch(x,y){if(looks_||acts||!free_()||SCENE.busy||BAG.open)return false;let b=null,bd=44;for(const k in LEFT){if(!there_is(k))continue;const[a,c]=onScreen(...LEFT[k].at),d=Math.hypot(a-x,c-y);if(LEFT[k].out&&Math.hypot(LEFT[k].at[0]-you.x,LEFT[k].at[2]-you.z)>7.5)continue;if(d<bd){bd=d;b=k}}if(!b)return false;
      /* somebody stands closer to the finger */if(b!=='cat'&&HUG.at&&HUG.at(x,y))return false;looks_=lookAt_(b);return true}
    /* his things are there as long as she lives there */
    function hisStep(){const in_=room&&!NAVE.in&&sv.ch>0;if(in_&&!his)his=STAGE().batch(()=>({m:STAGE().his(),n:STAGE().nightView()}));if(his){if(his.on!==in_){his.on=in_;his.show(in_)}if(in_)his.v.n.at(DAY.glass,early_)}
      /* what she hasn't seen yet has a glint on it */
      if(!gl_){if(sv.ch<1)return;gl_={};for(const k in LEFT){const o=new THREE.Sprite(STAGE().glintM());o.renderOrder=9;o.visible=false;scene.add(o);gl_[k]=o}}
      let i=0;for(const k in LEFT){const o=gl_[k],v=there_is(k)&&!did('l:'+k)&&!acts&&!SCENE.on&&!(k==='book'&&did('kneeRead'));i++;o.visible=v;if(!v)continue;const[x,y,z]=LEFT[k].at;o.position.set(x-F.x*.30,y+.12,z-F.z*.30);o.scale.setScalar(.58+.20*S(now2*3.6+i*1.7))}}
    /* ---- the farmer brings her home, and asks her for something before she goes in. She doesn't come in herself ---- */
    const STEP=at(-88.75,-88.35),REST_=at(-88.35,-86.35);
    const KNEES_ASK=fa=>by(fa,['Here it is, dear.','happy'],['Ow.','scared',[['What’s wrong with your knees?',()=>by(fa,['I haven’t run like that in forty years.'],['And I ran the wrong way.'],['Can you make something for that? He must have a recipe in there somewhere.',null,[['Sit down. I’ll make you something',()=>null],['I’ll have a look',()=>null]]])]]]);
    /* somebody points at something: one arm goes up to the side, so you can see it */
    const points_=(p,on)=>{if(!p.wear||!p.wear.pt){const w0=p.wear,q={k:0,on:0};p.wear=W=>{w0&&w0(W);q.k+=(q.on-q.k)*(1-Math.exp(-9*(D||.016)));const a_=p.o.arms[0];if(a_)a_.scale.y=1+.42*q.k;if(q.k>.01){W.lx=lerp(W.lx,-.16,q.k);W.lz=lerp(W.lz,-1.22+.05*S(now2*5),q.k);W.mood='happy'}};p.wear.pt=q}p.wear.pt.on=on?1:0};
    const KNEES_THX=()=>{BAG.add('salve',-1);note('knees');sv.brew=null;return[['What does it smell like? No, don’t tell me.','scared',null,BAG.svg('salve',66)],does(['Oh! Oh, look at that! They bend!','happy'],()=>{const p=crew.farmer;if(!p)return;sits_(p,false);SND.play('cheer',{v:.6});art.spark(p.x,p.o.g.position.y+.5,p.z,0xbfe09a,8,1.8,.06);p.wave=.01}),
      ...GIFTS.story('farmer',[['Here, take my hat. It’s old, but it’s a good one.','happy']],[['Next time I won’t run, dear. I promise.','happy']])]};
    /* she sits by the door and waits */
    function waits_(){const E=lead('farmer');if(!E.sits){put(E,REST_.x,REST_.z,look_(...RF(REST_),-90,-90,.5));E.face=E.yaw;prop('seat',REST_.x,REST_.z,E.yaw,ground(REST_.x,REST_.z));sits_(E,true)}E.idle=null;return E}
    /* what somebody needs: to where it grows, home with it, and into the pot. Everything that can be picked right now comes first, for all of these and for whoever else is waiting for something. Only when nothing is missing any more it's home to the pot. true: all of it is in her bag */
    const grows=(...l)=>{const m=Object.keys(BAG.missing([...new Set(l)])).map(i=>[i,BAG.best(i,1)[0]]).filter(q=>q[1]).sort((a,b)=>a[1].s-b[1].s)[0];return m&&[m[1].r,m[1].f,'the '+BAG.THINGS[m[0]][0].toLowerCase()]};
    const potAt=()=>[...RF(PORCH),'your pot'];
    function brews(...l){l=l.filter(k=>!BAG.has(k));if(!l.length){if(want==='pot')want=null;return true}if(!l.includes(sv.brew)){sv.brew=l[0];keep()}const g=grows(...l,...JOBS.recipes()),some_=l.some(k=>BAG.ready(k)),r=some_&&!g;want=room&&!NAVE.in&&some_&&!BAG.cooking?'pot':want==='pot'?null:want;if(!free_()||NAVE.in||room&&r)return false;
      /* the lights know the way out of the house, too */const q=g||(r?potAt():null);if(!q){if(aim&&aim[2]==='your pot')unaim();return false}if(aim&&(aim[0]!==q[0]||aim[1]!==q[1]))unaim();if(near(q[0],q[1],r?3:8))return false;if(!aim||!TRAIL.mark)goto_(...q);return false}
    /* she takes her there. cold: the page was closed in between, then the farmer waits at the door */
    function*bringsHome(){let E=crew.farmer;const cold=!E||!!E.off||room||gap(E,you)>24;
      if(cold){E=lead('farmer');put(E,STEP.x,STEP.z,way(STEP,at(-88.2,-94.1)));E.face=E.yaw;E.idle=null;sock_(E,false);DOES.carries(!room);if(no('home')&&!room)goto_(...RF(PORCH),'your new place');let t=0,w=0;const hall={x:HALL.x,z:HALL.z,o:{tall:1.7,g:{position:new THREE.Vector3(HALL.x,coven.floor(HALL.x,HALL.z,0),HALL.z),visible:true}}};while(gap(E,you)>4.4||room||!free_()){if(room){unaim();/* she's outside, and it's the farmer who has to knock */if((w-=D)<0&&free_()&&!NAVE.in){w=11;shout(hall,'Knock, knock!',1.8);say('Somebody’s at the door!',3)}}else if(!aim)goto_(...RF(PORCH),'your new place');else keepUp();if(!room&&near(...RF(PORCH),9)&&free_()&&!looks_){if((t+=D)>5&&!tip_){goal=E;hint('Tap her to talk',SHOW.tap(()=>({x:E.x,y:E.o.g.position.y,z:E.z,h:E.o.tall}),()=>[[E.o,()=>TALK.ask(E)]]));}}else if(tip_)done();yield 0}done();unaim()}
      else{DOES.carries(true);ROAD=ROAD0;far(E,E);far(me_,you);
        /* she turns to the lane and shows her where it goes */
        yield*staged(function*(){const q=at(-34.5,-77.5);E.eye=null;E.to=E.then=E.road=null;E.idle=null;E.face=look_(...RF(E),-34.5,-77.5,.55);SCENE.at(...RF(E).map((v,i)=>(v+RF(you)[i])/2+[-1.1,-1.3][i]),cw<ch?.96:.86,{v:1.8});for(let t=0;t<1.1;t+=D){turnsTo(E,5);yield 0}points_(E,true);shout(E,'The apothecary’s just down that path, dear.',3.2);for(let t=0;t<2.9;t+=D){turnsTo(q,t<.8?0:5);yield 0}points_(E,false);yield .25});
        walk_=true;E.face=null;E.idle=()=>[['It’s just down that path, dear.','happy']];shout(E,'Come along!',1.6);
        yield*follow(E,296,[[252,'He never locked his door, you know. Not once.']],()=>E.s>291&&gap(you,STEP)<5.8,3);walk_=false;E.road=null;walks(E,[RF(STEP)],2.2)}
      yield*staged(function*(){SCENE.at(...RF(STEP).map((v,i)=>v+[-.45,.2][i]),.60);{const a=look_(...RF(STEP),-90.1,-88.9),g={x:STEP.x+S(a)*1.5,z:STEP.z+C(a)*1.5};solid(g,.3);yield*goes(g.x,g.z,3,6)}for(let t=0;t<2.5&&E.to;t+=D)yield 0;E.to=null;E.eye=null;E.face=null;yield .2;yield*says(KNEES_ASK(E));note('kneeAsk');DOES.carries(false);
        /* and she sits down right there */prop('seat',REST_.x,REST_.z,YAW,ground(REST_.x,REST_.z));E.to={x:REST_.x,z:REST_.z,v:1.3};for(let t=0;t<2.4&&E.to;t+=D)yield 0;E.to=null;waits_();yield .5})}
    /* ---- the first day ends with the knee salve. She can sleep through that night, there's nothing she has to do ---- */
    function*firstEvening(){if(DAY.day&&sv.day<1){const E=crew.farmer;DAY.fall();byes_.add('farmer');
        if(E&&!room){yield 1.1;sits_(E,false);E.face=null;E.eye=you;E.wave=1.6;shout(E,'You’ve had a long day, dear. Get some good sleep.',3.4);yield 3.3;E.eye=null;leaves(E,[on_(286),on_(262),on_(236)],1.9);yield 1;shout(E,'The seamstress hasn’t slept in days, you know!',3);yield 3.5;shout(E,'And somebody should look at the shepherd’s hands!',3);yield 2.6}else if(E){sits_(E,false);release('farmer')}}
      drop_('seat');if(!DAY.day||sv.day<1)yield*toBed()}
    CH[2]=function*(){want=null;ROAD=ROAD0;
      if(!did('kneeAsk')&&!did('knees'))yield*bringsHome();
      let E=null;if(!did('knees')){E=waits_();E.idle=()=>[['Ow.','scared']];DOES.carries(false)}
      /* in, to his recipe book, and then the map. The lights take her there. Everything else that he left she can look at whenever she likes */
      if(!did('kneeRead')){let t=0;want='herbs';yield*until(()=>{if(room&&!NAVE.in){if(tip_)done();unaim();if(no('home'))give('home')}else{if(!aim)goto_(...RF(PORCH),'your new place');else keepUp();if(near(...RF(PORCH),9)&&free_()){if((t+=.2)>6&&!tip_){goal={x:PORCH.x-1.8,z:PORCH.z};hint('Go in and have a look',SHOW.drag)}}else if(tip_)done()}return did('kneeRead')},()=>room?'Have a look around. He left his recipe book open.':'',{every:12,first:1.4,t:4.4});done();want=null;while(looks_)yield 0}
      if(no('home'))give('home');
      if(!did('knees')&&!BAG.has('salve')&&sv.brew!=='salve'){sv.brew='salve';keep()}
      if(no('map')){want='map';yield .3;yield*until(()=>{if(!room&&!aim)goto_(...RF(PORCH),'your place');else if(room)unaim();return!no('map')},'There’s a map on the round table.',{every:12})}want=null;while(busy()||flies)yield .1;
      /* two things grow in the garden, and one by the lake */
      if(!did('knees')){let w=0;while(!brews('salve')){if(!did('glim')&&!room&&free_()&&BAG.round.some(n=>BAG.wants(n.k))){note('glim');say('What you can use glimmers a little. Tap it to pick it.',5)}if(room&&BAG.ready('salve')&&!BAG.cooking&&quietly()&&(w-=.2)<0){w=14;say('Put it all in the pot.',3.8)}yield .2}
        unaim();want=null;while(BAG.cooking||!free_())yield .1;if(!crew.farmer)waits_();E=crew.farmer;E.idle=null;goto_(...RF(E),'the farmer');yield*hear('farmer',KNEES_THX,{sign:'cure'});unaim();tick('salve','The farmer','Her knees bend again.');
        yield .3;yield*thinks('Everybody says that.',2.4)}
      yield*firstEvening()};

    /* ================= scene 4: the first patients =================
       The second day is for the seamstress and the shepherd. That night it's the Spider at the mill, then Lightning in the meadow, and the flower for his drops that only opens in the dark. On the third morning she has slept, and he counts his sheep.
       'sewAsk', 'sewTea': the seamstress has asked, and has her tea. 'mill': the Spider is itself again. 'sewThx': she has slept.
       'shepAsk': the shepherd has asked. 'cloud': Lightning is itself again. 'herd': the sheep are back at the signpost. 'drops': he has his drops. 'sheep': he has counted them.
       'window': she has seen the lights go out */
    const SPOTS_BED=BAG.SPOTS.bed,MILL_=[-46,81],MEADOW=[130.4,48.8],SIGN_=[120,68.4],DOOR_=()=>{const d=NAVE.ROOMS.sew.door;return[d.r,d.f]};
    const SEW_ASK=()=>{const tea=['I’ll make you a tea',()=>null];return[['Don’t mind the candles, dear. I like it bright.'],['I haven’t slept since the mill stopped. I was up there for my flour sacks.'],['There was something in the dark. It had so many eyes. And all of them were looking at me.','scared',[['What did you do?',()=>[['I ran, dear. And it’s still looking. Every night.','scared',[tea]]]],tea]]]};
    const SEW_THX=()=>{note('scarf');const end=()=>GIFTS.story('seamstress',[['And the mill’s turning! What a morning. Here, I’ve made you a scarf.','happy']],did('shepAsk')?null:[['Now somebody should look at the shepherd’s hands, dear. They won’t stop shaking.','scared']]);return[['Eleven hours, dear! I slept for eleven hours! What was in that tea?','happy',[['Mostly chamomile',end],['It’s an old recipe',end]]]]};
    const SHEP_ASK=()=>{const help=['I’ll make you something for your hands',()=>null];return[['It’s nothing. They just do that.','scared'],['Since the storm. It was on the ground, you know. It ran after us!','scared'],['I’ve lost all nine of them. I ran. They ran. We ran in different directions.','scared',[help,['Where did you see it last?',()=>[['In the meadow. Don’t go there!','scared',[['Of course not',()=>null]]]]]]]]};
    const HANDS_=()=>[['Look! My hands! They’ve stopped!','happy'],...GIFTS.story('shepherd',[['Those are good drops. Here, a coat for you. Every one of them gave a little.','happy']])];
    /* ten of them, if Lightning is still there. Nine, and he's a little disappointed, if it's hers now */
    const COUNT_=ten=>ten?[['One … two … stand still! … nine, ten. All there!','happy',[['Didn’t you say nine?',()=>[['Nine, ten. They never stand still.','happy'],...HANDS_()]],['All there',HANDS_]]]]:[['One … two … stand still! … eight, nine. All there.'],...HANDS_()];
    /* the next morning. He has found them, and tries to count */
    const MORNING_=ten=>did('drops')?COUNT_(ten):[['It’s nothing. They just do that.','scared',[['Here, for your hands',()=>{BAG.add('drops',-1);note('drops');return COUNT_(ten)}]],BAG.svg('drops',66)]];
    /* the night flower: it only opens in the dark. Two of these, and two of what grows by day */
    const herd_=()=>did('herd')||did('sheep'),hasDrops=()=>did('drops')||BAG.has('drops');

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
      while(!did('sewTea')){if(NAVE.in&&NAVE.kind==='sew'&&tailor&&BAG.has('tea')&&DAY.day){const ok=yield*inHere([['Go straight home, dear. Promise me.',null,[['I promise',()=>null]],BAG.svg('tea',66)]]);if(ok){BAG.add('tea',-1);note('sewTea');tailor.act='stand';tick('tea','The seamstress','She has her tea.');yield .2;yield*thinks('I’m a terrible person.',2.3)}}yield .1}
      yield*theMill();
      while(!DAY.day||room||trip)yield .2;gone.delete('seamstress');/* she's out of the house again */yield .4;
      yield*hear('seamstress',SEW_THX,{at:[0,2]});note('sewThx');tick('silk','The seamstress','She slept for eleven hours.');yield 1}

    /* ---- the mill, in the moonlight ---- */
    const EYES_=[[-.52,.30,.20],[-.18,.42,.26],[.20,.42,.26],[.54,.30,.20],[-.36,.02,.15],[-.10,.10,.13],[.12,.10,.13],[.38,.02,.15]];
    let spider=null,sewn_=0;
    const sewn=n=>{sewn_=n};
    function*theMill(){if(did('mill'))return;let told_=false;sewn_=0;
      for(;;){
        /* somebody might still see her. Once she's on her way she should know */
        if(!told_&&DAY.night&&!room&&quietly()&&near(...RF(PORCH),40)){told_=true;say('Nobody may see you cast. If somebody’s close, get away from them first.',5.2)}
        if(room||trip){yield .2;continue}
        const n=near(...MILL_,7.5)&&TOWN.tools.sight(you.x,you.z,at(...MILL_).x,at(...MILL_).z,.2);
        if(n&&DAY.night&&free_()&&!alive(spider)){if(!did('eyes')){yield*staged(eyes_);note('eyes')}else{spider=devil('spider',-48.2,82,{fear:1,wakes:60,hp:270});spider.mill=1;wake(spider.d)}}
        if(alive(spider)||spider&&kept_(spider)){if(me.down){drop_h(spider);spider=null;yield .5;continue}hot(spider);if(alive(spider)&&MILL.state()===2&&MILL.mine(spider.d)&&free_())yield*staged(cleans_);if(MILL.state()>3){yield .2;break}}
        yield .2}
      note('mill');if(aim&&aim[2]==='the mill')unaim();tick('web','The mill','The wheel is turning again.',1);while(!free_()&&!room)yield .2;yield .3}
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
    /* they've run off. Nobody sees them until that night in the meadow */
    const loses=()=>{if(!sheep_)sheep_=flock();for(const b of sheep_){if(!b.was)b.was=b.home;b.tame=true;b.x=b.z=1e4;b.to=null;b.gen=b.own=(function*(){for(;;)yield 1})()}};
    /* back to where they always graze, once she's gone */
    const grazes=()=>{const L=sheep_;if(!L)return;sheep_=null;for(const b of L){b.tame=false;b.goal=null;b.gen=b.to=null;b.home={x:b.x,z:b.z}}const f=()=>{if(L.some(b=>gap(b,you)<40)&&!room){later_.push(f);return}for(const b of L)if(b.was){b.home=b.was;b.x=b.was.x;b.z=b.was.z;b.was=null;b.gen=b.to=null}};later_.push(f)};
    /* in front of his house, all day long */
    const pouring=()=>{const[r,f]=TOWN.HOME.shepherd,p=lead('shepherd'),q=at(r+.9,f-1.2);put(p,q.x,q.z,YAW-.1);p.face=YAW-.1;if(!milk)pours(p);return p};
    /* has he told her about his sheep: then it's his night, too */
    const second=()=>did('shepAsk');
    function*shepherd(){if(did('sheep'))return;loses();
      if(!herd_()){
        if(DAY.day||!second()){gone.add('shepherd');while(!DAY.day)yield .3;gone.delete('shepherd');const E=pouring();
          if(!did('shepAsk')){yield*hear('shepherd',SHEP_ASK);note('shepAsk');yield .2}
          E.idle=()=>[['It’s nothing. They just do that.','scared']];while(DAY.day)yield .3;
          /* it's getting dark, and he goes in */
          const p=crew.shepherd;if(p===E){noMilk();p.idle=null;if(!room&&!trip&&gap(p,you)<22&&!unseen(p)){while(!free_()&&!room)yield .1;p.face=null;p.wave=1.5;shout(p,BYES_.shepherd,2.8);yield 1.5;const d=at(...TOWN.HOME.shepherd);p.to={x:d.x,z:d.z,v:1.7};for(let t=0;t<6&&crew.shepherd===p&&p.to&&gap(p,d)>.7;t+=D)yield 0;p.to=null;if(!room)SND.play('door',{x:p.x,z:p.z,v:.5,r:1.12})}
            if(crew.shepherd===p)release('shepherd');left_.add('shepherd')}}
        gone.add('shepherd');yield*meadow()}
      yield*counts()}
    /* ---- the second day is over once the seamstress has her tea, he has told her what's wrong, and she has picked what grows by day for his drops. That's enough for one day, nobody else comes. (A game from before that had a night for each of them) ---- */
    function*secondDay(){while(!(did('mill')&&herd_())){yield .5;if(!DAY.day)continue;plan_(did('sewThx')||did('sheep')?1:0,false,false);if((did('mill')?did('sewThx'):did('sewTea'))&&(herd_()?did('sheep'):second()&&(hasDrops()||BAG.has('skullcap',2)))&&!people_()&&free_()){yield 1;if(free_())DAY.fall()}}}
    /* ---- the meadow, that night ---- */
    /* around the signpost: where each of them lies down, and where Lightning does */
    const SPOT_=[[.95,1.75],[2.05,1.55],[3.05,1.0],[.55,-.55],[3.0,-.75],[1.45,-1.45],[2.45,-1.95],[3.9,.2],[1.3,2.6]].map(([a,b])=>at(SIGN_[0]+a,SIGN_[1]+b)),WARM_=at(SIGN_[0]+1.75,SIGN_[1]+.15);
    function*meadow(){const C0=at(...MEADOW),R_=3.9,ph={a:0,on:true},L=sheep_||(loses(),sheep_),line=[];let late=0,wait_=0;while(!DAY.night)yield .3;
      /* round and round, and something crackles behind them */
      const circle=()=>{ph.on=true;L.forEach((b,i)=>{const s=i*.54;b.x=C0.x+S(ph.a-s)*R_;b.z=C0.z+C(ph.a-s)*R_;b.yaw=ph.a-s+1.57;b.gen=b.own=(function*(){for(;;){const t=ph.a-s+.42;b.to={x:C0.x+S(t)*R_,z:C0.z+C(t)*R_,v:4.6,near:.05};yield .07}})();b.wait=0})};
      const storm=()=>{const t=ph.a-5.05,h=devil('storm',...RF({x:C0.x+S(t)*R_,z:C0.z+C(t)*R_}),{fear:1,hp:265,wakes:0}),d=h.d;h.keeps_=true;d.home={x:C0.x,z:C0.z};WILD.start(d,(function*(){for(;;){const t=ph.a-5.05+.5;WILD.do.send(d,C0.x+S(t)*R_,C0.z+C(t)*R_,4.4,.1);yield 0}})(),4);return h};
      /* they run off to the side, and watch from there */
      const scatter=()=>{L.forEach((b,i)=>{const a=YAW+2.2+(i-4)*.17,l=8.6+(i%3)*1.15,q={x:C0.x+S(a)*l,z:C0.z+C(a)*l};b.tame=false;b.home={x:q.x,z:q.z};b.gen=b.own=(function*(){b.to={x:q.x,z:q.z,v:4.6,near:.4};for(;;){yield .4;b.lookT=lim(wrap(way(b,C0)-b.yaw),-1,1)}})();b.wait=0})};
      /* the mill comes first, unless she'd rather do it the other way around */const his_=()=>did('mill')||!did('sewTea');
      if(!did('cloud')){if(!room&&his_())goto_(...MEADOW,'the meadow');let set_=false;
        for(;;){if(his_()){if(!aim&&!alive(cloud))goto_(...MEADOW,'the meadow');keepUp()}ph.a+=D*4.4/R_;
          if(!set_&&!room&&gap(C0,you)<46&&!trip){set_=true;circle();cloud=storm()}
          if(set_&&(room||gap(C0,you)>70)){set_=false;if(alive(cloud))drop_h(cloud);cloud=null;for(const b of L)b.x=b.z=1e4}
          if(set_&&!did('ring9')&&gap(C0,you)<13.5&&free_()){yield*staged(function*(){SCENE.at(...RF(C0),.80,{v:1.8});SND.play('sheep',{i:1,x:C0.x,z:C0.z,far:30});for(let t=0,n=0;t<3.1;t+=D){ph.a+=D*4.4/R_;turnsTo(C0,5);if((n-=D)<0){n=.55;const p=cloud.d.g.position;for(let i=0;i<3;i++)art.spark(p.x+(dice()-.5)*.8,p.y+.7+dice()*.5,p.z+(dice()-.5)*.8,[0xfff3a0,0xbfe3ff][i%2],1,2.2,.06);SND.play('storm.mad',{x:p.x,z:p.z,far:30,v:.35,gap:.9})}yield 0}
              say('You don’t want to hurt them. You want to come along.',4);for(let t=0;t<3.3;t+=D){ph.a+=D*4.4/R_;yield 0}});note('ring9');scatter();cloud.sees=60;wake(cloud.d);cloud.d.wait=1.1}
          else if(set_&&did('ring9')&&alive(cloud)&&cloud.sees!==60&&!me.down){scatter();cloud.sees=60;wake(cloud.d)}
          if(alive(cloud)&&cloud.sees===60){if(me.down||room){drop_h(cloud);cloud=null;set_=false;for(const b of L)b.x=b.z=1e4;yield .5;continue}hot(cloud);if(tamed(cloud))break}yield 0}
        note('cloud');unaim()}
      else{/* closed in the middle of it */L.forEach((b,i)=>{const a=i*.7;b.x=C0.x+S(a)*3;b.z=C0.z+C(a)*3});if(!owns('storm')){cloud=devil('storm',...MEADOW);cloud.friend=true;cloud.keeps_=true}}
      const h=cloud;
      /* it's fluffy. One of them has a sniff, gets a shock, and stays anyway */
      const comesTo=(b,q,v,n)=>{b.tame=true;b.gen=b.own=(function*(){b.to={x:q.x,z:q.z,v,near:n};for(let t=0;b.to&&t<6;t+=.1)yield .1;b.to=null;for(;;)yield .5})();b.wait=0};
      if(alive(h)&&!did('sniff')){while(!free_()&&!room)yield .1;if(!room&&alive(h)){yield*staged(function*(){const d=h.d,p=d.g.position,b=[...L].sort((a,c)=>gap(a,p)-gap(c,p))[0];WILD.start(d,(function*(){const m=d.mind;m.go=null;for(;;){m.aim=way(p,b);yield .1}})(),5);SCENE.at(...RF(p),.52,{v:2});const a=way(p,b),q={x:p.x+S(a)*(d.r+.62),z:p.z+C(a)*(d.r+.62)};comesTo(b,q,2.6,.15);L.forEach((o,i)=>{if(o!==b){const c=a+(i-4)*.24;comesTo(o,{x:p.x+S(c)*(3.2+i%2),z:p.z+C(c)*(3.2+i%2)},2.2,.3)}});
            for(let t=0;t<4&&gap(b,q)>.5;t+=D)yield 0;b.yaw=way(b,p);b.nodT=.9;yield .8;SND.play('shock',{x:p.x,z:p.z,v:.55,r:1.5});for(let i=0;i<8;i++)art.spark((b.x+p.x)/2,p.y+.6,(b.z+p.z)/2,[0xfff3a0,0xffffff,0xbfe3ff][i%3],1,2.8,.06);b.nodT=0;b.flick=1;const x=b.x,z=b.z;for(let t=0;t<.3;t+=D){b.x=x+S(a)*.35*S(t/.3*1.57);b.z=z+C(a)*.35*S(t/.3*1.57);yield 0}SND.play('sheep',{i:2,x:b.x,z:b.z,v:.8});yield .7;comesTo(b,q,1.4,.1);yield 1;b.nodT=.5;WILD.mark(d,'heart');yield 1.1;b.nodT=0})}note('sniff')}
      /* it would like to come along with her, too */
      if(alive(h)){h.keeps_=false;if(!owns('storm')){const d=h.d;WILD.start(d,(function*(){yield .3;yield*WILD.offer(d);yield .3})(),4);yield .5;while(alive(h)&&(h.d.offer||h.d.vow)&&!room&&gap(h.d.g.position,you)<12)yield .1}}
      /* they all come with her, one after the other, and it trots along at the very end */
      goto_(...SIGN_,'the signpost');
      const jumpTo=p=>{let b=null,bs=-1e9;for(let i=0;i<24;i++){const a=i*.2618;for(let l=7;l<15;l+=1){const q={x:you.x+S(a)*l,z:you.z+C(a)*l},t={...q};if(!unseen(q)||art.waterAt(q.x,q.z)<.6)continue;solid(t,.4);if(gap(t,q)>.03)continue;const s=-l-gap(q,p)*.2;if(s>bs){bs=s;b=q}break}}return b};
      const join=b=>{line.push(b);b.tame=true;b.gen=b.own=(function*(){let t=0,x=b.x,z=b.z;yield line.length*.12;for(;;){const q=b.goal?{...b.goal,l:gap(b,b.goal)}:follows(b,1.25+line.indexOf(b)*.72);if(q.l>(b.goal?.15:.35))b.to={x:q.x,z:q.z,v:lim(q.l*1.6,.6,6.4),near:.12};else b.to=null;if((t+=.12)>1.4){b.jam=q.l>2.5&&Math.hypot(b.x-x,b.z-z)<.5;x=b.x;z=b.z;t=0}yield .12}})();b.wait=0};
      for(const b of L)join(b);const trots=()=>{h.joined=true;const d=h.d;WILD.start(d,(function*(){const m=d.mind,p=d.g.position;yield .6;for(;;){const q=h.goal?{x:h.goal.x,z:h.goal.z,l:gap(p,h.goal)}:follows(p,1.25+line.length*.72+.5);if(!h.goal&&gap(p,you)>18){const u=jumpTo(p);if(u){p.x=u.x;p.z=u.z}}if(q.l>.5)WILD.do.send(d,q.x,q.z,lim(q.l*1.7,.7,7),.3);else{m.go=null;if(h.goal)m.aim=YAW-.25}yield 0}})(),4)};
      for(;;){treads();keepUp();if(room||me.down)late=.9;else if((late-=D)<=0){late=.3;for(const b of line)if(!b.goal&&(b.jam&&gap(b,you)>6||gap(b,you)>18)){const q=jumpTo(b);if(q){b.x=q.x;b.z=q.z;b.to=null;b.jam=false}}}
        if(h&&h.joined&&(!tamed(h)||h.d.mind.busy<3&&!h.d.offer&&!h.d.vow&&!HUG.with(h.d)))h.joined=false;if(h&&!h.joined&&tamed(h)&&!h.d.offer&&!h.d.vow&&!h.d.bye&&!HUG.with(h.d)&&h.d.mind.busy<3)trots();
        for(const b of line)if(b.gen!==b.own){b.gen=b.own;b.wait=Math.min(b.wait,.1)}
        if(near(...SIGN_,5.2)&&free_()&&(line.every(b=>gap(b,you)<13)||(wait_+=D)>5))break;yield 0}
      unaim();const ten=tamed(h)&&gap(h.d.g.position,you)<26;
      yield*staged(function*(){line.forEach((b,i)=>{b.goal=SPOT_[i]});if(ten)h.goal=WARM_;SCENE.at(SIGN_[0]+.8,SIGN_[1]+.1,.84);yield 2.6;if(ten)WILD.mark(h.d,'note');for(const b of line)if(dice()<.7){b.to=null;b.lieT=1}yield*thinks('Stay right here. He’ll find you in the morning.',3.2)});
      note('herd');tick('sheep','The meadow','All of them are back at the signpost.',1);yield .2}
    /* ---- the third morning. They're where she left them, even if the page was closed in between ---- */
    function*counts(){while(!DAY.day)yield .4;const L=sheep_||(loses(),sheep_);
      const puts_=()=>L.forEach((b,i)=>{const q=SPOT_[i];b.tame=true;b.goal=null;b.lieT=i%4===1?1:0;b.x=q.x;b.z=q.z;b.yaw=way(q,at(SIGN_[0]-.9,SIGN_[1]-.5))+(i%3-1)*.5;b.to=null;b.gen=b.own=(function*(){for(;;){b.to=null;yield 1.5+dice()*3;b.lookT=(dice()-.5)*1.4;b.flick=1}})();b.wait=0});puts_();
      let h=alive(cloud)?cloud:null;if(!h&&!owns('storm')){h=cloud=devil('storm',...RF(WARM_));h.friend=true;h.keeps_=true}if(h){const d=h.d,p=d.g.position;h.goal=null;h.joined=false;h.keeps_=true;p.set(WARM_.x,ground(WARM_.x,WARM_.z),WARM_.z);d.home={x:p.x,z:p.z};WILD.start(d,(function*(){for(;;){d.mind.go=null;d.mind.aim=YAW-.25;yield 1}})(),4)}
      gone.delete('shepherd');const S_=lead('shepherd');{const q=at(SIGN_[0]-.95,SIGN_[1]-.55);put(S_,q.x,q.z,look_(...RF(q),SIGN_[0]+1.8,SIGN_[1]+.2,.25));S_.face=S_.yaw;S_.eye=L[0]}S_.idle=()=>[['One … two … stand still!']];
      let c=.6,n=0;for(;;){if(!hasDrops())brews('drops');else{if(want==='pot')want=null;if(aim&&aim[2]!=='the shepherd')unaim();if(!aim)goto_(...SIGN_,'the shepherd');else keepUp()}if(!room&&gap(S_,you)<14){S_.eye=L[n%9];if((c-=D)<0&&!sh&&free_()){c=6;n++;shout(S_,'One … two … stand still!',2.6)}}else c=Math.min(c,.6);if(hasDrops()&&!room&&gap(S_,you)<4.8&&free_())break;yield 0}
      unaim();hush_();S_.eye=null;S_.face=null;S_.idle=null;const ten=tamed(h);if(ten&&h.d&&!trip)WILD.mark(h.d,'note');
      yield*talkTo(S_,MORNING_(ten));
      note('coat','sheep');tick('drops','The shepherd','His hands have stopped shaking.');for(const b of L){b.to=null;b.lieT=0}grazes();if(alive(h)){h.keeps_=false;h.d.home={x:h.d.g.position.x,z:h.d.g.position.z};WILD.start(h.d,(function*(){for(;;){h.d.mind.go=null;yield 1}})(),1);fades(h)}cloud=null;fearT=0;S_.idle=()=>ten?[['Ten! … Or nine. I don’t care. They’re all there!','happy']]:[['All there. Every one of them.','happy']];if(crew.shepherd===S_)S_.off={stay:true};yield 1.5}

    /* ---- from the evening until the next morning ----
       Once the day's list is done it gets dark, and she goes home. Only then the sun goes down behind her big window, and it's night. Once everything that had to be done that night is done as well she goes to bed, sleeps, and it gets light again */
    let sleep_=false;
    /* is there nothing left for tonight */
    const fright_=()=>{const q=WORRY.now();return!!q&&q.st===1&&!WORRY.byDay?q:null},late_=()=>DAY.night&&(sv.ch<3||sv.ch===3?!(did('sewTea')&&!did('mill'))&&!(second()&&!(herd_()&&hasDrops())):sv.ch>3&&!fright_());
    function*sunset_(){SCENE.shot({x:3.05,y:coven.TOP+1.75,z:-4.75,k:cw<ch?.38:.34,v:2.1});yield 1.5;DAY.sets(4.2);EARS.dusk&&EARS.dusk();yield 4.9;if(sv.ch>2&&!did('dark1')){note('dark1');yield*thinks('They’re all inside. Now nobody will see me.',3.2)}}
    function*toBed(){while(DAY.day)yield .3;
      for(let told_=0;DAY.dusk;){if(want)want=null;
        if(room&&!NAVE.in){unaim();let t=0;while(t<.5&&room){t=free_()?t+D:0;yield 0}if(room&&!NAVE.in&&DAY.dusk)yield*staged(sunset_)}
        else if(!NAVE.in){if(!aim||aim[2]!=='your place'){unaim();goto_(...RF(PORCH),'your place')}else keepUp();
          /* she's there already, but it's too early for that */if((told_-=.1)<0&&quietly()&&[did('sewTea')&&!did('mill')?MILL_:null,second()&&!herd_()?MEADOW:null].some(q=>q&&near(...q,15))){told_=14;say('Not yet. Somebody could still see me.',3.2)}}
        yield .1}
      while(DAY.night&&!late_()){const q=fright_();if(want==='bed')want=null;if(q&&!NAVE.in&&sv.ch>3){if(!aim||aim[2]!=='the dark spot')goto_(q.r,q.f,'the dark spot');else if(!near(q.r,q.f,12))keepUp()}yield .3}if(aim&&aim[2]==='the dark spot')unaim();
      sleep_=false;let n=0;while(DAY.night){if(!late_()){if(want==='bed')want=null;yield .3;if(!sleep_)continue}
        if(room&&!NAVE.in){unaim();if(!want)want='bed'}else{if(want==='bed')want=null;if(!aim||aim[2]!=='your place'){unaim();goto_(...RF(PORCH),'your place')}else keepUp()}
        if(sleep_){sleep_=false;want=null;yield*staged(sleeps_);break}
        yield .1}want=null;yield .4}
    /* ---- asleep ----
       She lies in her bed for a while, and the moon is in the window. Then it gets lighter and lighter, and she gets up */
    const BED=[3.72,-4.62,.14],QUILT=()=>{const o=art.clay(),C4=[0x7a5aa8,0xe0a24a,0xb8475e,0x5f9a8c,0xf0d9a0];
        /* over her, from under her arms to her feet. a: around her, 0 is the top, v: along her. At the front it hangs down to the mattress */
        const q=(a,v)=>{const r=.40+.10*Math.sin(Math.min(1,v*1.25)*1.9)+.02*Math.sin(v*9+a*2),y=.60+Math.cos(a)*r*.84;return[-.17+v*1.02,Math.max(.27,y),Math.sin(a)*r*1.10+(a>1.2?(a-1.2)*.10:0)]},A0=-1.5,A1=2.05,N=6,M=5;
        for(let i=0;i<M;i++)for(let j=0;j<N;j++){const a=A0+(A1-A0)*j/N,b=A0+(A1-A0)*(j+1)/N;o.face([q(b,i/M),q(b,(i+1)/M),q(a,(i+1)/M),q(a,i/M)],C4[(i*3+j*2)%5])}
        /* the end is folded back */for(let j=0;j<N;j++){const a=A0+(A1-A0)*j/N,b=A0+(A1-A0)*(j+1)/N,f=(a,d,k)=>{const[x,y,z]=q(a,0);return[x+d,.60+(y-.60)*k,z*k]};o.face([f(b,-.03,1.02),f(b,.15,1.07),f(a,.15,1.07),f(a,-.03,1.02)],0xfff3dc)}
        /* and its foot is closed */o.face(Array.from({length:N+1},(_,j)=>q(A1+(A0-A1)*j/N,1)),0x6a4a96);return o};
    function*sleeps_(){if(sv.ch===3&&did('mill')&&herd_()&&!did('window'))yield*atWindow();
      const[bx,bz,up_]=BED,y=coven.TOP+up_,z_={x:bx-.50,y:y+.95,z:bz};let T_=.4;
      yield*cut(()=>{rides=null;DOES.end();goHome(bx,bz,1,0);lies_=1;roll.rotation.z=1.45;yaw=0;rides={on(){you.set(bx,y,bz);yaw=0}};you.set(bx,y,bz);if(sv.look.hat!=='none')hero.dress({...sv.look,hat:'none'});const q=put_('quilt',()=>{const m=STAGE().X.mesh(QUILT(),STAGE().X.mat());scene.add(m);m.position.set(bx,y,bz);STAGE().mine.push(m);return m});q.show(true);SCENE.shot({x:bx-.55,y:coven.TOP+1.15,z:bz+.25,k:cw<ch?.33:.29,cut:1})});
      const naps=function*(T){for(let t=0;t<T;t+=D){if((T_-=D)<0){T_=1.25;WILD.mark(z_,'z')}yield 0}};
      yield*naps(2.6);/* it gets light */DAY.rise(3.6);early_=false;SND.play('hen',{v:.28,r:1.15,at:1.1});yield*naps(1.9);yield 2.1;
      /* and up she gets */
      const a={x:you.x,y:you.y,z:you.z},b={x:SPOTS_BED.x,z:SPOTS_BED.z},y1=coven.floor(b.x,b.z,1);rides={on(){}};drop('quilt');SND.play('cloth');for(let t=0;t<.55;t+=D){const u=Math.min(1,t/.55),e=ease(u);lies_=1-e;you.set(lerp(a.x,b.x,e),lerp(a.y,y1,e)+S(u*Math.PI)*.34,lerp(a.z,b.z,e));yaw=lerp(0,YAW,e);yield 0}lies_=0;you.set(b.x,y1,b.z);rides=null;latch=null;yield .25;
      if(sv.look.hat!=='none'){wear();SND.play('cloth',{r:1.1});for(let i=0;i<6;i++)art.spark(you.x,you.y+1.5,you.z,[0xffe7b0,0xd9c8ff][i%2],1,1.5,.04)}DOES.set({sigh:1});yield .9;DOES.end();yield .2}
    /* she sits at the window, and in two houses the lights go out */
    function*atWindow(){/* to the side, so the village is in the picture */const W={x:2.74,z:-4.50},y=coven.TOP+.38;yield*goes(2.95,-4.0,1.6,1.6);sitsOn(W,y,Math.PI*.80);DOES.set({sit:1});SCENE.shot({x:3.45,y:coven.TOP+1.45,z:-4.85,k:.33,v:1.5});yield 2.6;const l=his.v.n.lit;early_=true;
      for(const[i,w]of[[0,1.5],[1,1.7]]){SND.play('pop',{v:.25,r:.6});for(let t=0;t<.7;t+=D){l[i].material.opacity=1-ease(t/.6);yield 0}l[i].material.opacity=0;yield w}
      yield*thinks('They’re asleep. Good.',2.6);yield*thinks('I’ve seen this before, now and then. Somebody’s scared, and something out there gets sick from it.',5.6);yield*thinks('But never so many. What is it with this place?',3.9);note('window');yield .3}
    /* the lights help her: to whoever it's about right now, to what's missing, or home to the pot */
    function*guide(){const to=(r,f,n)=>{if(!aim||aim[2]!==n||Math.hypot(aim[0]-r,aim[1]-f)>2){unaim();if(!near(r,f,3.2))goto_(r,f,n)}else keepUp()};
      for(;;){yield .4;if(sv.ch!==3)return;if(NAVE.in||trip)continue;
        if(DAY.day){const tea=did('sewTea')||did('mill'),hands=herd_()||hasDrops()||BAG.has('skullcap',2);
          if(!herd_()&&second()&&!hasDrops()&&BAG.has('skullcap',2)&&!did('waits')&&quietly()){note('waits');say('Evening primrose only opens at night. That has to wait.',4.2)}
          /* first to both of them, then everything they need, then home to the pot, and then the tea */
          if(did('mill')&&!did('sewThx')){if(aim&&aim[2]!=='the seamstress')unaim();track('seamstress')}
          /* the third morning, see counts */else if(herd_()&&!did('sheep'));
          else if(!did('mill')&&!did('sewAsk'))to(...DOOR_(),'the seamstress');
          else if(!did('shepAsk')){const p=crew.shepherd;if(p)to(...RF(p),'the shepherd')}
          else if(!tea||!hands){const l=[...(tea?[]:['tea']),...(hands?[]:['drops'])];if(brews(...l)&&!tea)to(...DOOR_(),'the seamstress')}
          /* and now whoever else needs something, see lead_ */
          else if(aim)unaim()}
        else if(DAY.night){if(did('cloud')&&!herd_());else if(did('sewTea')&&!did('mill'))to(...MILL_,'the mill');else if(did('herd')&&!hasDrops())brews('drops');else if(want==='pot'&&!BAG.cooking)want=null}}}
    CH[3]=function*(){want=null;/* and if it was closed while the Spider was cleaning up, then that's done by now */if(MILL.state()>1&&did('sewTea')&&!did('mill'))note('mill');if(did('mill')&&MILL.state()<4)MILL.set(4);
      yield*together_(seamstress(),shepherd(),secondDay(),/* every night ends in her bed */(function*(){while(!(did('mill')&&herd_()&&did('window'))||!DAY.day)yield*toBed()})(),until_(guide(),()=>did('sheep')&&did('sewThx')&&did('window')));gone.clear();enters=null;unaim();yield 1};
    /* g, for as long as that isn't true yet */
    function*until_(g,ok){while(!ok()){const r=g.next();if(r.done)return;yield r.value||0}g.return()}

    /* ================= better days: that's as far as it goes for now =================
       Every day a few people need something, and once all of them have it it gets dark. At night she can look for devils until she goes to bed. The day on which the shepherd counts his sheep is the first one of these */
    CH[4]=function*(){want=null;enters=null;note('part1');
      for(;;){while(DAY.day){yield .5;plan_(did('good1')?T.people:Math.max(1,T.people-1),did('good1'),did('good1'));note('good1');if(!people_()&&free_()&&!SCENE.busy){yield 1.2;if(free_()&&!people_())DAY.fall()}}yield*toBed()}};
