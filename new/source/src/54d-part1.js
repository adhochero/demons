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
    /* right where the fight was, and without a cut: she stays where she is, and there they come running */
    function*return_(){const cold=!props.bag;if(cold){yield*cut(()=>{for(const k in crew)release(k);walk_=false;ROAD=ROAD0;const q=on_(STOP-1);goOut(q.x,q.z,YAW);me.hp=100;things_();bagDown();shoeDown();DOES.carries(false)});while(trip)yield 0}
      ROAD=ROAD0;far(me_,you);const[r0,f0]=RF(you).map((v,i)=>v+[-1.5,.45][i]);SCENE.at(r0,f0,cw<ch?.92:.78,{v:1.5});yield .2;/* it's right next to her, or she won't bother */yield*takes_('shoe',2.6);
      const fa=lead('farmer'),hu=lead('hunter'),di=lead('digger'),all_=[fa,hu,di];sock_(fa,true);
      /* up the road, where nobody can see them yet */{let s=me_.s+11;while(s<me_.s+40&&!unseen(on_(s)))s+=1.5;puts(fa,s,.3);puts(hu,s+2.6,-.6);puts(di,s+5,.5)}
      const spots=[[-2.5,.6],[-3.8,-.6],[-3.4,2.0]].map(([a,b])=>{const[r,f]=RF(you),q=at(r+a,f+b);solid(q,.35);return RF(q)});all_.forEach((p,i)=>{p.face=null;walks(p,[spots[i]],[4.4,3.8,3.2][i])});
      /* she doesn't go anywhere. She hears them coming */for(let t=0;t<9&&gap(fa,you)>3.1;t+=D){turnsTo(fa,4);yield 0}yield .25;
      yield*says(FOUND_(fa,hu,di),true);yield*thinks('One day he’s going to try that. And it won’t work.',2.6);yield*says(SORRY_(fa),true);note('back');yield .2;
      /* up she gets, and her bag comes along */DOES.hold(null);DOES.set({eat:0,sit:0,up:0});if(rides){const q=at(38.15,-94.0);yield*hops_(q,ground(q.x,q.z))}yield*takes_('bag',18);DOES.carries(true)}
    /* to the church, all four of them: back to where the path turns off, along the shore, and up across the grass. cold: the page was closed in between */
    const END1=(ROAD1.length-1)*2;
    function*toChurch(){let E,H,G,PR,bell=false;const all=()=>[E,H,G,...['innkeeper','baker'].map(k=>crew[k])].filter(Boolean),cold=!crew.farmer||!crew.hunter||!crew.digger||room||gap(crew.farmer,you)>25;
      const there=()=>{PR=lead('priest');put(PR,ON_STEPS.x,ON_STEPS.z,YAW);PR.face=YAW;PR.idle=()=>[['…']];for(const k of['innkeeper','baker']){const p=lead(k),[r,f]=GREEN_[k],q=at(r,f);put(p,q.x,q.z,look_(r,f,-27,-66.5));p.eye=you}for(const k in GREEN_)if(crew[k])crew[k].idle=()=>[['Welcome!','happy']];E.idle=()=>[['It’s not far. Well. It’s a bit far.','happy']];H.idle=()=>[['… Pepper.']];G.idle=()=>[['Welcome! No hurry.','happy']]};
      if(cold)yield*cut(()=>{for(const k in crew)release(k);rides=null;DOES.end();SCENE.free(true);for(const k of['bag','shoe'])drop_(k);ROAD=ROAD1;walk_=true;const p=on_(46),n=on_(48);goOut(p.x,p.z,way(p,n));me_.s=46;DOES.carries(true);E=lead('farmer');H=lead('hunter');G=lead('digger');sock_(E,false);puts(E,50.5,.4);puts(H,43.4,.8);puts(G,41.4,-.7);there()});
      else{[E,H,G]=['farmer','hunter','digger'].map(k=>crew[k]);ROAD=ROAD1;walk_=true;for(const p of[E,H,G]){p.to=p.then=p.face=p.eye=null;far(p,p)}far(me_,you);there()}
      ends();acts=deep=false;while(trip)yield 0;tail_=['hunter','digger'];if(!cold)shout(E,'Come on! The priest will want to see you.',3);
      let ran=0;yield*follow(E,END1,[],()=>{if(!bell&&me_.s>END1-34){bell=true;EARS.toll(1)}if(running)ran+=D;if(ran>.8&&ran<99&&!sh&&gap(you,E)<9){ran=99;shout(E,'You’re a quick one! My knees used to do that.',3.2)}return me_.s>END1-7&&gap(you,E)<7||gap(you,PR)<8},3);if(!bell)EARS.toll(1);
      tail_=[];E.road=null;walks(E,[GREEN_.farmer],2.2);walks(H,[GREEN_.hunter],2.2);walks(G,[GREEN_.digger],1.7);
      /* he doesn't come to her. He never does */
      let t=0;while(gap(you,PR)>3.5||!free_()){t+=D;if(free_()){const[x,y]=onScreen(PR.x,1,PR.z),seen=x>20&&x<cw-20&&y>60&&y<ch-40;if(seen){unaim();goal=PR;if(t>3&&!tip_)hint('Go to the priest',SHOW.drag)}else{if(tip_)done();if(t>1.2){if(!aim)goto_(...RF(PR),'the church');else keepUp()}}}yield 0}done();unaim();goal=null;
      yield*staged(function*(){SCENE.about([PR,you],.86,{dr:-.75,df:-.35});{const q=at(...RF(PR)),a=look_(...RF(PR),-23.6,-67.0),g={x:PR.x+S(a)*2.2,z:PR.z+C(a)*2.2};solid(g,.35);yield*goes(g.x,g.z,2.4,2.2)}for(const p of all()){p.eye=PR;p.face=null}PR.eye=null;PR.face=null;yield .2;
        const done_=()=>by(PR,['Be home before dark.']);
        yield*says([...by(PR,['So this is her. Alone on that road, and not a scratch.']),...by(H,['Pepper, Father.']),...by(PR,['Pepper.'])]);
        /* he smiles, and turns to the others */PR.aside=true;PR.face=look_(...RF(PR),-26.4,-68.6,.15);yield .55;
        yield*says([...by(PR,['God protected her. You see? He looks after those who don’t stray.','happy']),Object.assign(['Amen.'],{by:E,name:'Everybody',all:all()})]);PR.aside=false;PR.face=null;yield .3;
        yield*says(by(PR,['Welcome, my child. We’ve been without an apothecary for far too long.',null,[['I’m sorry about the last one',()=>[...by(PR,['So am I. More than you know.']),...done_()]],['Was he your friend?',()=>[...by(PR,['He was everybody’s friend.']),...done_()]]]]))});
      note('met');ROAD=ROAD0;walk_=false;E.eye=E.face=null;leaves(H,[on_(206),on_(190),on_(170)],2.2);leaves(G,[at(-34.6,-58.6),at(...TOWN.HOME.digger)],1.5);for(const k of['innkeeper','baker'])if(crew[k])leaves(crew[k],[on_(204),on_(188),on_(170)],1.8);PR.idle=()=>[['Be home before dark.']];PR.off={stay:true}}
    CH[1]=function*(){want=null;if(no('book'))give('book');if(!did('back'))yield*staged(return_);if(!did('met'))yield*toChurch()};

    /* ================= scene 3: the house =================
       Everything he left can be tapped: it glimmers until she has had a look at it. l:…: what she has seen.
       'kneeAsk': the farmer has asked her, at the door. 'kneeRead': she has looked it up, 'knees': they bend again */
    const LEFT={coat:{at:[-4.22,-.22,6.10],t:'The old apothecary’s coat. It still smells of tea.',k:.46},glasses:{at:[.94,2.78,-3.90],t:'The old apothecary’s glasses. He must have read right up to the last evening.',k:.50},cat:{at:[-.45,1.80,2.62],t:'The cat was here first.',k:.48},book:{at:[-3.9,2.45,1.75],t:'“Knee salve. For knees that have walked too far.”',then:'His handwriting is terrible. I like him.',k:.50},
      /* outside, next to the door */hook:{at:[-3.0,1.75,126.67],out:1,t:'Something hung here for years. A lantern, by the look of it.',k:.50}};
    let looks_=null,his=null,gl_=null,/* the two houses that are dark already, see atWindow */early_=false;
    const there_is=k=>LEFT[k].on?LEFT[k].on():sv.ch>0&&(LEFT[k].out?!room&&!(k==='hook'&&did('hung')):room&&!NAVE.in&&!up)&&!(k==='book'&&did('kneeRead'));
    function*lookAt_(k){const q=LEFT[k];if(q.act){yield*q.act();return}const [x,y,z]=q.at,p={x,z},T=1.7+q.t.length*.05;hold=true;try{SCENE.shot({x:x*.85+you.x*.15,y:y-.15,z:z*.85+you.z*.15,k:q.k,v:3.6});if(k==='cat')SND.play('cat',{at:.35,v:.7});else if(k==='book')SND.play('book.open',{v:.7});else SND.play('tap',{v:.7});
        /* what's written there is a caption, and what she makes of it is over her head */if(k==='book')say(q.t,T+.2);else MIND.think(q.t,T+.2);for(let t=0;t<T;t+=D){turnsTo(p,7);yield 0}note('l:'+k);if(q.then){if(sayT>0)sayT=.01;MIND.think(q.then,2.8);yield 2.7}if(k==='book'){give('bag');note('kneeRead');if(!BAG.has('salve')&&!did('knees')){sv.brew='salve';keep()}nudge('bagb');say('The recipe book is in your bag now.',3.4);yield .6}}finally{hold=false;SCENE.free()}}
    /* tapped. Only when nothing else is going on, and from wherever she stands */
    function touch(x,y){if(looks_||acts||!free_()||SCENE.busy||BAG.open)return false;let b=null,bd=44;for(const k in LEFT){if(!there_is(k))continue;const[a,c]=onScreen(...LEFT[k].at),d=Math.hypot(a-x,c-y);if(LEFT[k].out&&Math.hypot(LEFT[k].at[0]-you.x,LEFT[k].at[2]-you.z)>7.5)continue;if(d<bd){bd=d;b=k}}if(!b)return false;
      /* somebody stands closer to the finger */if(b!=='cat'&&HUG.at&&HUG.at(x,y))return false;looks_=lookAt_(b);return true}
    /* his things are there as long as she lives there */
    function hisStep(){const in_=room&&!NAVE.in&&sv.ch>0;if(in_&&!his)his=STAGE().batch(()=>({m:STAGE().his(),n:STAGE().nightView()}));if(his){if(his.on!==in_){his.on=in_;his.show(in_)}if(in_)his.v.n.at(DAY.glass,early_)}
      /* what she hasn't seen yet has a glint on it */
      if(!gl_){if(sv.ch<1)return;gl_={};for(const k in LEFT){const o=new THREE.Sprite(STAGE().glintM());o.renderOrder=9;o.visible=false;scene.add(o);gl_[k]=o}}
      let i=0;for(const k in LEFT){const o=gl_[k],v=there_is(k)&&!did('l:'+k)&&!acts&&!SCENE.on&&!(k==='book'&&did('kneeRead'));i++;o.visible=v;if(!v)continue;const[x,y,z]=LEFT[k].at;o.position.set(x-F.x*.30,y+.12,z-F.z*.30);o.scale.setScalar(.58+.20*S(now2*3.6+i*1.7))}}
    /* ---- what she came with. Her bag stands on the floor next to her bed, packed. After the first good week there's a cup next to it, and at the very end there's nothing left in it ----
       where: x, height over the floor, z, which way it's turned, how big */
    const BYBED={x:2.84,z:-3.90},HERS={bag:[2.82,0,-3.92,.55,1.06],mug:[3.10,0,-3.80,.9,1.06],stand:[2.84,0,-3.93,.2,1],cup:[2.99,.410,-3.83,.9,1],books:[2.75,.410,-4.01,.55,.95],frame:[2.75,.513,-4.02,.75,1],teapot:[2.77,.410,-3.80,.45,.82],empty:[2.86,.015,-3.90,.50,1]},
      hersNow=()=>sv.ch>11&&(did('pack3')||did('after'))?3:sv.ch>4||did('pack2')||sv.ch===4&&did('eve1')?2:sv.ch>2||did('kneeAsk')?1:0,HAS_=[[],['bag'],['bag','mug'],['stand','empty','cup','books','teapot','frame']];
    let hers=null,packing=false,face_=null;
    /* one of them, in its place. The bag hangs from its handle, so its floor is a bit lower */
    const thing_=n=>{const[x,y,z,a,k]=HERS[n],m=art.prop(n==='empty'?'bag':n==='cup'?'mug':n),h=n==='bag'?.400*k:n==='empty'?.400*k*.50:0;m.position.set(x,coven.TOP+y+h,z);m.rotation.y=a;m.scale.setScalar(k);if(n==='empty'){m.scale.y=k*.50;m.scale.z=k*.80}scene.add(m);STAGE().mine.push(m);return m};
    function hersSet(s){if(hers){hers.drop();hers=null}if(s){hers=STAGE().batch(()=>{const o={};for(const n of HAS_[s])o[n]=thing_(n);return o});hers.s=s}}
    function hersStep(){if(packing)return;const s=room&&!NAVE.in&&sv.ch>0?hersNow():0;if((hers?hers.s:0)!==s)hersSet(s)}
    /* where her right hand is. And from there to somewhere, or the other way around, in a small arc */
    const hand_=()=>hero.arms[0].localToWorld(new THREE.Vector3(0,-.57,.045));
    function*arcs_(m,a,b,T=.6){for(let t=0;t<T;t+=D){const u=Math.min(1,t/T),e=ease(u);m.position.set(lerp(a.x,b.x,e),lerp(a.y,b.y,e)+S(u*Math.PI)*.14,lerp(a.z,b.z,e));yield 0}m.position.copy(b)}
    /* ---- she sits on her bed, and her bag stands next to her ----
       1: the first night. 2: the evening when the whole village is in good spirits. 3: her door is open, and she stays */
    function*packs_(n){const Y=coven.TOP,W={x:3.52,z:-4.10},y=Y+.37,a=.34,shot=(o={})=>SCENE.shot({x:3.17,y:Y+.70,z:-3.98,k:cw<ch?.30:.26,v:1.5,...o});packing=true;
      const down=function*(name){/* from her hand to where it belongs */const m=hers.v[name],b=m.position.clone();DOES.set({turn:-.7,bow:.8});yield .42;const h=hand_();DOES.hold(null);m.visible=true;yield*arcs_(m,h,b,.5)};
      try{if(n===3){yield*cut(()=>{rides=null;DOES.end();goHome(3.46,-3.60,1,a);hersSet(3);hers.v.frame.visible=false;sitsOn(W,y,a);DOES.set({sit:1});DOES.hold('frame');shot({cut:1})});yield 1.6;
          /* the last thing */yield*down('frame');SND.play('bump',{v:.16,r:1.9});yield .35;DOES.set({bow:0});yield 1.2;DOES.set({turn:0});yield .2;face_='happy';yield .2;yield*thinks('I think I’ll stay.',2.8);yield .6;note('pack3');return}
        if(!hers||hers.s!==1)hersSet(1);shot();yield*goes(3.46,-3.60,2,2.4);yield*hops_(W,y,a,.42);sitsOn(W,y,a);DOES.set({sit:1});SND.play('cloth',{v:.35,r:.9});yield .6;DOES.set({turn:-.8});yield 1;
        if(n===1){yield*thinks('I won’t unpack yet. I never do.',3.1);DOES.set({turn:-.1});yield .2;face_='hurt';yield .3;yield*thinks('They always find out in the end.',3);note('pack1')}
        else{DOES.set({bow:.8});SND.play('clink',{v:.14,r:1.5});yield .5;const m=hers.v.mug||(hers.v.mug=thing_('mug')),b=m.position.clone();if(!hers.l.includes(m))hers.l.push(m);yield*arcs_(m,new THREE.Vector3(HERS.bag[0],Y+.30,HERS.bag[2]),hand_(),.45);m.visible=false;m.position.copy(b);DOES.hold('mug');DOES.set({bow:0,turn:-.15,eat:1});yield 2.4;DOES.set({eat:0});yield .3;yield*thinks('One cup. Just the cup.',2.7);yield*down('mug');SND.play('clink',{v:.42,r:1.15});DOES.set({bow:0});yield .6;note('pack2')}yield .3}
      finally{packing=false;face_=null;DOES.end();rides=null}}
    /* she sits down on the edge of her bed. c: what the camera looks at */
    function*onBed_(c){const Y=coven.TOP,W={x:3.52,z:-4.10},y=Y+.37,a=.34;SCENE.shot({x:3.17,y:Y+.70,z:-3.98,k:cw<ch?.30:.26,v:1.5,...c});yield*goes(3.46,-3.60,2,2.4);yield*hops_(W,y,a,.42);sitsOn(W,y,a);DOES.set({sit:1});SND.play('cloth',{v:.35,r:.9});yield .6}
    /* ---- after what the gravedigger told her. Fangs sits where it always sits ----
       'asked8': she has asked it */
    function*asksIt_(){const Y=coven.TOP,was=pet&&pet.kind==='imp';if(was){summon(null);settle()}const I=guests.find(o=>o.kind==='imp');note('asked8');if(!I)return;
      try{yield*onBed_({x:2.86,y:Y+.86,z:-3.96,k:cw<ch?.34:.29});DOES.set({turn:-.85});yield 1.1;yield*tells_('Were you there?',2.3);for(let t=0;t<.9;t+=D){I.sad=ease(t/.8);yield 0}I.sad=1;yield 1.5;
        yield*tells_('I’m not angry. It wasn’t your fear.',3);for(let t=0;t<.8;t+=D){I.sad=1-.75*ease(t/.7);yield 0}yield .5;DOES.set({turn:-.1});face_='hurt';yield .5;yield*thinks('One open door. That’s all it would have taken.',3.6);yield .3}
      finally{I.sad=0;face_=null;DOES.end();rides=null;if(was)summon('imp')}}
    /* ---- nobody talks to her any more ----
       She sits there, it gets light and dark and light again, and nobody knocks. 'days3' */
    function*days3_(){const Y=coven.TOP;note('days3');try{yield*onBed_({x:3.45,y:Y+1.10,z:-4.30,k:cw<ch?.36:.31});DOES.set({turn:-.25});
        for(let i=0;i<2;i++){for(const[t,s]of[[1,.75],[2,.75]]){DAY.show(t,s);yield s}for(let k=0;k<3;k++){SND.play('tap',{v:.16,r:.7,at:k*.34,gap:0})}yield .8;DAY.show(0,1.1);DOES.set({turn:i?.15:.3});SND.play('hen',{v:.14,r:1.1,at:.5});yield 1.7}
        DAY.back();face_='hurt';yield .3;yield*thinks('Three days. And nobody has knocked.',3.2)}finally{face_=null;DAY.back();DOES.end();rides=null}}
    /* ---- the last page of his recipe book. She reads it at his desk, where his glasses are. 'lastPage' ---- */
    function*lastPage_(){/* she's gone out again, or is on her way out */if(!room||NAVE.in||trip)return;const[x,y,z]=LEFT.glasses.at;note('lastPage');SCENE.shot({x:x+.05,y:y-.10,z:z+.10,k:cw<ch?.34:.29,v:1.8});if(up||you.y<coven.MID-.2){yield*cut(()=>{goHome(DESK_.x,DESK_.z,0,Math.PI);SCENE.shot({x:x+.05,y:y-.10,z:z+.10,k:cw<ch?.34:.29,cut:1})})}else yield*goes(DESK_.x,DESK_.z,2.2,4);
      for(let t=0;t<.5;t+=D){turnsTo({x,z},7);yield 0}SND.play('page',{v:.7});yield .6;SND.play('page',{v:.6,r:.92});yield .5;SCENE.shot({x:x+.02,y:y-.30,z:z+.04,k:cw<ch?.24:.20,v:1.3});say('The last page: “If somebody sends for you at night, go.”',4.6);yield 4.4;yield*thinks('And he did.',2.2);yield .5}
    const DESK_={x:1.02,z:-3.05};
    /* ---- the farmer brings her home, and asks her for something before she goes in. She doesn't come in herself ---- */
    const STEP=at(-88.75,-88.35),REST_=at(-88.35,-86.35);
    const KNEES_ASK=fa=>by(fa,['Here it is!','happy'],['Ow.','scared',[['What’s wrong with your knees?',()=>by(fa,['I haven’t run like that in forty years.'],['And I ran the wrong way.'],['Can you make something for my knees? The last one must have a recipe in there somewhere.',null,[['Sit down. I’ll make you something',()=>null],['I’ll have a look',()=>null]]])]]]);
    /* somebody points at something: one arm goes up to the side, so you can see it */
    const points_=(p,on)=>{if(!p.wear||!p.wear.pt){const w0=p.wear,q={k:0,on:0};p.wear=W=>{w0&&w0(W);q.k+=(q.on-q.k)*(1-Math.exp(-9*(D||.016)));const a_=p.o.arms[0];if(a_)a_.scale.y=1+.42*q.k;if(q.k>.01){W.lx=lerp(W.lx,-.16,q.k);W.lz=lerp(W.lz,-1.22+.05*S(now2*5),q.k);W.mood='happy'}};p.wear.pt=q}p.wear.pt.on=on?1:0};
    const KNEES_THX=()=>{BAG.add('salve',-1);note('knees');sv.brew=null;return[['What’s in it? No, don’t tell me.','scared',null,BAG.svg('salve',66)],does(['Oh! Oh, look at that! They bend!','happy'],()=>{const p=crew.farmer;if(!p)return;sits_(p,false);SND.play('cheer',{v:.6});art.spark(p.x,p.o.g.position.y+.5,p.z,0xbfe09a,8,1.8,.06);p.wave=.01}),
      ...GIFTS.story('farmer',[['Here, take my hat. It’s old, but it’s a good one.','happy']],[['If we ever meet a devil again, I won’t run. I promise.','happy']])]};
    /* she sits by the door and waits */
    function waits_(){const E=lead('farmer');if(!E.sits){put(E,REST_.x,REST_.z,look_(...RF(REST_),-90,-90,.5));E.face=E.yaw;prop('seat',REST_.x,REST_.z,E.yaw,ground(REST_.x,REST_.z));sits_(E,true)}E.idle=null;return E}
    /* what somebody needs: to where it grows, home with it, and into the pot. Everything that can be picked right now comes first, for all of these and for whoever else is waiting for something. Only when nothing is missing any more it's home to the pot. true: all of it is in her bag */
    const grows=(...l)=>{const m=Object.keys(BAG.missing([...new Set(l)])).map(i=>[i,BAG.best(i,1)[0]]).filter(q=>q[1]).sort((a,b)=>a[1].s-b[1].s)[0];return m&&[m[1].r,m[1].f,'the '+BAG.THINGS[m[0]][0].toLowerCase()]};
    const potAt=()=>[...RF(PORCH),'your pot'];
    function brews(...l){l=l.filter(k=>!BAG.has(k));if(!l.length){if(want==='pot')want=null;return true}if(!l.includes(sv.brew)){sv.brew=l[0];keep()}const g=grows(...l,...JOBS.recipes()),some_=l.some(k=>BAG.ready(k)),r=some_&&!g;want=room&&!NAVE.in&&some_&&!BAG.cooking?'pot':want==='pot'?null:want;if(!free_()||NAVE.in||room&&r)return false;
      /* the lights know the way out of the house, too */const q=g||(r?potAt():null);if(!q){if(aim&&aim[2]==='your pot')unaim();return false}if(aim&&(aim[0]!==q[0]||aim[1]!==q[1]))unaim();if(near(q[0],q[1],r?3:8))return false;if(!aim||!TRAIL.mark)goto_(...q);return false}
    /* she takes her there. cold: the page was closed in between, then the farmer waits at the door */
    function*bringsHome(){let E=crew.farmer;const cold=!E||!!E.off||room||gap(E,you)>24;
      if(cold){E=lead('farmer');put(E,STEP.x,STEP.z,way(STEP,at(-88.2,-94.1)));E.face=E.yaw;E.idle=null;sock_(E,false);DOES.carries(!room);if(no('home')&&!room)goto_(...RF(PORCH),'your new place');let t=0,w=0;const hall={x:HALL.x,z:HALL.z,o:{tall:1.7,g:{position:new THREE.Vector3(HALL.x,coven.floor(HALL.x,HALL.z,0),HALL.z),visible:true}}};while(gap(E,you)>4.4||room||!free_()){if(room){unaim();/* she's outside, and it's the farmer who has to knock */if((w-=D)<0&&free_()&&!NAVE.in){w=11;shout(hall,'Knock, knock!',1.8);MIND.think('Somebody’s at the door!',2.6)}}else if(!aim)goto_(...RF(PORCH),'your new place');else keepUp();if(!room&&near(...RF(PORCH),9)&&free_()&&!looks_){if((t+=D)>5&&!tip_){goal=E;hint('Tap her to talk',SHOW.tap(()=>({x:E.x,y:E.o.g.position.y,z:E.z,h:E.o.tall}),()=>[[E.o,()=>TALK.ask(E)]]));}}else if(tip_)done();yield 0}done();unaim()}
      else{DOES.carries(true);ROAD=ROAD0;far(E,E);far(me_,you);
        /* she turns to the lane and shows her where it goes */
        yield*staged(function*(){const q=at(-34.5,-77.5);E.eye=null;E.to=E.then=E.road=null;E.idle=null;E.face=look_(...RF(E),-34.5,-77.5,.55);SCENE.about([E,you],cw<ch?.96:.86,{dr:-.8,df:-.7,v:1.8});for(let t=0;t<1.1;t+=D){turnsTo(E,5);yield 0}points_(E,true);shout(E,'The apothecary’s just down that path.',3.2);for(let t=0;t<2.9;t+=D){turnsTo(q,t<.8?0:5);yield 0}points_(E,false);yield .25});
        walk_=true;E.face=null;E.idle=()=>[['It’s just down that path.','happy']];shout(E,'Come along!',1.6);
        yield*follow(E,296,[],()=>E.s>291&&gap(you,STEP)<5.8,3);walk_=false;E.road=null;walks(E,[RF(STEP)],2.2)}
      yield*staged(function*(){SCENE.about([E,you],.62,{dr:-.45});{const a=look_(...RF(STEP),-90.1,-88.9),g={x:STEP.x+S(a)*1.5,z:STEP.z+C(a)*1.5};solid(g,.3);yield*goes(g.x,g.z,3,6)}for(let t=0;t<2.5&&E.to;t+=D)yield 0;E.to=null;E.eye=null;E.face=null;yield .2;yield*says(KNEES_ASK(E));note('kneeAsk');DOES.carries(false);
        /* and she sits down right there */prop('seat',REST_.x,REST_.z,YAW,ground(REST_.x,REST_.z));E.to={x:REST_.x,z:REST_.z,v:1.3};for(let t=0;t<2.4&&E.to;t+=D)yield 0;E.to=null;waits_();yield .5})}
    /* ---- the first day ends with the knee salve. It's evening by the time it's done. She can sleep through that night, there's nothing she has to do ---- */
    function*firstEvening(){if(sv.day<1&&!did('bye1')){const E=crew.farmer;if(DAY.day)DAY.late();byes_.add('farmer');
        if(E&&!room){yield .9;sits_(E,false);E.face=null;E.eye=you;E.wave=1.6;shout(E,'You’ve had a long day. Get some good sleep.',3.4);yield 3.3;E.eye=null;leaves(E,[on_(286),on_(262),on_(236)],1.9);yield 2.2}else if(E){sits_(E,false);release('farmer')}note('bye1')}
      drop_('seat');if(!DAY.day||sv.day<1)yield*toBed()}
    CH[2]=function*(){want=null;ROAD=ROAD0;
      if(!did('kneeAsk')&&!did('knees'))yield*bringsHome();
      let E=null;if(!did('knees')){E=waits_();E.idle=()=>[['Ow.','scared']];DOES.carries(false)}
      /* in, to his recipe book, and then the map. The lights take her there. Everything else that he left she can look at whenever she likes */
      if(!did('kneeRead')){let t=0;want='herbs';yield*until(()=>{if(room&&!NAVE.in){if(tip_)done();unaim();if(no('home'))give('home')}else{if(!aim)goto_(...RF(PORCH),'your new place');else keepUp();if(near(...RF(PORCH),9)&&free_()){if((t+=.2)>6&&!tip_){goal={x:PORCH.x-1.8,z:PORCH.z};hint('Go in and have a look',SHOW.drag)}}else if(tip_)done()}return did('kneeRead')},()=>room?'Have a look around. The old apothecary left his recipe book open.':'',{every:12,first:1.4,t:4.4});done();want=null;while(looks_)yield 0}
      if(no('home'))give('home');
      if(!did('knees')&&!BAG.has('salve')&&sv.brew!=='salve'){sv.brew='salve';keep()}
      if(no('map')){want='map';yield .3;yield*until(()=>{if(!room&&!aim)goto_(...RF(PORCH),'your place');else if(room)unaim();return!no('map')},'There’s a map on the round table.',{every:12})}want=null;while(busy()||flies)yield .1;
      /* two things grow in the garden, and one by the lake */
      if(!did('knees')){let w=0;while(!brews('salve')){if(!did('glim')&&!room&&free_()&&BAG.round.some(n=>BAG.wants(n.k))){note('glim');say('What you can use glimmers a little. Tap it to pick it.',5)}if(room&&BAG.ready('salve')&&!BAG.cooking&&quietly()&&(w-=.2)<0){w=14;say('Put it all in the pot.',3.8)}yield .2}
        unaim();want=null;while(BAG.cooking)yield .1;/* she's been at it for so long that it's evening out there */if(DAY.day&&sv.day<1){/* she isn't going anywhere before her knees are better */byes_.add('farmer');if(room)DAY.late();else DAY.fall()}while(!free_())yield .1;if(!crew.farmer)waits_();E=crew.farmer;E.idle=null;goto_(...RF(E),'the farmer');yield*hear('farmer',KNEES_THX,{sign:'cure'});unaim();tick('salve','The farmer','Her knees bend again.');
        yield .3;yield*thinks('She won’t run next time. Everybody says that.',3)}
      yield*firstEvening()};

    /* ================= scene 4: the first patients =================
       The second day is for the seamstress and the shepherd. That night it's the Spider at the mill, then Lightning in the meadow, and the flower for his drops that only opens in the dark. On the third morning she has slept, and he counts his sheep.
       'sewAsk', 'sewTea': the seamstress has asked, and has her tea. 'mill': the Spider is itself again. 'sewThx': she has slept.
       'shepAsk': the shepherd has asked. 'cloud': Lightning is itself again. 'herd': the sheep are back at the signpost. 'drops': he has his drops. 'sheep': he has counted them.
       'window': she has seen the lights go out */
    const SPOTS_BED=BAG.SPOTS.bed,MILL_=[-46,81],MEADOW=[130.4,48.8],SIGN_=[120,68.4],DOOR_=()=>{const d=NAVE.ROOMS.sew.door;return[d.r,d.f]};
    const SEW_ASK=()=>{const tea=['I’ll make you a tea',()=>null];return[['Don’t mind the candles. I like it bright.'],['I haven’t slept since the mill stopped. I was up there to bring the new flour sacks.'],['There was something in the dark. It had so many eyes. And all of them were looking at me.','scared',[['What did you do?',()=>[['I ran. And I can still feel it looking at me. Every night.','scared',[tea]]]],tea]]]};
    const SEW_THX=()=>{note('scarf');const end=()=>GIFTS.story('seamstress',[['And the mill’s turning! What a morning. Here, I’ve made you a scarf.','happy']],null);return[['Eleven hours! I slept for eleven hours! What was in that tea?','happy',[['Mostly chamomile',end],['It’s an old recipe',end]]]]};
    const SHEP_ASK=()=>{const help=['I’ll make you something for your hands',()=>null];return[['Don’t mind the milk. It’s my hands. They just shake like that.','scared'],['They’ve done it since the storm. It was on the ground, you know. It ran after us!','scared'],['I’ve lost all nine of my sheep. I ran. They ran. We ran in different directions.','scared',[help,['Where did you see the storm last?',()=>[['In the meadow. Don’t go there!','scared',[['Of course not',()=>null]]]]]]]]};
    const HANDS_=()=>[['Look! My hands! They’ve stopped!','happy'],...GIFTS.story('shepherd',[['Those are good drops. Here, a coat for you. Every sheep gave a little.','happy']])];
    /* ten of them, if Lightning is still there. Nine, and he's a little disappointed, if it's hers now */
    const COUNT_=ten=>ten?[['One … two … stand still! … nine, ten. All there!','happy',[['Didn’t you say nine?',()=>[['Nine, ten. They never stand still.','happy'],...HANDS_()]],['All there',HANDS_]]]]:[['One … two … stand still! … eight, nine. All there.'],...HANDS_()];
    /* the next morning. He has found them, and tries to count */
    const MORNING_=ten=>did('drops')?COUNT_(ten):[['I keep losing count. My hands won’t stop shaking.','scared',[['Here, for your hands',()=>{BAG.add('drops',-1);note('drops');return COUNT_(ten)}]],BAG.svg('drops',66)]];
    /* the night flower: it only opens in the dark. Two of these, and two of what grows by day */
    const herd_=()=>did('herd')||did('sheep'),hasDrops=()=>did('drops')||BAG.has('drops');

    /* ---- the seamstress ---- */
    let tailor=null;
    const sewIn=()=>{const C_=NAVE.C,p=STAGE().inn('seamstress',.95,-.35,Math.PI*.10,'scared',C_.y);p.nave=p.still=true;p.act='sew';cast.push(p);return tailor=p};
    /* she's in there as long as somebody is there to see it */
    const sewStep=()=>{if(tailor&&!(NAVE.in&&NAVE.kind==='sew')){dismiss(tailor);tailor=null}};
    /* may she go in there. It's only open while the seamstress can't sleep */
    const opens=k=>{if(k==='sew'){if(sv.ch===3&&!did('sewTea')&&DAY.day)return true;if(sayT<=0)say(DAY.day?'Nobody’s home.':'It’s closed.',2.2);SND.play('log',{gap:1.2,r:.85})}return k==='inn'&&DAY.day&&(sv.ch===8&&!did('line')||(sv.ch===8||sv.ch===9)&&!did('ribAsk'))};
    /* she walks over to her and they talk */
    function*inHere(l){while(trip)yield 0;const p=tailor;if(!p)return false;p.tell=l;TALK.forget(p);yield .7;for(let w=0;NAVE.in&&tailor===p;){if(TALK.with(p)){while(TALK.on())yield 0;if(TALK.heard(p)){p.tell=null;return true}TALK.forget(p);w=3}else if((w-=D)<0&&free_()&&gap(p,you)<5){w=.5;TALK.ask(p)}yield 0}return false}
    /* over to their own door and in, and there they stay. As soon as nobody can see them anymore they've arrived, too */
    function*goesIn_(p,[r,f],v=2.3){const k=p.kind,d=at(r,f);p.idle=p.tell=p.face=p.eye=null;p.then=[...(TRAIL.around(p.x,p.z,d.x,d.z)||[]).map(([x,z])=>({x,z,v})),{x:d.x,z:d.z,v}];p.to=p.then.shift();
      for(let t=0;t<22&&crew[k]===p&&!room&&gap(p,d)>.75&&!(unseen(p)&&gap(p,you)>15);t+=D)yield 0;if(crew[k]===p){p.to=p.then=null;if(!room&&gap(p,you)<26)SND.play('door',{x:p.x,z:p.z,v:.5,r:1.1});gone.add(k);release(k)}}
    const SEW_CALL=()=>[['You’re the new apothecary?',null,[['I am',()=>[['Could you come inside for a minute? I can’t talk about it out here.','scared'],['They’d say I’ve strayed.','scared']]]]]];
    /* ---- her fear ----
       It comes off her while she's talking about it, and goes out through the window. She doesn't notice. And outside you can see where it's going: over the roofs and up the hill, to the mill */
    function*fearOut_(p){const C_=NAVE.C,y=C_.y,T=3.9,a=[p.x-.10,y+1.10,p.z-.06],b=[p.x-.15,y+2.25,p.z-.45],c=[-.34,y+1.72,C_.wz+.20],
        W_=WSP(3,(i,t)=>{const u=(t-i*.26)/(T-.6);if(u<0||u>1)return null;const e=ease(u),q=[0,1,2].map(n=>(1-e)*(1-e)*a[n]+2*(1-e)*e*b[n]+e*e*c[n]),w=t*3.1+i*2.1,r=(.09+.05*i)*S(u*Math.PI);return[q[0]+S(w)*r,q[1]+C(w*1.3)*r*.8,q[2]+C(w)*r]},.10),to={x:b[0],z:b[2]};
      SCENE.shot({x:.28,y:y+1.02,z:-1.10,k:cw<ch?.56:.46,v:1.8});yield .5;SND.play('wisp',{v:.5,r:.58});SND.play('wind',{v:.18,r:.8,at:.3});
      try{for(let t=0;t<T;t+=D){W_.step(t,D);if(t>.8){const k=Math.min(1,(t-.8)/2.2);to.x=lerp(b[0],c[0],k);to.z=lerp(b[2],c[2],k);turnsTo(to,4)}yield 0}}finally{W_.off()}yield .5}
    function*fearUp_(){const[r,f]=DOOR_(),h=at(r+1.2,f+1.2),m=MILL.hub,y0=ground(h.x,h.z)+3.1,y1=ground(m.x,m.z)+2.6,T=7.4,
        pos=u=>{const e=u*u*u*(u*(u*6-15)+10)*.45+u*.55,w=S(u*Math.PI);return{x:lerp(h.x,m.x,e)+RT.x*S(u*8)*1.5*w,y:lerp(y0,y1,e)+4.2*w,z:lerp(h.z,m.z,e)+RT.z*S(u*8)*1.5*w}},
        c={...pos(0),up:.6},W_=WSP(3,(i,t)=>{const u=(t-.25-i*.10)/T;if(u<0||u>1)return null;const q=pos(u),w=t*2.6+i*2.1,r=.20+.14*i;return[q.x+S(w)*r,q.y+C(w*1.3)*r*.7,q.z+C(w)*r]},.055);
      SCENE.about(c,cw<ch?.74:.62,{v:2.1});MILL.s.far=true;SND.play('wisp',{v:.5,r:.55});SND.play('wind',{v:.35,r:.75,at:.2});let n=0;
      try{for(let t=0;t<T+.5;t+=D){/* the camera is always a bit behind, so what it looks at is a bit ahead */Object.assign(c,pos(Math.min(1,(t+.22)/T)));const s=t<1.3?0:t<T-1.9?1:2;if(s!==n){n=s;SCENE.about(c,(s===1?1.12:.84)*(cw<ch?1:.84),{v:2.1})}W_.step(t,D);turnsTo(m,4);yield 0}}finally{W_.off()}
      SND.play('creak',{v:.45,r:.6});yield 1.7;SCENE.about(you,.56,{v:2.4});yield 1.1;MILL.s.far=false;yield*thinks('And that’s where her fear is going.',3)}
    function*fearSeen_(){/* as soon as she's out of the door */while(NAVE.in||room||trip){if(DAY.night||did('sewTea'))break;yield 0}const[r,f]=DOOR_();if(DAY.day&&!NAVE.in&&!room&&!trip&&near(r,f,14))yield*staged(fearUp_);note('sewUp')}
    function*seamstress(){if(did('sewThx'))return;if(!did('mill'))gone.add('seamstress');
      enters=k=>{if(k==='sew'){sewIn();unaim()}};
      /* she comes out to her in the village. Nobody else should hear what it's about */
      if(!did('sewAsk')&&!did('sewCall')){while(!DAY.day)yield .3;/* one after the other */while(!did('hat')&&(did('pointy')||sv.look.hat==='witch')&&!room&&near(0,0,46))yield .3;gone.delete('seamstress');const p=yield*comesUp_('seamstress',SEW_CALL(),'Excuse me!',[-14.2,14.6]);note('sewCall');yield*goesIn_(p,DOOR_())}
      while(!did('sewAsk')){if(NAVE.in&&NAVE.kind==='sew'&&tailor&&!did('sewAsk')){if(yield*inHere(SEW_ASK())){note('sewAsk');const p=tailor;yield .2;if(p&&NAVE.in)yield*staged(()=>fearOut_(p));yield*until_((function*(){yield*thinks('A tea will help her for one night.',2.7);yield*thinks('But whatever she saw is still up at the mill.',4)})(),()=>!NAVE.in&&!trip&&!room)}}yield .1}
      if(!did('sewUp')&&!did('sewTea')&&DAY.day)yield*fearSeen_();
      while(!did('sewTea')){if(NAVE.in&&NAVE.kind==='sew'&&tailor&&BAG.has('tea')&&DAY.day){const ok=yield*inHere([['Oh, that smells wonderful. Thank you!','happy',null,BAG.svg('tea',66)],['Go straight home. Promise me.',null,[['I promise',()=>null]]]]);if(ok){BAG.add('tea',-1);note('sewTea');tailor.act='stand';tick('tea','The seamstress','She has her tea.');yield .3;yield*thinks('I won’t go straight home. I’ll go up to the mill.',3.4);yield*thinks('And I promised. I’m a terrible person.',2.3)}}yield .1}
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
        if(!told_&&DAY.night&&!room&&!no('night')&&quietly()&&near(...RF(PORCH),60)){told_=true;say('Nobody in the village may see you cast. If somebody’s close, get away from them first.',5.2)}
        if(room||trip){yield .2;continue}
        const n=near(...MILL_,7.5)&&TOWN.tools.sight(you.x,you.z,at(...MILL_).x,at(...MILL_).z,.2);
        if(n&&DAY.night&&free_()&&!alive(spider)){if(!did('eyes')){yield*staged(eyes_);note('eyes')}else{spider=devil('spider',-48.2,82,{fear:1,wakes:60,hp:270});spider.mill=1;wake(spider.d)}}
        if(alive(spider)||spider&&kept_(spider)){if(me.down){drop_h(spider);spider=null;yield .5;continue}hot(spider);if(alive(spider)&&MILL.state()===2&&MILL.mine(spider.d)&&free_())yield*staged(cleans_);if(MILL.state()>3){yield .2;break}}
        yield .2}
      note('mill');if(aim&&aim[2]==='the mill')unaim();tick('web','The mill','The wheel is turning again.',1);while(!free_()&&!room)yield .2;yield .3}
    /* she stays where she is and watches it clean up. And then it has a look at her sleeve */
    function*cleans_(){const d=spider.d,p=d.g.position,q=at(-46.5,80.0);sewn_=0;if(gap(you,q)<9&&TOWN.tools.sight(you.x,you.z,q.x,q.z,.2)&&gap(you,MILL.LAIR)>5)yield*goes(q.x,q.z,2.6,3);SCENE.shot({x:MILL.hub.x+RT.x*1.1,z:MILL.hub.z+RT.z*1.1,y:1.9,k:.95,v:1.5});
      for(let t=0;t<16&&sewn_<.5&&MILL.mine(d);t+=D){turnsTo(MILL.hub,4);yield 0}yield 1.6;SCENE.about(you,.56,{v:2});/* she has only just noticed it herself */yield*thinks('My sleeve’s torn. That must have been the wheel.',3);for(let t=0;t<14&&sewn_<2&&MILL.mine(d);t+=D){turnsTo(p,5);if(sewn_===1)SCENE.about([you,d],.52,{v:2});yield 0}
      yield .5;yield*tells_('Oh. Thank you.',2.4)}
    function*eyes_(){const{x,z}=MILL.hub,y=3.75;/* right at the wheel */SCENE.shot({x:x+RT.x*.7,z:z+RT.z*.7,y:2.5,k:.90,v:1.5});SND.play('creak',{x,z,far:40,v:.9,r:.62});yield 1.5;
      const E=put_('eyes',()=>EYES_.map(([a,b,s])=>{const X=x+RT.x*(a*1.5+.5)-F.x*1.15,Z=z+RT.z*(a*1.5+.5)-F.z*1.15;return[STAGE().eye(X,y+b*1.5,Z,s*1.9),s*1.9]})).v,set=(i,v)=>{const[m,k]=E[i];m.material.opacity=v;m.scale.set(k,k*Math.max(.08,v),1)};
      SND.play('creak',{x,z,far:40,v:.7,r:.5,at:.4});SND.play('spider.hurt',{x,z,far:40,v:.30,r:.80,at:1.3,gap:0});SND.play('spider.hurt',{x,z,far:40,v:.22,r:.72,at:2.6,gap:0});
      const on=[0,3,1,2,5,6,4,7],T_=3.1;for(let t=0;t<T_;t+=D){turnsTo({x,z},5);on.forEach((i,n)=>{const u=(t-n*.23)/.14,b=(t-1.9-n*.12)/.09;set(i,lim(u,0,1)*(b>0&&b<2?A(b-1):1))});yield 0}
      MIND.speak('That’s her fear. It’s all over you.',3.4);yield 2.9;for(let t=0;t<.35;t+=D){on.forEach(i=>set(i,1-lim(t/.3,0,1)));yield 0}drop('eyes');
      /* and down it comes */
      const h=spider=devil('spider',...RF(MILL.hub),{fear:1,wakes:0,hp:270}),d=h.d,p=d.g.position;SCENE.about(d,.88,{dr:.7,v:2.8});h.mill=1;d.yaw=way(p,you);h.x=MILL.LAIR.x;h.z=MILL.LAIR.z;d.home={x:MILL.LAIR.x,z:MILL.LAIR.z};SND.play('creak',{x,z,far:40,v:1.1,r:.8});SND.play('spider.mad',{x,z,far:40,v:.8,at:.35});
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
          if(!did('shepAsk')){let c_=0;/* he has his hands full, so he can only call */yield*hear('shepherd',SHEP_ASK,{also(){if((c_-=.1)<0&&!room&&gap(E,you)<17&&!unseen(E)&&quietly()&&!asks__){c_=14;note('shepCall');E.wave=0;shout(E,'Apothecary! Over here! … Ah, now there’s milk in my boots!',2.8);QUEST.to('The shepherd')}}});note('shepAsk');yield .2}
          E.idle=()=>[['They’re still shaking. There’s more milk on my boots than in my cup.','scared']];while(DAY.day)yield .3;
          /* it's getting dark, and he goes in */
          const p=crew.shepherd;if(p===E){noMilk();p.idle=null;if(!room&&!trip&&gap(p,you)<22&&!unseen(p)){while(!free_()&&!room)yield .1;p.face=null;p.wave=1.5;shout(p,BYES_.shepherd,2.8);yield 1.5;const d=at(...TOWN.HOME.shepherd);p.to={x:d.x,z:d.z,v:1.7};for(let t=0;t<6&&crew.shepherd===p&&p.to&&gap(p,d)>.7;t+=D)yield 0;p.to=null;if(!room)SND.play('door',{x:p.x,z:p.z,v:.5,r:1.12})}
            if(crew.shepherd===p)release('shepherd');left_.add('shepherd')}}
        gone.add('shepherd');yield*meadow()}
      yield*counts()}
    /* ---- the second day is over once the seamstress has her tea, he has told her what's wrong, and she has picked what grows by day for his drops. That's enough for one day, nobody else comes. (A game from before that had a night for each of them) ---- */
    function*secondDay(){while(!(did('mill')&&herd_())){yield .5;if(!DAY.day)continue;plan_(did('sewThx')||did('sheep')?1:0,false,false);if((did('mill')?did('sewThx'):did('sewTea'))&&(herd_()?did('sheep'):second()&&(hasDrops()||BAG.has('skullcap',2)))&&!people_()&&free_()){yield 1;if(free_())DAY.fall()}}}
    /* ---- the meadow, that night ----
       They've run off in three directions. Three of them are by the stones, three are in the bushes on the other side, and three are with what ran after them: two Lightnings, and they won't let them go. You can hear where they are. Whoever she finds comes along with her, and at the end all nine and one of the Lightnings walk home behind her: into the pen on the far farm.
       'flk0', 'flk1', 'flk2': she has found those three. 'cloud': the two of them are themselves again. 'herd': they're home */
    const PEN_={r:172.8,f:3.4},pen_=(u,v)=>[PEN_.r+(u+v)*.70711,PEN_.f+(v-u)*.70711],GATE_=pen_(0,-3.6),PENOUT_=pen_(0,-5.6),FOLDS=[[102.6,78.6],[147.4,84.4],MEADOW],
      SPOT_=[[-2.7,-1.5],[-1.0,-1.9],[.9,-1.9],[2.7,-1.4],[-3.0,.3],[-1.2,0],[.6,.1],[2.7,.5],[-1.5,1.8]].map(q=>at(...pen_(...q))),WARM_=at(...pen_(.5,1.9));
    /* how many are with her, and where the lights should go */let flk_=null;const found_=()=>[0,1,2].filter(i=>did('flk'+i)).length*3;
    function*meadow(){const L=sheep_||(loses(),sheep_),C_=FOLDS.map(q=>at(...q)),C0=C_[2],SIG=at(...SIGN_),trio=g=>L.slice(g*3,g*3+3),line=[];let late=0,wait_=0,set_=false,S_=[],h=null,calm=0,bleat=2,fled=false;while(!DAY.night)yield .3;
      /* they stand close together, and look around */
      const stands=(g,f)=>trio(g).forEach((b,i)=>{const a=YAW+i*2.1+g,q={x:C_[g].x+S(a)*.95,z:C_[g].z+C(a)*.95};b.tame=true;b.goal=null;b.x=q.x;b.z=q.z;b.yaw=f?a:YAW+(i-1)*1.1;b.to=null;b.gen=b.own=(function*(){for(;;){b.to=null;yield 1.2+dice()*2.6;b.lookT=(dice()-.5)*1.6;b.flick=1}})();b.wait=0}),
        off_=g=>{for(const b of trio(g))b.x=b.z=1e4};
      /* two of them, round and round */
      const storms=()=>{S_=[0,1].map(i=>{const a=i*3.1416,h=devil('storm',...RF({x:C0.x+S(a)*3.5,z:C0.z+C(a)*3.5}),{fear:1,hp:235,wakes:0}),d=h.d;h.keeps_=true;d.home={x:C0.x,z:C0.z};WILD.start(d,(function*(){for(;;){const t=now2*1.15+i*3.1416+.5;WILD.do.send(d,C0.x+S(t)*3.5,C0.z+C(t)*3.5,4.2,.1);yield 0}})(),4);return h})};
      const quits=()=>{for(const h of S_)if(alive(h))drop_h(h);S_=[]},wakes_=()=>S_.forEach((h,i)=>{h.sees=60;wake(h.d);h.d.wait=.9+i*1.1});
      const jumpTo=p=>{let b=null,bs=-1e9;for(let i=0;i<24;i++){const a=i*.2618;for(let l=7;l<15;l+=1){const q={x:you.x+S(a)*l,z:you.z+C(a)*l},t={...q};if(!unseen(q)||art.waterAt(q.x,q.z)<.6)continue;solid(t,.4);if(gap(t,q)>.03)continue;const s=-l-gap(q,p)*.2;if(s>bs){bs=s;b=q}break}}return b};
      const join=b=>{line.push(b);b.tame=true;b.goal=null;b.gen=b.own=(function*(){let t=0,x=b.x,z=b.z;yield line.length*.12;for(;;){const q=b.goal?{...b.goal,l:gap(b,b.goal)}:follows(b,1.25+line.indexOf(b)*.72);if(q.l>(b.goal?.15:.35))b.to={x:q.x,z:q.z,v:lim(q.l*1.6,.6,6.4),near:.12};else b.to=null;if((t+=.12)>1.4){b.jam=q.l>2.5&&Math.hypot(b.x-x,b.z-z)<.5;x=b.x;z=b.z;t=0}yield .12}})();b.wait=0};
      const finds=g=>{note('flk'+g);SND.play('sheep',{i:g,x:C_[g].x,z:C_[g].z,v:.9});trio(g).forEach((b,i)=>{b.nodT=.5;join(b);float(b.x,b.z,1.25,'♥','#ff9ab8')});float(you.x,you.z,2.25,found_()+' of 9','#fff3c8');calm=0};
      /* away from whatever is going on there, and they watch from over there */
      const flee=v=>{if(fled===v)return;fled=v;const a=way(C0,you);line.forEach((b,i)=>{b.goal=v?{x:C0.x+S(a+(i-4)*.09)*(13.5+i%3),z:C0.z+C(a+(i-4)*.09)*(13.5+i%3)}:null})};
      const trots=()=>{h.joined=true;const d=h.d;WILD.start(d,(function*(){const m=d.mind,p=d.g.position;yield .6;for(;;){const q=h.goal?{x:h.goal.x,z:h.goal.z,l:gap(p,h.goal)}:follows(p,1.25+line.length*.72+.5);if(!h.goal&&gap(p,you)>18){const u=jumpTo(p);if(u){p.x=u.x;p.z=u.z}}if(q.l>.5)WILD.do.send(d,q.x,q.z,lim(q.l*1.7,.7,7),.3);else{m.go=null;if(h.goal)m.aim=YAW-.25}yield 0}})(),4)};
      /* the ones she had already found, if it was closed in between */
      for(let g=0;g<3;g++)if(did('flk'+g))trio(g).forEach((b,i)=>{b.x=you.x-1.5-i*.8;b.z=you.z+1.5+g;join(b)});
      if(did('cloud')&&!did('herd')){h=devil('storm',...RF({x:you.x-2,z:you.z+2}));h.friend=true;h.keeps_=true}
      for(;;){yield 0;if(!DAY.night)continue;const far=room||trip?1e9:gap(SIG,you);treads();
        /* whoever hasn't been found yet is there as soon as she's close to the meadow */
        if(!set_&&far<66){set_=true;for(let g=0;g<3;g++)if(!did('flk'+g))stands(g,g===2);if(!did('cloud'))storms()}
        if(set_&&far>84){set_=false;for(let g=0;g<3;g++)if(!did('flk'+g))off_(g);quits()}
        if(room||me.down)late=.9;else if((late-=D)<=0){late=.3;for(const b of line)if(!b.goal&&(b.jam&&gap(b,you)>6||gap(b,you)>18)){const q=jumpTo(b);if(q){b.x=q.x;b.z=q.z;b.to=null;b.jam=false}}}
        for(const b of[...line,...(set_?L:[])])if(b.own&&b.gen!==b.own){b.gen=b.own;b.wait=Math.min(b.wait,.1)}
        const left=[0,1,2].filter(g=>!did('flk'+g));along_=line.length>0&&far<1e8;
        /* you can hear them. And if that doesn't help, the lights know where they are */
        if(left.length&&set_){const g=left.sort((a,b)=>gap(C_[a],you)-gap(C_[b],you))[0],q=C_[g];if((bleat-=D)<0){bleat=3.4+dice()*2.4;SND.play('sheep',{i:dice()*3|0,x:q.x,z:q.z,far:58,v:1.1});if(gap(q,you)<24){const b=trio(g)[dice()*3|0];float(b.x,b.z,1.2,'Baa!','#fff3dc')}}calm+=D;flk_=far>44?[...SIGN_,'the meadow']:calm>10?[...FOLDS[g],'the sheep']:null}else if(left.length)flk_=[...SIGN_,'the meadow'];
        /* the third group only once the two of them have calmed down. If it was closed right after that they're still standing there */for(const g of left)if((g<2||did('cloud'))&&set_&&gap(C_[g],you)<5.4&&free_()){if(g===2&&!did('sniff'))yield*sniffs(h&&alive(h)&&gap(h.d.g.position,you)<12?h:null);finds(g)}
        /* ---- the two of them ---- */
        if(!did('cloud')&&S_.length){const live=S_.filter(alive);
          if(me.down||room){quits();fled=true;flee(false);if(!me.down)stands(2,true);set_=false;yield .5;continue}
          if(gap(C0,you)<17)flee(true);
          if(!did('ring9')&&gap(C0,you)<13&&free_()){unaim();yield*staged(function*(){SCENE.at(...RF(C0),cw<ch?.84:.7,{v:1.8});SND.play('sheep',{i:1,x:C0.x,z:C0.z,far:30});for(let t=0,n=0;t<2.9;t+=D){turnsTo(C0,5);if((n-=D)<0){n=.4;const p=live[dice()*live.length|0].d.g.position;for(let i=0;i<3;i++)art.spark(p.x+(dice()-.5)*.8,p.y+.7+dice()*.5,p.z+(dice()-.5)*.8,[0xfff3a0,0xbfe3ff][i%2],1,2.2,.06);SND.play('storm.mad',{x:p.x,z:p.z,far:30,v:.35,gap:.9})}yield 0}
              MIND.speak('You don’t want to hurt the sheep. You want to come along.',4);yield 3.3});note('ring9');wakes_();
            /* now they can get away */trio(2).forEach((b,i)=>{const a=way(you,C0)+(i-1)*.35,q={x:C0.x+S(a)*9.5,z:C0.z+C(a)*9.5};b.gen=b.own=(function*(){b.to={x:q.x,z:q.z,v:4.8,near:.4};for(;;){yield .4;b.lookT=lim(wrap(way(b,C0)-b.yaw),-1,1)}})();b.wait=0})}
          else if(did('ring9')&&live.some(h=>h.sees!==60)&&gap(C0,you)<13)wakes_();
          for(const h of live)if(h.sees===60)hot(h);
          if(S_.every(h=>!alive(h)||tamed(h))){note('cloud');flee(false);h=S_.filter(alive).sort((a,b)=>gap(a.d.g.position,trio(2)[0])-gap(b.d.g.position,trio(2)[0]))[0]||null;yield*sniffs(h);finds(2);
            /* one of them comes along with the sheep. The other one stays where it is */
            const o=S_.find(q=>q!==h&&alive(q));if(o){o.keeps_=true;fades(o)}S_=[];continue}}
        if(h&&h.joined&&(!tamed(h)||h.d.mind.busy<3&&!HUG.with(h.d)))h.joined=false;if(h&&!h.joined&&tamed(h)&&!h.d.bye&&!HUG.with(h.d)&&h.d.mind.busy<3&&(h.goal||did('sniff')))trots();
        if(left.length)continue;
        /* ---- home ---- */
        flk_=[...PENOUT_,'the pen'];if(near(...GATE_,7.5)&&free_()&&(line.every(b=>gap(b,you)<14)||(wait_+=D)>5))break}
      unaim();const ten=tamed(h)&&gap(h.d.g.position,you)<26,IN=at(...pen_(0,-1.7)),G0=at(...GATE_);
      yield*staged(function*(){SCENE.at(PEN_.r-.9,PEN_.f-1.1,cw<ch?.98:.80,{v:1.8});line.forEach(b=>{b.goal={x:b.x,z:b.z}});const q=at(...pen_(2.5,-5.1));yield*goes(q.x,q.z,2.6,3);
        /* one after the other through the gate */const l=[...line].sort((a,b)=>gap(a,G0)-gap(b,G0)),way_=l.map((b,i)=>[G0,IN,SPOT_[i]]);if(ten)h.goal={x:h.d.g.position.x,z:h.d.g.position.z};
        for(let t=0,i=0,w=0,hw=0;t<17;t+=D){if((w-=D)<=0&&i<l.length){w=.42;l[i].goal=way_[i].shift();i++}l.forEach((b,j)=>{if(j<i&&way_[j].length&&gap(b,b.goal)<.75)b.goal=way_[j].shift()});
          if(ten&&i>=l.length&&hw<3&&(!hw||gap(h.d.g.position,h.goal)<.9))h.goal=[G0,IN,WARM_][hw++];turnsTo(l[Math.min(i,l.length-1)],5);if(l.every((b,j)=>!way_[j].length&&gap(b,SPOT_[j])<.8)&&(!ten||hw>2))break;yield 0}
        l.forEach((b,i)=>{if(gap(b,SPOT_[i])>1.2){b.x=SPOT_[i].x;b.z=SPOT_[i].z}b.goal=SPOT_[i]});yield .5;if(ten)WILD.mark(h.d,'note');for(const b of l)if(dice()<.7){b.to=null;b.lieT=1}yield*tells_('Stay right here. The shepherd will find you in the morning.',3.2)});
      cloud=h;flk_=null;along_=false;note('herd');tick('sheep','The meadow','All nine of them are home, in the pen at the farm.',1);yield .2;
      /* it's fluffy. One of them has a sniff, gets a shock, and stays anyway */
      function*sniffs(h){if(!alive(h)||did('sniff')){note('sniff');return}while(!free_()&&!room)yield .1;if(room||!alive(h))return;const T3=trio(2),comesTo=(b,q,v,n)=>{b.tame=true;b.gen=b.own=(function*(){b.to={x:q.x,z:q.z,v,near:n};for(let t=0;b.to&&t<6;t+=.1)yield .1;b.to=null;for(;;)yield .5})();b.wait=0};
        yield*staged(function*(){const d=h.d,p=d.g.position,b=[...T3].sort((a,c)=>gap(a,p)-gap(c,p))[0];WILD.start(d,(function*(){const m=d.mind;m.go=null;for(;;){m.aim=way(p,b);yield .1}})(),5);SCENE.at(...RF(p),.52,{v:2});const a=way(p,b),q={x:p.x+S(a)*(d.r+.62),z:p.z+C(a)*(d.r+.62)};comesTo(b,q,2.8,.15);T3.forEach((o,i)=>{if(o!==b){const c=a+(i-1)*.7;comesTo(o,{x:p.x+S(c)*(3+i%2),z:p.z+C(c)*(3+i%2)},2.4,.3)}});
          for(let t=0;t<4.5&&gap(b,q)>.5;t+=D)yield 0;b.yaw=way(b,p);b.nodT=.9;yield .8;SND.play('shock',{x:p.x,z:p.z,v:.55,r:1.5});for(let i=0;i<8;i++)art.spark((b.x+p.x)/2,p.y+.6,(b.z+p.z)/2,[0xfff3a0,0xffffff,0xbfe3ff][i%3],1,2.8,.06);b.nodT=0;b.flick=1;const x=b.x,z=b.z;for(let t=0;t<.3;t+=D){b.x=x+S(a)*.35*S(t/.3*1.57);b.z=z+C(a)*.35*S(t/.3*1.57);yield 0}SND.play('sheep',{i:2,x:b.x,z:b.z,v:.8});yield .7;comesTo(b,q,1.4,.1);yield 1;b.nodT=.5;WILD.mark(d,'heart');yield 1.1;b.nodT=0});note('sniff')}}
    /* ---- the third morning. They're where she left them, even if the page was closed in between ---- */
    function*counts(){while(!DAY.day)yield .4;const L=sheep_||(loses(),sheep_);
      const puts_=()=>L.forEach((b,i)=>{const q=SPOT_[i];b.tame=true;b.goal=null;b.lieT=i%4===1?1:0;b.x=q.x;b.z=q.z;b.yaw=YAW+(i%3-1)*.9;b.to=null;b.gen=b.own=(function*(){for(;;){b.to=null;yield 1.5+dice()*3;b.lookT=(dice()-.5)*1.4;b.flick=1}})();b.wait=0});puts_();
      let h=alive(cloud)?cloud:null;if(!h&&!owns('storm')){h=cloud=devil('storm',...RF(WARM_));h.friend=true;h.keeps_=true}if(h){const d=h.d,p=d.g.position;h.goal=null;h.joined=false;h.keeps_=true;p.set(WARM_.x,ground(WARM_.x,WARM_.z),WARM_.z);d.home={x:p.x,z:p.z};WILD.start(d,(function*(){for(;;){d.mind.go=null;d.mind.aim=YAW-.25;yield 1}})(),4)}
      gone.delete('shepherd');const S_=lead('shepherd');{/* next to the gate, and he counts them over the fence */const q=at(...pen_(-2.5,-4.5));put(S_,q.x,q.z,look_(...RF(q),PEN_.r+1.4,PEN_.f-.6,.25));S_.face=S_.yaw;S_.eye=L[0]}S_.idle=()=>[['One … two … stand still!']];
      let c=.6,n=0;for(;;){if(!hasDrops())brews('drops');else{if(want==='pot')want=null;if(aim&&aim[2]!=='the shepherd')unaim();if(!aim)goto_(...PENOUT_,'the shepherd');else keepUp()}if(!room&&gap(S_,you)<14){S_.eye=L[n%9];if((c-=D)<0&&!sh&&free_()){c=6;n++;shout(S_,'One … two … stand still!',2.6)}}else c=Math.min(c,.6);if(hasDrops()&&!room&&gap(S_,you)<4.8&&free_())break;yield 0}
      unaim();hush_();S_.eye=null;S_.face=null;S_.idle=null;const ten=tamed(h);if(ten&&h.d&&!trip)WILD.mark(h.d,'note');
      yield*talkTo(S_,MORNING_(ten));
      note('coat','sheep');tick('drops','The shepherd','His hands have stopped shaking.');for(const b of L){b.to=null;b.lieT=0}grazes();if(alive(h)){h.keeps_=false;h.d.home={x:h.d.g.position.x,z:h.d.g.position.z};WILD.start(h.d,(function*(){for(;;){h.d.mind.go=null;yield 1}})(),1);fades(h)}cloud=null;fearT=0;S_.idle=()=>ten?[['Ten! … Or nine. I don’t care. They’re all there!','happy']]:[['All there. Every one of them.','happy']];if(crew.shepherd===S_)S_.off={stay:true};yield 1.5}

    /* ---- from the evening until the next morning ----
       Once the day's list is done it gets dark. She can go home, or she stays out there. Once everything that had to be done that night is done as well she can go to bed. She sleeps, and it gets light again */
    let sleep_=false;
    /* is there nothing left for tonight */
    /* what else has to be done tonight, in the chapters after this one: true as long as it isn't */const DUE_={};
    const fright_=()=>{const q=WORRY.now();return!!q&&q.st===1&&!WORRY.byDay?q:null},late_=()=>DAY.night&&(sv.ch<3||sv.ch===3?!(did('sewTea')&&!did('mill'))&&!(second()&&!(herd_()&&hasDrops())):sv.ch>3&&!fright_()&&!(DUE_[sv.ch]&&DUE_[sv.ch]()));
    function*sunset_(){SCENE.shot({x:3.05,y:coven.TOP+1.75,z:-4.75,k:cw<ch?.38:.34,v:2.1});yield 1.5;DAY.sets(4.2);EARS.dusk&&EARS.dusk();yield 4.9;if(sv.ch>2&&!did('dark1')){note('dark1');yield*thinks('They’re all inside. Now nobody will see me.',3.2)}}
    /* in the evening of some days there's something she has to hear about first. sv.ch: () => is it still not dark yet */const STAY_={};
    /* how many of them are still out there, close enough to see her */const outs=()=>TOWN.folk.some(p=>!p.inside&&p.x<9e3&&!p.led&&!TOWN.absent(p)&&gap(p,you)<46);
    function*falls_(){DAY.falls(7);EARS.dusk&&EARS.dusk();yield 3.6;if(sv.ch>2&&!did('dark1')){note('dark1');yield*thinks('They’re all inside. Now nobody will see me.',3.2)}}
    function*toBed(){while(DAY.day)yield .3;
      for(let told_=0,t=0,in_=0;DAY.dusk;){if(want)want=null;yield .1;if(STAY_[sv.ch]&&STAY_[sv.ch]()){t=0;continue}
        /* at home: behind her window. The first time she has a look */
        if(room&&!NAVE.in){in_=free_()?in_+.1:0;if(in_>.6){if(!did('dark1'))yield*staged(sunset_);else{DAY.sets(4.2);EARS.dusk&&EARS.dusk();yield 4.4}}}
        else if(!NAVE.in&&!acts){in_=0;t+=.1;
          /* and out here */if(t>(sv.ch<3?40:9)&&free_()&&(t>48||!outs()))yield*falls_();
          /* she's there already, but it's too early for that */else if((told_-=.1)<0&&quietly()&&[did('sewTea')&&!did('mill')?MILL_:null,second()&&!herd_()?SIGN_:null].some(q=>q&&near(...q,15))){told_=14;MIND.think('Not yet. Somebody could still see me.',3.2)}}}
      while(DAY.night&&!late_()){if(want==='bed')want=null;yield .3}
      sleep_=false;while(DAY.night){if(!late_()){if(want==='bed')want=null;yield .3;continue}
        if(room&&!NAVE.in){if(!want)want='bed'}else if(want==='bed')want=null;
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
      {const n=sv.ch===2&&!did('pack1')?1:sv.ch===4&&did('good1')&&!did('eve1')&&!did('pack2')?2:sv.ch===12&&did('open22')&&!did('after')&&!did('pack3')?3:0;if(n&&room&&!NAVE.in||n===3)yield*packs_(n);else if(sv.ch===8&&did('told')&&!did('asked8')&&room&&!NAVE.in)yield*asksIt_()}
      const[bx,bz,up_]=BED,y=coven.TOP+up_,z_={x:bx-.50,y:y+.95,z:bz};let T_=.4;
      yield*cut(()=>{rides=null;DOES.end();goHome(bx,bz,1,0);lies_=1;roll.rotation.z=1.45;yaw=0;rides={on(){you.set(bx,y,bz);yaw=0}};you.set(bx,y,bz);if(sv.look.hat!=='none')hero.dress({...sv.look,hat:'none'});const q=put_('quilt',()=>{const m=STAGE().X.mesh(QUILT(),STAGE().X.mat());scene.add(m);m.position.set(bx,y,bz);STAGE().mine.push(m);return m});q.show(true);/* her bed is what's in the middle, and the moon is above it */SCENE.shot({x:bx-.25,y:coven.TOP+.50,z:bz+.10,k:cw<ch?.33:.29,cut:1})});
      const naps=function*(T){for(let t=0;t<T;t+=D){if((T_-=D)<0){T_=1.25;WILD.mark(z_,'z')}yield 0}};
      yield*naps(2.6);/* it gets light */DAY.rise(3.6);early_=false;SND.play('hen',{v:.28,r:1.15,at:1.1});yield*naps(1.9);yield 2.1;
      /* and up she gets */
      const a={x:you.x,y:you.y,z:you.z},b={x:SPOTS_BED.x,z:SPOTS_BED.z},y1=coven.floor(b.x,b.z,1);rides={on(){}};drop('quilt');SND.play('cloth');for(let t=0;t<.55;t+=D){const u=Math.min(1,t/.55),e=ease(u);lies_=1-e;you.set(lerp(a.x,b.x,e),lerp(a.y,y1,e)+S(u*Math.PI)*.34,lerp(a.z,b.z,e));yaw=lerp(0,YAW,e);yield 0}lies_=0;you.set(b.x,y1,b.z);rides=null;latch=null;yield .25;
      if(sv.look.hat!=='none'){wear();SND.play('cloth',{r:1.1});for(let i=0;i<6;i++)art.spark(you.x,you.y+1.5,you.z,[0xffe7b0,0xd9c8ff][i%2],1,1.5,.04)}DOES.set({sigh:1});yield .9;DOES.end();yield .2;if(sv.ch===10&&did('turned')&&!did('alone1')&&!did('days3'))yield*days3_()}
    /* she sits at the window, and in two houses the lights go out */
    function*atWindow(){/* to the side, so the village is in the picture */const W={x:2.74,z:-4.50},y=coven.TOP+.38;yield*goes(2.95,-4.0,1.6,1.6);sitsOn(W,y,Math.PI*.80);DOES.set({sit:1});SCENE.shot({x:3.45,y:coven.TOP+1.45,z:-4.85,k:.33,v:1.5});yield 2.6;const l=his.v.n.lit;early_=true;
      for(const[i,w]of[[0,1.5],[1,1.7]]){SND.play('pop',{v:.25,r:.6});for(let t=0;t<.7;t+=D){l[i].material.opacity=1-ease(t/.6);yield 0}l[i].material.opacity=0;yield w}
      yield*thinks('The seamstress is asleep. And the shepherd, too. Good.',2.6);yield*thinks('I’ve seen this before, now and then. Somebody’s scared, and their fear finds a devil and clings to it.',5.6);yield*thinks('But never so many. What is it with this place?',3.9);note('window');yield .3}
    /* the lights help her: to whoever it's about right now, to what's missing, or home to the pot */
    function*guide(){const to=(r,f,n)=>{if(!aim||aim[2]!==n||Math.hypot(aim[0]-r,aim[1]-f)>2){unaim();if(!near(r,f,3.2))goto_(r,f,n)}else keepUp()};
      for(;;){yield .4;if(sv.ch!==3)return;if(NAVE.in||trip)continue;
        if(DAY.day){const tea=did('sewTea')||did('mill'),hands=herd_()||hasDrops()||BAG.has('skullcap',2);
          if(!herd_()&&second()&&!hasDrops()&&BAG.has('skullcap',2)&&!did('waits')&&quietly()){note('waits');MIND.think('Evening primrose only opens at night. That has to wait.',4.2)}
          /* first to both of them, then everything they need, then home to the pot, and then the tea */
          if(did('mill')&&!did('sewThx')){if(aim&&aim[2]!=='the seamstress')unaim();track('seamstress')}
          /* the third morning, see counts */else if(herd_()&&!did('sheep'));
          else if(!did('mill')&&did('sewCall')&&!did('sewAsk'))to(...DOOR_(),'the seamstress');
          else if(!did('shepAsk')&&did('shepCall')){const p=crew.shepherd;if(p)to(...RF(p),'the shepherd')}
          else if(did('sewAsk')&&!tea||second()&&!hands){const l=[...(did('sewAsk')&&!tea?['tea']:[]),...(second()&&!hands?['drops']:[])];if(brews(...l)&&!tea)to(...DOOR_(),'the seamstress')}
          /* and now whoever else needs something, see QUEST */
          else if(aim)unaim()}
        else if(DAY.night){if(did('cloud')&&!herd_());else if(did('sewTea')&&!did('mill'))to(...MILL_,'the mill');else if(did('herd')&&!hasDrops())brews('drops');else if(want==='pot'&&!BAG.cooking)want=null}}}
    /* ---- the first one who says something about her hat ---- */
    const HAT_=()=>sv.look.hat==='witch'?[['Is that a witch’s hat?',null,[['It keeps the rain off',()=>[['It isn’t raining.',null,[['That’s how well it works',()=>[['Oh!','happy']]]]]]]]]]:[['Where’s your pointy hat? You looked like a witch!','happy',[['It’s only for the rain',()=>[['I hope it rains soon.','happy']]]]]];
    function*hatTalk(){if(did('hat'))return;/* she only asks if there's something to ask about */if(!did('pointy')&&sv.look.hat!=='witch')return;while(!DAY.day||did('sewCall')&&!did('sewAsk'))yield .3;const p=yield*comesUp_('girl',HAT_(),'Apothecary! Hey!',[3.6,5.2]);note('hat');yield .3;if(crew.girl===p)leaves(p,[from(p,6,26)],3)}
    CH[3]=function*(){want=null;/* and if it was closed while the Spider was cleaning up, then that's done by now */if(MILL.state()>1&&did('sewTea')&&!did('mill'))note('mill');if(did('mill')&&MILL.state()<4)MILL.set(4);
      yield*together_(hatTalk(),seamstress(),shepherd(),secondDay(),/* every night ends in her bed */(function*(){while(!(did('mill')&&herd_()&&did('window'))||!DAY.day)yield*toBed()})(),until_(guide(),()=>did('sheep')&&did('sewThx')&&did('window')));gone.clear();enters=null;unaim();yield 1};
    /* g, for as long as that isn't true yet */
    function*until_(g,ok){while(!ok()){const r=g.next();if(r.done)return;yield r.value||0}g.return()}
