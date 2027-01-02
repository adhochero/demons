/* right-hand gestures: tap a devil to lock on, swipe to cast */
const V=new THREE.Vector3();
function onScreen(x,y,z){V.set(x,y,z).project(cam);return[(V.x+1)/2*cw,(1-V.y)/2*ch]}
const wheel=()=>{const s=getComputedStyle($('safe'));return[cw-(parseFloat(s.paddingRight)||0)-84,ch-(parseFloat(s.paddingBottom)||0)-92]};
let wh=[0,0];
/* While a spell is new, the compass comes to the middle of the screen: bigger, and with only that arrow lit. As soon as she has cast it, it goes back down. i: which arrow, k: how far it has come */
const COMPASS={home:[0,0],k:0,i:-1,on:false,z:1,
  put(){const e=this.k*this.k*(3-2*this.k),[a,b]=this.home,low=cw>ch&&ch<600;let x=cw*.5,y=low?ch-86:Math.min(ch-172,Math.max(ch*.5+112,ch*.655)),z=low?.14:.42;/* on a small screen the thumbstick is in the way: next to it, then */if(!low&&y+91>cy-T.R-6&&x-91<cx+T.R+10){z=.2;y=ch*.72;x=Math.min(cw-82,cx+T.R+87)}this.z=1+z*e;wh=[a+(x-a)*e,b+(y-b)*e];if(this.on&&!low)tipEl.style.setProperty('--y',(y+110).toFixed(0)+'px')},
  show(i){this.on=i>=0;if(this.on)this.i=i;tipEl.classList.toggle('under',this.on);$('pad').classList.toggle('up',this.on);this.put()},
  step(dt){const to=this.on?1:0;if(this.k===to)return;this.k=to?Math.min(1,this.k+dt/.42):Math.max(0,this.k-dt/.5);this.put()}};
const placeWheel=()=>{COMPASS.home=wheel();COMPASS.put()};placeWheel();addEventListener('resize',placeWheel);
const inWheel=(x,y)=>Math.hypot(x-wh[0],y-wh[1])<74*COMPASS.z;
const gest=new Map();
gEl.addEventListener('pointerdown',e=>{if(TALK.talks()||e.pointerId===pad.id)return;const g={x:e.clientX,y:e.clientY,t:when(e),rite:riteAt(e.clientX,e.clientY)};if(g.rite)g.pts=[[g.x,g.y]];gest.set(e.pointerId,g);try{gEl.setPointerCapture(e.pointerId)}catch(q){}e.preventDefault()});
gEl.addEventListener('pointermove',e=>{const g=gest.get(e.pointerId);if(!g||g.done)return;const dx=e.clientX-g.x,dy=e.clientY-g.y;
  /* everywhere the finger has been, also between two pictures, if the phone tells */
  if(g.rite){const L=e.getCoalescedEvents?e.getCoalescedEvents():[],n=L.length-1,all=n>0&&Math.hypot(L[n].clientX-e.clientX,L[n].clientY-e.clientY)<1?L:[e];for(const q of all){const l=g.pts[g.pts.length-1];if(Math.hypot(q.clientX-l[0],q.clientY-l[1])>=3)g.pts.push([q.clientX,q.clientY])}return}
  g.now=[dx,dy];if(g.may){const l=g.pts[g.pts.length-1];if(Math.hypot(e.clientX-l[0],e.clientY-l[1])>=3)g.pts.push([e.clientX,e.clientY]);/* it has stopped halfway, so it was a spell after all */if(when(e)-g.t0>260&&!crosses(g)){const i=g.may.i;g.may=null;g.done=1;cast(i)}return}
  if(Math.hypot(dx,dy)>=T.swipe){const i=Math.abs(dx)>Math.abs(dy)?(dx>0?1:3):(dy>0?2:0),d=cutsAt_(g.x,g.y,dx,dy);/* one of them lies there and can't get up, and the finger is on its way to it: that's a slash, wherever it started */if(d){g.may={d,i};g.t0=when(e);g.pts=[[g.x,g.y],[e.clientX,e.clientY]];return}g.done=1;cast(i)}});
/* is there one lying where this stroke is going. Not more than a hand's width away */
const cutsAt_=(x,y,dx,dy)=>{if(TUTOR.mute)return null;const l=Math.hypot(dx,dy)||1;let b=null,bd=230;for(const d of demons){if(!d.stun||d.bye||d.odd||dist2(d.g.position,P.position)>12)continue;const q=riteSpot(d),u=((q.x-x)*dx+(q.y-y)*dy)/l,v=Math.abs((q.x-x)*dy-(q.y-y)*dx)/l;if(u>-q.R*.4&&u<bd&&v<q.B*1.1){bd=u;b=d}}return b},crosses=g=>misses(g.pts,riteSpot(g.may.d))<=riteSpot(g.may.d).B*1.15;
gEl.addEventListener('pointerup',e=>{const g=gest.get(e.pointerId);gest.delete(e.pointerId);if(g&&g.may){const{d,i}=g.may;if(d.stun&&!d.bye&&crosses(g)){g.rite=d;finishRite(g)}else cast(i);return}if(g&&g.rite&&Math.hypot(e.clientX-g.pts[g.pts.length-1][0],e.clientY-g.pts[g.pts.length-1][1])>=3)g.pts.push([e.clientX,e.clientY]);
  if(g&&g.rite&&g.pts.length>1&&Math.hypot(...span(g.pts))>=24){finishRite(g);return}
  if(!g||g.done||when(e)-g.t>450||DUEL.k>.3&&inWheel(g.x,g.y))return;
  tapAt(e.clientX,e.clientY)});
function tapAt(X,Y){
  if(TUTOR.slow&&TUTOR.tap(X,Y))return;
  let b=null,bd=1e9;for(const d of demons){if(d.dead||d.stun||!d.fear&&!d.mad)continue;const q=tapOn(d,X,Y);if(q<bd){bd=q;b=d}}
  if(b){if(dist2(b.g.position,P.position)>LEASH)say('Too far away to lock on.');else{HUG.stop();target=b===target?null:b;tipEl.classList.add('gone')}}
  else if(!TUTOR.tap(X,Y)&&(room?!JOBS.tap(X,Y)&&!TUTOR.tale.meet(X,Y):!TOWN.tap(X,Y))&&!BAG.tap(X,Y))HUG.tap(X,Y)}
gEl.addEventListener('pointercancel',e=>gest.delete(e.pointerId));
addEventListener('keydown',e=>{const i=['Digit1','Digit2','Digit3','Digit4'].indexOf(e.code);if(i>=0&&!e.repeat)cast(i)});

function icon(i,x,y,s){ctx.beginPath();
  if(i===0){ctx.moveTo(x+s*.25,y-s);ctx.lineTo(x-s*.55,y+s*.15);ctx.lineTo(x,y+s*.15);ctx.lineTo(x-s*.25,y+s);ctx.lineTo(x+s*.55,y-s*.15);ctx.lineTo(x,y-s*.15);ctx.closePath()}
  else if(i===1){for(let k=0;k<16;k++){const a=k/16*6.283,r=k%2?s*.5:s;ctx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}ctx.closePath()}
  else if(i===2){ctx.moveTo(x,y-s);ctx.lineTo(x+s*.8,y-s*.6);ctx.quadraticCurveTo(x+s*.8,y+s*.5,x,y+s);ctx.quadraticCurveTo(x-s*.8,y+s*.5,x-s*.8,y-s*.6);ctx.closePath()}
  else{flake(ctx,x,y,s*1.2);ctx.lineCap='round';ctx.lineWidth=6.2;ctx.stroke();ctx.lineWidth=2.3;ctx.strokeStyle=ctx.fillStyle;ctx.stroke();ctx.lineCap='butt';return}
  ctx.stroke();ctx.fill()}
const pop={cd:[0,0,0,0],t:[0,0,0,0]};
/* everything drawn over the world has a dark plum outline, so it reads on any ground */
const INK='#251b38',TITLE='"Almendra",Fredoka,serif';
try{document.fonts.load('700 20px "Almendra"')}catch(e){}
function words(t,x,y,font,c,w=5){ctx.font=font;ctx.lineJoin='round';ctx.lineWidth=w;ctx.strokeStyle=INK;ctx.strokeText(t,x,y);ctx.fillStyle=c;ctx.fillText(t,x,y)}
/* the bar over a devil is its fear, and nothing else. It has wisps at its end, every hit knocks some of it off, and where it's gone there's nothing. FEAR: its color, and the numbers that come off have the same. Right now: the fill, its light edge */
const FEAR={fill:'#7a50d2',edge:'#c3a5ff',hot:'#9a5cf0',hotEdge:'#e6cdff',num:'#b794ff'};
function fearBar(x,y,w,k,d,on){const L=x-w/2,E=L+w*k,c=d.rage?FEAR.hot:FEAR.fill,rim=d.rage?FEAR.hotEdge:on?FEAR.edge:'#a486e6',line=(q,s,a,b,v=y)=>{ctx.lineWidth=q;ctx.strokeStyle=s;ctx.beginPath();ctx.moveTo(a,v);ctx.lineTo(b,v);ctx.stroke()};ctx.lineCap=ctx.lineJoin='round';
  /* empty, with a thin edge */
  line(13,INK,L,L+w);line(8.4,'#55447a',L,L+w);line(6.6,'#1b1230',L,L+w);if(k<=.005){ctx.lineCap='butt';return}
  /* the wisps, out of the end of it */
  const t=now2*(d.rage?2.1:1.3)+d.home.x;for(let i=0;i<3;i++){const b=Math.max(L,E-.5-i*6),u=Math.sin(t*(1.5+i*.35)+i*2.3),v=Math.cos(t*(1.1+i*.3)+i*1.9),h=(12-i*2.6)*(.86+.14*v)*Math.min(1,k*6),s=2.6+u*2.4,o=u*1.6;
    ctx.beginPath();ctx.moveTo(b-4,y);ctx.bezierCurveTo(b-5-o,y-h*.45,b-1+o*1.4,y-h*.62,b+s*.2,y-h*.86);ctx.quadraticCurveTo(b+s*.5,y-h*1.08,b+s*1.5,y-h*1.16);ctx.bezierCurveTo(b+s*1.3,y-h*.95,b+s+1.6+o,y-h*.72,b+2.6+o*.6,y-h*.46);ctx.quadraticCurveTo(b+2.6,y-h*.2,b+4,y);ctx.closePath();
    ctx.lineWidth=3.6;ctx.strokeStyle=INK;ctx.stroke();ctx.fillStyle=c;ctx.fill();ctx.lineWidth=1;ctx.strokeStyle=rim;ctx.globalAlpha=.75;ctx.stroke();ctx.globalAlpha=1}
  line(7.2,c,L,E);ctx.globalAlpha=.9;line(1.7,rim,L,Math.max(L,E-1),y-2);ctx.globalAlpha=1;ctx.lineCap='butt'}
function twinkle(x,y,s,c){ctx.beginPath();for(let k=0;k<8;k++){const a=k/8*6.283,r=k%2?s*.42:s;ctx.lineTo(x+Math.sin(a)*r,y-Math.cos(a)*r)}ctx.closePath();ctx.lineJoin='round';ctx.lineWidth=4;ctx.strokeStyle=INK;ctx.stroke();ctx.fillStyle=c;ctx.fill()}
function drawCombat(dt){
  ctx.setTransform(dpr,0,0,dpr,0,0);/* the thumbstick steps back while the compass is in the middle */if(COMPASS.k>0){ctx.save();ctx.globalCompositeOperation='destination-out';ctx.globalAlpha=.8*COMPASS.k;ctx.beginPath();ctx.arc(cx,cy,T.R*2.5,0,6.3);ctx.fill();ctx.restore()}ctx.textAlign='center';ctx.textBaseline='middle';
  if(me.hit>0){const g=ctx.createRadialGradient(cw/2,ch/2,Math.min(cw,ch)*.35,cw/2,ch/2,Math.max(cw,ch)*.65);g.addColorStop(0,'rgba(255,40,80,0)');g.addColorStop(1,`rgba(255,40,80,${me.hit*.5})`);ctx.fillStyle=g;ctx.fillRect(0,0,cw,ch)}
  for(const d of demons){if(d.god||d.dead||d.stun&&!(d.cry>0)||(!d.mad&&!d.stun&&d!==target))continue;const p=d.g.position,[x,y]=onScreen(p.x,d.k.h+.35,p.z),w=d.kind==='boss'?80:56;
    fearBar(x,y,w,Math.max(0,d.hp/d.max),d,d===target);if(!d.rage&&!d.stun&&d.fear&&!d.easy&&T.rage>0){ctx.fillStyle='#c9aeff';ctx.fillRect(x-w/2+w*T.rage-.8,y-3.2,1.6,6.4)}if(d===target)words(d.k.n,x,y-24,'700 19px '+TITLE,'#fff1d9')}
  SEES.draw();
  for(let i=floats.length;i--;){const f=floats[i];f.t+=dt;if(f.t>.9){floats.splice(i,1);continue}const[x,y]=onScreen(f.x,f.y,f.z);ctx.globalAlpha=Math.min(1,(1-f.t/.9)*1.6);words(f.txt,x+(f.ox||0)+f.t*(f.vx||0),y+(f.oy||0)-f.t*34,'600 18px Fredoka,sans-serif',f.c)}
  ctx.globalAlpha=1;WILD.draw(dt);TALK.draw(dt);SWEAT.draw();
  const[wx,wy]=wh,K=DUEL.show(dt),away=COMPASS.k;if(K>0){
  /* swipe compass: a guide, not buttons. Arrows fill outward as a spell comes back; the one you swipe lights up */
  const glow=ctx.createRadialGradient(wx,wy,0,wx,wy,86);glow.addColorStop(0,'rgba(44,28,66,.78)');glow.addColorStop(.6,'rgba(44,28,66,.5)');glow.addColorStop(1,'rgba(44,28,66,0)');ctx.translate(0,TUTOR.sunk*(1-away));{const z=(.86+.14*(1-(1-K)**3))*COMPASS.z;ctx.translate(wx,wy);ctx.scale(z,z);ctx.translate(-wx,-wy)}ctx.globalAlpha=K;if(!TUTOR.no('s0')||away>0){if(TUTOR.no('s0'))ctx.globalAlpha=K*away;ctx.fillStyle=glow;ctx.fillRect(wx-86,wy-86,172,172)}
  let aim=-1;for(const g of gest.values())if(!g.rite&&!g.done&&g.now){const[dx,dy]=g.now;if(Math.hypot(dx,dy)>7)aim=Math.abs(dx)>Math.abs(dy)?(dx>0?1:3):(dy>0?2:0)}
  const shut=!!SEES.who,K_=K;
  for(let i=0;i<4;i++){if(TUTOR.no('s'+i))continue;const K=K_*(i===COMPASS.i?1:1-.72*away),cd=me.cd[i],ok=cd<=0,full=1-Math.min(1,cd/T['k'+i]);
    if(cd>pop.cd[i]+.05)pop.t[i]=1;pop.cd[i]=cd;pop.t[i]=Math.max(0,pop.t[i]-dt*3.5);
    const p=pop.t[i],out=p*12+(aim===i?5:0),r0=11+out,r1=36+out,c=me.bad[i]>0?'#ff5a78':shut?'#a79bb8':SP[i].c;
    ctx.save();ctx.translate(wx,wy);ctx.rotate(i*Math.PI/2);
    const arrow=()=>{ctx.beginPath();ctx.moveTo(0,-r0);ctx.lineTo(-2.2,-r1+9);ctx.lineTo(-7,-r1+10);ctx.lineTo(0,-r1);ctx.lineTo(7,-r1+10);ctx.lineTo(2.2,-r1+9);ctx.closePath()};
    ctx.lineJoin='round';ctx.lineWidth=4.5;ctx.strokeStyle=INK;ctx.globalAlpha=.85*K;arrow();ctx.stroke();ctx.fillStyle=c;ctx.globalAlpha=.28*K;ctx.fill();
    ctx.beginPath();ctx.rect(-10,-r0-(r1-r0)*full,20,(r1-r0)*full);ctx.clip();ctx.globalAlpha=(me.bad[i]>0?1:shut?.16:p>0||aim===i?1:ok?.92:.4)*K;arrow();ctx.fill();ctx.restore();
    const a=-Math.PI/2+i*Math.PI/2,x=wx+Math.cos(a)*(52+out),y=wy+Math.sin(a)*(52+out);
    ctx.fillStyle=c;if(cd>=1&&!shut){ctx.globalAlpha=.95*K;words(Math.ceil(cd),x,y+1,'600 16px Fredoka,sans-serif',c,4.5)}else{ctx.globalAlpha=(me.bad[i]>0?1:shut?.34:ok||p>0?1:.42)*K;ctx.lineJoin='round';ctx.lineWidth=4.5;ctx.strokeStyle=INK;icon(i,x,y,8.5+p*2)}
    ctx.globalAlpha=K}
  if(shut)SEES.eye(wx,wy,1.05,K);else if(!TUTOR.no('s0')){ctx.fillStyle='rgba(255,241,217,.7)';ctx.beginPath();ctx.arc(wx,wy,2.5,0,6.284);ctx.fill()}ctx.globalAlpha=1;ctx.setTransform(dpr,0,0,dpr,0,0)}
  $('hp').style.width=me.hp+'%';$('sp').style.width=st.v+'%';$('sp').parentNode.className=(st.v<=0?'out':'')+(stag.bar>0?' puffed':'');petHud(dt);LOW.draw();TUTOR.draw(dt);
}

/* ---------- pad drawing ---------- */
function step(s,t,k,c,dt){s.v+=(k*(t-s.p)-c*s.v)*dt;s.p+=s.v*dt}
function drawPad(dt){
  const R=T.R,kr=R*.42,d=Math.hypot(pad.x,pad.y),ang=pad.ang;
  let tl=0,tsq=1,trim=0;
  if(pad.id!==null){
    if(pad.mode==='sprint')tl=Math.min(Math.max(d,R+kr*.75),R+kr+10);
    else if(d>R){const e=1-(1-pad.ten)**2;tl=R+T.give*e;tsq=1-.38*pad.ten;trim=T.give*1.2*e}
    else tl=d;
  }
  const tkx=Math.cos(ang)*tl,tky=Math.sin(ang)*tl;
  for(let n=Math.ceil(dt/(1/240)),h=dt/n,i=0;i<n;i++){step(kX,tkx,1100,40,h);step(kY,tky,1100,40,h);step(rimS,trim,650,12,h);step(sqS,tsq,900,18,h)}
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,cw,ch);
  if(TUTOR.no('stick'))return;ctx.translate(0,TUTOR.sunk);
  const on=pad.id!==null,fast=pad.mode==='sprint'&&on,t=fast?1:pad.ten,A=on?1:.88;
  /* the whole pad bulges where you push */
  const rim=q=>{ctx.beginPath();for(let i=0;i<72;i++){const a=i/72*Math.PI*2;let da=a-ang;da=Math.atan2(Math.sin(da),Math.cos(da));const r=R+q+rimS.p*Math.exp(-(da*da)/(2*.5*.5));ctx.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r)}ctx.closePath()};
  ctx.globalAlpha=A;rim(0);ctx.fillStyle='rgba(68,52,97,.66)';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=8+pad.ten*2;ctx.stroke();
  ctx.globalAlpha=A*(fast?.6:1);ctx.strokeStyle=`rgb(${190+65*t|0},${170+12*t|0},${240-155*t|0})`;ctx.lineWidth=3.5+pad.ten*2;ctx.stroke();
    if(pad.rip>0){pad.rip-=dt/.35;if(pad.rip>0){ctx.globalAlpha=1;ctx.beginPath();ctx.arc(cx,cy,R+(1-pad.rip)*R*.75,0,Math.PI*2);ctx.strokeStyle=`rgba(255,182,85,${pad.rip})`;ctx.lineWidth=5*pad.rip;ctx.stroke()}}
  /* the knob */
  const ka=Math.atan2(kY.p,kX.p),sq=sqS.p;
  ctx.save();ctx.translate(cx+kX.p,cy+kY.p);ctx.globalAlpha=A*.4;ctx.fillStyle='#1d142c';ctx.beginPath();ctx.arc(0,4,kr+2,0,Math.PI*2);ctx.fill();
  ctx.globalAlpha=A;ctx.rotate(ka);ctx.scale(sq,1+(1-sq)*.6);ctx.rotate(-ka);
  ctx.beginPath();ctx.arc(0,0,kr,0,Math.PI*2);ctx.fillStyle=fast?'#ffb655':'#fbe8c8';ctx.fill();ctx.lineWidth=2.5;ctx.strokeStyle=INK;ctx.stroke();
  ctx.beginPath();ctx.arc(0,0,kr*.70,0,Math.PI*2);ctx.fillStyle=fast?'#ffc678':'#fff5e0';ctx.fill();
  ctx.restore();ctx.globalAlpha=1;ctx.lineCap='butt';
}

/* ---------- tuning panel ---------- */
const S=[['R','Stick size',44,96,1,'px'],['pop','Pop-through distance',12,200,1,'px'],['give','Rim give',0,30,1,'px'],['walk','Walk speed',1,5,.1,'m/s'],['sprint','Sprint speed',3,10,.1,'m/s'],['flick','Flick speed needed to dodge',.2,2.5,.1,'px/ms'],['far','Flick distance needed to dodge',10,100,1,'px'],['dodge','Dodge distance',1.5,6,.1,'m'],
  ['Stamina'],['drain','Sprint drain',2,50,1,'per s'],['dcost','Dodge cost',0,60,1,''],['rwait','Wait once it has run out',0,5,.1,'s'],['rest','Refill walking or still',4,60,1,'per s'],['tired','Winded run speed',3,6,.1,'m/s'],['wroll','Winded dodge (0 = none)',0,100,5,'%'],['wstag','Winded stumble',0,1.5,.1,'s'],
  ['Fight'],['tele','Enemy warning time',.5,2,.1,'×'],['edmg','Enemy damage',0,2,.1,'×'],['last','The last third of your health lasts',1,4,.25,'×'],['cut','Enemy cut-off speed',0,2,.1,'×'],['ehp','Devil health',.3,3,.1,'×'],['crowd','Health each, three at once',.2,1,.05,'×'],['back','Cooldowns shorter when one of several goes down',0,12,1,'s'],['gift','Cooldowns shorter when Death goes wild',0,12,1,'s'],['cheer','Cooldowns shorter when somebody calls out to her',0,12,1,'s'],['aim','How often they aim ahead of you',0,1,.1,''],['rage','Go wild when worn down to',0,.9,.1,''],['ccd','Companion cooldown',.2,2,.1,'×'],['swipe','Swipe length to cast',14,70,1,'px'],
  ['Her job'],['people','People who need her in one day',1,5,1,''],['linger','How long somebody waits at your door',20,300,10,'s'],
  ['Bolt (swipe up)'],['k0','Cooldown',.2,5,.1,'s'],['d0','Damage',2,40,1,''],
  ['Blast (swipe right)'],['k1','Cooldown',1,20,.5,'s'],['d1','Damage',10,120,1,''],
  ['Frost (swipe left)'],['k3','Cooldown',1,20,.5,'s'],
  ['Ward (swipe down)'],['k2','Cooldown',1,20,.5,'s']];
$('sl').innerHTML=S.map(([k,l,a,b,s])=>!l?`<h3>${k}</h3>`:`<label for="t-${k}"><span>${l}</span><output id="o-${k}"></output></label><input type="range" id="t-${k}" min="${a}" max="${b}" step="${s}">`).join('');
const SL=S.filter(q=>q[1]);
function syncUI(){for(const [k,,,,s,u] of SL){$('t-'+k).value=T[k];$('o-'+k).textContent=(s<1?(+T[k]).toFixed(1):T[k])+' '+u}}
syncUI();
for(const [k] of SL)$('t-'+k).addEventListener('input',e=>{T[k]=+e.target.value;syncUI();save();if(k==='R'||k==='pop')layout()});
const panel=$('panel'),gear=$('gear');
const showPanel=v=>{panel.hidden=!v;gear.setAttribute('aria-expanded',v)};
gear.addEventListener('click',()=>{openWin(null);showPanel(panel.hidden)});
/* out of the way for now: add ?tune to the address to get it back */
gear.hidden=!/[?&#]tune\b/.test(location.search+location.hash);
$('done').addEventListener('click',()=>showPanel(false));
$('reset').addEventListener('click',()=>{Object.assign(T,D);syncUI();save();layout()});

/* ---------- bind, exorcise, companion ---------- */
/* each companion has one move it does by itself, then waits out a cooldown */
const PERK={imp:{n:'Pounce',cd:5,soot:2,d:'Leaps at the devil you’re fighting',l:'Ate a shoe. Very proud of it.',f:'Catches the fear of what’s behind you.'},
  brute:{n:'Guard',cd:12,soot:3,d:'Jumps in front and takes a hit for you',l:'Gives very tight hugs. Breathe in before.',f:'Catches the fear of being too strong.'},
  hexer:{n:'Hex bolt',cd:8,soot:3,d:'Hurts and slows the devil you’re fighting',l:'Nobody’s ever laughed with it before.',f:'Catches the fear of being laughed at.'},
  boss:{n:'Grave slam',cd:12,soot:10,d:'Slams everything around your target',l:'The gentlest of them all. Nobody ever stays long enough to find out.',f:'Catches the fear of dying.'},
  fire:{n:'Kindle',cd:10,soot:3,d:'Sets the devil you’re fighting on fire',l:'It only wants to keep somebody warm.',f:'Catches the fear of burning everything down.'},
  dark:{n:'Tuck in',cd:25,soot:4,d:'Heals you a little when you’re hurt',l:'It only wants to tuck somebody in.',f:'Catches the fear of the dark.'},
  snake:{n:'Venom',cd:10,soot:3,d:'Its bite makes everything hurt that devil more',l:'Always cold. I owe it an apology for the pepper.',f:'Catches the fear of what hides in the grass.'},
  spider:{n:'Web',cd:14,soot:4,d:'Sticks the devil you’re fighting to the spot',l:'Can’t look at a hole without sewing it up.',f:'Catches the fear of being watched.'},
  knife:{n:'Extra cut',cd:4,soot:3,d:'Adds a cut when your spell hits',l:'Very polite. Nothing up its sleeves. I’ve checked.',f:'Catches the fear of being lied to.'},
  storm:{n:'Jolt',cd:12,soot:3,d:'Stuns the devil you’re fighting in the middle of its attack',l:'Thinks it’s a sheep. So do the sheep.',f:'Catches the fear of thunder.'}};
PERK.fallen={n:'',cd:9,soot:9,d:'',l:''};
PERK.cherub={n:'Mercy',cd:90,soot:3,d:'Catches you when you’d go down',l:'It doesn’t know what it was. I won’t tell it.',f:'Made out of one man’s fear.',more:'It also sees who still needs you. That’s on your map now.'};
