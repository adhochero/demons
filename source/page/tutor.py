# how it begins, what you learn later, the hunter, and that nobody may see your familiar.
# wild/tutor.js has how it goes, wild/hunter.js and wild/burn.js the hunter and what happens to the devils he gets, wild/shade.js your shadow, wild/props.js the boat and what else is needed,
# ui/tutor.css and ui/tutor.html what is said in passing, the hand that shows how, and the button that calls your familiar
# ---- who takes part, and with what
r("  const WHO={\n    /* THE BAKER.","  const WHO={\n"+rdw('hunter.js')+"    /* THE BAKER.")
r("/* FANGS. A round, eager little thing",rdw('props.js')+"/* FANGS. A round, eager little thing")
r("folk:FOLK.make,","folk:FOLK.make,prop:PROP,")
r("/* right-hand gestures: tap a devil to lock on, swipe to cast */",rdw('burn.js')+rdw('shade.js')+rdw('tutor.js')+"\n/* right-hand gestures: tap a devil to lock on, swipe to cast */")
c,a,b=re.split('<!--ON TOP-->\n|<!--AFTER-->\n',rdu('tutor.html'))
r('<div id="dim"></div>\n','<style>\n'+rdu('tutor.css')+'</style>\n'+a+'<div id="dim"></div>\n')
r('<style>\n#panel{position:fixed;',b+'<style>\n#panel{position:fixed;')
r('<div id="vig"></div>','<div id="vig"></div>\n<div id="slow" hidden></div>')
# ---- it's remembered, and a second game can be started next to the first one: the address with ?new
r("mill:0,scarf:null,worry:null};","mill:0,scarf:null,worry:null,tut:0,road:0,know:[],free:[],seen:[],vow:null};\n/* everything there is to get and to learn, see TUTOR */\nconst KNOW=['stick','run','roll','stam','heart','mana','s0','s1','s2','s3','map','book','smoke','circle','hide','call','read','home','priest'];")
r("sv.worry=o.worry||null;","""sv.worry=o.worry||null;const nums=l=>Array.isArray(l)?l.filter(n=>Number.isInteger(n)&&n>=0&&n<4096):[];sv.free=nums(o.free);sv.seen=nums(o.seen);sv.road=o.road>0&&o.road<200?+o.road:0;
  /* a game from before you had to learn all this: whoever has done something in it knows it already. Whoever hasn't starts at the beginning */
  if(Array.isArray(o.know)){sv.know=o.know.filter(k=>KNOW.includes(k));sv.tut=isFinite(o.tut)&&o.tut!==null?+o.tut:0}else{const old=sv.bound.length||sv.mill||o.tut>=99;sv.know=old?[...KNOW]:[];sv.tut=old?99:0}
  /* the page was closed while she was binding this one. It has found its way to the coven */
  if(K.includes(o.vow)&&!sv.bound.includes(o.vow)){sv.bound.push(o.vow);for(const k of['book','circle'])if(!sv.know.includes(k))sv.know.push(k)}""")
r("try{okSave(JSON.parse(localStorage.getItem('demons-save')||'null'))}catch(e){}","""/* ?new at the end of the address: a new game in a drawer of its own, the other one stays as it is. It starts over every time you open it, and goes on after a reload */
const NEW=/[?&#]new\\b/.test(location.search+location.hash),SAVE=NEW?'demons-new':'demons-save';if(NEW)try{const n=performance.getEntriesByType('navigation')[0];if(!n||n.type==='navigate')localStorage.removeItem(SAVE)}catch(e){}
try{okSave(JSON.parse(localStorage.getItem(SAVE)||'null'))}catch(e){}""")
r("localStorage.setItem('demons-save',JSON.stringify(sv))","localStorage.setItem(SAVE,JSON.stringify(sv))")
r("for(const g of packs)g.who=haunts.filter(h=>h.g===g);","for(const g of packs)g.who=haunts.filter(h=>h.g===g);\nfor(const n of sv.free){const g=packs[n>>5];if(g)g.who.forEach((h,j)=>{if(n>>j&1)h.free=h.friend=true})}")
r("const berserk={},SEEN=new Set();","const berserk={},SEEN=new Set(sv.seen);")
# ---- it starts with the first picture, and time has its own pace
r("let last=performance.now();\nfunction frame(now){keepPace(now-last);","let last=performance.now(),first=true;\nfunction frame(now){if(first){first=false;TUTOR.boot();document.body.classList.remove('fresh')}keepPace(now-last);")
r("for(let n=stepsIn(dt),i=1;i<=n;i++)update(dt/n,i===n?dt:null);","const go=TUTOR.clock(dt);for(let n=stepsIn(dt),i=1;i<=n;i++)update(go/n,i===n?go:null);")
# while a new game loads there's nothing on the screen yet that she hasn't been given
r('</head>\n<body>\n','</head>\n<body>\n'+c)
# ---- walking: not while the boat has her or she's being shown something. And no running or rolling before she has learned it
r("  if(me.cast>0||me.down||trip||climb){spd=0;mode=climb?'climb':'idle'}","  if(TUTOR.holds||TUTOR.no('stick')){spd=0;mode='idle'}\n  if(me.cast>0||me.down||trip||climb){spd=0;mode=climb?'climb':'idle'}")
r("  if(climb)climbStep(dt);\n  else{","  if(climb)climbStep(dt);\n  else if(TUTOR.rides)TUTOR.ride(dt);\n  else{")
r("const sh=keys.ShiftLeft||keys.ShiftRight;","const sh=(keys.ShiftLeft||keys.ShiftRight)&&!TUTOR.no('run');")
r("if(over>=T.pop){pad.mode='sprint'","if(over>=T.pop&&!TUTOR.no('run')){pad.mode='sprint'")
r("HUG.step(dt);TALK.step(dt);if(room){","HUG.step(dt);TALK.step(dt);TUTOR.step(dt);SHADE.step(dt);pyreStep(dt);if(room){")
r("lerp(P.position.x+vel.x*.22+tx2+MILL.s.x,","lerp(P.position.x+vel.x*.22+tx2+MILL.s.x+TUTOR.s.x,")
r("lerp(P.position.z+vel.z*.22+tz2+MILL.s.z,","lerp(P.position.z+vel.z*.22+tz2+MILL.s.z+TUTOR.s.z,")
r("if(!room){if(Math.hypot(p.x-PORCH.x,p.z-PORCH.z)<.8&&push(-1,0)>.45)travel(","if(!room){if(Math.hypot(p.x-PORCH.x,p.z-PORCH.z)<.8&&push(-1,0)>.45&&!TUTOR.locked())travel(")
r("  if(dg||cool>0||me.down||climb||trip)return;\n  me.cast=0;","  if(dg||cool>0||me.down||climb||trip||TALK.talks()||TUTOR.holds||TUTOR.aims||TUTOR.no('roll'))return;\n  TUTOR.rolled();me.cast=0;")
r("gEl.addEventListener('pointerdown',e=>{if(TALK.talks())return;\n","gEl.addEventListener('pointerdown',e=>{if(TALK.talks()||TUTOR.no('stick')||TUTOR.draws(e.clientX,e.clientY))return;\n")
# ---- the one in the beginning is berserk when the story wants it to be
r("gapTo(at(d),her())<MILL.wakes(d)&&","gapTo(at(d),her())<(TUTOR.wakes(d)<0?MILL.wakes(d):TUTOR.wakes(d))-(d.easy?1:0)&&")
r("d.home={x,z};reset(d);d.yaw=yaw_;","d.home={x,z};d.easy=false;reset(d);d.yaw=yaw_;")
r("return{live,dress,undress,leave,","return{do:{go,face:face_,leap,hold,send,jump},peek,live,dress,undress,leave,")
# ---- nobody is hurt much, and nobody goes home beaten
r("  n*=T.edmg;me.hp-=n;","  n*=T.edmg*TUTOR.soft;me.hp-=n;")
r("target=null;say('You went down. Back to the coven…')}}","target=null;if(!TUTOR.down())say('You went down. Back to the coven…')}}")
r("if(me.down<.3)travel(()=>{me.down=0;","if(me.down<.3&&!TUTOR.up())travel(()=>{TUTOR.next();me.down=0;")
# ---- one spell at a time
r("function cast(i){\n  if(me.down||me.cast>0||dg)return;","function cast(i){\n  if(me.down||me.cast>0||dg||TALK.talks()||TUTOR.no('s'+i)||TUTOR.holds)return;")
# ---- nothing is on the screen before it's needed
r("  const on=pad.id!==null,fast=pad.mode==='sprint'&&on,","  if(TUTOR.no('stick'))return;ctx.translate(0,TUTOR.sunk);\n  const on=pad.id!==null,fast=pad.mode==='sprint'&&on,")
r("ctx.fillStyle=glow;ctx.fillRect(wx-86,wy-86,172,172);","ctx.translate(0,TUTOR.sunk);if(!TUTOR.no('s0')){ctx.fillStyle=glow;ctx.fillRect(wx-86,wy-86,172,172)}")
r("  for(let i=0;i<4;i++){const cd=me.cd[i],ok=","  for(let i=0;i<4;i++){if(TUTOR.no('s'+i))continue;const cd=me.cd[i],ok=")
r("  ctx.fillStyle='rgba(255,241,217,.7)';ctx.beginPath();ctx.arc(wx,wy,2.5,0,6.284);ctx.fill();\n","  if(!TUTOR.no('s0')){ctx.fillStyle='rgba(255,241,217,.7)';ctx.beginPath();ctx.arc(wx,wy,2.5,0,6.284);ctx.fill()}ctx.setTransform(dpr,0,0,dpr,0,0);\n")
r("$('sp').parentNode.className=st.v<=0?'out':'';petHud(dt);","$('sp').parentNode.className=st.v<=0?'out':'';petHud(dt);TUTOR.draw(dt);")
# ---- for the kill the camera comes closer
r("*(1-.47*tk)*(1+.24*MILL.s.k);","*(1-TUTOR.aside.near*tk)*(1+.24*MILL.s.k)*(1-TUTOR.near);")
r("s.x=(h.x+p.x)/2;s.z=(h.z+p.z)/2;","s.x=(h.x+p.x)/2+TUTOR.aside.x;s.z=(h.z+p.z)/2+TUTOR.aside.z;")
# ---- what somebody carries can go its own way
r("g.position.set(p.x,art.lift(p.x,p.z),p.z);g.rotation.y=p.yaw}","g.position.set(p.x,art.lift(p.x,p.z),p.z);g.rotation.y=p.yaw;if(p.after)p.after()}")
# ---- the camera doesn't stand still when time does
r("P.position.z+vel.z*.22+tz2+MILL.s.z+TUTOR.s.z,TALK.s.z-F.z*.95,tm)),1-Math.exp(-6*dt));","P.position.z+vel.z*.22+tz2+MILL.s.z+TUTOR.s.z,TALK.s.z-F.z*.95,tm)),1-Math.exp(-6*dt/Math.max(.2,TUTOR.pace)));")
# ---- whatever she's being shown, and whoever talks to her, isn't hidden behind a tree
r("  art.frame(whole,camT,P.position,target?target.g.position:pet&&!room?pet.g.position:null,FAR,zoom);","  const who=TALK.on()&&!room?TALK.partner:null,see=TUTOR.view(whole)||who;\n  art.frame(whole,camT,P.position,target?target.g.position:see||(pet&&!room?pet.g.position:null),FAR,Math.max(zoom,TUTOR.wide,who?tk:0));")
# ---- the village: some of them have a part in the story for a while, and go where it wants them
r("  function think(p,dt){const h=P.position,hx=h.x-p.x,","  function think(p,dt){if(p.led){p.led(p,dt);return}const h=P.position,hx=h.x-p.x,")
r("    const e=1-Math.exp(-11*dt),a=p.a;for(const n of['ux',","    if(p.wear)p.wear(W);const e=1-Math.exp(-11*dt),a=p.a;for(const n of['ux',")
r("    chat(t,o){const u=t%4.6;","    /* somebody who waits for you */\n    stand(t,o){const u=t%9;o.hy=.12*S(t*.7);o.hx=.02+.03*S(t*1.3);o.y=.008*A(S(t*2.1));if(u>5&&u<7.6)o.mood='happy'},\n    chat(t,o){const u=t%4.6;")
r("  const T_={folk,ACT,NODES,N,route,setOff,absent,","  const T_={folk,ACT,NODES,N,route,setOff,absent,tools:{move,turnTo},")
# ---- talking to them, and what they say as long as they have a part in it
r("  const NAME={baker:'The baker',","  const NAME={hunter:'The hunter',baker:'The baker',")
r("  const free=(x,z,r)=>{const t={x,y:0,z};solid(t,r);return Math.hypot(t.x-x,t.z-z)<.04};\n  /* a straight way there */","  const free=(x,z,r)=>{const t={x,y:P.position.y,z};block(t,r);return Math.hypot(t.x-x,t.z-z)<.04};\n  /* a straight way there */")
r("  function line(q){const[t,mood,choices]=q;","  function line(q){TUTOR.line(q);const[t,mood,choices]=q;")
r("  function of(p){if(WORRY.mine(p))return fright(p);","  function of(p){const t0=TUTOR.say(p);if(t0)return t0;if(WORRY.mine(p))return fright(p);")
r("  const about=p=>WORRY.mine(p)?","  const about=p=>TUTOR.on||p.led?null:WORRY.mine(p)?")
# ---- a tap on what the hint is about
r("  else if(room||!TOWN.tap(e.clientX,e.clientY))HUG.tap(e.clientX,e.clientY)});","  else if(!TUTOR.tap(e.clientX,e.clientY)&&(room||!TOWN.tap(e.clientX,e.clientY)))HUG.tap(e.clientX,e.clientY)});")
r("  let b=null,bd=1e9;for(const d of demons){if(d.dead||d.stun||!d.fear&&!d.mad)continue;","  if(TUTOR.slow&&TUTOR.tap(e.clientX,e.clientY))return;\n  let b=null,bd=1e9;for(const d of demons){if(d.dead||d.stun||!d.fear&&!d.mad)continue;")
# ---- nobody else has a fright meanwhile
r("  function step(dt){\n    /* once she has seen one with her own eyes she knows where it is */","  function step(dt){if(TUTOR.on)return;\n    /* once she has seen one with her own eyes she knows where it is */")
r("const enough=v=>{if(e.ph==='talk')return false;","const enough=v=>{if(e.ph==='talk'||TUTOR.keeps(e.p))return false;")
# ---- a devil the hunter gets burns up, from the top down: the edge glows, what's next to it is black already. More than 1 on the fear is how far it is
r("void main(){\n#ifdef CUT\n  /* the edge of the opening is soft.","""void main(){
#ifdef FEAR
  float coal=0.,ash=0.;
  if(uFear>1.){float q=texture2D(tNoise,vec2(vP.x*.46+vP.z*.30,vP.y*.40)).r*.55+texture2D(tNoise,vec2(vP.z*1.0-vP.x*.70,vP.y*.95+.3)).g*.45,e=q*.75+(1.-clamp(vP.y/1.3,0.,1.))*.62-(uFear-1.)*1.32;if(e<0.)discard;coal=smoothstep(.085,.0,e);ash=smoothstep(.44,.07,e);}
#endif
#ifdef CUT
  /* the edge of the opening is soft.""")
r("veil=smoothstep(.30,.62,f1*.62+f2*.42)*uFear;","veil=smoothstep(.30,.62,f1*.62+f2*.42)*min(uFear,1.);")
r("veil*.86);}\n#endif","veil*.86);}\n  a=mix(a,vec3(.095,.065,.085),ash);\n#endif")
r("c=mix(c,vec3(.47,.30,.86),f*f*f*uFear*.80);","c=mix(c,vec3(.47,.30,.86),f*f*f*min(uFear,1.)*.80*(1.-ash));")
r("  gl_FragColor=vec4(far(c+emissive,vP),1.);\n#endif\n#ifdef CUT\n  gl_FragColor.a=seen;","#ifdef FEAR\n  c=mix(c,mix(vec3(1.,.30,.05),vec3(1.,.80,.34),coal*coal),coal);\n#endif\n  gl_FragColor=vec4(far(c+emissive,vP),1.);\n#endif\n#ifdef CUT\n  gl_FragColor.a=seen;")
r("for(const q of demons)if(q.stun&&!q.bye){const[x,y]=onScreen(","for(const q of demons)if(q.stun&&!q.bye&&q.ash===undefined){const[x,y]=onScreen(")
# ---- her familiar: in her shadow as long as somebody is near
r("  sv.active=kind;pet=null;\n  if(kind){","  sv.active=kind;pet=null;if(SHADE.meet(kind)){if(room)settle();keep();paintBook();return}\n  if(kind){")
r("    for(let i=0;i<9;i++){const a=i*.698,q=pet.k.r*.9;puff(pet.g.position.x","    if(!SHADE.calls)for(let i=0;i<9;i++){const a=i*.698,q=pet.k.r*.9;puff(pet.g.position.x")
r("$('pet').hidden=!pet;if(pet&&$('petf').dataset.k!==pet.kind){$('petf').dataset.k=pet.kind;$('petf').innerHTML=badge(pet.kind);$('pet').setAttribute('aria-label',pet.k.n)}","{/* it keeps its place under the bars while it's in her shadow, just darker */const k=pet?pet.kind:SHADE.who,e=$('pet');e.hidden=!k;e.classList.toggle('hid',!pet&&!!k);if(k&&$('petf').dataset.k!==k){$('petf').dataset.k=k;$('petf').innerHTML=badge(k);e.setAttribute('aria-label',KINDS[k].n)}}")
r("  petStep(dt);tend(dt);","  petStep(dt);SHADE.late(dt);tend(dt);")
# ---- the map: with so many of them out there the smoke gets smaller, and holds still
r("  $('fears').innerHTML=l.map(b=>","  $('fears').className=l.length>9?'many':'';$('fears').innerHTML=l.map(b=>")
r("@media(prefers-reduced-motion:reduce){#fears svg{animation:none}}","#fears.many svg{width:18px;height:18px;margin:-9px 0 0 -9px;animation:none}@media(prefers-reduced-motion:reduce){#fears svg{animation:none}}")
# ---- the lights: along the roads if that's not much longer, because berserk ones don't like the roads, and around the places where they are
r("  function count(g,w,from){const D=new Int32Array(g.length).fill(FAR),B=Array.from({length:16},()=>[]),S=ways(w);","  /* more: what a step there costs on top */\n  function count(g,w,from,more){const D=new Int32Array(g.length).fill(FAR),B=Array.from({length:64},()=>[]),S=ways(w);")
r("const b=B[d&15];","const b=B[d&63];")
r("const e=d+q+(g[n]<2?q:0);if(e<D[n]){D[n]=e;B[e&15].push(n);left++}","const e=d+q+(g[n]<2?q:0)+(more?more(n,q):0);if(e<D[n]){D[n]=e;B[e&63].push(n);left++}")
r("  /* the closest square somebody can stand on */","""  /* wild: squares that aren't on a road, those are a little longer. risk: where the berserk ones are, whoever just wants to get somewhere stays on the road there, or goes around them. Unless that's where she wants to go */
  let wild=null,risk=null;const spots=c=>{const[x,z]=spot(c);return art.pathAt(x,z)};
  function plan(){look();if(wild)return;wild=new Uint8Array(N);for(let c=0;c<N;c++)if(land[c]&&spots(c)>.3)wild[c]=1}
  function dodge(x,z){plan();risk=new Uint8Array(N);const Q=12;for(const k in berserk){const b=berserk[k];if(b.guest||Math.hypot(b.x-x,b.z-z)<Q+1)continue;for(const h of b.g.who){if(h.free)continue;const o=denOf(h),[i,j]=cellOf(o.x,o.z);for(let v=-Q;v<=Q;v++)for(let u=-Q;u<=Q;u++)if(u*u+v*v<Q*Q){const a=i+u,c=j+v;if(a>0&&c>0&&a<NR&&c<NF&&wild[c*NR+a])risk[c*NR+a]=1}}}}
  const more=(n,q)=>(wild[n]?q>5?2:1:0)+(risk[n]?q*6:0);
  /* the closest square somebody can stand on */""")
r("const d=D[n]+S[k][1]*(g[n]<2?2:1);if(d<bd){bd=d;b=n}}","const d=D[n]+S[k][1]*(g[n]<2?2:1)+(w===NR&&wild?more(n,S[k][1]):0);if(d<bd){bd=d;b=n}}")
r("    const clear=(a,b)=>{const l=","    /* how much of it is off the road up to there. The string may cut a corner, but it doesn't leave the road for good */const off=[0];if(w===NR&&wild)for(let i=1;i<C.length;i++)off.push(off[i-1]+(wild[C[i]]?Math.abs(C[i]-C[i-1])===1||Math.abs(C[i]-C[i-1])===w?1:1.41:0));\n    const clear=(a,b,may)=>{let o=0;const l=")
r("if(g[v*w+u]<1)return false}return true};","if(g[v*w+u]<1)return false;if(w===NR&&wild){if(risk[v*w+u]&&!risk0)return false;if(wild[v*w+u]&&(o+=l/m)>may)return false}}return true};")
r("while(m>k+1&&!clear(out[out.length-1],at(C[m])))m--;","while(m>k+1&&!clear(out[out.length-1],at(C[m]),w===NR&&wild?off[m]-off[k]+1.3:0))m--;")
r("function pieces(g,D,w,h,cell,at,x,z,max,end){const c0=near(g,w,h,...cell(x,z),5);if(c0<0||D[c0]>=FAR)return null;","function pieces(g,D,w,h,cell,at,x,z,max,end){const c0=near(g,w,h,...cell(x,z),5);if(c0<0||D[c0]>=FAR)return null;const risk0=w===NR&&risk&&risk[c0];")
# the way there goes around the berserk ones, so they have to be known first
r("if(sv.mark)TRAIL.set(...sv.mark);cross();goHome();","fearT=0;fearStep(0);if(sv.mark)TRAIL.set(...sv.mark);cross();goHome();")
r("  return{step,clear,get mark(){return mark},","  return{step,clear,/* done before the first picture, so nothing stutters when she needs it for the first time */ready:plan,get mark(){return mark},")
r("goal=spot(c);steps=count(land,NR,c);","goal=spot(c);dodge(...goal);steps=count(land,NR,c,more);")
# ---- for testing
r("const b=e.target.closest('button');if(!b||me.down)return;const[,r,f,first]=JUMPS[b.dataset.i];showPanel(false);travel(()=>{if(first)first();","const b=e.target.closest('button');if(!b||me.down)return;const[,r,f,first,go]=JUMPS[b.dataset.i];showPanel(false);if(go)return go();travel(()=>{TUTOR.stop();TUTOR.quit();if(first)first();")
r("$('go').innerHTML=JUMPS.map(","""const LESSONS=['The boat','The dock','The farmer and the Fangs','Run, roll, attack','The hunter','The map','The way home','Your place'];
/* as somebody who has just seen her new place for the first time */
const JOB=n=>{TUTOR.stop();TUTOR.quit();TUTOR.forget();TUTOR.give('home');sv.bound=[];summon(null);MILL.again();if(n)MILL.set(n)};
if(NEW)JUMPS.unshift(...LESSONS.map((n,i)=>['Tutorial: '+n.replace(/^The /,'the '),0,0,null,()=>{sv.bound=[];summon(null);MILL.again();TUTOR.begin(i)}]),['Tutorial: the square',4.6,-12.5,()=>JOB(0)],['Tutorial: the mill',-40.5,76,()=>JOB(1)]);else JUMPS.push(['The beginning, as a new player',0,0,null,()=>{location.href=location.pathname+'?tune&new'}]);
$('go').innerHTML=JUMPS.map(""")
# ---- what this is, for whoever looks for it
r("Everybody tells you that devils are bad.","A new game begins on a boat: you're the new apothecary, and everybody tells you that devils are bad.")
