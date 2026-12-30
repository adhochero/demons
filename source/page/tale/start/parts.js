    /* 1: up the dock to her, and she tells you why she's here. If you walk off instead she runs after you */
    function*(){const E=lead('farmer');if(fresh){const p=at(52.4,-138.9),q=at(51.55,-128.1);goOut(p.x,p.z,YAW+Math.PI);put(E,q.x,q.z,YAW+.1);luggage()}goal=E;E.idle=GREET;TALK.forget(E);
      give('stick');yield .25;E.wave=1.5;shout(E,'Over here!',2.4);hint('Drag to walk',SHOW.drag);let l=0;while(l<1.8){l+=Math.hypot(vel.x,vel.z)*D;yield 0}done();
      let t=0,near=false,idle=0;while(!TALK.heard(E)){if(TALK.on()){done();t=0;near=false;const was=TALK.talks();yield 0;/* you left in the middle of it. She waits */if(was&&!TALK.on()&&!TALK.heard(E))shout(E,'I wasn’t finished!',2);continue}const q=gap(you,E);
        /* past her, and on */if(q>9&&you.x*F.x+you.z*F.z>-131.5||q>16){done();yield*after(E,GREET);break}
        /* still standing there: once more */if(!near){if(Math.hypot(vel.x,vel.z)>.4){idle=0;if(tip_)done()}else if((idle+=D)>7&&!tip_)hint('Drag to walk',SHOW.drag)}/* she has walked off again */else if(q>7||q>2.4&&!reach_(E)){near=false;t=3;idle=4;done()}
        if(q<4.8&&!near&&(q<2.4||reach_(E))){near=true;hint('Tap her to talk',SHOW.tap(()=>({x:E.x,y:E.o.g.position.y,z:E.z,h:E.o.tall}),()=>[[E.o,()=>TALK.ask(E)]]))}
        if(!near&&!sh&&(t+=D)>7){t=0;E.wave=1.5;shout(E,'Over here!',2)}/* she can start, too */if(near&&(t+=D)>12&&q<3.2&&!TALK.on()){t=0;TALK.ask(E)}yield 0}
      done();E.idle=null;if(!on||gone_)return;yield .15},
    /* 2: she walks you home. By the road a Fangs plays with its stick, and it's happy to see you. She isn't happy to see it. Wherever else you go she comes along, and so does the Fangs */
    function*(){const E=fresh?stand(4,8):lead('farmer');give('stick');E.idle=()=>[['Come on. It isn’t far. Well. It is a bit far.']];const h=guest('imp',...LAWN),d=h.d,p=d.g.position;h.wakes=()=>0;d.easy=true;carry(d);WILD.start(d,fun(d),4);let roam=0;
      yield*follow(E,FANGS-1.5,[[7,'It’s a nice place. A bit dusty.'],[15,'We could really use an apothecary. Half the village can’t sleep any more.']],()=>{roam=me_.d>6.5||gap(you,E)>13||me_.s>FANGS+14?roam+D:Math.max(0,roam-D*.5);return gap(you,p)<7.2||gap(E,p)<3.4&&gap(you,p)<10.5||roam>8});
      /* you're somewhere else altogether. It has seen you anyway, and here it comes with its stick */
      if(gap(you,p)>10.5){const q=from(you,9,17,.5);p.set(q.x,ground(q.x,q.z),q.z);d.home={x:q.x,z:q.z};d.yaw=way(q,you);if(gap(E,you)>12){const u=from(you,7,16,-.3);put(E,u.x,u.z,way(u,you))}for(let t=0;t<5&&gap(E,you)>3;t+=.2){come(E,-1.6,.5,7.4);yield .2}}
      E.waits=true;E.to=null;E.road=null;E.eye=p;shout(E,'Oh no. Don’t look at it.',2);look={o:d,k:.42};for(let t=0;t<1.5;t+=D){E.fear=Math.min(.35,E.fear+D);yield 0}
      WILD.start(d,fetch(d),4);let t=0;while(gap(p,you)>3.1&&t<5){t+=D;yield 0}
      /* and that's all it takes */
      E.fear=1;shout(E,'A DEVIL!',1.7);E.to=flees(E,p,7,3.4);yield .5;WILD.start(d,(function*(){const m=d.mind;m.go=null;m.aim=way(p,you);WILD.pose(d,K().dizzy,.2);yield 1e9})(),4);gather(d);yield .85;lets();WILD.mark(d,'!');WILD.start(d,(function*(){WILD.pose(d,K().panic,.12);yield 1e9})(),4);yield .75;look=null},
    /* 3: it goes for you. Run, roll, lock on, attack. And then the other three, each at the right moment: the ward when something is about to hit you, then the cold, and the big one last */
    function*(){let h=mine[0];const E=fresh?stand(FANGS+4,FANGS+9):lead('farmer');give('stick');if(!h){const q=on_(FANGS-1.5);h=guest('imp',RT.x*q.x+RT.z*q.z,F.x*q.x+F.z*q.z);h.d.fear=h.d.dark.value=1;prop('stick',h.d.g.position.x+.5,h.d.g.position.z,LIES,.055);yield .4}
      const d=h.d,p=d.g.position,q={},R=ROAD.length*2-4;let ready=false;h.wakes=()=>ready?30:0;d.easy=true;d.max=d.hp=120;E.idle=null;E.fear=1;E.to=E.eye=null;E.waits=false;/* along the road, or simply away from it */if(me_.d<6){E.road=me_.s+40;E.rush=7.4}else{E.road=null;E.to=flees(you,p,16,7.4)}goal=E;
      /* run */
      WILD.start(d,hunt(d,q),4);while(gap(p,you)>5.4)yield 0;give('stam');shout(E,'Run!',1.4);slow(()=>.05*lim((gap(p,you)-1.1)/1.2,0,1),you);hint('Pull it well past the edge to run!',SHOW.run);
      /* a thumb that is out there already shouldn't be done before you've read it */
      yield*real(.9);give('run');while(!running){if(pad.id!==null)evalPad();yield 0}done();fast();q.go=true;
      /* roll */
      while(q.ph!=='leaps')yield 0;give('roll');/* the first one goes all the way */st.v=Math.max(st.v,60);E.road=E.to=null;E.rush=0;E.eye=p;const r0=rolls;slow(()=>lim((.60-(q.u||0))*.35,0,.05),{x:q.x,z:q.z});hint('Flick to roll!',SHOW.flick);while(rolls===r0)yield 0;done();fast();while(q.ph!=='dizzy')yield 0;/* well in the picture, or nobody knows what to tap on */for(let t=0,w=0;!(inView(d)&&gap(p,you)>1.5||t>5&&sees(d))||gap(p,you)>5.4||dg;t+=D){/* it has lost her, or can't get to her from there */if(gap(p,you)<5.4){w=0;/* right there, but at the edge of the picture */if(t>2.5)look={o:d,k:.5}}else{look=null;if((w+=D)>5||gap(p,you)>13){w=0;again_(d)}}yield 0}
      /* lock on, and attack */
      look={o:d,k:.5};yield .15;give('heart');slow(()=>.05,p);aims=true;const aim=()=>hint('Tap it to lock on',SHOW.tap(()=>({x:p.x,y:0,z:p.z,h:d.k.h}),()=>d.stun?[]:[[d,()=>{target=d}]]));target=null;aim();while(target!==d)yield 0;give('s0');hint('Swipe up to attack!',SHOW.swipe[0]);const sent=()=>me.cd[0]>0||shots.length>0||d.hp<d.max;
      while(!sent()){if(target!==d){aim();while(target!==d)yield 0;hint('Swipe up to attack!',SHOW.swipe[0])}yield 0}done();fast();look=null;ready=true;
      /* n: which of the other three comes next, w: how long since the last one. It doesn't go down before you've had all of them */
      let idle=0,told_=false,help=0,n=no('s2')?0:no('s3')?1:no('s1')?2:3,w=0;const fits=t=>gap(p,you)<RANGE-1.5&&inView(d)&&!me.down&&!dg&&!(me.cast>0)&&!teles.some(q=>q.dur-q.t<t);
      while(!d.stun){me.hp=Math.max(me.hp,24);d.home.x=p.x;d.home.z=p.z;w+=D;if(n<3)d.hp=Math.max(d.hp,95);
        if(n<3&&d.mad&&!me.down&&!dg){let l=null;
          if(n===0){const t=w>1.2&&teles.find(t=>t.d.mad&&t.kind!=='o'&&t.dur-t.t<.42&&t.dur-t.t>.14&&(under(t)||w>7));if(t)l=L.ward(t)}
          else if(n===1){if(w>1.8&&me.cd[3]<=0&&fits(.5))l=L.frost(d)}
          else if(w>2&&me.cd[1]<=0&&fits(.6))l=L.blast(d);
          if(l){done();help=0;idle=0;yield*l;if(!no(['s2','s3','s1'][n]))n++;w=0;if(n>2)shout(E,'Get it!',1.6);continue}}
        /* nobody gets away from it */
        if(gap(p,you)>14&&!d.run&&!d.dash&&!d.rush&&!d.wind&&!me.down){again_(d);if(gap(E,you)>22&&unseen(E)){const u=from(you,8,17);put(E,u.x,u.z,way(u,you))}}
        if(!d.mad&&!shots.length&&!me.down)wake(d);const e=way(p,E),l=gap(p,E);E.eye=p;if(l<5.5&&!E.to){const o={x:E.x+S(e)*3,z:E.z+C(e)*3};solid(o,.4);E.to={x:o.x,z:o.z,v:3}}
        /* she seems to have forgotten how */idle=me.cd[0]>0||shots.length?0:idle+D;{const k=idle>3.6&&!me.down?target===d?1:2:0;if(k!==help){help=k;if(!k)done();else if(k===1)hint('Swipe up to attack!',SHOW.swipe[0]);else aim()}}
        if(!told_&&!sh&&n>2&&d.hp<d.max*.35){told_=true;shout(E,'Keep going!',1.6)}yield 0}done();target=null},
