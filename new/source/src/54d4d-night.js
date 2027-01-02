
    /* ================= chapter 11: all of it, one after the other ================= */
    const dinner=()=>{dinStep();runStep();boardStep();far4+=(far4_-far4)*(1-Math.exp(-1.6*D));const o=did('burst')||sv.ch>11;art.rebuild('church',o?'churchB':'church')};
    CH[11]=function*(){want=null;enters=null;ROAD=ROAD0;gone.clear();unaim();for(const k in M4)delete M4[k];RUN4.length=0;GOD=null;far4=far4_=0;EVE.deep(0,1);bar4(0,false);HORDE.length=0;GUARD_4=[];lampOff=false;PR4=null;gloom(0);
      if(!did('last')){
        if(!did('lastBell')){while(!DAY.day)yield*toBed();/* he finds his spear in the morning, if she's outside */const t0=now2;yield*until_(finds_(),()=>!did('spear')&&room&&!acts&&now2-t0>45);if(did('spearLeft')&&!did('spear'))note('spear');yield*alone_();/* heavy clouds: it gets dark faster than usual */EVE.to(1,.30,1/9);note('lastBell')}
        yield*together_until2(lastBell_(),theSpear());yield*lastSermon();
        yield*cut(()=>{for(const p of[...cast])if(p.nave)dismiss(p);drop('boards');gloom(0);SCENE.free(true);note('last');sv.hour=2;keep();NAVE.leave();gone.clear();for(const k of people)gone.add(k);left_.clear();for(const k of people)left_.add(k);away_to=null;START4();DAY.back();EVE.now(1,1);TOWN.home(true)});keep()}
      for(const k of people){gone.add(k);left_.add(k)}sv.hour=2;EVE.now(1,1);
      if(!did('steps')){if(room)yield*cut(()=>{START4();DAY.back();EVE.now(1,1)});yield*village16();yield*atDoor4()}
      else if(!did('small')&&room)yield*cut(()=>{const q=STEP_(.85,11);goOut(q.x,q.z,way(q,DOOR_C));DAY.back();EVE.now(1,1)});
      yield*stands17();yield*known17();yield*knocks18();yield*opens19();yield*lost20();if(!did('burst'))yield*burst21();
      if(!did('small')){while(!(yield*fight21()))yield .5;yield*small21()}
      /* and then it gets light, see CH[12] */};
    /* f until it's over, and g for as long as that takes */
    function*together_until2(f,g){let a=0,b=0,on_=true;for(;;){if((a-=D)<=0){const r=f.next();if(r.done){g.return();return r.value}a=r.value||0}if(on_&&(b-=D)<=0){const r=g.next();if(r.done)on_=false;else b=r.value||0}yield 0}}
