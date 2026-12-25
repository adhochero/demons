# one sign for a worn-out devil: a circle if she has none like it, a slash if she has. After the circle comes a hug, a step back and the binding. wild/circle.js
a,b=open(ROOT+'/page/wild/circle.js').read().split('//== in\n')
r("function gone(d){d.stun=false;d.bye=0;",a+"function gone(d){d.stun=false;d.bye=0;")
r("  function freed_(d){const h=d.mind.h;",b+"  function freed_(d){const h=d.mind.h;")
r("invite,freed:freed_}})();","invite,freed:freed_,vow:vow_}})();")
# ---- which sign it is. Both take the smoke off
r("(bind&&sv.bound.includes(d.kind)))return;\n  const p=d.g.position;\n  if(bind){d.bye=.8;return}","(bind&&owns(d.kind)))return;\n  const p=d.g.position;\n  if(bind&&!d.mind){d.bye=.8;return}")
r("+' wisps','#d8c6ff');freed(d)}","+' wisps','#d8c6ff');freed(d,bind)}")
r("function freed(d){","function freed(d,bind){")
r("reset(d);d.yaw=a;d.sq=q;if(d.mind)WILD.freed(d)}","reset(d);d.yaw=a;d.sq=q;if(!d.mind)return;if(bind){d.vow=1;WILD.vow(d)}else WILD.freed(d)}")
r("function stunned(){let b=null,bd=8;","function stunned(){if(vowing())return null;let b=null,bd=8;")
r("const d=stunned();if(!d)return null;if(!target&&!demons.some(o=>o.mad&&!o.dead&&!o.stun))return d;","const d=stunned(),war=unrest();if(!d||war&&!owns(d.kind))return null;if(!target&&!war)return d;")
r("k=readShape(g.pts,d),own=sv.bound.includes(d.kind);let ok=false;\n  if(d.stun&&!d.bye){\n    if(k==='slash'){ok=true;","k=readShape(g.pts,d),own=owns(d.kind);let ok=false;\n  if(d.stun&&!d.bye&&!vowing()){\n    if(k==='slash'&&own){ok=true;")
r("    else if(k==='circle'){if(own)say('You already have one like that. Slash the smoke off to free it.');else{ok=true;choose(true,d)}}\n    else say(own?'Slash straight through the smoke.':'Slash straight through the smoke, or draw a circle around it.')}",
  "    else if(k==='circle'&&!own){ok=true;choose(true,d)}\n    else say(!own?'Draw a circle around it to take it home.':k?'You already have one like that. Slash the smoke off to free it.':'Slash straight through the smoke.')}")
r("  const d=stunned();\n  if(d){const q=riteSpot(d),own=sv.bound.includes(d.kind),u=","  const d=stunned(),own=d&&owns(d.kind);\n  if(d&&(own||!unrest())){const q=riteSpot(d),u=")
r("    if(!drawing){const L=q.R*1.1,","    if(own&&!drawing){const L=q.R*1.1,")
r("d.g.position.z)[1]-(own?30:49),line=","d.g.position.z)[1]-30,line=")
r("line('Slash to free it','#ffd391',y);if(!own)line('Circle to take it home','#d8c6ff',y+20);","if(own)line('Slash to free it','#ffd391',y);else line('Circle to take it home','#d8c6ff',y);")
r("  for(const g of gest.values())if(g.rite&&g.pts.length>1)drawTrail(g.pts,RITE[readRite(g.pts,g.rite)||'no'],1);","  for(const g of gest.values())if(g.rite&&g.pts.length>1){const k=readRite(g.pts,g.rite);drawTrail(g.pts,RITE[k&&(k==='slash')===owns(g.rite.kind)?k:'no'],1)}")
r("if(e.code==='KeyB')choose(true);if(e.code==='KeyE')choose(false)});","if(e.code==='KeyB'||e.code==='KeyE'){const d=stunned();if(d&&(owns(d.kind)||!unrest()))choose(!owns(d.kind),d)}});")
# ---- the binding plays by itself now, not on top of a devil that lies there
i=s.index("  if(d.bye>0){if(Math.random()<30*dt)art.spark(p.x,.4,p.z,0x9d7bf5");j=s.index("  else if(dist2(p,P.position)>LEASH){if(d.mind){/* left alone",i);s=s[:i]+"  if(dist2(p,P.position)>LEASH){if(d.mind){/* left alone"+s[j+len("  else if(dist2(p,P.position)>LEASH){if(d.mind){/* left alone"):]
r("    if(d.stun){stunStep(d,dt);continue}","    if(d.bye>0){bindStep(d,dt);continue}\n    if(d.stun){stunStep(d,dt);continue}")
r("d.fear=0;d.caught=false;fogOff(d);d.g.visible=true;d.g.position.set(d.home.x,0,d.home.z)","d.fear=0;d.caught=false;d.vow=0;fogOff(d);d.g.visible=true;d.g.position.set(d.home.x,0,d.home.z)")
# ---- once the circle is closed it's hers, even if she goes through a door before the binding is done
r("function calm(){HUG.stop();target=null;","function calm(){HUG.stop();for(const d of demons)if(d.vow)taken(d,true);target=null;")
# ---- the hug: she asks for it, but it doesn't come running like the calm ones do. And nobody else can ask it meanwhile
r("  function ask(o,who){if(!able())return false;","  function ask(o,who,vow){if(!able())return false;")
r("if(who==='wild')WILD.invite(o);return true}","emb.vow=vow;if(who==='wild'&&!vow)WILD.invite(o);return true}")
# a thumb that has been resting on the stick all along doesn't cut this one short right away
r("return!(e.hold&&(e.ph!=='hug'||e.t<.9))};","return!(e.hold&&(e.ph!=='hug'||e.t<(e.vow?1.6:.9)))};")
r("for(const d of demons)if(d.mind&&!d.mad&&!d.fear&&!d.dead&&!d.stun)see(d,'wild');","for(const d of demons)if(d.mind&&!d.mad&&!d.fear&&!d.dead&&!d.stun&&!d.vow)see(d,'wild');")
# ---- it pops up again where the ring closed, and walks to her side from there
r("function summon(kind){","function summon(kind,at){")
r("pet.yaw=yaw;BESIDE.put(pet);\n","pet.yaw=yaw;BESIDE.put(pet);if(at){const p=at.g.position;pet.g.position.set(p.x,p.y,p.z);pet.yaw=Math.atan2(P.position.x-p.x,P.position.z-p.z);pet.by.rest=false}\n")
# ---- words
r("wear one out, then slash the smoke off to free it, or draw a circle to take it home as a companion.","wear one out, then draw a circle around it to give it a hug and take it home as a companion. If you already have one like it, slash the smoke off to free it.",s.count("wear one out, then slash the smoke off to free it, or draw a circle to take it home as a companion."))
r("Wear a berserk one out, slash the smoke off, and it is itself again.","Wear a berserk one out, take the smoke off with a slash or a circle, and it is itself again.")
