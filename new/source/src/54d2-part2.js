
    /* ================= Part 2, scene 5: the village wakes up =================
       The day on which the shepherd counts his sheep is the first one of the better days: two people need something, and in the evening the priest stands on his steps. On the next one it's only one, and the hunter wants some of her powder.
       'good1': the first list is made. 'spirits': the priest has looked over at the inn. 'eve1': that day is over */
    const LANE_=s=>on_(s),DOOR_C=at(NAVE.DOOR.r,NAVE.DOOR.f),DOOR_O=at(NAVE.DOOR.or,NAVE.DOOR.of),STEP_=(u,v)=>{const[x,z]=art.fromChurch(u,v);return{x,z}};
    const SPIRITS=()=>[['Listen to them, down at the inn. They’re in good spirits.',null,[['They’re sleeping better',()=>[['Yes. Your teas.']]],['Isn’t that nice?',()=>[['Very. … I hope they don’t forget whom to thank.']]]]]];
    /* the priest in front of his doors, looking over to the village. He's simply there when she comes by */
    const LOW_=STEP_(.5,7.85);function stands_(q=LOW_,to=[4,9]){const p=lead('priest');put(p,q.x,q.z,look_(...RF(q),...to,.35));p.face=p.yaw;p.idle=()=>[['Be home before dark.']];return p}
    /* some of them on their way to the church, and in through the doors. l: who, n: how far the first one still has to go, v: how fast. Only those she can't see right now, and only where she can't see them yet */
    function into_(l,n=9,v=1.7,step=2.3){let s0=0,bd=1e9;for(let s=150;s<230;s+=2){const d=gap(on_(s),DOOR_O);if(d<bd){bd=d;s0=s}}let i=0;const o=[];for(const k of l){const q=on_(s0-n-i*step),p0=folk_(k);if(crew[k]&&!crew[k].off||p0.x<9e3&&!unseen(p0)&&p0.o&&p0.o.g.visible&&!room||!unseen(q)||gap(q,you)<15)continue;const p=lead(k);put(p,q.x+(i%2?.5:-.4),q.z,way(q,DOOR_O));p.idle=()=>[LINES.bubble(LINES.talkOf(k)[0])];p.hid=false;const w=STEP_(1.2+(i%3-1)*.5,8.9);p.then=[{x:w.x,z:w.z,v},{x:DOOR_O.x,z:DOOR_O.z,v}];p.to=p.then.shift();o.push(p);i++}return o}
    /* through the doors: then they're gone for today */
    const inside_=l=>{for(let i=l.length;i--;){const p=l[i];if(crew[p.kind]!==p){l.splice(i,1);continue}if(gap(p,DOOR_O)<.9||!p.to&&gap(p,DOOR_O)<2.4){SND.play('door',{x:p.x,z:p.z,v:.45,r:.82,far:26,gap:.4});p.idle=null;release(p.kind);gone.add(p.kind);left_.add(p.kind);l.splice(i,1)}}return!l.length};
    /* ---- that evening ---- */
    /* it doesn't get dark before that, unless she goes home */STAY_[4]=()=>did('good1')&&!did('eve1')&&!did('feast');
    function*onSteps(){if(did('spirits'))return;let l=null,PR=null,over=false;while(DAY.day)yield .3;if(!room)EARS.toll(3);
      /* the bell rings, and three people go in */
      function*three(){while(!over||l&&l.length){if(DAY.night||room){for(const p of l||[])if(crew[p.kind]===p)release(p.kind);l=[];if(over||DAY.night)return;yield .3;continue}
          if(!l&&!trip&&gap(you,LOW_)<46){l=into_(['shepherd','seamstress','farmer','woodcutter','hunter'],7).slice(0,3);for(const k of['shepherd','seamstress','farmer','woodcutter','hunter'])if(crew[k]&&!l.includes(crew[k])&&!crew[k].off&&!crew[k].sits_&&crew[k].then)release(k);EARS.toll(3)}
          if(l)inside_(l);yield 0}}
      function*talk(){for(;;){if(DAY.night)break;if(room||NAVE.in||trip){yield .3;continue}if(!PR||crew.priest!==PR)PR=stands_();
          if(gap(you,LOW_)<8.4&&free_()&&!sh){yield*talkTo(PR,SPIRITS());note('spirits');break}yield 0}
        if(PR&&crew.priest===PR){PR.idle=()=>[['Be home before dark.']];PR.off={stay:true}}over=true}
      yield*together_(talk(),three())}
    /* ---- what they say when she walks by. Once each, while things are good ---- */
    const WAKES={baker:'Open on a Sunday! My father would faint!',woodcutter:'I went all the way to the big rock today. Nothing ate me.',shepherd:'Is that a cloud? … It’s a nice cloud.',seamstress:'I’ve blown out the candles. All but one.',farmer:'I walked to the dock and back. On purpose!',digger:'It’s quiet. For once I mean the good kind.'};
    let wake_=4;
    function wakes_5(dt){if(vil()!==1||room||!TOWN.folk||DAY.night||(wake_-=dt)>0||sh||acts||!free_()||me.down)return;wake_=.4;let b=null,bd=6.6;for(const p of TOWN.folk){const k=p.kind,q=gap(p,you);if(q>=bd||!WAKES[k]||did('w:'+k)||p.inside||!p.o||!p.o.g.visible||p.run||p.talk||p.hid||unseen(p)||signs[k]||talks[k]||JOBS.mine(p)&&!JOBS.of(p).st||called(k)||crew[k]&&crew[k].then)continue;bd=q;b=p}
      if(!b)return;const t=WAKES[b.kind];note('w:'+b.kind);b.hi=Math.max(b.hi,12);b.wave=1.4;shout(b,t,2.2+t.length*.05);wake_=9+dice()*6}
    /* ---- at night there's singing at the inn until late. You can hear it from outside ---- */
    const INN_=at(5.4,11.6);let inn_=2;
    function innNight(dt){if(vil()!==1||!DAY.night||room||trip||acts||gap(you,INN_)>24||(inn_-=dt)>0)return;const q=gap(you,INN_),v=lim(1.25-q/22,.15,1);inn_=3.6+dice()*3.4;for(let i=0,n=4+dice()*4|0;i<n;i++)SND.play('clap',{x:INN_.x,z:INN_.z,far:30,v:.30*v,r:.72+dice()*.16,at:i*.34+dice()*.03,gap:0});
      if(q<13&&!did('w:song')&&!sh&&free_()){note('w:song');shout({x:INN_.x,z:INN_.z,kind:'innkeeper',o:{tall:1.2,g:{position:new THREE.Vector3(INN_.x,art.lift(INN_.x,INN_.z)+2.2,INN_.z)}}},'One more song, love! It’s only midnight!',3.8)}}
    /* ---- and in the evening some of them stay outside for a while, at the tables in front of the inn ---- */
    const SEATS_={innkeeper:[1.7,8.3,2.6,6.9,'serve'],baker:[3.75,7.55,2.6,6.9,'chat'],woodcutter:[1.45,6.15,2.6,6.9,'chat'],girl:[3.55,5.75,2.6,6.9,'look']};let outs__=null;
    function outside_(){if(vil()!==1||!DAY.dusk){if(outs__){for(const k of outs__)if(crew[k]&&!crew[k].off&&crew[k].sits_)release(k);outs__=null}return}if(outs__||room||trip)return;outs__=[];
      for(const k in SEATS_){const p0=folk_(k);if(!p0||crew[k]||called(k)||gone.has(k)||p0.x>9e3)continue;const[r,f,a,b,act]=SEATS_[k],q=at(r,f),y=look_(r,f,a,b,.18),far_=(unseen(p0)||gap(p0,you)>40)&&(unseen(q)||gap(q,you)>40),p=lead(k);outs__.push(k);p.sits_=true;p.goes=0;if(far_||p0.inside)put(p,q.x,q.z,y);else p.to={x:q.x,z:q.z,v:1.5,a:y};p.inside=0;p.face=y;p.act=act;p.idle=()=>[LINES.bubble(LINES.talkOf(k)[0])]}}
    const better_=dt=>{wakes_5(dt);innNight(dt);outside_()};

    /* ================= scene 6: tea for the priest =================
       The hunter wants some of her powder, and what goes in grows next to the gravedigger's hut. She knocks at his door, and he asks her for a tea for the priest. That one goes to the church in the dark.
       'pepper': the hunter has his bag. 'digAsk': the gravedigger has asked her. 'knocked': the candle has gone out. 'teaLeft': the cup is on the steps */
    const HUT_=at(-38.42,-55.38),HUTDOOR=at(-38.12,-54.52),BED_D=[-42.1,-60.8];
    /* somewhere she can knock: a hand shows it, and walking right up to it does it, too. spot: where she stands for that, door: what a finger has to hit, and how high up it is */
    let knock_=null,knocked_=-9;DUE_[4]=()=>did('eve1')&&!did('teaLeft');
    function*knockAt(spot,door,y,ok=()=>true,text='Tap the door to knock'){let hit=false,push=0;const q={x:door.x,y:ground(door.x,door.z)+y,z:door.z,h:0},o={g:{position:new THREE.Vector3(q.x,q.y,q.z),scale:{x:1}},k:{h:0}},go=()=>{hit=true};
      while(!hit){if(room||trip||!ok()){if(tip_)done();knock_=null;if(!ok())return false;yield .2;continue}const d=gap(spot,you);knock_=d<2.6?go:null;/* right up to it, and on */if(d<1&&pad.id!==null&&vel.x*(door.x-you.x)+vel.z*(door.z-you.z)>.3){if((push+=D)>.3)hit=true}else push=0;
        if(d<7.5&&free_()&&!SCENE.busy){if(!tip_&&sayT<=0)hint(text,SHOW.tap(()=>q,()=>[[o,go]]))}else if(tip_&&d>9)done();else keepUp();yield 0}
      done();knock_=null;knocked_=now2;return true}
    function*knocks3(door,n=3){const a=way(you,door);for(let t=0;t<.25;t+=D){yaw=turn(yaw,a,1-Math.exp(-12*D));yield 0}DOES.set({knock:1});yield .16;SND.play('knock',{gap:0,v:2.2});for(let t=0;t<.62;t+=D){yaw=turn(yaw,a,1-Math.exp(-12*D));yield 0}DOES.set({knock:0});yield .15}
    /* ---- at the gravedigger's hut. He's outside, around the corner, with a cup of tea. Then somebody knocks at his door ---- */
    const DIG_ASK=di=>[...by(di,['Don’t DO that!','scared'],['… I’m sorry. It’s nothing. Just don’t knock. Call me.',null,[['Is everything all right?',()=>by(di,['I live next to forty graves. Nobody ever knocks.'],['It’s good that you’re here. The Father needs something to sleep.',null,[['Did he send you?',()=>by(di,['He’d never ask. But there’s a candle in the church all night, every night. I can see it from my bed.'],['He and the old apothecary used to play checkers in there, half the night. I could hear them laugh.'])]]])]]])];
    function*drops_(p){/* his cup: up in the air, down, and in pieces */const c=put_('cup',()=>{const m=STAGE().cup(0,0,0);return m||STAGE().mine[STAGE().mine.length-1]}),m=c.l[0],y0=p.o.g.position.y,x0=p.x+S(p.yaw)*.34,z0=p.z+C(p.yaw)*.34;let vy=3.1,y=y0+.92,a=0;for(let t=0;y>y0+.02&&t<2;t+=D){vy-=11*D;y+=vy*D;a+=D*9;m.position.set(x0+S(p.yaw)*t*.35,y,z0+C(p.yaw)*t*.35);m.rotation.set(a,0,a*.6);yield 0}
      const X=m.position.x,Z=m.position.z;drop('cup');SND.play('clink',{x:X,z:Z,v:1.1,r:.74,gap:0});SND.play('splash',{x:X,z:Z,v:.35,r:1.3,gap:0});for(let i=0;i<12;i++)art.spark(X,y0+.08,Z,[0x8dbdb0,0x6f9f94,0x8a4f2c][i%3],1,2.4,.07)}
    const hutTime=()=>{const j=sv.jobs.find(j=>JOBS.job(j).must);return did('pepper')||!!j&&!!j.st};
    function*theHut(){if(did('digAsk'))return;gone.add('digger');while(!hutTime())yield .4;
      /* her own nettles first, they're right outside her door */while(DAY.day&&!did('pepper')&&!BAG.has('nettle',2)&&(room||gap(you,at(-103.5,-88.5))<26))yield .4;
      goto_(...RF(HUT_),'the gravedigger');let here=null;
      while(!(yield*knockAt(HUT_,HUTDOOR,1.05,()=>DAY.day)))yield .4;unaim();
      yield*staged(function*(){gone.delete('digger');const di=here=lead('digger'),a0=at(-43.4,-51.2),a1=at(-41.55,-55.9);put(di,a0.x,a0.z,way(a0,a1));di.idle=null;const cup=put_('hiscup',()=>STAGE().cup(0,0,0)),m=cup.l[0];di.wear0=di.wear;const w0=di.wear;let held=true;di.wear=W=>{w0&&w0(W);if(held){W.lx=-1.10;W.lz=.16;W.hx=.20}};di.after=()=>{if(held)m.position.set(di.x+S(di.yaw)*.40+C(di.yaw)*.20,di.o.g.position.y+.80,di.z+C(di.yaw)*.40-S(di.yaw)*.20)};
        SCENE.about([di,you],cw<ch?.66:.56,{v:2});walks(di,[RF(a1)],1.5);yield*goes(HUT_.x,HUT_.z,2.4,4);for(let t=0;t<4&&gap(di,a1)>1.5;t+=D){turnsTo(HUTDOOR,8);yield 0}yield*knocks3(HUTDOOR);
        /* and up he goes */di.to=di.then=null;held=false;drop('hiscup');float(di.x,di.z,2.1,'!','#ffd35a');SND.play('gasp',{x:di.x,z:di.z,v:.8,r:.9});di.fear=1;const y0=di.o.g.position.y,hop=(function*(){for(let t=0;t<.52;t+=D){di.hop=S(Math.min(1,t/.52)*Math.PI)*.55;yield 0}di.hop=0;puff(di.x,di.z,.8,0);puff(di.x,di.z,-.8,0)})();di.after=()=>{if(di.hop)di.o.g.position.y+=di.hop};yield*together_(hop,drops_(di));
        di.face=way(di,you);for(let t=0;t<.45;t+=D){turnsTo(di,9);yield 0}di.fear=.35;{const q={x:di.x+S(way(di,you))*1.55,z:di.z+C(way(di,you))*1.55};if(gap(q,you)<2.6)yield*goes(q.x,q.z,1.8,1.6)}yield*says(DIG_ASK(di));/* he's on his way back in already. And then there's something else */di.face=way(di,HUTDOOR);yield 1.5;di.face=way(di,you);yield .6;yield*says(by(di,['When they brought the old apothecary to me, his boots were clean. … Never mind.','scared']));di.after=null});
      note('digAsk');unaim();const p=here;if(p&&crew.digger===p){p.fear=0;p.face=null;p.idle=()=>[['Just don’t knock. Call me.']];p.off={stay:true}}yield .3}
    /* ---- the second of the better days: whatever is on the list, and the tea last. Everything that's missing comes first, see brews ---- */
    function*theTea(){const j=()=>sv.jobs.find(j=>JOBS.job(j).must);if(!did('pepper'))JOBS.must('pepper');let told=!!(j()&&j().st);
      while(DAY.day&&!(did('digAsk')&&did('pepper')&&BAG.has('tea')&&!people_())){yield .4;const q=j();if(!told&&q&&q.st&&!TALK.on()&&free_()){told=true;yield .5;yield*thinks('I should tell the hunter that it was never the pepper.',2.6);yield*thinks('But then I’d have to tell him everything.',2.8)}
        if(did('digAsk')&&!BAG.has('tea')){const o=others_();if(o){if(!aim||aim[2]!==o[2]||Math.hypot(aim[0]-o[0],aim[1]-o[1])>2){unaim();if(room||!near(o[0],o[1],3.2))goto_(...o)}else keepUp()}else brews('tea')}else if(want==='pot'&&!BAG.cooking&&BAG.has('tea'))want=null;if(did('digAsk')&&BAG.has('tea')&&aim&&!/your place/.test(aim[2]))unaim()}
      if(DAY.day){unaim();yield .8;while(!free_())yield .1;DAY.fall()}}
    /* ---- the church, in the dark. Somebody is there, and he doesn't open ---- */
    const TEA_=STEP_(.62,6.05);
    function*atTheDoor(){if(did('teaLeft'))return;while(!DAY.night||acts)yield .3;
      while(!did('teaLeft')){if(!aim&&!trip&&!acts)goto_(...RF(DOOR_O),'the church');if(room||trip||me.down){yield .3;continue}
        if(!did('knocked')){if(!(yield*knockAt(DOOR_O,DOOR_C,1.5,()=>DAY.night&&!me.down)))continue;unaim();
          yield*staged(function*(){const C_=CANDLE.s;C_.who=C_.to=-2.6;SCENE.shot({...STEP_(2.35,5.9),y:ground(DOOR_O.x,DOOR_O.z)+.75,k:cw<ch?.58:.48,v:1.9});yield*goes(DOOR_O.x,DOOR_O.z,2.2,4);yield*knocks3(DOOR_C);yield .8;
            /* something moves behind the window. Then it stands completely still */C_.v=1.25;C_.to=.08;for(let t=0;t<2.7;t+=D){turnsTo(CANDLE.at,2.5);yield 0}yield .7;
            yield*tells('door',[['…',null,[['Father? I’ve brought you some tea',()=>[['…',null,[['I can see your candle',()=>null]]]]]]]]);yield .7;
            SND.play('breath',{x:DOOR_C.x,z:DOOR_C.z,far:30,v:.9});yield 1.5;CANDLE.s.out=true;SND.play('pop',{v:.22,r:.5});yield 1.5;yield*thinks('He’s right there. Why doesn’t he open?',2.4)});note('knocked')}
        /* the tea stays out here */
        let put=false;const y=ground(TEA_.x,TEA_.z)+.05,o={g:{position:new THREE.Vector3(TEA_.x,y,TEA_.z),scale:{x:1}},k:{h:0}};
        while(!put&&!room&&!me.down&&DAY.night){if(gap(you,TEA_)<7&&free_()){if(!tip_)hint('Leave the tea on the steps',SHOW.tap(()=>({x:TEA_.x,y,z:TEA_.z,h:0}),()=>[[o,()=>{put=true}]]))}else if(tip_&&gap(you,TEA_)>9){done();if(!aim)goto_(...RF(DOOR_O),'the church')}yield 0}done();if(!put)continue;
        yield*staged(function*(){SCENE.shot({...STEP_(.62,6.0),y:ground(DOOR_O.x,DOOR_O.z)+.60,k:cw<ch?.46:.40,v:2});const q=STEP_(-.02,6.10);yield*goes(q.x,q.z,2.2,3);for(let t=0;t<.3;t+=D){turnsTo(TEA_,10);yield 0}DOES.set({bow:1});yield .45;teaCup(false);SND.play('clink',{v:.5,r:.8});BAG.add('tea',-1);DOES.set({bow:0});note('teaLeft');yield 1.1});
        tick('tea','The church','The tea is on the steps.',1)}
      unaim();yield .3}
    /* the cup on the top step, with a bit of steam over it. empty: he has come out for it */
    function teaCup(empty){drop('tea');put_('tea',()=>{const c=STAGE().cup(TEA_.x,ground(TEA_.x,TEA_.z),TEA_.z,empty?1:0);return c})}
    let steam_=0;const teaStep=dt=>{if(!sets.some(s=>s.name==='tea')||!DAY.night||room||gap(you,TEA_)>20||(steam_-=dt)>0)return;steam_=.22;art.spark(TEA_.x+(dice()-.5)*.06,ground(TEA_.x,TEA_.z)+.18,TEA_.z+(dice()-.5)*.06,0xd9d4e6,1,.5,.045)};

    /* the better days, one after the other. Somebody who comes back from an older game is on the first one */
    CH[4]=function*(){want=null;enters=null;note('part1');
      if(!did('eve1')){/* an old game can be in the evening already, before any of this has begun */if(!did('good1')&&!DAY.day)yield*toBed();if(DAY.day)yield*together_(seek_(),(function*(){while(DAY.day){asks2_('farmer');note('good1');yield .5;if(!people_()&&free_()&&!SCENE.busy){yield 1.2;if(free_()&&!people_())DAY.fall()}}})());
        yield*together_(toBed(),onSteps(),toInn());note('eve1')}
      gone.clear();if(!did('teaLeft')){if(!did('digAsk'))gone.add('digger');if(DAY.day){if(!did('pepper'))JOBS.must('pepper');asks2_()}yield*together_(loaf_(),theTea(),theHut(),(function*(){while(DAY.day)yield .3;yield*toBed()})(),onSteps(),atTheDoor())}else if(!DAY.day)yield*toBed();gone.clear();enters=null;unaim()};

    /* ================= scene 7: the sermon =================
       The next morning the cup is empty, and he says that he was asleep. Then he goes in and rings the bell until everybody is there.
       'cupTalk': he has said so. 'sermon': everybody has heard it, and she has seen where all of that comes from */
    const CUP_=()=>{const end=()=>[['Don’t come after sunset again. It isn’t safe.']];return[['The tea on my steps. So you were here last night? I must have been asleep.',null,[['Your candle was burning',()=>[['Was it.'],...end()]],['I must have been mistaken',()=>[['It happens. In the dark.'],...end()]]]]]};
    const AT_DOOR=STEP_(1.75,5.95);
    function*morning_(){if(did('cupTalk'))return;teaCup(true);const PR=stands_(AT_DOOR,[-27,-69]);goto_(...RF(PR),'the priest');signs.priest='talk';
      for(;;){yield 0;if(room||trip)continue;keepUp();if(crew.priest!==PR)return;if(gap(you,PR)<4.6&&free_()){unaim();yield*talkTo(PR,CUP_());break}}
      delete signs.priest;note('cupTalk');/* and in he goes */PR.idle=null;PR.face=null;PR.to={x:DOOR_O.x,z:DOOR_O.z,v:1.5};for(let t=0;t<3&&PR.to&&gap(PR,DOOR_O)>.5;t+=D)yield 0;SND.play('door',{x:PR.x,z:PR.z,v:.7,r:.8});if(crew.priest===PR)release('priest');gone.add('priest');left_.add('priest');drop('tea')}
    /* who sits where: how far to the side, how far back */
    const PEW_={baker:[-1.02,1.47],girl:[-1.86,1.47],innkeeper:[-2.55,1.47],farmer:[1.72,1.47],shepherd:[2.75,1.47],woodcutter:[1.85,2.69],seamstress:[-2.35,2.69],digger:[1.75,3.91],hunter:[3.05,2.69]};
    /* somebody does something with their hands, and it comes up slowly. f(W, how much of it) */
    const moves=(p,f)=>{const w0=p.wear,q={k:0,to:1,v:4.5};p.wear=W=>{w0&&w0(W);q.k+=(q.to-q.k)*(1-Math.exp(-q.v*(D||.016)));if(q.k>.01)f(W,q.k,p)};return q};
    const HANDS_LOOK=(W,k)=>{W.rx=lerp(W.rx,-1.22+.05*S(now2*1.7),k);W.lx=lerp(W.lx,-1.22+.05*S(now2*1.5),k);W.lz=lerp(W.lz,.20,k);W.hx=lerp(W.hx,.46,k);W.ux=lerp(W.ux,.06,k);W.mood='scared'},HIDES=(W,k)=>{W.rx=lerp(W.rx,-2.28,k);W.lx=lerp(W.lx,-2.28,k);W.hx=lerp(W.hx,.44,k);W.ux=lerp(W.ux,.20,k);W.mood='blink'},/* the arm has to reach across for that */MOUTH=(W,k,p)=>{W.rx=lerp(W.rx,-1.98,k);W.hx=lerp(W.hx,.10,k);W.mood='scared';const a=p.o.arms[1];a.rotation.z=-.62*k;a.scale.y=1+.26*k};
    /* the bell doesn't stop before she's in there as well. Some of them come down the lane, the others are in already */
    function*theBell(){let t=0,l=null,l2=null;goto_(...RF(DOOR_O),'the church');away_to=[NAVE.DOOR.or,NAVE.DOOR.of];yield .6;
      while(!NAVE.in){if((t-=D)<=0){t=2.3;EARS.toll(1)}
        if(!l&&!room){l=into_(['farmer','shepherd','seamstress','woodcutter','baker'],6,2.2,1.9);for(const k of people)if(k!=='priest'&&!l.some(p=>p.kind===k))gone.add(k)}
        if(l)inside_(l);if(!aim&&!trip)goto_(...RF(DOOR_O),'the church');keepUp();yield 0}
      for(const p of l||[])if(crew[p.kind]===p){release(p.kind);gone.add(p.kind)}unaim()}
    function*sermon_(){const C_=NAVE.C,FL=C_.y,cast_={},IN_=[C_.cx+.1,6.05],shade_s=new Map();
      const comes=(k,now)=>{const[x,z]=PEW_[k],p=STAGE().inn(k,now?x:IN_[0]+(dice()-.5)*.4,now?z:IN_[1],Math.PI,'scared',FL,'free');p.nave=true;cast.push(p);cast_[k]=p;if(k==='girl')STAGE().nolamp(p);p.sits_=Math.atan2(C_.px-x,C_.pz-z);if(now)p.face=p.yaw=p.sits_;else{const a=C_.cx+(x<C_.cx?-.22:.22);p.still=false;p.then=[{x:a,z:z+.05,v:2.5},{x,z,v:2.1,a:p.sits_}];p.to=p.then.shift()}return p};
      /* nearly empty at first */
      comes('seamstress',true);comes('digger',true);put_('rose',()=>STAGE().rose());const wide={x:-.25,y:FL+.55,z:2.35,k:cw<ch?.92:.80};SCENE.shot({...wide,cut:1});yield*goes(C_.cx+1.75,6.02,2.2,2.5);
      const way_=['farmer','shepherd','innkeeper','girl','baker','woodcutter','hunter'];let n=0,t=0,bell=1.2;for(let s=0;s<14;s+=D){turnsTo({x:C_.px,z:C_.pz},5);if((bell-=D)<0){bell=1.9;SND.play('bell',{v:.55,r:1})}if((t-=D)<0&&n<way_.length){t=.72;comes(way_[n++]);SND.play('step.stone',{v:.5})}if(n>=way_.length&&!cast.some(p=>p.nave&&p.to))break;yield 0}
      /* the last stroke, and then nothing */SND.play('bell',{v:.7,r:1});yield 2.5;for(const k in cast_)cast_[k].still=true;
      /* up the stairs, and there he is */const pr=STAGE().preacher({mood:'calm',yaw:.46,down:.20});cast.push(pr);pr.nave=pr.still=true;pr.nod=.16;const y1=pr.y;SCENE.shot({x:C_.px+.45,y:FL+2.75,z:C_.pz+1.0,k:cw<ch?.52:.44,v:1.6});for(let u=0;u<1.5;u+=D){const e=ease(u/1.5);pr.y=y1-.95*(1-e);pr.o.g.position.y=pr.y;yield 0}pr.y=y1;yield .5;
      const veil=S_veil(pr);
      const P_=(...l)=>by(pr,...l),at_=(k,o={})=>()=>{const p=cast_[k];SCENE.shot({x:p.x+.10,y:FL+1.05,z:p.z+.15,k:cw<ch?.34:.29,v:1.7,...o})};
      yield*says(P_(['I’ve heard laughter this week. At midnight. On a Sunday.'],['I’m not angry. I’m afraid for you.']));
      /* behind each of them it gets dark, and nobody notices */
      const rises=(function*(){for(;;){for(const[p,q]of shade_s){q.k=Math.min(1,q.k+D*.9);q.t-=D*(6+11*q.k);while(q.t<0){q.t++;const a=dice()*6.283,r=.16+dice()*.20;art.smoke(p.x-.30+S(a)*r,FL+.55+dice()*.35,p.z-.30+C(a)*r,S(a+1.6)*.22,.62+dice()*.5*q.k,C(a+1.6)*.22,.40+dice()*.26,1.5+dice()*.9,.80*q.k)}}yield 0}})(),dark=k=>{if(!shade_s.has(cast_[k]))shade_s.set(cast_[k],{k:0,t:0})};
      const turns_=(k,f)=>{const p=cast_[k];p.face=YAW+(k==='woodcutter'?.15:-.10);p.still=false;return moves(p,f)};
      /* to one of them while he's still talking, and then a moment to look at them */
      const about=function*(k,line,f,more){at_(k)();yield .35;dark(k);yield*together_until(says(P_(line),true),rises);const q=turns_(k,f);if(more)more();yield*together_until(pause_(2.1),rises);return q};
      yield*about('baker',['There’s a fire that waits. It took a father once, and it remembers the son.'],HANDS_LOOK);
      yield*about('woodcutter',['There’s a man who’s so strong that he’s afraid of himself. And he should be. A beast knows a beast.'],HIDES);
      yield*about('innkeeper',['And there’s a mother who sent somebody else out into the night. For her own child.'],MOUTH,()=>{const g=cast_.girl;g.face=way(g,cast_.innkeeper)+.25;g.still=false});
      for(const k in cast_)dark(k);SCENE.shot({x:you.x-.2,y:FL+1.05,z:you.z-.15,k:cw<ch?.40:.34,v:1.8});yield*together_until(thinks('How does he know these things?',2.9),rises);
      SCENE.shot({x:C_.booth[0]-.15,y:FL+1.55,z:C_.booth[2]+.3,k:cw<ch?.50:.40,v:1.7});yield*together_until(pause_(.7),rises);yield*together_until(thinks('… They told him. When they confessed.',3.4),rises);
      SCENE.shot({x:C_.px+.5,y:FL+2.65,z:C_.pz+1.1,k:cw<ch?.56:.46,v:1.9});yield*together_until(says(P_(['Devils don’t come for no reason. God sends them to those who stray.'],['Pray that it isn’t you.']),true),rises);
      /* and then it leaves them: dark wisps, the same that lead to whoever is sick. Up they go, and out through the roof */
      SCENE.shot({x:.15,y:FL+2.1,z:3.2,k:cw<ch?1.10:.92,v:1.5});const from_=Object.values(cast_),W_=WSP(from_.length,(i,t)=>{const p=from_[i],u=(t-i*.14)/2.7;if(u<0||u>1)return null;const e=u*u,a=i*2.1+t*2.4,r=.20+.45*u;return[p.x-.25+S(a)*r+(C_.cx-p.x)*.3*e,FL+1.0+7.6*e,p.z-.25+C(a)*r]});
      shade_s.clear();SND.play('wind',{v:.5,r:.8,at:.1});for(let i=0;i<5;i++)SND.play('wisp',{v:.5,r:.55+i*.04,i,at:i*.28,gap:0});
      try{for(let t=0;t<4.1;t+=D){W_.step(t,D);turnsTo({x:C_.cx,z:4.5},4);yield 0}}finally{W_.off()}
      if(veil)veil.visible=false;note('swarm')}
    /* a soft shadow on his face. Everything else up there has light on it */
    function S_veil(p){const m=STAGE().dim();p.o.head.add(m);m.position.set(0,.33,.30);return m}
    function*pause_(s){for(let t=0;t<s;t+=D)yield 0}
    /* f to its end, and g goes on in the meantime */
    function*together_until(f,g){let w=0;for(;;){g.next();if((w-=D)>0){yield 0;continue}const r=f.next();if(r.done)return r.value;if(r.value)w=r.value;yield 0}}
    /* n of them. p(i,t): where each of them is at that moment, null before it starts and once it's gone */
    const WSP=(n,p,each=.15)=>{const l=[...Array(n)].map((_,i)=>({i,o:null,s:0})),out=w=>{w.o.userData.fade=.001;w.o=null};return{step(t,dt){for(const w of l){const q=p(w.i,t);if(!q){if(w.o)out(w);continue}if(!w.o)w.o=art.wisp();w.o.position.set(...q);if((w.s-=dt)<0){w.s=each;art.smoke(...q,0,.3,0,.28+dice()*.2,1+dice()*.5,.5)}}},off(){for(const w of l)if(w.o)out(w)}}};
    /* ---- outside. It comes out of the roof everywhere, and then it flies away over the lane, towards the woods ---- */
    function*theSwarm(){const WOODS=at(-74,-22),y0=ground(DOOR_O.x,DOOR_O.z)-.54,ROOF=u=>y0+9.1-A(u-1.2)/3.1*4.3;
      yield*cut(()=>{for(const p of[...cast])if(p.nave)dismiss(p);drop('rose');SCENE.free(true);NAVE.leave();gone.clear();left_.clear();away_to=null;for(const k of people){const p=folk_(k);if(crew[k]&&!crew[k].off)release(k);TOWN.late(p,40+dice()*20)}});
      /* all of it in the picture, up to the ridge */SCENE.shot({...STEP_(.9,4.2),y:y0+4.9,k:cw<ch?1.46:1.22,v:1.5,hero:P.position,open:.01});yield*goes(...Object.values(STEP_(.2,8.6)),2.4,3);
      const N=12,at_=[...Array(N)].map((_,i)=>{const u=1.2+[-.4,1.1,-1.6,.5,2.3,-2.2,0,1.7,-1,2.7,-.1,.9][i],q=STEP_(u,3.9-i*.72);return{x:q.x,z:q.z,y:ROOF(u),t:.2+i*.27}}),W_=WSP(N,(i,t)=>{const q=at_[i],s=t-q.t;if(s<0||s>5.2)return null;/* slowly through the slates, and then off */const a=ease(s/1.5),b=Math.pow(lim((s-1.1)/4.1,0,1),1.7),w=(.35+1.6*b);return[lerp(q.x,WOODS.x,b)+S(i*2.4+t*1.7)*w*a,q.y-.5+1.9*a+2.2*S(b*3.14)-6*b*b+S(t*2.2+i)*.2,lerp(q.z,WOODS.z,b)+C(i*1.7+t*1.5)*w*a]});
      SND.play('wind',{v:.6,r:.8});for(let i=0;i<6;i++)SND.play('wisp',{x:you.x,z:you.z,v:.45,r:.52+i*.035,i,at:.2+i*.42,gap:0});let told=0,n=0;
      try{for(let t=0;t<7.6;t+=D){W_.step(t,D);if(t<5.4)for(n-=D*lim(t*18,0,34)*(t>3.6?.5:1);n<0;n++){/* through every gap between the slates */const u=1.2+(dice()-.5)*5.6,q=STEP_(u,4.6-dice()*9.4);art.smoke(q.x,ROOF(u)+.05,q.z,-.35-dice()*.5,.55+dice()*.6,-.15+dice()*.3,.85+dice()*.95,2+dice()*1.1,.88)}turnsTo(t<2.2?DOOR_C:WOODS,2.4);if(t>3.4){const q=STEP_(-1.6,1.6);SCENE.shot({x:q.x,z:q.z,y:y0+6.2,k:cw<ch?1.56:1.30,v:.7,hero:P.position,open:.01})}if(t>1.9&&!told){told=1;MIND.think('It was never the place. It’s him.',2.9)}if(t>5.1&&told<2){told=2;MIND.think('And I can’t tell anybody how I know.',3)}yield 0}}finally{W_.off()}yield .8;note('sermon');WILD_.turn()}
    /* they come out again, one after the other, and nobody says a word */
    function*goHome_(){const l=['seamstress','farmer','shepherd','digger'];for(let i=0;i<l.length;i++){const k=l[i],p0=folk_(k);if(room||crew[k]||gap(you,DOOR_O)>30)continue;const p=lead(k),q=STEP_(1.2+(i%2?.5:-.4),5.7);put(p,q.x,q.z,YAW);p.inside=0;SND.play('door',{x:q.x,z:q.z,v:.4,r:.82,far:26,gap:.5});p.wear=W=>{W.hx+=.26;W.mood='scared'};const s0=(()=>{far(p,STEP_(.4,9.4));return p.s})(),to=k==='digger'?[STEP_(.2,9),at(-34.6,-58.6),at(...TOWN.HOME.digger)]:[STEP_(.2,9),on_(s0-12),on_(s0-30),on_(s0-50)];leaves(p,to,1.5);yield 1.7}}
    CH[5]=function*(){want=null;enters=null;ROAD=ROAD0;
      while(!DAY.day)yield*toBed();
      if(!did('sermon')){if(!did('cupTalk'))yield*morning_();
        if(!did('swarm')){let in_=false;enters=k=>{if(k==='church')in_=true};if(!NAVE.in)yield*theBell();enters=null;while(trip)yield 0}
        yield*staged(function*(){if(!did('swarm'))yield*sermon_();yield*theSwarm()});yield*goHome_()}
      gone.clear();left_.clear()};

    /* ================= scene 8: a bad night =================
       Three people, and each of them has been hit by what nobody else could know. The baker and the woodcutter on the day of the sermon, the innkeeper on the day after.
       '…Ask': they've told her. '…Given': they have what she has made for them. 'fire', 'bear', 'clown': that one is itself again. 'burn', 'wood', 'syrup': the next morning, and they're well */
    /* two things to ask, and she asks both of them, one after the other, in whatever order */
    /* rest: what comes after both of them */const ask2=(q1,a1,q2,a2,rest=[])=>{const on=(l,q,f)=>{const o=l.map(v=>Object.assign([...v],v.by?{by:v.by}:null));o[o.length-1][2]=[[q,f]];return o};return[[q1,()=>on(a1,q2,()=>[...a2,...rest])],[q2,()=>on(a2,q1,()=>[...a1,...rest])]]};
    const BURN_ASK=()=>[['We’re closed. We’re closed on Sundays. We’ve always been closed on Sundays.','scared',ask2('Let me see your hand',[['I only wanted to put out the oven. All of it, at once. With my hand.','scared']],'What did he mean, about your father?',[['There was a fire. I’d left the oven door open. I was nine.'],['I’ve told exactly one person. In my whole life.','scared']])]];
    const WOOD_ASK=()=>[['I can’t work today. It’s my back.',null,[['It isn’t your back',()=>[['… No.'],['Children run away when I come out of the trees. I’ve always thought, maybe they’re right.'],['I told the Father that. Now they all know.','scared',[['You’ve never hurt anybody',()=>[['I’ve never let anybody close enough.'],['My sled’s still out there. Something stood up behind it, and it looked like me.','scared']]]]]]]]]];
    const pic_=k=>BAG.svg(k,66),BURN_GIVE=()=>[['What’s that smell?','scared',[['Sorry. It’s for your hand',()=>[['It’s awful. … Don’t stop.']]]],pic_('burn')]],WOOD_GIVE=()=>[['It smells good.',null,[['Rub it in. Don’t eat it!',()=>null]],pic_('rub')]];
    /* somebody who isn't well stays at one place all day. where: right, up, and what they look at. wear: how they hold themselves */
    function sick_(k,[r,f,a,b,t=.3],wear,idle){const p=lead(k),q=at(r,f),y=look_(r,f,a,b,t);put(p,q.x,q.z,y);p.face=y;p.inside=0;p.fear=0;const w0=p.wear;p.wear=W=>{w0&&w0(W);wear&&wear(W,p)};p.idle=null;return p}
    /* first they tell her, then she brings it to them. o: who, where, how they hold themselves, what they say, which remedy, and what's remembered */
    function*patient(o){if(did(o.given))return;while(!DAY.day||acts)yield .4;/* what they say when there's nothing new */const idle=()=>[LINES.bubble(LINES.talkOf(o.k)[0])];let p=sick_(o.k,o.at,o.wear);if(o.set)o.set(p);
      if(!did(o.asked)){yield*hear(o.k,o.ask);note(o.asked);p.idle=idle;if(o.then){while(!free_())yield .1;yield*thinks(...o.then)}}
      while(!did(o.given)){yield .25;if(!DAY.day)continue;if(crew[o.k]!==p){p=sick_(o.k,o.at,o.wear);p.idle=idle;if(o.set)o.set(p)}if(!p.idle)p.idle=idle;if(BAG.has(o.brew)){p.idle=null;yield*hear(o.k,o.give,{sign:'cure'});BAG.add(o.brew,-1);note(o.given);p.idle=idle;sv.brew=sv.brew===o.brew?null:sv.brew;tick(o.brew,TALK.NAME[o.k],o.done);SND.play('cheer',{v:.3})}}
      /* they stay there until it gets dark */while(DAY.day)yield .4;if(crew[o.k]===p){p.fear=0;p.off={stay:true}}}
    const BAKER_={k:'baker',at:[-14.75,-5.55,-11.5,-9.2,.45],wear(W,p){W.rx=lerp(W.rx,-1.02,1);W.lx=-1.20;W.lz=.50;W.hx+=.16;if(!p.talk)W.mood='scared'},asked:'burnAsk',ask:BURN_ASK,brew:'burn',given:'burnGiven',give:BURN_GIVE,done:'He has his burn salve.'},
      CUTTER_={k:'woodcutter',at:[28.05,15.05,25.2,11.2,.35],set(p){if(!sets.some(s=>s.name==='log'))put_('log',()=>STAGE().log(28.10,15.25,look_(28.1,15.25,25.2,11.2,.35)));sits_(p,true)},wear(W,p){W.hx+=.22;W.ux+=.08;if(!p.talk)W.mood='scared'},asked:'woodAsk',ask:WOOD_ASK,brew:'rub',given:'woodGiven',give:WOOD_GIVE,done:'He has something for his back.'};
    /* a devil that has just become itself again, and a moment for the two of them. f(d): what happens */
    function*calms(h,f){while(alive(h)&&!free_()&&!room)yield .1;if(!alive(h)||room)return;h.keeps_=true;yield*staged(()=>f(h.d));if(!alive(h))return;yield*offers_(h)}
    /* it has its page in her book now, and it will remember her: see thanks_come */function*offers_(h){h.keeps_=true;yield .2}
    /* close to it, and on the side where you can see both of their faces */
    const nears=(d,l=1.15)=>{const p=d.g.position,R=d.r+l,o=[YAW-1.15,YAW+1.15,YAW-1.5,YAW+1.5,way(p,you)].map(a=>({x:p.x+S(a)*R,z:p.z+C(a)*R})).map((q,i)=>{const c={x:q.x,z:q.z};solid(c,.3);return{...q,s:gap(q,you)+(i>1?2+i*.3:0)+(gap(c,q)>.04||art.waterAt(q.x,q.z)<.5?50:0)}}).sort((a,b)=>a.s-b.s);return o[0]};

    /* ---- Fire, on the burned ground. It rains, and it holds on to one tree after the other. That's by day: nobody else ever comes out here ---- */
    const BURN_AT=[13.2,230.0],CHAR=[[10.2,231.6,{s:3,arm:-.6}],[13.3,227.9,{s:8,arm:2.6,k:.92}],[17.0,230.2,{s:5,arm:-1.2,k:1.06}]],HOT=[[10.4,231.2,1.9],[13.4,228.2,1.7],[16.6,230.0,1.8],[13.8,232.9,1.6]];let blaze=null;
    function*theFire(){if(did('fire'))return;while(!did('burnAsk'))yield .4;const C0=at(...BURN_AT);let set=false;
      /* next to the trunk, so you can see it hold on */const tree=i=>{const[r,f]=CHAR[i],p=at(r,f),a=YAW+(i===1?-1.2:1.2);return{x:p.x+S(a)*.62,z:p.z+C(a)*.62,t:p}};
      const clings=h=>{const d=h.d,m=d.mind;WILD.start(d,(function*(){for(let i=h.tree||0;;i=(i+1)%3){h.tree=i;const q=tree(i),p=d.g.position;if(gap(p,q)>.5){if(gap(p,q)>2.4){WILD.pose(d,WILD.POSE.fire.panic,.1);yield*WILD.do.leap(d,lerp(p.x,q.x,.5),lerp(p.z,q.z,.5),1.1,.5,{face:way(p,q)});yield*WILD.do.go(d,q.x,q.z,4.4,.3,3)}else yield*WILD.do.go(d,q.x,q.z,3,.3,2)}
          m.aim=way(q,q.t);WILD.pose(d,WILD.POSE.fire.hug,.16);for(let t=0;t<3.1;t+=m.dt||D){m.flame=-.85+.25*S(now2*13);if(dice()<(m.dt||D)*5)puff(p.x+(dice()-.5)*.5,p.z+(dice()-.5)*.5,(dice()-.5)*.4,(dice()-.5)*.4);yield 0}h.hops=(h.hops||0)+1}})(),5)};
      for(;;){yield 0;const d=room||trip?1e9:gap(C0,you);if(!set&&d<62){set=true;put_('burned',()=>{for(const[r,f,o]of CHAR)STAGE().charred(r,f,o);for(const[r,f,R]of HOT)STAGE().burnt(r,f,R,Math.round(r*7+f)%60)});RAIN.over(C0.x,C0.z,24,HOT.map(([r,f,R])=>{const p=at(r,f);return[p.x,p.z,R]}))}
        if(set&&d>78&&!trip){set=false;drop('burned');RAIN.off();if(alive(blaze))drop_h(blaze);blaze=null}if(!set){yield .2;continue}
        if(!alive(blaze)){if(d<44&&!me.down){const q=tree(0);blaze=devil('fire',...RF(q),{fear:1,hp:280,wakes:0});blaze.keeps_=true;blaze.d.home={x:C0.x,z:C0.z};clings(blaze)}continue}
        if(me.down||room){drop_h(blaze);blaze=null;yield .5;continue}
        if(blaze.sees!==60){if(d<11.5&&free_()){if(!did('fireSeen')){unaim();yield*staged(function*(){const d=blaze.d,p=d.g.position,n0=blaze.hops||0;SCENE.at(13.4,230.1,cw<ch?.74:.58,{v:1.7});for(let t=0;t<7&&(blaze.hops||0)<n0+1;t+=D){turnsTo(p,4);yield 0}MIND.speak('You don’t want to burn anything. That’s the baker’s fear on you.',4.2);for(let t=0;t<4.6;t+=D){turnsTo(p,4);yield 0}WILD.mark(d,'!');d.mind.aim=way(p,you);yield .7});note('fireSeen')}
            blaze.sees=60;WILD.quit&&WILD.quit(blaze.d);wake(blaze.d);blaze.d.wait=.9}continue}
        hot(blaze);if(tamed(blaze))break}
      note('fire');RAIN.stop();yield*calms(blaze,function*(d){const p=d.g.position;WILD.start(d,(function*(){for(;;){d.mind.aim=way(p,you);yield .1}})(),5);const q=nears(d,.75);yield*goes(q.x,q.z,2,2.4);SCENE.at((RF(you)[0]+RF(p)[0])/2,(RF(you)[1]+RF(p)[1])/2+.3,cw<ch?.40:.34,{v:2.2});for(let t=0;t<.5;t+=D){turnsTo(p,7);yield 0}DOES.set({reach:1});yield .7;
        /* it holds on to her finger */WILD.pose(d,WILD.POSE.fire.hug,.3);const gl=put_('glow',()=>STAGE().halo(scene,(you.x+p.x)/2,p.y+.72,(you.z+p.z)/2,1.25,0)).v;for(let t=0;t<.8;t+=D){gl.material.opacity=.75*ease(t/.7);turnsTo(p,7);yield 0}WILD.mark(d,'heart');MIND.think('It’s only warm.',3);for(let t=0;t<2.6;t+=D){gl.material.opacity=.70+.06*S(now2*9);if(dice()<D*7)art.spark(gl.position.x+(dice()-.5)*.3,gl.position.y,gl.position.z+(dice()-.5)*.3,[0xffc24a,0xffe9a0][dice()*2|0],1,.8,.045);yield 0}DOES.set({reach:0});for(let t=0;t<.3;t+=D){gl.material.opacity*=.8;yield 0}drop('glow')});
      tick('fire','The burned ground','Fire is only warm again.');if(alive(blaze))fades(blaze);blaze=null;const f=()=>{if(room||gap(C0,you)>70)drop('burned');else later_.push(f)};later_.push(f)}

    /* ---- the Bear and the sled, in the berry woods, at night ---- */
    const SLED_=[-119.2,-5.4],SLEDYAW=look_(-119.2,-5.4,-112,-7.6),EDGE_=[-48.5,-5.6];let bear=null,sled=null;
    const sledAt=(r,f,y)=>{if(!sets.some(s=>s.name==='sled'))sled=put_('sled',()=>STAGE().sled(0,0,0)).v;const p=at(r,f);/* she may be at home while it's put there, and ground() is the floor in there */sled.position.set(p.x,art.lift(p.x,p.z),p.z);sled.rotation.set(0,y,0);return sled};
    function*theBear(){if(did('bear'))return;/* closed in the middle of the ride: then they've arrived by now */if(did('tame')){note('bear');return}while(!did('woodAsk'))yield .4;const C0=at(...SLED_);let set=false;
      for(;;){yield 0;const d=room||trip?1e9:gap(C0,you);if(!set&&d<62){set=true;sledAt(...SLED_,SLEDYAW)}if(set&&d>78&&!trip){set=false;drop('sled');sled=null;if(alive(bear))drop_h(bear);bear=null}if(!set||!DAY.night){yield .2;continue}
        if(!alive(bear)){if(d<44&&!me.down){const a=SLEDYAW+1.57;bear=devil('brute',...RF({x:C0.x+S(a)*1.15,z:C0.z+C(a)*1.15}),{fear:1,hp:325,wakes:0});bear.keeps_=true;const b=bear.d;b.home={x:C0.x,z:C0.z};b.yaw=a;WILD.start(b,(function*(){const m=b.mind;for(;;){m.go=null;m.aim=YAW-.2;WILD.pose(b,WILD.POSE.brute.sniff,.4);yield 2.4;WILD.pose(b,null,.3);yield 1}})(),4)}continue}
        if(me.down||room){drop_h(bear);bear=null;yield .5;continue}
        if(bear.sees!==60){if(d<11.5&&free_()){if(!did('bearSeen')){unaim();yield*staged(snaps_);note('bearSeen')}bear.sees=60;WILD.quit&&WILD.quit(bear.d);wake(bear.d);bear.d.wait=1}continue}
        hot(bear);if(tamed(bear))break}
      note('tame');unaim();yield*ride_()}
    /* every twig that snaps, and it roars at it */
    function*snaps_(){const b=bear.d,p=b.g.position,m=b.mind;let go=null;const twig=(x,z)=>{SND.play('snap',{x,z,v:1.2,r:.8,far:30,gap:0});for(let i=0;i<4;i++)art.spark(x,ground(x,z)+.15,z,[0x8a5f42,0xc39a64][i%2],1,1.6,.05)},roar=function*(x,z){WILD.mark(b,'!');m.aim=way(p,{x,z});yield .35;WILD.pose(b,WILD.POSE.brute.warn,.14);SND.play('brute.mad',{x:p.x,z:p.z,far:40,v:.9,gap:0});kick=.8;yield 1.25;WILD.pose(b,null,.2)};
      WILD.start(b,(function*(){for(;;){if(go){const g=go;go=null;yield*g}yield 0}})(),5);SCENE.at(SLED_[0]+.3,SLED_[1]+.2,cw<ch?.66:.52,{v:1.8});for(let t=0;t<1.1;t+=D){turnsTo(p,5);yield 0}
      /* one under her own foot */twig(you.x,you.z);go=roar(you.x+RT.x*3,you.z+RT.z*3);yield 2.1;{const q=at(SLED_[0]+3.2,SLED_[1]+1.6);twig(q.x,q.z);go=roar(q.x,q.z)}yield 1.1;MIND.speak('You’d never hurt anybody. And neither would he.',3.6);yield 1;go=(function*(){WILD.pose(b,WILD.POSE.brute.panic,.15);yield 2;WILD.pose(b,null,.2)})();yield 2.3;WILD.mark(b,'!');m.aim=way(p,you);yield .5}
    /* whoever pulls it: the rope is always tight. Gives back how much it moves */
    const nose_=()=>({x:sled.position.x+S(sled.rotation.y)*1.75,z:sled.position.z+C(sled.rotation.y)*1.75}),tows=p=>{const n=nose_(),x=p.x-n.x,z=p.z-n.z,l=Math.hypot(x,z),s=sled.position;sled.rotation.y=turn(sled.rotation.y,Math.atan2(p.x-s.x,p.z-s.z),1-Math.exp(-5*D));let v=0;if(l>.75){v=l-.75;s.x+=x/l*v;s.z+=z/l*v}s.y+=(ground(s.x,s.z)-s.y)*(1-Math.exp(-12*D));return v/(D||.016)};
    /* it takes the rope, and pulls her home. She sits on top of the logs, and she doesn't have to do anything */
    function*ride_(){const h=bear,C0=at(...SLED_);while(alive(h)&&!free_()&&!room)yield .1;
      if(alive(h)&&!room&&gap(h.d.g.position,you)<20){yield*staged(function*(){const d=h.d,p=d.g.position,m=d.mind;let pull=false,end=false,arrived=false;if(!sled)sledAt(...SLED_,SLEDYAW);const w=(TRAIL.way(C0.x,C0.z,...EDGE_)||[C0,at(...EDGE_)]).map(q=>({x:q.x,z:q.z}));const nose=()=>({x:sled.position.x+S(sled.rotation.y)*1.75,z:sled.position.z+C(sled.rotation.y)*1.75});
        WILD.start(d,(function*(){const q=nose();yield*WILD.do.go(d,q.x+S(sled.rotation.y)*.9,q.z+C(sled.rotation.y)*.9,2.2,.35,5);m.aim=sled.rotation.y+Math.PI;WILD.pose(d,WILD.POSE.brute.sniff,.3);yield 1.1;WILD.pose(d,null,.3);m.aim=way(p,you);WILD.mark(d,'note');while(!pull)yield .1;let i=1;while(i<w.length-1){while(i<w.length-1&&gap(w[i],p)<2.2)i++;const e=w[w.length-1],l=gap(e,p);WILD.do.send(d,w[i].x,w[i].z,Math.min(5.0,1.6+(now2-pull)*1.9,1.4+l*.55),.2);yield 0}m.go=null;arrived=true;while(!end)yield .1;for(;;){m.aim=way(p,you);yield .1}})(),6);
        /* both of them in the picture */const mid=(u,k,v)=>SCENE.shot({x:lerp(sled.position.x,p.x,u),z:lerp(sled.position.z,p.z,u),k,v});for(let t=0;t<7&&(t<2.4||gap(p,nose())>1.9);t+=D){mid(.5,cw<ch?.76:.60,2.2);turnsTo(p,4);yield 0}
        /* up on the logs */{const s=sled.position,a=sled.rotation.y+1.57,l=(you.x-s.x)*S(a)+(you.z-s.z)*C(a)<0?-1:1;yield*goes(s.x+S(a)*l*.95,s.z+C(a)*l*.95,3,4);DOES.set({sit:1});yield*hops_({x:s.x,z:s.z},s.y+.84,sled.rotation.y,.5)}mid(.5,cw<ch?.9:.7,2);
        const seat=()=>{you.set(sled.position.x-S(sled.rotation.y)*.10,sled.position.y+.84+.03*S(now2*17),sled.position.z-C(sled.rotation.y)*.10);yaw=turn(yaw,sled.rotation.y,1-Math.exp(-8*D))};rides={on(){seat()}};yield .5;pull=now2;let soft_=0;
        for(let t=0;t<40&&!arrived;t+=D){/* the rope is always tight */const n=nose(),x=p.x-n.x,z=p.z-n.z,l=Math.hypot(x,z),s=sled.position;const a=Math.atan2(p.x-s.x,p.z-s.z);sled.rotation.y=turn(sled.rotation.y,a,1-Math.exp(-5*D));if(l>.75){const v=(l-.75);s.x+=x/l*v;s.z+=z/l*v}s.y+=(ground(s.x,s.z)-s.y)*(1-Math.exp(-12*D));mid(.48,cw<ch?1.0:.80,4.5);const q=Math.hypot(x,z)>.5?1:0;soft_+=D;SND.loop('sled',Math.min(1,(now2-pull)*.6)*.8,0,1,.6);if(dice()<D*9*q)puff(s.x-S(sled.rotation.y)*.8+(dice()-.5)*.6,s.z-C(sled.rotation.y)*.8+(dice()-.5)*.6,(dice()-.5)*.5,(dice()-.5)*.5);yield 0}
        /* it lets go before the first house */end=true;yield .5;{const s=sled.position,a=sled.rotation.y+1.57;yield*hops_({x:s.x+S(a)*1.05,z:s.z+C(a)*1.05},ground(s.x+S(a)*1.05,s.z+C(a)*1.05),undefined,.42);DOES.set({sit:0})}rides=null;SCENE.at(...RF(you).map((v,i)=>(v+RF(p)[i])/2),cw<ch?.60:.50,{v:2});for(let t=0;t<1;t+=D){turnsTo(p,6);yield 0}WILD.pose(d,WILD.POSE.brute.sit,.4);WILD.mark(d,'heart');yield 1.6;WILD.pose(d,null,.3)})}
      note('bear');tick('sled','The berry woods','The sled is back at the edge of the village.',1);if(alive(h)){yield*offers_(h);if(alive(h)){/* and off between the trees */const d=h.d,q=at(-70,8);WILD.start(d,(function*(){yield*WILD.do.go(d,q.x,q.z,3.4,1,14)})(),5);fades(h)}}bear=null}

    /* ---- that day and that night ---- */
    DUE_[6]=()=>!(did('fire')&&did('bear'));
    const who_=k=>{const p=crew[k]||folk_(k);return p&&p.x<9e3&&!p.inside?[...RF(p),TALK.NAME[k].replace('The ','the ')]:null};
    /* whoever else wants to ask for something today. First she hears everybody out, and then she goes and gets all of it at once */
    const others_=()=>{const q=WORRY.now();return close_([...sv.jobs.filter(j=>!j.st&&!j.door).map(j=>who_(JOBS.job(j).w)),q&&q.st===0&&!q.door?who_(q.who):null])};
    const close_=l=>l.filter(q=>q).map(q=>[q,Math.hypot(...RF(room?PORCH:you).map((v,i)=>v-q[i]))]).sort((a,b)=>a[1]-b[1])[0]?.[0];
    function*guide6(){const to=q=>{if(!q)return;if(!aim||aim[2]!==q[2]||Math.hypot(aim[0]-q[0],aim[1]-q[1])>2){unaim();if(room||!near(q[0],q[1],3.2))goto_(...q)}else keepUp()},who=who_;
      while(!(did('burnGiven')&&did('woodGiven')&&did('fire')&&did('bear')&&DAY.day)){yield .35;if(NAVE.in||trip||acts)continue;
        if(DAY.day){const ask=close_([did('burnAsk')?null:who('baker'),did('woodAsk')?null:who('woodcutter')]);if(ask){to(ask);continue}
          const l=[...(did('burnGiven')||BAG.has('burn')?[]:['burn']),...(did('woodGiven')||BAG.has('rub')?[]:['rub'])];
          /* Fire is where the fireweed is */
          if(l.length){const o=others_();if(o){to(o);continue}if(!brews(...l))continue}else if(want==='pot'&&!BAG.cooking)want=null;
          const give=close_([!did('burnGiven')&&BAG.has('burn')?who('baker'):null,!did('woodGiven')&&BAG.has('rub')?who('woodcutter'):null]);if(give)to(give);else if(aim)unaim();
          if(did('burnGiven')&&did('woodGiven')&&!people_()&&free_()&&!SCENE.busy&&!alive(blaze)){yield 1.2;if(free_())DAY.fall()}}
        else if(DAY.night&&DUE_[6]())to(close_([did('bear')||did('tame')?null:[...SLED_,'the berry woods'],did('fire')?null:[...BURN_AT,'the burned ground']]))}}
    CH[6]=function*(){want=null;enters=null;ROAD=ROAD0;yield*together_(patient(BAKER_),patient(CUTTER_),theFire(),theBear(),guide6(),(function*(){while(!(DAY.day&&did('burnGiven')&&did('woodGiven')&&did('fire')&&did('bear'))){while(DAY.day)yield .3;yield*toBed()}})());drop('log');gone.clear();unaim()};

    /* ---- the next morning, and the innkeeper ----
       'burn', 'wood': they've thanked her. 'bigbag': two of everything at once. 'laughs': the Clown has done its trick, and she has laughed */
    const BAG_PIC=()=>`<svg viewBox="0 0 64 64" width="72" height="72" style="overflow:visible" aria-hidden="true">${$('bagb').querySelector('svg').innerHTML}</svg>`;
    const BURN_THX=()=>[['My hand doesn’t hurt anymore. And I’ve lit the oven. Me!','happy'],['I was nine when it burned. That’s very small, isn’t it?',null,[['Very small',()=>{GIFTS.bite('bread',2);note('burn');return[['You’ll get bread from me. Every day. Even on Sundays!','happy',null,pic_('bread')],...(GIFTS.had('r:dye:yellow')?[]:GIFTS.from('baker','r:dye:yellow',[]))]}]]]];
    const WOOD_THX=()=>[['You pulled my sled back? By yourself?',null,[['I’m stronger than I look',()=>{note('wood','bigbag');return[['… I’m strong, too. I suppose that’s all right.','happy'],['Here. I’ve made you a bigger bag. I can do small things, too.','happy',null,BAG_PIC()]]}]]]];
    /* the sled stands next to his house now */
    const SLEDHOME=[27.6,13.0],cutSled=()=>sledAt(...SLEDHOME,look_(...SLEDHOME,24.5,9.5));
    function*thanks_(k,at_,l,flag,tk,ts,near_){if(did(flag))return;while(!DAY.day||acts)yield .3;const p=sick_(k,at_,null);if(near_)near_(p);yield*hear(k,l);note(flag);p.idle=()=>[LINES.bubble(LINES.talkOf(k)[0])];p.off={stay:true};tick(tk,TALK.NAME[k],ts);yield .5}
    /* she smiles and moves her lips, and nothing comes out. The little girl talks for her */
    const INN_ASK=()=>[['Mama says sit down, love.'],['Mama says the soup’s good today.'],['Mama’s crying, but she says she isn’t.','scared',[['I’ll make her something',()=>[['Something laughs at night. Over at the travelling show. Mama thinks it’s laughing at her.','scared']]]]]],INN_GIVE=()=>[['Is that for Mama?',null,[['For her voice',()=>[['Mama says thank you.','happy']]]],pic_('syrup')]];
    /* her little girl comes running, she's the only one of them who can still ask */const INN_CALL=()=>[['Mama doesn’t talk anymore. She only moves her mouth.','scared',[['I’m coming',()=>[['She’s in front of the inn. Hurry!','scared']]]]]];
    function*innkeeper_(){if(did('innGiven'))return;while(!DAY.day||acts)yield .4;if(!did('innCall')&&!did('innAsk')){const p=yield*comesUp_('girl',INN_CALL(),'Apothecary! Apothecary!',[1.6,6.9]);note('innCall');QUEST.kick();leaves(p,[at(2.55,8.10)],3.4);for(let t=0;t<9&&crew.girl===p&&p.off&&!room&&gap(p,at(2.55,8.10))>.8;t+=D)yield 0;p.off=false}let M=null,G_=null;const set=()=>{M=sick_('innkeeper',[3.30,8.85,2.9,4.5,.25],(W,p)=>{/* her mouth opens and closes, and that's all */const u=now2%2.7;W.mood=u<1.7?(S(now2*9)>0?'scared':'happy'):'happy';W.hx+=.04*S(now2*5)*(u<1.7?1:.2)});G_=sick_('girl',[2.55,8.10,2.4,4.5,.25],null)};
      const still=()=>{M.idle=()=>[['…','happy']]};set();still();
      if(!did('innAsk')){yield*hear('girl',INN_ASK);note('innAsk')}/* and if she has asked for something herself, she can still say that */const quiet=()=>JOBS.says(G_)||[['Mama says sit down, love.']];G_.idle=quiet;
      while(!did('innGiven')){yield .25;if(!DAY.day)continue;if(crew.girl!==G_||crew.innkeeper!==M){set();still();G_.idle=quiet}if(BAG.has('syrup')){G_.idle=null;yield*hear('girl',INN_GIVE,{sign:'cure'});BAG.add('syrup',-1);note('innGiven');G_.idle=quiet;if(sv.brew==='syrup')sv.brew=null;tick('syrup','The innkeeper','She has something for her voice.')}}
      while(DAY.day)yield .4;for(const p of[M,G_])if(crew[p.kind]===p)p.off={stay:true}}

    /* ---- the Clown, at the travelling show, at night ----
       It laughs from behind one wagon, then from behind the other one, and then from the tent. The closer she comes the slower it gets, and from close up it's sobbing */
    const SHOW_=[98.5,-103.5],FROM_=[[90.6,-101.4],[107.4,-102.2]],TENT_C=[98.9,-100.4];let clown=null,hunt_=null,lost_=0;
    function*theClown(){if(did('clown'))return;while(!did('innGiven'))yield .4;const C0=at(...SHOW_);let st=-1,order=null,w=0,puffed=0;
      const voice=(q,k)=>{const l=gap(q,you),u=lim((l-4)/20,0,1),r=lerp(.62,1.0,u);SND.play('hexer.mad',{x:q.x,z:q.z,far:52,v:lerp(.75,.95,u),r,gap:0});shout({x:q.x,z:q.z,o:{tall:1.5,g:{position:new THREE.Vector3(q.x,ground(q.x,q.z)+.3,q.z)}}},k<2?u>.55?'HA HA HA!':'Ha … ha … ha …':'… hic …',1.5)};
      for(;;){yield 0;const d=room||trip?1e9:gap(C0,you);if(!DAY.night||d>46){hunt_=null;if(alive(clown)&&d>70){drop_h(clown);clown=null}if(!alive(clown))st=Math.min(st,-1);yield .2;continue}
        if(me.down){if(alive(clown)){drop_h(clown);clown=null}yield .5;continue}
        if(!alive(clown)){if(did('clownSeen')||st===2){clown=devil('hexer',...TENT_C,{fear:1,hp:295,wakes:0});clown.keeps_=true;const c=clown.d;c.home={x:at(...TENT_C).x,z:at(...TENT_C).z};c.yaw=YAW+2.6;WILD.start(c,(function*(){const m=c.mind;for(;;){m.go=null;m.aim=YAW+2.6;WILD.pose(c,WILD.POSE.hexer.sit,.2);yield .5}})(),5);st=2;w=.4}
          else{if(st<0){order=[...FROM_].map(q=>at(...q)).sort((a,b)=>gap(a,you)-gap(b,you));st=0;w=.3}const q=order[st];hunt_=q;/* she can't find it: then the lights help a little */if((lost_+=D)>18&&!aim)goto_(...RF(q),'the laughing');if((w-=D)<0&&!sh){voice(q,st);w=2.3+(1-lim(gap(q,you)/20,0,1))*1.4}
            /* there's nobody there. Only a small cloud, and it's already laughing somewhere else */if(gap(q,you)<5.2&&free_()){hush_();SND.play('hexer.calm',{x:q.x,z:q.z,v:.8,r:.9});for(let i=0;i<7;i++)puff(q.x,q.z,S(i*.9)*1.6,C(i*.9)*1.6);yield 1.1;st++;w=.2;lost_=0;hunt_=null;unaim()}continue}}
        /* from up close it's sobbing */
        const c=clown.d,p=c.g.position;hunt_=clown.sees!==60?p:null;if(clown.sees!==60){if((w-=D)<0){w=1.6;SND.play('hexer.hurt',{x:p.x,z:p.z,far:26,v:.55,r:.78,gap:0});if(!sh&&d<20)shout({x:p.x,z:p.z,o:{tall:1.3,g:{position:p}}},'… hic …',1.1)}c.g.rotation.z=.03*S(now2*11);
          if(gap(p,you)<7.5&&free_()){unaim();if(!did('clownSeen')){yield*staged(function*(){const q=nears(c,2.3);SCENE.shot({x:lerp(p.x,q.x,.45),z:lerp(p.z,q.z,.45),k:cw<ch?.66:.52,v:1.9});yield*goes(q.x,q.z,2.1,3.4);for(let t=0,n=.3;t<2.2;t+=D){turnsTo(p,5);if((n-=D)<0){n=1.2;SND.play('hexer.hurt',{x:p.x,z:p.z,far:26,v:.5,r:.74,gap:0});WILD.mark(c,'drop')}yield 0}MIND.speak('You can’t stop laughing, can you?',3.2);yield 2.7;WILD.mark(c,'!');c.mind.aim=way(p,you);yield .7});note('clownSeen')}
            clown.sees=60;WILD.quit&&WILD.quit(c);wake(c);c.wait=.9}continue}
        hot(clown);if(tamed(clown))break}
      hunt_=null;note('clown');unaim();yield*calms(clown,function*(d){const p=d.g.position,m=d.mind;let laughed=false,fell=false;const q=nears(d,2.0);SCENE.shot({x:lerp(p.x,q.x,.45),z:lerp(p.z,q.z,.45),k:cw<ch?.62:.50,v:2.2});yield*goes(q.x,q.z,2.4,3);
        /* its best trick, and then over its own shoes */
        WILD.start(d,(function*(){m.aim=way(p,you);WILD.pose(d,WILD.POSE.hexer.bow,.3);yield 1;WILD.pose(d,WILD.POSE.hexer.juggle,.25);yield 1.8;m.turnWay=1;WILD.pose(d,WILD.POSE.hexer.wheel,.16);const a=d.yaw+1.57;yield*WILD.do.leap(d,p.x+S(a)*1.1,p.z+C(a)*1.1,.2,.62);WILD.pose(d,WILD.POSE.hexer.bonk,.08);SND.play('bump',{x:p.x,z:p.z,v:.8,r:.9});kick=.5;for(let i=0;i<6;i++)puff(p.x,p.z,S(i)*1.6,C(i)*1.6);fell=true;yield 1.6;WILD.pose(d,WILD.POSE.hexer.sit,.3);m.aim=way(p,you);while(!laughed)yield .1;WILD.mark(d,'note');WILD.pose(d,WILD.POSE.hexer.clap,.2);yield 2;WILD.pose(d,WILD.POSE.hexer.jig,.2);for(;;)yield 1})(),6);
        for(let t=0;t<9&&!fell;t+=D){turnsTo(p,5);yield 0}/* she can't help it */yield .6;laughed=true;
        DOES.set({laugh:1});EARS.laughs&&EARS.laughs();for(let t=0,n=0;t<2.7;t+=D){turnsTo(p,5);if((n-=D)<0){n=.5;art.spark(you.x+(dice()-.5)*.5,you.y+1.6,you.z+(dice()-.5)*.5,[0xffe2a0,0xffb0d8][dice()*2|0],1,1.5,.05)}yield 0}DOES.set({laugh:0});WILD.mark(d,'heart');yield .9});
      note('laughs');tick('hexer','The travelling show','Somebody has laughed with The Clown.',1);if(alive(clown))fades(clown);clown=null}
    DUE_[7]=()=>!did('clown')||!did('laughs')&&alive(clown);
    function*guide7(){const to=q=>{if(!q)return;if(!aim||aim[2]!==q[2]||Math.hypot(aim[0]-q[0],aim[1]-q[1])>2){unaim();if(room||!near(q[0],q[1],3.2))goto_(...q)}else keepUp()},who=who_;
      while(!(did('clown')&&DAY.day)){yield .35;if(NAVE.in||trip||acts)continue;
        if(DAY.day){const ask=close_([did('burn')?null:who('baker'),did('wood')?null:who('woodcutter')])||(did('innAsk')||!did('innCall')?null:who('girl'));if(ask){to([ask[0],ask[1],ask[2]==='the little girl'?'the innkeeper':ask[2]]);continue}
          if(!did('innAsk')){if(aim)unaim();continue}if(!did('innGiven')){if(!BAG.has('syrup')){const o=others_();if(o)to(o);else brews('syrup');continue}if(want==='pot'&&!BAG.cooking)want=null;const q=who('girl');if(q)to([q[0],q[1],'the innkeeper']);continue}
          if(aim)unaim();if(!people_()&&free_()&&!SCENE.busy){yield 1.2;if(free_()&&!people_())DAY.fall()}}
        else if(DAY.night&&!did('clown')&&!alive(clown)&&!hunt_)to([...SHOW_,'the travelling show'])}}
    /* every morning there's fresh bread in front of her door */
    let crumbs=-1;function breadStep(){if(!did('burn')||sv.ch>11||!DAY.day||crumbs===sv.day)return;if(crumbs<0&&!room){crumbs=sv.day;return}if(room||trip||acts||gap(you,PORCH)>7)return;crumbs=sv.day;if(BAG.count('bread')<5){GIFTS.bite('bread');float(you.x,you.z,you.y+2.1,'+1 Fresh bread','#ffe08a');SND.play('got',{i:2})}}
    CH[7]=function*(){want=null;enters=null;ROAD=ROAD0;for(const k of['innkeeper','girl'])gone.delete(k);if(DAY.day)asks2_('digger');
      yield*together_(thanks_('baker',BAKER_.at,BURN_THX,'burn','bread','It doesn’t hurt anymore.'),thanks_('woodcutter',[26.05,13.9,23.5,10.5,.3],WOOD_THX,'wood','sled','He has his sled back.',()=>cutSled()),innkeeper_(),theClown(),guide7(),(function*(){while(!(DAY.day&&did('clown'))){while(DAY.day)yield .3;yield*toBed()}})());drop('sled');sled=null;gone.clear();unaim()};

    /* ================= scene 9: the way home that doesn't fit =================
       The inn, before it opens: the chairs are still on the tables. She has her voice back, and there's something she has never told anybody.
       'syrup': she's well again. 'strayed': she has told her about that night. 'line': the map shows how he went home */
    let host_=null,kid_=null;const INNDOOR=()=>{const d=NAVE.ROOMS.inn.door;return[d.or,d.of]};
    const hostIn=()=>{const C_=NAVE.C,S_=STAGE(),M=S_.inn('innkeeper',-.62,-.42,.10,'calm',C_.y,'free'),w0=M.wear,c=S_.cup(0,0,0,1);if(c.parent)c.parent.remove(c);M.o.g.add(c);c.position.set(.10,.78,.36);M.wear=W=>{w0&&w0(W);W.rx=-1.05;W.lx=-.95;W.lz=.35;W.hx+=.10};M.nave=M.still=true;if(did('strayed'))M.tell=[LINES.bubble(LINES.talkOf('innkeeper')[0])];cast.push(M);host_=M;
      /* and on the stairs, wide awake */const G_=S_.inn('girl',-3.05,1.12,1.25,'calm',C_.y+.54,null);S_.nolamp(G_);G_.o.up.position.y-=.10;G_.nave=G_.still=true;if(did('line'))asks_(G_);cast.push(G_);kid_=G_;return M};
    /* they're in there as long as somebody is there to see it */
    const hostStep=()=>{if(host_&&!(NAVE.in&&NAVE.kind==='inn')){dismiss(host_);if(kid_)dismiss(kid_);host_=kid_=null}};
    const STRAYED=M=>by(M,['It’s quiet out there. And I can talk again. What did you give me, love?','happy',[['Honey, mostly',()=>by(M,['You were in church. You heard what the Father said.'],['It’s true. My girl had a fever. It was the middle of the night, and I sent for the old apothecary.'],['He came. Of course he came. He sat with her until the fever broke. He even sang.'],
      ['Then he took his lantern and went home. And in the morning they found him in the woods.','scared',ask2('It wasn’t your fault',by(M,['If I hadn’t sent for him, he’d have been in bed.','scared']),'Did anybody go with him?',by(M,['No, love. I’ve thought about that every single day.','scared']),by(M,['He strayed, the Father says. But he was only out there because of my girl.','scared'],['I’ve never been so scared. The Father had preached that evening. About mothers.','scared']))])]]]);
    function*theInn(){for(const k of['innkeeper','girl'])gone.add(k);note('syrup');
      if(!did('strayed')){enters=k=>{if(k==='inn')unaim()};goto_(...INNDOOR(),'the inn');
        for(;;){yield 0;if(NAVE.in&&NAVE.kind==='inn'&&host_&&!trip&&free_()){const M=host_,C_=NAVE.C;
            yield*staged(function*(){SCENE.shot({x:-.95,y:C_.y+.85,z:.05,k:cw<ch?.56:.50,v:1.8});yield*goes(-1.40,.36,2.1,4);M.still=false;M.face=way(M,you)+.30;for(let t=0;t<.5;t+=D){turnsTo(M,6);yield 0}yield*says(STRAYED(M));yield .5;yield*thinks('He preached that evening, too. So there were sick ones out there.',3.8);yield .2;yield*thinks('He walked home from here that night.',2.6)});note('strayed');break}
          if(!NAVE.in&&!trip)keepUp()}}
      /* she looks it up herself */
      let w=0;while(!did('line')){yield 0;if(trip||room&&!NAVE.in&&false)continue;if(chart.hidden){if(!tip_&&free_()&&!SCENE.busy)hint('Open your map',press(()=>mid('mapb')));if(tip_&&(w-=D)<=0){w=1.75;flash('map')}continue}
        done();yield .35;const q=at(...INNDOOR()),l=TRAIL.way(q.x,q.z,...RF(PORCH))||[q,PORCH];WAYLINE.show([q,...l,{x:PORCH.x,z:PORCH.z}]);while(!chart.hidden&&!WAYLINE.done)yield 0;if(chart.hidden)continue;
        WAYLINE.says('That’s the way home. I walk it every day.');yield 3.2;if(chart.hidden)continue;WAYLINE.says('So what was the old apothecary doing in the woods?');yield 3.2;if(chart.hidden)continue;WAYLINE.says('In clean boots.');yield 2.4;note('line')}
      while(!chart.hidden)yield 0;/* somebody on the stairs is wide awake */yield .7;if(kid_)asks_(kid_,true);enters=null;while(NAVE.in||trip)yield .2;gone.delete('innkeeper')}
