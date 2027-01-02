/* somebody who plays the new story, for testing: does what the hints say, walks where the lights lead, fights, picks, brews, talks. god: can't go down. keep: binds whatever would like to come along */
()=>{const RF=p=>{const R=G.at(1,0),F=G.at(0,1);return[p.x*R[0]+p.z*R[1],p.x*F[0]+p.z*F[1]]},P=G.P.position,gap=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),$=i=>document.getElementById(i),did=k=>G.sv.did.includes(k);
 const B=G.bot={god:true,keep:true,log:[],t:0,wait:0,pick:0,stuck:0,last:null,said:new Set(),talk:0,answers:null,
  push(x,z,run=true){const R=G.at(1,0),F=G.at(0,1),l=Math.hypot(x,z)||1,r=(x*R[0]+z*R[1])/l,f=(x*F[0]+z*F[1])/l,k=run&&G.st.v>2?G.T.R+G.T.pop+14:G.T.R*.98;G.pad.id=9;G.pad.x=r*k;G.pad.y=-f*k;const d=Math.hypot(G.pad.x,G.pad.y);G.pad.ang=Math.atan2(G.pad.y,G.pad.x);G.pad.mode=run&&d>G.T.R+G.T.pop&&!G.TUTOR.no('run')?'sprint':'walk'},
  rest(){if(G.pad.id===9){G.pad.id=null;G.pad.mode='walk';G.pad.x=G.pad.y=0}},
  note(t,every){if(t&&(every||!B.said.has(t))){B.said.add(t);B.log.push([+B.t.toFixed(1),t])}},
  /* round whatever is in between */
  walk(p,near=1.2,run=true){if(gap(p,P)<near){B.rest();return true}if((B.pq=(B.pq||0)-1/60)<=0||!B.way_||B.way_.to!==p){B.pq=2;const w=G.TRAIL.way(P.x,P.z,...RF(p))||[{x:p.x,z:p.z}];B.way_=w;w.to=p}while(B.way_.length>1&&gap(B.way_[0],P)<1)B.way_.shift();const q=B.way_.length>1?B.way_[0]:p;B.push(q.x-P.x,q.z-P.z,run);
    if(!B.last||gap(B.last,P)>.6){B.last={x:P.x,z:P.z};B.stuck=0}else if((B.stuck+=1/60)>3){B.stuck=0;B.log.push([+B.t.toFixed(1),'STUCK at '+RF(P).map(v=>v.toFixed(1))+' on the way to '+RF(p).map(v=>v.toFixed(1))]);{const e=B.way_[Math.min(3,B.way_.length-1)]||q;P.x+=(e.x-P.x)*.6;P.z+=(e.z-P.z)*.6}}return false},
  step(){const dt=1/60;B.t+=dt;const T=G.TALK,U=G.TUTOR,tip=$('tip'),sh=$('shout'),tt=tip.classList.contains('gone')?'':tip.textContent;
   B.note(tt&&'~ '+tt);if(!sh.hidden&&!sh.classList.contains('off'))B.note('« '+sh.textContent+' »');if(G.MIND&&G.MIND.on)B.note('( '+G.MIND.text+' )');if(B.god)G.me.hp=Math.max(G.me.hp,60);
   if(T.talks()){B.rest();const say=$('tsay').textContent,who=$('twho').textContent;B.note(who+': '+say+($('tgift').hidden?'':' [picture]'));if((B.talk-=dt)<=0){if(!say)B.log.push([+B.t.toFixed(1),'EMPTY line, '+who]);const o=[...document.querySelectorAll('#tpick button.in')];if(o.length){const i=B.answers?B.answers(o.map(q=>q.textContent)):0;B.note('   > '+o[i||0].textContent+'   ('+o.length+')',1);o[i||0].click()}else T.next();B.talk=.3}return}
   if(T.on()){B.rest();return}
   {const q=G.QUEST&&G.QUEST.cur,t=q?q.t+' | '+q.s:'-';if(t!==B.slip_){B.slip_=t;B.log.push([+B.t.toFixed(1),'[card] '+t])}}
   /* the way home on the map: she looks at it until it's all there */if(/^Open your map/.test(tt)&&$('chart').hidden&&G.sv.ch===8){B.rest();if((B.wait-=dt)<=0){B.wait=1;$('mapb').click()}return}if(!$('chart').hidden&&G.sv.ch===8&&!did('line')){B.rest();B.wait=1.2;return}
   if(!$('chart').hidden||!$('book').hidden){if((B.wait-=dt)<=0){$('dim').click();B.wait=.6}return}
   if(G.BAG.open){if((B.wait-=dt)<=0){const g=G.BAG.open==='brews'?document.querySelector('#pack .ln'):document.querySelector('#pack .go:not([disabled])')||document.querySelector('#pack .x');g.click();B.wait=.6}return}
   const q=G.BAG.cooking;if(q){if(q.ph==='toss'){if((B.wait-=dt)<=0){const e=document.querySelector('#cook .tray button:not(.gone)');if(e)e.click();B.wait=.4}}else if(q.ph==='stir'&&q.c){B.a=(B.a||0)+.35;const e=$('cook'),x=q.c[0]+Math.cos(B.a)*q.R,y=q.c[1]+Math.sin(B.a)*q.R;e.dispatchEvent(new PointerEvent(B.dn?'pointermove':'pointerdown',{clientX:x,clientY:y,pointerId:5,bubbles:true}));B.dn=1}else B.dn=0;return}
   const g=U.tip&&U.tip.g;
   if(/as fast as you can/.test(document.getElementById("tip").classList.contains("gone")?"":document.getElementById("tip").textContent)){B.rest();if((B.wait-=dt)<=0){B.wait=.13;U.tale.any()}return}
   if(/^Cast$/.test(document.getElementById("tip").classList.contains("gone")?"":document.getElementById("tip").textContent)){B.rest();if((B.wait-=dt)<=0){B.wait=.6;G.cast(0)}return}
   if(G.trip||U.holds||G.me.down||U.tale.path){B.rest();return}
   if(g&&g.who){if((B.wait-=dt)<=0){const l=g.who();if(l.length)l[0][1]();B.wait=.5}B.rest();return}
   /* the big red one: away from it, on foot */
   if(/^(Run out of the way|Keep moving!)/.test(tt)){const c=G.teles.filter(t=>t.kind==='c').map(t=>t.o.position)[0];let x=c?P.x-c.x:1,z=c?P.z-c.z:0;if(Math.hypot(x,z)<.3){x=.7;z=-.7}B.rn={x,z,t:1.1};B.push(x,z);return}
   if(B.rn){if((B.rn.t-=dt)<=0)B.rn=null;else{B.push(B.rn.x,B.rn.z);return}}
   if(/Swipe right/.test(tt))G.cast(1);else if(/Swipe down/.test(tt))G.cast(2);else if(/Swipe left/.test(tt))G.cast(3);else if(/Swipe up/.test(tt))G.cast(0);else if(/^Flick/.test(tt)){if((B.wait-=dt)<=0){G.startDodge(1,-.3);B.wait=.5}return}
   const foes=G.demons.filter(d=>d.mad&&!d.dead&&!d.stun),down=G.demons.filter(d=>d.stun&&!d.odd&&!d.bye&&gap(d.g.position,P)<12);
   if(foes.length){const d=foes.sort((a,b)=>gap(a.g.position,P)-gap(b.g.position,P))[0],p=d.g.position,l=gap(p,P);if(!U.on||!U.no('s2'))G.target=d;let hot=G.teles.find(t=>{const c=t.o.position,x=P.x-c.x,z=P.z-c.z,a=t.o.rotation.y;if(t.kind==='c')return Math.hypot(x,z)<t.w+.4;if(t.kind==='o')return Math.hypot(x,z)<t.w+.3&&Math.hypot(x,z)>t.l-.3;const u=x*Math.sin(a)+z*Math.cos(a),v=x*Math.cos(a)-z*Math.sin(a);return u>-.3&&u<t.l+.3&&Math.abs(v)<t.w/2+.4});
     B.hotT=hot?(B.hotT||0)+dt:0;if(hot&&B.react&&B.hotT<B.react)hot=null;const tw=(p.x-P.x)/l,tz=(p.z-P.z)/l;if(hot&&B.react&&!(U.on&&U.no('s2'))){/* like a person: the shortest way out of this mark */const c=hot.o.position,x=P.x-c.x,z=P.z-c.z,A=hot.o.rotation.y,r=Math.hypot(x,z)||1;if(hot.kind==='r'){const v=x*Math.cos(A)-z*Math.sin(A),g=v>=0?1:-1;B.push(g*Math.cos(A),-g*Math.sin(A))}else{const g=hot.kind==='o'&&r-hot.l<hot.w-r?-1:1;B.push(g*x/r,g*z/r)}}else if(hot&&!(U.on&&U.no('s2')))B.push(-tz,tw);else if(l>7)B.push(tw,tz);else if(l<3.4)B.push(-tw+tz*.4,-tz-tw*.4,false);else B.rest();
     if((B.wait-=dt)<=0&&!G.dg&&G.me.cast<=0){B.wait=.18;if(!U.no('s1')&&G.me.cd[1]<=0&&l<10&&!hot)G.cast(1);else if(!U.no('s3')&&G.me.cd[3]<=0&&l<10)G.cast(3);else if(!U.no('s0')&&G.me.cd[0]<=0&&l<10.5)G.cast(0)}return}
   B.eyed=down.length&&G.SEES&&G.SEES.who?(B.eyed||0)+dt:0;/* somebody is watching and won't go: on with whatever there is to do */if(down.length&&B.eyed<8&&(!U.mute||/Slash|closer/.test(tt))){const d=down[0],l=gap(d.g.position,P);if(l>3.4)B.walk(d.g.position,3.3,false);else B.rest();if((B.slow=(B.slow||0)+dt)>1.2&&l<5){B.slow=0;G.choose(false,d)}return}B.slow=0;
   const of=G.demons.find(d=>d.offer&&!d.vow&&gap(d.g.position,P)<9&&!G.sv.bound.includes(d.kind));if(of&&(B.keep||U.on)){const l=gap(of.g.position,P);if(l>4)B.push(of.g.position.x-P.x,of.g.position.z-P.z,false);else B.rest();if((B.slow2=(B.slow2||0)+dt)>1&&l<6){B.slow2=0;G.choose(true,of)}return}
   if(G.demons.some(d=>d.vow||d.chore&&gap(d.g.position,P)<16)){B.rest();return}
   if(G.emb||G.BAG.going){B.rest();return}
   /* something he left, to look at */
   if(G.room&&!G.NAVE.in&&G.sv.ch===2&&!did('kneeRead')&&U.tale.LEFT&&!U.wants()){if(U.crew.farmer&&!U.crew.farmer.off){return B.door()}if((B.wait-=dt)<=0){B.wait=1;const L=U.tale.LEFT,k=['coat','glasses','cat','book'].find(k=>!did('l:'+k));if(k){const a=G.onScreen(...L[k].at);if(!U.tap(a[0],a[1]))B.note('cannot tap '+k+' at '+a.map(v=>v|0));B.tries=(B.tries||0)+1;if(B.tries>6){B.tries=0;G.sv.did.push('l:'+k)}}}B.rest();return}
   /* picking */
   if(!G.room){const n=(G.BAG.round||[]).filter(n=>n.b!==null&&!n.gone&&G.BAG.wants(n.k)&&(Math.hypot(n.x-P.x,n.z-P.z)<3.4||Math.hypot(n.x-P.x,n.z-P.z)<9&&G.TRAIL.around(P.x,P.z,n.x,n.z))).sort((a,b)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(b.x-P.x,b.z-P.z))[0];if(n&&(B.pick-=dt)<=0){B.pick=.6;const[x,y]=G.onScreen(n.x,n.y+n.top*.6,n.z);/* where a finger can get at it */if(x<12||y<92||x>innerWidth-12||y>innerHeight-20||Math.hypot(x-G.cx,y-G.cy)<G.T.R*1.2){B.pick=0;if(!B.g3||B.g3.n!==n)B.g3={x:n.x,z:n.z,n};B.walk(B.g3,1.5,false);return}B.rest();G.BAG.tap(x,y);return}if(n){B.rest();return}}
   /* at home: over to whatever she wants */
   if(G.room&&!G.NAVE.in&&B.side&&G.DAY.night&&(U.tale.notes||[]).some(n=>B.side.test(n.t)&&n.night))return B.door();
   if(G.room&&!G.NAVE.in){const w=U.wants();if(w){const s=G.BAG.SPOTS[w];if(s.up){if(!G.up){G.up=1;P.set(s.x,4.7,s.z)}}else{if(G.up)G.up=0;if(Math.hypot(P.x-s.x,P.z-s.z)>.5||Math.abs(P.y-1.5)>.4)P.set(s.x,1.5,s.z)}B.rest();if((B.wait-=dt)<=0){B.wait=.8;if(!G.BAG.use.hidden)G.BAG.use.click()}return}
     const a=G.QUEST&&G.QUEST.goal||U.tale.aim;if(!a&&!G.TRAIL.mark||a&&/your pot|place|home/.test(a[2])){B.rest();return}return B.door()}
   /* somebody in there has something to say */if(G.NAVE.in&&!U.tale.acts&&B.talks!==false){const p=U.tale.cast.find(p=>p.tell&&p.nave&&U.tale.sign(p)&&!T.heard(p));if(p){B.rest();if((B.wait-=dt)<=0){B.wait=1;T.ask(p)}return}}
   if(G.NAVE.in){if((B.inT=(B.inT||0)+dt)<2.5||U.tale.acts){B.rest();return}const[x,z,d=1]=G.NAVE.ROOMS[G.NAVE.kind].out(G.NAVE.C);if(Math.hypot(P.x-x,P.z-z)>.3)B.push(x-P.x,z-P.z,false);else B.push(0,d,false);return}B.inT=0;
   /* people who have something to say */
   for(const p of G.TOWN.folk){if((U.tale.sign(p)||G.JOBS.sign(p)||G.WORRY.mine(p)&&G.WORRY.now().st!==1&&G.DAY.day)&&p.o&&p.o.g.visible&&gap(p,P)<9){if(gap(p,P)>2.2){B.walk(p,2.1,false);return}B.rest();if((B.wait-=dt)<=0){B.wait=.8;T.ask(p)}return}}
   /* the farmer, or whoever the hint is about */
   const F_=U.crew.farmer;if(F_&&!F_.off&&F_.road!==null&&F_.road!==undefined&&gap(F_,P)>1.2){const s=U.on_(U.me.s+1.8),far=U.me.d>2.5?U.on_(U.me.s):s;/* something's in the way: around it */if(!B.l8||gap(B.l8,P)>.5){B.l8={x:P.x,z:P.z};B.s8=0}else if((B.s8+=dt)>2){if(B.s8>5)B.s8=0;B.walk({x:F_.x,z:F_.z},1.4);return}B.push(far.x-P.x,far.z-P.z,gap(F_,P)>5||/Pull/.test(tt)||U.part===2&&U.on);return}
   if((/^Drag to walk|^Back to the farmer/.test(tt)||U.on&&U.part===1&&gap(F_,P)>2.2)&&F_){B.push(F_.x-P.x,F_.z-P.z,false);return}if(/^Go to the priest/.test(tt)&&U.crew.priest){B.walk(U.crew.priest,1.5,false);return}
   if(/^Go in and/.test(tt)){B.indoor();return}
   if(U.tale.hunt&&!G.room){B.walk(U.tale.hunt,1.2);return}
   /* what's up to her: only if the test wants it */if(B.side&&!G.room&&G.DAY.night){const n=(U.tale.notes||[]).find(n=>B.side.test(n.t)&&n.night&&n.go),q=n&&(typeof n.go==='function'?n.go():n.go);if(q){const[x,z]=G.at(q[0],q[1]);if(!B.g9||B.g9.x!==x)B.g9={x,z};B.walk(B.g9,1.4);return}}
   /* at night, once everything is done, it doesn't go looking for more. Unless the test wants it to */if(!B.helps&&G.DAY.night&&G.QUEST&&G.QUEST.cur&&G.QUEST.cur.t==='Out there'&&G.QUEST.list.some(o=>o.t==='To bed'))G.QUEST.to('To bed');
   const w=G.QUEST&&G.QUEST.goal||U.tale.aim,m=G.TRAIL.mark,goal=m||w&&{r:w[0],f:w[1],n:w[2]};if(goal){if(/your pot|place|home/.test(goal.n)){B.indoor();return}const[x,z]=G.at(goal.r,goal.f);
     const D=G.NAVE.ROOMS.sew.door;if(/seamstress/.test(goal.n)&&Math.hypot(goal.r-D.r,goal.f-D.f)<.3){const[dx,dz]=G.at(D.r,D.f),[ux,uz]=G.at(D.ur,D.uf);if(Math.hypot(dx-P.x,dz-P.z)>.8)B.walk(B.g1&&B.g1.x===dx?B.g1:B.g1={x:dx,z:dz},.7);else B.push(ux,uz,false);return}
     /* into a room that the story needs: up to the door, and on */for(const k in G.NAVE.ROOMS){const E=G.NAVE.ROOMS[k].door;if(k==='sew'||Math.hypot(goal.r-E.or,goal.f-E.of)>.6&&Math.hypot(goal.r-E.r,goal.f-E.f)>.6)continue;const[dx,dz]=G.at(E.or,E.of),[ux,uz]=G.at(E.ur,E.uf);if(Math.hypot(dx-P.x,dz-P.z)>.7)B.walk(B.g1&&B.g1.x===dx?B.g1:B.g1={x:dx,z:dz},.6);else B.push(ux,uz,false);return}
     if(!B.g1||Math.abs(B.g1.x-x)>.1||Math.abs(B.g1.z-z)>.1)B.g1={x,z};B.walk(B.g1,1.2);return}
   if(!G.room&&U.wants()){B.indoor();return}
   /* nothing that has to be done: to bed */if(G.QUEST&&G.DAY.night&&!G.room&&!U.tale.aim&&(B.lost=(B.lost||0)+1/60)>4){B.lost=0;G.QUEST.to('To bed')}
   if(B.idle)B.idle();else B.rest()},
  /* up to her front door, and in */
  indoor(){const d=B.g2||(B.g2={x:-1.45,z:125.52});if(Math.abs(P.z-125.52)<.35&&P.x<-.9&&P.x>-3.4)B.push(-1,0,false);else B.walk(d,.3,gap(d,P)>4)},
  door(){if(G.up)G.up=0;if(P.y>0||Math.hypot(P.x+2.55,P.z-3.62)>1.4){P.set(-2.55,-1.2,4.6);B.rest();return}B.push(0,-1,false)},
  run(sec,until){for(let i=0;i<sec*60;i++){B.step();G.run(1);if(until&&until())return i/60}return sec}};return 1}
