# plays the beginning like somebody who does what the hints say, and prints what happens. python3 begin_test.py page.html [what ...]
import asyncio,sys,json
import shots2
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={frame,rf_:(x,z)=>[x*RT.x+z*RT.z,x*F.x+z*F.z].map(v=>+v.toFixed(1)),TUTOR,TALK,TOWN,LINES,HUG,MILL,SHADE,WORRY,hero,say,berserk,QUIET,DENS,onScreen,drawPad,drawCombat,gest,evalPad,lull,unrest,vowing,openWin:typeof openWin==='undefined'?null:openWin,F_:F,RT_:RT,get emb(){return emb},get running(){return running},get cx(){return cx},get cy(){return cy},get R(){return T.R},HALL,PORCH,get wh(){return wh},get dg(){return dg},solid,",1)
PLAYER=r"""()=>{const L=[],P=G.P.position,tip=document.getElementById('tip'),box=document.getElementById('shout');let t=0,lt='',ls='';
 const note=(k,v)=>L.push(t.toFixed(1)+' '+k+(v===undefined?'':': '+v));
 window.ME={L,note,get t(){return t},
  /* one picture, the way a phone would do it, and what's on the screen */
  /* dt: with that the page's own loop is used, with pictures that far apart */
  tick(n=1){for(let i=0;i<n;i++){let s=1/60;if(ME.dt){s=typeof ME.dt==='function'?ME.dt():ME.dt;G.frame(ME.now=(ME.now||performance.now())+s*1000)}else{G.run(1);G.drawPad(1/60);G.drawCombat(1/60)}t+=s;const a=tip.classList.contains('gone')?'':tip.textContent,b=box.hidden||box.classList.contains('off')?'':box.textContent;if(a!==lt){lt=a;if(a)note('TIP',a+(G.TUTOR.slow?' [slow '+G.TUTOR.pace.toFixed(2)+']':''))}if(b!==ls){ls=b;if(b)note('SAYS',b)}}},
  until(f,max=30,each){const e=t+max;while(t<e){if(f())return true;if(each)each();ME.tick()}note('GAVE UP',String(f).slice(0,110));return false},
  finger(type,x,y,id=7){document.querySelector('#game').dispatchEvent(new PointerEvent('pointer'+type,{pointerId:id,clientX:x,clientY:y,bubbles:true,cancelable:true,pointerType:'touch',isPrimary:true}))},
  tap(x,y){ME.finger('down',x,y);ME.tick(3);ME.finger('up',x,y);ME.tick()},
  tapOn(o){const p=o.g.position,h=o.k?o.k.h:1.2,[x,y]=G.onScreen(p.x,(p.y||0)+h*.5,p.z);ME.tap(x,y);return[x|0,y|0]},
  swipe(i){const[x,y]=G.wh,[a,b]=[[0,-1],[1,0],[0,1],[-1,0]][i];ME.finger('down',x,y);for(let k=1;k<=5;k++){ME.finger('move',x+a*k*9,y+b*k*9);ME.tick()}ME.finger('up',x+a*45,y+b*45);ME.tick()},
  /* w: -1 goes the other way, from top right to bottom left */
  slash(o,w=1){const p=o.g.position,[x,y]=G.onScreen(p.x,o.k.h*.45,p.z);ME.finger('down',x-60*w,y+44*w);for(let k=1;k<=8;k++){ME.finger('move',x-60*w+15*k*w,y+44*w-11*k*w);ME.tick()}ME.finger('up',x+60*w,y-44*w);ME.tick()},
  circle(o,R=66){const p=o.g.position,[x,y]=G.onScreen(p.x,o.k.h*.45,p.z);ME.finger('down',x,y-R);for(let k=1;k<=26;k++){const a=-1.571+k/26*6.5;ME.finger('move',x+Math.cos(a)*R,y+Math.sin(a)*R);if(k%2)ME.tick()}ME.finger('up',x+Math.cos(4.93)*R,y+Math.sin(4.93)*R);ME.tick()},
  /* the thumb: towards something, that far out. off: lets go */
  thumb(p,d=50){const x=p.x-P.x,z=p.z-P.z,l=Math.hypot(x,z)||1,a=(x*G.RT_.x+z*G.RT_.z)/l,b=-(x*G.F_.x+z*G.F_.z)/l;if(!ME.down){ME.down=true;ME.finger('down',G.cx,G.cy,3)}ME.finger('move',G.cx+a*d,G.cy+b*d,3)},
  off(){if(ME.down){ME.down=false;ME.finger('move',G.cx,G.cy,3);ME.tick(8);const e=performance.now()+170;while(performance.now()<e);ME.finger('up',G.cx,G.cy,3)}},
  flick(a=0){ME.off();ME.finger('down',G.cx,G.cy,4);const t0=performance.now();for(let k=1;k<=4;k++)ME.finger('move',G.cx+Math.cos(a)*k*22,G.cy+Math.sin(a)*k*22,4);ME.finger('up',G.cx+Math.cos(a)*92,G.cy+Math.sin(a)*92,4);ME.tick()},
  /* walks up to something */
  to(p,near=1.6,max=40,d=50){const f=typeof p==='function'?p:()=>p;const r=ME.until(()=>{const q=f();return Math.hypot(q.x-P.x,q.z-P.z)<near},max,()=>ME.thumb(f(),d));ME.off();return r},
  /* everything on the paper has been said, and all the answers are there */
  said(){const b=[...document.getElementById('tpick').children];return b.length?b.every(o=>o.classList.contains('in')):!document.getElementById('tmore').hasAttribute('hidden')},
  /* a tap somewhere next to the paper */
  leave(){const r=document.getElementById('tpaper').getBoundingClientRect(),x=r.left>70?r.left-50:innerWidth/2,y=r.left>70?r.top+40:Math.max(60,r.top-150);ME.finger('down',x,y,9);ME.tick(3);ME.finger('up',x,y,9);ME.tick()},
  /* goes through a talk. pick: answers that start like that, else the first one */
  talk(...pick){if(!ME.until(()=>G.TALK.talks(),14))return;let n=0;while(G.TALK.on()&&n++<60){ME.until(()=>ME.said(),16);note('  '+document.getElementById('twho').textContent,document.getElementById('tsay').textContent);const b=[...document.getElementById('tpick').children];if(b.length){const c=pick.map(q=>b.find(o=>o.textContent.startsWith(q))).find(Boolean)||b[0];note('    ['+b.map(o=>o.textContent).join(' | ')+']',c.textContent);c.click()}else G.TALK.next();ME.tick(2)}},
  part:()=>G.TUTOR.part,
  /* follows the lights to wherever they lead. run: pulls the thumb all the way out */
  walk(max=120,stop,run=true){const e=t+max,D=G.TRAIL.dbg();let k=0,q=null,lx=P.x,lz=P.z,stuck=0;while(t<e){if(!G.TRAIL.mark||stop&&stop()){ME.off();return true}const d=G.TRAIL.dbg();if(k--<=0){k=12;q=d.pieces(d.land,d.steps,d.NR,d.NF,d.cellOf,d.spot,P.x,P.z,40,G.TRAIL.goal);if(Math.hypot(P.x-lx,P.z-lz)<.1)stuck++;else stuck=0;lx=P.x;lz=P.z;if(stuck>12){note('STUCK',G.rf_(P.x,P.z));ME.off();return false}}
    if(!q||q.length<2){ME.tick();continue}let i=1;while(i<q.length-1&&Math.hypot(q[i][0]-P.x,q[i][1]-P.z)<1)i++;ME.thumb({x:q[i][0],z:q[i][1]},run?150:50);ME.tick()}ME.off();note('WALKED TOO LONG');return false},
  /* fights: stands there and casts, and gets out of the red when it's nearly too late */
  fight(max=90,stop){const e=t+max;let n=0;while(t<e){const l=G.demons.filter(d=>d.mad&&!d.stun&&!d.dead);if(stop&&stop())return true;if(G.TUTOR.slow)return'slow';if(!l.length){ME.tick();if(++n>40)return true;continue}n=0;if(G.me.down){note('DOWN');return false}
    const d=G.target&&G.target.mad&&!G.target.stun?G.target:l[0],q=d.g.position,L_=Math.hypot(P.x-q.x,P.z-q.z);if(!G.target)G.target=d;
    const red=G.teles.filter(o=>o.t<o.dur&&o.dur-o.t<.22).some(o=>{const c=o.o.position,x=P.x-c.x,z=P.z-c.z,a=o.o.rotation.y;if(o.kind==='c')return Math.hypot(x,z)<o.w+.4;const u=x*Math.sin(a)+z*Math.cos(a),v=x*Math.cos(a)-z*Math.sin(a);return u>-.5&&u<o.l+.4&&Math.abs(v)<o.w/2+.45});
    if(red&&!G.dg){const a=Math.atan2(P.x-q.x,P.z-q.z)+1.2,x=Math.sin(a),z=Math.cos(a);G.startDodge(x*G.RT_.x+z*G.RT_.z,-(x*G.F_.x+z*G.F_.z))}
    /* nothing gets through from here: somewhere else */
    else if(d.hp!==ME.hp0?(ME.hp0=d.hp,ME.hpt=t,false):t-ME.hpt>5&&t-ME.hpt<6.4){const a=Math.atan2(P.x-q.x,P.z-q.z)+1.5*(Math.floor(t/7)%2?1:-1);ME.thumb({x:P.x+Math.sin(a)*4,z:P.z+Math.cos(a)*4},60);if(t-ME.hpt>6.3)ME.hpt=t}
    else if(L_>9)ME.thumb(q,60);else if(ME.down)ME.off();
    if(!red&&t>=(ME.nc||0)){ME.nc=t+.5;if(G.me.mp>60&&G.me.cd[1]<=0&&!G.TUTOR.no('s1'))G.cast(1);else if(G.me.mp>30)G.cast(0)}ME.tick()}if(max>1)note('FIGHT TOO LONG');return false}};

 /* plays by itself, only by what's on the screen: does what the hint says, listens to whoever talks, follows the farmer or the lights. o: stop(), max, pick (which answer), read, react (seconds), mess(): something silly in between */
 ME.auto=(o={})=>{const e=t+(o.max||400),T=G.TUTOR,$=i=>document.getElementById(i);let h0='',ht=0,said=0,last='',since=t,n=0,ts=0;const tipNow=()=>tip.classList.contains('gone')?'':tip.textContent,D=()=>T.mine[0]&&T.mine[0].d,E=()=>T.crew.farmer;
  while(t<e){if(o.stop&&o.stop())return true;const h=tipNow(),k=T.part+'|'+T.on+'|'+h+'|'+G.MILL.state()+'|'+(G.TRAIL.mark?G.TRAIL.mark.n:'');if(k!==last){last=k;since=t}if(t-since>(o.stuck||75)){ME.off();note('STUCK',k+' at '+G.rf_(P.x,P.z)+' talks '+G.TALK.on()+' holds '+T.holds+' mad '+G.demons.filter(d=>d.mad).length+' tip '+(T.tip&&T.tip.text));return false}
   if(h!==h0){h0=h;ht=t}
   if(o.mess&&o.mess())continue;
   if(G.TALK.talks()){ME.off();const b=[...$('tpick').children];if(ME.said()&&t-ts>(o.read||.5)){ts=t;if(b.length)(o.pick&&b.find(q=>o.pick.test(q.textContent))||b[0]).click();else G.TALK.next()}ME.tick();continue}
   if(G.trip||T.holds||G.me.down>0||G.emb||G.TALK.on()){ME.off();ME.tick();continue}
   /* have a look around, and out of the door again */if(G.room&&T.on){if(G.TRAIL.mark||o.quick)ME.thumb({x:G.HALL.x+(G.HALL.x-P.x)*2,z:G.HALL.z-(Math.abs(P.x-G.HALL.x)<.3?1.5:-.1)},50);else ME.off();ME.tick();continue}
   /* out of the front door */if(G.room){ME.off();if((o.home=(o.home||0)+1)>150){o.home=0;const q=G.at(-88.4,-91.5);G.travel(()=>G.goOut(q[0],q[1],0))}ME.tick();continue}
   const late=t-ht>(o.react||.7),W={up:0,right:1,down:2,left:3};let m;
   if(h==='Drag to walk'||h==='Back to the farmer')ME.thumb(E(),50);
   else if(/^Tap (her|him) to talk/.test(h)){ME.off();if(late){ME.tapOn(T.tip.g.who()[0][0]);ht=t+1}}
   else if(/^Go in and/.test(h))ME.thumb(Math.hypot(P.x-G.PORCH.x,P.z-G.PORCH.z)>.5?G.PORCH:{x:G.PORCH.x-3,z:G.PORCH.z},50);
   else if(/^Pull it/.test(h)){if(late)ME.thumb(E(),150)}
   else if(/^Flick/.test(h)){if(late){ME.flick(.3+n++);ht=t}}
   else if(/^Tap it to lock/.test(h)){ME.off();if(late){ME.tapOn(D());ht=t}}
   else if(m=/^Swipe (\w+)/.exec(h)){if(late){ME.off();ME.swipe(W[m[1]]);ht=t}}
   else if(/^Go closer/.test(h)){const d=G.demons.filter(d=>d.stun&&!d.bye).sort((a,b)=>Math.hypot(a.g.position.x-P.x,a.g.position.z-P.z)-Math.hypot(b.g.position.x-P.x,b.g.position.z-P.z))[0];if(d)ME.thumb(d.g.position,50)}
   else if(/^Slash it off/.test(h)){ME.off();const d=G.demons.filter(d=>d.stun&&!d.bye).sort((a,b)=>Math.hypot(a.g.position.x-P.x,a.g.position.z-P.z)-Math.hypot(b.g.position.x-P.x,b.g.position.z-P.z))[0];if(d&&late){ME.slash(d);ht=t}}
   else if(/^Draw a circle to/.test(h)){ME.off();const d=G.demons.find(d=>d.offer);if(d&&late&&!o.letgo){ME.circle(d);ht=t+2}}
   else if(/^Tap its picture/.test(h)){ME.off();if(late){G.SHADE.btn.click();ht=t+1}}
   else if(G.demons.some(d=>d.mad&&!d.stun&&!d.dead)){ME.fight(.25);continue}
   /* no hint, but this isn't the first time */
   else if(!T.on&&!T.no('smoke')&&(m=G.demons.filter(d=>d.stun&&!d.bye&&Math.hypot(d.g.position.x-P.x,d.g.position.z-P.z)<14)[0])){if(Math.hypot(m.g.position.x-P.x,m.g.position.z-P.z)>3.4)ME.thumb(m.g.position,50);else{ME.off();if(t>(o.rt||0)){o.rt=t+1.5;/* a stroke that starts on the thumbstick is a walk. So it starts on the other side */const[x,y]=G.onScreen(m.g.position.x,m.k.h*.45,m.g.position.z);ME.slash(m,Math.hypot(x-60-G.cx,y+44-G.cy)<G.R*1.4?-1:1)}}}
   else if(!T.on&&!T.no('circle')&&!o.letgo&&(m=G.demons.find(d=>d.offer&&!d.vow&&!G.sv.bound.includes(d.kind)))){ME.off();if(t>(o.rt||0)){o.rt=t+2;ME.circle(m)}}
   else if(T.on&&T.part===7&&E()&&T.no('home')&&(h===''||/^Follow the/.test(h))){if(Math.hypot(E().x-P.x,E().z-P.z)>2.2)ME.thumb(E(),50);else ME.off()}
   else if(T.on&&T.part===3)ME.thumb(E(),150);
   else if(T.on&&T.part===1)ME.thumb(E(),50);
   else if(T.on&&E()&&(T.part===2||T.part===6)){if(E().waits&&E().fear)ME.off();else if(Math.hypot(E().x-P.x,E().z-P.z)>1.6)ME.thumb(E(),T.part===6&&o.run?150:50);else ME.off()}
   else if(G.TRAIL.mark&&!T.on&&!G.demons.some(d=>d.stun||d.offer||d.chore)&&!T.crew.seamstress){if(ME.step_())continue}
   else if(!T.on&&G.MILL.state()===0)ME.ask_(T.no('priest')?'priest':'baker');
   /* right in front of her own door: up to it, and in */
   else if(!T.on&&G.MILL.state()===4&&T.no('home')&&Math.hypot(P.x+2.9,P.z-125.52)<6){if(Math.hypot(P.x+2.9,P.z-125.52)>.5)ME.thumb({x:-2.9,z:125.52},50);else ME.thumb({x:P.x-G.RT_.x*3,z:P.z-G.RT_.z*3},50)}
   else if(!T.on&&G.MILL.state()===1&&spider())ME.thumb(spider().g.position,50);
   else if(!T.on&&G.MILL.state()===3&&!T.crew.seamstress&&!G.demons.some(d=>d.stun||d.offer||d.chore||d.vow)&&t-since>25){const p=G.TOWN.folk.find(p=>p.kind==='seamstress');if(Math.hypot(p.x-P.x,p.z-P.z)>12)G.TRAIL.set(p.x*G.RT_.x+p.z*G.RT_.z,p.x*G.F_.x+p.z*G.F_.z,'the seamstress');else ME.ask_('seamstress')}
   else ME.off();
   ME.tick()}note('AUTO TOO LONG');return false};
 const spider=()=>G.demons.find(d=>d.kind==='spider'&&!d.dead&&d.fear&&!d.stun&&d.g.visible&&d.mind&&d.mind.h.g===G.MILL.home);
 /* walks up to somebody in the village and taps on them */
 let at_=0;ME.ask_=k=>{const p=G.TOWN.folk.find(p=>p.kind===k);if(!p.o||Math.hypot(p.x-P.x,p.z-P.z)>2.7){ME.thumb(p,50);return}ME.off();if(t>at_){at_=t+2;ME.tapOn(p.o)}};
 /* one step along the lights */
 let wq=null,wk=0;ME.step_=()=>{const d=G.TRAIL.dbg();if(wk--<=0||!wq){wk=12;wq=d.pieces(d.land,d.steps,d.NR,d.NF,d.cellOf,d.spot,P.x,P.z,40,G.TRAIL.goal)}if(!wq||wq.length<2)return false;let i=1;while(i<wq.length-1&&Math.hypot(wq[i][0]-P.x,wq[i][1]-P.z)<1)i++;ME.thumb({x:wq[i][0],z:wq[i][1]},150);return false};
 G.TUTOR.begin(+(new URLSearchParams(location.search).get('part')||0));return 1}"""
async def start(pg,part=0):
    await pg.evaluate(PLAYER.replace("+(new URLSearchParams(location.search).get('part')||0)",str(part)))
async def flush(pg,head=''):
    l=await pg.evaluate("()=>ME.L.splice(0)");
    if head:print('==',head)
    for q in l:print('  ',q)
    o=await pg.evaluate("()=>G.TUTOR.oops.splice(0)")
    for q in o:print('   OOPS',q[:900])
