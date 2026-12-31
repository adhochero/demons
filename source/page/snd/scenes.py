# the scenes of the story: whatever only happens there
# ---- devils: a small sound for what shows over their heads
r("const mark=(d,k,s=1)=>{if(marks.length<24)marks.push({d,k,t:0,s,x:rnd(-.12,.12)})},marks=[];","const mark=(d,k,s=1)=>{/* it can be a stone, too, with somebody asleep under it */const p=d.g&&d.kind?d.g.position:null;if(!p);else if(k==='heart')SND.play(d.kind+'.hug',{x:p.x,z:p.z,far:13,v:.6,gap:2.5});else if(k==='!'||k==='?'||k==='note')SND.play(d.kind+'.calm',{x:p.x,z:p.z,far:14,v:.8,r:k==='!'?1.12:1,gap:1});else if(k==='z')SND.play('sigh',{x:p.x,z:p.z,far:9,v:.6,gap:1.5});if(marks.length<24)marks.push({d,k,t:0,s,x:rnd(-.12,.12)})},marks=[];")
r("const ends=()=>{art.U.shut=false;","const ends=()=>{EARS.tune=null;EARS.set(null);art.U.shut=false;")
# ---- the boat
r("function ride(dt){const q=rides;if(q.on)return q.on(dt);if(q.hop===undefined){const m=props.boat,p=m.position;","function ride(dt){const q=rides;if(q.on)return q.on(dt);if(q.hop===undefined){const m=props.boat,p=m.position;SND.loop('stream',.42,0,.82);if(!(q.oar>0)){q.oar=1.5+Math.random()*.5;SND.play('oar',{v:.8});if(Math.random()<.5)SND.play('creak',{v:.55,r:.75,at:.5})}q.oar-=dt;")
r("rides.a={x:you.x,y:you.y,z:you.z};rides.b=at(52.4,-138.9);rides.hop=0;","rides.a={x:you.x,y:you.y,z:you.z};rides.b=at(52.4,-138.9);rides.hop=0;SND.play('bump');SND.play('cloth',{at:.15});SND.play('step.wood',{at:.52,v:1.4,gap:0});SND.play('creak',{at:.6});")
# ---- the spear: up, and through
r("yield .06;const x=p.x,z=p.z;yield*stab(H,d,()=>burnUp(d,","yield .06;const x=p.x,z=p.z;SND.play('slash',{x,z,at:.25,r:.8,gap:0});yield*stab(H,d,()=>{SND.play('shot',{x,z});SND.play('imp.hurt',{x,z,r:.8,at:.03,gap:0});return burnUp(d,")
r("prop('ash',x,z,dice()*6);h.gone=1},.46),()=>!mine.length);","prop('ash',x,z,dice()*6);h.gone=1},.46)},()=>!mine.length);")
# ---- things fly into the corner, and shake there
r("function goesUp(k,at){mapOff();","function goesUp(k,at){mapOff();SND.play('allgot',{at:.05});SND.play('got',{at:.9,i:4,gap:0});")
# ---- the Fangs digs up the book
r("ground(x,z)+.15,z,[0x7a5236,0x9a6c48,0x5a3c2a][i%3],4,2.3,.11);yield .1}","ground(x,z)+.15,z,[0x7a5236,0x9a6c48,0x5a3c2a][i%3],4,2.3,.11);if(i%3===0)SND.play('dig',{x,z,r:1.35,v:.8,gap:.1});yield .1}")
r("if(u>=1&&!q.hit){q.hit=1;","if(u>=1&&!q.hit){q.hit=1;SND.play('book.close',{x:q.x,z:q.z});")
r("function takesIt(n){shed();drops=null;","function takesIt(n){shed();drops=null;SND.play('book.open');")
# ---- the church calls
r("bell_=true;away_to=[NAVE.DOOR.r,NAVE.DOOR.f];","bell_=true;EARS.toll(12);away_to=[NAVE.DOOR.r,NAVE.DOOR.f];")
r("{rung=true;EVE.to(.8,0,.02);","{rung=true;EARS.toll(9);EVE.to(.8,0,.02);")
# a locked door
r("church(){if(locked){const t=typeof locked==='function'?locked():locked;if(sayT<=0||tipEl.textContent!==t)say(t,3);return false}return true}","church(){if(locked){const t=typeof locked==='function'?locked():locked;SND.play('log',{gap:1.2,r:.85});if(sayT<=0||tipEl.textContent!==t)say(t,3);return false}return true}")
r("{if(quietly()){note('knock');","{if(quietly()){note('knock');SND.play('knock');SND.play('knock',{at:1.2,gap:0,v:.8});")
# ---- what people remember: another tune, and a page for every picture
r("function*memory(pics,back){const eve=[EVE.k,EVE.night],hid=[],clear=()=>{dismiss();oldsOff();drop('then');EVE.lights([])};","function*memory(pics,back){EARS.tune='memory';try{yield*memory_(pics,back)}finally{EARS.tune=null}}\n    function*memory_(pics,back){const eve=[EVE.k,EVE.night],hid=[],clear=()=>{dismiss();oldsOff();drop('then');EVE.lights([]);SND.play('page',{r:.8,v:.8,gap:.4})};")
r("a=elder_(...O,...D_,'happy',{k:.45});then1(()=>S_.shadow(","a=elder_(...O,...D_,'happy',{k:.45});EARS.tune='';then1(()=>S_.shadow(")
r("EVE.lights([]);EVE.now(1,1);veil.style.opacity='.75';yield .5;veil.style.opacity='1';yield .8}}","EVE.lights([]);EVE.now(1,1);SND.play('gasp',{r:.8});SND.play('old.oh',{i:0,at:.10,v:.8});veil.style.opacity='.75';yield .5;SND.play('blunt',{gap:0});SND.play('fall',{at:.34,v:.8,gap:0});veil.style.opacity='1';yield .8}}")
# ---- his books, next to each other
r("yield .05;two_.classList.add('on');yield .7;","yield .05;two_.classList.add('on');SND.play('book.open');SND.play('page',{at:.35});yield .7;")
r("two_.classList.add('lit');yield .5;","two_.classList.add('lit');SND.play('gift',{i:2});SND.play('gift',{i:3,at:.12});yield .5;")
r("for(let i=0;i<4;i++){two_.classList.add('o'+i);","for(let i=0;i<4;i++){two_.classList.add('o'+i);SND.play('mark',{gap:0});")
# ---- the sled
r("s=Math.min(T_,s+v*D);place();if((q+=D*v*2)>1)","s=Math.min(T_,s+v*D);place();SND.loop('sled',Math.min(1.1,v/6.5),0,.72+v*.045,.15);if((q+=D*v*2)>1)")
# ---- the show: paper and noise
r("confetti=(x,y,z,n=22)=>{","confetti=(x,y,z,n=22)=>{SND.play('crack',{x,z,far:30,r:.8});SND.play('hit.hexer',{x,z,far:30,at:.02});")
r("float(p.x,p.z,2.2,'Splash!','#bfe8ff');","float(p.x,p.z,2.2,'Splash!','#bfe8ff');SND.play('splash',{x:p.x,z:p.z,v:1.2});")
# ---- the night they all come to her house
r("function*mobs(){yield*cut(()=>{ready_();","function*mobs(){yield*cut(()=>{EARS.tune='dark';EARS.set({murmur:1,fire:.55});ready_();")
r("yield*together_(...cast.filter(p=>!mine_(p.kind)).map((p,i)=>(function*(){yield i*.13;","EARS.set({dread:1.2,fire:.5});yield*together_(...cast.filter(p=>!mine_(p.kind)).map((p,i)=>(function*(){yield i*.13;SND.play('gasp',{gap:.12});")
r("{const g=show_god('angel',...SKY,{k:.05,y:.55});","{SND.need(['fallen.','rise.fallen','hit.fallen','cherub.'],true);EARS.tune='';EARS.set({fire:.4,hall:.8});SND.play('summon',{r:.5});SND.play('fallen.calm',{at:.4,v:1.6,gap:0});SND.play('mercy',{r:.7,at:.5,v:.8});const g=show_god('angel',...SKY,{k:.05,y:.55});")
r("drop('beam');g.q={wind:1};","drop('beam');SND.play('rise.fallen',{r:.72,v:1.1});EARS.set({dread:1.3,fire:.4});g.q={wind:1};")
r("kick=1.4;put_('beam2',","kick=1.4;SND.play('hit.fallen',{v:1.1});SND.play('burnup',{at:.1});for(const[k,t]of[['farmer.oh',.25],['girl.oh',.35],['baker.oh',.5]])SND.play(k,{i:0,at:t,v:.7,r:1.06});put_('beam2',")
r("dismiss(pr);drop('beam2');","EARS.set({fire:.4});dismiss(pr);drop('beam2');")
r("const c=show_god('cherub',","EARS.set(null);EARS.tune='';SND.play('dispel');SND.play('cherub.hug',{at:.9,v:1.3,gap:0});const c=show_god('cherub',")
r("function*fight(){let d=null;if(!cast.length)crowd(true);","function*fight(){EARS.tune=null;EARS.set({fire:.35});let d=null;if(!cast.length)crowd(true);")
r("yield*staged(function*(){yield*cut(()=>{dismiss();hide_god();drop('gold2');drop('beam');EVE.now(0);","yield*staged(function*(){yield*cut(()=>{EARS.set(null);EARS.tune=null;dismiss();hide_god();drop('gold2');drop('beam');EVE.now(0);")
