# taps on people from all sides, 5 m away: does she get to them, whatever is in between? python3 story_round.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys,math;sys.path.insert(0,ROOT+'/tests')
import tl
async def fn(pg):
    ev=pg.evaluate;await ev("G.TUTOR.tale.jump(5);G.run(400)");ok=0;n=0;bad=[]
    for kind in('seamstress','baker','farmer','innkeeper','shepherd','girl','woodcutter','priest'):
        for a in range(8):
            r=await ev("""([k,a])=>{const p=G.TOWN.folk.find(p=>p.kind===k);if(!p||!p.o||p.inside)return null;const P=G.P.position;let x=p.x+Math.sin(a*.785)*5,z=p.z+Math.cos(a*.785)*5;P.set(x,0,z);G.run(12);p.t=30;x=P.x;z=P.z;const d=Math.hypot(p.x-x,p.z-z);if(!G.TALK.ask(p))return['no'];let t=0;while(t<720&&G.TALK.on()&&!G.TALK.talks()){G.run(1);t++}const y=G.TALK.talks(),l=Math.hypot(p.x-P.x,p.z-P.z);G.TALK.stop&&G.TALK.stop();if(y){/* leave */let n=0;while(G.TALK.on()&&n++<60){G.run(40);G.TALK.leave?G.TALK.leave():0}}return[y,+d.toFixed(1),+(t/60).toFixed(1),+l.toFixed(1)]}""",[kind,a])
            if not r:continue
            n+=1
            if r[0] is True:ok+=1
            else:bad.append((kind,a,r))
    print(ok,'of',n);print(bad[:20]);print(await ev("G.TUTOR.oops"))
tl.go(sys.argv[1],fn)
