# fights that last, and that you can lose. wild/fierce.js has how they aim and what happens when they go wild
import re
# ---- how much they can take
for k,h in(("imp:{n:'Fangs'",170),("brute:{n:'The Bear'",300),("hexer:{n:'The Clown'",210),("boss:{n:'Death'",700),("fire:{n:'Fire'",290),("dark:{n:'The Dark'",290),("snake:{n:'The Snake'",280),("spider:{n:'The Spider'",290),("knife:{n:'Knives'",240),("storm:{n:'Lightning'",280)):
    m=re.search(re.escape(k)+r",hp:\d+,",s);r(m.group(0),k+",hp:%d,"%h)
r("max:k.hp,later:[]","max:k.hp*T.ehp,later:[]")
r("function reset(d){d.hp=d.max;","function reset(d){d.hp=d.max=d.k.hp*T.ehp;d.rage=d.more=d.trick=0;d.aim=null;")
# ---- three more sliders: how much they can take, how often they aim ahead of her, and from how much health on they go wild. Without the last two they fight like they used to
r("swipe:28,tele:1,edmg:1,cut:1,ccd:1,regen:9,","swipe:28,tele:1,edmg:1,cut:1,ehp:1,aim:.4,rage:.5,ccd:1,regen:9,")
r("['cut','Enemy cut-off speed',0,2,.1,'×'],","['cut','Enemy cut-off speed',0,2,.1,'×'],['ehp','Devil health',.3,3,.1,'×'],['aim','How often they aim ahead of you',0,1,.1,''],['rage','Go wild when worn down to',0,.9,.1,''],")
# ---- the attack pieces
i=s.index("/* attack pieces, combined into patterns below.");j=s.index("function body(kind){const o=art.demon(kind)");a=s[i:j]
def q(x,y,n=1):
    global a
    assert a.count(x)==n,(a.count(x),x[:110]);a=a.replace(x,y)
a=a.replace("*T.tele","*haste(d)")
q("const lerp=(a,b,t)=>a+(b-a)*t;",open(ROOT+'/page/wild/fierce.js').read()+"const lerp=(a,b,t)=>a+(b-a)*t;")
q("const w=wind*haste(d),a=d.yaw=toMe(d),x=d.g.position.x,z=d.g.position.z,W=d.r*2+.3;tele(d,'r',x,z,a,W,len+d.r,w,.09);d.wind=d.run.go=1;yield w;if(stuck(d)){yield .3;return}\n  d.wind=0;d.dash=",
  "const w=wind*haste(d),x=d.g.position.x,z=d.g.position.z,W=d.r*2+.3;d.yaw=toMe(d);follow(d,[tele(d,'r',x,z,d.yaw,W,len+d.r,w,.09)],w);d.wind=d.run.go=1;yield w;if(stuck(d)){yield .3;return}\n  const a=d.yaw;d.wind=0;d.dash=")
q("const w=wind*haste(d);tele(d,'c',d.g.position.x,d.g.position.z,0,r,0,w,.1);d.wind=1;yield w;d.wind=0;",
  "const w=wind*haste(d),m=tele(d,'c',d.g.position.x,d.g.position.z,0,r,0,w,.1);follow(d,[m],w,{walk:d.k.spd*1.1,near:r*.35});d.wind=1;yield w;d.wind=0;")
q("function* rays(d,as,wind,dmg){\n  const w=wind*haste(d),x=d.g.position.x,z=d.g.position.z;for(const a of as)tele(d,'r',x,z,a,.5,RAY,w,.2);d.wind=1;yield w;d.wind=0;\n  for(const a of as)strike(d.kind,'r',x,z,a,.5,RAY,.2,dmg);yield .3}",
  "function* rays(d,as,wind,dmg,aim){\n  const w=wind*haste(d),x=d.g.position.x,z=d.g.position.z,y=d.yaw,ms=as.map(a=>tele(d,'r',x,z,a,.5,RAY,w,.2));if(aim)follow(d,ms,w,{off:as.map(a=>a-y)});d.wind=1;yield w;d.wind=0;const k=d.yaw-y;\n  for(const a of as)strike(d.kind,'r',x,z,a+k,.5,RAY,.2,dmg);yield .3}")
q("yield* rays(d,[...Array(n)].map((_,i)=>a+(i-(n-1)/2)*gap),wind,dmg)}","yield* rays(d,[...Array(n)].map((_,i)=>a+(i-(n-1)/2)*gap),wind,dmg,1)}")
q("for(let i=0;i<n;i++){const x=P.position.x,z=P.position.z,w=wind*haste(d);tele(d,'c',x,z,0,r,0,w,.1);","for(let i=0;i<n;i++){const w=wind*haste(d),{x,z}=drop(w);tele(d,'c',x,z,0,r,0,w,.1);",2)
q("for(let i=0;i<n;i++){const x=P.position.x,z=P.position.z,w=wind*haste(d);tele(d,'c',x,z,0,r,0,w,.08);","for(let i=0;i<n;i++){const w=wind*haste(d),{x,z}=drop(w);tele(d,'c',x,z,0,r,0,w,.08);")
q("const w=wind*haste(d),a=d.yaw=toMe(d),x=d.g.position.x,z=d.g.position.z;tele(d,'r',x,z,a,1.1,len,w,.1);d.wind=1;yield w;\n  d.wind=0;d.w.ext",
  "const w=wind*haste(d),x=d.g.position.x,z=d.g.position.z;d.yaw=toMe(d);follow(d,[tele(d,'r',x,z,d.yaw,1.1,len,w,.1)],w);d.wind=1;yield w;\n  const a=d.yaw;d.wind=0;d.w.ext")
q("const p=d.g.position,a=d.yaw=toMe(d),w=wind*haste(d),X=p.x,Z=p.z;for(let i=0;i<n;i++){const q=1.9+i*step",
  "const p=d.g.position,w=wind*haste(d),X=p.x,Z=p.z,s=drop(w+gap*n*.3),a=d.yaw=Math.atan2(s.x-X,s.z-Z);for(let i=0;i<n;i++){const q=1.9+i*step")
q("const w=wind*haste(d),p=d.g.position,a=d.yaw=toMe(d),q=Math.min(7.5,dist2(p,P.position)),x=p.x+Math.sin(a)*q,z=p.z+Math.cos(a)*q;tele(d,'c',x,z,0,r,0,w+.3,.1);d.wind=d.run.go=1;yield w;if(stuck(d)){yield .3;return}\n  d.wind=0;",
  "const w=wind*haste(d),p=d.g.position,a=d.yaw=toMe(d),l=Math.min(7.5,dist2(p,P.position)),m=tele(d,'c',p.x+Math.sin(a)*l,p.z+Math.cos(a)*l,0,r,0,w+.3,.1);follow(d,[m],w+.3,{spot:1});d.wind=d.run.go=1;yield w;if(stuck(d)){yield .3;return}\n  const x=m.o.position.x,z=m.o.position.z,q=Math.hypot(x-p.x,z-p.z);d.aim=null;d.wind=0;")
# ---- one more trick for each of them, only once it has gone wild
WILD={
 'imp':("yield* lunge(d,3.2,.65,10);yield* lunge(d,3.2,.45,10)}]},","/* round and round, snapping */\n    wild:function*(d){for(const w of[.6,.42,.42,.42])yield* lunge(d,3.6,w,10)}},"),
 'brute':("far:[function*(d){yield* rush(d,.8,16);yield* slam(d,2.9,.8,20)}]},","far:[function*(d){yield* rush(d,.8,16);yield* slam(d,2.9,.8,20)}],\n    /* misses you, turns round and comes again */\n    wild:function*(d){yield* rush(d,.8,16);yield* rush(d,.75,16);yield* slam(d,3,.8,20)}},"),
 'hexer':("function*(d){yield* rain(d,2,1.5,1.1,.6,14)}]},","function*(d){yield* rain(d,2,1.5,1.1,.6,14)}],\n    /* lines, then more lines exactly in between */\n    wild:function*(d){yield* fan(d,3,.40,.85,10);yield* fan(d,4,.40,.55,10);yield* fan(d,3,.40,.55,10)}},"),
 'boss':("function*(d){yield* fan(d,5,.3,.8,12);yield* lunge(d,5,.7,18)}]},","function*(d){yield* fan(d,5,.3,.8,12);yield* lunge(d,5,.7,18)}],\n    wild:function*(d){yield* lunge(d,5.5,.8,18);yield* lunge(d,5.5,.5,18);yield* burst(d,12,.5,.7,12);yield* burst(d,12,0,.5,12)}},"),
 'fire':("function*(d){yield* fan(d,2,.62,.8,10);yield* lunge(d,4.6,.6,14)}]},","function*(d){yield* fan(d,2,.62,.8,10);yield* lunge(d,4.6,.6,14)}],\n    /* a ring of flames around you, open on its side, and in it comes */\n    wild:function*(d){const{x,z}=P.position,a=toMe(d);for(let i=0;i<7;i++){if(i===3||i===4)continue;const b=a+(i+.5)*.8976;later(d,'c',x+Math.sin(b)*2.7,z+Math.cos(b)*2.7,1.05,0,1.0,10)}d.wind=1;yield .5*haste(d);d.wind=0;yield* lunge(d,6.4,.75,16);yield* lunge(d,5.2,.5,14)}},"),
 'dark':("yield* lunge(d,reach(),1.1,12);yield* lunge(d,reach(),.65,12)}]},","yield* lunge(d,reach(),1.1,12);yield* lunge(d,reach(),.65,12)}],\n    /* the other way round: from far out to right beside it, and the last bit is where you hid from the rest */\n    wild:function*(d){const p=d.g.position,x=p.x,z=p.z;later(d,'o',x,z,7.2,4.4,1.3,12);later(d,'o',x,z,4.6,2.1,1.95,12);later(d,'c',x,z,2.3,0,2.65,14);d.wind=1;yield 2.65*haste(d);d.wind=0;yield .3}},"),
 'snake':("reach:8.4,far:[function*(d){yield* bite(d,8.4,.95,16)}]},","reach:8.4,far:[function*(d){yield* bite(d,8.4,.95,16)}],\n    wild:function*(d){yield* sow(d,'venom',2,1.4,.8,.3,8);yield* bite(d,7.8,.6,12);yield* bite(d,7.8,.42,12);yield* bite(d,8.4,.55,14)}},"),
 'spider':("function*(d){yield* sow(d,'web',2,1.8,1,.5,6);yield* pounce(d,1.9,.6,14)}]},","function*(d){yield* sow(d,'web',2,1.8,1,.5,6);yield* pounce(d,1.9,.6,14)}],\n    wild:function*(d){yield* pounce(d,1.8,.7,12);yield* sow(d,'web',2,1.7,.8,.3,6);yield* pounce(d,1.9,.45,14);yield* pounce(d,1.9,.45,14)}},"),
 'knife':("function*(d){yield* slam(d,2.4,.6,12);yield* lunge(d,5.6,.45,12)}]},","function*(d){yield* slam(d,2.4,.6,12);yield* lunge(d,5.6,.45,12)}],\n    wild:function*(d){yield* star(d,1.05,.14,12);yield* lunge(d,5.6,.5,12);yield* star(d,.85,.14,12)}},"),
 'storm':("function*(d){yield* slam(d,2.9,1,16);yield* bolts(d,2,1.3,.75,.4,12)}]}};","function*(d){yield* slam(d,2.9,1,16);yield* bolts(d,2,1.3,.75,.4,12)}],\n    wild:function*(d){yield* march(d,7,1.35,1,.8,.09,12);yield* march(d,7,1.35,1,.6,.09,12);yield* bolts(d,3,1.3,.7,.3,12)}}};"),
}
for k,(x,y) in WILD.items():
    n=a.index(" %s:{n:"%k);assert a[n:].count(x)>=1,k;m=a.index(x,n);head=x[:x.rindex("]}")]
    a=a[:m]+(y if y.startswith(x[:12]) else head+"],\n    "+y)+a[m+len(x):]
s=s[:i]+a+s[j:]
r("teles.push({d,kind,o,w,l,t:0,dur,hold})}","const t={d,kind,o,w,l,t:0,dur,hold};teles.push(t);return t}")
r("function clearOf(d){","function clearOf(d){d.aim=null;")
# ---- what it does with all that
r("  const half=share(.5,dt);\n  for(const d of demons){","  readHer(dt);\n  const half=share(.5,dt);\n  for(const d of demons){")
r("      if(d.rush)rushStep(d,q);\n      d.wait-=q;","      if(d.rush)rushStep(d,q);\n      if(d.aim)aimStep(d,q);\n      d.wait-=q;")
r("d.wait=d.k.rest*(.8+Math.random()*.4)*(foes>1?.6+.4*foes:1)}else d.wait+=r.value}}","d.wait=d.k.rest*(.8+Math.random()*.4)*(foes>1?.6+.4*foes:1);\n          /* wild: hardly any rest, and sometimes none at all */\n          if(d.rage){d.wait*=.62;if(d.trick>1)d.wait=.15;else if(!d.more&&dice()<.35){d.more=1;d.wait=.2}else d.more=0}}else d.wait+=r.value}}")
r("if(d.wait<=0&&L){let i=Math.floor(Math.random()*L.length);","if(d.wait<=0&&L&&d.rage&&d.trick!==1&&(d.trick>1||dice()<.5)){d.trick=1;d.run=d.k.wild(d);d.wait=0}\n        else if(d.wait<=0&&L){d.trick=0;let i=Math.floor(Math.random()*L.length);")
r("knock(d,n);wake(d);\n  if(d.hp<=0)stun(d)}","knock(d,n);wake(d);\n  if(d.hp<=0)stun(d);else if(d.fear&&!d.caught&&!d.rage&&d.hp<=d.max*T.rage)enrage(d)}")
r("d.mad=false;d.hp=d.max;d.run=null;d.wind=0;","d.mad=false;d.hp=d.max;d.rage=0;d.run=null;d.wind=0;")
# ---- how you can tell: more smoke, brighter eyes, a notch on its bar, and the bar turns red
r("d.fogT+=d.stun?.19:.075;","d.fogT+=d.stun?.19:d.rage?.048:.075;")
r("(o.fear&&!stun?.7:0);o.heat.value","(o.fear&&!stun?.7:0)+(o.rage&&!stun?.9:0);o.heat.value")
r("gauge(x,y,w,Math.max(0,d.hp/d.max),d===target?'#b99bff':'#8d6bd0');","gauge(x,y,w,Math.max(0,d.hp/d.max),d.rage?d===target?'#ff7d9a':'#d85a7c':d===target?'#b99bff':'#8d6bd0');if(!d.rage&&d.fear&&!d.caught&&T.rage>0){ctx.fillStyle=INK;ctx.fillRect(x-w/2+w*T.rage-1,y-3,2,6)}")
# ---- a friend that only caught the fear can take half as much, and it doesn't go wild
r("d.fear=.8;d.caught=true;fogOff(d);","d.fear=.8;d.caught=true;d.hp=d.max=d.k.hp*T.ehp*.5;fogOff(d);")
r("rouse(d);else{d.fear=0;d.caught=false}}","rouse(d);else{d.fear=0;d.caught=false;d.hp=d.max=d.k.hp*T.ehp}}")
r("if(d.caught){d.caught=false;d.fear=0}}","if(d.caught){d.caught=false;d.fear=0;d.hp=d.max=d.k.hp*T.ehp}}")
