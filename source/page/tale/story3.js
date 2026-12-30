
    /* ================= the people she helps =================
       The seamstress and her mill are in MILL. The shepherd's sheep are the real ones from the meadow, spread out. The baker needs a salve */
    const FOLD=[114.2,68.6],LOST=[[[102,85],[104.2,87],[100.6,87.8]],[[143,84],[145.2,82.4],[146,85.6]],[[129,47],[131.6,45.6],[127.2,45.2]]],CLOUD=[130.4,48.8];
    const YES_S='I’ll find them';
    const SHEEP=()=>{const yes=[YES_S,()=>{note('sheepAsk');cur='sheep';return[['You will? There are nine of them!','happy'],['I’ll wait by the signpost in the meadow.'],['Behind the signpost.','scared']]}];
      return[['It was a storm! On the ground! It ran right through my flock.','scared'],['Now my sheep are all over the meadow.','scared',[yes,['And where were you?',()=>[['In front of them. Running.','scared',[yes]]]]]]]};
    const COUNT=n=>[...(n>9?[['… eight, nine, ten! All there.','happy',[['Didn’t you say nine?',()=>[['Nine, ten. They never stand still.','happy'],...CALM_S()]],['All there',()=>CALM_S()]]]]:[['… seven, eight, nine! All there.','happy'],...CALM_S()])];
    const CALM_S=()=>[['Look at them. They’re not even scared.'],['Then I won’t be, either.','happy'],...GIFTS.story('shepherd')];
    const BURN=()=>{const yes=['I’ll make you something',()=>{note('burnAsk');cur='burn';sv.brew='burn';keep();return[['The last apothecary had a salve for that.'],['He used something that only grows where there has been a fire.'],['It smelled awful. But it helped!','happy']]}];
      return[['Do you have something for burns?','scared'],['It’s only a small one. It’s just … my whole hand.','scared',[yes,['What happened?',()=>[['Something was burning by the road, so I ran to help. And then it turned around.','scared'],['Now I can’t even go near my own oven.','scared',[yes]]]]]]]};
    const BURNT=()=>[['Is that it? It smells just like his.',null,[['Give me your hand',()=>{BAG.add('burn',-1);note('burn');const p=folk_('baker');art.spark(p.x,p.o.g.position.y+.8,p.z,0xffb0d8,8,1.8,.06);return[['Ow. Ow! … Oh.'],['It doesn’t hurt any more!','happy'],['You know, he always said that fire is only afraid of going out.'],['I never knew what he meant by that.'],...GIFTS.story('baker',[['I think I’ll go and sit by my oven for a while.','happy']])]}]]]];
    /* which of the three she's busy with */
    let cur=null;
    /* after the second one the bell rings, and nothing else shows her the way until she has been to church */
    const flock_=()=>did('sheepAsk')&&!did('sheep'),/* and she has to have helped a few others, too */due_=()=>helped()>1&&sv.cures>=T.jobs,church_=()=>bell_||due_()&&!did('mass')&&!flock_();
    /* where she has walked, so somebody can come after her */
    const steps_=[];const treads=()=>{const l=steps_[0];if(!l||Math.hypot(l.x-you.x,l.z-you.z)>.3){steps_.unshift({x:you.x,z:you.z});if(steps_.length>90)steps_.pop()}},behind=d=>steps_[Math.min(steps_.length-1,Math.round(d/.3))]||you;
    const flock=()=>HERD.all.filter(b=>b.k==='sheep').slice(0,9);
    /* the storms of the meadow keep out of it meanwhile. There's one that matters */
    const quiet_=g=>{const k=g.kinds[0],o=k==='storm'&&did('sheepAsk')&&!did('sheep')?FOLD:k==='dark'&&sv.ch===7&&!did('girl')?RING:null;return!!o&&Math.hypot(...RF(g).map((v,i)=>v-o[i]))<95};
    function*sheep(){if(did('sheep'))return;const again_=did('sheepAsk');if(!again_)yield*hear('shepherd',SHEEP,{at:[1,2]});
      const p=lead('shepherd');{const q=from(p,8,20,0,false);if(!room&&gap(p,you)<26&&q)leaves(p,[q],2.2);else release('shepherd')}while(crew.shepherd)yield .3;
      /* the flock, in three places. Only while she can't see any of it, or right away after a reload */
      const L=flock(),line=[];let cloud=null,said=0;while(!again_&&!room&&L.some((b,i)=>{const[r,f]=LOST[i/3|0][i%3];return gap(you,at(r,f))<30||gap(you,b)<30}))yield .5;
      L.forEach((b,i)=>{const[r,f]=LOST[i/3|0][i%3],q=at(r,f);solid(q,.45);b.was=b.was||{...b.home};b.x=q.x;b.z=q.z;b.home={x:q.x,z:q.z};b.lost=1;b.gen=null;b.to=null;b.yaw=dice()*6});
      const E=lead('shepherd');{const q=at(FOLD[0]-.35,FOLD[1]+.35);put(E,q.x,q.z,YAW)}E.idle=()=>[['Nine of them! They can’t have gone far.','scared']];
      const join=b=>{b.lost=0;b.tame=true;line.push(b);const i=line.length-1;b.gen=b.own=(function*(){b.nodT=b.lieT=b.lookT=0;for(;;){const q=b.goal||behind(1.25+i*.72),l=gap(b,q);if(l>.35)b.to={x:q.x,z:q.z,v:lim(l*1.7,.7,7),near:.2};yield .12}})();b.wait=0};
      for(;;){treads();const inside=room||me.down;
        /* one of the three places: once she's close enough they come to her */
        for(let g=0;g<3;g++){const l=L.slice(g*3,g*3+3);if(!l.some(b=>b.lost))continue;const n=near(...LOST[g][0],15);
          if(g===2){if(near(...CLOUD,46)&&!alive(cloud)&&!did('cloud')&&!inside){cloud=devil('storm',...CLOUD,{fear:1,hp:235,wakes:8.5})}if(alive(cloud)&&!tamed(cloud)){hot(cloud);continue}if(!did('cloud')){if(!alive(cloud))continue;note('cloud')}}
          if(n&&!unrest()&&l.some(b=>gap(b,you)<3.4)){for(const b of l)join(b);const k=line.length;yield .1;if(quietly()||sayT>0)say(k<9?k+' of nine. They stay close to you.':'All nine! Back to the signpost.',3.4);if(k>8)goto_(...FOLD,'the shepherd')}}
        for(const b of line)if(b.gen!==b.own)b.gen=b.own;
        /* and there's one more, at the very end of the line */
        if(tamed(cloud)&&cloud.joined&&cloud.d.mind.busy<3&&!cloud.d.offer&&!cloud.d.vow&&!HUG.with(cloud.d))cloud.joined=false;
        if(tamed(cloud)&&!cloud.d.offer&&!cloud.d.vow&&!HUG.with(cloud.d)&&cloud.d.mind.busy<3&&line.length>=1&&!cloud.joined&&line.includes(L[6])){cloud.joined=true;yield 1.4;if(alive(cloud)){const d=cloud.d,i=line.length;WILD.start(d,(function*(){const m=d.mind,p=d.g.position;for(;;){const q=cloud.goal||behind(1.25+i*.72+.5),l=gap(p,q);if(l>.5)WILD.do.send(d,q.x,q.z,lim(l*1.7,.7,7),.3);else{m.go=null;if(cloud.goal)m.aim=YAW-.25}yield 0}})(),4)}}
        if(!bell_&&(cur==='sheep'||!cur)){const g=[0,1,2].find(g=>L.slice(g*3,g*3+3).some(b=>b.lost));if(g!==undefined&&!TRAIL.mark&&free_()&&!room){const o=[0,1,2].filter(g=>L.slice(g*3,g*3+3).some(b=>b.lost)).sort((a,b)=>gap(you,at(...LOST[a][0]))-gap(you,at(...LOST[b][0])))[0];if(!near(...LOST[o][0],9))goto_(...LOST[o][0],'some of the sheep')}else if(g===undefined){if(!aim||aim[2]!=='the shepherd')goto_(...FOLD,'the shepherd');else keepUp()}}
        if(line.length===9&&near(...FOLD,5.2)&&free_())break;yield 0}
      /* he counts them */
      unaim();yield*staged(function*(){const c=tamed(cloud)&&gap(cloud.d.g.position,you)<26,SP=[[.95,1.75],[2.05,1.55],[3.05,1.0],[.55,-.55],[3.0,-.75],[1.45,-1.45],[2.45,-1.95],[3.9,.2],[1.3,2.6]];line.forEach((b,i)=>{b.goal=at(FOLD[0]+SP[i][0],FOLD[1]+SP[i][1])});if(c)cloud.goal=at(FOLD[0]+1.75,FOLD[1]+.15);
        SCENE.at(FOLD[0]+1.0,FOLD[1]+.1,.86);E.to={...at(...FOLD),v:2.4};for(const t of['One … two … three …','Four … stand still! … five …','Six, seven …'])yield*speaks(E,t,1.7);if(c)WILD.mark(cloud.d,'note');SCENE.free();hold=false;TALK.forget(E);lines=COUNT(c?10:9);talker=E;while(!TALK.on()&&!TALK.ask(E))yield .1;while(TALK.on())yield 0;lines=talker=null});
      note('sheep');for(const b of line){b.tame=false;b.goal=null;b.gen=b.to=null;b.home=at(...RF(b))}sheepHome();E.idle=()=>[['Ten sheep and no storm. What a day!','happy']];if(alive(cloud)){cloud.d.home={x:cloud.d.g.position.x,z:cloud.d.g.position.z};fades(cloud)}fearT=0;
      /* he stays with them until she's out of sight. Nothing has to wait for that */if(crew.shepherd===E)E.off={stay:true};yield 2}
    /* back to where they always graze, once she's gone */
    const sheepHome=()=>{const f=()=>{const L=flock();if(L.some(b=>gap(b,you)<40)&&!room){later_.push(f);return}for(const b of L)if(b.was){b.home=b.was;b.x=b.was.x;b.z=b.was.z;b.was=null;b.gen=b.to=null;b.lost=0}};later_.push(f)};
    function*bread(){if(did('burn'))return;
      /* the mill is all he can think of, until he has told her about it */
      while(MILL.state()<1&&!did('bakerTold')){if(!no('priest')&&TALK.heard(folk_('baker')))note('bakerTold');yield .5}while(TALK.on())yield .2;
      if(!did('burnAsk'))yield*hear('baker',BURN,{at:[0,1]});
      while(!BAG.has('burn')){if(!bell_&&(cur==='burn'||!cur&&!church_()))keepBrew('burn');else if(want==='pot')want=null;yield .4}
      cur='burn';want=null;while(BAG.cooking||!free_())yield .1;toFolk('baker');yield .3;say('A burn salve. It smells awful. The baker is waiting for it.',4);yield*hear('baker',BURNT,{at:[0,1],seek:true});unaim();fearT=0;yield 2}
    /* pick it, bring it home, put it in the pot */
    function keepBrew(k){const b=BAG.BOOK[k],has_=BAG.ready(k);if(sv.brew!==k&&!BAG.has(k)){sv.brew=k;keep()}want=room&&!NAVE.in&&has_?'pot':null;if(TRAIL.mark||!free_()||want)return;if(!has_){if(room||!near(b.at[0],b.at[1],8))goto_(...b.at)}else if(room||!near(...RF(PORCH),3))goto_(...RF(PORCH),'your pot')}
    function*thread(){/* the mill goes by itself */while(MILL.state()<4){if(MILL.state()===1)cur=cur||'mill';if(MILL.state()>2)cur='mill';yield .6}}
    /* who else needs something. Whoever is closest */
    /* what she has said yes to, and hasn't done yet */
    const owed=()=>MILL.state()>0&&MILL.state()<4?'mill':did('sheepAsk')&&!did('sheep')?'sheep':did('burnAsk')&&!did('burn')?'burn':null;
    function*guide(){yield 1;let w=0;while(helped()<3){/* after the second one the bell comes first */if(!cur&&!bell_&&(!due_()||did('mass')))cur=owed();
        if(cur==='mill'&&MILL.state()>3||cur==='sheep'&&did('sheep')||cur==='burn'&&did('burn')){cur=null;yield 3.5}
        else if(!TRAIL.mark&&free_()&&!room){
          if(cur==='mill'){if(MILL.state()<2)LINES.show();else if(MILL.state()===3)toFolk('seamstress')}
          else if(!cur&&!church_()){const l=[];if(MILL.state()<1)l.push(['seamstress','She can’t sleep']);if(!did('sheepAsk'))l.push(['shepherd','He has lost something']);if(!did('burnAsk')&&(MILL.state()>0||did('bakerTold')))l.push(['baker','He has burned his hand']);
            l.sort((a,b)=>gap(folk_(a[0]),you)-gap(folk_(b[0]),you));if(l.length&&gap(folk_(l[0][0]),you)>12){toFolk(l[0][0]);if((w-=1)<=0&&quietly()){w=20;say(helped()?'Somebody else needs an apothecary, too.':'The seamstress, the shepherd, the baker: they all need an apothecary.',4.6)}}}}
        yield 1}
      cur=null}
    let bell_=false;
    /* after the second one he calls them all to church */
    const BENCH=[['baker',-1.0,1.42],['innkeeper',-2.15,1.42],['farmer',1.65,1.42],['shepherd',2.75,1.42],['woodcutter',-1.35,2.64],['digger',2.05,2.64],['hunter',3.1,2.64],['seamstress',-2.45,2.64]];
    /* whoever is in the church stays in there when she goes home. nave: see step2 */
    const pulpit=(o={})=>{const p=STAGE().preacher(o);cast.push(p);p.nave=p.still=true;p.nod=o.asleep?0:o.down===undefined?.22:o.down;if(o.asleep)p.asleep=true;return p},seat=(k,x,z,mood)=>{const C=NAVE.C,p=STAGE().inn(k,x,z-.08,Math.atan2(C.px-x,C.pz-z),mood,1.52);p.nave=true;cast.push(p);return p};
    function*mass(){if(did('mass'))return;const not=()=>!due_()||!!jr||!free_()||room||flock_()||!!cur;for(let t=0;t<5;){t=not()?0:t+.5;yield .5}
      bell_=true;away_to=[NAVE.DOOR.r,NAVE.DOOR.f];for(const k of people)if(k!=='girl')gone.add(k);cur=null;goto_(NAVE.DOOR.or,NAVE.DOOR.of,'the church');let L=null,pr=null;
      enters=()=>{L=BENCH.map(([k,x,z])=>seat(k,x,z,'scared'));pr=pulpit({mood:'scared'})};
      yield*until(()=>{if(!NAVE.in&&(!aim||aim[2]!=='the church'))goto_(NAVE.DOOR.or,NAVE.DOOR.of,'the church');return NAVE.in},'The church bell is ringing. Everybody is going there.',{every:20,t:4.6});enters=null;unaim();while(trip)yield 0;
      yield*staged(function*(){const C=NAVE.C;SCENE.shot({x:-.55,y:1.6,z:-.05,k:.92,v:1.5});yield 1.3;yield*speaks(pr,'You’re afraid. I can see it from up here.',2.9);yield*speaks(pr,'And you should be!',1.9);
        yield*together_(speaks(pr,'It’s your own fear that brings the devils here!',3.6),...L.map((p,i)=>(function*(){yield .5+i*.16;yield*stream(head(p,1.5),()=>[C.wx+.1,C.y+2.9,[-.2,2.1,4.4][i%3]],3.1,{n:15,up:.55,s:.34,w:.18})})()));
        yield*speaks(pr,'All of you. Every single night!',2.4);yield .3;yield*thinks('They were scared before. Now look at them.',3);
        yield*cut(()=>{dismiss();SCENE.free(true);NAVE.leave();for(const k of gone)if(crew[k]&&crew[k].off)release(k);gone.clear();for(const p of TOWN.folk)if(p.x>9e3||p.far)TOWN.back(p)})});
      note('mass');bell_=false;relapse();while(trip)yield 0;yield .5;yield*thinks('Some of them have gone wild again. All that fear has to go somewhere.',4.6)}
    CH[6]=function*(){want=null;if(!did('people')){note('people')}yield*together_(thread(),sheep(),bread(),mass(),guide());yield 2;yield*work(2);yield*calmly(1)};
