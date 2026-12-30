    /* 4: to the farmer with it. Nobody gets to the village without having found out what's under there: should she have run home before it was over, there's one on the road now */
    4:function*(){let h=null;goto_(...STALL,'the farmer');yield*until(()=>!room,'The farmer is waiting for this in the village.',{every:12});
      while(!near(0,0,37)||no('smoke')&&(alive(h)&&!tamed(h)||unrest())){keepUp();hot(h);if(h&&(room||me.down)){drop_h(h);h=null}
        if(no('smoke')&&!room&&!alive(h)&&free_()&&R_(you)>-84&&!near(0,0,44)&&!onBridge()&&!near(...FIRE_,20)){note('river');h=ambush('imp',{hp:150});h.d.easy=true;yield .4}
        if(tamed(h)&&!h.said){h.said=true;yield*friend(h)}
        yield .2}
      if(h&&alive(h)){h.leave=1;fades(h)}},
    /* 5: the farmer tries it out. And there, at her stall, she sees for the first time where all of it comes from */
    5:function*(){
      if(!did('knees')){if(!BAG.has('salve'))BAG.add('salve');if(!aim)goto_(...STALL,'the farmer');yield*hear('farmer',KNEES,{at:[0],seek:true});unaim();yield .2}
      if(!did('fearIn'))yield*shakes();
      give('why');yield*calmly(1)}};
    /* it's calm, and it looks at her. The first one goes and gets her the grimoire, and once she has read in it it would like to come along. If she lets it go it trots along behind her for a while */
    function*friend(h){say('It’s calm. As if nothing had happened.',3.2);/* she may be walking on already. It comes along */if(alive(h)){const d=h.d,p=d.g.position;WILD.start(d,(function*(){const m=d.mind;WILD.peek(d,you,1e9);yield .5;for(;;){const q=gap(p,you);if(q>3)WILD.do.send(d,you.x,you.z,q>7?8.5:4.6,2.4);else{m.go=null;m.aim=way(p,you)}yield 0}})(),4);for(let t=0;t<2.2||alive(h)&&gap(p,you)>7&&t<14&&!room&&!me.down;t+=.2)yield .2}if(alive(h)){yield*asks(h);if(alive(h))pal(h,()=>near(0,0,46)||room)}}
    /* the farmer only has to think of this morning, and out it comes: over the roofs, and off into the woods */
    function*shakes(){const E=lead('farmer');E.waits=false;E.to=E.road=null;E.eye=you;
      yield*staged(function*(){const[r,f]=RF(E),far_=()=>[E.x-RT.x*6.5+F.x*5.5,E.o.g.position.y+5.6,E.z-RT.z*6.5+F.z*5.5];SCENE.at(r-1.1,f+1.2,.62);for(let t=0;t<.9;t+=D){E.fear=Math.min(.7,E.fear+D);yield 0}
        shout(E,'All those teeth!',2);E.fear=1;yield .7;yield*stream(head(E,1.3),far_,2.6,{n:44,up:.6});E.fear=.3;yield*thinks('That came out of her!',2.3);E.fear=0;yield*thinks('So that’s where it comes from. From people.',3.6)});
      note('fearIn');E.idle=()=>[['Never mind me, dear. Off you go!','happy']];shout(E,'Never mind me, dear. Off you go!',2.4);E.off={stay:true};yield 1}
