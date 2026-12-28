# When she goes down the hunter finds her, and she wakes up by his fire. What she had picked stays where she fell. Runs after walls.py. The scene is in tale/camp.js, the bundle in tale/bag.js
_=open(ROOT+'/page/tale/camp.js').read()
import re as re_;SITES_=re_.search(r'const SITES=(\[\[.*?\]\]),',_).group(1)
r("    /* ================= running it ================= */\n    let again=0;",_+"    /* ================= running it ================= */\n    let again=0;")
r("    function step(dt){step2(dt);jobStep(dt);leaving_()}","    function step(dt){step2(dt);campStep(dt);jobStep(dt);leaving_()}")
# whatever the story is in the middle of waits until she's on her feet again
r("      if(run_&&(!run||acts)){rest-=dt;","      if(run_&&!camp_&&(!run||acts)){rest-=dt;")
r("    function halt(){const g=run_;run_=null;","    function halt(){campHalt();const g=run_;run_=null;")
r("    return{step,halt,jump,PARTS:PARTS_,did,note,","    return{step,halt,jump,found,/* 1 while she lies there */get lies(){return lies_},FIRE:FIRE_,SITES,PARTS:PARTS_,did,note,")
r("sv.did=[...d];sv.bag={...bag};","sv.did=[...d];sv.bag={...bag};sv.lost=[];")
r("if(!kept){sv.ch=0;sv.did=[];sv.bag={};sv.brew=null}","if(!kept){sv.ch=0;sv.did=[];sv.bag={};sv.brew=null;sv.lost=[];sv.camp=sv.fire=0}")
# she goes down
r("if(!TUTOR.down())say('You went down. Back to the coven…')","if(!TUTOR.down())say('Everything goes dark…',3)")
r("me.cd.fill(0);me.ward=0;st.v=100;goHome()})}","me.cd.fill(0);me.ward=0;st.v=100;if(!TUTOR.tale.found())goHome()})}")
# it stays dark a little longer
r("trip.t<.36?1:1-(trip.t-.36)/.32;","trip.t<.36+(trip.hold||0)?1:1-(trip.t-.36-(trip.hold||0))/.32;")
# how she lies there: on her side, with her eyes closed
r("roll.rotation.z=me.down?Math.min(1,(1.8-me.down)*4)*1.45:0;","roll.rotation.z=me.down?Math.min(1,(1.8-me.down)*4)*1.45:TUTOR.tale.lies*1.45;")
r("hero.mood=hk>.65&&hs.hat<.3?'happy':","hero.mood=TUTOR.tale.lies>.55?'blink':hk>.65&&hs.hat<.3?'happy':")
r("(dg?-1.1:me.down?-.3*q:w*lf)","(dg?-1.1:me.down||TUTOR.tale.lies>.3?-.3*q:w*lf)")
r("dg?-1.2:me.down?-.2:lerp(","dg?-1.2:me.down||TUTOR.tale.lies>.3?-.2:lerp(")
r("(me.down?.5:0)+Math.sin(now2*2.3)*.02","(me.down?.5:TUTOR.tale.lies>.3?-.44:0)+Math.sin(now2*2.3)*.02")
# whoever sits stays where they are, even if she stands right next to them
r("    if(q<.74&&!p.talk)K.move(p,","    if(q<.74&&!p.talk&&!p.sits)K.move(p,")
# ---- Death: no getting up again right where she fell. It isn't the last fight
r("goto_(146.6,252,'the old ruin');revive=()=>'It isn’t over yet.';let t=0,ok=0;","goto_(146.6,252,'the old ruin');let t=0,ok=0;")
r("revive=h&&near(...DEATH,30)?()=>'It isn’t over yet.':null;yield .2}\n        revive=null;unaim();","yield .2}\n        unaim();")
# ---- what's saved
r("know:[],free:[],seen:[],vow:null,","know:[],free:[],seen:[],vow:null,/* what lies where she went down, and how often the hunter has carried her */lost:[],camp:0,/* which of his spots he's at */fire:0,")
r("sv.jobs=o.jobs;sv.cures=o.cures;","sv.lost=(Array.isArray(o.lost)?o.lost:[]).filter(q=>q&&q.x===+q.x&&q.z===+q.z&&q.bag&&typeof q.bag==='object').slice(0,6).map(q=>{const b={};for(const k of['knitbone','bark','fireweed','skullcap','redcap','foxcap','bun','cattail','lavender','mallow','berries'])if(q.bag[k]>0)b[k]=Math.min(99,Math.floor(q.bag[k]));return{x:+q.x,z:+q.z,bag:b}}).filter(q=>Object.keys(q.bag).length);sv.camp=o.camp>0?Math.floor(o.camp):0;sv.fire=o.fire>0&&o.fire<__N__?Math.floor(o.fire):0;sv.jobs=o.jobs;sv.cures=o.cures;".replace('__N__',str(len(eval(SITES_)))))
# ---- the camp is a place: his fire, the tent and the log he sits on are in the way. The lights that lead her go around every spot he uses
r("/* the whole country as squares of a metre, for finding the way:","""/* the hunter's camp isn't in the packed world. What stands there, right and up from his fire, and how far around it nobody walks. at: which of his spots he's at */
const CAMP={at:-1,o:[[0,0,.52],[-.1,2.45,.50],[.9,2.45,.50],[-.15,3.3,.52],[.95,3.3,.52],[.4,3.8,.50],[1.25,.25,.18],[2,.32,.18],[-1.35,2.7,.34]],all:[]};CAMP.sites=__SITES__.map(([r,f])=>CAMP.o.map(([a,b,q])=>[...W(r+a,f+b),q]));CAMP.all=CAMP.sites.flat();
/* the whole country as squares of a metre, for finding the way:""".replace('__SITES__',SITES_))
r("  for(let k=0;k<bumps.N;k++){const x=bumps.x[k],z=bumps.z[k],q=bumps.q[k]+.36,","  for(let k=0;k<bumps.N+CAMP.all.length;k++){const o=CAMP.all[k-bumps.N],x=o?o[0]:bumps.x[k],z=o?o[1]:bumps.z[k],q=(o?o[2]:bumps.q[k])+.36,")
i=s.index("function bump(p,r,swims){");j=s.index("d=Math.hypot(dx,dz),q=bumps.q[k]+r;if(d<q&&d>1e-4){p.x=bumps.x[k]+dx/d*q;p.z=bumps.z[k]+dz/d*q}}}",i)
e=j+len("d=Math.hypot(dx,dz),q=bumps.q[k]+r;if(d<q&&d>1e-4){p.x=bumps.x[k]+dx/d*q;p.z=bumps.z[k]+dz/d*q}}}")
s=s[:e]+"\n  const H=CAMP.sites[CAMP.at];if(H&&Math.abs(p.x-H[0][0])<9&&Math.abs(p.z-H[0][1])<9)for(const[x,z,k]of H){const dx=p.x-x,dz=p.z-z,d=Math.hypot(dx,dz),q=k+r;if(d<q&&d>1e-4){p.x=x+dx/d*q;p.z=z+dz/d*q}}"+s[e:]
r("return{X_:{SOFT,mesh,group},coven,goIn,U,EDGE,W,bump,survey,","return{X_:{SOFT,mesh,group},coven,goIn,U,EDGE,W,CAMP,bump,survey,")
r("const PLACES=[","const PLACES=[['The hunter’s fire',-137.3,102.8,7],")
# ---- on the map, once she has been there: his tent and the fire in front of it. And the bundle has a picture of its own, like everything she's looking for
r("$('fears').className=l.length>9?'many':'';$('fears').innerHTML=","$('fears').className=l.length>9?'many':'';$('fears').innerHTML=campMark()+")
r("/* dark smoke over the places where one has gone berserk, as far as she knows.","""const campAt=()=>[CHART.X(TUTOR.tale.FIRE[0]),CHART.Y(TUTOR.tale.FIRE[1])],campMark=()=>{if(!sv.camp)return'';const[x,y]=campAt();return`<svg class="camp" viewBox="0 0 44 34" style="left:${(x/CHART.W*100).toFixed(2)}%;top:${(y/CHART.H*100).toFixed(2)}%"><path d="M4 29L16 6l11 20" fill="#f3e2b9" stroke="#43283f" stroke-width="2.400" stroke-linejoin="round" stroke-linecap="round"/><path d="M13.500 2.500L16 6l3-3.500M16 6l-3 23M4 29h9" fill="none" stroke="#43283f" stroke-width="2.100" stroke-linecap="round"/><path d="M34 12c1 5 6 7 6 12 0 4-3 6-6.500 6S27 28 27 24c0-3 2-4 2.500-7 2 1 2.500 2 3 3.500 1.500-2 2-5 1.500-8.500Z" fill="#d9622b" stroke="#43283f" stroke-width="2.100" stroke-linejoin="round"/><path d="M27 31.500l13 1.500M28 33l11-3" stroke="#43283f" stroke-width="2" stroke-linecap="round"/></svg>`};
/* dark smoke over the places where one has gone berserk, as far as she knows.""")
r("for(const p of BAG.pins())if(Math.hypot(x-CHART.X(p.r),y-CHART.Y(p.f))*b.width/CHART.W<20)return TRAIL.set(p.r,p.f,p.n);","for(const p of BAG.pins())if(Math.hypot(x-CHART.X(p.r),y-CHART.Y(p.f))*b.width/CHART.W<20)return TRAIL.set(p.r,p.f,p.n);if(sv.camp){const[a,c]=campAt();if(Math.hypot(x-a,y-c)*b.width/CHART.W<18)return TRAIL.set(TUTOR.tale.FIRE[0],TUTOR.tale.FIRE[1]-1.6,'the hunter’s fire')}")
r("$('maphint').textContent=BAG.pins().length&&!m?'The pictures show where things grow. Tap one to go there.'","$('maphint').textContent=sv.lost.length&&!m?'The bundle is what you dropped. Tap it to go there.':BAG.pins().length&&!m?'The pictures show where things grow. Tap one to go there.'")
r("#fears .grows{filter:none!important;","#fears .camp{filter:none!important;animation:none!important;width:38px!important;height:29px!important;margin:-20px 0 0 -16px}#fears .grows{filter:none!important;")
r("say(mark.n?'You’ve reached '+mark.n+'.':'You’re there.');clear()}","say(mark.n===BAG.LOST?'There it is.':mark.n?'You’ve reached '+mark.n+'.':'You’re there.');clear()}")
