# The wardrobe, the home screen, and a place of its own for every game. Runs last
D_=ROOT+'/page/her/'
_seal=_re.search(r'<button class="seal" aria-label="Close">(<svg.*?</svg>)</button>',s,_re.S).group(1)
import base64 as _b64
_icons='data:image/webp;base64,'+_b64.b64encode(open(D_+'icons.webp','rb').read()).decode()
_tick="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='10' fill='%235fae5c' stroke='%23251b38' stroke-width='2.500'/%3E%3Cpath d='M7 12.500l3.500 3.500L17 8.500' fill='none' stroke='%23fff' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"
# ---- what it looks like
i=s.index('<div id="veil"></div>');s=s[:i]+'<style>\n:root{--wi:url('+_icons+');--tick:url("'+_tick+'")}\n'+open(D_+'wear.css').read()+'</style>\n'+open(D_+'wear.html').read().replace('<!--SEAL-->',_seal).replace('<!--DICE-->','')+s[i:]
# ---- every game has its own place. The one that was played last is the one that's there when the page opens, unless another one was picked (GO)
r("const NEW=/[?&#]new\\b/.test(location.search+location.hash),SAVE=NEW?'demons-new':'demons-save';","""const NEW=/[?&#]new\\b/.test(location.search+location.hash),GAMES=['demons-save',...[2,3,4,5,6].map(n=>'demons-save-'+n)],read_=k=>{try{const o=JSON.parse(localStorage.getItem(k)||'null');return o&&typeof o==='object'?o:null}catch(e){return null}},
  GO=(()=>{try{const k=sessionStorage.getItem('demons-go');sessionStorage.removeItem('demons-go');return GAMES.includes(k)?k:null}catch(e){return null}})(),/* and a new witch comes first */MAKE=(()=>{try{const k=sessionStorage.getItem('demons-make');sessionStorage.removeItem('demons-make');return!!k&&!!GO}catch(e){return false}})(),SAVE=NEW?'demons-new':GO||(GAMES.map(k=>[k,read_(k)]).filter(q=>q[1]).sort((a,b)=>(b[1].at||0)-(a[1].at||0))[0]||GAMES)[0];""")
r("const keep=()=>{if(wiped)return;try{","const keep=()=>{if(wiped)return;sv.at=Date.now();try{")
r("/* how she looks, see OUTFIT */look:{},","/* how she looks, see OUTFIT */look:{},/* when it was saved, and how long somebody has played it, in seconds */at:0,time:0,/* what she got and hasn't looked at yet */fresh:[],")
r("sv.look=o.look&&typeof o.look==='object'?{...o.look}:{};","sv.look=o.look&&typeof o.look==='object'?{...o.look}:{};sv.at=o.at>0?+o.at:0;sv.time=o.time>0?+o.time:0;sv.fresh=Array.isArray(o.fresh)?o.fresh.filter(k=>sv.own.includes(k)):[];")
r("/^(hat|coat|neck):[a-z]+$/","/^(hat|coat|neck|dye):[a-z]+$/")
r("gets=k=>{if(!given(k)){sv.own.push(k);keep()}};","gets=k=>{if(!given(k)){sv.own.push(k);sv.fresh.push(k);keep()}};")
r("sv.own=[];wear({","sv.own=[];sv.fresh=[];sv.pages=[];sv.news=[];wear({")
# while the page loads. The home screen comes first, so there's nothing to hide unless a new game goes straight on to the boat
i=s.index("<script>/* a new game begins on the boat: while it loads");j=s.index("</script>",i);s=s[:i]+"<script>/* while it loads there's nothing on the screen yet */document.body.className='fresh'"+s[j:]
# ---- the code: after the bag and before the story, everything it needs is there by then
r("const book=$('book'),chart=$('chart'),busy=()=>!!BAG.open||","const OUTFIT_=art.looks;\n"+open(D_+'view.js').read()+"\n"+open(D_+'wear.js').read()+"\n"+open(D_+'home.js').read()+"\nconst book=$('book'),chart=$('chart'),busy=()=>WARD.on||!!BAG.open||")
# ---- the railing up there would be right in front of her. While she's at the wardrobe the piece of it that is in the way is gone, from the top down. uGone: how high she stands, and how much of it is gone
r("V={tNoise:U.tNoise,uRes:EDGE.uRes};","V={tNoise:U.tNoise,uRes:EDGE.uRes,uGone:{value:new THREE.Vector2(0,0)}};")
r("FS=`varying vec4 c;varying vec3 p;uniform sampler2D tNoise;\nvoid main(){\n#ifdef EDGE\n  gl_FragColor=vec4(c.rgb,1.);","FS=`varying vec4 c;varying vec3 p;uniform sampler2D tNoise;uniform vec2 uGone;\nvoid main(){\n  if(uGone.y>0.&&p.x>-3.10&&p.z>.452&&p.z<3.&&p.y>uGone.x+mix(1.3,.035,uGone.y)&&p.y<uGone.x+1.3)discard;\n#ifdef EDGE\n  gl_FragColor=vec4(c.rgb,1.);")
_m=_re.search(r"return\{home,floor[^}]*?LOW,CEL,MID,BAL,TOP",s);assert _m;s=s.replace(_m.group(0),_m.group(0)+",gone:V.uGone.value",1)
# ---- up there it's rather dark. uAir: somebody holds a lamp for her while she looks at herself, so that you see the colors
r("uniform float uIn;uniform sampler2D tAir;","uniform float uIn,uAir;uniform sampler2D tAir;")
r("uHeat:{value:1}","uHeat:{value:1},uAir:{value:0}")
r("if(uIn>.5)c=film(lin(a)*air(vP,n));","if(uIn>.5)c=film(lin(a)*(air(vP,n)+uAir*vec3(1.,.93,.88)*(.42+.58*max(0.,dot(n,normalize(vec3(.35,.55,.75)))))));")
# ---- and the lights that show the way leave her alone meanwhile
r("if(aimIn&&room&&!NAVE.in&&!trip&&!climb&&(dueIn-=dt)<=0)","if(aimIn&&room&&!WARD.on&&!NAVE.in&&!trip&&!climb&&(dueIn-=dt)<=0)")
r("else if(!NAVE.in&&!aimIn&&due<=0&&!trip&&!climb){due=3.9;breathe()}}","else if(!NAVE.in&&!aimIn&&!WARD.on&&due<=0&&!trip&&!climb){due=3.9;breathe()}}")
r("const u=Math.max(0,o.t/o.T);if(u>=1||o.in!==room){o.m.userData.fade","const u=Math.max(0,o.t/o.T);if(u>=1||o.in!==room||WARD.on){o.m.userData.fade")
r("for(let n=lights.length;n--;){const o=lights[n];o.t+=dt;","for(let n=lights.length;n--;){const o=lights[n];o.t+=WARD.on?dt*5:dt;")
# ---- in the game: the camera, and she stands still
r("cam.lookAt(at_.x,at_.y+.6,at_.z);\n","cam.lookAt(at_.x,at_.y+.6,at_.z);VIEW.step(dt);VIEW.apply();\n")
r("  if(TUTOR.holds||BAG.looks||TUTOR.no('stick')){spd=0;mode='idle'}","  if(TUTOR.holds||BAG.looks||WARD.on||TUTOR.no('stick')){spd=0;mode='idle'}")
r("  CALL.step(dt);HANDS.step(dt);SWEAT.step(","  WARD.step(dt);CALL.step(dt);HANDS.step(dt);SWEAT.step(")
r("hero.lean(Math.cos(rig.rotation.y-YAW),hk)","hero.lean(VIEW.k?lerp(Math.cos(rig.rotation.y-YAW),(VIEW.q.pitch||0)>.3?Math.cos(rig.rotation.y-VIEW.q.yaw):-1,VIEW.k):Math.cos(rig.rotation.y-YAW),hk)")
r("    const mx=far?rollX*far:vel.x*dt,mz=far?rollZ*far:vel.z*dt;for(","    const mx=far?rollX*far:vel.x*dt,mz=far?rollZ*far:vel.z*dt;if(!WARD.on)for(")
# ---- the wardrobe at home, upstairs on the left, between the clothes and the mirror
r("desk:{x:1.55,z:-3.25,at:[.9,2.6,-4.1],t:'Spells'}};","desk:{x:1.55,z:-3.25,at:[.9,2.6,-4.1],t:'Spells'},/* up: it's up there */wear:{x:-3.36,z:1.72,up:1,at:[-3.9,6.0,1.5],t:'Wardrobe'}};")
r("if(!room||SCENE.busy||NAVE.in||trip||climb||up||brew_||","if(!room||SCENE.busy||NAVE.in||trip||climb||brew_||")
r("const s=SPOTS[k],q=away(s);if(q<bd&&A(P.position.y-1.5)<.6){bd=q;b=[k,t]}","const s=SPOTS[k],q=away(s);if(!!s.up===!!up&&q<bd&&A(P.position.y-(s.up?4.35:1.5))<.6){bd=q;b=[k,t]}")
r("if(k==='pot')return BAG.able().length?'Brew':null;return null}","if(k==='pot')return BAG.able().length?'Brew':null;if(k==='wear')return true;return null}")
r("else if(k==='herbs'){const j=JOBS.unread()[0]","else if(k==='wear')WARD.open({at:P.position,yaw:YAW+.20,pitch:.22,open:.40,step:[-3.45,1.03]});else if(k==='herbs'){const j=JOBS.unread()[0]")
# ---- first of all the home screen
r("function frame(now){if(first){first=false;","function frame(now){if(HOME.on||first&&HOME.first(now,()=>{last=performance.now()})){HOME.frame(now);requestAnimationFrame(frame);return}\n  if(first){first=false;if(room===false)goHome();")
r("const dt=Math.max(0,Math.min((now-last)/1000,.1));last=now;\n","const dt=Math.max(0,Math.min((now-last)/1000,.1));last=now;sv.time+=dt;\n")
# what's only needed on the page itself
r("window.claude?.hot?.snapshot?.(()=>({v:2,T,sv}));","window.claude?.hot?.snapshot?.(()=>({v:2,T,sv}));")
