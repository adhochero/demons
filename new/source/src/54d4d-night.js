
    /* ================= chapter 11: all of it, one after the other ================= */
    const dinner=()=>{dinStep();runStep();boardStep();far4+=(far4_-far4)*(1-Math.exp(-1.6*D));const o=did('burst')||sv.ch>11;art.rebuild('church',o?'churchB':'church')};
    CH[11]=function*(){want=null;enters=null;ROAD=ROAD0;gone.clear();unaim();for(const k in M4)delete M4[k];RUN4.length=0;GOD=null;far4=far4_=0;EVE.deep(0,1);bar4(0,false);HORDE.length=0;GUARD_4=[];lampOff=false;PR4=null;gloom(0);
      if(!did('last')){
        if(!did('lastBell')){while(!DAY.day)yield*toBed();/* he finds his spear in the morning, as soon as she's outside. And somebody says good morning to her */yield*until_(together_(finds_(),hello11_()),()=>did('hello11')&&!acts);if(did('spearLeft')&&!did('spear'))note('spear');
          /* it starts when she goes to the church, and not before */unaim();for(;;){yield .3;if(!DAY.day)break;if(room||trip||acts||!free_()||SCENE.busy)continue;if(gap(you,DOOR_O)<46)break;if(!aim)goto_(...RF(DOOR_O),'the church')}
          /* heavy clouds: it gets dark faster than usual */if(DAY.day)DAY.fall();EVE.to(1,.30,1/9);note('lastBell')}
        yield*together_until2(lastBell_(),theSpear());yield*lastSermon();
        yield*cut(()=>{for(const p of[...cast])if(p.nave)dismiss(p);drop('boards');gloom(0);SCENE.free(true);note('last');sv.hour=2;keep();NAVE.leave();gone.clear();for(const k of people)gone.add(k);left_.clear();for(const k of people)left_.add(k);away_to=null;START4();DAY.back();EVE.now(1,1);TOWN.home(true)});keep()}
      for(const k of people){gone.add(k);left_.add(k)}sv.hour=2;EVE.now(1,1);
      if(!did('steps')){if(room)yield*cut(()=>{START4();DAY.back();EVE.now(1,1)});yield*village16();yield*atDoor4()}
      else if(!did('small')&&room)yield*cut(()=>{const q=STEP_(.85,11);goOut(q.x,q.z,way(q,DOOR_C));DAY.back();EVE.now(1,1)});
      yield*stands17();yield*known17();yield*knocks18();yield*opens19();yield*lost20();if(!did('burst'))yield*burst21();
      if(!did('small')){while(!(yield*fight21()))yield .5;yield*small21()}
      /* and then it gets light, see CH[12] */};
    /* ---- the morning of the last day ----
       Somebody knows now, and she doesn't whisper anymore. She's at her stall, where everybody can hear it, and she has the next thing for her: tonight everybody has to go to church.
       'hello11': they've talked */
    const HELLO11=()=>[['Let them look. I’m done whispering.','happy'],['The Father wants everybody in church tonight. Everybody, he said. So that’s you, too.',null,ask2('How is he?',[['Not good. He’s nailing boards over the church window.','scared']],'I’ll be there',[['Good. You’re standing with me.','happy']])]];
    function*hello11_(){if(did('hello11'))return;let hi=0;while(!DAY.day)yield .3;
      yield*hear('farmer',HELLO11,{at:[0],seek:true,also(){const p=folk_('farmer'),d=room||p.x>9e3?99:gap(p,you);if(hi===0&&d<12&&free_()&&!sh&&!unseen(p)){hi=1;p.wave=1.8;p.hi=14;shout(p,'Good morning!',2);
          /* and whoever stands next to her would rather not have heard it */let b=null,bd=13;for(const q of TOWN.folk){const l=gap(q,p);if(q!==p&&!q.inside&&!q.talk&&q.o&&q.o.g.visible&&!unseen(q)&&l<bd){b=q;bd=l}}if(b)later11={p:b,t:1.5}}
        if(later11&&(later11.t-=.1)<0){const q=later11.p;later11=null;if(!room&&gap(q,you)<22){q.fear=Math.max(q.fear||0,.5);shout(q,'Shh!',1.5)}}}});
      note('hello11');tick('talk','The farmer','She said good morning. Out loud.');yield .2}
    let later11=null;
    /* f until it's over, and g for as long as that takes */
    function*together_until2(f,g){let a=0,b=0,on_=true;for(;;){if((a-=D)<=0){const r=f.next();if(r.done){g.return();return r.value}a=r.value||0}if(on_&&(b-=D)<=0){const r=g.next();if(r.done)on_=false;else b=r.value||0}yield 0}}
