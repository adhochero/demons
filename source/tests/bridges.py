import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,json
sys.path.insert(0,ROOT+'/tests')
from shots2 import session
o=json.load(open(ROOT+'/page/cook.json'));X=o['cross']
async def f(pg):
    e=pg.evaluate;await e(open(ROOT+'/tests/play.js').read());await e("()=>{document.getElementById('tip').style.display='none'}")
    for n,(r,ff,_,w,nx,ny) in X.items():
        q=await e("""([r,f,nx,ny])=>{const A=G.at(r-nx*9,f-ny*9),B=G.at(r+nx*9,f+ny*9);const o=[];for(const[S,E]of[[A,B],[B,A]]){G.goOut(S[0],S[1],.8);let hi=0,t=0,side=0;while(t<8){const q=PLAY.steer(E[0],E[1],false);if(q<.5)break;G.run(1);t+=1/60;hi=Math.max(hi,G.P.position.y);const dx=G.P.position.x-(A[0]+B[0])/2,dz=G.P.position.z-(A[1]+B[1])/2,L=Math.hypot(B[0]-A[0],B[1]-A[1]),u=[(B[0]-A[0])/L,(B[1]-A[1])/L];side=Math.max(side,Math.abs(-dx*u[1]+dz*u[0]))}o.push([t<8?'over':'STUCK',+t.toFixed(1),'high '+hi.toFixed(2),'aside '+side.toFixed(2)])}PLAY.stop();return o}""",[r,ff,nx,ny]);print(n,q)
        # now push sideways in the middle: the rails must hold
        print('   rails',await e("""([r,f,nx,ny])=>{const o=[];for(const s of[1,-1]){const[x,z]=G.at(r,f);G.goOut(x,z,.8);G.run(2);const E=G.at(r-ny*9*s,f+nx*9*s);for(let i=0;i<150;i++){PLAY.steer(E[0],E[1],true);G.run(1)}PLAY.stop();const p=G.P.position;o.push(+Math.hypot(p.x-x,p.z-z).toFixed(2))}return o}""",[r,ff,nx,ny]))
        if n in('north','west','camp','deep'):
            await e("([r,f])=>{const[x,z]=G.at(r,f);G.goOut(x,z,.8);G.run(30);G.draw()}",[r,ff]);await pg.screenshot(path=f'/tmp/b_{n}.png')
    print('landing',await e("""()=>{const[x,z]=G.at(52.4,-128);G.goOut(x,z,.8);const E=G.at(52.4,-160);for(let i=0;i<300;i++){PLAY.steer(E[0],E[1],true);G.run(1)}PLAY.stop();const p=G.P.position;return[(p.x-p.z)*.70711,-(p.x+p.z)*.70711,p.y]}"""))
    await e("()=>{G.run(30);G.draw()}");await pg.screenshot(path='/tmp/b_dock.png')
asyncio.run(session(sys.argv[1],f,414,896,1.5))
