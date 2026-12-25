# small things are passable, big things are not: inside the coven and outside. python3 smalls.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,json
sys.path.insert(0,ROOT+'/tests')
from shots2 import session
SMALL=[('stool by the table',1.42,-.52,0),('second stool',1.62,1.02,0),('cushions',2.6,1.12,0),('chair',3.42,-.55,0),('books by the hearth',-.52,-1.37,0),('books by the stairs',1.5,2.98,0),('cat',-.45,2.62,0),('desk stool',.92,-3.02,0),('tea table',3.94,-2.92,0),('books by the armchair',4.42,-3.40,0),('sack',4.55,-2.2,0),('pumpkin',4.62,-1.55,0),('small pumpkin',4.18,-1.88,0),('basket',4.72,-.92,0),('plant',4.72,.28,0),('firewood',-.98,-2.34,0),('basket by the hearth',-.36,.72,0),('herb stool',-3.18,1.55,0),('herb pumpkin',-3.12,2.92,0),('pumpkin at the door',-.30,4.30,0),('jack at the door',.12,6.0,0),('parcels',-3.6,6.0,0),('pumpkin in the cellar way',4.59,3.47,0),('bucket',6.02,-.30,0),('cellar basket',7.3,.6,0),('sack in the cellar',6.65,1.62,0),('gallery books',-3.35,-3.33,1),('gallery books 2',.42,-3.33,1),('gallery chest',2.02,-3.75,1),('gallery plant',4.66,-3.42,1)]
BIG=[('hearth',-1.92,-.5,0),('round table',2.42,.10,0),('desk',1.0,-3.95,0),('armchair',3.06,-3.34,0),('herb bench',-4.0,1.8,0),('shelves',-2.8,-4.25,0),('crate',-.70,3.92,0),('barrel at the door',-3.86,3.76,0),('trunks',2.85,5.02,0),('barrel under the stairs',4.15,4.02,0),('kegs',5.4,-.9,0),('cellar barrel',7.40,-.5,0),('cellar crate',5.46,.76,0),('railing by the stairs',3.0,2.75,0)]
async def f(pg):
    e=pg.evaluate;await e(open(ROOT+'/tests/play.js').read())
    # she starts from free floor beside the thing, on every side of it, and walks straight at its middle
    js="""([x,z,up])=>{const free=(a,b)=>G.art.coven.room(a,b,up)>=(up?.15:.2)+.02,r=[];for(let k=0;k<12;k++){const a=k/12*Math.PI*2;for(const s of[.6,.8,1,1.3,1.7,2.1]){const X=x+Math.sin(a)*s,Z=z+Math.cos(a)*s;if(!free(X,Z))continue;G.in(X,Z,up,2);const p=G.P.position;let m=9;PLAY.go([[x,z]],{near:.05,max:s/2.2+.5,watch:()=>{m=Math.min(m,Math.hypot(p.x-x,p.z-z))}});r.push(m);break}}return r.length?[r.length,+Math.min(...r).toFixed(2)]:null}"""
    bad=0
    for n,x,z,u in (SMALL if len(sys.argv)<3 else []):
        q=await e(js,[x,z,u]);ok=bool(q) and q[1]<.16;bad+=not ok;print('%-26s'%n,'walks over it' if ok else 'BLOCKED',q)
    for n,x,z,u in (BIG if len(sys.argv)<3 else []):
        q=await e(js,[x,z,u]);ok=not q or q[1]>.2;bad+=not ok;print('%-26s'%n,'stops her' if ok else 'WALKS INTO IT',q)
    # up and down the stairs, leaning on either wall all the way: nothing on the wall may stop her
    walls="""([dir,rad])=>{const C=[.4,0],D=Math.PI/180;let a=dir>0?14:74;G.in(C[0]+Math.sin(a*D)*4.4,Math.cos(a*D)*4.4,0,5);const p=G.P.position,A=()=>Math.atan2(p.x-C[0],p.z-C[1])/D;let slow=0,worst=0,t=0,last=A(),where=0;while(t<8&&(dir>0?A()<74:A()>14)){const b=A()+dir*9;PLAY.steer(C[0]+Math.sin(b*D)*rad,C[1]+Math.cos(b*D)*rad);G.run(1);t+=1/60;const n=A();if(Math.abs(n-last)*D*4.2<.012)slow++;else{if(slow>worst){worst=slow;where=n}slow=0}last=n}PLAY.stop();return[+t.toFixed(1),+(Math.max(worst,slow)/60).toFixed(2),Math.round(slow>worst?last:where)]}"""
    for n,d,q in(('up, inner wall',1,3.6),('down, inner wall',-1,3.6),('up, outer rail',1,5.1),('down, outer rail',-1,5.1)):
        t,stuck,w=await e(walls,[d,q]);ok=stuck<.35 and t<7.5;bad+=not ok;print('stairs %-20s'%n,'smooth' if ok else 'STOPS HER','%.1fs, held up %.2fs near %d degrees'%(t,stuck,w))
    print('inside:',bad,'wrong')
    # outside: a few of every kind of small thing, and of the big ones. The sheep walk about now and step aside, herd_test.py looks after them
    if len(sys.argv)>2:return
    import random,os
    o=json.load(open(ROOT+'/page/cook.json'));random.seed(4);js="""([x,z,q])=>{const r=[];for(let k=0;k<8&&r.length<3;k++){const a=k/8*Math.PI*2+.3,s=q+.95,X=x+Math.sin(a)*s,Z=z+Math.cos(a)*s,R=(X-Z)*.70710678,F=-(X+Z)*.70710678;G.go(R,F,2);const p=G.P.position;if(Math.hypot(p.x-X,p.z-Z)>.03||G.art.waterAt&&G.art.waterAt(R,F)<.5)continue;let m=9;PLAY.go([[x,z]],{near:.05,max:s/2.2+.4,watch:()=>{m=Math.min(m,Math.hypot(p.x-x,p.z-z))}});r.push(m)}return r.length?+Math.min(...r).toFixed(2):null}"""
    worst=0
    for key,free in(('small',1),('big',0)):
        kinds={}
        for c in o[key]:
          if c[3]!='sheep':kinds.setdefault(c[3] or 'wall, fence or log',[]).append(c)
        for n,l in sorted(kinds.items(),key=lambda t:-len(t[1])):
            res=[(await e(js,c[:3]),c) for c in random.sample(l,min(len(l),12))];res=[(d,c) for d,c in res if d is not None]
            if not res:print('%-20s none could be tried'%n);continue
            good=sum(d<.12 if free else d>c[2]+.2 for d,c in res);bad2=len(res)-good;worst+=bad2;print('%-20s'%n,('walks over' if free else 'stopped by'),good,'of',len(res),'' if not bad2 else [(d,[round(v,1) for v in c[:3]]) for d,c in res if not(d<.12 if free else d>c[2]+.2)][:4])
    print('outside:',worst,'to look at')
if __name__=='__main__':asyncio.run(session(sys.argv[1],f,414,896,1))
