
    /* ================= the chapters ================= */
    /* where the things for the salve grow: her side of the river, next to the bridge. And the farmer's stall */
    const RIVER=[-57.2,-84.3],STALL=[3.4,-7.4];
    const KNEES=()=>[['There you are! Did you find something for my knees?','happy',[['Here, try this',()=>{BAG.add('salve',-1);note('knees');const p=folk_('farmer');art.spark(p.x,p.o.g.position.y+.5,p.z,0xbfe09a,8,1.8,.06);
      return[['What does it smell like? No, don’t tell me.','scared'],['Oh.'],['Oh! OH!','happy'],['Look at me! I’m seventy again!','happy'],['Here, carrots. An apothecary has to eat.','happy'],['And today I’m walking home. On my own two feet! Will you keep me company?','happy',[['I’d love to',()=>[['Come on, then. Try to keep up!','happy']]]]]]}]]]];
    const CH={
    /* 1: her own place. The recipes are on the table with the herbs, the map is on the round one */
    1:function*(){
      if(!room&&no('home')){aim=[...RF(PORCH),'your new place'];goal={x:PORCH.x-1.8,z:PORCH.z};while(!room){if(near(...RF(PORCH),11)&&free_()){if(!tip_)hint('Go in and have a look',SHOW.drag)}else{if(tip_)done();keepUp()}yield 0}done();unaim()}
      while(trip)yield 0;if(no('home')){give('home');yield .5;yield*thinks('Your new place. The cat was here first.',3.4)}
      if(sv.brew!=='salve'&&!BAG.has('salve')){want='herbs';yield*until(()=>sv.brew==='salve','The recipes are on the table with the herbs.')}
      want='map';yield .4;yield*until(()=>!no('map'),'There’s a map on the round table.');want=null;while(busy())yield .1},
    /* 2: what she can use glimmers a little. And once she has the last of it, one of them comes at her */
    2:function*(){if(!sv.brew)sv.brew='salve';let h=null,told_=did('river'),t=0;goto_(...RIVER,'the river');
      const comes_=()=>!did('river')&&no('odd')&&!room;
      while(!BAG.ready('salve')||comes_()||alive(h)&&!h.d.odd&&(h.d.stun||h.d.fear)||unrest()){t+=.2;keepUp();
        if(!told_&&near(...RIVER,12)&&free_()){told_=true;say('What you can use glimmers a little. Tap it to pick it.',5)}
        if(h&&(room||me.down)){drop_h(h);h=null}hot(h);
        if(comes_()&&BAG.ready('salve')&&!BAG.going&&free_()&&art.waterAt(you.x,you.z)>.2&&!near(...RF(PORCH),9)){note('river');yield .5;h=ambush('imp',{hp:165});h.d.easy=true;yield .4}
        /* and that's where it stays, see fallen_ */if(h&&alive(h)&&h.d.odd)h=null;
        yield .2}
      /* she won't kill it: see odd(), in the lessons */
      while(!free_())yield .1;unaim();yield .5;say('That’s everything for the salve. Home, to the pot!',4.4)},
    /* 3: first she cuts it, then she stirs it */
    3:function*(){if(!sv.brew)sv.brew='salve';if(!room){goto_(...RF(PORCH),'your pot');while(!room||NAVE.in){keepUp();yield .3}unaim();while(trip)yield 0}
      want='pot';yield*until(()=>BAG.has('salve'),'Put it all in the pot.');want=null;yield .3;yield*thinks('A knee salve. And it only smells a little.',3.2)},
    /* 4: to the farmer with it. And on the way there it is again, up on its feet, right where she left it */
    4:function*(){let h=null,up=0,said=false;const past=()=>R_(you)>-42&&!near(0,0,40)&&!onBridge()&&!near(...FIRE_,20),shows=p=>{const[x,y]=onScreen(p.x,.8,p.z);return x>22&&x<cw-22&&y>84&&y<ch-60};goto_(...STALL,'the farmer');yield*until(()=>!room,'The farmer is waiting for this in the village.',{every:12});
      while(!near(0,0,37)||no('smoke')&&(unrest()||alive(h)&&(h.d.stun||h.d.fear)&&!h.d.odd)){keepUp();hot(h);
        if(h&&(room||me.down)){drop_h(h);h=null}
        if(no('smoke')&&!room&&free_()){const s=fell_(),p=alive(h)?h.d.g.position:null;
          if(!p&&s&&gap(at(...s),you)>15&&!past()){told|=2;h=devil('imp',...s,{fear:1,hp:150,easy:1});up=0}
          /* nobody can get to the village without finding out what that is. Should she have got past it, or if it knocked her out, it comes after her */
          else if(past()&&(!p||h.d.odd||h.d.fear&&!h.d.stun&&gap(p,you)>16)){drop_h(h);h=ambush('imp',{hp:150});h.d.easy=true;up=9;yield .35;say(s?'It’s back!':'Another one!',2);said=false}
          /* she sees it standing there first, and a moment later it comes at her. If she has left it lying far off the road it sees her coming, too */
          else if(p&&wild(h)&&!h.d.mad){const q=gap(p,you);if(!up&&(q<13&&shows(p)||q<6.5||R_(you)>-55&&R_(you)<-46&&R_(p)<-46&&q<34)){up=.1;say('It’s up again!',2.4)}if(up&&(up+=.2)>1.1)wake(h.d)}}
        if(tamed(h)&&!said){said=true;say('It’s calm. As if nothing had happened.',3.2);yield 2.2;if(alive(h)){
          /* and it would come along, if she wants it to */
          if(!owns('imp')&&gap(h.d.g.position,you)<12){const d=h.d;WILD.start(d,(function*(){yield*WILD.offer(d)})(),4);yield 1;while(alive(h)&&(h.d.offer||h.d.vow)&&!room)yield .2}
          if(alive(h))pal(h,()=>near(0,0,46)||room)}}
        yield .2}
      sv.left=null;keep();if(h&&alive(h)){h.leave=1;fades(h)}},
    /* 5: the farmer tries it out, and walks home. And then she sees the one that isn't dangerous any more */
    5:function*(){
      if(!did('knees')){if(!BAG.has('salve'))BAG.add('salve');if(!aim)goto_(...STALL,'the farmer');yield*hear('farmer',KNEES,{at:[0],seek:true});unaim();yield .2}
      if(!did('fearIn')){const E=lead('farmer');E.fear=0;yield*walkHome(E)}
      /* it's all over it again. She takes it off once more, and now she knows */
      if(no('why')){let h=mine.find(h=>h.fearful);while(unrest()||h&&alive(h)&&!tamed(h)){hot(h);if(room||me.down)break;yield .2}yield .8;yield*thinks('She got scared, and that devil got all of it.',3.4);yield*thinks('So that’s where it comes from. From people.',3.6);give('why');yield*calmly(.6);/* and it would come along, if she wants it to */if(tamed(h)&&!owns('imp')&&gap(h.d.g.position,you)<12){const d=h.d;WILD.start(d,(function*(){yield*WILD.offer(d)})(),4);yield 1;while(alive(h)&&(h.d.offer||h.d.vow)&&!room)yield .2}yield*calmly(1.5)}}};
    /* the one from the river stays where it fell, and it's still all over it. It lies there until the salve is done, and doesn't get up by itself. fell_: where that is. In a game from before that was saved it's a spot by the road */
    const FELL=[-62,-85.5];let down_=null;const fell_=()=>sv.left||(did('river')&&!no('odd')?FELL:null);
    function fallen_(){if(sv.ch<2||sv.ch>3||!no('smoke')){if(down_){drop_h(down_);down_=null}return}
      const o=sv.ch===2&&mine.find(h=>h!==down_&&h.d&&h.d.odd);if(o){down_=o;o.sees=0;sv.left=RF(o.d.g.position).map(v=>+v.toFixed(1));keep()}
      const s=fell_();if(!s||room||trip||alive(down_)&&down_.d.stun)return;
      const q=at(...s);if(!alive(down_)){if(gap(q,you)<6)return;down_=devil('imp',...s,{fear:1,easy:1})}
      const d=down_.d;d.home={x:q.x,z:q.z};d.g.position.set(q.x,ground(q.x,q.z),q.z);d.fear=1;stun(d);d.odd=1}
    /* over water nothing jumps at her */
    const onBridge=()=>{for(let i=0;i<8;i++)if(art.waterAt(you.x+S(i*.785)*5,you.z+C(i*.785)*5)<.2)return true;return false};
    /* whoever isn't needed any more goes, as soon as nobody is looking */
    const fades=h=>{h.sees=0;const f=()=>{if(!alive(h))return;const p=h.d.g.position;if(room||gap(p,you)>30||unseen(p)&&gap(p,you)>16)drop_h(h);else later_.push(f)};later_.push(f)},later_=[];
    /* where on that road you can see best what happens: nothing tall between it and you */
    const clear_=(s0,s1)=>{let b=s0,bs=1e9;for(let s=s0;s<s1;s+=2){const o=on_(s+3);let n=s*.02;for(let r=-4;r<=4;r++)for(let f=-8;f<=1;f++){const q={x:o.x+RT.x*r+F.x*f,z:o.z+RT.z*r+F.z*f},t={...q};solid(t,.25);if(gap(t,q)>.02)n++}if(n<bs){bs=n;b=s}}return b};
    /* the farmer on her new knees. She tells her who else could use an apothecary */
    function*walkHome(E){const HOUSE=[104,-19];let h=null;const l=TRAIL.way(E.x,E.z,...HOUSE);if(!l||l.length<14){note('fearIn');release('farmer');return}
      TRAIL.clear();ROAD=l;walk_=true;far(me_,you);far(E,E);E.rush=0;E.idle=()=>[['Look at me go!','happy']];const n=l.length*2-2;
      /* it has been waiting for her, a little further on, with its stick */
      const mid=clear_(Math.min(n-26,48),n-8),q=on_(mid+3),o=on_(mid+5),a=way(q,o),B={x:q.x+S(a+1.57)*2.2,z:q.z+C(a+1.57)*2.2};{const t={x:B.x,z:B.z};solid(t,.4);if(gap(t,B)>.05){B.x=q.x-S(a+1.57)*2.2;B.z=q.z-C(a+1.57)*2.2}}
      h=devil('imp',...RF(B),{hp:120,easy:1,wakes:0});h.fearful=true;const d=h.d,p=d.g.position;carry(d);WILD.start(d,fun(d),4);
      try{yield*follow(E,n,[[5,'I could dance! I won’t. But I could.'],[15,'The seamstress could use you, too. She can’t sleep.'],[27,'And the baker burned his hand. He won’t say on what.'],[40,'My farm is out there, behind the hills.']],()=>room||me.down||gap(you,p)<7.6||gap(E,p)<3.6&&gap(you,p)<11)}finally{walk_=false;ROAD=ROAD0}
      if(room||me.down){drop_h(h);release('farmer');note('fearIn');return}
      /* it only wants to play. But she has never seen one that does */
      E.road=null;E.waits=false;E.eye=p;E.face=null;acts=deep=hold=true;$c.add('scene');/* it comes to a spot next to her, where you see both of them */let sd=null;for(const s of(R_(you)>R_(E)?[-1,1]:[1,-1])){const o={x:E.x+RT.x*2.5*s+F.x*.25,z:E.z+RT.z*2.5*s+F.z*.25},t={...o};solid(t,.42);if(gap(t,o)<.05||!sd)sd={...t,s}}
      SCENE.shot({x:(sd.x+E.x)/2,z:(sd.z+E.z)/2,k:.66,v:1.9});{const o={x:E.x-RT.x*1.9*sd.s-F.x*.5,z:E.z-RT.z*1.9*sd.s-F.z*.5};solid(o,.34);path={x:o.x,z:o.z,v:3}}
      shout(E,'Oh no. Not another one.',1.9);WILD.start(d,(function*(){const m=d.mind;WILD.peek(d,you,1e9);m.spin=0;WILD.mark(d,'!');yield .3;yield*WILD.do.go(d,sd.x,sd.z,5.4,.15,3);m.aim=way(p,you);WILD.pose(d,K().bow,.15);yield 9})(),4);for(let t=0;t<2.1;t+=D){E.fear=Math.min(.5,E.fear+D*.6);yield 0}
      E.fear=1;shout(E,'A DEVIL!',1.8);WILD.start(d,(function*(){d.mind.go=null;d.mind.aim=way(p,E);WILD.pose(d,K().dizzy,.2);yield 1e9})(),4);yield .35;
      /* and here she can see it with her own eyes: it comes out of the farmer */
      yield*stream(head(E,1.3),head(d,.7),1.9,{n:46,up:.9});d.fear=1;fogOff(d);d.fear=1;d.fog=[];d.fogT=0;for(let i=0;i<4;i++){const o=art.wisp();o.position.set(E.x+(dice()-.5)*.6,E.o.g.position.y+1.2+dice()*.5,E.z+(dice()-.5)*.6);d.fog.push({o,a:i/4*6.283,h:i*2.1+dice(),x:o.position.x,z:o.position.z,y:o.position.y,k:-.15*i})}
      say('It came out of her!',2.4);lets();WILD.mark(d,'!');WILD.start(d,(function*(){WILD.pose(d,K().panic,.12);yield 1e9})(),4);yield 1.5;
      {const q=from(E,10,24,-.2),r={x:E.x,z:E.z};leaves(E,[q],5.8);shout(E,'And my knees are perfect!',2.2)}
      path=null;ends();note('fearIn');h.sees=60;d.max=d.hp=120*T.ehp;wake(d)}
