    /* ================= the woodcutter =================
       His last log is on the fire. There's a whole sled of wood, but it's still out in the berry woods, and he won't go near it: there was something huge and hairy. He says that nobody should go, and then where it is.
       The Bear only wanted to help him pull. SLED_: where the sled stands, BEAR_: where it sits. BRIDGE_: that's as far as he goes. SIXTH: something he has never shown anybody */
    const SLED_=[-114.9,.7],SLEDA=look_(-114.9,.7,-112.4,-3.8),BEAR_=[-118.2,-1.7],BRIDGE_=[-38.7,13.5],
      /* the way back, over the bridge */
      BACK_=[[-114.9,.7],[-113.2,-2.4],[-110.2,-3.6],[-106.4,-1.0],[-102,2.5],[-97,7.2],[-91.5,11],[-85,12.5],[-76,12.6],[-66,12.5],[-57,12.5],[-50,12.5],[-45,12.55],[-41.7,12.8]].map(q=>({...at(...q)}));
    /* a line through all of them, without corners. s: how far along it, in metres */
    const smooth_=l=>{const P=[],N=14,G=i=>l[Math.max(0,Math.min(l.length-1,i))];for(let i=0;i<l.length-1;i++)for(let j=0;j<N;j++){const t=j/N,a=G(i-1),b=G(i),c=G(i+1),d=G(i+2),f=k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t*t*t);P.push({x:f('x'),z:f('z')})}P.push(G(l.length-1));
      const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+gap(P[i],P[i-1]));const T_=L[L.length-1];return{T:T_,at(s){if(s<=0){const a=way(P[0],P[1]);return{x:P[0].x+S(a)*s,z:P[0].z+C(a)*s,a}}if(s>=T_){const a=way(P[P.length-2],P[P.length-1]);return{x:P[P.length-1].x+S(a)*(s-T_),z:P[P.length-1].z+C(a)*(s-T_),a}}let i=1;while(L[i]<s)i++;const k=(s-L[i-1])/(L[i]-L[i-1]);return{x:lerp(P[i-1].x,P[i].x,k),z:lerp(P[i-1].z,P[i].z,k),a:way(P[i-1],P[i])}}}};
    const sled_=()=>put_('sled',()=>STAGE().sled(...SLED_,SLEDA)),axe_=()=>put_('axe',()=>STAGE().axe(SLED_[0]-1.5,SLED_[1]+.9,.5));
    const FETCH='I’ll go and get it';
    const WOOD=()=>{const hat=GIFTS.big('woodcutter');return[['It’s nothing. I’m only out of wood.'],['Well, no. There’s a whole sled of it. It’s just … still out there.','scared',[['Out where?',()=>[['In the berry woods. I was on my way home with it.','scared'],['And then there was this thing. Huge. Hairy. And it looked evil.','scared'],['I ran, and I left everything. Even my father’s axe.','scared'],
      [GIFTS.offer('woodcutter',hat,'I’d make a good hat for whoever brings it back. But nobody goes in there anymore.'),null,[[FETCH,()=>{note('woodAsk');return[['You? No. I can’t let you do that.','scared'],['Never mind. I shouldn’t have said anything.'],['… It’s right behind the big rock.','scared']]}],['That’s one for the hunter',()=>[['He has enough to do.'],['It’s only wood.','scared']]]],GIFTS.tag(hat)]]]]]]};
    /* so that nobody has to walk into it. Somebody asks him before, and that's how she hears about it */
    function*passing(a,b,l,stop,r=11){const p=folk_(a),q=folk_(b);for(let t=0;t<.6;){if(stop())return;t=!room&&free_()&&sayT<=0&&!p.led&&!q.led&&p.o&&q.o&&gap(p,you)<r&&gap(p,q)<5&&!p.path&&!q.path?t+.2:0;yield .2;if(TALK.on()&&TALK.with(p))return}for(const[k,t]of l){const o=folk_(k);if(stop()||TALK.on()||!o.o||gap(o,you)>18)return;shout(o,t,1.3+t.length*.05);yield 1.5+t.length*.05}}
    /* somebody lets something slip, and it only goes on once she has said that she'll go. If she doesn't want to they never bring it up again, but she can still ask. k: what they've told her then. by: who stands next to them, and where */
    function*lets(kind,l,at,k,by,said){const over={v:false};if(by){stay[by[0]]=by[1];calls_(by[0],by[1])}
      yield*together_((function*(){for(;;){yield*hear(kind,l,{at,seek:true});if(did(k))break;unaim();yield*calmly(1);stay[kind]=at;for(let t=0;t<12;t+=.5)yield .5}over.v=true;unaim();delete stay[kind];chartFear()})(),by?passing(kind,by[0],said,()=>over.v||did(k)):(function*(){})());if(by)delete stay[by[0]]}
    const GAVE=()=>[['It’s got a beard.','scared',[['It looks a bit like you',()=>[['… It does, doesn’t it?'],...SAME()]],['It was only scared',()=>[['Scared? Of me?'],['… Yes. That happens a lot.'],...SAME()]]]]],
      SAME=()=>[['Everybody runs away from it, and it only wants to carry the wood.'],['I know what that’s like.','happy'],...GIFTS.story('woodcutter',[['You’re not afraid of them. He wasn’t, either.'],['There’s something I’ve never shown anybody. Come with me.','scared']])];
    /* what he saw, that one night */
    const NIGHT={set(){then1(()=>cages_(false));pic_(137.4,261.6,.68,1,[[138.4,262.2,3.0,.9],[135.4,261.5,2.6,.35]]);['brute','snake','hexer','spider','imp'].forEach((k,i)=>in_(k,i,{rage:1}));
        const a=elder_(138.2,261.6,136.2,260.5,'calm');who_('woodcutter',136.0,260.3,137.6,263.4,'scared').panic=.8;a.yaw=look_(138.2,261.6,136.0,260.3,.35)},
      *say(){yield .8;yield*tells('woodcutter',[['There was something in all of them. It screamed, and it went at the bars.','scared']]);aloud(cast[0],'Go home. Please.');yield 1.4;yield*tells('woodcutter',[['So I went home. I’ve never run like that.','scared']]);mute_()}};
    const CAGE1=()=>[['I built this. It was going to be the sixth one.','scared',[['For whom?',()=>[['For the last apothecary. He wanted five of them, and they had to be strong.'],['He never told me what for. So one night I went up there and had a look.','scared']]]]]],
      CAGE2=()=>[['And then he was dead.','scared'],['I still think about it every night. That one of them got out. That I didn’t build them well enough.','scared',[['That wasn’t your fault',()=>[['You don’t know that. Nobody does.'],...CAGE3()]],['What did he want with them?',()=>[['I don’t know. I never dared to ask.'],...CAGE3()]]]]],
      CAGE3=()=>[['But the innkeeper might know. He sat at her table every week.'],['And don’t worry. I won’t tell anybody about you and the big one.'],['Nobody would believe me anyway.','happy']];
    /* they walk ahead, and stop when she doesn't keep up */
    function*leads_(E,pts,v,l=[]){let i=0,n=0,w=0,far_=0;const Z=at(...pts[pts.length-1]);E.waits=false;E.road=null;E.eye=null;for(;;){if(!E.to&&!E.halt_){if(i>=pts.length)return;const[r,f]=pts[i++];E.to={...at(r,f),v};w=0}
        /* is she ahead of them they simply walk a bit faster */if(!room&&gap(E,you)>7.5&&!E.halt_&&gap(you,Z)>gap(E,Z)){E.halt_=E.to||1;E.to=null;E.eye=you}else if(E.halt_&&(gap(E,you)<4.6||gap(you,Z)<gap(E,Z)-1)){E.to=E.halt_===1?null:E.halt_;E.halt_=null;E.eye=null}
        if(n<l.length&&!sh&&(w+=.1)>1.2&&!E.halt_){shout(E,l[n++],2.6);w=-2.4}
        /* she's somewhere else altogether: they wait for her there */
        if(E.halt_&&(far_+=.1)>14&&unseen(E)&&!trip&&!room&&free_()){far_=0;goto_(...RF(E),TALK.NAME[E.kind].replace('The ','the '))}else if(!E.halt_&&aim){far_=0;unaim()}
        yield .1}}
    function*wood(){if(did('wood'))return;
      if(!did('woodAsk'))yield*lets('woodcutter',WOOD,[2],'woodAsk',['innkeeper',[2]],[['innkeeper','Was that the last one, love? My soup’s getting cold.'],['woodcutter','That was the last one.']]);
      let h=null,calm=0;if(!did('bear')){goto_(...SLED_,'the berry woods');
        for(;;){keepUp();if(!room&&near(...SLED_,50)){sled_();axe_();if(!alive(h))h=devil('brute',...BEAR_,{fear:1,hp:330,wakes:9})}hot(h);if(h&&(room||me.down))h=null;if(tamed(h)&&free_()){if((calm+=.2)>1.6)break}else calm=0;yield .2}
        unaim();h.keeps_=true;note('bear')}
      yield*rides_(h);yield*sixth()}
    /* it takes the rope, she gets on, and off they go */
    function*rides_(h){if(did('sled'))return;
      if(!alive(h)){/* the page was closed in between. It has waited for her there */goto_(...SLED_,'the berry woods');yield*until(()=>near(...SLED_,30),'The Bear is still waiting there.',{first:3});sled_();axe_();h=devil('brute',SLED_[0]+1.7,SLED_[1]-2.2);h.friend=true;h.keeps_=true;while(!near(...SLED_,9)||!free_()){keepUp();yield .2}unaim()}
      const d=h.d,p=d.g.position,sl=sled_().l[0],way_=smooth_(BACK_),GAP=2.35;h.sees=0;
      yield*staged(function*(){SCENE.at(SLED_[0]+.7,SLED_[1]-2.1,.72,{v:2});const q=way_.at(GAP);WILD.start(d,(function*(){const m=d.mind;yield*WILD.do.go(d,q.x,q.z,2.2,.15,6);for(;;){m.aim=q.a;yield 1}})(),5);
        {const m=at(SLED_[0]+1.5,SLED_[1]+.9);yield*goes(m.x,m.z,2.4,4)}for(let t=0;t<4&&gap(p,q)>.3;t+=D){turnsTo(sl.position);yield 0}if(gap(p,q)>.3){p.x=q.x;p.z=q.z}
        WILD.pose(d,WILD.POSE.brute.sniff,.25);yield*thinks('What does it want with the rope?',2.2);WILD.pose(d,WILD.POSE.brute.four,.3);WILD.mark(d,'heart');yield*thinks('It wants to pull.',1.7)});
      /* she can walk, too. But why would she */
      let on_=false;const top={x:sl.position.x,z:sl.position.z,y:0,h:1.4};hint('Hop on',SHOW.tap(()=>({x:sl.position.x,z:sl.position.z,h:1.2}),()=>[[{g:sl,k:{h:1.2}},()=>{on_=true}]]));for(let w=0;!on_;w+=D){if(gap(you,sl.position)>9){if(tip_)done();aim=[...SLED_,'the sled'];keepUp()}else if(!tip_&&free_())hint('Hop on',SHOW.tap(()=>({x:sl.position.x,z:sl.position.z,h:1.2}),()=>[[{g:sl,k:{h:1.2}},()=>{on_=true}]]));yield 0}done();unaim();
      yield*staged(function*(){let s=0,v=0,u=0;drop('axe');const from_={x:you.x,y:you.y,z:you.z},seat=()=>{const o=sl.position,a=sl.rotation.y;return{x:o.x-S(a)*.12,y:o.y+.60,z:o.z-C(a)*.12,a}};
        rides={on(dt){u=Math.min(1,u+dt*2.2);const o=seat(),k=ease(u);you.set(lerp(from_.x,o.x,k),lerp(from_.y,o.y,k)+S(k*Math.PI)*.7,lerp(from_.z,o.z,k));yaw=turn(yaw,o.a,1-Math.exp(-8*dt))}};
        const place=()=>{const b=way_.at(s+GAP),a=way_.at(s);p.x=b.x;p.z=b.z;p.y=ground(b.x,b.z);d.yaw=b.a;d.mind.go=null;d.mind.aim=b.a;d.home.x=b.x;d.home.z=b.z;const f=way_.at(s+.8),g=way_.at(s-.8);sl.position.set(a.x,ground(a.x,a.z),a.z);sl.rotation.y=Math.atan2(f.x-g.x,f.z-g.z);sl.rotation.z=.02*S(now2*13)*Math.min(1,v/4)},T_=way_.T-GAP;
        WILD.pose(d,WILD.POSE.brute.four,.2);for(let t=0;t<.55;t+=D)yield 0;const say1=[[7,'It’s so strong!'],[30,'And it smells like honey.']];let n=0,q=0;
        while(s<T_-.05){const to=Math.min(9.2,.6+Math.sqrt(Math.max(0,T_-s)*7));v+=(to-v)*(1-Math.exp(-1.6*D));s=Math.min(T_,s+v*D);place();if((q+=D*v*2)>1){q=0;const a=sl.rotation.y;puff(sl.position.x-S(a)*.9+C(a)*(dice()-.5)*.8,sl.position.z-C(a)*.9-S(a)*(dice()-.5)*.8,-S(a)*.6,-C(a)*.6)}
          const c=way_.at(s+1.2);SCENE.shot({x:c.x,z:c.z,k:.92,v:5});if(n<say1.length&&s>say1[n][0])say(say1[n++][1],2.4);
          if(s>T_-26&&!crew.woodcutter){const E=lead('woodcutter'),e=at(...BRIDGE_);put(E,e.x,e.z,way(e,p));E.eye=p;E.idle=()=>[['… It’s got my axe.','scared']]}
          const E=crew.woodcutter;if(E){const l=gap(E,p);E.eye=p;E.fear=lim((15-l)/9,0,.9);if(l<15&&!E.said_){E.said_=1;shout(E,'Is that … my sled?',2)}}yield 0}
        /* over there he stands, and he's shaking */
        const E=crew.woodcutter||lead('woodcutter');if(gap(E,at(...BRIDGE_))>3){const e=at(...BRIDGE_);put(E,e.x,e.z,way(e,p))}E.eye=p;SCENE.at(BRIDGE_[0]-2.6,BRIDGE_[1]-.35,.70,{v:2});
        E.fear=.9;yield*speaks(E,'That’s the thing!',1.7);
        /* it has something for him */
        const X=STAGE().axe(0,0,0);X.scale.setScalar(1.25);d.w.arms[1].add(X);X.position.set(.14,-.86,-.62);X.rotation.set(1.57,.5,0);WILD.pose(d,null,.25);yield .4;const e=at(BRIDGE_[0]-1.45,BRIDGE_[1]-.20);WILD.start(d,(function*(){const m=d.mind;yield*WILD.do.go(d,e.x,e.z,1.3,.12,4);for(;;){m.aim=way(p,E);WILD.pose(d,HOLDS_,.35);yield 1}})(),5);
        SCENE.at(BRIDGE_[0]-1.3,BRIDGE_[1]-.2,.52,{v:1.6});for(let t=0;t<2.2;t+=D)yield 0;E.fear=.5;yield*speaks(E,'It’s … giving it back.',2.1);E.to={...at(BRIDGE_[0]-.48,BRIDGE_[1]-.05),v:.8};for(let t=0;t<1.1;t+=D)yield 0;X.parent&&X.parent.remove(X);for(let i=0;i<4;i++)art.spark(E.x,E.o.g.position.y+1,E.z,0xffe2a0,3,1.6,.05);E.fear=.12;{const b=at(BRIDGE_[0]-1.75,BRIDGE_[1]+.85);WILD.start(d,(function*(){const m=d.mind;yield .3;yield*WILD.do.go(d,b.x,b.z,1.2,.12,3);m.aim=way(p,E);WILD.pose(d,WILD.POSE.brute.sit,.4);for(;;){m.aim=way(p,E);yield 1}})(),5)}
        /* and she gets off, to stand next to them */
        {const o=at(BRIDGE_[0]-1.9,BRIDGE_[1]-1.10),a={x:you.x,y:you.y,z:you.z};SCENE.at(BRIDGE_[0]-1.5,BRIDGE_[1]-.4,.58,{v:2});rides.on=dt=>{u=Math.min(2,u+dt*1.9);const k=ease(u-1);you.set(lerp(a.x,o.x,k),lerp(a.y,ground(o.x,o.z),k)+S(k*Math.PI)*.5,lerp(a.z,o.z,k));yaw=turn(yaw,way(o,E),1-Math.exp(-8*dt))};for(let t=0;t<.7;t+=D)yield 0;rides=null}
        yield*talkTo(E,GAVE());E.fear=0;note('sled');WILD.mark(d,'heart')})}
    /* it holds something out to somebody, very carefully */
    const HOLDS_=(s,t)=>{s('up',.16);s('head',-.10,0,.05*S(t*1.5));s('ar',-1.35,0,-.10);s('al',-.15,0,-.05)};
    /* and then he shows her. It's on the other side of the river, not far from the bridge. The Bear comes along, but it won't go near that thing */
    function*sixth(){let E=crew.woodcutter,h=mine.find(o=>o.kind==='brute'&&o.keeps_);
      if(!E){/* she has come back: he's waiting on the bridge */goto_(...BRIDGE_,'the woodcutter');while(room||!near(...BRIDGE_,42)){keepUp();yield .3}E=lead('woodcutter');const e=at(...BRIDGE_);put(E,e.x,e.z,YAW)}E.fear=0;
      E.idle=()=>[['It isn’t far.'],['… I haven’t been over there since.','scared']];if(!alive(h)&&!owns('brute')){const q=at(BRIDGE_[0]-2.5,BRIDGE_[1]);h=devil('brute',BRIDGE_[0]-2.5,BRIDGE_[1]);h.friend=true;h.keeps_=true}
      while(gap(E,you)>6||!free_()){keepUp();yield .2}unaim();
      if(alive(h)){const d=h.d;h.sees=0;WILD.start(d,(function*(){const m=d.mind,p=d.g.position,I=at(SIXTH[0]+3.6,SIXTH[1]-.4);for(;;){/* never closer than that */const c=gap(p,at(...SIXTH))<5.4&&gap(you,at(...SIXTH))<5.2;if(c){m.go=null;m.aim=way(p,at(...SIXTH));WILD.pose(d,WILD.POSE.brute.shake||null,.2);yield .1;continue}const q=gap(p,you);if(q>3.4)WILD.do.send(d,you.x,you.z,q>7?6:3,2.6);else{m.go=null;m.aim=way(p,you)}yield 0}})(),4)}
      EVE.to(.86,.28,.05);later_.push(function f(){if(sv.ch!==6||!near(...SIXTH,44)||room)return;if(!did('wood')||crew.woodcutter)later_.push(f)});
      yield*leads_(E,[[-42.6,11.7],[-46,12.4],[-57.5,12.5],[-63,9.6],[-65.4,5.2],[SIXTH[0]+2.0,SIXTH[1]+1.3]],2.5,['It’s on the other side.','I haven’t been over here since.','Just a bit further.']);
      unaim();E.eye=at(...SIXTH);while(!near(...SIXTH,5.4)||!free_()){if(!near(...SIXTH,18)&&!aim)goto_(...SIXTH,'the woodcutter');keepUp();yield .15}unaim();
      yield*staged(function*(){const c=at(...SIXTH),w=[SIXTH[0]+.55,SIXTH[1]-2.15];EVE.to(1,.45,.3);EVE.lights([{...at(SIXTH[0]+.6,SIXTH[1]-1.3),R:3.2,k:.45}]);SCENE.at(SIXTH[0]+.5,SIXTH[1]-.5,.60,{v:1.7});{const e=at(SIXTH[0]+1.75,SIXTH[1]-.75);E.to={x:e.x,z:e.z,v:1.8};E.eye=c}{const m=at(...w);yield*goes(m.x,m.z,2.2,5)}for(let t=0;t<.7;t+=D){turnsTo(c);yield 0}
        yield*thinks('A cage?',1.6);
        if(alive(h)){const d=h.d,p=d.g.position,b=at(SIXTH[0]+4.4,SIXTH[1]-1.6);WILD.start(d,(function*(){const m=d.mind;if(gap(p,b)>2.2){if(gap(p,b)>9){p.x=b.x;p.z=b.z}yield*WILD.do.go(d,b.x,b.z,3,.3,4)}m.aim=way(p,c);for(;;){WILD.pose(d,WILD.POSE.brute.panic,.3);yield 1}})(),5);SCENE.at(SIXTH[0]+2.6,SIXTH[1]-.9,.66,{v:2});yield .9;yield*thinks('The Bear won’t come any closer. It knows what that is.',3.2);SCENE.at(SIXTH[0]+.7,SIXTH[1]-.6,.56,{v:1.8})}
        E.eye=you;yield*talkTo(E,CAGE1());
        yield*memory([NIGHT],()=>{SCENE.at(SIXTH[0]+.7,SIXTH[1]-.6,.56,{cut:1});EVE.lights([{...at(SIXTH[0]+.6,SIXTH[1]-1.3),R:3.2,k:.45}])});
        yield .4;yield*talkTo(E,CAGE2());yield .3;yield*thinks('He kept them in cages. And he wrote the grimoire?',3.6)});
      note('wood');fearT=0;fearStep(0);chartFear();E.idle=null;E.eye=null;{const l=[[-63,9.6],[-57.5,12.5],[-46,12.5],[-36,14]].map(q=>at(...q));leaves(E,l,2.2)}EVE.to(0,0,.03);
      if(alive(h)){h.keeps_=false;h.sees=0;say('Nobody has to be afraid of bears anymore. They’re all calming down.',4.4);yield*calmly(.6);WILD.start(h.d,(function*(){h.d.mind.aim=way(h.d.g.position,you);yield 1})(),2);if(gap(h.d.g.position,you)<12)yield*asks(h);if(alive(h)){h.leave=1;fades(h)}}
      yield 2}
