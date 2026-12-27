
    /* a proper talk with somebody who is right there. It goes on once she has heard them out */
    function*talkTo(p,l){TALK.forget(p);const was=hold;hold=false;try{for(let w=0;;){lines=l;talker=p;if(!TALK.on()&&(w-=D)<=0){if(!TALK.ask(p)){w=.1;yield 0;continue}}while(TALK.on())yield 0;if(TALK.heard(p))break;w=1.2;yield 0}}finally{lines=talker=null;hold=was}}
    /* she walks there by herself */
    let path=null;function*goes(x,z,v=2.2,T=6){path={x,z,v};for(let t=0;t<T&&path&&Math.hypot(path.x-you.x,path.z-you.z)>.12;t+=D)yield 0;path=null}
    const steer=()=>{const x=path.x-you.x,z=path.z-you.z,l=Math.hypot(x,z)||1;return[(x*RT.x+z*RT.z)/l,-(x*F.x+z*F.z)/l,Math.min(path.v,.5+l*2.4),'walk']};
    const turnsTo=o=>{yaw=turn(yaw,way(you,o),1-Math.exp(-9*D))};

    /* ================= the little girl =================
       In the evening everybody stands on the square. Nobody asks her for anything, and nobody dares to go. So she goes */
    const LAMP=[-160.6,120.6],RING=[-185.6,205.6],TELLS=[['innkeeper',.55,-5.75],['hunter',1.95,-6.70],['woodcutter',-.75,-5.35],['baker',1.55,-8.0]];
    const lamp_=()=>put_('lamp',()=>STAGE().lamp(LAMP[0]+.4,LAMP[1]+.1,{out:1,pale:1,tilt:1.38,k:1.75,y:.17,yaw:.5}));
    const GIRL=()=>{const end=[['I won’t tell anybody.','happy']];return[['It took my blanket. It was cold.'],['And I was so scared of it. And then it got bigger, and darker, and …','scared'],['And now it’s just sitting there.','happy'],['You’re a witch. Aren’t you?',null,[['Does that scare you?',()=>[['No. … A little. No.','happy'],...end]],['Please don’t tell anybody',()=>end]]]]};
    CH[7]=function*(){WORRY.stop();want=null;gone.add('girl');
      if(!did('missing')){yield*calmly(.5);if(EVE.k<.5)EVE.to(1,0,.09);
        /* they stand together, and she'll hear it if she comes by */
        const L=TELLS.map(([k,r,f])=>{const p=lead(k),q=at(r,f);if(!room&&gap(p,you)<26&&!unseen(p))p.to={x:q.x,z:q.z,v:2.4};else put(p,q.x,q.z,0);p.eye=at(.55,-6.6);p.idle=()=>[[k==='hunter'?'I’ll go as soon as it gets light.':'She’s all alone out there.','scared']];return p});
        goto_(.1,-8.6,'the square');yield 1.5;yield*until(()=>near(.4,-6.8,8.5)&&free_(),'It’s getting dark. Why are they all standing on the square?',{every:15,t:4.4});unaim();for(let t=0;t<5&&L.some(p=>p.to);t+=D)yield 0;
        yield*staged(function*(){SCENE.at(.2,-6.3,.80,{v:2});for(const[i,t,m]of[[0,'The little one isn’t back from the woods.'],[2,'The deep forest? In the dark?'],[1,'I’ll go as soon as it gets light.'],[0,'She’s so afraid of the dark …'],[3,'And nobody dares to go in there.']]){L[i].fear=.25;yield*speaks(L[i],t,1.7+t.length*.045)}});
        note('missing');yield .4;yield*thinks('Nobody’s going.',1.8)}
      if(EVE.k<.5)EVE.now(1,1);else EVE.to(1,1,.03);
      /* her lantern */
      if(!did('lamp')){lamp_();goto_(...LAMP,'the deep forest');while(!near(...LAMP,6.5)||!free_()){keepUp();if(near(...LAMP,40))lampLight();yield .3}unaim();yield*staged(function*(){lampLight();const q=at(LAMP[0]+.35,LAMP[1]+.1);SCENE.at(LAMP[0]-.05,LAMP[1]-.15,.52,{v:2});const a=at(LAMP[0]-.95,LAMP[1]-.6);yield*goes(a.x,a.z,2.2,4);for(let t=0;t<.6;t+=D){turnsTo(q);yield 0}yield*thinks('Her lantern. She never puts it down.',3.2)});note('lamp');yield .3;say('The smoke is going that way.',3)}
      else lamp_();
      /* it's with her. And she is so scared that it has gone wild */
      if(!did('dark')){const O=RING,D_=[O[0]+.7,O[1]+.1],K_=[O[0]+2.15,O[1]+1.35];goto_(...O,'the standing stones');let h=null,g=null,cry=0,calm=0;
        for(;;){keepUp();if(!room&&near(...O,46)){if(!g){g=hire('girl',...K_,look_(...K_,...D_,.5),'scared');g.panic=.55}if(!alive(h))h=devil('dark',...D_,{fear:1,hp:285,wakes:8})}
          if(g&&near(...O,15)&&(cry-=.2)<0&&wild(h)){cry=5.5;shout(g,['It’s so dark!','I want to go home!','Go away! Go away!'][calls++%3],2)}hot(h);
          if(h&&(room||me.down))h=null;if(tamed(h)&&free_()){if((calm+=.2)>1.2)break}else calm=0;yield .2}
        const d=h.d;unaim();h.keeps_=true;
        yield*staged(function*(){g.panic=0;g.mood='calm';const p=d.g.position,B=at(O[0]+.75,O[1]+.95);SCENE.at(O[0]-.1,O[1]+.35,.60,{v:1.8});EVE.lights([{x:g.x,z:g.z,R:3.4,k:.35}]);
          WILD.start(d,(function*(){const m=d.mind;yield*WILD.do.go(d,B.x,B.z,1.8,.2,5);for(;;){m.aim=way(p,g);WILD.pose(d,WILD.POSE.dark.sway,.3);yield 1}})(),4);
          walks(g,[[O[0]-.35,O[1]+.15]],1.3);{const m=at(O[0]-1.75,O[1]-.45);yield*goes(m.x,m.z,2.4,3.4)}for(let t=0;t<3&&gap(p,B)>.45;t+=D)yield 0;if(gap(p,B)>.45){p.x=B.x;p.z=B.z}face(g,d.g.position,.4);WILD.mark(d,'heart');yield*speaks(g,'It’s … small.',1.9);g.mood='happy';face(g,you,.4);yield*talkTo(g,GIRL())});
        note('dark')}
      if(!did('girl')){/* and in the morning the whole village hears about it */
        yield*staged(function*(){let g,pr,inn,ba;yield*cut(()=>{dismiss();drop('lamp');for(const h of[...mine])away(h);EVE.now(0);EVE.lights([]);gone.delete('girl');for(const k of people)if(!['girl','priest','innkeeper','baker'].includes(k))gone.add(k);goOut(at(-1.85,-7.5).x,at(-1.85,-7.5).z,look_(-1.85,-7.5,-.15,-7,.35));
            const s=(k,r,f,tr,tf)=>{const p=lead(k),q=at(r,f);put(p,q.x,q.z,look_(r,f,tr,tf,.4));p.eye=at(tr,tf);return p};g=s('girl',-.15,-7,1.55,-6.55);pr=s('priest',1.75,-6.25,-.15,-7);inn=s('innkeeper',-1.35,-5.1,-.15,-7);ba=s('baker',1.95,-8.35,-.15,-7);SCENE.at(-.05,-6.75,.70,{cut:1})});
          while(trip)yield 0;yield*speaks(inn,'There you are! We were so worried!',2.6);yield*speaks(g,'It isn’t evil! It sat with me.',2.8);ba.fear=.4;yield*speaks(ba,'What sat with you?',1.8);yield*speaks(g,'The dark one. It was just as scared as I was.',3);
          pr.fear=.5;SCENE.at(.8,-6.5,.52,{v:1.6});yield 1.2;yield*speaks(pr,'What did you say?',2);yield*speaks(g,'That it isn’t evil. You only have to …',2.6);g.eye=you;yield .5;yield*speaks(g,'Never mind.',1.5);{const q=at(12,1.5);pr.eye=null;pr.to={x:q.x,z:q.z,v:2.2}}yield 1.4;yield*thinks('She keeps her word. But he has gone very pale.',3.4)});
        note('girl');fearT=0;for(const k of['girl','innkeeper','baker','priest','hunter','woodcutter'])release(k)}
      EVE.to(0);drop('lamp');/* the others come back once she's gone, so nobody appears out of nowhere */if(gone.size){const f=()=>{if(sv.ch<10&&!room&&near(0,0,36))later_.push(f);else if(sv.ch<10)gone.clear()};later_.push(f)}};
    const lampLight=()=>EVE.lights([{...at(LAMP[0]+.4,LAMP[1]+.1),R:2.6,k:.30}]);

    /* ================= he can't sleep ================= */
    const DIG=()=>[['There you are. The priest sent me.'],['He can’t sleep. You’re supposed to come to the church and give him something.','scared'],['He doesn’t come down to anybody, he says.']];
    const AWAKE=()=>{const yes=['I’ll make you some tea',()=>{note('teaAsk');sv.brew='tea';keep();return[['Good.'],['And don’t tell anybody that I can’t sleep.','scared']]}];
      return[['There you are.'],['I can’t sleep. Make me something.','scared',[yes,['Since when?',()=>[['Since that child said that it sat with her.','scared'],['As if they could sit with somebody! As if they were …','scared'],['Just make me something.',null,[yes]]]],['There’s a candlestick missing',()=>[['What? … Yes. That one was stolen.','scared'],['One of them must have taken it. They take everything.','scared'],['So? Are you going to help me or not?',null,[yes]]]]]]]};
    /* she goes up to him, and he talks down to her */
    function*atPulpit(l){const C=NAVE.C;yield*goes(C.px+1.45,-.10,2.4,6);for(let t=0;t<.35;t+=D){turnsTo({x:C.px,z:C.pz});yield 0}SCENE.shot({x:-.62,y:2.1,z:-1.0,k:.60,v:2});yield .7;yield*tells('priest',l)}
    CH[8]=function*(){want=null;const D_=NAVE.DOOR;
      if(!did('sent')){yield*work(3);yield*calmly(5);while(room&&!did('knock')){if(quietly()){note('knock');say('Somebody is outside.',3);{const q=at(-89.3,-89.6),p=lead('digger');put(p,q.x,q.z,way(q,PORCH))}}yield .5}while(room)yield .3;const p=crew.digger||lead('digger');if(gap(p,you)>9){const q=from(you,9,20,.2);put(p,q.x,q.z,way(q,you))}while(trip)yield 0;shout(p,'Apothecary!',1.8);deep=true;yield*chat(p,DIG());deep=false;note('sent');yield .2;{const q=from(p,8,20);leaves(p,[q],1.5)}}
      let pr=null;const up_=o=>{enters=()=>{dismiss();pr=pulpit(o)};if(NAVE.in)enters()};
      if(!did('teaAsk')){up_({mood:'scared',down:.30});goto_(D_.or,D_.of,'the church');yield*until(()=>NAVE.in,'The priest wants something to help him sleep.',{every:22});unaim();while(trip)yield 0;yield*staged(function*(){yield*atPulpit(AWAKE())});if(!did('teaAsk')){note('teaAsk');sv.brew='tea';keep()}}
      if(!did('slept')){up_({mood:'scared',down:.30});while(!BAG.has('tea')){keepBrew('tea');yield .4}want=null;if(!NAVE.in){goto_(D_.or,D_.of,'the church');yield*until(()=>NAVE.in,'The tea is for the priest.',{every:22})}unaim();while(trip)yield 0;
        yield*staged(function*(){const C=NAVE.C;yield*atPulpit([['Is that it?'],['It smells like a meadow. Give it to me.']]);BAG.add('tea',-1);
          yield*cut(()=>{dismiss();you.set(.35,C.y,1.5);yaw=Math.PI+.5;pr=pulpit({asleep:1,yaw:.52});put_('cup',()=>STAGE().cup(C.px+.52,C.y+2.47,C.pz+.40));SCENE.shot({x:-.95,y:2.55,z:-1.75,k:.46,cut:1})});while(trip)yield 0;yield 1;SCENE.shot({x:-1.05,y:2.7,z:-1.85,k:.38,v:.5});
          yield*speaks(pr,'… at the ruin …',2.6);yield .5;yield*speaks(pr,'… He made me do it …',3);yield .4;yield*thinks('The ruin? That’s where the last apothecary died.',3.6);
          yield*cut(()=>{dismiss();drop('cup');SCENE.free(true);NAVE.leave()})});note('slept');while(trip)yield 0}
      enters=null};
