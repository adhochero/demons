    /* ================= Part 1, scene 1: the road =================
       The boat, the farmer, and the first of them. See play: after a reload it starts at the beginning of the part you were in */
    const GREET=()=>[['You must be the new apothecary!','happy'],['I told the others I’d walk you up. It’s not far. Well. It’s a bit far.','happy'],['Follow me.','happy']];
    /* she only gets to the end of the sentence when it's too late */
    const ONWAY=()=>{const road=[['More every year, dear. But not on the road!'],cuts(['Never on the …'],.25)],devils=['Are there many devils here?',()=>road];
      return[['You’ll like it here. Good soup, good people.','happy'],['And the priest looks after us.','happy',[['What happened to the last apothecary?',()=>[['A devil got him, poor man. In the woods, at night. It’s been a month now.','scared'],['The priest says that he strayed from the path.',null,[devils]]]],
        /* she doesn't have to ask for him, she hears about it either way */['Are there many devils here?',()=>[['One of them got the last apothecary, dear. In the woods, at night. It’s been a month now.','scared'],['The priest says that he strayed from the path.'],...road]]]]]};
    /* where the bushes shake, where it comes out on the road, and where the farmer's shoe and her own bag end up */
    const BUSH=at(38.4,-86.9),COMES=at(35.5,-91.5),SHOE=at(37.3,-93.1),PUT=at(38.5,-95.3),SEAT=at(39.5,-93.4);
    /* the bushes shake: leaves fly off them */
    const rustle=(b,n=4)=>{const y=ground(b.x,b.z);for(let i=0;i<n;i++)art.spark(b.x+RT.x*(dice()-.5)*1.5+F.x*(dice()-.5)*.6,y+.5+dice()*.7,b.z+RT.z*(dice()-.5)*1.5+F.z*(dice()-.5)*.6,[0xb9c95c,0x8fae48,0xe2cf66,0x6f9440][dice()*4|0],1,2.1+dice(),.085)};
    /* the farmer has only one shoe on */
    function sock_(E,on){if(!E||!E.o)return;const g=E.o.g;if(E.sock){g.remove(E.sock);E.sock=null}if(on){const m=E.sock=art.prop('sock');m.position.set(-.150,0,0);g.add(m)}}
    const bagDown=()=>{const m=prop('bag',PUT.x,PUT.z,YAW-.5,ground(PUT.x,PUT.z)+.345);m.scale.setScalar(.86);return m},shoeDown=(x=SHOE.x,z=SHOE.z)=>prop('shoe',x,z,LIES+.5,ground(x,z)+.005);
    /* what stands around down there from the beginning: her trunk, the boat, and a stone by the road that's good for sitting on */
    const things_=()=>{luggage();prop('seat',SEAT.x,SEAT.z,YAW+.2,ground(SEAT.x,SEAT.z))};
    /* the one from the bushes */
    function fangs(b=COMES){const h=guest('imp',...RF(b)),d=h.d;h.wakes=()=>0;h.keeps_=true;d.easy=true;d.fear=1;d.dark.value=1;d.max=d.hp=130;return h}
    /* after a reload: she's standing there, and the farmer is long gone */
    function arena(){const q=on_(STOP-2);goOut(q.x,q.z,way(q,COMES));me_.s=STOP-2;things_();shoeDown();bagDown();DOES.carries(false)}
    const ROAD_=[
      /* 0: the boat brings her in, and somebody is already waiting */
      function*(){const a=at(57.2,-158),b=LAND,T_=7.2,dir=way(a,b),E=lead('farmer');goOut(a.x,a.z,dir);TRAIL.clear();sock_(E,false);DOES.carries(true);{const p=at(51.55,-128.1);put(E,p.x,p.z,YAW+.1)}things_();const m=boat(a.x,a.z,dir);rides={y:WATER,face:dir};hold=true;let v=0;
        for(let t=0,said=0;t<T_;t+=D){const u=t/T_,k=1-(1-u)*(1-u)*(1+.35*u),o=m.position,x=lerp(a.x,b.x,k),z=lerp(a.z,b.z,k);v=D>0?Math.hypot(x-o.x,z-o.z)/D:0;o.x=x;o.z=z;rock(m,v);bow(m,v,D);if(t>5.9&&!said){said=1;E.wave=1.5}yield 0}
        rides.a={x:you.x,y:you.y,z:you.z};rides.b=at(52.4,-138.9);rides.hop=0;SND.play('bump');SND.play('cloth',{at:.15});SND.play('step.wood',{at:.52,v:1.4,gap:0});SND.play('creak',{at:.6});while(rides)yield 0;hold=false},
      /* 1: up the dock to her. If you walk off instead she runs after you */
      function*(){const E=lead('farmer');DOES.carries(true);if(sv.look.hat==='witch')note('pointy');if(fresh){const p=at(52.4,-138.9),q=at(51.55,-128.1);goOut(p.x,p.z,YAW+Math.PI);put(E,q.x,q.z,YAW+.1);things_()}goal=E;E.idle=GREET;TALK.forget(E);
        give('stick');yield .25;E.wave=1.5;shout(E,'Over here!',2.4);hint('Drag to walk',SHOW.drag);let l=0;while(l<1.8){l+=Math.hypot(vel.x,vel.z)*D;yield 0}done();
        let t=0,near=false,idle=0;while(!TALK.heard(E)){if(TALK.on()){done();t=0;near=false;const was=TALK.talks();yield 0;/* you left in the middle of it. She waits */if(was&&!TALK.on()&&!TALK.heard(E))shout(E,'I wasn’t finished!',2);continue}const q=gap(you,E);
          /* past her, and on */if(q>9&&you.x*F.x+you.z*F.z>-131.5||q>16){done();yield*after(E,GREET);break}
          /* still standing there: once more */if(!near){if(Math.hypot(vel.x,vel.z)>.4){idle=0;if(tip_)done()}else if((idle+=D)>7&&!tip_)hint('Drag to walk',SHOW.drag)}/* she has walked off again */else if(q>7||q>2.4&&!reach_(E)){near=false;t=3;idle=4;done()}
          if(q<4.8&&!near&&(q<2.4||reach_(E))){near=true;hint('Tap her to talk',SHOW.tap(()=>({x:E.x,y:E.o.g.position.y,z:E.z,h:E.o.tall}),()=>[[E.o,()=>TALK.ask(E)]]))}
          if(!near&&!sh&&(t+=D)>7){t=0;E.wave=1.5;shout(E,'Over here!',2)}/* she can start, too */if(near&&(t+=D)>12&&q<3.2&&!TALK.on()){t=0;TALK.ask(E)}yield 0}
        done();E.idle=null;if(!on||gone_)return;yield .15},
      /* 2: she walks you up and talks on the way. It's only walking here, running comes when there's something to run from. Then she stops, and the bushes start to shake */
      function*(){const E=fresh?stand(5,9):lead('farmer');give('stick');DOES.carries(true);sock_(E,false);E.fear=0;E.idle=()=>[['It’s not far. Well. It’s a bit far.','happy']];let roam=0;
        yield*follow(E,STOP+1,[[8,'You’ve got big shoes to fill.',STOP-10],[18,'We all loved the last one.',STOP-5]],()=>{roam=me_.d>6||gap(you,E)>12?roam+D:Math.max(0,roam-D*.5);return me_.s>STOP-3.6&&me_.d<4&&gap(you,E)<5.6||roam>18},1.5);
        done();hush_();E.road=null;E.waits=false;E.to=null;yield*chat(E,ONWAY());if(!on)return;
        /* in the right place the bushes shake. Wherever else you've dragged her it just comes running */
        const here=gap(you,COMES)<11&&me_.d<5,B=here?BUSH:from(you,8,14,.6),O=here?COMES:(()=>{const a=way(you,B),q={x:you.x+S(a)*4.6,z:you.z+C(a)*4.6};solid(q,.5);return q})();
        DOES.set({});hold=true;target=null;E.eye=B;look={o:{x:(B.x+O.x)/2,z:(B.z+O.z)/2},k:.55,max:5};close=.18;SND.play('rustle',{x:B.x,z:B.z,v:1.2,far:30,gap:0});
        for(let i=0;i<10;i++){rustle(B,i<6?5:3);if(i===5)SND.play('rustle',{x:B.x,z:B.z,v:1,r:1.1,far:30,gap:0});E.fear=Math.min(.5,i*.06);yield .11}
        const h=fangs({x:B.x+F.x*.5,z:B.z+F.z*.5}),d=h.d,p=d.g.position;d.yaw=way(p,O);SND.play('imp.mad',{x:p.x,z:p.z,v:.55,r:.84,far:30,gap:0});SND.play('imp.hurt',{x:p.x,z:p.z,v:.34,r:1.15,far:30,at:.55,gap:0});
        /* something dark covers it and pulls at it. It shakes its head as if it hurts */
        WILD.start(d,(function*(){yield*DO().go(d,O.x,O.z,2.5,.2,4);h.out=true;for(;;){d.mind.aim=way(p,you);WILD.pose(d,K().shake,.12);yield .8;WILD.pose(d,K().dizzy,.2);yield .7;WILD.pose(d,K().panic,.15);yield 1;WILD.pose(d,null,.15);yield .25}})(),4);
        for(let t=0;t<3&&!h.out;t+=D){if(t<.5&&dice()<.5)rustle(B,2);yield 0}yield .5;shout(E,'… on the road.',1.7);yield 1.55;E.fear=1;shout(E,'RUN!',1.3);yield .22;
        /* she's gone before she has finished the word, and one shoe stays behind */
        {const x=E.x,z=E.z,l=(here?[on_(31),on_(19)]:[flees(E,p,16,7.4)]);leaves(E,l.map(q=>({x:q.x,z:q.z})),7.4);E.fear=1;yield .14;sock_(E,true);shoeDown(x,z);SND.play('plop',{v:.5,r:.8});puff(x,z,.5,.3);puff(x,z,-.5,.2)}
        /* she looks after her. Left, and right. Nobody */
        look.k=.20;look.free=true;close=.34;{const F_=crew.farmer;for(let t=0;t<1.35;t+=D){if(t<.8)turnsTo(F_||on_(20),7);else yaw=turn(yaw,YAW+.25,1-Math.exp(-7*D));yield 0}}DOES.set({turn:-1});yield .75;DOES.set({turn:1});yield .85;DOES.set({turn:0});yield .25;
        /* her bag down, and her sleeves up */
        DOES.set({bow:1});yield .42;{const a=YAW-.95,q={x:you.x+S(a)*.62,z:you.z+C(a)*.62};DOES.carries(false);const m=prop('bag',q.x,q.z,YAW-.5,ground(q.x,q.z)+.345);m.scale.setScalar(.86);SND.play('cloth');puff(q.x,q.z,.3,.3)}
        DOES.set({bow:0,sigh:1});yield .55;DOES.set({sigh:0,sleeves:1});SND.play('cloth',{at:.25,r:1.1});yield*thinks('All right. Nobody’s watching.',2.5);DOES.set({sleeves:0});look.k=.42;look.free=false;close=.22;for(const[l,s]of[['You’re not mean. You’re in pain.',2.6],['Let’s get that off you.',2]]){MIND.speak(l,s+.1);for(let t=0;t<s;t+=D){turnsTo(p,5);yield 0}}hold=false;look=null;close=0},
      /* 3: it goes for you. Roll out of the first one and run out of the second one. Then lock on, the Ward, the cold, attack, and the big one last. Each at the right moment */
      function*(){let h=mine[0];if(fresh)arena();give('stick');if(!h){h=fangs();yield .4}
        const d=h.d,p=d.g.position,q={go:true,t:1.25,again:1,wide:2};let ready=false;h.wakes=()=>ready?30:0;d.home.x=p.x;d.home.z=p.z;
        WILD.start(d,hunt(d,q),4);/* out of the first one, a breath, and out of the second one. Both go all the way */for(let i=0;i<=q.again;i++){while(q.n!==i||q.ph!=='aims'&&q.ph!=='leaps')yield 0;const r1=rolls;while(q.ph==='aims')yield 0;give('roll');st.v=Math.max(st.v,60);if(i&&rolls!==r1)continue;const r0=rolls;slow(()=>lim((.60-(q.u||0))*.35,0,.05),{x:q.x,z:q.z});hint(i?'Flick to roll again!':'Flick to roll!',SHOW.flick);while(rolls===r0)yield 0;done();fast()}
        /* another breath, and now it's a big one: out of there, as fast as she can. And one more, so she keeps running */let big=0;
        while(q.ph!=='dizzy'){if(q.ph!=='wide'||q.told){yield 0;continue}q.told=true;give('stam','run');st.v=Math.max(st.v,80);if(big++&&q.ran){goal=flees(you,p,6,1);hint('Keep moving! You’re hard to hit when you run.',SHOW.run);for(let t=0;q.ph==='wide';t+=D){if(running){if(slowly)fast()}else if(t>.7&&!slowly&&gap(you,q)<q.R+.2)slow(()=>.05,you);yield 0}done();fast();continue}/* first the red has to be seen. Who runs right away has understood */for(let t=0;t<.5&&!running;t+=D)yield 0;if(running)continue;const r0=rolls;goal=flees(you,p,6,1);slow(()=>.045,you);hint('Run out of the way! Pull it well past the edge.',SHOW.run);
          while(!running&&!(rolls!==r0&&gap(you,q)>q.R))yield 0;done();fast()}give('stam','run');
        /* well in the picture, or nobody knows what to tap on */for(let t=0,w=0;!(inView(d)&&gap(p,you)>1.5||t>5&&sees(d))||gap(p,you)>5.4||dg;t+=D){/* it has lost her, or can't get to her from there */if(gap(p,you)<5.4){w=0;/* right there, but at the edge of the picture */if(t>2.5)look={o:d,k:.5}}else{look=null;if((w+=D)>5||gap(p,you)>13){w=0;again_(d)}}yield 0}
        look={o:d,k:.5};yield .5;give('heart');slow(()=>.05,p);aims=true;const aim=()=>hint('Tap it to lock on',SHOW.tap(()=>({x:p.x,y:0,z:p.z,h:d.k.h}),()=>d.stun?[]:[[d,()=>{target=d}]]));target=null;aim();while(target!==d)yield 0;done();fast();look=null;ready=true;wake(d);
        /* n: which one comes next, w: how long since the last one. It doesn't go down before you've had all of them */
        const ORD=['s2','s3','s0','s1'];let moved=false,n=ORD.findIndex(k=>no(k)),w=0,idle=0,help=0,told_=false,said3=false,/* how long it leaves her alone. After every new spell there's time to look at what it did */rest=1.2,hits=false;if(n<0)n=4;const fits=t=>gap(p,you)<RANGE-1.5&&inView(d)&&!me.down&&!dg&&!(me.cast>0)&&!teles.some(q=>q.dur-q.t<t);
        while(!d.stun){me.hp=Math.max(me.hp,24);d.home.x=p.x;d.home.z=p.z;w+=D;if(n<4)d.hp=Math.max(d.hp,100);if((rest-=D)>0)d.wait=Math.max(d.wait||0,.35);/* and later it takes a breath after each attack */{const a=teles.some(t=>t.d===d)||!!d.dash||!!d.run||!!d.rush;if(hits&&!a)rest=Math.max(rest,1.3);hits=a}if(n===2&&w>.9&&w<1.2&&!tip_&&!moved){moved=true;say('Keep moving while you cast.',3)}
          if(n<4&&d.mad&&!me.down&&!dg){let l=null;
            if(n===0){const t=w>.9&&teles.find(t=>t.d.mad&&t.kind!=='o'&&t.dur-t.t<.42&&t.dur-t.t>.14&&(under(t)||w>7));if(t)l=L.ward(t)}
            else if(n===1){/* before she hits it for the first time */if(!said3&&w>.7&&!tip_){said3=true;MIND.speak('This won’t hurt you. It only hits the fear.',3.3)}if(w>4.1&&me.cd[3]<=0&&fits(.5))l=L.frost(d)}
            else if(n===2){if(w>3.9&&fits(.45))l=L.bolt(d)}
            else if(w>3.2&&me.cd[1]<=0&&fits(.6))l=L.blast(d);
            if(l){done();help=0;idle=0;yield*l;if(!no(ORD[n]))n++;w=0;rest=Math.max(rest,3.3);continue}}
          if(!told_&&n>2&&d.hp<d.max-12&&w>.5&&!tip_){told_=true;say('The bar is the fear on it. Every hit knocks some of it off.',4.4)}
          /* nobody gets away from it */
          if(gap(p,you)>14&&!d.run&&!d.dash&&!d.rush&&!d.wind&&!me.down)again_(d);if(!d.mad&&!shots.length&&!me.down)wake(d);
          /* she seems to have forgotten how */idle=me.cd[0]>0||shots.length?0:idle+D;if(n>2){const k=idle>3.8&&!me.down&&!slowly?target===d?1:2:0;if(k!==help){help=k;if(!k)done();else if(k===1)hint('Swipe up to attack!',SHOW.swipe[0]);else aim()}}yield 0}done();target=null},
      /* 4: that's enough. The slash, somebody's shoe, and the circle */
      function*(){let h=mine[0];if(fresh)arena();give(...BASE.filter(k=>k!=='meter'&&k!=='circle'&&k!=='book'));HELPBAR.first(0);if(!h){h=fangs();yield .1;stun(h.d)}const d=h.d,p=d.g.position;h.wakes=()=>0;h.keeps_=true;
        still=deep=hold=true;look={o:d,k:lean_(p,.5)};close=.16;yield .75;yield*tells_('That’s enough. Now hold still.',2.3);hold=still=false;close=0;
        while(d.fear){if(!d.stun&&!d.dead&&d.fear){/* she has walked off, and it got up again */stun(d)}if(gap(p,you)>13)again_(d);yield*L.slash(d);yield .1}
        /* one clear note, and it's quiet */SND.play('gift',{i:4,v:1,at:.35,gap:0});look={o:d,k:.5};
        const brings=function*(){const m=d.mind;if(!h.glad){WILD.peek(d,you,30);m.aim=way(p,you);yield*DO().hold(d,K().shake,.75,.1);yield .3;WILD.mark(d,'heart');WILD.pose(d,K().wag,.2);yield 1.2;h.glad=true}
          /* somebody has lost something! It brings it to her */
          if(!h.gave){const s_=props.shoe;if(s_&&s_.parent===scene){WILD.pose(d,null,.15);WILD.mark(d,'!');const q=s_.position;yield*DO().go(d,q.x,q.z,4.4,.44,6);m.aim=way(p,q);WILD.pose(d,K().bow,.15);yield .32;carry(d,'shoe');SND.play('got',{v:.5,gap:0});WILD.pose(d,null,.15);yield .1}
            for(let t=0;t<9;t+=m.dt){const q=gap(p,you);if(q<1.95)break;DO().send(d,you.x,you.z,q>6?5.4:3.8,1.7);yield 0}m.go=null;m.aim=way(p,you);WILD.pose(d,K().bow,.15);yield .4;lets('shoe',you);WILD.pose(d,K().wag,.2);h.gave=true}
          while(!h.may)yield 0;for(;;){yield*WILD.offer(d);yield .2}},
          /* she may hug it whenever she likes. After that it goes on with whatever it was doing, and the circle still comes */
          goesOn=()=>{if(alive_(h)&&d.mind&&!d.vow&&!HUG.with(d)&&d.mind.busy<5&&!d.mind.leap)WILD.start(d,brings(),5)};
        /* the wisps have reached her. A new bar comes up under the others, and they go into it. This first time a single devil is enough, and then she may keep one */
        const meets_=function*(){for(let t=0;t<3.5&&(t<.5||wisps.length);t+=D){goesOn();yield 0}for(let t=0;t<.25;t+=D){goesOn();yield 0}give('meter');HELPBAR.first(0);SND.play('pop',{v:.5,r:.9});for(let t=0;t<.55;t+=D){goesOn();yield 0}HELPBAR.first(1,true);for(let t=0;t<1.45;t+=D){goesOn();yield 0}SND.play('gift',{i:3,v:.8});say('You can accept a familiar now.',3.2)};
        goesOn();yield*meets_();for(let t=0;t<16&&!h.gave;t=HUG.with(d)?0:t+D){goesOn();yield 0}yield .35;yield*tells_('That shoe isn’t yours. … And it isn’t mine.',3.2);yield .3;yield*thinks('All that fear. I can make a circle out of it.',3.1);h.may=true;yield .15;look={o:d,k:flat()?.9:.4};
        for(let shown=null;!d.vow&&!owns('imp');){goesOn();const ok=d.offer&&gap(p,you)<6.5&&!HUG.with(d);if(ok!==shown){shown=ok;if(ok)hint('Draw a circle around it to keep it safe',SHOW.circle(()=>d.offer&&!d.vow?d:null));else if(d.offer||gap(p,you)>6.5){goal=p;hint('Go closer to it',SHOW.drag)}else done()}if(gap(p,you)>13){const q=from(you,7,14,0,false);if(q){p.x=q.x;p.z=q.z}}yield 0}
        done();give('circle','book');look={o:d,k:.3};/* that's what it was for */HELPBAR.first(0);while(d.vow&&!me.down)yield 0;look=null;
        /* it slips into her shadow, and for a moment the shadow has little ears */
        while(!pet&&!SHADE.who)yield .05;hold=true;yield .9;/* back on the road, where the ground is light and nothing is in the way of it */far(me_,you);{const q=on_(me_.s);if(me_.d>.9&&me_.d<9&&gap(q,you)<9)yield*TALE_goes(q.x,q.z)}if(pet)SHADE.hide();yield .55;yield*ears_(2.2,'Nobody’s fear can get to you in there.');yield .25;yield*ears_(2.3,'Stay in my shadow. People don’t understand.');hold=false;yield .3}];
    /* still there, and not in her book yet */
    const alive_=h=>!!h&&!!h.d&&!h.kept&&mine.includes(h);
    /* she walks there by herself. goes is further down */
    const TALE_goes=(x,z)=>goes(x,z,2.6,3.5);
    /* her shadow, with two ears. It falls towards the camera, so they can be seen, and they pop up, twitch and are gone again */
    let earM=null;function*ears_(T,t){if(!earM){const c=document.createElement('canvas');c.width=128;c.height=192;const x=c.getContext('2d');
        const g=(e,f)=>{x.fillStyle=f;x.beginPath();x.moveTo(64-17-e,8);x.bezierCurveTo(64-30-e,30,64-50-e,52,64-44-e,88);x.bezierCurveTo(64-40-e*.8,116+e,64+40+e*.8,116+e,64+44+e,88);x.bezierCurveTo(64+50+e,52,64+30+e,30,64+17+e,8);x.closePath();x.fill();
          for(const s of[-1,1]){x.beginPath();x.moveTo(64+s*(13-e*.7),98);x.quadraticCurveTo(64+s*(22-e*.9),140,64+s*(43+e*.1),184+e*1.2);x.quadraticCurveTo(64+s*(53+e*1.1),136,64+s*(43+e),82);x.closePath();x.fill()}};
        g(5,'rgba(190,140,255,.75)');g(0,'#1b0f33');earM=new THREE.Mesh(new THREE.PlaneGeometry(1.5,2.25).rotateX(-Math.PI/2).translate(0,0,1.0),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,opacity:0}));earM.renderOrder=3;scene.add(earM)}
      SCENE.at(you.x*RT.x+you.z*RT.z+.55,you.x*F.x+you.z*F.z-1.25,.50,{v:2.2});yield .7;MIND.speak(t,T+1);earM.visible=true;SND.play('rustle',{v:.5,r:1.2});
      for(let u=0;u<T;u+=D){const k=ease(u/.25)*(1-ease((u-T+.45)/.45)),up=1-Math.exp(-7*u)*C(u*13),w=(u>.9&&u<1.25||u>1.6&&u<1.85)?S(u*36)*.05:0;earM.position.set(you.x,you.y+.045,you.z);/* the way all shadows fall here */earM.rotation.y=YAW+.86+w;earM.scale.set(.96+w*.6,1,(.45+.55*up)*(1+w));earM.material.opacity=.86*k;yield 0}earM.visible=false;SCENE.free()}
