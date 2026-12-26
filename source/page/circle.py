# first the slash, always: it takes the smoke off. Then the devil offers to come along, and a circle takes it home: a hug, a step back and the binding. wild/circle.js
a,b=open(ROOT+'/page/wild/circle.js').read().split('//== in\n')
r("function gone(d){d.stun=false;d.bye=0;",a+"function gone(d){d.stun=false;d.bye=d.offer=0;")
r("  function freed_(d){const h=d.mind.h;",b+"  function freed_(d){const h=d.mind.h;")
r("invite,freed:freed_,relieve}})();","invite,freed:freed_,relieve,vow:vow_}})();")
# ---- the slash frees it, the circle is for one that is free already
r("function choose(bind,d=stunned()){if(!d||!d.stun||d.bye||(bind&&sv.bound.includes(d.kind)))return;\n  const p=d.g.position;\n  if(bind){d.bye=.8;return}",
  "function choose(bind,d=stunned()){if(!d||d.bye)return;\n  if(bind){if(!d.offer||owns(d.kind))return;if(d.mind)WILD.vow(d);else d.bye=.8;return}\n  if(!d.stun)return;const p=d.g.position;")
r("reset(d);d.yaw=a;d.sq=q;if(d.mind)WILD.freed(d)}","reset(d);d.yaw=a;d.sq=q;if(d.mind)WILD.freed(d)}")
r("if(near&&HUGGERS[d.kind]&&HUG.from(d)){while(HUG.with(d))yield 0}else yield*hold(d,K.thanks,1.9);","if(!owns(d.kind)){yield*offer(d);yield*hold(d,K.thanks,1.6)}else if(near&&HUGGERS[d.kind]&&HUG.from(d)){while(HUG.with(d))yield 0}else yield*hold(d,K.thanks,1.9);")
r("let near=false;for(let t=0;t<3.4&&!me.down","let near=false;for(let t=0;t<(owns(d.kind)?3.4:0)&&!me.down")
# whichever is closest: one that lies there, or one that would come along
r("function stunned(){let b=null,bd=8;for(const d of demons)if(d.stun&&!d.bye){","function stunned(){if(vowing()||TUTOR.mute)return null;let b=null,bd=8;for(const d of demons)if((d.stun||d.offer)&&!d.bye){")
r("const d=stunned();if(!d)return null;if(!target&&!demons.some(o=>o.mad&&!o.dead&&!o.stun))return d;","const d=stunned(),war=unrest();if(!d||war&&!d.stun)return null;if(!target&&!war)return d;")
r("k=readShape(g.pts,d),own=sv.bound.includes(d.kind);let ok=false;\n  if(d.stun&&!d.bye){\n    if(k==='slash'){ok=true;","k=readShape(g.pts,d);let ok=false;\n  if((d.stun||d.offer)&&!d.bye&&!vowing()){\n    if(k==='slash'&&d.stun){ok=true;")
r("    else if(k==='circle'){if(own)say('You already have one like that. Slash the smoke off to free it.');else{ok=true;choose(true,d)}}\n    else say(own?'Slash straight through the smoke.':'Slash straight through the smoke, or draw a circle around it.')}",
  "    else if(k==='circle'&&d.offer){ok=true;choose(true,d)}\n    else if(d.stun)say(k?'First get the smoke off it. Slash straight through.':'Slash straight through the smoke.');else{d.tried=1;if(!TUTOR.no('circle'))say('Draw a circle around it to keep it.')}}")
r("  const d=stunned();\n  if(d){const q=riteSpot(d),own=sv.bound.includes(d.kind),u=","  const d=stunned(),cut=d&&d.stun;\n  if(d&&(cut||!unrest())){const q=riteSpot(d),u=")
r("    if(!drawing){const L=q.R*1.1,","    if(cut&&!drawing){const L=q.R*1.1,")
r("    if(!own){ctx.beginPath();","    if(!cut){ctx.beginPath();")
r("d.g.position.z)[1]-(own?30:49),line=","d.g.position.z)[1]-30,line=")
r("line('Slash to free it','#ffd391',y);if(!own)line('Circle to take it home','#d8c6ff',y+20);","if(TUTOR.tells);else if(cut)line('Slash the smoke off','#ffd391',y);else line('Circle to keep it','#d8c6ff',y);")
r("  for(const g of gest.values())if(g.rite&&g.pts.length>1)drawTrail(g.pts,RITE[readRite(g.pts,g.rite)||'no'],1);","  for(const g of gest.values())if(g.rite&&g.pts.length>1){const k=readRite(g.pts,g.rite);drawTrail(g.pts,RITE[k&&(k==='slash')===!!g.rite.stun?k:'no'],1)}")
r("if(e.code==='KeyB')choose(true);if(e.code==='KeyE')choose(false)});","if(e.code==='KeyB'||e.code==='KeyE'){const d=stunned();if(d&&(d.stun||!unrest()))choose(!d.stun,d)}});")
# ---- the binding plays by itself now, not on top of a devil that lies there
i=s.index("  if(d.bye>0){if(Math.random()<30*dt)art.spark(p.x,.4,p.z,0x9d7bf5");j=s.index("  else if(dist2(p,P.position)>LEASH){if(d.mind){/* left alone",i);s=s[:i]+"  if(dist2(p,P.position)>LEASH){if(d.mind){/* left alone"+s[j+len("  else if(dist2(p,P.position)>LEASH){if(d.mind){/* left alone"):]
r("    if(d.stun){stunStep(d,dt);continue}","    if(d.bye>0){bindStep(d,dt);continue}\n    if(d.stun){stunStep(d,dt);continue}")
r("d.fear=0;fogOff(d);d.g.visible=true;d.g.position.set(d.home.x,0,d.home.z)","d.fear=0;d.vow=d.offer=0;fogOff(d);d.g.visible=true;d.g.position.set(d.home.x,0,d.home.z)")
# the others leave her alone for a moment once the ones that went for her lie there
r("  if(target===d)target=nearest(RANGE);}","  if(target===d)target=nearest(RANGE);if(!unrest())for(const o of demons)if(o.mind&&o.fear&&!o.stun)o.mind.rest=Math.max(o.mind.rest||0,8)}")
# ---- once the circle is closed it's hers, even if she goes through a door before the binding is done
r("function calm(){HUG.stop();target=null;","function calm(){HUG.stop();for(const d of demons)if(d.vow)taken(d,true);target=null;")
# ---- the hug: she asks for it, but it doesn't come running like the calm ones do. And nobody else can ask it meanwhile
r("  function ask(o,who){if(!able())return false;","  function ask(o,who,vow){if(!able())return false;")
r("if(who==='wild')WILD.invite(o);return true}","emb.vow=vow;if(who==='wild'&&!vow)WILD.invite(o);return true}")
# a thumb that has been resting on the stick all along doesn't cut this one short right away
r("return!(e.hold&&(e.ph!=='hug'||e.t<.9))};","return!(e.hold&&(e.ph!=='hug'||e.t<(e.vow?1.6:.9)))};")
r("for(const d of demons)if(d.mind&&!d.mad&&!d.fear&&!d.dead&&!d.stun)see(d,'wild');","for(const d of demons)if(d.mind&&!d.mad&&!d.fear&&!d.dead&&!d.stun&&!d.vow&&!d.offer)see(d,'wild');")
# ---- it pops up again where the ring closed, and walks to her side from there
r("function summon(kind){","function summon(kind,at){")
r("pet.yaw=yaw;BESIDE.put(pet);\n","pet.yaw=yaw;BESIDE.put(pet);if(at){const p=at.g.position;pet.g.position.set(p.x,p.y,p.z);pet.yaw=Math.atan2(P.position.x-p.x,P.position.z-p.z);pet.by.rest=false}\n")
