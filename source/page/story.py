# the whole story: her place, gathering and brewing, the people she helps, the church, the girl, the ruin, and how it ends. Runs last
T_=lambda f:open(ROOT+'/page/tale/'+f).read()
# ---- light: the evening and the night, and a few small lights in it
r("uGloom:{value:new THREE.Vector4(0,0,1,0)},","uGloom:{value:new THREE.Vector4(0,0,1,0)},uEve:{value:new THREE.Vector4(1,1,1,0)},uGlim:{value:[0,1,2,3].map(()=>new THREE.Vector4(0,0,1,0))},")
r("uniform vec4 uGloom;\nvec3 dusk(vec3 p){return mix(vec3(1.),vec3(.33,.31,.55),uGloom.w*(1.-smoothstep(uGloom.z*.68,uGloom.z,distance(p.xz,uGloom.xy))));}",
"""uniform vec4 uGloom;
/* evening and night. uEve: the color of the light, and how much of it. uGlim: small lights in it: where, how far, how strong */
uniform vec4 uEve;uniform vec4 uGlim[4];
vec3 eve(vec3 p){if(uEve.w<.004)return vec3(1.);vec3 c=mix(vec3(1.),uEve.rgb,uEve.w);for(int i=0;i<4;i++){float d=distance(p.xz,uGlim[i].xy)/uGlim[i].z;c+=vec3(1.,.70,.36)*uGlim[i].w*exp(-d*d*1.6);}return min(c,vec3(1.16,1.08,1.02));}
vec3 dusk(vec3 p){return mix(vec3(1.),vec3(.33,.31,.55),uGloom.w*(1.-smoothstep(uGloom.z*.68,uGloom.z,distance(p.xz,uGloom.xy))))*eve(p);}""")
r("+lamps(a,p)*mix(1.,.22,s);}","+lamps(a,p)*mix(1.,.22,s)*(1.+uEve.w*1.1);}")
r("return mix(c,HAZE,smoothstep(1.12,2.1,d)*.62);}","return mix(c,HAZE*mix(vec3(1.),uEve.rgb*.8,uEve.w),smoothstep(1.12,2.1,d)*.62);}")
# ---- the angel, and what the story's models are made with
r("DEMON.storm=(M,S)=>{",open(ROOT+'/page/tale/angel.js').read()+"\nDEMON.storm=(M,S)=>{")
r("big={brute:1.6,boss:2.2}[kind]","big={brute:1.6,boss:2.2,angel:2.6,fallen:2.6}[kind]")
r("return{coven,goIn,U,EDGE,W,","return{X_:{SOFT,mesh,group},coven,goIn,U,EDGE,W,")
r("  if(coven.home.visible){U.uFar.value=9000;return}","  if(U.uIn.value>.5){U.uFar.value=9000;return}")
r("  HIT.boss={stay:.12,sink:.30,st:5,dark:1};","  HIT.boss={stay:.12,sink:.30,st:5,dark:1};HIT.fallen=HIT.fire;")
r("boss:[0x2c0f3f,0xa56bff]};","boss:[0x2c0f3f,0xa56bff],fallen:[0xa8501c,0xffe39a]};")
# ---- what she owns and what has happened
r("const sv={bound:[],active:null,mark:null,mill:0,scarf:null,worry:null,tut:0,road:0,know:[],free:[],seen:[],vow:null};","const sv={bound:[],active:null,mark:null,mill:0,scarf:null,worry:null,tut:0,road:0,know:[],free:[],seen:[],vow:null,/* the story: the chapter, what has happened, the bag, the recipe she's working on */ch:0,did:[],bag:{},brew:null};")
r("const KNOW=['stick','run','roll','stam','heart','mana','s0','s1','s2','s3','map','book','smoke','circle','hide','call','read','home','priest'];","const KNOW=['stick','run','roll','stam','heart','mana','s0','s1','s2','s3','map','book','smoke','circle','hide','call','read','home','priest','bag','odd','why'];")
r("else{const old=sv.bound.length||sv.mill||o.tut>=99;sv.know=old?[...KNOW]:[];sv.tut=old?99:0}","else{const old=sv.bound.length||sv.mill||o.tut>=99;sv.know=old?[...KNOW]:[];sv.tut=old?99:0}\n  /* a game from before there was a story: it begins at her place, and what that smoke is she has yet to find out */\n  if(o.ch>0||sv.tut<99)sv.ch=o.ch>0&&o.ch<13?Math.floor(o.ch):0;else{sv.ch=1;if(sv.mill<4)sv.mill=0;sv.know=sv.know.filter(k=>!['smoke','odd','why','home','bag','map'].includes(k))}sv.did=Array.isArray(o.did)?o.did.filter(k=>typeof k==='string'&&k.length<20).slice(0,99):[];sv.bag={};if(o.bag&&typeof o.bag==='object')for(const k of['knitbone','bark','wax','fireweed','skullcap','honey','salve','burn','tea'])if(o.bag[k]>0)sv.bag[k]=Math.min(99,Math.floor(o.bag[k]));sv.brew=['salve','burn','tea'].includes(o.brew)?o.brew:null;")
r("try{okSave(JSON.parse(localStorage.getItem(SAVE)||'null'))}catch(e){}","/* a game from before there was a story starts over with it. What was there is put aside */\ntry{const o=JSON.parse(localStorage.getItem(SAVE)||'null');if(o&&o.ch===undefined){localStorage.setItem('demons-before',JSON.stringify(o));localStorage.removeItem(SAVE)}else okSave(o)}catch(e){}")
# ---- places
r("const ground=(x,z)=>room?coven.floor(x,z,up):art.lift(x,z)","const ground=(x,z)=>room?NAVE.in?NAVE.floor(x,z):coven.floor(x,z,up):art.lift(x,z)")
r("const block=(p,r)=>{if(room)coven.bump(p,Math.min(r,up?.15:.2),up);else solid(p,r)};","const block=(p,r)=>{if(room&&NAVE.in)NAVE.bump(p,Math.min(r,.24));else if(room)coven.bump(p,Math.min(r,up?.15:.2),up);else solid(p,r)};")
r("function goHome(x=.95,z=1.75,u=0,a=.75){calm();","function goHome(x=.95,z=1.75,u=0,a=.75){NAVE.off();if(trip){STAGE();TRAIL.early()}calm();")
r("function goOut(x=PORCH.x+1.35,z=PORCH.z,a=Math.PI/2){calm();","function goOut(x=PORCH.x+1.35,z=PORCH.z,a=Math.PI/2){NAVE.off();calm();")
r("  if(!(told&1)&&!TUTOR.no('smoke'))","  if(!(told&1)&&!TUTOR.no('why')&&!TUTOR.tale.acts)")
r("return;latch=null;\n  if(!room){","return;latch=null;if((!room||NAVE.in)&&NAVE.door(wx,wz))return;\n  if(!room){")
r("function settle(){for(const o of guests)","function settle(){if(NAVE.in)return;for(const o of guests)")
r("const placeAt=()=>{if(room)return'The coven';","const placeAt=()=>{if(room)return NAVE.in?'Church':'The coven';")
r("r=room?-91:RT.x*p.x+RT.z*p.z,f=room?-88:F.x*p.x+F.z*p.z,","r=room?NAVE.in?33:-91:RT.x*p.x+RT.z*p.z,f=room?NAVE.in?17:-88:F.x*p.x+F.z*p.z,")
r("else if(due<=0&&!trip&&!climb){due=3.9;breathe()}}","else if(!NAVE.in&&due<=0&&!trip&&!climb){due=3.9;breathe()}}")
r("  const push=(p,r)=>{if(room)coven.bump(p,r,0);else solid(p,r)},floor=(x,z)=>room?coven.floor(x,z,0):art.lift(x,z);","  const push=(p,r)=>{if(room&&NAVE.in)NAVE.bump(p,r);else if(room)coven.bump(p,r,0);else solid(p,r)},floor=(x,z)=>room?NAVE.in?NAVE.floor(x,z):coven.floor(x,z,0):art.lift(x,z);")
r("  function draw(){if(room){cat_();return}","  function draw(){if(room){if(!NAVE.in)cat_();return}")
r("  if(room)art.near(PORCH.x,PORCH.z,2);","  if(room){const q=NAVE.in?NAVE.outside:PORCH;art.near(q.x,q.z,2)}")
# ---- every step
r("  if(TUTOR.holds||TUTOR.no('stick')){spd=0;mode='idle'}","  if(BAG.going){if(dg||me.down||trip||climb||me.cast>0||TUTOR.holds||BAG.enough(spd))BAG.stop();else[ix,iy,spd,mode]=BAG.steer()}\n  if(TUTOR.holds||TUTOR.no('stick')){spd=0;mode='idle'}\n  /* she goes there by herself, in a scene */\n  if(TUTOR.tale.path&&!TALK.on())[ix,iy,spd,mode]=TUTOR.tale.steer();")
r("SHADE.step(dt);pyreStep(dt);if(room){guestStep(dt);HERD.indoors(dt);WORRY.step(dt);stock(dt)}else{","SHADE.step(dt);pyreStep(dt);EVE.step(dt);BAG.step(dt);BAG.indoors(dt);if(room&&NAVE.in);else if(room){guestStep(dt);HERD.indoors(dt);WORRY.step(dt);stock(dt)}else{")
r("  cam.position.copy(camT).addScaledVector(camDir,FAR);cam.lookAt(camT.x,camT.y+.6,camT.z);\n","  const[at_,far_]=SCENE.look(dt/Math.max(.2,TUTOR.pace),camT,FAR);cam.position.copy(at_).addScaledVector(camDir,far_);cam.lookAt(at_.x,at_.y+.6,at_.z);\n")
r("  art.frame(whole,camT,P.position,target?target.g.position:see||(pet&&!room?pet.g.position:null),FAR,Math.max(zoom,TUTOR.wide,who?tk:0));","  art.frame(whole,at_,SCENE.on?SCENE.s.hero||at_:P.position,target?target.g.position:see||(pet&&!room?pet.g.position:null),far_,SCENE.on?SCENE.s.open:Math.max(zoom,TUTOR.wide,who?tk:0));")
r("  stag.pose();\n","  stag.pose();\n  /* down to whatever she's picking */\n  if(BAG.bend){const b=BAG.bend;hero.up.rotation.x+=.62*b;hero.head.rotation.x+=.10*b;hero.arms.forEach((a,i)=>{a.rotation.x+=((i?-.55:-1.05)-a.rotation.x)*b;a.rotation.z+=((i?.42:-.12)-a.rotation.z)*b})}\n")
# a tap on something she can use
r("&&(room||!TOWN.tap(e.clientX,e.clientY)))HUG.tap(e.clientX,e.clientY)});","&&(room||!TOWN.tap(e.clientX,e.clientY))&&!BAG.tap(e.clientX,e.clientY))HUG.tap(e.clientX,e.clientY)});")
# on a small phone the thumbstick reaches far up: a short tap next to it means whatever is under the finger
r("  if(TUTOR.slow&&TUTOR.tap(e.clientX,e.clientY))return;\n  let b=null,bd=1e9;for(const d of demons){if(d.dead||d.stun||!d.fear&&!d.mad)continue;const q=tapOn(d,e.clientX,e.clientY);","  tapAt(e.clientX,e.clientY)});\nfunction tapAt(X,Y){\n  if(TUTOR.slow&&TUTOR.tap(X,Y))return;\n  let b=null,bd=1e9;for(const d of demons){if(d.dead||d.stun||!d.fear&&!d.mad)continue;const q=tapOn(d,X,Y);")
r("  else if(!TUTOR.tap(e.clientX,e.clientY)&&(room||!TOWN.tap(e.clientX,e.clientY))&&!BAG.tap(e.clientX,e.clientY))HUG.tap(e.clientX,e.clientY)});","  else if(!TUTOR.tap(X,Y)&&(room||!TOWN.tap(X,Y))&&!BAG.tap(X,Y))HUG.tap(X,Y)}")
r("  pad.id=e.pointerId;pad.mode='walk';pad.ten=0;pad.samples=[];","  pad.id=e.pointerId;pad.mode='walk';pad.ten=0;pad.samples=[];pad.from=[when(e),e.clientX,e.clientY];")
r("  pad.id=null;pad.mode='walk';pad.ten=0;pad.x=pad.y=0;pad.samples=[];\n}","  const[t0,x0,y0]=pad.from||[0,0,0],short=e.type==='pointerup'&&when(e)-t0<280&&Math.hypot(e.clientX-x0,e.clientY-y0)<10&&Math.hypot(x0-cx,y0-cy)>T.R*1.12;\n  pad.id=null;pad.mode='walk';pad.ten=0;pad.x=pad.y=0;pad.samples=[];if(short)tapAt(x0,y0);\n}")
# whoever she wants to talk to: when something is in between, she goes around it
r("  function steer(){const p=P.position,x=e.q.x-p.x,z=e.q.z-p.z,","  const goal=()=>{const p=P.position,w=e.way;if(w){while(w.length&&Math.hypot(w[0].x-p.x,w[0].z-p.z)<.7){w.shift();e.best=1e9;e.stuck=0}if(w.length>1)return w[0]}return e.q};\n  function steer(){const p=P.position,g=goal(),x=g.x-p.x,z=g.z-p.z,")
r("    if(e.ph==='go'){const q=Math.hypot(e.q.x-h.x,e.q.z-h.z);","    if(e.ph==='go'){const g=goal(),q=Math.hypot(g.x-h.x,g.z-h.z);")
r("else if(e.stuck>.6||e.t>9){/* something is in between: they can talk across a fence, too */","else if(e.stuck>.35&&l>=2.1&&!e.way&&!room){e.way=TRAIL.way(h.x,h.z,RT.x*e.q.x+RT.z*e.q.z,F.x*e.q.x+F.z*e.q.z)||[];e.best=1e9;e.stuck=0}else if(e.stuck>.35&&e.way&&e.way.length>1&&(e.skip=(e.skip||0)+1)<6){e.way.shift();e.best=1e9;e.stuck=0}else if(e.stuck>.6||e.t>9){/* something is in between: they can talk across a fence, too */")
# there can be several of the same person in the story. Their painted face is only made once
r("  const make=(kind,mob=null)=>{const q={tris:0,kind,mob};let map,skin;","  const SHEETS={},make=(kind,mob=null)=>{const q={tris:0,kind,mob};let map,skin;")
r("      map=sheet((p,l)=>{cells(p,l,o.W,q.TOP,q.LOW,m=>face(p,l,m,o.face));if(o.cloth){p.save();p.beginPath();p.rect(0,103,512,137);p.clip();o.cloth(p,l);p.restore()}});","      map=SHEETS[kind]=SHEETS[kind]||sheet((p,l)=>{cells(p,l,o.W,q.TOP,q.LOW,m=>face(p,l,m,o.face));if(o.cloth){p.save();p.beginPath();p.rect(0,103,512,137);p.clip();o.cloth(p,l);p.restore()}});")
# ---- who is out there
r("const out=h=>h.back>now2||h.kind==='boss'&&sv.bound.includes('boss')||","const out=h=>h.back>now2||h.kind==='boss'&&(sv.bound.includes('boss')||sv.ch<12)||TUTOR.tale.quiet(h.g)||")
r("const over=g=>g.kinds[0]==='spider'&&MILL.state()>3&&(g.i!==1||owns('spider'));","const over=g=>TUTOR.tale.over(g.kinds[0])||g.kinds[0]==='spider'&&MILL.state()>3&&(g.i!==1||owns('spider'));")
r("const restless=g=>!TUTOR.on&&!!DENS[g.i]","const restless=g=>!TUTOR.on&&!TUTOR.tale.quiet(g)&&!!DENS[g.i]")
r("    if(b.k==='cat')return null;\n","    if(b.k==='cat'||b.tame||b.lost)return null;\n")
r("    if(!owns(d.kind)){yield*offer(d);","    if(!owns(d.kind)&&TUTOR.tale.offers(d)){yield*offer(d);")
r("  return{do:{go,face:face_,leap,hold,send,jump},","  return{offer,do:{go,face:face_,leap,hold,send,jump},")
r("d.fear=0;d.vow=d.offer=d.chore=0;fogOff(d);","d.fear=0;d.vow=d.offer=d.chore=0;d.odd=0;fogOff(d);")
r("for(const d of demons)if((d.stun||d.offer)&&!d.bye){","for(const d of demons)if((d.stun||d.offer)&&!d.bye&&!d.odd){")
# the angel: slow and far away, with everything it has
r("function later(d,kind,x,z,w,l,wind,dmg){","""KINDS.fallen={n:'The Angel',hp:980,r:1.0,h:4.3,spd:1.5,cut:2.0,near:5.4,keep:1,rest:1.25,moves:[
    function*(d){yield* fan(d,5,.34,1.0,12);yield* fan(d,4,.34,.6,12)},
    function*(d){yield* rain(d,5,1.6,1.1,.42,14)},
    function*(d){const p=d.g.position,x=p.x,z=p.z;later(d,'o',x,z,4.7,2.2,1.3,12);later(d,'o',x,z,7.6,4.7,2.1,12);d.wind=1;yield 2.1*haste(d);d.wind=0;yield .4},
    function*(d){yield* slam(d,3.6,1.2,18);yield* burst(d,10,0,.75,12)}],
    reach:12,far:[function*(d){yield* rain(d,4,1.6,1.1,.42,14)},function*(d){yield* fan(d,5,.24,1.0,12)}],
    /* every eye at once */
    wild:function*(d){yield* burst(d,12,0,.9,12);yield* burst(d,12,.5,.55,12);yield* rain(d,5,1.6,1,.3,12)}};
function later(d,kind,x,z,w,l,wind,dmg){""")
r("const wisps=[],pets={};let pet=null;","PERK.fallen={n:'',cd:9,soot:9,d:'',l:''};\nconst wisps=[],pets={};let pet=null;")
# ---- the village
r("  const absent=p=>!p.led&&(p.kind==='hunter'&&MILL.state()<3||p.late>0);","  const absent=p=>!p.led&&(TUTOR.tale.hides(p)||p.kind==='hunter'&&MILL.state()<3||p.late>0);")
r("const v=q<34;if(p.o.g.visible!==v)","const v=q<34&&!p.hid;if(p.o.g.visible!==v)")
r("    g.position.set(p.x,art.lift(p.x,p.z),p.z);g.rotation.y=p.yaw;if(p.after)p.after()}","    g.position.set(p.x,typeof p.y==='number'?p.y:art.lift(p.x,p.z),p.z);g.rotation.y=p.yaw;if(p.after)p.after()}")
r("  const T_={folk,ACT,NODES,N,route,setOff,absent,tools:{move,turnTo},","  const T_={folk,ACT,NODES,N,route,setOff,absent,pose,tools:{move,turnTo},")
r("  const waits=p=>WORRY.mine(p)","  const waits=p=>TUTOR.tale.stays(p)?TUTOR.tale.stays(p):WORRY.mine(p)")
r("  const about=p=>TUTOR.on||p.led?null:","  const about=p=>TUTOR.on||p.led?null:TUTOR.tale.sign(p)?TUTOR.tale.sign(p):")
# the mill is something she hears about once she knows what that smoke is
r("J=j&&j[mill()];if(J)return J();","J=j&&(sv.ch>5||p.kind==='priest')&&j[mill()];if(J)return J();")
r("p.kind==='seamstress')&&mill()===0?'web':","p.kind==='seamstress')&&mill()===0&&sv.ch>5?'web':")
# small quests only while the story leaves room for them, and never with somebody the story needs
r("rest-=dt)<=0){if(room){if(die()<.65?begin(true):false)return;","rest-=dt)<=0){if(sv.ch!==6||TUTOR.tale.acts||TUTOR.tale.busy){rest=6;return}if(room){if(die()<.65?begin(true):false)return;")
r("who=TOWN.folk.filter(p=>!/priest|hunter/.test(p.kind)&&","who=TOWN.folk.filter(p=>!/priest|hunter|baker|seamstress|shepherd/.test(p.kind)&&!p.led&&")
# ---- what people say about the one who lived in her house
r("[['See this apron? It used to be a whole apron.']],","[['See this apron? It used to be a whole apron.']],[['The last apothecary used to buy two bunches of carrots. One for him, one for \\u201csomebody else\\u201d.'],['He lived all alone, you know.']],".replace('\\u201c','“').replace('\\u201d','”'))
r("[['I always bring them flowers. You never know who’s looking.']]],","[['I always bring them flowers. You never know who’s looking.']],[['One of these has the last apothecary’s name on it. It’s empty.'],['Nobody dares to go to that ruin and bring him home.','scared']]],")
r("[['People run when I come out of the trees. I don’t get it.']]],","[['People run when I come out of the trees. I don’t get it.']],[['I saw the last apothecary out in the woods once, at night. He was laughing with somebody.'],['There was nobody there. I think.','scared']]],")
r("[['Why does everybody laugh when I say I’m scared of clowns?']]],","[['Why does everybody laugh when I say I’m scared of clowns?']],[['The one before you had a kind word for everybody. And then Death got him.','scared'],['The priest saw it. He hasn’t been the same since.']]],")
r("[['Careful with the pins, dear.','happy']],","[['Careful with the pins, dear.','happy']],[['I made the last apothecary a green hat. He never took it off.'],['I’d like to know where it is now.']],")
r("[['God looks after us.','happy'],['He does. Doesn’t He?','scared']]],","[['God looks after us.','happy'],['He does. Doesn’t He?','scared']],[['The last apothecary went much too close to one of them.'],['Let that be a lesson.','scared']]],")
# ---- talking: he tells a story, and nobody walks anywhere for it
r("now_=p=>(TUTOR.on?'t'+TUTOR.part:'m'+MILL.state())","now_=p=>(TUTOR.on?'t'+TUTOR.part:'m'+MILL.state()+'c'+sv.ch+'.'+sv.did.length)")
r("  function draw(dt){if(s.k>.4)return;for(const p of TOWN.folk)","  function draw(dt){if(s.k>.4||room)return;for(const p of TOWN.folk)")
r("  const talks=()=>!!e&&e.ph==='talk';\n","""  const talks=()=>!!e&&e.ph==='talk';
  /* only the voice of somebody: they stay where they are, and so does she. A tap anywhere goes on */
  function tell(kind,l){if(e)stop();const h=P.position,p={kind,voice:true,tell:l,x:h.x+.9,z:h.z+.9,o:{tall:1.7,g:{position:new THREE.Vector3(h.x+.9,h.y,h.z+.9),scale:{x:1}}}};HUG.stop();target=null;e={p,q:{x:h.x,z:h.z},ph:'go',t:0,best:1e9,stuck:0,hold:true};p.talk=true;tipEl.classList.add('gone');open()}
""")
r("  function leave(){if(talks()&&e.t>.45)stop(last())}","  function leave(){if(talks()&&e.p.voice)return next();if(talks()&&e.t>.45)stop(last())}")
r("    yaw=turn(yaw,face(x,z),1-Math.exp(-9*dt));\n    const w=e.n<e.text.length","    if(!e.p.voice)yaw=turn(yaw,face(x,z),1-Math.exp(-9*dt));\n    const w=e.n<e.text.length")
r("    const[u]=onScreen(p.x,p.o.tall*.6,p.z),r=box.getBoundingClientRect();if(r.width)","    const[u]=onScreen(p.x,p.o.tall*.6,p.z),r=box.getBoundingClientRect();if(e.p.voice)box.style.setProperty('--at','50%');else if(r.width)")
r("  return{s,NAME,ask,stop,leave,last,","  return{s,NAME,ask,tell,stop,leave,last,")
r("const on=!!e&&e.ph==='talk';s.k+=((on?1:0)-s.k)","const on=!!e&&e.ph==='talk';s.k+=((on&&!e.p.voice?1:0)-s.k)")
# ---- the way there: all of it, for somebody who leads her
r("    /* for testing */\n    dbg:()=>({leads,","""    /* the whole way from here to there, every two metres */
    early(){look();plan()},\n    way(x,z,r,f){look();const c=near(land,NR,NF,Math.floor(r-R1),Math.floor(f-F1)),was=risk;dodge(...spot(c));const D=count(land,NR,c,more),q=pieces(land,D,NR,NF,cellOf,spot,x,z,2400,spot(c));if(was)risk=was;return q?soften(q,1e9,2).map(([x,z])=>({x,z})):null},
    /* for testing */
    dbg:()=>({leads,""")
# ---- the map: where things grow
r("`<svg viewBox=\"0 0 24 24\" style=\"left:${(b.on[0]/CHART.W*100).toFixed(2)}%;top:${(b.on[1]/CHART.H*100).toFixed(2)}%\"><use href=\"#wisp\"/></svg>`).join('')}","`<svg viewBox=\"0 0 24 24\" style=\"left:${(b.on[0]/CHART.W*100).toFixed(2)}%;top:${(b.on[1]/CHART.H*100).toFixed(2)}%\"><use href=\"#wisp\"/></svg>`).join('')+BAG.pins().map(p=>`<svg class=\"grows\" viewBox=\"0 0 24 24\" style=\"left:${(CHART.X(p.r)/CHART.W*100).toFixed(2)}%;top:${(CHART.Y(p.f)/CHART.H*100).toFixed(2)}%\"><path d=\"M4 21C5 9 11 4 21 3c0 10-5 16-14 15M4 21C8 14 12 11 16 8\" fill=\"#7fb06a\" stroke=\"#251b38\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg>`).join('')}")
r("$('maphint').textContent=m?'Follow the lights. Tap the cross to remove it.':","$('maphint').textContent=BAG.pins().length&&!TUTOR.tale.did('river')?'The little leaves show where things grow.':m?'Follow the lights. Tap the cross to remove it.':")
r("return TRAIL.set(f.r,f.f,'the dark smoke');const n=","return TRAIL.set(f.r,f.f,'the dark smoke');for(const p of BAG.pins())if(Math.hypot(x-CHART.X(p.r),y-CHART.Y(p.f))*b.width/CHART.W<20)return TRAIL.set(p.r,p.f,p.n);const n=")
r("#fears svg{position:absolute;","#fears .grows{filter:none!important;animation:none!important;width:21px!important;height:21px!important}#fears svg{position:absolute;")
# ---- on the screen
r(".no-map #mapw,.no-book #bookb{opacity:0;scale:.4}.no-map #mapw button,.no-book #bookb{pointer-events:none!important}",".no-book #bookb{width:0!important;margin-left:-8px!important}#bookb{transition:opacity .4s,scale .45s cubic-bezier(.2,1.5,.4,1),width .3s,margin .3s}body.scene #pad,body.scene #kit,body.scene #bars{opacity:0;pointer-events:none}body.scene #kit button{pointer-events:none}.no-map #mapw,.no-book #bookb,.no-bag #bagb{opacity:0;scale:.4}.no-map #mapw button,.no-book #bookb,.no-bag #bagb{pointer-events:none!important}#bagb{transition:opacity .4s,scale .45s cubic-bezier(.2,1.5,.4,1)}\n#shout.keep{opacity:1!important}\n#fin{position:fixed;inset:0;z-index:60;display:grid;place-items:center;background:#1b1030b8;opacity:0;transition:opacity .7s;text-align:center;color:#fff1d9}#fin.on{opacity:1}#fin.off{opacity:0}#fin b{display:block;font:700 clamp(58px,17vw,104px)/1 Almendra,serif;color:#ffe2a0;text-shadow:0 5px 0 #251b38}#fin span{display:block;margin-top:14px;font:500 17px/1.45 Fredoka,sans-serif}")
# nobody has to hide any more, once nobody is afraid
r("  const eyes=()=>{let b=1e9;if(!room)","  const eyes=()=>{let b=1e9;if(!room&&sv.ch<12)")
# the devil's nearness doesn't scare anybody any more either
r("own=d.kind===p.w.fear,","own=sv.ch<12&&d.kind===p.w.fear,")
# ---- the windows
r("busy=()=>!panel.hidden||","busy=()=>!!BAG.open||!!BAG.cooking||!panel.hidden||")
# ---- modules
r("/* ---------- movement ---------- */",T_('scene.js')+"\n/* ---------- movement ---------- */")
r("const TUTOR=(()=>{","@@TUTOR@@")
i=s.index('@@TUTOR@@');j=s.rindex('/* ================= how it begins =================',0,i);s=s[:j]+T_('stage.js')+"\n"+T_('bag.js')+"\n"+s[j:].replace('@@TUTOR@@',"const TUTOR=(()=>{",1)
exec(open(ROOT+'/page/story_tutor.py').read())
