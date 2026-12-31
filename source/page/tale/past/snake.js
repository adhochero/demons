    /* ================= the hunter =================
       He has been after them ever since his friend died. The girl's story won't let go of him: what if she's right? There's one kind he has never dared to go near. This time he wants to look it in the eye, and he'd never ask anybody to come along.
       HERE_1: where he waits, by the lantern at the edge of the marsh. LAIR: where it lives */
    const EDGE1=[-159.2,-41.6],LAIR=[-149.8,-57.2];
    const GO_='I’ll come with you';
    const MARSH=()=>{const g=GIFTS.big('hunter'),l=[['She sounds just like the old one.','scared'],['There’s one in the marsh. I’ve never gone near it. This time I’ll go, and I’ll look it in the eye.'],
      [GIFTS.offer('hunter',g,'I’m not asking you to come. But it gets cold out there, and I’ve got a second coat.'),null,[[GO_,()=>{note('marshAsk');return[['I didn’t ask.'],['… At the edge of the marsh. By the lantern.','happy']]}],['Don’t go in there',()=>[['I have to know if she’s right.','scared']]]],GIFTS.tag(g)]];
      return[['I was ready to go in there. As soon as it got light, with this.'],['It was sitting right next to her. And I wouldn’t even have looked.','scared',[['You couldn’t have known',()=>l],['What if she’s right?',()=>[['Then I’ve … No. No.','scared'],...l]]]]]};
    const WAITS=()=>[['You came. I wasn’t waiting.'],['I’ve been standing here since noon.','scared',[['Are you scared of it?',()=>[['It hasn’t got any legs. How can it be so fast without any legs?','scared'],['You go first.','scared']]],['Come on',()=>[['Right behind you. A bit further behind you.','scared']]]]]];
    const FOOT=()=>[['What does it want from me?','scared',[['It’s cold',()=>[['It’s cold? That’s all?'],['… So am I.','happy']]],['It likes you',()=>[['Nothing out here has ever liked me.'],['I never let it.','scared']]]]]];
    const FIRE1=()=>[...GIFTS.story('hunter',[['It’s asleep. On my foot.','happy'],['We caught some of them once. He and I.',null,[['For the cages?',()=>null]]]])],
      FIRE2=()=>[['And then the priest told us that a devil had got him.'],['I thought it was one of our five. And I was the one who’d helped him catch them.','scared'],['So I’ve been after them ever since. And they always burned up, and I never looked.','scared',[['You didn’t know',()=>SECRET()],['And now?',()=>[['Now I’m sitting here with one on my foot.'],...SECRET()]]]]],
      SECRET=()=>[['There’s something I’ve never told anybody.','scared'],['I went up there, the morning after. Only as far as the gate.','scared']],
      FIRE3=()=>[['I always told myself that the other ones were the devil’s.',null,[['Do devils wear shoes?',()=>[['…'],['No.','scared']]]]]];
    /* the five of them, in the first night. Everybody is scared to death */
    const FIRST={set(){then1(()=>cages_(false));pic_(137.5,261.3,.70,1,[[138.0,261.5,3.4,.85],[135.6,262.0,3.0,.45]]);['brute','snake','hexer','spider','imp'].forEach((k,i)=>in_(k,i,{rage:1}));
        elder_(138.7,260.9,137.6,263.4,'scared');who_('hunter',135.9,260.6,136.4,263.6,'scared').panic=.35},
      *say(){yield .8;yield*tells('hunter',[['The priest wanted to know what they are. So we caught five of them.'],['They went at the bars all night. We were scared to death, both of us.','scared']])}};
    /* a few days later, in broad daylight */
    const CALM={set(){then1(()=>cages_(false));pic_(137.5,261.5,.66);in_('brute',0,{held:'sit'});in_('snake',1,{held:'sway'});in_('hexer',2,{held:'wave'});in_('spider',3);in_('imp',4,{held:'sit'});
        elder_(139.0,261.9,139.9,263.6,'happy',{arm:-1.35});who_('hunter',135.7,260.7,138.6,262.4).nod=.05},
      *say(){yield .8;yield*tells('hunter',[['After a few days we’d got used to them. And they just … stopped.'],['I thought they were ill. He said that it was us.']])}};
    /* and one morning */
    const GONE={set(){then1(()=>cages_(true));pic_(137.5,261.5,.70);elder_(138.4,261.2,136.6,260.9,'happy',{k:.35});who_('hunter',135.9,260.8,138.2,261.4,'scared')},
      *say(){aloud(cast[0],'They don’t belong in there.');yield 1.6;yield*tells('hunter',[['Then one morning all the cages were open. He’d let them out himself!','scared'],['And after that he was hardly ever home.']]);mute_()}};
    /* the morning after. Somebody else had been up there */
    const PRINTS={set(){then1(()=>{const S_=STAGE();for(const[r,f,a,b,off]of[[142.1,256.9,146.6,259.9,0],[142.5,256.0,147.2,259.1,.3],[147.6,257.5,142.6,254.5,0]])S_.steps(r,f,look_(r,f,a,b),{n:8,s:1.2,off})});pic_(144.3,257.6,.46)},
      *say(){yield .7;yield*tells('hunter',[['There were footprints. Two people had gone up there.'],['And only one of them had come back.','scared']])}};

    function*marsh(){if(did('marsh')||did('sent'))return;
      if(!did('marshAsk')){yield*calmly(2);yield*lets('hunter',MARSH,[2],'marshAsk')}
      if(!did('shed')){let E=null,h=null,calm=0,told_=0,met_=false,up=null,yells=0;goto_(...EDGE1,'the edge of the marsh');
        /* he stands there with his spear, by the lantern */
        const stands=()=>{E=lead('hunter');const e=at(...EDGE1);put(E,e.x,e.z,look_(...EDGE1,-155,-48));E.eye=at(-155,-49);E.idle=WAITS;E.fear=.12};
        for(;;){const has_=crew.hunter&&crew.hunter===E&&!E.sits;keepUp();
          if(!has_&&!room&&!trip&&!me.down&&!camp_&&near(...EDGE1,44)&&(near(...EDGE1,60))){if(crew.hunter&&(crew.hunter.sits||host)){yield .3;continue}stands();steps_.length=0}
          if(has_&&!met_&&near(...EDGE1,6)&&free_()){deep=true;yield*chat(E,WAITS());deep=false;met_=true;E.eye=null;EVE.to(.9,.42,.05);goto_(...LAIR,'the marsh');E.idle=()=>[['Is it always this quiet in here?','scared']]}
          if(room||me.down){if(up){look=null;close=0}h=null;up=null;if(E&&!crew.hunter)E=null;yield .3;continue}
          if(!has_||!met_){yield .1;continue}
          treads();const l_=near(...LAIR,34);if(l_&&!alive(h))h=devil('snake',...LAIR,{fear:1,hp:330,wakes:8.5});
          /* he stays right behind her. As soon as he sees it he can't move any more */
          const see=wild(h)&&gap(E,h.d.g.position)<10.5||alive(h)&&h.d.stun;
          if(!see&&!tamed(h)){const q=follows(E,2.3);if(q.l>.7&&gap(E,you)>1.5)E.to={x:q.x,z:q.z,v:lim(q.l*1.5,1,6.2)};else E.to=null;E.fear=.16;E.eye=null;if(!sh&&free_()&&now2>told_&&gap(E,you)<6){told_=now2+7;const t=['What was that?','That was me.','It smells like frogs in here.','You go first. You’re doing fine.'][yells++];if(t)shout(E,t,2)}}
          else if(wild(h)){if(!h.seen_){h.seen_=true;shout(E,'THERE! There it is!',1.8);E.to=null}E.eye=h.d.g.position;E.fear=1;if(!sh&&h.d.mad&&(yells=(yells||0)+.02)>9){yells=0;shout(E,'I can’t … I can’t move!',1.8)}}
          /* down it goes, and here he comes with his spear, like the first time. But now she's quicker */
          else if(alive(h)&&h.d.stun&&!up){up=lifts_(E,h)}
          if(up&&!up.next().done){}
          hot(h);if(tamed(h)&&!up)up=lifts_(E,h);if(tamed(h)&&free_()){if((calm+=D)>1.1)break}else calm=0;yield 0}
        if(tip_)done();unaim();yield*look_in(E,h)}
      else yield*fire_(null)}
    /* he has it over his head, and he can't do it. Nothing goes on before she has dispelled it */
    function*lifts_(E,h){const d=h.d,p=d.g.position,b=beside(p,1.26);const q=b?b.at:{x:p.x+RT.x*1.26,z:p.z+RT.z*1.26};E.stab={...LOW,at:{x:p.x,y:p.y+.22,z:p.z},side:1};look={o:p,k:.6};close=.20;E.eye=p;E.fear=0;E.to={...q,v:6.4,hard:1};shout(E,'Get back!',1.4);let t=0;while(E.to&&(t+=D)<4&&!tamed(h))yield 0;E.to=null;
      if(!tamed(h)){const w=E.stab;w.side=C(E.yaw)*camDir.x-S(E.yaw)*camDir.z<0?-1:1;yield*moves_(E,HIGH,.26,k=>k*k*(3-2*k));yield*moves_(E,BACK,.24,k=>1-(1-k)*(1-k));shout(E,'I … I can’t look!',2.4);let u=0;while(!tamed(h)&&alive(h)){u+=D;w.hand=[BACK.hand[0]+.018*S(u*41),BACK.hand[1]+.022*S(u*53),BACK.hand[2]];if(u>1.1&&d.stun&&!tip_&&free__())hint('Slash to dispel it!',SHOW.slash(()=>d.stun?d:null));yield 0}if(tip_)done()}look=null;close=0;
      yield*moves_(E,{...LOW,k:1},.5,k=>k*k*(3-2*k));yield*moves_(E,REST,.4,k=>k);E.stab=null}
    const free__=()=>!trip&&!me.down&&!TALK.on()&&!room;
    /* it looks at him, and he looks at it */
    function*look_in(E,h){const d=h.d,p=d.g.position,K=WILD.POSE.snake;h.keeps_=true;h.sees=0;
      yield*staged(function*(){for(let t=0;t<2&&E.stab;t+=D)yield 0;E.stab=null;E.fear=.45;E.eye=p;stays_(d,E,K.panic,.2);const x=(p.x+E.x)/2,z=(p.z+E.z)/2,rf=RF({x,z});SCENE.at(rf[0],rf[1]-.55,.46,{v:2});{const s=R_(E)<R_(p)?1:-1,m=at(RF(p)[0]+s*1.5,RF(p)[1]-.5);yield*goes(m.x,m.z,2.4,3)}for(let t=0;t<.5;t+=D){turnsTo(E);yield 0}
        yield*speaks(E,'It’s … shaking.',2);WILD.pose(d,null,.4);yield .7;
        /* over to him, and around his boots */{const a=way(E,p),q={x:E.x+S(a)*.62,z:E.z+C(a)*.62};WILD.start(d,(function*(){const m=d.mind;yield*WILD.do.go(d,q.x,q.z,1.1,.12,4);m.aim=way(p,E);WILD.pose(d,K.low,.6);WILD.mark(d,'heart');for(;;){m.aim=way(p,E);yield 1}})(),5)}
        E.fear=.8;yield .9;yield*speaks(E,'What is it doing? What is it DOING?',2.3);E.fear=.5;yield*talkTo(E,FOOT());E.fear=0;yield*speaks(E,'I think I have to sit down.',2)});
      yield*fire_(h)}
    /* his fire, late at night, and the whole story */
    function*fire_(h){const place=()=>{sv.fire=7;pitch(7);const b=at(BED_[0]+.05,BED_[1]-.05),s=at(...SEAT_);goOut(b.x,b.z,YAW);siteStep(0);const E=lead('hunter');E.off=false;put(E,s.x,s.z,look_(...SEAT_,...FIRE_,.35));E.face=E.yaw;E.eye=null;E.fear=0;E.stab=null;sits_(E,true);yaw=look_(...BED_,...FIRE_,.4);night_();
          const q=[SEAT_[0]-.42,SEAT_[1]-.80];if(!alive(h)&&!owns('snake')){h=devil('snake',...q);h.friend=true}if(alive(h)){h.keeps_=true;h.sees=0;const c=at(...q),o=h.d.g.position;o.x=c.x;o.z=c.z;o.y=ground(c.x,c.z);h.d.home={x:c.x,z:c.z};h.d.yaw=YAW-.5;WILD.start(h.d,(function*(){WILD.pose(h.d,WILD.POSE.snake.nap,.1);for(;;){h.d.mind.aim=YAW-.5;if(dice()<.4)WILD.mark(h.d,'z',.8);yield 2.2}})(),5)}},
        night_=()=>{EVE.now(1,.86);const q=at(...FIRE_);EVE.fire={x:q.x,z:q.z,R:4.6,k:.8}},shot_=()=>SCENE.shot({...at(FIRE_[0]-.05,FIRE_[1]+(cw<ch?.20:-.60)),k:cw<ch?.60:.56,cut:1,open:1.6});
      yield*staged(function*(){yield*cut(()=>{place();shot_()});while(trip)yield 0;yield 1.1;yield*tells('hunter',FIRE1());yield*memory([FIRST,CALM,GONE],()=>{night_();shot_()});yield .5;yield*tells('hunter',FIRE2());yield*memory([PRINTS],()=>{night_();shot_()});yield .6;yield*tells('hunter',FIRE3());yield .5;yield*thinks('Somebody was up there with him. And came back without him.',4)});
      note('shed','marsh');fearT=0;fearStep(0);chartFear();const E=crew.hunter;if(E){E.idle=()=>[['I’ll stay here for a while.'],['It’s asleep. I can’t move my foot.','happy']];host={p:E,was:null,t:0}}EVE.to(0,0,.035);later_.push(function f(){if(EVE.k<.02||room){if(!host)EVE.fire=null}else later_.push(f)});
      say('And nobody has to be afraid of snakes anymore.',3.8);yield*calmly(.5);if(alive(h)){h.keeps_=false;if(!owns('snake')&&gap(h.d.g.position,you)<12)yield*asks(h);if(alive(h)){h.leave=1;fades(h)}}yield 1.5}
