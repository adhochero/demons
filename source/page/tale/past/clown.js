    /* ================= the innkeeper =================
       The two old friends sat at her table every week. But she hasn't slept for days: something laughs over at the travelling show, where nobody has been for years.
       The Clown only wants somebody to laugh. It hides, then it's wild, and then it tells her the only joke it knows.
       PEEK: where it looks out. TABLE_: that was his table, STOOLS: where they sat */
    const SHOW_=[98,-107],PEEK=[[92.4,-103.2,1.2],[98.8,-100.9,.785],[105.0,-102.8,.35]],TABLE_=[4.1,4.4],STOOLS=[[5.08,4.61],[3.80,3.45],[3.43,5.14]];
    let glee_=0;
    const LISTEN='I’ll go and have a look';
    const INN_=()=>{const g=GIFTS.big('innkeeper');return[['The last apothecary? That was his table. The one right there.'],['But not today, love. I haven’t slept in a week.','scared',[['Why not?',()=>[['It laughs. Every single night, over at the travelling show.','scared'],['And nobody has been at that show for years, love.','scared'],['I’m sure it’s only the wind.',null,[['The wind doesn’t laugh',()=>[['No. It doesn’t, does it?','scared'],
      [GIFTS.offer('innkeeper',g,'For one quiet night I’d give away my best recipe. And then I could tell you all about him.'),null,[[LISTEN,()=>{note('showAsk');return[['You’d really go there? All by yourself?','scared'],['If it wants to show you a trick, love, say no.','scared']]}],['I wouldn’t go there, either',()=>[['No. Of course not. Forget that I said anything, love.','scared']]]],GIFTS.tag(g)]]]]]]]]]]};
    const FUN=()=>{const on_=()=>GIFTS.story('innkeeper',[['And I still owe you a story. Come on, love. Not out here.']]);return[['Oh, that was good!','happy'],['And I’ve been scared of that for years?',null,[['It only wants somebody to laugh',()=>[['And everybody ran away. You poor thing.','happy'],...on_()]],['It was just as scared as you',()=>[['Of me? I only carry the soup, love.','happy'],...on_()]]]]]};
    /* it laughs. That's all it says */
    const giggle=(o,t,T)=>shout({get x(){return o.g.position.x},get z(){return o.g.position.z},o:{g:o.g,tall:1.8}},t,T),
      confetti=(x,y,z,n=22)=>{for(let i=0;i<n;i++)art.spark(x+(dice()-.5)*.5,y+.4+dice()*1.2,z+(dice()-.5)*.5,[0xff5a7a,0xffc24a,0x5ad0b0,0x9d7bf5,0xfff1d9][i%5],1,2.6+dice()*1.6,.075);for(let i=0;i<9;i++){const a=i*.7;art.smoke(x+S(a)*.3,y+.5+dice()*.7,z+C(a)*.3,S(a)*1.5,.6+dice(),C(a)*1.5,.45+dice()*.25,.8+dice()*.4,.85)}};
    /* the only trick it knows: three lights in the air, and one of them always comes down on its head */
    function*trick(d){const m=d.mind,K=WILD.POSE.hexer,p=d.g.position,o=[];WILD.pose(d,K.bow,.2);yield 1.5;WILD.pose(d,null,.2);yield .25;for(let i=0;i<3;i++){const q=art.orb([0x2fd0b4,0xffc46b,0x9d7bf5][i],.30,.42);q.visible=true;m.props.push(q);o.push(q)}WILD.pose(d,K.juggle,.2);
      const put_=(q,u)=>{const s=S(d.yaw),c=C(d.yaw),k=u<.5?u*2:(u-.5)*2,w=u<.5?1:-1,x=w*(.30-.60*k);q.position.set(p.x+c*x+s*.34,p.y+.86+4*k*(1-k)*.92,p.z-s*x+c*.34)};
      for(let t=0;t<2.9;t+=m.dt||.016){o.forEach((q,i)=>put_(q,(t*.95+i/3)%1));yield 0}
      /* and there it comes */{const a=o[0].position.clone(),y=p.y+3.1;for(let t=0;t<.62;t+=m.dt||.016){const u=t/.62,h=u<.45?lerp(a.y,y,Math.sin(u/.45*1.571)):lerp(y,p.y+1.72,((u-.45)/.55)**2);o[0].position.set(lerp(a.x,p.x,u),h,lerp(a.z,p.z,u));o.slice(1).forEach((q,i)=>put_(q,(2.9*.95+t*.5+(i+1)/3)%1));yield 0}}
      while(m.props.length)art.give(m.props.pop())}
    /* it stays right there and looks at somebody. how: what it's doing meanwhile */
    const stays_=(d,o,how=null,T_=.3)=>{WILD.start(d,(function*(){for(;;){d.mind.aim=way(d.g.position,o);yield .4}})(),5);WILD.pose(d,how,T_)};
    function*funny(d,gen){let on=true;WILD.start(d,(function*(){yield*gen;on=false;for(;;)yield 1})(),5);while(on&&d.mind)yield 0}
    /* the two of them. low: how far down they sit */
    const seats=(p,low=.17)=>{const w=p.wear;p.wear=W=>{w(W);W.y-=low};return p},sat=(who,i,j,mood,o)=>who==='old'?seats(elder_(...STOOLS[i],...STOOLS[j],mood,{arm:-.75,...o})):seats(who_(who,...STOOLS[i],...STOOLS[j],mood)),
      inn_=(night,k=.46)=>pic_(TABLE_[0]+.15,TABLE_[1]+.45,k,night,[[TABLE_[0]+.1,TABLE_[1]-.1,2.9,.85],[TABLE_[0]+2.2,TABLE_[1]+1.4,2.4,.35]]);
    const FRIENDS={set(){inn_(.12);EVE.now(.55,.05);const a=sat('old',2,0,'happy'),b=sat('priest',0,2,'happy');b.still=false;b.act='laughs'},
      *say(){aloud(cast[0],'… and then the goat ate the whole hat!');yield 1.8;yield*tells('innkeeper',[['They’d been friends since they were boys.'],['Nobody could make the priest laugh the way he could.','happy']]);mute_()}};
    const ASKED={set(){inn_(.5);sat('old',2,0,'calm');sat('priest',0,2,'scared').bend=.16},
      *say(){aloud(cast[1],'Find out what they are. You’re the only one I trust.');yield 1.8;yield*tells('innkeeper',[['Then the devils came. The priest was sure that they come straight from hell.','scared'],['And he asked his friend to find out more about them.']]);mute_()}};
    const ROW_={set(){inn_(.9,.50);const a=elder_(3.05,5.35,5.3,4.8,'scared',{arm:-1.1}),b=who_('priest',5.45,4.95,3.05,5.35,'scared',.35);b.bend=.12;a.bend=.06},
      *say(){aloud(cast[0],'They’re only scared! Of us!');yield 2.3;aloud(cast[1],'That’s what they want you to think!');yield 1.9;yield*tells('innkeeper',[['And then, one night, they were shouting at each other.','scared'],['I stayed in the kitchen, love.']]);mute_()}};
    const ALONE_={set(){inn_(1,.42);sat('old',2,0,'calm').nod=.16},*say(){yield .9;yield*tells('innkeeper',[['After that he always came alone.'],['And he still ordered two.']])}};
    const TABLE1=()=>[['He sat right there. Every week.'],['And you know who sat next to him? The priest.','calm',[['The priest?',()=>null]]]],
      TABLE2=()=>[['And then, one morning, the priest told us that a devil had got him.','scared'],['He cried so much that nobody dared to ask him anything.',null,[['What did they fight about?',()=>[['I don’t know. You don’t ask the priest, love. Nobody does.'],['That’s all I can tell you.']]],['Thank you',()=>[['Don’t tell anybody that I said that.','scared']]]]]];
    function*show(){if(did('show'))return;
      if(!did('showAsk'))yield*lets('innkeeper',INN_,[1],'showAsk',['baker',[3]],[['baker','Did you hear it, too? Last night?'],['innkeeper','Shh! Not so loud.']]);
      let h=null;if(!did('laughed')){goto_(...SHOW_,'the travelling show');let n=0,g=null,t=1,calm=0,eve=false,lost=0;const clear=()=>{if(g){oldsOff();g=null}};
        try{for(;;){keepUp();if(room||trip||!near(...SHOW_,46)){clear();if(!aim)goto_(...SHOW_,'the travelling show');if(h&&(room||me.down))h=null;yield .2;continue}
          if(!eve&&!room){eve=true;EVE.to(.85,.30,.07)}if(aim&&aim[2]==='the travelling show'&&near(...SHOW_,15))unaim();
          /* it's here, and then it's somewhere else */
          if(n<PEEK.length){const[r,f,a]=PEEK[n];if(!g){g=old_('hexer',r,f,a,{held:n===1?'wave':null});g.dark.value=1;t=n?.5:1.4}g.yaw=turn(g.yaw,way(g.g.position,you),.12);
            if((t-=.1)<=0&&near(...SHOW_,26)&&!sh){t=4.2;giggle(g,['Hee hee!','Ha ha!','Hee hee hee!'][n],1.7);if(!n&&!did('heard')&&quietly()){note('heard');say('Somebody’s laughing.',2.6)}}
            /* she can't find it: the lights help */if((lost+=.1)>14&&!aim&&near(...SHOW_,30))goto_(r,f,'the laughing');if(near(r,f,4.4)&&free_()&&!TALK.on()){lost=0;unaim();giggle(g,'Ha ha ha!',.7);yield .35;confetti(g.g.position.x,g.g.position.y,g.g.position.z);hush_();clear();n++;yield n<PEEK.length?.8:1.1;continue}}
          else{if(!alive(h)){let q=null;for(const[r,f]of[[98,-108.4],[95.4,-107.4],[100.8,-107.6],[98,-102.6]])if(gap(at(r,f),you)>4.2&&!q)q=[r,f];q=q||SHOW_;h=devil('hexer',...q,{fear:1,hp:300,wakes:60});const p=h.d.g.position;confetti(p.x,p.y,p.z,30);giggle(h.d,'HA HA HA!',1.6);wake(h.d)}hot(h);if(h&&(room||me.down))h=null;if(tamed(h)&&free_()){if((calm+=.1)>1.4)break}else calm=0}
          yield .1}}finally{clear()}
        unaim();yield*joke(h)}
      yield*table_()}
    /* its big moment */
    function*joke(h){const d=h.d,p=d.g.position,K=WILD.POSE.hexer,O=at(98,-107.2);h.keeps_=true;h.sees=0;
      yield*staged(function*(){SCENE.at(97.4,-108.7,.62,{v:2});WILD.start(d,(function*(){const m=d.mind;yield*WILD.do.go(d,O.x,O.z,2.6,.15,6);for(;;){m.aim=way(p,you);yield 1}})(),5);const m=at(96.2,-109.1);yield*goes(m.x,m.z,2.6,5);for(let t=0;t<3&&gap(p,O)>.4;t+=D){turnsTo(p);yield 0}if(gap(p,O)>.5){p.x=O.x;p.z=O.z}for(let t=0;t<.4;t+=D){turnsTo(p);yield 0}
        d.mind.aim=way(p,you);yield*funny(d,trick(d));float(p.x,p.z,2.2,'Bonk!','#ffe08a');art.spark(p.x,p.y+1.7,p.z,0xffe08a,8,2.2,.06);stays_(d,you,K.snapUp,.08);d.sq=2.6;WILD.mark(d,'star');yield 1.1;WILD.pose(d,null,.2);yield 1.2;
        /* nobody ever does. bit by bit its head goes down */WILD.pose(d,K.off,1.2);yield 1.3});
      let ha=false;const show_=()=>hint('Laugh',SHOW.tap(()=>({x:p.x,y:p.y,z:p.z,h:1.75}),()=>[[d,()=>{ha=true}]]));for(;!ha;){if(gap(you,p)>9){if(tip_)done();aim=[...SHOW_,'the Clown'];keepUp()}else if(!tip_&&free_())show_();yield 0}done();unaim();
      glee_=2.2;for(let i=0;i<3;i++){float(you.x,you.z,2.0+i*.12,['Ha!','Ha ha!','Ha ha ha!'][i],'#ffe7a8');yield i<2?.42:.2}WILD.pose(d,null,.1);WILD.mark(d,'!');yield .45;WILD.pose(d,K.jig,.15);WILD.mark(d,'heart');confetti(p.x,p.y+.3,p.z,30);yield .9;
      yield*staged(function*(){const E=lead('innkeeper'),a=at(104.6,-111.6),b=at(100.7,-108.5);E.idle=null;put(E,a.x,a.z,way(a,O));stays_(d,E,K.wave,.2);E.fear=.35;E.eye=p;E.o.g.visible=true;SCENE.at(98.8,-108.4,.74,{v:1.8});{const m=at(96.4,-108.9);path={x:m.x,z:m.z,v:2}}E.to={x:b.x,z:b.z,v:3.2};yield .35;path=null;shout(E,'It went so quiet, love. I thought …',2.3);for(let t=0;t<3.4&&E.to;t+=D)yield 0;
        E.fear=.95;WILD.pose(d,null,.2);yield*speaks(E,'Oh no. Oh no no no.',1.8);
        /* two people! It gives her a flower. The flower is one of those */
        const X=STAGE().flower(0,0,1.7,0xff8ab0,4);d.w.arms[1].add(X);X.position.set(.02,-.52,.05);X.rotation.set(1.5,0,0);const e=at(99.45,-107.9);WILD.start(d,(function*(){const m=d.mind;yield*WILD.do.go(d,e.x,e.z,1.3,.12,4);m.aim=way(p,E);WILD.pose(d,HOLDS_,.3);for(;;){m.aim=way(p,E);yield 1}})(),5);for(let t=0;t<2.4;t+=D)yield 0;
        for(let i=0;i<26;i++)art.spark(p.x+S(d.yaw)*.25+(dice()-.5)*.3,p.y+1.2+dice()*.5,p.z+C(d.yaw)*.25+(dice()-.5)*.3,[0x9fd8ff,0xd8f2ff,0x6ab8f0][i%3],1,2.2+dice(),.07);float(p.x,p.z,2.2,'Splash!','#bfe8ff');WILD.pose(d,K.snapUp,.08);d.sq=2.4;yield 1.5;
        E.fear=.35;yield*speaks(E,'Pff.',1.0);E.fear=0;E.act='laughs';E.since=0;glee_=2.4;WILD.pose(d,K.ta,.15);WILD.mark(d,'heart');confetti(p.x,p.y+.3,p.z,26);yield*speaks(E,'Ha! Ha ha ha!',2.2);E.act='stand';if(X.parent)X.parent.remove(X);WILD.pose(d,K.clap,.2);
        E.eye=you;yield*talkTo(E,FUN());note('laughed');stays_(d,you,K.wave,.2);yield .7})}
    /* and at his table, late at night, she tells her about him */
    function*table_(){const place=()=>{const E=lead('innkeeper'),e=at(5.55,5.25),w=at(3.25,4.95);for(const k of people)if(k!=='innkeeper')gone.add(k);put(E,e.x,e.z,look_(5.55,5.25,3.25,4.95,.25));E.eye=null;E.fear=0;E.face=E.yaw;E.idle=()=>[['Sit down, love.','happy']];goOut(w.x,w.z,look_(3.25,4.95,5.55,5.25,.2));lit()},lit=()=>{EVE.now(1,.80);EVE.lights([{...at(TABLE_[0]+.1,TABLE_[1]-.1),R:2.9,k:.85},{...at(TABLE_[0]+2.2,TABLE_[1]+1.4),R:2.4,k:.35}])},shot_=()=>{/* nobody is behind the wall, so it stays closed */art.U.shut=true;SCENE.at(TABLE_[0]+.3,TABLE_[1]+.35,.50,{cut:1})};
      yield*staged(function*(){yield*cut(()=>{for(const h of[...mine])if(h.kind==='hexer')away(h);place();shot_()});const E=crew.innkeeper;while(trip)yield 0;yield .7;yield*talkTo(E,TABLE1());
        yield*memory([FRIENDS,ASKED,ROW_,ALONE_],()=>{lit();shot_()});yield .5;yield*talkTo(E,TABLE2());yield .3;yield*thinks('So that’s what the cages were for. The priest wanted to know what they are.',4)});
      note('show');fearT=0;fearStep(0);chartFear();{const E=crew.innkeeper;if(E){const q=at(1.2,11.5);E.idle=null;leaves(E,[q],1.8)}}EVE.lights([]);EVE.to(0,0,.035);later_.push(function f(){if(sv.ch>6)return;if(!room&&near(0,0,34)&&EVE.k>.05)later_.push(f);else gone.clear()});
      say('And nobody has to be afraid of clowns anymore.',3.8);yield 2.5}
