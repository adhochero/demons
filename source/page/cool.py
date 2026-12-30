# No more mana. A spell has its cooldown and that's it, so she can keep fighting instead of running around until there's enough again. Runs last
import re as _re
# ---- the numbers. Whoever has changed something on the tune page before starts from the new ones, once
r("aim:.4,rage:.5,ccd:1,regen:9,crowd:.5,back:45,last:2,jobs:2,gift:90,cheer:45,c0:15,k0:.6,d0:12,c1:45,k1:7,d1:45,c3:25,k3:8,c2:20,k2:10};",
  "aim:.4,rage:.5,ccd:1,crowd:.42,back:7,last:2,jobs:2,gift:10,cheer:5,k0:.9,d0:9,k1:7,d1:45,k3:8,k2:10};")
r("if(!o.rest23){delete o.drain;delete o.rest}","if(!o.rest23){delete o.drain;delete o.rest}if(!o.cool)for(const k of['k0','k1','k2','k3','d0','d1','ehp','crowd','back','gift','cheer'])delete o[k];")
r("T.pop60=T.rest23=1;","T.pop60=T.rest23=T.cool=1;")
for k,n in(('Bolt (swipe up)','c0'),('Blast (swipe right)','c1'),('Frost (swipe left)','c3'),('Ward (swipe down)','c2')):
    m=_re.search(r"\['"+n+r"','Mana',0,\d+,1,''\],",s);assert m,n;s=s.replace(m.group(0),'',1)
r("['regen','Mana refill',2,25,1,'per s'],","")
for a,b in(("['back','Mana back when one of several goes down',0,100,5,'']","['back','Cooldowns shorter when one of several goes down',0,12,1,'s']"),):r(a,b)
m=_re.search(r"\['gift','[^']*',0,100,5,''\]",s);assert m;s=s.replace(m.group(0),"['gift','Cooldowns shorter when Death goes wild',0,12,1,'s']")
m=_re.search(r"\['cheer','[^']*',0,100,5,''\]",s);assert m;s=s.replace(m.group(0),"['cheer','Cooldowns shorter when somebody calls out to her',0,12,1,'s']")
# ---- her
r("const me={hp:100,mp:100,","const me={hp:100,")
r("  if(me.mp<T['c'+i])return deny(i,'Low mana');\n","")
r("if(i===2){me.mp-=T.c2;me.cd[2]=T.k2;","if(i===2){me.cd[2]=T.k2;")
r("  me.mp-=T['c'+i];me.cd[i]=T['k'+i];","  me.cd[i]=T['k'+i];")
r("me.cast=0;me.mp-=T.c1;me.cd[1]=T.k1;","me.cast=0;me.cd[1]=T.k1;")
r("  me.mp=Math.min(100,me.mp+T.regen*dt);\n","")
s=s.replace("me.hp=me.mp=100;","me.hp=100;")
r("ok=cd<=0&&me.mp>=T['c'+i],full","ok=cd<=0,full")
r("$('mp').style.width=me.mp+'%';","")
# what comes flying over to her makes her spells ready sooner
r("each one that goes down while the others go on gives her back what the next Blast costs. It flies over to her","each one that goes down while the others go on makes her spells ready sooner, so the next Blast is there right away. It flies over to her")
r("if(!me.down)me.mp=Math.min(100,me.mp+g.n);","if(!me.down)for(let k=0;k<4;k++)me.cd[k]=Math.max(0,me.cd[k]-g.n);")
r("/* and that gives her some of her magic back */","/* and that makes her spells ready sooner */")
# ---- the bar
m=_re.search(r'<div role="img" aria-label="Mana"><i id="mp"></i><svg.*?</svg></div>',s,_re.S);assert m;s=s.replace(m.group(0),'',1)
r("#mp{background-color:#8b8cf6}","")
r(".no-mana #bars>div:nth-child(2),.no-stam #bars>div:nth-child(3)",".no-stam #bars>div:nth-child(2)")
# ---- the first day: there is nothing to learn about it any more
n=s.count("'heart','mana','s0'");assert n>6,n;s=s.replace("'heart','mana','s0'","'heart','s0'")
r("give('heart','mana');me.mp=100;","give('heart');")
r("for(const k of['map','stam','mana','heart','book','bag'])","for(const k of['map','stam','heart','book','bag'])")
r("  const fill=i=>{me.mp=Math.max(me.mp,Math.min(100,T['c'+i]+6))};\n","")
r("As long as the hint is there she has the mana for it, whatever else she casts in between. And if something should still keep her from it, time goes on after a while","If something should keep her from it, time goes on after a while")
r("{fill(1);if(target!==d)target=d;yield 0}","{if(target!==d)target=d;yield 0}")
r("{fill(2);yield 0}","yield 0;")
r("{fill(3);if(target!==d)target=d;yield 0}","{if(target!==d)target=d;yield 0}")
r("while managing mana and cooldowns","while watching their cooldowns")
# ---- swiped a moment too early: it goes off as soon as it's ready
r("if(me.cd[i]>0)return deny(i,'Not ready');","if(me.cd[i]>0){if(me.cd[i]<.38){me.soon=[i,now2];return}return deny(i,'Not ready')}")
r("me.bad[i]=Math.max(0,me.bad[i]-dt)}\n","me.bad[i]=Math.max(0,me.bad[i]-dt)}\n  if(me.soon){const[i,t]=me.soon;if(now2-t>.6||me.down)me.soon=null;else if(me.cd[i]<=0){me.soon=null;cast(i)}}\n")
# ---- the devils: she can go on all the time now, so they take longer to wear down. A fight lasts about as long as it did (duel.py)
for k,a,b in(('imp',170,145),('brute',300,340),('hexer',210,235),('boss',420,455),('fire',290,330),('dark',290,335),('snake',280,320),('spider',290,335),('knife',240,270),('storm',280,320)):
    m=_re.search(r"\b"+k+r":\{n:'[^']+',hp:"+str(a)+",",s);assert m,k;s=s.replace(m.group(0),m.group(0).replace('hp:%d,'%a,'hp:%d,'%b),1)
r("KINDS.fallen={n:'The Angel',hp:600,","KINDS.fallen={n:'The Angel',hp:660,")
r("d.max=d.hp=78;","d.max=d.hp=63;")
r("h=ambush('imp',{hp:165})","h=ambush('imp',{hp:140})");r("{fear:1,hp:150,easy:1}","{fear:1,hp:125,easy:1}");r("h=ambush('imp',{hp:150})","h=ambush('imp',{hp:125})");r("{hp:120,easy:1,wakes:0}","{hp:100,easy:1,wakes:0}")
r("{fear:1,hp:235,wakes:8.5}","{fear:1,hp:265,wakes:8.5}");r("{fear:1,hp:285,wakes:8}","{fear:1,hp:330,wakes:8}");r("{fear:1,hp:420,wakes:9.5}","{fear:1,hp:455,wakes:9.5}")
assert "me.mp" not in s and "'mana'" not in s and "Low mana" not in s
