/* somebody who plays the story, for testing: walks where the lights lead, fights, picks, throws things in the pot and stirs, talks. god: can't go down */
()=>{const RF=p=>{const R=G.at(1,0),F=G.at(0,1);return[p.x*R[0]+p.z*R[1],p.x*F[0]+p.z*F[1]]},P=G.P.position,W=G.THREE?0:0,gap=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 const B=G.bot={god:true,log:[],t:0,wait:0,speed:'run',pick:0,stuck:0,last:null,said:new Set(),talk:0,slow:0,answers:null,free:null,asked:{},
  push(x,z,run=true){/* the thumb, towards this direction in the world */const R=G.at(1,0),F=G.at(0,1),l=Math.hypot(x,z)||1,r=(x*R[0]+z*R[1])/l,f=(x*F[0]+z*F[1])/l,k=run&&G.st.v>2?G.T.R+G.T.pop+14:G.T.R*.98;G.pad.id=9;G.pad.x=r*k;G.pad.y=-f*k;const d=Math.hypot(G.pad.x,G.pad.y);G.pad.ang=Math.atan2(G.pad.y,G.pad.x);G.pad.mode=run&&d>G.T.R+G.T.pop&&!G.TUTOR.no('run')?'sprint':'walk'},
  rest(){if(G.pad.id===9){G.pad.id=null;G.pad.mode='walk';G.pad.x=G.pad.y=0}},
  note(t){if(t&&!B.said.has(t)){B.said.add(t);B.log.push([+B.t.toFixed(1),t])}},
  step(){const dt=1/60;B.t+=dt;const T=G.TALK,tip=document.getElementById('tip'),sh=document.getElementById('shout');
   if(!tip.classList.contains('gone'))B.note(tip.textContent);if(!sh.hidden&&!sh.classList.contains('off'))B.note('« '+sh.textContent+' »');
   if(B.god){G.me.hp=Math.max(G.me.hp,60);}
   if(T.talks()){B.rest();const say=document.getElementById('tsay').textContent,who=document.getElementById('twho').textContent;B.note(who+': '+say);if((B.talk-=dt)<=0){/* nobody opens their mouth and says nothing */if(!say)B.log.push([+B.t.toFixed(1),'EMPTY line, '+who]);const o=[...document.querySelectorAll('#tpick button.in')];if(o.length){const i=B.answers?B.answers(o.map(q=>q.textContent)):0;B.note('   > '+o[i||0].textContent);o[i||0].click()}else T.next();B.talk=.25}return}
   if(T.on()){B.rest();return}
   if(!document.getElementById('chart').hidden||!document.getElementById('book').hidden){if((B.wait-=dt)<=0){document.getElementById('dim').click();B.wait=.6}return}
   if(G.BAG.open){if((B.wait-=dt)<=0){const g=/* what somebody is waiting for comes first */G.BAG.open==='brews'?document.querySelector('#pack .ln'):G.BAG.open==='bag'&&G.JOBS&&G.JOBS.unread().length?document.querySelector('#pack .bk'):document.querySelector('#pack .go:not([disabled])')||document.querySelector('#pack .x');g.click();B.wait=.6}return}
   /* somebody needs something she has to look up first */
   if(G.JOBS&&G.JOBS.unread().length&&!G.JOBS.s.guest&&!T.on()&&!G.room&&!G.unrest()&&(B.lk=(B.lk||0)+dt)>1.5){B.lk=0;document.getElementById('bagb').click();B.wait=.5;return}
   const q=G.BAG.cooking;if(q){if(q.ph==='toss'){if((B.wait-=dt)<=0){const e=document.querySelector('#cook .tray button:not(.gone)');if(e)e.click();B.wait=.4}}else if(q.ph==='stir'&&q.c){B.a=(B.a||0)+.35;const e=document.getElementById('cook'),x=q.c[0]+Math.cos(B.a)*q.R,y=q.c[1]+Math.sin(B.a)*q.R;e.dispatchEvent(new PointerEvent(B.dn?'pointermove':'pointerdown',{clientX:x,clientY:y,pointerId:5,bubbles:true}));B.dn=1}else B.dn=0;return}
   if(G.TUTOR.holds||G.trip||G.me.down||G.TUTOR.tale.path){B.rest();return}
   const g=G.TUTOR.tip&&G.TUTOR.tip.g;if(g&&g.who){if((B.wait-=dt)<=0){const l=g.who();if(l.length)l[0][1]();B.wait=.5}B.rest();return}
   {const t=tip.classList.contains('gone')?'':tip.textContent;if(/Swipe right/.test(t)){G.cast(1)}else if(/Swipe down/.test(t)){G.cast(2)}else if(/Swipe left/.test(t)){G.cast(3)}else if(/Swipe up/.test(t)){G.cast(0)}}
   if(!tip.classList.contains('gone')&&/Go after it/.test(tip.textContent)){const[x,z]=G.at(146.9,258);B.push(x-P.x,z-P.z,false);return}
   /* somebody to fight, or to slash */
   const foes=G.demons.filter(d=>d.mad&&!d.dead&&!d.stun),down=G.demons.filter(d=>d.stun&&!d.odd&&gap(d.g.position,P)<9);
   if(foes.length){const d=foes.sort((a,b)=>gap(a.g.position,P)-gap(b.g.position,P))[0],p=d.g.position,l=gap(p,P);G.target=d;const hot=G.teles.find(t=>{const c=t.o.position,x=P.x-c.x,z=P.z-c.z,a=t.o.rotation.y;if(t.kind==='c')return Math.hypot(x,z)<t.w+.4;if(t.kind==='o')return Math.hypot(x,z)<t.w+.3&&Math.hypot(x,z)>t.l-.3;const u=x*Math.sin(a)+z*Math.cos(a),v=x*Math.cos(a)-z*Math.sin(a);return u>-.3&&u<t.l+.3&&Math.abs(v)<t.w/2+.4});
     const tw=(p.x-P.x)/l,tz=(p.z-P.z)/l;if(hot)B.push(-tz,tw);else if(l>7)B.push(tw,tz);else if(l<3.4)B.push(-tw+tz*.4,-tz-tw*.4,false);else B.rest();
     if((B.wait-=dt)<=0&&!G.dg&&G.me.cast<=0){B.wait=.18;if(!G.TUTOR.no('s1')&&G.me.cd[1]<=0&&l<10&&!hot)G.cast(1);else if(!G.TUTOR.no('s3')&&G.me.cd[3]<=0&&l<10)G.cast(3);else if(!G.TUTOR.no('s0')&&G.me.cd[0]<=0&&l<10.5)G.cast(0)}return}
   if(down.length&&!G.TUTOR.mute){const d=down[0],l=gap(d.g.position,P);if(l>4)B.push(d.g.position.x-P.x,d.g.position.z-P.z,false);else B.rest();if((B.slow+=dt)>1.2&&l<7){B.slow=0;G.choose(false)}return}B.slow=0;
   const of=G.demons.find(d=>d.offer&&!d.vow&&gap(d.g.position,P)<8);if(of&&B.take){B.rest();if((B.slow2=(B.slow2||0)+dt)>1){B.slow2=0;G.choose(true)}return}if(of&&!B.take){B.offers=(B.offers||0)+dt}
   if(G.emb){B.rest();return}
   if(G.BAG.going){B.rest();return}
   if(B.free&&B.free())return;
   /* picking */
   if(!G.room){const n=(G.BAG.round||G.BAG.nodes).filter(n=>(n.b!==null)&&!n.gone&&G.BAG.wants(n.k)&&Math.hypot(n.x-P.x,n.z-P.z)<9&&(!G.TRAIL.around||G.TRAIL.around(P.x,P.z,n.x,n.z))).sort((a,b)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(b.x-P.x,b.z-P.z))[0];if(n&&(B.pick-=dt)<=0){B.pick=.6;const[x,y]=G.onScreen(n.x,n.y+n.top*.6,n.z);B.rest();G.BAG.tap(x,y);return}
     if(n){B.rest();return}}
   /* at home: over to whatever she wants */
   if(G.room&&!G.NAVE.in){const w=G.TUTOR.wants();if(w){const s=G.BAG.SPOTS[w];if(Math.hypot(P.x-s.x,P.z-s.z)>.5||Math.abs(P.y-1.5)>.4){P.set(s.x,1.5,s.z)}B.rest();if((B.wait-=dt)<=0){B.wait=.8;if(!G.BAG.use.hidden)G.BAG.use.click()}return}
     const go=G.TUTOR.tale.aim;if(!go||/pot|place|home/.test(go[2])){/* out again, to look for something, or for somebody who is waiting. Otherwise she stays at home for a while */const j=G.JOBS&&!go&&!G.JOBS.s.guest&&(G.TRAIL.mark||G.BAG.active().length||G.JOBS.ready().some(j=>!j.door));if(!j||G.JOBS.ready().some(j=>j.door)){B.rest();return}}
     /* out of the door */if(G.up)G.up=0;if(P.y>0||Math.hypot(P.x+2.55,P.z-3.62)>1.4){P.set(-2.55,-1.2,4.6);B.rest();return}B.push(0,-1,false);return}
   if(G.NAVE.in){const m=G.TRAIL.mark,want=G.TUTOR.tale.aim;if(want&&!/church/.test(want[2])||!want&&m&&!G.TUTOR.tale.acts){if(P.z<5.6){P.set(.4,1.5,6.0)}B.push(0,1,false)}else B.rest();return}
   /* people who have something to say */
   if(G.JOBS)for(const p of G.TOWN.folk)if(G.JOBS.sign(p)==='cure'&&p.o&&p.o.g.visible&&gap(p,P)<9&&!G.TUTOR.tale.sign(p)&&!((B.no=B.no||{})[p.kind]>B.t)){/* they've got something else on their mind right now: another time */if(gap(p,P)>2.2){/* round whatever is in between */if((B.pq=(B.pq||0)-dt)<=0||!B.way_){B.pq=2.5;B.way_=G.TRAIL.way(P.x,P.z,...RF(p))||[{x:p.x,z:p.z}]}while(B.way_.length>1&&gap(B.way_[0],P)<1)B.way_.shift();B.push(B.way_[0].x-P.x,B.way_[0].z-P.z,false)}else{B.rest();if((B.wait-=dt)<=0){B.wait=.7;const n=(B.asks=B.asks||{})[p.kind]=(B.asks[p.kind]||0)+1;if(n>5){B.asks[p.kind]=0;B.no[p.kind]=B.t+90}T.forget(p);T.ask(p)}}return}
   for(const p of G.TOWN.folk){const own=G.TUTOR.tale.sign(p),k=p.kind+G.MILL.state();if((own||G.sv.ch>5&&(p.kind==='seamstress'||p.kind==='baker')&&G.LINES.about(p)&&(B.asked[k]||0)<9)&&p.o&&p.o.g.visible&&gap(p,P)<6){if(gap(p,P)>2.3&&!T.on()){/* round whatever is in between */if((B.pq=(B.pq||0)-dt)<=0||!B.way_){B.pq=2.5;B.way_=G.TRAIL.way(P.x,P.z,...RF(p))||[{x:p.x,z:p.z}]}while(B.way_.length>1&&gap(B.way_[0],P)<1)B.way_.shift();B.near_=(B.near_||0)+dt;if(B.near_<6){B.push(B.way_[0].x-P.x,B.way_[0].z-P.z,false);return}if(B.near_>12)B.near_=0}if((B.wait-=dt)<=0){B.wait=.7;if(T.ask(p)&&!own)B.asked[k]=(B.asked[k]||0)+1}B.rest();return}}
   /* follow the farmer, walk to the door */
   const F_=G.TUTOR.crew.farmer;if(F_&&F_.road!==null&&F_.road!==undefined&&gap(F_,P)>1.2){const q=G.TUTOR.on_(G.TUTOR.me.s+1.8),far=G.TUTOR.me.d>2.5?G.TUTOR.on_(G.TUTOR.me.s):q;B.push(far.x-P.x,far.z-P.z,gap(F_,P)>5);return}
   /* he wants to show her something, she only has to keep up */
   {const W=G.TUTOR.crew.woodcutter,d=k=>G.sv.did.includes(k);if(W&&d('sled')&&!d('wood')&&!G.TRAIL.mark&&!G.room){if(gap(W,P)>2.6)B.push(W.x-P.x,W.z-P.z,gap(W,P)>6);else B.rest();return}}
   /* where the lights lead */
   const m=G.TRAIL.mark,goal=G.TRAIL.goal;if(m&&goal){const x=goal[0]-P.x,z=goal[1]-P.z,l=Math.hypot(x,z);const D=G.TRAIL.dbg();if((B.pt=(B.pt||0)-dt)<=0||!B.path){B.pt=.35;const q=D.pieces(D.land,D.steps,D.NR,D.NF,D.cellOf,D.spot,P.x,P.z,26,goal);B.path=q&&q.length>1?q[1]:goal}
     const a=B.path||goal;B.push(a[0]-P.x,a[1]-P.z);if(!B.last||gap(B.last,P)>.6){B.last={x:P.x,z:P.z};B.stuck=0}else if((B.stuck+=dt)>2.5){B.stuck=0;B.log.push([+B.t.toFixed(1),'STUCK at '+RF(P).map(v=>v.toFixed(1))+' on the way to '+m.n]);const[c]=G.at(0,0);const[sx,sz]=[a[0],a[1]];P.x+=(sx-P.x)*.6;P.z+=(sz-P.z)*.6}return}
   /* into the church, home: right up to the door and on */
   const w=G.TUTOR.tale.aim;if(w){const[x,z]=G.at(w[0],w[1]);/* she was somewhere else in between: back on the way, and not straight through the river */if(!G.TRAIL.mark&&Math.hypot(x-P.x,z-P.z)>20&&(B.re=(B.re||0)+dt)>4){B.re=0;G.TUTOR.tale.goes_();return}if(/church/.test(w[2])){const D=G.NAVE.DOOR,[dx,dz]=G.at(D.r,D.f),[ux,uz]=G.at(D.ur,D.uf);if(Math.hypot(dx-P.x,dz-P.z)>.8)B.push(dx-P.x,dz-P.z,false);else B.push(ux,uz,false);return}
     if(/pot|place|home/.test(w[2])){if(Math.hypot(P.x+2.9,P.z-125.52)>.75)B.push(-2.9-P.x,125.52-P.z,false);else B.push(-1,0,false);return}
     if(Math.hypot(x-P.x,z-P.z)>1.2){B.push(x-P.x,z-P.z,false);return}}
   /* home with what she has found, or into the village when nobody has asked for anything */
   if(G.JOBS&&(G.sv.ch===6||G.sv.ch===8||G.sv.ch===12)&&!m&&!w){const home=G.BAG.next()||G.JOBS.ready().some(j=>j.door);if(home){if(Math.hypot(P.x+2.9,P.z-125.52)<9){if(Math.hypot(P.x+2.9,P.z-125.52)>.75)B.push(-2.9-P.x,125.52-P.z,false);else B.push(-1,0,false);return}}
     else if(!(G.sv.did.includes('showAsk')&&!G.sv.did.includes('laughed'))&&(B.idl=(B.idl||0)+dt)>4&&!Object.values(G.TUTOR.crew).some(p=>!p.off)){B.idl=0;if(Math.hypot(...RF(P))>12)G.TRAIL.set(0,-7,'the village')}}
   if(g&&g===undefined)return;
   if(B.idle)B.idle();else B.rest()},
  run(sec,until){for(let i=0;i<sec*60;i++){B.step();G.run(1);if(until&&until())return i/60}return sec}};return 1}
