# sound: puts snd/ into the page, and tells every place in the game where something happens to say so.
# rec/rec.json has the recordings in it (paper, cloth, leather, wood), made by rec/bank.py.
# main.js runs in front of the game, ears.js inside of it, and everything that makes the sounds lies in the page as plain text for the worker
import re as _re
_d=ROOT+'/page/snd/'
def _js(n):
    t=open(_d+n).read();assert '</script' not in t,n;return t.strip()
def r(a,b,n=1):
    global s
    c=s.count(a)
    assert c==n,(c,'times',a[:120]);s=s.replace(a,b)
# there is no music for now: until there's some that he likes, only the world makes a sound. True puts the band (band.js, desk.js, tunes.js) back in, and its slider
_MUSIC=False
_make='\n'.join(_js(n) for n in('core.js','foley.js','nature.js','magic.js','voice.js','beings.js')+(('band.js','desk.js','tunes.js') if _MUSIC else ()))+('' if _MUSIC else '\nconst about=()=>[],flow=()=>()=>null;')
_i=s.rindex('<script>\n');s=s[:_i]+'<script type="text/plain" id="snd-src">\n'+_make+'\n</script>\n<script type="text/plain" id="snd-rec">'+open(_d+'rec/rec.json').read().strip()+'</script>\n<script type="text/plain" id="snd-vox">'+open(_d+'vox/vox.json').read().strip()+'</script>\n<script>\n'+_js('main.js')+'\n'+_js('knobs.js').replace('/*music*/true',str(_MUSIC).lower())+'\n</script>\n'+s[_i:]
r("const book=$('book'),chart=$('chart'),",_js('ears.js')+"\nconst book=$('book'),chart=$('chart'),")
# ---- what the ears need to know
r("const lift=(x,z)=>{const q=spanAt(x,z,0);return q?q[0].h(q[1]):0};","""const lift=(x,z)=>{const q=spanAt(x,z,0);return q?q[0].h(q[1]):0};
/* how thick the leaves lie there: 0 none, 1 a whole carpet. And where water comes down a cliff */
const strewn=(x,z)=>{const i=Math.floor((RT.x*x+RT.z*z-R0)/TS),j=Math.floor((F.x*x+F.z*z-F0)/TS);if(i<0||j<0||i>=TW||j>=TH)return 0;let n=0;const t=j*TW+i;for(let k=fall.at[t];k<fall.at[t+1];k++){const a=fall.x[k]-x,b=fall.z[k]-z,d=fall.d[k];if(a*a+b*b<d*d)n+=fall.c[k]/(d*d)}return Math.min(1,n/STREWN)},STREWN=9;
const falls=(()=>{const m=LIST.names.indexOf('fall'),l=[];for(let i=0;i<inst.at[TW*TH];i++)if(inst.m[i]===m)l.push({x:inst.x[i],z:inst.z[i]});return l})();""")
r("return{X_:{SOFT,mesh,group},coven,","return{strewn,falls,tillAt,X_:{SOFT,mesh,group},coven,")
r("get wheel(){return M&&M.wheel}}})();","get wheel(){return M&&M.wheel},/* how fast it goes round */get spin(){return v}}})();")
r("e.text=t;e.n=0;e.o=0;","e.text=t;e.n=0;e.o=0;const v_=e;e.say={kind:e.p.kind,text:t,p:e.p,fast:false,done:()=>v_.n>=t.length,quick:()=>v_.say&&v_.say.fast};")
r("if(e.n<e.text.length){e.n=e.text.length;write();return}","if(e.n<e.text.length){e.n=e.text.length;if(e.say)e.say.fast=true;write();return}")
r("return{s,NAME,ask,tell,stop,leave,last,enough,steer,step,next,draw,on:()=>!!e,talks,","return{s,NAME,ask,tell,stop,leave,last,enough,steer,step,next,draw,on:()=>!!e,talks,/* the line that is being said */get saying(){return e&&e.ph==='talk'&&e.say||null},")
r(",FIRE:FIRE_,",",FIRE:FIRE_,/* his fire, if it burns */camp:()=>{if(!site||!site.on)return null;const q=xz(...FIRE_);return{x:q[0],z:q[1]}},")
# ---- every step and every picture
r("phase+=v*dt*(climb?5.2:sprinting?2.6:3.4-.9*st.slop)*(1-.45*limp)+stag.k*dt*15;","phase+=v*dt*(climb?5.2:sprinting?2.6:3.4-.9*st.slop)*(1-.45*limp)+stag.k*dt*15;EARS.step(dt,mode,v);")
r("drawPad(dt);drawCombat(dt);renderer.render(scene,cam);requestAnimationFrame(frame)}","drawPad(dt);drawCombat(dt);EARS.frame(dt);renderer.render(scene,cam);requestAnimationFrame(frame)}")
r("function frame(now){const dt=Math.max(0,Math.min((now-last)/1000,.05));last=now;now2+=dt;vel.set(0,0,0);","function frame(now){const dt=Math.max(0,Math.min((now-last)/1000,.05));last=now;now2+=dt;EARS.title();vel.set(0,0,0);")
# ---- her
r("TUTOR.rolled();me.cast=0;spend(T.dcost);","TUTOR.rolled();me.cast=0;if(me.hum){me.hum.stop(.08);me.hum=null}spend(T.dcost);SND.play('roll',{v:weak?.7:1});if(!weak&&Math.random()<.5)SND.play('witch.hup',{v:.75});")
r("start(x,z){stag.bar=.36;if(!(T.wstag>0))return;","start(x,z){stag.bar=.36;if(!(T.wstag>0))return;SND.play('stumble',{at:.05});")
r("const o=art.orb(SPELL[kind],kind==='blast'?.8:.5),q=from||P.position;","const o=art.orb(SPELL[kind],kind==='blast'?.8:.5),q=from||P.position;SND.play({chex:'hit.hexer',cburn:'torch',cweb:'hit.web'}[kind]||kind,{x:q.x,z:q.z,v:from?.6:1});")
r("if(i===2){me.cd[2]=T.k2;me.ward=5;return}","if(i===2){me.cd[2]=T.k2;me.ward=5;SND.play('ward');return}")
r("if(i===1){me.cast=.7;return}","if(i===1){me.cast=.7;me.hum=SND.play('charge');return}")
r("function land(s){const d=s.d,p=d.g.position;","function land(s){const d=s.d,p=d.g.position;SND.play({chex:'hit.hexer',cburn:'hit.fire',cweb:'hit.web'}[s.kind]||s.kind+'.hit',{x:p.x,z:p.z,v:s.kind[0]==='c'?.6:1,far:30});")
r("if(me.ward>0){me.ward=0;me.inv=.4;","if(me.ward>0){me.ward=0;me.inv=.4;SND.play('ward.hit');")
r("n*=HARD*T.edmg*TUTOR.soft;wound(n);me.inv=.55;me.hit=1;","n*=HARD*T.edmg*TUTOR.soft;wound(n);me.inv=.55;me.hit=1;SND.play('hurt');SND.play('witch.ow',{at:.04,v:.9});")
r("wound(4*T.edmg);me.hit=Math.max(me.hit,.6);","wound(4*T.edmg);me.hit=Math.max(me.hit,.6);SND.play('sting');")
r("if(me.hp<=0){if(MERCY.saves())return;me.hp=0;me.down=1.8;","if(me.hp<=0){if(MERCY.saves()){SND.play('mercy');return}me.hp=0;me.down=1.8;SND.play('down');SND.play('fall',{at:.32});if(me.hum)me.hum.stop();")
r("function deny(i,why){me.bad[i]=.35;","function deny(i,why){me.bad[i]=.35;SND.play('deny',{gap:.25});")
# ---- the devils in a fight
r("teles.push(t);return t}","teles.push(t);if(d&&dur>.2)SND.play('rise.'+d.kind,{x,z,far:26,v:.9,off:Math.max(0,1.3-dur),at:Math.max(0,dur-1.3),gap:.3});return t}")
r("function strike(by,kind,x,z,a,w,l,go,dmg,hole=0){","function strike(by,kind,x,z,a,w,l,go,dmg,hole=0){if(by!=='paws')SND.play('hit.'+({zap:'storm',cut:'knife',cherub:'fallen'}[by]||by),{x,z,far:28,v:dmg?1:.6,gap:.07});")
r("d.hp-=n;d.flash=.12;","d.hp-=n;d.flash=.12;SND.play(d.kind+'.hurt',{x:d.g.position.x,z:d.g.position.z,far:26,v:n>20?.9:.55,gap:.5,at:.03});")
r("&&!o.dead&&!o.mad){o.mad=true;o.wait=.4+Math.random()*.7;","&&!o.dead&&!o.mad){o.mad=true;o.wait=.4+Math.random()*.7;SND.play(o.kind+'.mad',{x:o.g.position.x,z:o.g.position.z,far:28,gap:.3});")
r("function rouse(d){d.mad=true;","function rouse(d){d.mad=true;SND.play(d.kind+'.mad',{x:at(d).x,z:at(d).z,far:28,gap:.3});")
r("function enrage(d){d.rage=1;","function enrage(d){d.rage=1;SND.play('burst',{x:d.g.position.x,z:d.g.position.z,far:28,at:.3});SND.play(d.kind+'.mad',{x:d.g.position.x,z:d.g.position.z,far:30,v:1.15,r:.94,gap:0});")
r("function shock(d,t){if(d.stun||d.dead)return;","function shock(d,t){if(d.stun||d.dead)return;SND.play('shock',{x:d.g.position.x,z:d.g.position.z});")
r("function stun(d){d.stun=true;","function stun(d){SND.play('stun',{x:d.g.position.x,z:d.g.position.z,far:30});SND.play(d.kind+'.hurt',{x:d.g.position.x,z:d.g.position.z,far:28,r:.84,gap:0});d.stun=true;")
r("function knock(d,n){","function knock(d,n){SND.play('wisp',{x:d.g.position.x,z:d.g.position.z,v:.38,gap:.16,at:.06});")
r("  if(!d.stun)return;const p=d.g.position;\n","  if(!d.stun)return;const p=d.g.position;SND.play('slash');SND.play('slash.hit',{at:.05});SND.play('dispel',{at:.34});SND.play(d.kind+'.calm',{x:p.x,z:p.z,at:1.7,v:1.1,gap:0});\n")
r("if(q<v*dt+.2){art.wispIn(w.o);wisps.splice(i,1);continue}","if(q<v*dt+.2){art.wispIn(w.o);wisps.splice(i,1);SND.play('wisp',{v:.9,gap:.05,i:wispN++});continue}")
r("function wispStep(dt){","let wispN=0;\nfunction wispStep(dt){")
r("if(bind){if(!d.offer||owns(d.kind))return;","if(bind){if(!d.offer||owns(d.kind))return;SND.play('bind');")
r("if(u>=1){gifts.splice(i,1);if(!me.down)","if(u>=1){gifts.splice(i,1);SND.play('gift',{v:.7,gap:.05});if(!me.down)")
r("function burnUp(d,then,wait=0){","function burnUp(d,then,wait=0){SND.play('burnup',{x:d.g.position.x,z:d.g.position.z,at:wait});")
# ---- hugs, familiars
r("function hold(){emb.ph='hug';emb.t=0;vel.set(0,0,0);const o=emb.o,p=P.position,q=o.g.position;","function hold(){emb.ph='hug';emb.t=0;vel.set(0,0,0);const o=emb.o,p=P.position,q=o.g.position;SND.play('cloth',{at:.1});SND.play('witch.aw',{at:.55,v:.8});SND.play(o.kind+'.hug',{x:q.x,z:q.z,at:.85,gap:0});")
r("s.hat=1;say_('Bzzt!','#ffe88a')}","s.hat=1;say_('Bzzt!','#ffe88a');SND.play('shock',{v:.4})}")
r("function singe(o){","function singe(o){SND.play('crack',{v:.9});SND.play('witch.oh',{i:0,v:.6,at:.1});")
r("if(at(t,b,1.05))say_('Too tight!','#fff1d9');","if(at(t,b,1.05)){say_('Too tight!','#fff1d9');SND.play('witch.hup',{r:1.1,v:.9})}")
r("  if(kind){pet=pets[kind]||(pets[kind]=Object.assign(body(kind),{kind,k:KINDS[kind]}));","  if(kind&&!SHADE.calls){SND.play('summon');SND.play(kind+'.calm',{at:.8,gap:0,v:.9})}else if(!kind)SND.play('dismiss');\n  if(kind){pet=pets[kind]||(pets[kind]=Object.assign(body(kind),{kind,k:KINDS[kind]}));")
r("BESIDE.leap(pet,a,1.05);pet.yaw=a;pet.mode='hold';pet.t=.6;rest();me.inv=.5;","BESIDE.leap(pet,a,1.05);pet.yaw=a;pet.mode='hold';pet.t=.6;rest();me.inv=.5;SND.play('ward.hit',{r:.72});SND.play('brute.hurt',{v:.7,at:.06});")
r("me.mend=4;float(P.position.x,P.position.z,1.9,'+15','#cfc6ff');","me.mend=4;float(P.position.x,P.position.z,1.9,'+15','#cfc6ff');SND.play('dark.hug',{v:.9});SND.play('gift',{i:1,at:.15});SND.play('gift',{i:3,at:.35});")
r("function hide(now){const o=pet;if(!o)return;","function hide(now){const o=pet;if(!o)return;if(!now)SND.play('dismiss',{v:.5,r:.9});")
r("function back(now){const k=who;if(!k)return;","function back(now){const k=who;if(!k)return;if(!now){SND.play('summon',{v:.45});SND.play(k+'.calm',{at:.7,v:.7})}")
# ---- her things
r("function openWin(w){","function openWin(w){if(w===book&&book.hidden)SND.play('book.open');else if(w===chart&&chart.hidden)SND.play('map.open');else if(!w){if(!book.hidden)SND.play('book.close');if(!chart.hidden)SND.play('map.close')}")
r("function turnTo(k){if(!k||k===leaf||turning)return;","function turnTo(k){if(!k||k===leaf||turning)return;SND.play('page');")
r("e.className='leaf1';","e.className='leaf1';SND.play('page',{v:.9});SND.play('inked',{at:.5});")
r("function shut(v){if(!open_)return;","function shut(v){if(!open_)return;SND.play(open_==='bag'?'bag.close':'book.close',{v:.9});")
r("function show_(what,w,h,html,x,y,up=35){open_=what;","function show_(what,w,h,html,x,y,up=35){if(open_!==what)SND.play(what==='bag'?'bag.open':'book.open',{v:.9});open_=what;")
r("const w=pack.firstChild;if(!w||k===page_||flip)return;","const w=pack.firstChild;if(!w||k===page_||flip)return;SND.play('page');")
r("function toss(j){const q=brew_,o=q&&q.l[j];if(!o||o.off||q.ph!=='toss')return;o.off=true;","function toss(j){const q=brew_,o=q&&q.l[j];if(!o||o.off||q.ph!=='toss')return;o.off=true;SND.play('slash',{v:.32,r:.9});")
r("function plop(){const q=brew_,[x,y,z]=POT;","function plop(){const q=brew_,[x,y,z]=POT;SND.play('plop',{gap:.02});SND.play('wisp',{v:.45,i:q.n,at:.08,gap:0});")
r("if(q.turn>=3){q.ph='end';q.t=0;","if(q.turn>=3){q.ph='end';q.t=0;SND.play('brewed');")
r("brew_=null;potOff();for(const[i,n]of r.need)add(i,-n);","brew_=null;potOff();SND.play('got',{i:3});for(const[i,n]of r.need)add(i,-n);")
r("function pick(n){if(n.gone)return;if(n.k==='lost')return regain(n);if(n.k==='tome'){gift();return n.f(n)}","function pick(n){if(n.gone)return;if(n.k==='lost'){SND.play('bag.open');SND.play('allgot',{at:.15});return regain(n)}if(n.k==='tome'){SND.play('book.close');gift();return n.f(n)}SND.play(/cap|bun|moss/.test(n.k)?'mushroom':/berries|hazel/.test(n.k)?'berry':'snap',{r:.95+Math.random()*.1});SND.play('got',{at:.12,i:(n.k.length+count(n.k))%5,v:.85});")
r("const l=active().filter(k=>ready(k));","SND.play('allgot',{at:.35});const l=active().filter(k=>ready(k));")
r("BAG.add(k,-1);s.sip=.85;","BAG.add(k,-1);s.sip=.85;if(eat){SND.play('berry');SND.play('berry',{at:.22,v:.7,r:.9})}else SND.play('drink');")
# how fast the spoon goes round
r("  /* how far it is, around the rim. The dots show the way until there's a finger on it */","  const stirs=()=>{const q=brew_;return q&&q.ph==='stir'?A(ladle.w):0};\n  /* how far it is, around the rim. The dots show the way until there's a finger on it */")
_m=_re.search(r"return\{[^{}]{0,400}get going\(\)|return\{[^\n]{0,900}going",s[s.index('const BAG=(()=>{'):]);assert _m,'BAG return'
_p=s.index('const BAG=(()=>{')+_m.start();s=s[:_p]+'return{get stirs(){return stirs()},'+s[_p+len('return{'):]
# ---- doors
r("&&push(-1,0)>.45&&!TUTOR.locked())travel(()=>goHome(HALL.x,HALL.z+.75,0,0));return}","&&push(-1,0)>.45&&!TUTOR.locked()){SND.play('door');travel(()=>goHome(HALL.x,HALL.z+.75,0,0))}return}")
r("&&push(0,-1)>.5)return travel(()=>goOut());","&&push(0,-1)>.5){SND.play('door');return travel(()=>goOut())}")
r("if(p.z>5.9&&Math.abs(p.x-C().cx)<1&&wz>.5){travel(leave);return true}","if(p.z>5.9&&Math.abs(p.x-C().cx)<1&&wz>.5){SND.play('door',{r:.8});travel(leave);return true}")
r("if(TUTOR.church())travel(()=>{enter();TUTOR.inside()});return true}","if(TUTOR.church()){SND.play('door',{r:.8});travel(()=>{enter();TUTOR.inside()})}return true}")
# ---- talking
r("function shout(p,t,T){sh={p,t:0,T:T||1.5+t.length*.052};","function shout(p,t,T){sh={p,t:0,T:T||1.5+t.length*.052};EARS.shout(p,t,sh.T);")
r("[...pick.children].forEach((o,i)=>{if(e.o>.48+i*.1)o.classList.add('in')})","[...pick.children].forEach((o,i)=>{if(e.o>.48+i*.1&&!o.classList.contains('in')){o.classList.add('in');SND.play('pop',{gap:.03,r:1+i*.06})}})")
r("if(!talks()||!o.classList.contains('in'))return;const l=f();","if(!talks()||!o.classList.contains('in'))return;EARS.answer(t);const l=f();")
r("trails.push({pts:g.pts,k:ok?k:'no',t:0})}","trails.push({pts:g.pts,k:ok?k:'no',t:0});if(!ok)SND.play('circle.no')}")
# ---- the mill
r("function reel(i){","function reel(i){SND.play('hit.web',{x:WHEEL.x,z:WHEEL.z,v:.55,r:.85});")
r("if(held&&!stuck&&who){burst=1;","if(held&&!stuck&&who){burst=1;SND.play('splash',{x:WHEEL.x,z:WHEEL.z,far:30});SND.play('creak',{x:WHEEL.x,z:WHEEL.z,far:30,r:.6,v:1.4});")
r("function got(){fly=null;ball.visible=false;","function got(){SND.play('got',{i:2});fly=null;ball.visible=false;")
r("font-size:27px\">Your bag</h2>","font-size:27px\">Your bag</h2>${KNOBS.html('left:-4px;top:54px')}")
# ---- what she wears
r("function put(k,v){if(L[k]===v)return;","function put(k,v){if(L[k]===v)return;SND.play('cloth');SND.play('gift',{v:.6,at:.08});")
exec(open(_d+'scenes.py').read())
