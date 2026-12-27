
    /* ================= the old ruin =================
       C: where he lies. D: where Death stands, W: where she stands, N: under the arch. All of them right and up from the village */
    const C_=[148.25,258.8],D0=[149.36,258.85],W_=[145.75,259.7],N_=[147.1,261.7],DEATH=[148,249.5];
    const bones=()=>put_('bones',()=>STAGE().find(...C_)),BONES={g:{position:(()=>{const q=at(C_[0]-.3,C_[1]);return{x:q.x,y:0,z:q.z}})(),scale:{x:1}},k:{h:.7}};
    /* it's calm, and it sits with him */
    function mourns(h,q=D0,to=C_){const d=h.d,p=d.g.position,B=at(...q),o=at(...to);h.sees=0;h.keeps_=true;WILD.start(d,(function*(){const m=d.mind;if(gap(p,B)>.4)yield*WILD.do.go(d,B.x,B.z,1.7,.2,14);if(gap(p,B)>1.2){p.x=B.x;p.z=B.z}d.home={x:B.x,z:B.z};m.g.x=B.x;m.g.z=B.z;for(;;){m.aim=way(p,o);WILD.peek(d,o,2);WILD.pose(d,WILD.POSE.boss.sad,.6);yield 1.5}})(),4)}
    const CAUGHT=()=>[['You shouldn’t have come here.','scared',[['You followed me?',()=>[['I woke up, and you were gone. So I knew.','scared',[['It was you. You killed him',()=>HAD_TO]]]]],['It was you. You killed him',()=>HAD_TO]]]],HAD_TO=[['I had to.','scared',[['Why?',()=>null]]]];
    /* Death is here from now on, wild or calm */
    const death=()=>mine.find(h=>h.kind==='boss'),deathComes=()=>{if(room||death())return death()||null;if(!near(...DEATH,58))return null;const calm=did('calmed');return devil('boss',...(calm?D0:DEATH),calm?{}:{fear:1,hp:760,wakes:9.5})};
    CH[9]=function*(){want=null;enters=null;
      if(!did('calmed')){goto_(146.6,252,'the old ruin');revive=()=>'It isn’t over yet.';let t=0,ok=0;yield*calmly(.3);say('The old ruin. Nobody ever goes there.',3.6);
        for(;;){keepUp();if(!room&&near(...C_,60))bones();const h=deathComes();if(h){hot(h);if(tamed(h)&&!unrest()){if((ok+=.2)>1.8)break}else ok=0}revive=h&&near(...DEATH,30)?()=>'It isn’t over yet.':null;yield .2}
        revive=null;unaim();note('calmed')}
      bones();{let h=null;while(!(h=deathComes())){if(!aim)goto_(...C_,'the old ruin');keepUp();if(!room&&near(...C_,60))bones();yield .3}unaim();
        if(!did('bones')){mourns(h);yield*calmly(1);yield .8;say('It wants to show you something.',3.2);let look2=false,was=0;goal=at(C_[0]-1.3,C_[1]);
          while(!look2){const n=near(...C_,5)?1:near(...C_,22)?2:0;if(n!==was||!free_()){was=free_()?n:0;if(tip_)done();if(was===1)hint('Have a closer look',SHOW.tap(()=>({...BONES.g.position,h:.5}),()=>[[BONES,()=>{look2=true}]]));else if(was===2)hint('Go after it',SHOW.drag)}if(!near(...C_,30)){aim=[...C_,'the old ruin'];keepUp()}yield 0}done();aim=null;
          yield*staged(function*(){/* next to him, but not in front of what there is to see */const q=at(C_[0]-2.55,C_[1]+.15);yield*goes(q.x,q.z,2.2,4);for(let t=0;t<.4;t+=D){turnsTo(at(...C_));yield 0}
            SCENE.at(C_[0]-.35,C_[1]+.75,.34,{v:2.2});yield .6;if(gap(you,q)>.5)you.set(q.x,ground(q.x,q.z),q.z);yield*thinks('A green hat. This is the last apothecary.',3.4);
            SCENE.at(C_[0]+.1,C_[1]+.15,.26,{v:2});yield .5;yield*thinks('No bites. No claws.',2.8);yield*thinks('But his skull is cracked.',2.6);
            SCENE.at(C_[0]-1.05,C_[1]+.82,.22,{v:2});yield .6;yield*thinks('A candlestick. A gold one.',2.8);
            /* where she has seen one like that */
            yield*cut(()=>{art.goIn(true);NAVE.show(true);P.visible=false;const C=NAVE.C;SCENE.shot({x:C.cx+.2,y:C.y+1.05,z:C.az+.1,k:.40,cut:1})});while(trip)yield 0;yield*thinks('There’s one missing on the altar.',3);
            yield*cut(()=>{NAVE.show(false);art.goIn(false);P.visible=true;SCENE.at(147.6,259.6,.72,{cut:1})});while(trip)yield 0;
            yield .4;yield*thinks('A devil doesn’t need a candlestick.',3)});note('bones')}
        /* and he has followed her */
        if(!did('why2')){let h=deathComes();mourns(h);while(!near(...C_,7)||!free_()){if(!aim)goto_(...C_,'the old ruin');keepUp();h=deathComes()||h;yield .2}unaim();
          yield*staged(function*(){const E=lead('priest'),n=at(N_[0],N_[1]+2.6),q=at(...N_),w=at(...W_);put(E,n.x,n.z,way(n,q));E.fear=0;E.gold=E.gold||STAGE().holds(E,{lit:0});E.eye=null;
            yield*goes(w.x,w.z,2.2,4);E.to={x:q.x,z:q.z,v:1.7};E.eye=you;SCENE.at(147.2,260.2,.66,{v:1.8});for(let t=0;t<1.9;t+=D){turnsTo(E);yield 0}yield*talkTo(E,CAUGHT());
            yield*past(E)});note('why2')}
        /* now he comes at her, too. But there's somebody between them */
        yield*staged(function*(){const E=lead('priest'),n=at(...N_),w=at(...W_);h=deathComes();if(gap(E,n)>3){put(E,n.x,n.z,way(n,w));E.gold=E.gold||STAGE().holds(E,{lit:0})}E.eye=you;const d=h.d,p=d.g.position;SCENE.at(147.2,260.1,.62,{v:2});
          for(let t=0;t<.4;t+=D){turnsTo(E);yield 0}yield*tells('priest',[['You’re just like him.','scared'],['A witch, with these devils. I saw you!','scared']]);
          const m=at(147.15,260.5),b=at(147.30,260.05);E.fear=0;E.mad=true;E.to={x:m.x,z:m.z,v:2.6};yield .22;
          WILD.start(d,(function*(){const m=d.mind;yield*WILD.do.go(d,b.x,b.z,9,.15,1.6);p.x=b.x;p.z=b.z;m.mood='wind';for(;;){m.aim=way(p,E);yield .1}})(),5);
          {const a=way(w,b);path={x:w.x-S(a)*1.1,z:w.z-C(a)*1.1,v:2.4}}SCENE.at(147.25,260.3,.70,{v:3});yield .75;path=null;kick=1;E.to=null;E.v=0;E.fear=1;const r=at(N_[0],N_[1]+.9);E.to={x:r.x,z:r.z,v:2.2};E.face=way(r,b);yield*speaks(E,'Stay away from me!',1.8);
          {const l=[[146.95,264.5],[143,270],[136,276]].map(q=>at(...q));E.eye=null;leaves(E,l,6.4);E.fear=.8}yield 1.6;d.mind.mood=null;SCENE.at(147.3,259.6,.72,{v:1.8});yield .5;yield*thinks('He’s gone. And Death was his friend.',3.4)});note('truth');mourns(h)}};
    /* what really happened that night. He tells it, and it doesn't fit what you see */
    function*past(E){const h=death(),d=h.d,old=[];let a=null,b=null;const S_=STAGE(),clear=()=>{dismiss();for(const n of['shade','hatgold'])drop(n)},tw=(r,f,tr,tf,k)=>look_(r,f,tr,tf,k),
        night=(r,f,R=3.2,k=.55)=>EVE.lights([{...at(r,f),R,k}]);
      const elder=(r,f,a,mood)=>{const q=at(r,f),p=S_.alive(q.x,q.z,ground(q.x,q.z),a,{mood,arm:1});p.y=undefined;cast.push(p);p.still=true;return p};
      /* 1: the church */
      yield*cut(()=>{P.visible=false;d.g.visible=false;E.hid=true;E.o.g.visible=false;art.goIn(true);NAVE.show(true,true);a=S_.alive(-.52,.62,NAVE.C.y,1.62,{mood:'calm',arm:1});cast.push(a);b=pulpit({mood:'scared',yaw:.5,down:.30});SCENE.shot({x:-.42,y:1.5,z:-1.0,k:.72,cut:1})});while(trip)yield 0;
      a.mouth=9;aloud(a,'It’s the fear that makes them wild. And they get it from you.');yield .9;yield*tells('priest',[['He said that it was my fault. Mine.','scared']]);mute_();
      /* 2: out there, in the middle of the night */
      yield*cut(()=>{clear();NAVE.show(false);art.goIn(false);if(sets.some(s=>s.name==='bones'))sets.find(s=>s.name==='bones').show(false);d.g.visible=false;EVE.now(1,1);const O=[146.45,258.75],N=[145.15,256.75];a=elder(...O,tw(...O,...N,.30),'happy');b=hire('priest',...N,tw(...N,...O,.38),'scared');S_.holds(b);night(...N,3.4,.8);SCENE.at(146.0,256.9,.62,{cut:1})});while(trip)yield 0;
      aloud(a,'There’s somebody I want you to meet.');yield .9;yield*tells('priest',[['He took me out here, in the middle of the night.','scared']]);mute_();
      /* 3: and there it is */
      yield*cut(()=>{clear();const D_=[148.55,259.1],O=[147.35,258.75],N=[146.0,257.6],q=at(...D_);d.g.visible=true;d.g.position.set(q.x,ground(q.x,q.z),q.z);d.home={x:q.x,z:q.z};WILD.start(d,(function*(){for(;;){d.mind.aim=tw(...D_,...O,.35);WILD.pose(d,WILD.POSE.boss.bow,.3);yield 1}})(),5);a=elder(...O,tw(...O,...N,.42),'happy');b=hire('priest',...N,tw(...N,...O,.45),'scared');S_.holds(b);night(...N,3.6,.8);SCENE.at(147.25,259.0,.54,{cut:1})});while(trip)yield 0;
      aloud(a,'See? It isn’t evil.');yield .9;yield*tells('priest',[['He smiled at that thing.','scared']]);mute_();
      /* 4: only his shadow on the wall. And then the candle goes out */
      yield*cut(()=>{clear();const D_=[149.35,258.75],O=[148.15,258.65],q=at(...D_);d.g.position.set(q.x,ground(q.x,q.z),q.z);d.home={x:q.x,z:q.z};WILD.start(d,(function*(){for(;;){d.mind.aim=tw(...D_,...O,.35);WILD.pose(d,WILD.POSE.boss.bow,.3);yield 1}})(),5);a=elder(...O,tw(...O,...D_,.45),'happy');put_('shade',()=>S_.shadow(148.62,260.52,.7854,{k:1.10,op:.80}));EVE.lights([{...at(148.7,260.2),R:3.2,k:1.0},{...at(148.6,258.6),R:2.4,k:.5}]);SCENE.at(148.75,259.2,.50,{cut:1})});while(trip)yield 0;
      yield .5;yield*tells('priest',[['What was I supposed to do?','scared']]);EVE.lights([]);EVE.now(1,1);veil.style.opacity='.75';yield .5;veil.style.opacity='1';yield .8;
      /* 5: and then it's quiet */
      yield*cut(()=>{clear();d.g.visible=false;const c=[147.6,258.3];put_('hatgold',()=>{S_.lies(c[0]+.05,c[1]-.48,.7854+.35,1);S_.oldhat(c[0]-.30,c[1]+.42,.7854-.35,1)});night(c[0],c[1],2.6,.9);SCENE.at(c[0]+.05,c[1]-.1,.24,{cut:1})});while(trip)yield 0;yield .7;yield*tells('priest',[['He made me do it.','scared']]);
      /* back to now */
      yield*cut(()=>{clear();EVE.now(0);EVE.lights([]);P.visible=true;d.g.visible=true;E.hid=false;bones();{const q=at(...D0);d.g.position.set(q.x,ground(q.x,q.z),q.z)}mourns(h);{const n=at(...N_),w=at(...W_);put(E,n.x,n.z,way(n,w));you.set(w.x,ground(w.x,w.z),w.z);yaw=way(w,n)}E.eye=you;SCENE.at(147.2,260.1,.62,{cut:1})});while(trip)yield 0}

    /* ================= the evening after =================
       She can stay as long as she likes. It only goes on when she comes home */
    const PLACE=[148.05,258.95];
    const flowers_=()=>put_('grave',()=>{const S_=STAGE();S_.grave(...PLACE);[[-.80,-.44,0],[-.46,-.72,1],[-.08,-.80,0],[.30,-.78,1],[.66,-.64,0],[.90,-.30,1],[-.62,-.62,0],[.12,-.90,0]].forEach(([a,b,k],i)=>S_.flower(PLACE[0]+a,PLACE[1]+b,1.75,k?0xffe3f4:0xc08cf4,i+2))});
    CH[10]=function*(){want=null;enters=null;
      if(!did('grave')){let h=null,yes=false;while(!(h=deathComes())){if(!aim)goto_(...C_,'the old ruin');keepUp();if(!room&&near(...C_,60))bones();yield .3}bones();unaim();mourns(h);yield*calmly(.6);let nag=0;goal=at(C_[0]-1.3,C_[1]);
        while(!yes){if(near(...C_,6)&&free_()){if(!tip_)hint('Bury him',SHOW.tap(()=>({...BONES.g.position,h:.5}),()=>[[BONES,()=>{yes=true}]]))}else if(tip_)done();if(!near(...C_,24)){aim=[...C_,'the old ruin'];keepUp()}yield 0}done();aim=null;
        yield*staged(function*(){const d=h.d;yield*cut(()=>{drop('bones');flowers_();const m=at(146.75,258),c=at(...PLACE),q=at(149.45,259.15);you.set(m.x,ground(m.x,m.z),m.z);yaw=way(m,c);d.g.position.set(q.x,ground(q.x,q.z),q.z);mourns(h,[149.45,259.15],PLACE);SCENE.at(148.0,258.7,.50,{cut:1})});while(trip)yield 0;EVE.to(.35,0,.05);yield 1.4;yield*thinks('Death helped. It has big hands for that.',3.2);yield*thinks('Now everybody can come and visit him.',3)});note('grave')}
      else if(!room&&near(...C_,60))flowers_();
      gone.clear();for(const k of people)gone.add(k);locked='It’s locked. And somebody is whispering behind the door.';
      {let h=null,t=0,rung=false;for(let n=0;;){t+=.25;if(!room&&near(...C_,60))flowers_();
          if(!rung){h=deathComes();if(h&&!h.asked&&t>1.5&&near(...C_,9)){h.asked=true;if(!owns('boss'))WILD.start(h.d,(function*(){yield*WILD.offer(h.d);mourns(h,[149.45,259.15],PLACE)})(),5)}
            if(t>9&&free_()&&!stays()||t>40){rung=true;EVE.to(.8,0,.02);say('The church bell is ringing. It’s getting dark.',4.2);n=0}}
          else{n+=.25;if(n>9&&!aim)goto_(...RF(PORCH),'home');if(aim)keepUp();
            if(room&&!NAVE.in){if(n>3&&quietly()){say('There are voices outside.',3);n=-6}}else if(near(...RF(PORCH),13)&&free_())break}
          yield .25}}
      unaim();note('home2');later_.push(function f(){if(!room&&near(...C_,60))later_.push(f);else drop('grave')})};
