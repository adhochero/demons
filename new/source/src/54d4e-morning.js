    /* ================= chapter 12: the morning after, the last evening, and everything after that =================
       'dawn': it has got light. 'stay': they want her to stay, and nobody has to hide any more. 'gift': the three of them have said what they had to say at the graves. 'gift0', 'gift1': she has put something down there. 'yard': the little girl has asked about him.
       'lights': there's a lantern on every door. 'hung2': his is back on its hook. 'open22': her door is open. 'after': the first morning after that. From there on it simply goes on */
    const SIT_=STEP_(.38,7.24),WEE_=STEP_(1.28,7.30),GR_=[[-7.85,-70.45],[-6.05,-70.8]],GMID=at(-7.0,-71.9);
    let W12=null,lamps12=null,leaf12=null,beam12=null,wait12=false,hit12=false;
    const wee=()=>{if(alive(W12))return W12;W12=mine.find(h=>h.d&&h.d.kind==='cherub'&&alive(h))||devil('cherub',...RF(WEE_));W12.friend=W12.keeps_=true;W12.sees=0;return W12},
      /* nobody needs a rake or a spear any more */bare12=p=>{if(p.tool&&p.tool.parent)p.tool.parent.remove(p.tool);p.tool=null;return p},
      here12=(k,q,a,mood='calm')=>{const p=bare12(comes4(k,q,a,mood));if(p.o.gear)p.o.gear.visible=false;Object.assign(p,{x:q.x,z:q.z,v:0,to:null,then:null,still:true,fear:0});p.face=p.yaw=a;for(const n in p.h)p.h[n]=0;p.o.g.position.set(q.x,ground(q.x,q.z),q.z);p.o.g.scale.setScalar(1);p.o.g.visible=true;return p},
      /* over there, along the paths */walk12=(l,r,f,V=1.8)=>{const W=TRAIL.ways(l,r,f)||[];l.forEach((p,i)=>{const w=W[i]||[];p.still=false;p.face=null;p.then=[...w.slice(1),at(r,f)].map(q=>({x:q.x,z:q.z,v:V+i*.13}));p.to=p.then.shift()})},
      /* and back to being somebody in the village, as soon as nobody is looking */home12=k=>{const p=M4[k];if(!p)return gone.delete(k);const f=()=>{if(M4[k]!==p||!cast.includes(p))return;if(room||unseen(p)&&gap(p,you)>9||gap(p,you)>36){dismiss(p);M4[k]=null;gone.delete(k);left_.delete(k)}else later_.push(f)};later_.push(f)};
    /* they look at her or at whatever it is, but never so far away that you can't see their face. m: how far to the side at most */
    const eyes12=(p,o,m=1.25)=>{const a=way(p,o),d=wrap(YAW-a);p.face=a+Math.sign(d)*Math.max(0,A(d)-m);return p.face};
    /* where everybody stands in front of what's left of the church */
    const ARC12={girl:[1.95,9.35],innkeeper:[3.15,8.75],farmer:[-.75,9.9],hunter:[-1.75,8.35],baker:[-2.65,9.45],woodcutter:[-3.65,8.1],seamstress:[4.25,7.95],shepherd:[5.25,9.15],digger:[4.55,10.35]};
    const DAWN_=[g=>by(g,['It’s so little!','happy']),h=>by(h,['That’s what did all this?','scared',[['No. His fear did',()=>null]]]),
      i=>by(i,['Is the Father …?','scared',[['I couldn’t get the door open',()=>by(i,['You tried, love. That’s more than … You tried.'])]]]),b=>by(b,['So. The bread. Do you still want it every day?']),s=>by(s,['And my sleeve. Would The Spider have a minute?','happy']),w=>by(w,['Is The Bear around? I’d like to say hello.']),
      (s,f)=>by(s,['I’ve got ten sheep, haven’t I? I knew it was ten.','happy',[['You don’t want me to go?',()=>by(f,['Go? I’ve only just stopped being scared of your dog!','happy'])]]])];

    const MINE_=[g=>by(g,['And all the others? Was that the Father’s, too?','scared',[['No. Those were yours',()=>null]]]),s=>by(s,['The Spider … That one was mine.','scared']),w=>by(w,['… And The Bear was mine.','scared'])];

    /* ---- the sun comes in through the front now, all the way to the altar ---- */
    function beams(){const on=sv.ch>11&&!room&&gap(you,DOOR_C)<72;if(!on){if(beam12)beam12.m.visible=false;return}
      if(!beam12){const p=[],c=[],ix=[],y0=DOOR_Y(),add=(l,k)=>{const n=p.length/3;l.forEach(([u,v,y],i)=>{const q=STEP_(u,v);p.push(q.x,y0+y,q.z);const b=k[i];c.push(b,b*.84,b*.55)});for(let i=2;i<l.length;i++)ix.push(n,n+i-1,n+i)};
        for(const[u,w,b]of[[-.9,.55,.75],[.35,.80,1],[1.75,.62,.85],[2.95,.48,.7]])add([[u+.9,6.6,5.1],[u+.9+w,6.6,5.1],[u+w*1.15,-4.3,.06],[u-.1,-4.3,.06]],[0,0,b,b*.8]);/* where it lands */for(const[u,v,w,l]of[[.2,-3.2,1.3,1.5],[1.9,-2.7,1.1,1.3]]){const N=14,n=p.length/3,o=STEP_(u,v);p.push(o.x,y0+.05,o.z);c.push(.55,.44,.28);for(let i=0;i<=N;i++){const a=i/N*6.2832,q=STEP_(u+C(a)*w,v+S(a)*l);p.push(q.x,y0+.05,q.z);c.push(0,0,0)}for(let i=0;i<N;i++)ix.push(n,n+1+i,n+2+i)}
        const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.setIndex(ix);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,opacity:0}));m.renderOrder=7;scene.add(m);beam12={m,k:DAY.day?1:0}}
      beam12.k+=((DAY.day?1:0)-beam12.k)*(1-Math.exp(-.45*D));const k=beam12.k*(1-.9*Math.max(0,EVE.k-.15));beam12.m.visible=k>.02;beam12.m.material.opacity=.30*k*(1+.06*S(now2*.7))}

    /* ---- three doorsteps. Somebody's sitting there, and they step around it, very politely ---- */
    function*steps12(){let h=null;for(const[k,dk,s]of[['innkeeper','hexer',1],['farmer','imp',-1],['digger','boss',1]]){const[dr,df,ya]=TOWN.HOME[k],D0=at(dr,df),a=ya+Math.PI,P=(o,u)=>({x:D0.x+S(a)*o+C(a)*u,z:D0.z+C(a)*o-S(a)*u});let p=null;
        yield*cut(()=>{if(h)drop_h(h);h=devil(dk,...RF(P(dk==='boss'?.95:.60,.04*s)));h.friend=h.keeps_=true;h.sees=0;const d=h.d;d.yaw=a;WILD.start(d,(function*(){for(;;){d.mind.aim=p&&p.o.g.scale.x>.5?way(d.g.position,p):a;yield .15}})(),9);
          p=here12(k,P(-.42,0),a);p.o.g.scale.setScalar(.01);SCENE.shot({...P(1.55,.35*s),y:ground(D0.x,D0.z)+.9,k:cw<ch?.52:.44,cut:1})});
        yield .5;SND.play('door',{x:D0.x,z:D0.z,v:.6,far:60});for(let t=0;t<.3;t+=D){p.o.g.scale.setScalar(Math.min(1,.1+t*3.4));yield 0}p.o.g.scale.setScalar(1);p.face=way(p,h.d.g.position);yield .65;p.h.bow=.75;yield .8;p.h.bow=0;WILD.mark(h.d,dk==='imp'?'heart':'note');yield .45;
        p.still=false;p.face=null;p.then=[[-.30,1.0*s,.95],[1.0,1.5*s,1.15],[3.8,1.0*s,1.5]].map(([o,u,v])=>({...P(o,u),v}));p.to=p.then.shift();yield 2.7}
      return h}

    /* ---- scene 22: she sits down next to it, and it gets light ---- */
    function*morning22(){if(did('stay'))return;const M=M4,off=way(SIT_,STEP_(.9,13)),y=()=>ground(SIT_.x,SIT_.z),cold=room||gap(you,SIT_)>13;
      if(cold)yield*cut(()=>{const q=STEP_(.45,9.4);goOut(q.x,q.z,way(q,SIT_));wee();if(!did('dawn')){DAY.back();EVE.now(1,.45)}});
      yield*staged(function*(){const w=wee(),c=w.d;let h=null;
        if(!did('dawn')){SCENE.shot({...STEP_(.85,8.2),y:y()+.85,k:cw<ch?.50:.42,v:1.3});const q=STEP_(.38,8.15);yield*goes(q.x,q.z,1.9,4);yield*hops_(SIT_,y(),off,.5);sitsOn(SIT_,y(),off);DOES.set({sit:1});yield .7;
          /* it comes over, sits down next to her, and after a while its eyes fall shut */
          WILD.start(c,(function*(){const m=c.mind;yield*WILD.do.go(c,WEE_.x,WEE_.z,1.5,.14,4);m.go=null;m.aim=off;yield .5;WILD.pose(c,WILD.POSE.cherub.sit,.35);yield 1.1;m.aim=way(WEE_,SIT_);yield 1.5;m.aim=off;yield .5;WILD.pose(c,WILD.POSE.cherub.nap,1);for(;;){yield 1.5;WILD.mark(c,'z')}})(),9);
          yield 5.4;/* and then the night is over */SCENE.shot({...STEP_(1.1,9.0),y:y()+1.5,k:cw<ch?.98:.78,v:.5});yield 1.2;DAY.dawn(8.5);SND.play('hen',{v:.26,r:1.1,at:3.6});yield 9.6;note('dawn')}
        h=yield*steps12();
        /* ---- and then they're all there ---- */
        yield*cut(()=>{if(h)drop_h(h);for(const k of ALL_){const p=here12(k,STEP_(...ARC12[k]),0);p.yaw=eyes12(p,WEE_,1.4)}rides=null;DOES.end();const q=STEP_(.30,8.20);you.set(q.x,ground(q.x,q.z),q.z);yaw=way(q,STEP_(.5,12));c.g.position.set(WEE_.x,ground(WEE_.x,WEE_.z),WEE_.z);c.yaw=off;WILD.start(c,(function*(){const m=c.mind;WILD.pose(c,WILD.POSE.cherub.sit,.1);for(;;){m.aim=way(WEE_,M.girl||you);yield 1.6;m.aim=off+(dice()-.5)*1.2;yield 1.1}})(),9);SCENE.shot({...STEP_(.9,8.9),y:y()+.6,k:cw<ch?1.06:.82,cut:1})});
        yield 1.5;const to=(p,k=.44,v=2.1)=>on4(p,k,v);
        M.girl.h.bow=.55;SCENE.shot({...STEP_(1.6,8.5),y:y()+.35,k:cw<ch?.42:.35,v:1.9});yield 1.3;yield*says(DAWN_[0](M.girl),true);M.girl.h.bow=.2;
        eyes12(M.hunter,you,.95);to(M.hunter);yield .8;yield*says(DAWN_[1](M.hunter),true);/* and now they all get it */eyes12(M.girl,you,.95);to(M.girl,.42);yield .7;yield*says(MINE_[0](M.girl),true);SCENE.shot({...STEP_(.9,8.9),y:y()+.6,k:cw<ch?1.0:.78,v:1.7});for(const k of['seamstress','woodcutter','baker','shepherd','innkeeper','farmer','digger'])M[k].h.low=.5;yield 1.7;eyes12(M.seamstress,you,.95);to(M.seamstress,.42);yield .8;yield*says(MINE_[1](M.seamstress),true);eyes12(M.woodcutter,you,.95);to(M.woodcutter,.44);yield .8;yield*says(MINE_[2](M.woodcutter),true);yield .4;for(const k of['seamstress','woodcutter','baker','shepherd','innkeeper','farmer','digger'])M[k].h.low=0;M.hunter.h.low=.5;eyes12(M.innkeeper,you,.95);to(M.innkeeper);yield .9;yield*says(DAWN_[2](M.innkeeper),true);yield .3;
        /* now they all look at her */SCENE.shot({...STEP_(.9,8.9),y:y()+.6,k:cw<ch?1.0:.78,v:1.5});M.hunter.h.low=0;M.girl.h.bow=0;for(const k of ['baker','hunter','farmer','woodcutter','seamstress','shepherd','digger','girl','innkeeper']){eyes12(M[k],you,1.4);yield .12}for(let t=0;t<.9;t+=D){turnsTo(M.farmer,4);yield 0}yield*thinks('Now they’ll send me away. I should get my bag.',3);
        for(const[k,i,z]of[['baker',3,.44],['seamstress',4,.42],['woodcutter',5,.44]]){eyes12(M[k],you,.95);to(M[k],z);yield .75;yield*says(DAWN_[i](M[k]),true)}
        eyes12(M.shepherd,you,.95);to(M.shepherd,.44);yield .75;{let far_=false;const g=says(DAWN_[6](M.shepherd,M.farmer),true);for(;;){const r=g.next();if(r.done)break;/* and the farmer, when it's her turn */if(!far_&&TALK.on()&&TALK.partner&&TALK.partner.who===M.farmer){far_=true;eyes12(M.farmer,you,.95);to(M.farmer,.46,2.6)}yield r.value}}
        /* and there it comes, out of her shadow */if(pet)SHADE.hide();const E=M.farmer,F_=devil('imp',...RF({x:you.x+.25,z:you.z+.25})),d=F_.d;F_.friend=F_.keeps_=true;F_.sees=0;d.g.scale.setScalar(.05);SND.play('pop',{v:.5});for(let t=0;t<.25;t+=D){d.g.scale.setScalar(Math.min(1,.05+t*4));yield 0}d.g.scale.setScalar(1);
        const q={x:E.x+S(way(E,you))*.95,z:E.z+C(way(E,you))*.95};WILD.start(d,(function*(){yield*WILD.do.go(d,q.x,q.z,4.4,.2,3);d.mind.go=null;d.mind.aim=way(q,E);WILD.pose(d,WILD.POSE.imp.wag,.2);for(;;)yield 1})(),9);SCENE.shot({x:(E.x+q.x)/2,z:(E.z+q.z)/2,y:y()+.4,k:cw<ch?.44:.37,v:2});for(let t=0;t<2.5&&gap(d.g.position,q)>.5;t+=D)yield 0;E.face=way(E,q);E.h.bow=.7;yield .7;WILD.mark(d,'heart');SND.play('cheer',{v:.5});SCENE.shot({...STEP_(.9,9.1),y:y()+.6,k:cw<ch?1.1:.86,v:1.1});for(const k of ALL_)if(k!=='farmer'&&dice()<.7)M[k].wave=1.2;yield 2.4;E.h.bow=0;fades(F_)});
      note('stay');tick('sun','The church','They want me to stay.')}

    /* ---- the churchyard. Two graves, and nothing she has to do ---- */
    const tombs12=()=>put_('tombs',()=>{const T=STAGE();return[T.tomb(...GR_[0],[['The apothecary',50,96,.46],['He went out',70,214,1],['to help.',70,290,1]],{old:1}),T.tomb(...GR_[1],[['The priest',66,190,.95]])]}),
      gifts12=()=>{for(const i of[0,1])if(did('gift'+i))put_('gift_'+i,()=>gift12(i))},
      gift12=i=>{const T=STAGE(),o=i?T.taper():T.posy(),q=at(GR_[i][0]+(i?.02:.06),GR_[i][1]-.52);o.position.set(q.x,ground(q.x,q.z)+.15,q.z);o.rotation.y=YAW+(i?0:1.15);scene.add(o);T.mine.push(o);return o};
    function*lays12(i){hold=true;try{/* from the side, in between the two of them, so you can see what she puts there */const r=GR_[i][0],f=GR_[i][1],g=at(r,f-.5),q=at(-6.95,f-1.35),c=at(r+(i?-.25:.25),f-.7);SCENE.shot({x:c.x,z:c.z,y:.62,k:cw<ch?.40:.34,v:2.2});yield*goes(q.x,q.z,2.2,4);for(let t=0;t<.35;t+=D){turnsTo(g,8);yield 0}DOES.set({bow:1});for(let t=0;t<.6;t+=D)yield 0;note('gift'+i);gifts12();SND.play(i?'pop':'rustle',{v:.4,gap:0});for(let t=0;t<.7;t+=D)yield 0;DOES.set({bow:0});for(let t=0;t<1.6;t+=D)yield 0}finally{DOES.set({bow:0});hold=false;SCENE.free()}}
    for(const i of[0,1]){const q=at(GR_[i][0],GR_[i][1]-.15);LEFT['tomb'+i]={at:[q.x,.95,q.z],out:1,on:()=>sv.ch===12&&did('gift')&&!did('yard')&&!did('gift'+i)&&!room,act:()=>lays12(i)}}
    const YARD_=[h=>by(h,['You’ve dug a grave for the Father, too?']),d=>by(d,['I’ve got a spot for everybody.'],['He was all alone in there, all that time. I should have knocked.','scared']),g=>by(g,['Has the old apothecary found his way home now?',null,[['Yes. He’s home',()=>null]]])];
    function*yard22(){if(did('yard'))return;const M=M4,three=['hunter','digger','girl'],AT3={hunter:[-9.2,-70.7],digger:[-4.7,-71.1],girl:[-9.0,-72.4]},spot=k=>at(...AT3[k]);
      for(const k of ALL_)if(!three.includes(k)){if(who4(k)){walk12([M[k]],-4+dice()*6,-24,1.7);home12(k)}else gone.delete(k)}
      for(const k of three)if(who4(k)&&gap(M[k],GMID)<40&&!did('gift'))walk12([M[k]],...AT3[k],2);else here12(k,spot(k),way(spot(k),GMID));
      if(!did('gift')){goto_(...RF(GMID),'the churchyard');let t=0;for(;;){yield 0;for(const k of three){const p=M[k];if(p&&!p.to&&gap(p,spot(k))<.6)p.face=way(p,at(...GR_[k==='digger'?1:0]))}if(room||trip||me.down)continue;t+=D;if(gap(you,GMID)<4.4&&free_()){for(const k of three)if(gap(M[k],spot(k))>3)here12(k,spot(k),way(spot(k),GMID));break}}
        unaim();yield*staged(function*(){const q=at(-6.95,-73.5),g=at(...GR_[0]);SCENE.shot({x:GMID.x*.5+g.x*.5,z:GMID.z*.5+g.z*.5,y:.7,k:cw<ch?.66:.54,v:1.8});yield*goes(q.x,q.z,2.2,4);for(let t=0;t<.5;t+=D){turnsTo(g,6);yield 0}yield .5;
          /* somebody has added a line */SCENE.shot({x:g.x,z:g.z,y:.72,k:cw<ch?.235:.20,v:1.5});yield 3.2;on4(M.hunter,.42,1.8);eyes12(M.hunter,you,.95);yield .9;yield*says(YARD_[0](M.hunter),true);on4(M.digger,.42,2);eyes12(M.digger,you,.95);yield .9;yield*says(YARD_[1](M.digger),true);yield .4});note('gift')}
      gifts12();let t=0,t2=0;for(;;){yield 0;if(room||trip||me.down||looks_||!free_())continue;t+=D;const n=(did('gift0')?1:0)+(did('gift1')?1:0);if(n===2)t2+=D;if(t2>1||n===1&&t>15||t>28||t>5&&gap(you,GMID)>6.5)break}
      yield*staged(function*(){const G=M.girl,a=way(you,G),q={x:you.x+S(a)*1.5,z:you.z+C(a)*1.5};G.still=false;G.face=null;G.to={...q,v:2.6};for(let k=0;k<4&&gap(G,q)>.35;k+=D){turnsTo(G,6);yield 0}G.to=null;G.still=true;eyes12(G,you,.95);on4(G,.42,1.9);yield .6;yield*says(YARD_[2](G),true);G.h.low=0;WILD.mark({x:G.x,y:ground(G.x,G.z)+1.5,z:G.z},'heart');yield .9});
      note('yard');tick('bell','The churchyard','Both of them, side by side.')}

    /* ---- the last evening. One lantern next to one door, and then the next one ---- */
    const DOORS12=[[4.32,10.34,-.03],[-1.81,17.66,.07],[-16.7,17.95,-.05],[-5.94,5.7,1.53],[14.1,-.78,.05],[23.44,9.92,1.61],[-24.54,3.89,0],[-15.9,-4.84,1.62],[21.51,-7.17,-.1],[-22.89,-12.34,1.53],[-11.08,-16.84,.1],[8.36,-17.97,-.07],[26.12,-15.44,-.06],[16.87,-27.17,.06],[4.28,-33.01,.12],[20.2,-47.68,0],[-38.7,-55.08,0]],
      SIDE12={1:-1,3:-1},lampAt=([r,f,a],i)=>{const D0=at(r,f),u=(SIDE12[i]||1)*.92,o=-.26,x=D0.x+S(a)*o+C(a)*u,z=D0.z+C(a)*o-S(a)*u;return[x,ground(D0.x,D0.z)+1.50,z,a]};
    /* they hang there every evening from then on */
    function lamps12Step(){const on=sv.ch>11&&did('yard')&&!room&&Math.hypot(you.x+12,you.z-24)<135;if(on&&!lamps12)lamps12=STAGE().batch(()=>STAGE().doorlamps([...DOORS12.map(lampAt),...[-1,1].map(s=>{const q=STEP_(1.2+s*3.25,5.6);return[q.x,DOOR_Y()+1.35,q.z,way(DOOR_C,STEP_(1.2,12))]})]));
      if(!on&&lamps12&&!acts){lamps12.drop();lamps12=null;return}if(lamps12){if(did('lights'))lamps12.v.lit(DAY.day?0:99);lamps12.v.flick(now2,D)}}
    function*lights22(){if(did('lights'))return;yield*cut(()=>{/* it was closed in between, and she's at home */if(room){const q=at(-10,-73);goOut(q.x,q.z,YAW)}for(const k of ALL_)if(M4[k]){dismiss(M4[k]);M4[k]=null}gone.clear();left_.clear();for(const k of people)gone.add(k);sv.hour=1;keep();EVE.now(.85,.08);HUG.stop();const q=at(...DOORS12[0]),p=here12('innkeeper',{x:q.x+.35,z:q.z+.35},DOORS12[0][2]+Math.PI);p.face=way(p,{x:lampAt(DOORS12[0],0)[0],z:lampAt(DOORS12[0],0)[2]});lamps12Step();if(lamps12)lamps12.v.lit(0);SCENE.shot({x:q.x+.5,z:q.z+.6,y:1.15,k:cw<ch?.46:.38,cut:1})});
      yield*staged(function*(){const I=M4.innkeeper;yield .6;I.h.arm=1;yield .9;if(!lamps12){lamps12Step()}lamps12.v.lit(1);SND.play('pop',{v:.35,r:1.1});EVE.lights([{x:lampAt(DOORS12[0],0)[0],z:lampAt(DOORS12[0],0)[2],R:3.6,k:.8}]);yield .7;I.h.arm=0;yield .9;I.face=way(I,{x:I.x+1,z:I.z+1});yield .5;
        /* up, and over the roofs. There's one on every door, all the way to the church */EVE.to(1,.55,.11);const n=DOORS12.length+2,T=8.6,way_=[[2,8,1.0,0],[-3,5,1.55,1.0],[-7,-6,1.75,2.6],[2,-20,1.8,4.2],[1,-36,1.8,5.6],[-22,-52,1.7,7.0]];let j=0,lit=1,bell=0;
        for(let t=0;t<T+2.6;t+=D){if(j<way_.length&&t>=way_[j][3]){const[r,f,k]=way_[j++];SCENE.shot({...at(r,f),k:k*(cw<ch?1.08:.9),v:.95})}if(j===way_.length&&t>8.0){j++;SCENE.shot({...STEP_(1.2,8.2),y:1.2,k:cw<ch?1.15:.92,v:.85})}
          const m=Math.min(n,1+Math.floor(Math.max(0,t-.8)/(T-.8)*(n-1)+.0001));if(m>lit){lit=m;lamps12.v.lit(lit);SND.play('pop',{v:.14,r:.95+.05*(lit%4),gap:0})}yield 0}
        if(!bell){bell=1;yield 1.2}});
      /* and she's in front of her own door, with his lantern in her hand */
      yield*cut(()=>{for(const k of ALL_)if(M4[k]){dismiss(M4[k]);M4[k]=null}gone.clear();left_.clear();note('lights');EVE.lights([]);sv.hour=2;keep();TOWN.home(true);art.rebuild('home_m','homeB_m');goOut(PORCH.x+3.6,PORCH.z+1.9,-Math.PI/2);DAY.back();door12();SCENE.free(true)})}

    /* ---- her door, standing open from then on. Until she opens it it looks the way it always did ---- */
    const DOOR12={x:-3.124,z:125.005};
    function door12(){const on=sv.ch>11&&did('lights')&&!room&&gap(you,PORCH)<64;if(on)art.rebuild('home_m','homeB_m');if(on&&!leaf12)leaf12=STAGE().batch(()=>{const T=STAGE(),m=T.X.mesh(art.doorLeaf(1.04,1.92,0x6f5296),T.X.mat());m.castShadow=true;m.position.set(DOOR12.x,ground(PORCH.x,PORCH.z)+.10,DOOR12.z);m.a=did('open22')?1.92:0;scene.add(m);T.mine.push(m);return m});else if(!on&&leaf12&&(room||gap(you,PORCH)>72)){leaf12.drop();leaf12=null}
      if(leaf12){const m=leaf12.v;m.rotation.y=Math.PI/2+m.a;if(did('open22')&&!acts&&!DAY.day)EVE.hook={x:PORCH.x+.9,z:PORCH.z+.5,R:5.6,k:1}}}
    /* ---- his lantern, on its hook ---- */
    function*hook22(){if(did('hung2'))return;const o={g:{position:new THREE.Vector3(HOOK[0],HOOK[1]-.3,HOOK[2]),scale:{x:1}},k:{h:0}},T_='Hang up the lantern';
      while(!did('hung2')){yield 0;if(room||trip||me.down||acts||!free_()||gap(you,PORCH)>8){if(tip_&&tip_.text===T_)done();if(!aim&&!acts&&!trip&&(room||gap(you,PORCH)>9))goto_(...RF(HSPOT),'the hook by the door');continue}if(aim)unaim();
        let hit=false;while(!hit&&!room&&!trip&&!me.down&&!acts&&gap(you,PORCH)<9.5){if(!tip_&&sayT<=0)hint(T_,SHOW.tap(()=>({x:HOOK[0],y:HOOK[1]-.3,z:HOOK[2],h:0}),()=>[[o,()=>{hit=true}]]));if(gap(you,HSPOT)<1.25&&pad.id===null&&Math.hypot(vel.x,vel.z)<.3)hit=true;yield 0}done();if(!hit)continue;
        yield*staged(function*(){const y=HOOK[1];SCENE.shot({x:HOOK[0]+.75,y:y-.60,z:HOOK[2]-.25,k:cw<ch?.40:.34,v:2});yield*goes(HSPOT.x,HSPOT.z,2.2,3);for(let t=0;t<.35;t+=D){turnsTo({x:HOOK[0],z:HOOK[2]},9);yield 0}DOES.set({reach:1});yield .5;
          const l=put_('hooking',()=>{const m=STAGE().lantern();scene.add(m);STAGE().mine.push(m);return m}).v;LAMP.drop();hung_=true;const a={x:you.x+S(yaw)*.3,y:you.y+.5,z:you.z+C(yaw)*.3};hangs(l);const b=l.position.clone();l.lit(1);SND.play('creak',{v:.35,r:1.5});for(let t=0;t<.8;t+=D){const u=ease(t/.7);l.position.set(lerp(a.x,b.x,u),lerp(a.y,b.y,u),lerp(a.z,b.z,u));yield 0}l.position.copy(b);DOES.set({reach:0});EVE.hook={x:b.x+.7,z:b.z,R:4.4,k:.95};SND.play('pop',{v:.3,r:1.1});for(let i=0;i<7;i++)art.spark(b.x,b.y+.2,b.z,[0xffd97a,0xfff0c0][i%2],1,1.1,.05);yield 1.8;note('hung2');drop('hooking');hung_=false;hookStep()})}
      tick('lamp_','Home','The old apothecary’s lantern is back next to my door.',1)}

    /* ---- and the door. It stays open ---- */
    const SEATS12=[[.95,-1.15],[1.15,1.30],[2.15,-2.05],[2.75,1.75],[3.55,-1.35],[1.75,2.75]];
    function*open22(){if(did('open22'))return;const o={g:{position:new THREE.Vector3(PORCH.x,1.1,PORCH.z),scale:{x:1}},k:{h:0}},T_='Open the door';
      while(!did('open22')){yield 0;wait12=!room;if(room||trip||me.down||acts||!free_()||gap(you,PORCH)>8){if(tip_&&tip_.text===T_)done();if(!aim&&!acts&&!trip&&(room||gap(you,PORCH)>9))goto_(...RF(PORCH),'your door');continue}if(aim)unaim();
        hit12=false;while(!hit12&&!room&&!trip&&!me.down&&!acts&&gap(you,PORCH)<9.5){if(!tip_&&sayT<=0)hint(T_,SHOW.tap(()=>({x:PORCH.x-.2,y:1.1,z:PORCH.z,h:0}),()=>[[o,()=>{hit12=true}]]));yield 0}done();if(!hit12)continue;
        yield*staged(function*(){const Y=ground(PORCH.x,PORCH.z),P=(o,u)=>({x:PORCH.x+o,z:PORCH.z+u});door12();SCENE.shot({...P(1.5,.1),y:Y+.95,k:cw<ch?.62:.50,v:1.9});const q=P(1.15,.75);yield*goes(q.x,q.z,2.2,3);for(let t=0;t<.3;t+=D){turnsTo(P(-.2,0),9);yield 0}DOES.set({reach:1});yield .45;SND.play('door',{v:.6});SND.play('creak',{v:.45,r:1.15,at:.15});
          EVE.lights([{x:PORCH.x+.9,z:PORCH.z+.1,R:.5,k:1.05}]);for(let t=0;t<1.5;t+=D){const u=ease(t/1.35);if(leaf12)leaf12.v.a=1.92*u;EVE.lights([{x:PORCH.x+.9+.5*u,z:PORCH.z+.1,R:.8+5.4*u,k:1.05*u}]);if(t>.5)DOES.set({reach:0});yield 0}
          const back=P(3.1,.35);path={x:back.x,z:back.z,v:1.7};yield .5;
          /* they don't have to stay in there any more */const first=['imp','spider','brute'],own=[...first.filter(owns),...sv.bound.filter(k=>!first.includes(k)&&k!=='cherub')].slice(0,6),L=[];if(pet)SHADE.hide();SCENE.shot({...P(1.9,.1),y:Y+.75,k:cw<ch?.90:.72,v:.9});
          for(let i=0;i<own.length;i++){const k=own[i],h=devil(k,...RF(P(.1,0))),d=h.d,s=SEATS12[i],e=P(s[0]+(d.r>.6?.35:0),s[1]*(d.r>.6?1.18:1));h.friend=h.keeps_=true;h.sees=0;d.yaw=Math.PI/2;d.g.scale.setScalar(.05);L.push(h);WILD.start(d,(function*(){const m=d.mind;for(let t=0;t<.3;t+=.05){d.g.scale.setScalar(Math.min(1,.1+t*3.6));yield .05}d.g.scale.setScalar(1);yield*WILD.do.go(d,e.x,e.z,2.3,.2,6);m.go=null;const a=Math.PI/2+(.5-dice())*.7;m.aim=a;yield .5;const S_=WILD.POSE[k];if(S_&&S_.sit)WILD.pose(d,S_.sit,.4);for(;;){yield 2+dice()*3;m.aim=dice()<.4?way(d.g.position,you):a+(dice()-.5)*.6}})(),9);if(path&&gap(path,you)<.2)path=null;yield .75}
          for(let t=0;t<2.2;t+=D){turnsTo(P(0,0),3);yield 0}path=null;
          /* somebody comes up the path, with something in her arm */const E=here12('farmer',at(-80.6,-96.2),0),c=STAGE().carrots();E.o.arms[1].add(c);c.position.set(.03,-.36,.13);c.rotation.set(.5,0,.3);const way_=[at(-84.6,-91.9),P(4.6,1.5),P(1.35,.52)];E.still=false;E.face=null;E.then=way_.map(q=>({...q,v:1.75}));E.to=E.then.shift();SCENE.shot({...P(3.0,1.0),y:Y+.6,k:cw<ch?1.06:.84,v:.8});
          for(let t=0;t<14&&gap(E,way_[2])>.3;t+=D){if(t>3)turnsTo(E,3);if(L[0]&&alive(L[0])&&gap(E,L[0].d.g.position)<2.6&&!E.hi_){E.hi_=1;WILD.mark(L[0].d,'heart')}yield 0}E.to=null;E.still=true;E.face=-Math.PI/2;yield .35;
          /* two knocks on an open door, as quiet as anything */E.h.arm=.8;yield .45;for(let i=0;i<2;i++){SND.play('knock',{x:PORCH.x,z:PORCH.z,v:.26,r:1.12,gap:0});E.h.arm=.62;yield .12;E.h.arm=.85;yield .26}E.h.arm=0;yield .7;eyes12(E,you,1);on4(E,.50,1.5);yield .9;yield*says(by(E,['It’s only me, dear.','happy',[['Come in',()=>null]]]),true);
          E.face=null;E.still=false;E.then=[{...P(-.35,0),v:1.2}];E.to=E.then.shift();SCENE.shot({...P(3.4,.6),y:Y+1.4,k:cw<ch?1.95:1.5,v:.32});yield 1.5;for(let t=0;t<.3;t+=D){E.o.g.scale.setScalar(Math.max(.01,1-t*3.4));yield 0}dismiss(E);M4.farmer=null;const b=P(.95,.05);yield*goes(b.x,b.z,1.5,5);for(let t=0;t<.5;t+=D){turnsTo(P(-1,0),6);yield 0}path={...P(-.2,0),v:1.2};yield .7;path=null;P_hide(true);yield 4.2;
          note('open22');yield*cut(()=>{wait12=false;P_hide(false);for(const h of L)drop_h(h);EVE.lights([]);trip.hold=.5})});
        yield*staged(sleeps_)}
      wait12=false}
    const P_hide=v=>{P.visible=!v};

    /* ================= after that ================= */
    /* ---- there are still sick ones out there. Now people come and take her to them ----
       Once a day at most. Whoever it is walks ahead, waits if she falls behind, and watches from a few metres away. Nobody runs any more */
    const LEADS_={shepherd:{hey:'Apothecary! Over here!',ask:['There’s a devil out there, and it isn’t well. I can show you.','scared'],there:'There. Poor thing.',done:'Look at it now!'},
        woodcutter:{hey:'Apothecary!',ask:['… There’s a devil in the woods. It doesn’t sound good. I’ll walk in front.'],there:'That one.',done:'… Good. Good.'},
        hunter:{hey:'Apothecary! Wait!',ask:['I’ve found a sick devil. I left my spear at home. Will you come with me?'],there:'There it is. … You do it. I’ll stay right here.',done:'So that’s how it’s done.'},
        farmer:{hey:'Apothecary! Come quick!',ask:['There’s a devil out there, and it isn’t itself at all. I told it to wait for you.','scared'],there:'There it is! I’ve kept a carrot for it. For afterwards.',done:'There you go. Carrot?'}},
      sick12=()=>{let b=null,bd=1e9;for(const k in berserk){const e=berserk[k],l=Math.hypot(e.x,e.z);if(l<34||l>118||e.g&&!e.g.on&&0)continue;const s=Math.abs(l-58)+gap(e,you)*.25;if(s<bd){bd=s;b=e}}return b};
    let led12=-1,/* who is walking ahead of her right now, and where to */way12=null;
    function*leads12(){for(;;){yield 1.2;if(!did('after')||led12===sv.day||!DAY.day||room||trip||acts||!free_()||jr||asks__||SCENE.busy||sv.help&&wsk||!near(0,0,34))continue;const e=sick12();if(!e)continue;
        const k=Object.keys(LEADS_).filter(k=>{const p=folk_(k);return p&&p.x<9e3&&!p.inside&&!crew[k]&&!talks[k]&&!JOBS.mine(p)&&!p.talk&&p.o&&gap(p,you)<46}).sort((a,b)=>gap(folk_(a),you)-gap(folk_(b),you))[0];if(!k)continue;led12=sv.day;const q=LEADS_[k];let yes=null;
        asks__=true;let p=null;try{p=lead(k);p.idle=null;p.tell=[[...q.ask,...(q.ask.length<2?[null]:[]),[['Show me',()=>{yes=true;return null}],['Not right now',()=>{yes=false;return null}]]]];yield*comesTo_(p,q.hey,48)}finally{asks__=false;if(p)p.tell=null}
        if(crew[k]!==p)continue;if(!yes){if(yes===false)shout(p,'All right. Another time.',1.9);p.off={stay:true};leaves(p,[from(p,6,20)],1.8);continue}
        const E={x:e.x,z:e.z},W=(TRAIL.ways([p],e.r,e.f)||[])[0]||[{x:p.x,z:p.z},E];let i=1,said=0,w=0,w2=0,t=0,ok=false;along_=asks__=true;way12={k,at:[e.r,e.f]};QUEST.to(TALK.NAME[k]);p.idle=()=>[['It’s this way.']];
        try{for(let seen=false,idle=0;;){yield 0;if(crew[k]!==p)break;t+=D;const d=gap(p,E),l=gap(p,you),e_=gap(you,E),foe=demons.find(o=>o.fear&&!o.dead&&gap(o.g.position,E)<16);if(room||me.down||DAY.night||l>60&&e_>48&&t>20)break;if(foe)seen=true;
            /* it's itself again */if(seen&&!foe&&e_<24&&!unrest()){if((w+=D)>1.1){ok=true;break}}else w=0;/* and if there's nobody there */if(!seen&&e_<9&&(idle+=D)>5){shout(p,'It was right here! … Maybe it’s feeling better.',2.8);break}
            if(d<13.5||i>=W.length){p.to=null;p.face=way(p,E);if(!said&&l<16&&!sh){said=1;shout(p,q.there,2.2+q.there.length*.04)}continue}
            /* she's far behind. But if she has run ahead, whoever it is hurries after her */const first=e_<d-2;if(!first&&l>8.5){p.to=null;p.face=way(p,you);if((w2-=D)<0&&!sh){w2=7;p.wave=1.3;shout(p,'Over here!',1.5)}continue}
            p.face=null;const n=W[i];if(gap(p,n)<.9){i++;continue}p.to={x:n.x,z:n.z,v:first?4.9:lim(2.4+(6.5-l)*.35,2,4.6)}}}finally{along_=asks__=false;way12=null;p.idle=null}
        if(crew[k]!==p)continue;if(ok){p.face=way(p,you);p.wave=1.4;SND.play('cheer',{v:.4,x:p.x,z:p.z});shout(p,q.done,2.4);yield 2.6}p.face=null;const back=(TRAIL.ways([p],0,-4)||[])[0];leaves(p,back&&back.length>1?back.slice(1):[from(p,6,26)],1.9)}}
    /* ---- and the others help with what she needs for the small requests, each of them together with theirs ---- */
    const HELPS_={baker:['My Fire and I went for a walk. Here, you need this, don’t you?','happy'],seamstress:['The Spider picked these for you. With eight legs it doesn’t take long.','happy'],shepherd:['My tenth sheep found this on the way. It still crackles a bit.','happy'],woodcutter:['The Bear carried this all the way home. I think it’s for you.'],innkeeper:['The Clown juggled these the whole way, love. Here, catch!','happy'],hunter:['Death dug this up. I said thank you. It sneezed.'],farmer:['Look what Fangs brought me! It only ate half of it.','happy'],girl:['I was playing with The Dark, and then we found these!','happy']};
    let gave12=-1;
    function*helps12(){for(;;){yield 1.5;if(!did('after')||gave12===sv.day||!DAY.day||room||!near(0,0,40)||!free_()||asks__||jr)continue;const m=BAG.missing(JOBS.recipes()),i=Object.keys(m)[0];if(!i)continue;
        const g=[...TOWNED.now].filter(g=>g.on&&g.pal.w&&HELPS_[g.pal.w]&&g.who[0].d&&g.who[0].d.g.visible&&!talks[g.pal.w]&&!crew[g.pal.w]).sort((a,b)=>gap(a,you)-gap(b,you))[0];if(!g)continue;const k=g.pal.w,n=Math.max(1,Math.min(2,m[i])),q=HELPS_[k];
        let got_=false;yield*until_((function*(){yield*hear(k,()=>[[q[0],q[1]||null,null,BAG.svg(i,66)]]);got_=true})(),()=>!DAY.day||!BAG.missing(JOBS.recipes())[i]);delete talks[k];delete signs[k];gave12=sv.day;if(got_){BAG.add(i,n);float(you.x,you.z,you.y+2.1,'+'+n+' '+BAG.THINGS[i][0],'#ffe08a');SND.play('got',{i:2})}}}
    /* the little girl's ribbon, if she never asked about it */
    function*ribbon12(){if(!did('ribAsk')){while(!did('after')||!DAY.day||room)yield 1;yield 12;yield*hear('girl',RIB_ASK);note('ribAsk')}yield*theDark();yield*slept_()}
    function*after12(){if(!did('after')){while(!DAY.day)yield*toBed();note('after')}
      yield*together_(theSpear(),finds_(),ribbon12(),leads12(),helps12(),(function*(){for(;;){while(!DAY.day)yield*toBed();plan_(Math.max(2,T.people),false,true);for(let w=0;DAY.day;){yield .6;if(people_()||!free_()||SCENE.busy||room||along_||asks__){w=0;continue}/* a while for herself, and for whoever still wants to show her something */w+=.6;if(w>(led12===sv.day?8:26)){DAY.fall();break}}}})())}
    DUE_[12]=()=>did('lights')&&!did('open22');
    CH[12]=function*(){want=null;enters=null;ROAD=ROAD0;unaim();for(const k in M4)if(M4[k]){if(cast.includes(M4[k]))dismiss(M4[k]);M4[k]=null}RUN4.length=0;GUARD_4=[];lampOff=false;PR4=null;gloom(0);drop('boards');drop('lamp4');bar4(0,false);SND.hush4&&SND.hush4(false);gone.clear();left_.clear();gone.add('priest');
      tombs12();gifts12();for(const g of GR_){const q=at(...g);if(!art.EXTRA.some(e=>e[0]===q.x&&e[1]===q.z))art.EXTRA.push([q.x,q.z,.40])}if(!did('yard'))for(const k of ALL_)gone.add(k);
      yield*morning22();yield*yard22();yield*lights22();gone.add('priest');yield*hook22();yield*open22();gone.clear();gone.add('priest');left_.add('priest');
      yield*after12()};
