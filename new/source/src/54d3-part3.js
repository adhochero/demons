    /* ================= Part 3: the door =================
       She finds out what happened, and then the village turns away from her. One of them stays */

    /* ================= scene 10: the paint =================
       The way home leads past the church, and the morning sun is on its door.
       'paint': she has looked at it up close, and the woodcutter has told her when that was */
    const claws_=()=>{if(!sets.some(s=>s.name==='claws'))put_('claws',()=>STAGE().claws())};
    const clawStep=()=>{if(did('burst')||sv.ch>11){if(sets.some(s=>s.name==='claws'))drop('claws');return}if(sv.ch<8||!did('line')&&sv.ch<9)return;const n=!room&&gap(you,DOOR_C)<40,o=sets.find(s=>s.name==='claws');if(n&&!o)claws_();else if(o&&!n&&(room||gap(you,DOOR_C)>50))drop('claws')};
    /* she's somewhere she can see it from */const front_=()=>(you.x-DOOR_C.x)*(DOOR_O.x-DOOR_C.x)+(you.z-DOOR_C.z)*(DOOR_O.z-DOOR_C.z)>.15;
    const SOLD=W=>by(W,['Nice color, isn’t it? That’s mine. I sold it to him.','happy',[['When?',()=>by(W,['The morning they found the old one. He came to get it himself.'],['He never comes himself.'])]]]);
    function*thePaint(){if(did('paint'))return;for(const k of['priest','woodcutter'])gone.add(k);let seen_d=false,gl=0;
      const shine=function*(){for(;;){if(!room&&gap(you,DOOR_C)<22&&(gl-=D)<0){gl=.5+dice()*.5;const q=STEP_(.5+dice()*1.4,5.12);art.spark(q.x,ground(DOOR_O.x,DOOR_O.z)+.5+dice()*1.9,q.z,0xfff8dc,1,.25,.10)}yield 0}};
      const look_at=function*(){for(;;){yield 0;if(trip)continue;if(!aim&&!tip_)goto_(...RF(DOOR_O),'the church');else keepUp();if(room)continue;
          /* it catches the light when she comes by */if(!seen_d&&front_()&&gap(you,DOOR_O)<11.5&&free_()){seen_d=true;unaim();yield*staged(function*(){SCENE.shot({...STEP_(1.3,5.6),k:cw<ch?.56:.48,v:2.3});for(let t=0,n=0;t<1.9;t+=D){if((n-=D)<0){n=.07;const q=STEP_(.35+t*.95,5.12);art.spark(q.x,ground(DOOR_O.x,DOOR_O.z)+2.5-t*1.1+dice()*.4,q.z,0xfff8dc,1,.3,.13)}turnsTo(DOOR_C,3);yield 0}});goto_(...RF(DOOR_O),'the church')}
          if(!seen_d)continue;if(!(yield*knockAt(DOOR_O,DOOR_C,1.5,()=>DAY.day,'Tap the door to look closer')))continue;return}};
      yield*together_until(look_at(),shine());unaim();
      yield*staged(function*(){const y=ground(DOOR_O.x,DOOR_O.z),q=STEP_(-.05,5.62);SCENE.shot({...STEP_(1.15,5.3),y:y+1.0,k:cw<ch?.40:.34,v:1.9});yield*goes(q.x,q.z,2.2,4);for(let t=0;t<.4;t+=D){turnsTo(DOOR_C,8);yield 0}
        yield*thinks('They’ve painted the door. Only the door.',3);
        /* closer, and there's something under it */SCENE.shot({...STEP_(1.2,5.05),y:y+1.18,k:cw<ch?.185:.17,v:1.5});DOES.set({reach:1});SND.play('scrape',{v:.25,r:1.3});yield 2.4;
        /* for a second, very far away */EVE.to(.55,1,2.2);for(let i=0;i<7;i++)SND.play('pound',{v:.34+.05*(i%2),r:.80+.03*(i%3),at:.15+i*.19+(i>3?.10:0),gap:0});yield 1.9;DAY.soft();DOES.set({reach:0});yield .7;
        yield*thinks('Those are claws. I know what a Bear does, and I know what a Fangs does. This was a whole pack.',5.2);yield*thinks('They weren’t trying to get in. They were after somebody who was standing here.',4.8);
        /* and somebody comes by, with his sled */
        gone.delete('woodcutter');let s0=0,bd=1e9;for(let s=150;s<230;s+=2){const d=gap(on_(s),DOOR_O);if(d<bd){bd=d;s0=s}}const W=lead('woodcutter'),a=on_(s0-15),b=STEP_(-.95,11.2);put(W,a.x,a.z,way(a,b));W.idle=null;{const z=on_(s0-17.5);sledAt(...RF(z),way(z,a))}
        W.then=[{x:on_(s0-8).x,z:on_(s0-8).z,v:1.9},{x:b.x,z:b.z,v:1.9}];W.to=W.then.shift();const q2=STEP_(.55,9.6);SCENE.at(...RF(b).map((v,i)=>v*.55+RF(q2)[i]*.45),cw<ch?.74:.60,{v:1.5});
        let on_way=false;for(let t=0;t<9&&(W.to||t<1);t+=D){const v=tows(W);SND.loop('sled',Math.min(1,v*.5)*.5,0,1,.3);if(t>1.3&&!on_way){on_way=true;path={x:q2.x,z:q2.z,v:2}}if(path&&Math.hypot(path.x-you.x,path.z-you.z)<.14)path=null;if(!path)turnsTo(t>1.3?W:DOOR_C,4);yield 0}path=null;yield*goes(q2.x,q2.z,2,2.4);W.face=way(W,you)+wrap(YAW-way(W,you))*.35;for(let t=0;t<.5;t+=D){tows(W);turnsTo(W,6);yield 0}
        yield*says(SOLD(W));W.face=null;
        /* and on he goes */const on=[s0+12,s0+30,s0+52].map(s=>on_(Math.min(s,LANE_END())));leaves(W,on,1.9)});
      note('paint');tick('paint','The church door','There are claw marks under the paint.');later_.push(function f(){const W=crew.woodcutter;if(!sled)return;if(W&&W.off&&!room&&gap(W,you)<60){tows(W);later_.push(f)}else if(room||gap(sled.position,you)>46||unseen(sled.position)){drop('sled');sled=null}else later_.push(f)})}
    const LANE_END=()=>{let s=230;while(s<420&&gap(on_(s),on_(s+4))>1)s+=4;return s};

    /* ================= the little girl's ribbon =================
       She sits on the stairs of the inn, and it's up to the witch whether she listens. That night The Dark stands under her window. Near the houses nobody may see her cast, so it has to go somewhere else first.
       'ribAsk': the little girl has told her about it. 'darkSeen', 'dark': it's small again, and keeps watch. 'ribbon': she has slept */
    const RIB_ASK=()=>[['Did he get home?','scared',ask2('Who?',[['The old apothecary. He said he’d look in on me tomorrow. And then he didn’t.']],'Didn’t your mama tell you?',[['She says he’s asleep. But he wouldn’t sleep that long.']],[['I tied my ribbon to his lantern. The red one. So he’d find the way.'],['I can’t sleep when it’s dark. What if he’s still looking for it?','scared']])]];
    const asks_=(G_,calls)=>{if(did('ribAsk'))return;G_.tell=RIB_ASK();signs.girl='talk';if(calls)shout(G_,'Did he get home?',3.6)};
    const kidStep=()=>{if(!kid_||did('ribAsk')||!TALK.heard(kid_))return;note('ribAsk');delete signs.girl;kid_.tell=[LINES.bubble(LINES.talkOf('girl')[0])]};
    /* somebody at a window: they see her from there, as long as she's close enough. y: how high up it is */
    const window_=(r,f,y,far_,tip_,n=[-.707,-.707])=>{const[x,z]=xz(r,f);return{kind:'window',at_:xz(...n),x,z,far_,tip_,o:{tall:.5,g:{position:new THREE.Vector3(x,y,z),visible:true}}}};
    const HERS_=window_(5.72,4.45,3.5,12.5,'She’s awake up there. Lead it away from the house.');
    const DSPOT=[5.05,3.85],SIT_D=[5.42,4.05];let dusky=null,guard_=null;
    function*theDark(){if(did('dark'))return;const C0=at(...DSPOT);while(!did('ribAsk'))yield .4;
      for(;;){yield 0;const d=room||trip?1e9:gap(C0,you);if(!DAY.night){if(alive(dusky)){drop_h(dusky);dusky=null}yield .3;continue}
        if(!alive(dusky)){if(d<46&&!me.down){dusky=devil('dark',...DSPOT,{fear:1,hp:300,wakes:0});dusky.keeps_=true;const b=dusky.d;b.home={x:C0.x,z:C0.z};b.g.scale.setScalar(1.28);b.yaw=look_(...DSPOT,...[6.03,4.76]);b.fast=1.75;WILD.start(b,(function*(){const m=b.mind;for(;;){m.go=null;m.aim=look_(...DSPOT,6.03,4.76);WILD.pose(b,WILD.POSE.dark.stars,.6);yield 1}})(),5)}continue}
        if(me.down||room){drop_h(dusky);dusky=null;yield .5;continue}
        if(dusky.sees!==60){if(d<9.5&&free_()){const b=dusky.d,p=b.g.position;if(!did('darkSeen')){unaim();yield*staged(function*(){SCENE.shot({...at(5.35,4.55),y:1.15,k:cw<ch?.72:.58,v:1.6});for(let t=0;t<2.3;t+=D){turnsTo(p,4);yield 0}MIND.think('She’s lying up there with her eyes open. And you get all of it.',4.6);for(let t=0;t<4.3;t+=D){turnsTo(p,4);yield 0}b.mind.aim=way(p,you);yield .5;WILD.mark(b,'!');yield .7});note('darkSeen')}
            dusky.sees=60;WILD.quit&&WILD.quit(b);wake(b);b.wait=1.7}continue}
        hot(dusky);dusky.d.fast=SEES.who?1.75:1;if(tamed(dusky))break}
      const h=guard_=dusky;note('dark');unaim();
      yield*calms_(h,function*(d){const p=d.g.position,m=d.mind;SCENE.shot({x:lerp(p.x,you.x,.45),z:lerp(p.z,you.z,.45),k:cw<ch?.56:.46,v:2.2});const k0=d.g.scale.x;let end=false;
        WILD.start(d,(function*(){m.aim=way(p,you);yield 2.2;WILD.pose(d,WILD.POSE.dark.sway,.4);yield 1;WILD.pose(d,null,.3);const w=TRAIL.way(p.x,p.z,...SIT_D)||[at(...SIT_D)];for(let i=0;i<w.length;i++){const q=w[i],last=i===w.length-1;if(!last&&gap(q,p)<1.2)continue;yield*WILD.do.go(d,q.x,q.z,4.6,last?.18:.8,9)}m.aim=look_(...SIT_D,6.03,4.76);WILD.pose(d,WILD.POSE.dark.stars,.5);yield 1.9;m.aim=YAW+.15;WILD.pose(d,WILD.POSE.dark.lump,.4);end=true;for(;;)yield 1})(),6);
        /* all of that size was only fear */for(let t=0;t<2;t+=D){d.g.scale.setScalar(lerp(k0,.66,ease(t/1.8)));turnsTo(p,5);if(dice()<D*16)art.smoke(p.x+(dice()-.5)*.6,p.y+.8+dice()*.6,p.z+(dice()-.5)*.6,0,1.1,0,.3,1,.5);yield 0}yield 1;
        for(let t=0;t<22&&!end;t+=D){SCENE.shot({x:p.x,z:p.z,k:cw<ch?.66:.54,v:3.4});turnsTo(p,4);yield 0}SCENE.shot({...at(5.45,4.55),y:1.1,k:cw<ch?.60:.50,v:1.8});yield 2.6;WILD.mark(d,'heart');yield 1.4});
      dusky=null;tick('dark','The little girl','Somebody’s keeping watch under her window.',1)}
    /* the two of them for a moment, without the circle after that */
    function*calms_(h,f){while(alive(h)&&!free_()&&!room)yield .1;if(!alive(h)||room)return;h.keeps_=true;yield*staged(()=>f(h.d))}
    /* every night after that it sits there, until it comes along with her */
    function guardStep(){if(!did('dark')||owns('dark')||!DAY.night||sv.ch>10){if(guard_){if(alive(guard_))drop_h(guard_);guard_=null}return}const C0=at(...SIT_D),d=room?1e9:gap(C0,you);
      if(alive(guard_)){if(d>64&&!acts){drop_h(guard_);guard_=null}return}if(d>46||me.down||acts)return;const h=guard_=devil('dark',...SIT_D),b=h.d;h.friend=true;h.keeps_=false;b.g.scale.setScalar(.66);b.yaw=YAW+.15;b.home={x:C0.x,z:C0.z};WILD.start(b,(function*(){const m=b.mind;for(;;){m.aim=YAW+.15;WILD.pose(b,WILD.POSE.dark.lump,.4);yield 6+dice()*5;m.aim=look_(...SIT_D,6.03,4.76);WILD.pose(b,WILD.POSE.dark.stars,.5);yield 2.5}})(),1)}
    const SLEPT=()=>[['I slept! And I wasn’t alone. I don’t know who it was, but it was nice.','happy']];
    /* the morning after that */
    function*slept_(){if(did('ribbon'))return;while(!did('dark')||!DAY.day||room)yield .5;gone.delete('girl');yield .5;yield*hear('girl',SLEPT);note('ribbon');tick('happy','The little girl','She has slept.')}

    /* ================= scene 11: the gravedigger =================
       That night there's fog around the church, and Death stands in front of the steps. Not because of her: it guards them. He's awake in there, and so is somebody in the hut, so it has to go behind the churchyard wall first.
       'deathSeen', 'death': it's itself again, and it has shown her who it belongs to. 'told': he has told her. 'lantern': she has it */
    /* where it stands first, in the fog in front of the church, and where it comes to her: right in front of his hut, on the side he can't see from his window */
    const GUARD=STEP_(.9,9.9),FRONT=[-41.3,-59.9],WAITS=[-33.45,-56.45],HWIN=[-34.85,-55.15];
    const LOOKOUT=[window_(...RF(STEP_(3.5,5.35)),2.2,15,'Somebody in the church could see you here. Stay close to the hut.'),window_(...HWIN,1.5,15,'He could see you from his window. Go around to the other side.',[.707,-.707])];let reaper=null,toll_=0;
    const hutGlow=v=>{const on=sets.some(s=>s.name==='hutglow');if(!v){if(on){drop('hutglow');EVE.lights([])}return}if(!on)put_('hutglow',()=>STAGE().hutPanes());const q=at(-34.3,-55.7);EVE.lights([{x:q.x,z:q.z,R:3.3,k:.85}])};
    /* may it begin: after The Dark, or if she goes to see him right away */
    const begins_=()=>DAY.night&&did('paint')&&(did('dark')||!did('ribAsk')||gap(you,HUT_)<8);
    const reaps=(r,f,k,y)=>{const h=devil('boss',r,f,{fear:k?1:0,hp:k?390:0,wakes:0}),b=h.d,q=at(r,f);b.home={x:q.x,z:q.z};b.yaw=y;h.keeps_=true;WILD.start(b,(function*(){const m=b.mind;for(;;){m.go=null;m.aim=y;WILD.pose(b,WILD.POSE.boss.stand,.5);yield 1}})(),5);return h};
    function*theDeath(){if(did('death'))return;while(!did('paint'))yield .5;let fog=false;const C_=at(...FRONT),clear_=()=>{if(fog){fog=false;MIST.off()}};
      for(;;){yield 0;const d=room||trip?1e9:gap(C_,you);if(!DAY.night||!alive(reaper)&&!begins_()){clear_();if(alive(reaper)){drop_h(reaper);reaper=null}yield .3;continue}
        if(!fog&&d<80){fog=true;const q=STEP_(5,11);MIST.over(q.x,q.z,38);hutGlow(true)}else if(fog&&!room&&!trip&&d>100)clear_();
        if(me.down||room){if(alive(reaper)){drop_h(reaper);reaper=null}yield .5;continue}
        if(!alive(reaper)||reaper.sees!==60){/* a low bell that isn't the one in the tower */const q=alive(reaper)?reaper.d.g.position:GUARD;if(d<85&&(toll_-=D)<=0){toll_=6.8;SND.play('bell',{x:q.x,z:q.z,far:80,v:1.1,r:.5,gap:0})}}
        if(!alive(reaper)){
          /* she's at his door, and it comes out of the fog */if(!did('deathSeen')){if(gap(HUT_,you)<2.5&&free_()){unaim();const q=at(-28.5,-62.5);reaper=reaps(...RF(q),1,way(q,C_));const b=reaper.d,p=b.g.position;b.g.scale.setScalar(1.3);
              yield*staged(function*(){toll_=6.8;SND.play('bell',{x:p.x,z:p.z,far:80,v:1.2,r:.5,gap:0});let there=false;/* it stops a few steps in front of her */const[ru,fu]=RF(you),T0=at(ru+.5,fu-4.7);solid(T0,.9);WILD.start(b,(function*(){yield*WILD.do.go(b,T0.x,T0.z,2.9,.5,9);b.mind.go=null;there=true;for(;;){b.mind.aim=way(p,you);WILD.pose(b,WILD.POSE.boss.stand,.5);yield .4}})(),6);
                SCENE.at(-37.0,-58.6,cw<ch?1.02:.80,{v:1.6});for(let t=0;t<8&&(!there||t<2);t+=D){turnsTo(p,4);if(t>1.9)SCENE.shot({x:lerp(you.x,p.x,.5),z:lerp(you.z,p.z,.5),y:1,k:cw<ch?.84:.74,v:1.7});yield 0}
                yield .5;MIND.think('Whose are you?',3);for(let t=0;t<2.6;t+=D){turnsTo(p,4);yield 0}WILD.mark(b,'!');yield .8});note('deathSeen');if(alive(reaper)){reaper.sees=60;WILD.quit&&WILD.quit(b);wake(b);b.wait=1.6}}}
          /* and if she had to go away in between it's still standing there */else if(d<46){reaper=reaps(...FRONT,1,YAW-.2);reaper.d.g.scale.setScalar(1.3)}continue}
        if(reaper.sees!==60){if(d<9.5&&free_()){const b=reaper.d;reaper.sees=60;WILD.quit&&WILD.quit(b);wake(b);b.wait=1.2}continue}
        hot(reaper);reaper.d.fast=SEES.who?1.65:1;if(tamed(reaper))break}
      const h=reaper;note('death');unaim();
      yield*calms_(h,function*(d){const p=d.g.position,m=d.mind,W=at(...HWIN),k0=d.g.scale.x;const q_=nears(d,1.5);SCENE.shot({x:lerp(p.x,q_.x,.45),z:lerp(p.z,q_.z,.45),y:.9,k:cw<ch?.66:.54,v:2});path={x:q_.x,z:q_.z,v:2.6};
        WILD.start(d,(function*(){for(let t=0;t<1.9;t+=.1){m.aim=way(p,you)+wrap(YAW-way(p,you))*.35;yield .1}WILD.pose(d,WILD.POSE.boss.bow,.3);yield 3.1;m.aim=way(p,W)+.35;WILD.pose(d,WILD.POSE.boss.point,.4);yield 5.5;WILD.pose(d,null,.4);yield .4;/* and it goes there, too, and waits under his window */const w=TRAIL.way(p.x,p.z,...WAITS)||[at(...WAITS)];for(let i=0;i<w.length;i++){const last=i===w.length-1;if(!last&&gap(w[i],p)<1.5)continue;yield*WILD.do.go(d,w[i].x,w[i].z,3.6,last?.3:1,12)}m.aim=way(p,W);WILD.pose(d,WILD.POSE.boss.stand,.5);d.home={x:p.x,z:p.z};for(;;)yield 1})(),6);
        for(let t=0;t<5.1;t+=D){if(t<1.8)d.g.scale.setScalar(lerp(k0,1,ease(t/1.7)));if(path&&(t>2.4||Math.hypot(path.x-you.x,path.z-you.z)<.14))path=null;if(!path)turnsTo(p,5);yield 0}for(let t=0;t<1.1;t+=D){turnsTo(W,4);yield 0}
        /* over to the hut. There's light in it */hutGlow(true);SCENE.shot({...at(-35.9,-55.2),y:1.1,k:cw<ch?.86:.70,v:1.15});yield 3.1;yield*thinks('His.',2.3);SCENE.shot({x:you.x,z:you.z,k:1,v:1.6});yield 1.3});
      clear_();tick('boss','The churchyard','It belongs to the gravedigger.',1)}
    /* it waits outside until he's done, and then it may come along */
    function reaperStep(){/* his candle burns until she's gone */if(sets.some(s=>s.name==='hutglow')&&(DAY.day||!acts&&(room?!NAVE.in:gap(you,HUT_)>85)))hutGlow(false);
      if(!did('death')||owns('boss')||!DAY.night||sv.ch!==8){if(did('death')&&alive(reaper)&&(!DAY.night||sv.ch!==8)){drop_h(reaper);reaper=null}return}const C0=at(...WAITS),d=room?1e9:gap(C0,you);if(alive(reaper)){if(reaper.d.fear)return;reaper.keeps_=!did('told');if(!room&&gap(reaper.d.g.position,you)>75&&!acts){drop_h(reaper);reaper=null}return}
      if(d>50||me.down||acts)return;reaper=reaps(...WAITS,0,way(C0,at(...HWIN)));reaper.friend=true}

    /* ---- in the hut. One candle, one chair, one bed. He's fully dressed, he hasn't slept, either ---- */
    const AWAKE=di=>by(di,['You’ve been looking at that door today.','scared',[['He didn’t die in the woods',()=>by(di,['… No.','scared',[['You heard something that night',()=>by(di,['… Yes.','scared'])]]])]]]),
      HEARD_=stop=>[['He knocked for so long. I thought, the Father’s in there. The Father will open.'],['And then I thought, why doesn’t he open?'],Object.assign(['And then it stopped.'],{does:stop})],
      TWENTY=di=>by(di,['I was twenty steps away. I had a door, too.','scared',[['You’d have died',()=>by(di,['Maybe. Maybe there’d have been two of us, and we’d have made it.','scared'],...CONFESS(di))],['Say nothing',()=>by(di,['Yes. That’s what I did.','scared'],...CONFESS(di))]]]),
      CONFESS=di=>by(di,['I went to confess. He said, “Then you let him die, too. Do you want them to know?”','scared'],['Please don’t tell anybody.','scared',[['That’s yours to say, not mine',()=>null],['I promise',()=>null]]]);
    /* what stands out there in the dark: the same ones as always, but all you can see is their shape */
    const shapes_={},shape_=k=>{if(shapes_[k])return shapes_[k];const q=picture(k,true),c=document.createElement('canvas');c.width=q.width>>1;c.height=q.height>>1;const x=c.getContext('2d');x.drawImage(q,0,0,c.width,c.height);/* only the devil itself, without anything faint around it */{const d=x.getImageData(0,0,c.width,c.height),a=d.data;for(let i=3;i<a.length;i+=4)if(a[i]<190)a[i]=0;x.putImageData(d,0,0)}x.globalCompositeOperation='source-atop';x.fillStyle='rgba(13,7,30,.90)';x.fillRect(0,0,c.width,c.height);return shapes_[k]=new THREE.CanvasTexture(c)};
    /* and him: a hat, a coat, and the light in his hand */
    const old_=()=>{if(shapes_.old)return shapes_.old;const c=document.createElement('canvas');c.width=128;c.height=192;const x=c.getContext('2d');x.fillStyle='rgba(13,7,30,.95)';x.beginPath();x.moveTo(40,82);x.quadraticCurveTo(64,66,88,82);x.quadraticCurveTo(104,120,106,184);x.quadraticCurveTo(64,194,22,184);x.quadraticCurveTo(24,120,40,82);x.fill();x.beginPath();x.ellipse(64,58,23,24,0,0,6.3);x.fill();x.beginPath();x.ellipse(64,44,42,9,-.06,0,6.3);x.fill();x.beginPath();x.moveTo(42,44);x.quadraticCurveTo(44,12,66,12);x.quadraticCurveTo(88,14,87,44);x.fill();x.beginPath();x.moveTo(84,96);x.quadraticCurveTo(104,104,114,122);x.lineTo(104,130);x.quadraticCurveTo(94,118,80,116);x.fill();return shapes_.old=new THREE.CanvasTexture(c)};
    const PACK_=[['imp',-62,1.5],['brute',-28,2.5],['imp',-5,1.45],['spider',20,1.9],['imp',44,1.5],['hexer',66,1.8],['snake',-84,1.9]];
    /* what he saw from his bed: a light that comes up the lane, and then hands on a door. It goes on until he says that it stopped */
    function picture_(){const L0=STEP_(1.62,5.72),OUT=way(DOOR_C,DOOR_O),y0=ground(L0.x,L0.z),st_={ph:0,t:0,light:null,over:false};let lamp,man,pack=[],hit=0,k=0,sw=0,n=0,cry=0;
      const from__=STEP_(-9.5,15.5),mid_=STEP_(-1.5,12.2);
      st_.begin=()=>{$('pane').classList.add('on');CANDLE.s.out=true;EVE.now(1,1);put_('seen',()=>{const S_=STAGE();lamp=S_.lantern();lamp.lit(1);scene.add(lamp);S_.mine.push(lamp);const spr=(m,w)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:m,transparent:true,depthWrite:false}));s.center.set(.5,.04);s.scale.set(w,w*m.image.height/m.image.width,1);scene.add(s);S_.mine.push(s);s.renderOrder=4;return s};
          man=spr(old_(),1.0);pack=PACK_.map(([kind,a,w],i)=>{const s=spr(shape_(kind),w),b=OUT+a/57.3;s.visible=false;return{s,b,i,r:13,x:S(b),z:C(b)}})});
        st_.light={x:from__.x,z:from__.z,R:4.4,k:1.3};EVE.lights([st_.light])};
      st_.run=(function*(){for(;;){const d=D;st_.t+=d;const t=st_.t;let x=L0.x,z=L0.z,h=.62,A_=0;
          if(st_.ph===0){/* up the lane, and then he starts to run */const u=Math.min(1,t/2.7),v=Math.max(0,Math.min(1,(t-2.7)/1.5)),a=from__,b=mid_;x=lerp(lerp(a.x,b.x,u),L0.x,v*v*(3-2*v));z=lerp(lerp(a.z,b.z,u),L0.z,v*v*(3-2*v));A_=S(t*(v>0?13:6.5))*(v>0?.30:.14);if(dice()<d*(v>0?7:3.4))SND.play('step.stone',{x,z,far:40,v:.5});if(t>1.9)SCENE.shot({...STEP_(1.15,7.5),y:.75,k:cw<ch?.80:.66,v:.75});if(v>=1){st_.ph=1;st_.t=0;hit=.25}}
          else if(st_.ph===1){/* both fists. And they come closer */if((hit-=d)<=0){n++;SND.play('pound',{x:L0.x,z:L0.z,far:44,v:1.05,r:.96+.08*dice(),gap:0});k=1;hit=n%6===0?.55:Math.max(.13,.24-t*.010)}if((cry-=d)<=0){cry=5.6;shout({x:L0.x,z:L0.z,o:{tall:1.55,g:{position:new THREE.Vector3(L0.x,y0,L0.z)}}},'Open! Please! Open the door!',3)}}
          k*=Math.exp(-11*d);const gy=ground(x,z);
          /* then all of them at once, and it's dark. And after a while there's only the lantern */
          let L=1;if(st_.ph===2){L=t<.34?1:t<1.9?0:Math.min(1,(t-1.9)/.9);h=t<.3?.62:0;if(t>.2&&man.visible)man.visible=false;if(t>1.9&&!st_.over){for(const q of pack)q.s.visible=false;if(t>5.3)st_.over=true}}
          sw+=(A_+k*.34-sw)*(1-Math.exp(-18*d));lamp.position.set(x+C(OUT)*(h?-.30:.35),gy+h,z-S(OUT)*(h?-.30:.35));lamp.rotation.set(0,YAW,sw);lamp.lit(L>.05);man.position.set(x,gy,z);
          const a=st_.light;a.x=x;a.z=z;a.R=lerp(4.6,3.3,st_.ph===1?Math.min(1,t/13):st_.ph?.3:0);a.k=(1.3+.35*k)*L;lamp.halo.material.opacity=.62*L;
          for(const q of pack){if(st_.ph===0){if(st_.t>1.6)q.r=lerp(13,10,Math.min(1,(st_.t-1.6)/2));q.s.visible=st_.t>1.6}else if(st_.ph===1)q.r=3.0+(q.i%3)*.55+7*Math.exp(-t*.20)+.16*S(t*2.3+q.i*1.9);else if(t<.34)q.r=Math.max(.6,q.r-d*13);const u=q.i*1.7+now2*(2.2+q.i*.2);q.s.position.set(L0.x+q.x*q.r+C(q.b)*.14*S(u),ground(L0.x+q.x*q.r,L0.z+q.z*q.r)+.05*A(S(u*1.7)),L0.z+q.z*q.r-S(q.b)*.14*S(u));q.s.material.rotation=.05*S(u*1.3);q.s.material.opacity=st_.ph===2&&t>.34?0:.97}
          yield 0}})();
      st_.end=()=>{drop('seen');$('pane').classList.remove('on');EVE.lights([]);CANDLE.s.out=false;hush_()};return st_}
    /* he pulls it out from under his bed */
    /* to each other, and a little to the camera */const sees_=(p,k=.45)=>{const a=way(p,you);return a+wrap(YAW-a)*k};
    function*inHut_(){let di=null,chest=null,lamp=null,C_=null;const D0=[-.35,.34],W0=[.66,-.52];
      const set_=(has)=>{C_=NAVE.C;di=STAGE().inn('digger',has?-.45:D0[0],has?.55:D0[1],has?.55:.35,'scared',C_.y,'free');di.nave=true;di.still=!has;cast.push(di);put_('hutset',()=>{const S_=STAGE();chest=S_.chest();scene.add(chest);S_.mine.push(chest);lamp=S_.lantern();scene.add(lamp);S_.mine.push(lamp)});chest.position.set(has?-.96:C_.box[0]-.02,C_.y,C_.box[2]);chest.lid(has?1:0);lamp.visible=has;const q=moves(di,(W,k)=>{W.rx=lerp(W.rx,-1.02,k);W.lx=lerp(W.lx,-1.02,k);W.lz=lerp(W.lz,.30,k);W.hx+=.16*k});q.to=has?1:0;if(has)q.k=1;return q};
      const holds_=()=>{const a=di.yaw;lamp.position.set(di.x+S(a)*.42,di.y+.56,di.z+C(a)*.42);lamp.rotation.set(0,YAW-.15,.04*S(now2*1.6))};let arms_;
      yield*cut(()=>{NAVE.enter('hut',...[-1.25,-1.30],.6);arms_=set_(false);SCENE.shot({x:.05,y:C_.y+.72,z:-.05,k:cw<ch?.62:.52,cut:1})});
      yield*goes(...W0,1.9,4);di.still=false;di.face=sees_(di);for(let t=0;t<.6;t+=D){turnsTo(di,6);yield 0}SCENE.shot({x:.12,y:C_.y+.85,z:-.12,k:cw<ch?.50:.44,v:1.4});yield*says(AWAKE(di));yield .5;
      /* down on his knees */di.face=null;di.to={x:-.46,z:.62,v:1.1,a:-1.25};SCENE.shot({x:-.62,y:C_.y+.50,z:.62,k:cw<ch?.44:.38,v:1.6});for(let t=0;t<2&&(di.to||t<.6);t+=D)yield 0;const low=moves(di,(W,k)=>{W.y-=.20*k;W.ux+=.42*k;W.rx=lerp(W.rx,-1.35,k);W.lx=lerp(W.lx,-1.35,k)});yield .7;
      SND.play('scrape',{v:.7,r:.8});{const x0=chest.position.x;for(let t=0;t<1.1;t+=D){chest.position.x=lerp(x0,-.96,ease(t/1.0));yield 0}}yield .25;SND.play('creak',{v:.6,r:1.1});for(let t=0;t<.8;t+=D){chest.lid(ease(t/.75));yield 0}yield .35;
      /* a lantern, and something red */lamp.visible=true;const p0=[chest.position.x,C_.y+.06,C_.box[2]];low.to=0;arms_.to=1;SCENE.shot({x:-.55,y:C_.y+.75,z:.66,k:cw<ch?.30:.27,v:1.7});for(let t=0;t<1.3;t+=D){holds_();const u=ease(t/1.15),q=lamp.position;q.set(lerp(p0[0],q.x,u),lerp(p0[1],q.y,u)+S(u*3.1416)*.12,lerp(p0[2],q.z,u));yield 0}di.face=sees_(di);
      const hold_=(function*(){for(;;){holds_();yield 0}})();yield*together_until(pause_(1.0),hold_);SCENE.shot({x:-.18,y:C_.y+.85,z:.34,k:cw<ch?.36:.31,v:1.6});yield*together_until(says(by(di,['It was on the steps in the morning. Still burning.','scared'])),hold_);yield*together_until(pause_(.5),hold_);
      /* ---- while he talks she sees it ---- */
      const see=picture_();yield*cut(()=>{for(const p of[...cast])if(p.nave)dismiss(p);drop('hutset');SCENE.free(true);NAVE.leave();P.visible=false;see.begin();SCENE.shot({...STEP_(-1.6,9.8),y:.5,k:cw<ch?1.02:.84,cut:1})});
      yield*together_until(pause_(9.5),see.run);yield*together_until(tells('digger',HEARD_(()=>{see.ph=2;see.t=0;SND.play('wind',{v:.7,at:.5})})),see.run);while(!see.over){see.run.next();yield 0}
      yield*cut(()=>{see.end();P.visible=true;NAVE.enter('hut',...W0,0);arms_=set_(true);di.face=sees_(di);di.yaw=di.face;yaw=way(you,di);holds_();SCENE.shot({x:.10,y:C_.y+.85,z:.05,k:cw<ch?.42:.36,cut:1})});
      yield*together_until(pause_(1.1),hold_);yield*together_until(says(TWENTY(di)),hold_);yield*together_until(says(by(di,['Take it. I can’t look at it anymore.','scared'])),hold_);
      /* from his hands into hers */yield*goes(.28,-.02,1.8,1.6);for(let t=0;t<.4;t+=D){turnsTo(di,8);holds_();yield 0}DOES.set({reach:1});{const a=lamp.position.clone();SND.play('creak',{v:.25,r:1.6});for(let t=0;t<.8;t+=D){const u=ease(t/.7);lamp.position.set(lerp(a.x,you.x+S(yaw)*.34,u),lerp(a.y,you.y+.46,u)+.05*S(u*3.14),lerp(a.z,you.z+C(yaw)*.34,u));yield 0}}DOES.set({reach:0});arms_.to=0;lamp.visible=false;note('told','lantern');for(let i=0;i<8;i++)art.spark(you.x,you.y+.8,you.z,[0xffd97a,0xff8a9a][i%2],1,1.3,.05);SND.play('allgot',{v:.6});
      say('You have the lantern. You can carry it at night.',4.6);SCENE.shot({x:.18,y:C_.y+.8,z:-.05,k:cw<ch?.44:.38,v:1.6});yield 3.4;
      /* somebody stands at the window */{const[X0,X1]=C_.win,o=body('boss');cast.push({o:{g:o.g},x:0,z:0,asleep:true,nave:true});o.g.visible=true;const g=o.g;g.scale.setScalar(.64);g.position.set((X0+X1)/2-.02,C_.y-.10,C_.wz-.66);g.rotation.set(0,.10,0);di.face=way(di,{x:g.position.x,z:g.position.z});SCENE.shot({x:.86,y:C_.y+1.32,z:C_.wz+.35,k:cw<ch?.34:.30,v:1.2});for(let t=0;t<5.2;t+=D){turnsTo(g.position,4);const b=ease((t-2.4)/.8)*(1-ease((t-4.2)/.8));g.rotation.x=.36*b;g.position.y=C_.y-.10+.015*S(now2*2);yield 0}}
      di.face=sees_(di,.3);di.tell=[['Please don’t tell anybody.','scared']];tick('lamp_','The gravedigger','He has told me what he heard.',1)}
    function*theTale(){if(did('told'))return;while(!did('death'))yield .4;
      while(!did('told')){if(DAY.night&&!trip&&!acts&&!NAVE.in){if(!aim)goto_(...RF(HUT_),'the gravedigger')}if(!DAY.night||room||trip||me.down||acts){yield .2;continue}hutGlow(true);if(!(yield*knockAt(HUT_,HUTDOOR,1.05,()=>DAY.night&&!me.down,'Tap the door')))continue;unaim();
        yield*staged(function*(){SCENE.at(-38.5,-55.1,cw<ch?.56:.48,{v:2});yield*goes(HUT_.x,HUT_.z,2.2,3);for(let t=0;t<.4;t+=D){turnsTo(HUTDOOR,9);yield 0}yield*tells('door',[['…',null,[['It’s me. I’m not knocking. I’m calling',()=>null]]]]);yield .7;SND.play('creak',{x:HUTDOOR.x,z:HUTDOOR.z,v:.9,r:.8});yield .9;yield*inHut_()})}
      while(NAVE.in||trip)yield .2;if(alive(reaper)&&!owns('boss')){reaper.keeps_=false;if(gap(reaper.d.g.position,you)<16)yield*offers_(reaper)}}

    CH[8]=function*(){want=null;enters=null;ROAD=ROAD0;if(!did('line')){while(!DAY.day)yield*toBed();yield*theInn()}gone.clear();if(!did('ribAsk'))gone.add('girl');unaim();
      if(!did('paint')){while(!DAY.day)yield*toBed();yield*thePaint()}gone.clear();/* he stays in there all day long, and nobody sees him */gone.add('priest');unaim();
      const to=q=>{if(!q)return;if(!aim||aim[2]!==q[2]||Math.hypot(aim[0]-q[0],aim[1]-q[1])>2){unaim();if(room||!near(q[0],q[1],3.2))goto_(...q)}else keepUp()};
      function*guide8(){while(!did('told')){yield .35;if(NAVE.in||trip||acts)continue;if(DAY.day){if(free_()&&!SCENE.busy&&quietly()){yield 1.2;if(free_())DAY.fall()}}else if(DAY.night){if(did('ribAsk')&&!did('dark')){if(!(alive(dusky)&&dusky.sees===60)&&!(alive(reaper)&&reaper.sees===60))to([...DSPOT,'the inn'])}else if(!did('death')&&!(alive(reaper)&&reaper.sees===60))to([...RF(HUT_),'the gravedigger'])}}}
      const over_=()=>did('told')&&DAY.day;yield*together_(until_(theDark(),over_),theDeath(),theTale(),guide8(),(function*(){while(!(DAY.day&&did('told'))){while(DAY.day)yield .3;yield*toBed()}})());gone.clear();unaim()};
    DUE_[8]=()=>!did('told');
    /* ================= scene 12: she asks the priest =================
       Once she's done for the day he's alone in there. He puts out the candles, one after the other.
       'asked12': she has asked him. 'hung': the lantern hangs next to her door again, and he has seen it */
    const PRIEST_A=pr=>by(pr,['Apothecary. It isn’t Sunday.',null,[['You’ve painted the door',()=>by(pr,['The weather.',null,[['He walked home past this church',()=>by(pr,['Who?',null,[['You know who',()=>null]]])]]])]]]),
      PRIEST_B=pr=>by(pr,['Do you know what they were like before I came? They drank. They fought. They left their children in the street.'],['They need somebody to be afraid of. I’ve carried that for thirty years.',null,ask2('What were you afraid of?',by(pr,['…','scared']),'You can still tell them',by(pr,['Tell them what?']))]),
      PRIEST_C=pr=>by(pr,['Some things are between a man and God.',null,[['And what does God say?',()=>null]]]),PRIEST_D=pr=>by(pr,['Nothing. He only looks.','scared'],['Go home. Before it gets dark.']);
    function*asks12(){if(did('asked12'))return;let in_=false;enters=k=>{if(k==='church')in_=true};gone.add('priest');
      while(!NAVE.in){if(!trip){if(!aim)goto_(...RF(DOOR_O),'the priest');else keepUp()}yield 0}enters=null;unaim();let pr=null,tp=null,sh_=null,sn=null,arm=null;
      const C_=NAVE.C,X=1.30,Z=-.30,set_=()=>{pr=STAGE().inn('priest',X-.55,-.86,.25,'calm',C_.y+.17,'free');pr.nave=pr.still=true;cast.push(pr);put_('dusk12',()=>{const S_=STAGE();tp=S_.tapers(X,C_.y,Z,6);sh_=S_.wallShadow(X+.1,C_.y+.55,C_.wz+.16,3.0)});sn=STAGE().snuffer();pr.o.arms[1].add(sn);sn.position.set(0,-.43,.04);sn.rotation.x=1.15;arm=moves(pr,(W,k)=>{W.rx=lerp(W.rx,-1.42,k);W.ux+=.05*k;W.hx+=.10*k});arm.to=0};set_();
      const burn=(function*(){for(;;){tp.flicker(now2);sh_.position.x=lerp(sh_.position.x,X+.1+(pr.x-X)*1.2,1-Math.exp(-5*D));yield 0}})();
      /* one of them goes out */const snuffs=function*(i){const q=tp.at(i),x=X+q[0]-.14;pr.to={x,z:-.86,v:.8,a:.10};for(let t=0;t<2.2&&pr.to;t+=D)yield 0;arm.to=1;yield .55;tp.out(i);SND.play('pop',{v:.3,r:.62});for(let k=0;k<5;k++)art.smoke(X+q[0],C_.y+q[1]+.05,Z,(dice()-.5)*.08,.34+dice()*.2,(dice()-.5)*.08,.13,1.6,.4);arm.to=0;yield .45};
      yield*staged(function*(){while(trip)yield 0;pr.still=false;SCENE.shot({x:X-.25,y:C_.y+1.0,z:-.35,k:cw<ch?.66:.56,cut:1});
        const walk=(function*(){yield*goes(C_.cx,2.6,2.0,5);yield*goes(C_.cx-.05,.62,1.8,3)})();yield*together_until(together_(walk,(function*(){for(const i of[0,1,2])yield*snuffs(i)})()),burn);
        pr.to=null;for(let t=0;t<.5;t+=D){turnsTo(pr,6);burn.next();yield 0}pr.face=sees_(pr,.5);yield*together_until(says(PRIEST_A(pr)),burn);
        /* he puts it down, very carefully */pr.face=.2;arm.to=.55;yield*together_until(pause_(.9),burn);if(sn.parent)sn.parent.remove(sn);sn.position.set(X-.50,C_.y+.19,-.74);sn.rotation.set(0,1.3,0);scene.add(sn);sets.find(s=>s.name==='dusk12').l.push(sn);SND.play('clink',{v:.35,r:.62});arm.to=0;yield*together_until(pause_(.9),burn);
        pr.face=sees_(pr,.5);SCENE.shot({x:X-.45,y:C_.y+1.12,z:-.55,k:cw<ch?.48:.42,v:1.3});yield*together_until(says(PRIEST_B(pr)),burn);yield*together_until(says(PRIEST_C(pr)),burn);
        /* he looks up. And for a moment his shadow isn't his */pr.face=-.1;const up_=moves(pr,(W,k)=>{W.hx-=.42*k;W.mood='scared'});SCENE.shot({x:X-.15,y:C_.y+1.95,z:-1.5,k:cw<ch?.64:.54,v:1.5});yield*together_until(pause_(1.1),burn);SND.play('wind',{v:.45,r:.7});SND.play('flap',{v:.35,r:.55,at:.1});for(let t=0;t<2.9;t+=D){sh_.wings(ease(t/.9)*(1-ease((t-2.0)/.7)),now2);burn.next();yield 0}sh_.wings(0);yield*together_until(pause_(.4),burn);
        SCENE.shot({x:X-.40,y:C_.y+1.15,z:-.55,k:cw<ch?.46:.40,v:1.6});yield*together_until(says(PRIEST_D(pr)),burn);up_.to=0});
      note('asked12');pr.tell=[['Go home.','scared']];pr.face=.2;yield*together_until((function*(){while(NAVE.in)yield 0})(),burn);drop('dusk12');dismiss(pr);while(trip)yield .1;gone.delete('priest');DAY.fall()}
    /* ---- that evening. The hook next to her door has been empty for years ---- */
    const HOOK=LEFT.hook.at,HSPOT={x:HOOK[0]+1.05,z:HOOK[2]+.15};
    /* his lantern, where it belongs. It burns as soon as it gets dark */
    let hooked=null;function hookStep(){const on=did('hung')&&!(sv.ch===11&&did('last'))&&!(sv.ch===12&&!did('hung2'))&&!TALE_lamp()&&!room&&gap(you,PORCH)<60;if(on&&!hooked)hooked=STAGE().batch(()=>{const l=STAGE().lantern();scene.add(l);STAGE().mine.push(l);hangs(l);return l});else if(!on&&hooked&&(room||TALE_lamp()||gap(you,PORCH)>70)&&!acts){hooked.drop();hooked=null;EVE.hook=null}if(hooked){const d=!DAY.day;if(hooked.lit!==d){hooked.lit=d;hooked.v.lit(d)}hooked.v.rotation.z=.05*S(now2*1.3);EVE.hook=d?{x:hooked.v.position.x+.7,z:hooked.v.position.z,R:4.2,k:.95}:null}}
    const hangs=l=>{l.position.set(HOOK[0]+.14,HOOK[1]-.60,HOOK[2]);l.rotation.y=1.2};
    function*hangsIt(){if(did('hung'))return;const o={g:{position:new THREE.Vector3(HOOK[0],HOOK[1]-.3,HOOK[2]),scale:{x:1}},k:{h:0}};
      while(!did('hung')){yield 0;/* wherever she is: a light that leads there */if(did('asked12')&&DAY.night&&!trip&&!acts&&!NAVE.in&&!me.down&&!aim&&(room||gap(you,PORCH)>9))goto_(...RF(HSPOT),'the hook by the door');if(aim&&aim[2]==='the hook by the door'&&!room&&gap(you,PORCH)<7)unaim();if(!did('asked12')||DAY.day||room||trip||me.down||acts||!free_()){if(tip_&&tip_.text==='Hang up the lantern')done();continue}const d=gap(you,PORCH);if(d>7.5){if(tip_&&tip_.text==='Hang up the lantern')done();continue}
        let hit=false;while(!hit&&!room&&!trip&&!me.down&&!acts&&gap(you,PORCH)<9){/* as soon as nothing else is being said */if(!tip_&&sayT<=0)hint('Hang up the lantern',SHOW.tap(()=>({x:HOOK[0],y:HOOK[1]-.3,z:HOOK[2],h:0}),()=>[[o,()=>{hit=true}]]));/* or she simply walks up to it */if(gap(you,HSPOT)<1.25&&pad.id===null&&Math.hypot(vel.x,vel.z)<.3)hit=true;yield 0}done();if(!hit)continue;
        unaim();yield*staged(function*(){if(room)return;unaim();const y=HOOK[1];SCENE.shot({x:HOOK[0]+.55,y:y-.55,z:HOOK[2]+.05,k:cw<ch?.34:.30,v:2});yield*goes(HSPOT.x,HSPOT.z,2.2,3);for(let t=0;t<.35;t+=D){turnsTo({x:HOOK[0],z:HOOK[2]},9);yield 0}DOES.set({reach:1});yield .5;
          const l=put_('hooking',()=>{const m=STAGE().lantern();scene.add(m);STAGE().mine.push(m);return m}).v;LAMP.drop();hung_=true;const a={x:you.x+S(yaw)*.3,y:you.y+.5,z:you.z+C(yaw)*.3};hangs(l);const b=l.position.clone();l.lit(0);SND.play('creak',{v:.4,r:1.5});for(let t=0;t<.8;t+=D){const u=ease(t/.7);l.position.set(lerp(a.x,b.x,u),lerp(a.y,b.y,u),lerp(a.z,b.z,u));yield 0}l.position.copy(b);DOES.set({reach:0});yield .5;
          /* and it burns */l.lit(1);EVE.hook={x:b.x+.7,z:b.z,R:4.2,k:.95};SND.play('pop',{v:.35,r:1.1});for(let i=0;i<7;i++)art.spark(b.x,b.y+.2,b.z,[0xffd97a,0xfff0c0][i%2],1,1.1,.05);yield 1.9;
          /* over the roofs, to the church */const go=(r,f,k,v,o={})=>SCENE.shot({...at(r,f),k,v,...o});EVE.to(1,.62,.28);go(-84,-84,1.5,.9);yield 1.3;go(-55,-76,cw<ch?1.9:1.6,1.1);yield 1.15;const C2=CANDLE.s;C2.far=true;C2.out=false;C2.who=C2.to=-2.8;go(...RF(STEP_(3.0,7.4)),.95,1.25,{y:1.2});yield 1.5;SCENE.shot({...STEP_(3.35,5.7),y:1.75,k:cw<ch?.36:.30,v:1.2});yield 1.0;C2.v=1.1;C2.to=.06;yield 3.1;
          /* he sees it: a light with a red ribbon, next to that door */C2.v=3;C2.to=-.10;yield 1.0;C2.out=true;SND.play('clink',{x:CANDLE.at.x,z:CANDLE.at.z,far:60,v:.55,r:.7});SND.play('bump',{x:CANDLE.at.x,z:CANDLE.at.z,far:60,v:.35,r:1.4,at:.12});yield 1.0;
          /* and there it is again. This time it doesn't stop when it gets dark */for(let i=0,t=0;i<26;i++){t+=i%7===6?.55:.19;SND.play('pound',{v:.20+.016*i,r:.82+.03*(i%3),at:t,gap:0})}yield 2.2;
          yield*cut(()=>{trip.hold=3.1;SCENE.free(true);const h=sets.findIndex(s=>s.name==='hooking');if(h>=0)drop('hooking');note('hung');hung_=false;yaw=YAW;C2.far=false;DAY.back()})});
        if(did('hung'))tick('lamp_','The lantern','It’s back where it belongs.')}}
    let hung_=false;/* until it hangs on the hook. And once more in the last night, because it's so dark */const TALE_lamp=()=>did('lantern')&&!hung_&&!lampOff&&(!did('hung')||sv.ch===11&&did('last')||sv.ch===12&&!did('hung2'));
    DUE_[9]=()=>!did('hung');
    CH[9]=function*(){want=null;enters=null;ROAD=ROAD0;gone.clear();gone.add('priest');unaim();
      if(!did('asked12')){while(!DAY.day)yield*toBed();if(!did('ribAsk'))gone.add('girl');yield*together_(until_(slept_(),()=>did('asked12')),(function*(){for(;;){plan_(Math.max(1,T.people-1),false,true);yield .6;if(!people_()&&free_()&&!SCENE.busy&&(did('ribbon')||!did('dark')))break}yield*asks12()})(),guide9())}
      const over_=()=>did('hung')&&DAY.day;yield*together_(until_(theDark(),over_),hangsIt(),(function*(){if(DAY.day&&!did('hung')){yield 2;while(!free_())yield .1;if(DAY.day)DAY.fall()}while(!over_())yield*toBed()})());gone.clear();unaim()};
    /* the little girl has something to say, too */
    function*guide9(){while(!did('asked12')){yield .4;if(room||NAVE.in||trip||acts||!DAY.day)continue;if(did('dark')&&!did('ribbon')&&!aim&&!people_()){const q=who_('girl');if(q)goto_(...q)}}}
    /* ================= scene 13: he turns on her =================
       The bell rings, and it isn't Sunday. They've all come.
       'turned': nobody talks to her any more. From then on until the last night the village is closed */
    const LOT_={innkeeper:[-2.9,9.6],girl:[-1.7,10.1],farmer:[-2.6,12.4],seamstress:[-.3,10.9],baker:[.9,11.2],woodcutter:[2.2,12.0],shepherd:[3.3,10.9],digger:[4.6,9.9],hunter:[-4.5,9.8]},
      T1=pr=>by(pr,['I’ve told you that God protects her. I’ve thought about that a lot.'],['She walks through the woods, and nothing happens to her. She lives in his house, and nothing happens to her.'],['The devils never hurt her. Have you asked yourselves why?']),
      T2=(se,hu)=>[...by(se,['She’s got that powder …','scared']),...by(hu,['I tried that powder.'])],
      T3=hu=>by(hu,['In the marsh. I threw the whole bag. It just looked at me.','scared'],['What did you really do, that day on the road?',null,[['I was lucky',()=>by(hu,['Lucky.'])],['I can’t tell you',()=>by(hu,['Then I don’t know what to tell them.'])]]]),
      T4=sh=>by(sh,['I’ve seen her go out. At night. All alone. … I’m sorry.','scared']),T5=ba=>by(ba,['She’s helped all of us!','scared']),T6=pr=>by(pr,['Has she? Who told you that you were ill, before she came?']),T7=pr=>by(pr,['I’m not accusing anybody. I’m only asking.']);
    /* the hunter's arm is in a sling, and his spear is gone. That's how it is until somebody brings it back */
    let slung=null;function slingStep(){const p=folk_('hunter'),o=p&&p.o;if(!o||!o.gear)return;const hurt=sv.ch===10||sv.ch===11,gone_=hurt&&!did('spear');if(hurt&&!slung){slung=STAGE().sling();o.up.add(slung)}if(slung)slung.visible=hurt;if(gone_)o.gear.visible=false;else if(hurt||p.nospear)o.gear.visible=true;p.nospear=gone_}
    const armUp=p=>{const w0=p.wear;p.wear=W=>{w0&&w0(W);W.lx=-1.18;W.lz=.62}};
    function*turnsOn(){if(did('turned'))return;const all=Object.keys(LOT_),P0=STEP_(1.2,6.5),face0=at(...RF(P0));let L={},PR=null,tolled=false;const mid=STEP_(.4,11.4);
      const puts=()=>{PR=lead('priest');put(PR,P0.x,P0.z,way(P0,mid));PR.face=PR.yaw;PR.idle=()=>[['…']];for(const k of all){const[u,v]=LOT_[k],q=STEP_(u,v),p=L[k]=lead(k);put(p,q.x,q.z,way(q,face0));p.face=p.yaw;p.inside=0;p.idle=()=>[['…','scared']];if(k==='hunter')armUp(p)}};
      const there=()=>PR&&crew.priest===PR&&all.every(k=>crew[k]===L[k]);
      for(;;){yield 0;if(trip)continue;if(!there())puts();if(!room&&!tolled){tolled=true;EARS.toll(5)}if(!aim)goto_(...RF(STEP_(1.2,14.2)),'the church');else keepUp();if(!room&&gap(you,mid)<9.2&&free_())break}
      unaim();yield*staged(function*(){unaim();const q=STEP_(-.9,14.4),wide=(k=1,v=1.5)=>SCENE.shot({...STEP_(-.15,10.5),y:.6,k:(cw<ch?1.18:.88)*k,v}),on=(p,k=.44,v=1.9)=>SCENE.shot({x:p.x,z:p.z,y:ground(p.x,p.z)+.95,k:cw<ch?k:k*.86,v});wide();yield*goes(q.x,q.z,2.6,6);for(let t=0;t<.6;t+=D){turnsTo(PR,5);yield 0}
        on(PR,.50);yield .8;yield*says(T1(PR),true);/* one after the other they turn around */wide(.92,1.6);for(const k of['baker','seamstress','innkeeper','woodcutter']){const p=L[k];p.face=way(p,you);yield .22}yield .7;
        on(L.seamstress,.40);L.seamstress.face=way(L.seamstress,you)+wrap(YAW-way(L.seamstress,you))*.3;yield .5;const H=L.hunter;H.face=way(H,you)+wrap(YAW-way(H,you))*.55;yield*says(T2(L.seamstress,H).slice(0,1),true);on(H,.40,2.2);yield .6;yield*says(T2(L.seamstress,H).slice(1),true);yield 1.1;yield*says(T3(H),true);
        on(L.shepherd,.40,2.2);L.shepherd.face=way(L.shepherd,you)+wrap(YAW-way(L.shepherd,you))*.5;yield .6;yield*says(T4(L.shepherd),true);L.shepherd.face=L.shepherd.yaw+.9;on(L.baker,.42,2.4);L.baker.face=way(L.baker,PR);yield .35;yield*says(T5(L.baker),true);on(PR,.46,2.2);yield .5;yield*says(T6(PR),true);
        /* nobody says anything. Something dark comes up behind them */wide(.96,1.5);for(const k of all)L[k].face=way(STEP_(...LOT_[k]),face0);for(let t=0,w=0;t<4.4;t+=D){w+=D*(8+t*16);while(w>1){w--;const k=all[dice()*all.length|0],p=L[k],a=p.yaw+3.1416+(dice()-.5)*1.3,l=.34+dice()*.18;art.smoke(p.x+S(a)*l,p.o.g.position.y+.5+dice()*.5,p.z+C(a)*l,S(a)*.16,.62+dice()*.5,C(a)*.16,.42+dice()*.26,1.4+dice()*.8,.82)}if(t>1&&t-D<=1)for(const k of all)L[k].fear=.35;yield 0}
        yield*says(T7(PR),true);yield .5;
        /* they go home. Nobody looks at her, except one */const home_=(k,d)=>({k,d}),order=[home_('hunter',0),home_('seamstress',.25),home_('innkeeper',.35),home_('girl',.2),home_('woodcutter',.5),home_('shepherd',.3),home_('baker',.5),home_('digger',.2)];
        const s0=(()=>{const o={s:0};let b=0,bd=1e9;for(let s=150;s<230;s+=2){const d=gap(on_(s),DOOR_O);if(d<bd){bd=d;b=s}}return b})();
        for(const{k,d}of order){yield d;const p=L[k];p.fear=.2;p.face=null;const to=k==='digger'?[STEP_(-7,12.5),at(...TOWN.HOME.digger)]:[STEP_(-6.5,13.2),on_(s0-12),on_(s0-30),on_(s0-48)];leaves(p,to,1.7)}
        PR.face=null;PR.to={x:DOOR_O.x,z:DOOR_O.z,v:1.2};yield 1.2;const E=L.farmer;on(E,.44,1.8);E.face=way(E,you)+wrap(YAW-way(E,you))*.3;for(let t=0;t<1.9;t+=D){turnsTo(E,4);yield 0}E.wave=0;yield .9;E.face=null;leaves(E,[STEP_(-6.5,13.2),on_(s0-12),on_(s0-30),on_(s0-48)],1.5);wide(.9,1.2);yield 1.6});
      note('turned');WILD_.turn();gone.add('priest');left_.add('priest');if(crew.priest===PR)release('priest');tick('bell','The church','Nobody talks to me anymore.')}
    /* ---- the village is closed. Whoever is outside looks away when she comes by ---- */
    function shunned(){if(vil()!==3||!TOWN.folk)return;if(room)return;for(const p of TOWN.folk){if(p.led||p.inside||p.talk||!p.o||!p.o.g.visible)continue;const q=gap(p,you);if(q<6.5&&p.kind!=='farmer'){p.turned=Math.min(1,(p.turned||0)+D*2.4);if(!p.path||p.v<.1){const a=way(p,you)+3.1416;p.yaw=turn(p.yaw,a+.25,1-Math.exp(-3*D))}p.look=0}else if(p.turned)p.turned=Math.max(0,p.turned-D)}}
    /* the teas that nobody has touched */
    const TEAS=[[-15.75,17.0],[-23.7,3.3],[5.5,9.7]];let cold=null;const teasStep=()=>{const on=vil()===3&&!room&&Math.hypot(you.x,you.z)<60;if(on&&!cold)cold=STAGE().batch(()=>{for(const[r,f]of TEAS){const q=at(r,f);STAGE().cup(q.x,ground(q.x,q.z),q.z,0)}});else if(!on&&cold&&!acts){cold.drop();cold=null}};

    /* ================= the hunter's spear =================
       It's still where he dropped it, and somebody lies curled around it. Whether she goes there at all is up to her.
       'snakeSeen', 'snake': it's itself again. 'spearGot': she has the spear. 'spearLeft': it leans next to his door. 'spear': he has found it */
    /* on the last evening it's dark enough */const LATE_=()=>DAY.night||DAY.dusk&&sv.ch===11;
    const MARSH_=[-148.8,-57.6],HDOOR_=[9.25,-18.75];let viper=null,pole=null;
    const spearAt=(f)=>{drop('pole');pole=put_('pole',()=>{const m=STAGE().spear();scene.add(m);STAGE().mine.push(m);return m}).v;f(pole)};
    function*theSpear(){while(!did('turned'))yield .5;if(!did('spearGot'))yield*marsh_();if(!did('spearLeft'))yield*brings_()}
    function*marsh_(){const C0=at(...MARSH_);let lies=false;const lay=()=>{lies=true;spearAt(m=>{m.position.set(C0.x-.55,ground(C0.x,C0.z)+.07,C0.z+.55);m.rotation.set(0,0,0);m.rotation.order='YXZ';m.rotation.y=2.35;m.rotation.x=1.52})};
      for(;;){yield 0;const d=room||trip?1e9:gap(C0,you);if(d<60&&!lies&&!did('spearGot'))lay();else if(lies&&d>80&&!trip&&!acts){lies=false;drop('pole');pole=null}if(!LATE_()||sv.ch!==10&&sv.ch!==11){if(alive(viper)){drop_h(viper);viper=null}yield .3;continue}
        if(!alive(viper)){if(d<46&&!me.down){viper=devil('snake',...MARSH_,{fear:1,hp:305,wakes:0});viper.keeps_=true;const b=viper.d;b.home={x:C0.x,z:C0.z};b.yaw=YAW+.5;WILD.start(b,(function*(){const m=b.mind;for(;;){m.go=null;m.aim=YAW+.5;WILD.pose(b,WILD.POSE.snake.nap||WILD.POSE.snake.bask,.4);yield 1}})(),5)}continue}
        if(me.down||room){drop_h(viper);viper=null;yield .5;continue}
        if(viper.sees!==60){if(d<9&&free_()){const b=viper.d,p=b.g.position;if(!did('snakeSeen')){unaim();yield*staged(function*(){unaim();SCENE.shot({x:C0.x,z:C0.z,y:.4,k:cw<ch?.60:.48,v:1.7});for(let t=0;t<1.8;t+=D){turnsTo(p,4);yield 0}yield*thinks('He threw pepper at you. I’m sorry. That was my fault.',4);WILD.pose(b,null,.3);b.mind.aim=way(p,you);yield .5;WILD.mark(b,'!');yield .7});note('snakeSeen')}viper.sees=60;WILD.quit&&WILD.quit(b);wake(b);b.wait=1.2}continue}
        hot(viper);if(tamed(viper))break}
      const h=viper;note('snake');unaim();yield*calms_(h,function*(d){const p=d.g.position,m=d.mind;let got=false;if(!pole)lay();
        /* it slides back to it, and pushes it over to her */const q0=nears(d,1.5);SCENE.shot({x:lerp(p.x,q0.x,.4),z:lerp(p.z,q0.z,.4),k:cw<ch?.66:.54,v:2});yield*goes(q0.x,q0.z,2.4,2.5);const L=pole.position,a0=way({x:L.x,z:L.z},you),far_=gap(L,you);let push=0;
        WILD.start(d,(function*(){yield .3;yield*WILD.do.go(d,L.x-S(a0)*.9,L.z-C(a0)*.9,3.2,.3,6);m.aim=way(p,you);WILD.pose(d,WILD.POSE.snake.sway,.3);yield .5;WILD.pose(d,null,.2);push=1;yield 1.5;WILD.mark(d,'note');for(;;){m.aim=way(p,you);yield .2}})(),6);
        for(let t=0;t<7&&!push;t+=D){turnsTo(p,4);SCENE.shot({x:lerp(p.x,you.x,.45),z:lerp(p.z,you.z,.45),k:cw<ch?.62:.50,v:2.2});yield 0}
        SND.play('scrape',{x:L.x,z:L.z,v:.7,r:1.1});const x0=L.x,z0=L.z,l=Math.max(.3,gap(L,you)-.75),a=way({x:x0,z:z0},you);for(let t=0;t<1.0;t+=D){const u=ease(t/.9);L.x=x0+S(a)*l*u;L.z=z0+C(a)*l*u;if(dice()<D*14)puff(L.x,L.z,S(a)*.5,C(a)*.5);turnsTo(p,5);yield 0}yield .5;
        DOES.set({bow:1});yield .5;drop('pole');pole=null;note('spearGot');SND.play('got',{i:3});DOES.set({bow:0});yield .8});
      tick('snake','The marsh','The hunter’s spear. He should have it back.',1);viper=null;if(alive(h)){yield*offers_(h);if(alive(h))fades(h)}}
    /* to his door, and only when nobody sees it */
    function*brings_(){const q=at(...HDOOR_),q1=at(8.75,-19.9);let put=false;const o={g:{position:new THREE.Vector3(q.x,ground(q.x,q.z)+.9,q.z),scale:{x:1}},k:{h:0}},T_='Leave it at his door';
      while(!put){yield 0;const d=room||trip?1e9:gap(q,you);if(!LATE_()||me.down||acts||!free_()){if(tip_&&tip_.text===T_)done();continue}if(d<7){if(!tip_&&sayT<=0)hint(T_,SHOW.tap(()=>({x:q.x,y:ground(q.x,q.z)+.9,z:q.z,h:0}),()=>[[o,()=>{put=true}]]))}else if(tip_&&tip_.text===T_&&d>9)done()}
      done();unaim();yield*staged(function*(){unaim();SCENE.shot({x:q.x,z:q.z,y:.9,k:cw<ch?.46:.38,v:2});yield*goes(q1.x,q1.z,2.2,3);for(let t=0;t<.35;t+=D){turnsTo(q,9);yield 0}DOES.set({reach:1});yield .45;note('spearLeft');leans_();SND.play('log',{v:.4,r:1.3});DOES.set({reach:0});yield 1.2});tick('snake','The hunter','His spear is next to his door.',1)}
    const leans_=()=>{const q=at(...HDOOR_);spearAt(m=>{m.rotation.order='YXZ';m.position.set(q.x,ground(q.x,q.z),q.z);m.rotation.set(-.13,way(at(9.25,-19.4),at(9.25,-18.2)),0)})};
    /* on her back, on the way there. And next to his door until he finds it */
    let back_=null;function spearStep(){const on=did('spearGot')&&!did('spearLeft');if(on&&!back_){back_=STAGE().spear();back_.scale.setScalar(.86);back_.position.set(.34,-.10,-.25);back_.rotation.set(-.06,0,.42);hero.up.add(back_)}if(back_)back_.visible=on;
      const near_d=!room&&gap(you,at(...HDOOR_))<60;if(did('spearLeft')&&!did('spear')){if(near_d&&!sets.some(s=>s.name==='pole'))leans_()}else if(did('spear')&&!acts&&sets.some(s=>s.name==='pole')){drop('pole');pole=null}}
    /* the next morning. He stands there and looks at it for a long time. Then he looks over to her house */
    function*finds_(){if(did('spear')||!did('spearLeft'))return;while(!DAY.day)yield .4;while(room||trip||!free_())yield .2;yield .6;const q=at(...HDOOR_),h0=at(8.35,-19.9),me0={x:you.x,z:you.z,a:yaw};let H=null;
      yield*staged(function*(){yield*cut(()=>{H=lead('hunter');put(H,h0.x,h0.z,way(h0,q));H.face=H.yaw;H.inside=0;H.idle=null;H.shown=true;armUp(H);leans_();P.visible=false;SCENE.shot({x:lerp(h0.x,q.x,.4),z:lerp(h0.z,q.z,.4),y:.9,k:cw<ch?.56:.46,cut:1})});
        yield 3.2;/* he takes it */SND.play('creak',{v:.25,r:1.3});const w=moves(H,(W,k)=>{W.rx=lerp(W.rx,-1.0,k)});yield .8;drop('pole');pole=null;note('spear');slingStep();w.to=0;yield 1.5;H.face=way(h0,PORCH);SCENE.shot({x:h0.x-.5,z:h0.z,y:1.0,k:cw<ch?.44:.36,v:1.2});yield 3.4;yield*cut(()=>{H.shown=false;P.visible=true;SCENE.free(true);yaw=me0.a;release('hunter')})})}

    /* ================= scene 14: the farmer =================
       She has come all the way out here, with a candle and a rake. And then there are eyes everywhere, and the witch can't do anything as long as she's looking.
       'girlTold': the little girl has come to her door to tell her. 'friend': somebody knows now, and she doesn't mind. 'walked': she's home again, and she didn't have to walk alone */
    const CLEAR=[-98.9,-19.9],growl=(k,a,v=.5)=>{const q={x:you.x+S(a)*9,z:you.z+C(a)*9};SND.play(k+'.mad',{x:q.x,z:q.z,far:34,v,r:.72,gap:0})};
    let swipe_=null,open__=false,glow_=null;
    const sweeps=i=>{if(!swipe_)return false;const f=swipe_;swipe_=null;f(i);return true};
    /* nobody talks to her anymore. But that evening somebody is at her door, and she isn't supposed to be there */
    const TELLS=()=>[['I’m not supposed to talk to you.','scared'],['The farmer isn’t home. She took her rake and a candle, and she went into the woods. She wanted to find you.','scared',[['Which way did she go?',()=>[['Over to the berries. Please hurry!','scared']]],['Go home and lock the door',()=>[['I will. And you’ll bring her back, yes?','scared']]]]]];
    STAY_[10]=()=>did('alone1')&&!did('girlTold');
    function*girlTells_(){if(did('girlTold'))return;while(DAY.day||room&&trip)yield .3;gone.delete('girl');const G_=lead('girl'),HALL_={x:HALL.x,z:HALL.z,o:{tall:1.7,g:{position:new THREE.Vector3(HALL.x,lower(),HALL.z),visible:true}}};put(G_,KNOCK.x,KNOCK.z,way(KNOCK,PORCH));G_.act='knock';G_.since=0;G_.face=G_.yaw;let c=.8,n=0;
      yield*hear('girl',TELLS,{also(){if(crew.girl!==G_)return;const d=room?99:gap(G_,you);if(athome()&&!trip&&(c-=.1)<0&&free_()){c=5.5;shout(HALL_,'Knock, knock!',1.7);if(!n++)later_.push(()=>MIND.think('Somebody’s at the door!',2.6))}
          if(d<9){if(G_.act!=='stand'){G_.act='stand';G_.wave=1.4;shout(G_,'There you are!',1.8)}G_.face=way(G_,you);G_.to=d>2.4&&!G_.talk?{x:you.x+(G_.x-you.x)/d*1.8,z:you.z+(G_.z-you.z)/d*1.8,v:2.8}:null;if(d<3.2&&free_()&&!TALK.on()&&(n<0?(n+=.1)>=0:true)){n=-5;TALK.ask(G_)}}}});
      note('girlTold');G_.face=null;leaves(G_,LANE.slice(0,laneAt(G_)[0]+1).reverse().filter((_,i)=>i%3===0),3.2);QUEST.kick()}
    function*inWoods(){if(did('friend')){/* closed on the way home: then she's there by now */if(!did('walked'))note('walked');return}const C0=at(...CLEAR);while(!did('alone1'))yield .5;yield*girlTells_();
      for(;;){if(!DAY.night||me.down){yield .3;continue}if(!trip&&!acts&&!NAVE.in){if(!aim)goto_(...CLEAR,'the woods');else keepUp()}yield 0;if(!room&&!trip&&!acts&&gap(you,C0)<5&&free_())break}
      unaim();let E=null,rk=null,cn=null,pets_=null;const E0=at(CLEAR[0]+13.5,CLEAR[1]+3.2),E1=at(CLEAR[0]+2.1,CLEAR[1]-.15),H1=at(CLEAR[0]-.9,CLEAR[1]+.25),kinds=['imp','imp','hexer','storm','imp'],ring=[.35,1.75,2.9,4.15,5.35],eyes=[];let foes=[],shake=0,base=null,pal_=null;
      /* the witch is on her left, then both faces can be seen, and no tree is in the way */const side=()=>-1;
      const back=()=>{for(const h of foes)if(alive(h))drop_h(h);foes=[];if(E)dismiss(E);E=null;drop('woods');EVE.lights([]);glow_=null;swipe_=null;open__=false;looker=null};
      try{yield*staged(function*(){unaim();if(pet)summon(null);E=hire('farmer',...RF(E0),way(E0,E1),'scared','free');const S_=STAGE();rk=S_.rake();E.o.arms[1].add(rk);rk.position.set(.02,-.36,.05);rk.rotation.set(1.35,0,0);cn=S_.candle();E.o.arms[0].add(cn);cn.position.set(0,-.38,.06);
          /* the rake over her shoulder, and the candle in front of her */let up_=0;const w0=base=E.wear;E.wear=W=>{w0&&w0(W);W.lx=lerp(-1.25,-1.05,up_);W.lz=.10;W.rx=lerp(-.45,-1.62,up_);W.ux+=.05*up_;cn.rotation.x=1.25-.2*up_;rk.rotation.x=lerp(1.35,.35,up_);W.mood='scared'};
          glow_={x:E0.x,z:E0.z,R:3.6,k:.95};EVE.lights([glow_]);const lit=(function*(){for(;;){if(E&&glow_){glow_.x=E.x;glow_.z=E.z;glow_.k=.9+.10*S(now2*12)+.06*S(now2*19);if(shake)E.o.g.rotation.z=.022*S(now2*31)*shake}yield 0}})(),with_=f=>together_until(f,lit);
          /* somebody's out there */SCENE.at(CLEAR[0]+8.2,CLEAR[1]+1.9,cw<ch?.92:.76,{v:1.5});E.to={x:lerp(E0.x,E1.x,.42),z:lerp(E0.z,E1.z,.42),v:1.15};yield*with_(pause_(1.7));for(let t=0;t<.5;t+=D){turnsTo(E,6);lit.next();yield 0}yield*with_(speaks(E,'Dear? Are you out here? It’s me!',3.1));yield*with_(pause_(.3));
          SCENE.shot({x:you.x+.3,z:you.z,y:.8,k:cw<ch?.46:.38,v:2});yield*with_(pause_(.5));yield*with_(thinks('No. No, no, no.',2.3));
          E.to={x:E1.x,z:E1.z,v:1.7};SCENE.at(CLEAR[0]+.9,CLEAR[1]+.3,cw<ch?.70:.58,{v:1.7});const t1=goes(H1.x,H1.z,2.7,3.2);yield*with_(t1);yield*with_(speaks(E,'They want to send you away! I had to tell you! I’m not scared!',4.2));for(let t=0;t<.6;t+=D){turnsTo(E,6);lit.next();yield 0}yield*with_(speaks(E,'I’m very scared!',2.3));
          /* growling, from all sides. And then eyes */SCENE.at(CLEAR[0]+.6,CLEAR[1]+.2,cw<ch?1.10:.90,{v:1.3});put_('woods',()=>{for(let i=0;i<5;i++){const m=STAGE().eyes(['#ffe27a','#ffc46b','#b6f0dc','#e6ccff','#ff9ac0'][i]),a=ring[i],r=7.1+(i%2)*.7,q={x:C0.x+S(a)*r,z:C0.z+C(a)*r};m.position.set(q.x,ground(q.x,q.z)+.72+.12*(i%3),q.z);m.material.opacity=0;eyes.push({m,a,q,t:i*.55,k:0})}});
          const blinks=(function*(){for(;;){for(const e of eyes){e.t-=D;if(e.t<0&&e.k>=0)e.k=Math.min(1,e.k+D*3);e.m.material.opacity=Math.max(0,e.k)*(S(now2*1.3+e.a*7)>.975?0:1)}lit.next();yield 0}})();
          yield*together_until((function*(){for(let i=0;i<5;i++){growl(kinds[i],ring[i],.42);yield .6}})(),blinks);shake=1;E.still=true;for(let t=0;t<.8;t+=D){up_=ease(t/.7);E.face=way(E,C0)+2.6;blinks.next();yield 0}yield*together_until(speaks(E,'I promised.',2.6),blinks);
          /* three of them come out */for(const i of[0,2,4]){const e=eyes[i],h=devil(kinds[i],...RF(e.q),{fear:1,hp:i===2?150:115,wakes:60});h.keeps_=true;h.d.g.scale.setScalar(.92);foes.push(h);e.k=-1;e.m.material.opacity=0}yield .2});
        looker={kind:'farmer',all_:true,tip_:'She’s looking at you.',get x(){return E.x},get z(){return E.z},o:E.o};
        for(const h of foes)if(alive(h)){wake(h.d);h.d.wait=.3+dice()*1.2}
        /* she can only roll, and take it. It isn't enough */const hp0=me.hp;for(let t=0;t<13&&(t<7||me.hp>hp0-34);t+=D){if(me.hp<22)me.hp=22;for(const h of foes)hot(h);if(glow_){glow_.x=E.x;glow_.z=E.z}E.o.g.rotation.z=.022*S(now2*31);for(const e of eyes)if(e.k>0)e.m.material.opacity=S(now2*1.3+e.a*7)>.975?0:1;if(room||trip||gap(you,E)>13)break;yield 0}
        /* and then one of them goes for the farmer */
        const J=[...foes].filter(alive).sort((a,b)=>(a.kind!=='imp')-(b.kind!=='imp')||gap(a.d.g.position,E)-gap(b.d.g.position,E))[0];
        /* they stop where they are: as long as anybody is after her, no scene can start */for(const h of foes)if(alive(h)){const d=h.d;d.mad=false;d.stun=0;d.run=null;d.wind=0;d.dash=d.rush=null;d.later.length=0;clearOf(d);unhop(d);h.sees=0}for(const h of foes)if(alive(h))WILD.start(h.d,(function*(){for(;;){h.d.mind.aim=way(h.d.g.position,h===J?E:you);yield .2}})(),6);
        yield*staged(function*(){/* so that her face can be seen: it comes at her from the front, and the witch is next to her */const p=J.d.g.position,a=YAW-side()*.75,at_={x:E.x+S(a)*2.1,z:E.z+C(a)*2.1};E.face=a;WILD.start(J.d,(function*(){const m=J.d.mind;m.aim=way(p,E);yield .25;yield*WILD.do.go(J.d,at_.x,at_.z,5.2,.3,3);m.aim=way(p,E);WILD.pose(J.d,WILD.POSE[J.kind].warn||WILD.POSE[J.kind].stand||null,.15);SND.play(J.kind+'.mad',{x:p.x,z:p.z,v:1,gap:0});for(;;)yield 1})(),6);
          SCENE.shot({x:lerp(E.x,at_.x,.5),z:lerp(E.z,at_.z,.5),y:.7,k:cw<ch?.58:.46,v:3.2});const sh_=(function*(){for(;;){E.o.g.rotation.z=.03*S(now2*33);if(glow_){glow_.x=E.x;glow_.z=E.z}yield 0}})();yield*together_until(pause_(1.5),sh_);{/* she has to be there, too */const a=YAW+side()*1.5,q={x:E.x+S(a)*2.5,z:E.z+C(a)*2.5};solid(q,.4);if(gap(you,q)>.6)yield*together_until(goes(q.x,q.z,5.6,Math.min(3.2,gap(you,q)/5+.4)),sh_)}SCENE.shot({x:lerp(lerp(you.x,E.x,.5),at_.x,.30),z:lerp(lerp(you.z,E.z,.5),at_.z,.30),y:.8,k:cw<ch?.80:.60,v:2});for(let t=0;t<.3;t+=D){turnsTo(E,8);sh_.next();yield 0}
          yield*together_until(thinks('If I do this, it’s over.',2.7),sh_);yield*together_until(tells('farmer',[['…','scared',[['Close your eyes!',()=>[['No! I’m done looking away!','scared']]]]]],E),sh_);
          /* any spell at all */let hit=false;hold=false;swipe_=()=>{hit=true};open__=true;hint('Cast',SHOW.swipe[0]);while(!hit){turnsTo(p,5);sh_.next();yield 0}done();hold=true;swipe_=null;
          /* and they come back, brighter than ever: all of it is blue and gold */
          DOES.set({reach:1});SND.play('charge',{v:1});for(let t=0;t<.55;t+=D){for(let i=0;i<3;i++){const a=dice()*6.283,r=1.5-t*2;art.spark(you.x+S(a)*r,you.y+.5+dice()*1.2,you.z+C(a)*r,[0xffd35a,0x7fb8ff,0xfff2c0][dice()*3|0],1,1.2,.07)}sh_.next();yield 0}
          SND.play('blast.hit',{v:1.2,r:.8});SND.play('burst',{v:1,r:.85});SND.play('allgot',{v:.8,r:.8,at:.05});kick=2.2;if(!lazy.matches&&navigator.vibrate)try{navigator.vibrate(40)}catch(e){}
          const fl=put_('flash',()=>{const a=STAGE().halo(scene,you.x,you.y+1,you.z,1,1),b=STAGE().halo(scene,you.x,you.y+.6,you.z,1,1);b.material.color.setHex(0x6ea6ff);b.material.blending=THREE.NormalBlending;a.material.depthTest=b.material.depthTest=false;return{a,b}}).v;EVE.lights([glow_,{x:you.x,z:you.z,R:14,k:1.6}]);EVE.to(.35,1,3);
          const P_=foes.filter(alive).map(h=>{const q=h.d.g.position,a=way(you,q);return{h,q,a,x:q.x,z:q.z}});for(const{h}of P_){WILD.quit(h.d);h.d.flash=.25}
          fl.a.material.opacity=0;for(let t=0;t<1.25;t+=D){const u=ease(t/.7),w=ease((t-.22)/.7);/* first blue, then gold */fl.b.scale.setScalar(3+34*ease(t/.5));fl.b.material.opacity=Math.min(1,t*9)*(1-ease((t-.34)/.75));fl.a.scale.setScalar(1+23*w);fl.a.material.opacity=Math.min(1,Math.max(0,t-.2)*7)*(1-ease((t-.45)/.75));for(const{h,q,a,x,z}of P_){if(!alive(h))continue;q.x=x+S(a)*3.4*u;q.z=z+C(a)*3.4*u;solid(q,.4);h.d.b.rotation.z=.25*S(t*22)*(1-u)}for(let i=0;i<7;i++){const a=dice()*6.283,r=u*9*(.7+dice()*.4);art.spark(you.x+S(a)*r,.3+dice()*1.3,you.z+C(a)*r,[0xffd35a,0x5aa0ff,0x86c0ff,0x9fd0ff][dice()*4|0],1,2.4,.09)}sh_.next();yield 0}drop('flash');DOES.set({reach:0});
          /* Fangs jumps out of her shadow, and stands in front of her */const q=at(...RF(E).map((v,i)=>v+(RF(p)[i]-v)*.28));if(pet)summon(null);SHADE.drop();summon('imp');if(pet){pet.g.position.set(you.x,you.y,you.z);BESIDE.leap&&BESIDE.leap(pet,way(you,q),Math.max(.5,gap(q,you)));pet.yaw=way(q,p)}EVE.lights([glow_]);EVE.to(1,.86,.5);yield .5;for(const{h}of P_)if(alive(h)){h.d.b.rotation.z=0;h.d.fear=1;h.d.hp=Math.min(h.d.hp,h.d.max*.8)}});for(const h of foes)if(alive(h)){h.sees=60;wake(h.d);h.d.wait=1.1}
        /* now she fights. The farmer watches every bit of it */
        looker=null;for(;;){let left=0;for(const h of foes){if(wild(h)||alive(h)&&h.d.stun){left++;hot(h)}}if(!left)break;if(me.hp<12)me.hp=12;E.o.g.rotation.z*=.9;E.face=way(E,you);if(glow_){glow_.x=E.x;glow_.z=E.z}if(room||trip){if(trip)yield .1;else break}yield 0}
        if(room)return;
        /* ---- afterwards it's quiet ---- */
        while(!free_()&&!room)yield .1;yield*staged(function*(){for(const i of[1,3]){const e=eyes[i],h=devil(kinds[i],...RF(e.q));h.friend=true;h.keeps_=true;h.d.g.scale.setScalar(.92);foes.push(h);e.m.material.opacity=0;e.k=-1}
          foes.filter(alive).forEach((h,i)=>{/* behind the two of them, and at the sides */const d=h.d,[r_,f_]=[[-.5,2.5],[1.5,2.9],[-2.4,1.7],[3.0,1.5],[-3.3,-.3]][i%5],M_=RF(E),q=at(M_[0]-1.2+r_,M_[1]+f_);h.keeps_=true;WILD.start(d,(function*(){yield i*.25;yield*WILD.do.go(d,q.x,q.z,1.8,.3,4);d.mind.aim=way(d.g.position,E);WILD.pose(d,WILD.POSE[h.kind].sit||WILD.POSE[h.kind].beg||null,.3);for(;;){yield 2+dice()*2;if(dice()<.4)WILD.mark(d,'?')}})(),5)});
          /* her candle has gone out */cn.lit(0);glow_.k=.0;SND.play('pop',{v:.25,r:.5});for(let i=0;i<5;i++)art.smoke(E.x+.2,ground(E.x,E.z)+1.0,E.z+.1,0,.4,0,.12,1.5,.4);EVE.to(1,.66,.4);
          let F_=null;{if(pet)summon(null);const a=YAW+side()*.75,q={x:E.x+S(a)*1.7,z:E.z+C(a)*1.7};F_=devil('imp',...RF(q));F_.friend=true;F_.keeps_=true}const s_=side(),a=YAW+s_*1.45,H2={x:E.x+S(a)*2.4,z:E.z+C(a)*2.4};solid(H2,.4);SCENE.shot({x:lerp(E.x,H2.x,.5),z:lerp(E.z,H2.z,.5),y:.75,k:cw<ch?.70:.58,v:1.6});let fetch=false,done_=false;const RK={x:E.x+S(YAW-s_*1.0)*1.7,z:E.z+C(YAW-s_*1.0)*1.7};
          WILD.start(F_.d,(function*(){const d=F_.d,m=d.mind,p=d.g.position;while(!fetch){m.aim=way(p,E);yield .2}const q={x:RK.x,z:RK.z};yield*WILD.do.go(d,q.x,q.z,3,.45,3);/* in its teeth */rakeBy=d;yield .5;const q2={x:E.x+S(a-s_*.5)*.95,z:E.z+C(a-s_*.5)*.95};yield*WILD.do.go(d,q2.x,q2.z,2.4,.25,3);m.aim=way(p,E);yield .3;rakeBy=null;done_=true;/* and a step back */yield .5;yield*WILD.do.go(d,q2.x+S(YAW-.9)*1.15,q2.z+C(YAW-.9)*1.15,1.8,.2,2);m.aim=way(p,E);WILD.pose(d,WILD.POSE.imp.sit,.3);for(;;)yield 1})(),6);
          yield*goes(H2.x,H2.z,2,2.5);E.face=sees_(E,.3);up_s();for(let t=0;t<.8;t+=D){turnsTo(E,5);yield 0}E.o.g.rotation.z=0;
          yield*says(by(E,['…','scared'],['That’s the one from the road.','scared',[['Yes',()=>by(E,['It ate my shoe.','scared',[['Yes',()=>by(E,['So it wasn’t pepper.','scared',[['I’m a witch',()=>null],['No. It wasn’t pepper',()=>null]]])]]])]]]),true);
          /* she looks at her for a long time. And Fangs brings her rake back */fetch=true;for(let t=0;t<6&&!done_;t+=D){turnsTo(E,3);carry_();yield 0}carry_();yield 1.1;
          yield*says(by(E,['Well. I didn’t see anything.'],['It was very dark, and I’m eighty-two.','happy',[['You didn’t run',()=>by(E,['No. I didn’t, did I?','happy'],['Come on. Both of you. I’ve got carrots at home.','happy'])]]]),true);
          function up_s(){/* the rake has fallen down somewhere behind her */E.wear=W=>{base&&base(W);W.hx+=.04};const m=rk;E.o.arms[1].remove(m);scene.add(m);sets.find(s=>s.name==='woods').l.push(m);const q=RK;m.position.set(q.x,ground(q.x,q.z)+.06,q.z);m.rotation.set(0,0,1.5708);m.rotation.order='YXZ';m.rotation.y=.6}
          function carry_(){if(rakeBy){const p=rakeBy.g.position,y=rakeBy.yaw;rk.position.set(p.x+S(y)*.42,p.y+.42,p.z+C(y)*.42);rk.rotation.order='YXZ';rk.rotation.set(0,y,1.5708)}else if(done_&&rk.position.y>.2+ground(E.x,E.z)){rk.position.y=ground(E.x,E.z)+.06}}
          note('friend');yield .3;E.face=null;E.still=false;SCENE.shot({x:you.x,z:you.z,k:1,v:1.6});yield .9;foes.push(F_);pal_=F_});
        tick('talk','The farmer','She knows. And she didn’t see anything.',1);for(const h of foes)if(alive(h)&&h!==pal_){h.keeps_=true;fades(h)}foes=[];drop('woods');const e_=E;E=null;EVE.lights([]);EVE.to(1,.86,.3);yield*takesHome_(e_,pal_)
      }finally{if(E||foes.length)back();open__=false;looker=null}}
    let looker=null,rakeBy=null;
    /* ---- she won't let her walk alone. The farmer comes along behind her, and Fangs behind the farmer, all the way to her door ---- */
    function*takesHome_(E,F_){const[dr,df]=TOWN.HOME.farmer,D0=at(dr,df),O=at(dr-.25,df-1.15);let far_=2,said=0,lost=0,t=0;steps_.length=0;along_=true;E.idle=()=>[['I’m right behind you.','happy']];
      const near2=p=>{let b=null,bs=-1e9;for(let i=0;i<24;i++){const a=i*.2618;for(let l=6;l<14;l+=1){const q={x:you.x+S(a)*l,z:you.z+C(a)*l},o={...q};if(!unseen(q)||art.waterAt(q.x,q.z)<.6)continue;solid(o,.4);if(gap(o,q)>.03)continue;if(-l>bs){bs=-l;b=q}break}}if(b){p.x=b.x;p.z=b.z}return b};
      if(alive(F_))WILD.start(F_.d,(function*(){const d=F_.d,p=d.g.position;for(;;){const q={x:E.x-S(E.yaw)*1.5,z:E.z-C(E.yaw)*1.5},l=gap(q,p);if(l>17){const b={x:E.x,z:E.z};p.x=b.x-S(E.yaw)*1.2;p.z=b.z-C(E.yaw)*1.2}else if(l>.5)WILD.do.send(d,q.x,q.z,lim(l*1.6,1,6),.2);else d.mind.go=null;yield .15}})(),5);
      for(;;){yield 0;treads();if(room||trip||me.down){lost=.8;E.to=null;continue}
        const q=follows(E,1.7),l=gap(E,you);if(lost>0||l>26&&unseen(E)){if((lost-=D)<=0){near2(E);steps_.length=0}continue}
        /* her knees bend again */E.to=q.l>.45?{x:q.x,z:q.z,v:lim(q.l*1.2,.8,4.9)}:null;if(!E.to)E.face=null;
        if(l>8&&(far_-=D)<0&&!sh){far_=9;shout(E,'Not so fast! I’m eighty-two!',2.4)}
        const d=gap(E,D0);if(!said&&(t+=D)>7&&!sh&&free_()){said=1;shout(E,'So that’s what you do at night.',2.8)}else if(said===1&&d<26&&!sh){said=2;shout(E,'There’s my window!',2.2)}
        if(gap(you,D0)<8&&l<8&&free_())break}
      unaim();yield*staged(function*(){SCENE.at(dr+.5,df-1.9,cw<ch?.62:.52,{v:1.8});E.idle=null;E.then=null;E.to={x:O.x,z:O.z,v:1.8};const q=at(dr+1.35,df-2.6);yield*goes(q.x,q.z,2.4,3);for(let k=0;k<5&&gap(E,O)>.5;k+=D){turnsTo(E,5);yield 0}E.to=null;E.face=way(E,you)+wrap(YAW-way(E,you))*.35;
        /* she has promised it something */if(alive(F_)){const d=F_.d,f=at(dr-1.25,df-2.3);WILD.start(d,(function*(){yield*WILD.do.go(d,f.x,f.z,2.6,.3,3);d.mind.go=null;for(;;){d.mind.aim=way(d.g.position,E);yield .2}})(),6)}yield .6;
        yield*says(by(E,['Wait here. I promised.','happy']),true);SND.play('door',{x:D0.x,z:D0.z,v:.5,r:1.05});yield .8;
        if(alive(F_)){const d=F_.d,p=d.g.position;WILD.pose(d,WILD.POSE.imp.beg||null,.2);SND.play('crack',{x:p.x,z:p.z,v:.7,r:1.2});for(let i=0;i<8;i++)art.spark(p.x+(dice()-.5)*.3,p.y+.55,p.z+(dice()-.5)*.3,[0xf2893a,0x8fbf5a][i%2],1,1.3,.06);yield .7;SND.play('crack',{x:p.x,z:p.z,v:.5,r:1.35});WILD.pose(d,null,.2);WILD.mark(d,'heart');yield .8}
        GIFTS.bite('carrots',2);float(you.x,you.z,you.y+2.1,'+2 '+BAG.THINGS.carrots[0],'#ffe08a');yield*says(by(E,['Good night. Both of you.','happy']),true);
        E.face=null;E.to={x:D0.x,z:D0.z,v:1.3};yield .7;SND.play('door',{x:D0.x,z:D0.z,v:.6,r:.95});for(let k=0;k<.25;k+=D){E.o.g.scale.setScalar(Math.max(.01,1-k*4));yield 0}dismiss(E);SCENE.shot({x:you.x,z:you.z,k:1,v:1.6});yield 1});
      along_=false;note('walked');tick('home','The farmer','She’s home. And she didn’t have to walk alone.',1);if(alive(F_)){F_.keeps_=true;fades(F_)}}
    /* ---- the day on which nobody needs anything ---- */
    const CARROTS=()=>[['Here, carrots. Quick, put them away. I don’t care who sees it. … Is anybody looking?','scared',[['Nobody’s looking',()=>{GIFTS.bite('carrots',2);return null}]],BAG.svg('carrots',66)]];
    function*alone_(){/* a while, and then it's evening already */for(let t=0;t<16&&DAY.day;){if(free_()&&!room)t+=D*1;else if(room)t+=D*.35;yield 0}while(DAY.day&&!free_())yield .1;if(DAY.day)DAY.fall()}
    DUE_[10]=()=>did('alone1')&&!did('walked');
    CH[10]=function*(){want=null;enters=null;ROAD=ROAD0;gone.clear();unaim();
      if(!did('turned')){while(!DAY.day)yield*toBed();/* first it's a day like any other, and a few of them need something. And then the bell rings */if(!did('rung')){gone.add('priest');for(;;){plan_(Math.max(2,T.people),false,true);yield .6;if(!DAY.day){yield*toBed();continue}if(!people_()&&free_()&&!SCENE.busy&&!room)break}yield 1.6;note('rung')}yield*turnsOn()}gone.clear();unaim();
      const spear_=ok=>until_(theSpear(),ok);
      if(!did('alone1')){const d0=sv.day;yield*together_((function*(){if(DAY.day)yield*alone_();yield*toBed()})(),spear_(()=>DAY.day&&sv.day!==d0));note('alone1')}
      const over_=()=>did('walked')&&DAY.day;
      yield*together_(finds_(),spear_(over_),inWoods(),(function*(){while(!over_()){if(DAY.day&&!did('carrots')){if(did('spearLeft')&&!did('spear'))while(!did('spear')&&DAY.day){track('farmer');yield .3}yield .5;signs.farmer='talk';yield*until_(hear('farmer',CARROTS,{at:[1],seek:true}),()=>!DAY.day);delete signs.farmer;delete talks.farmer;note('carrots');unaim();yield 2}if(DAY.day&&free_()&&!SCENE.busy){DAY.fall()}yield*toBed()}})());gone.clear();unaim()};
