# how long each part of starting up takes, and the memory it holds. python3 perf.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,json,time
sys.path.insert(0,ROOT+'/tests')
from shots2 import session
s=open(sys.argv[1]).read()
def mark(a,n,before=True):
    global s
    if s.count(a)!=1:print('no mark',n,s.count(a));return
    t="(window.TM=window.TM||[]).push(['%s',performance.now()]);\n"%n;s=s.replace(a,t+a if before else a+t)
mark("const TAU=Math.PI*2;\nfunction makeArt","script")
mark("const renderer=new THREE.WebGLRenderer","scene")
mark("/* ---------- painted textures","textures")
mark("/* ---------- light ---------- */","light")
mark("/* ---------- the world ---------- */","world: unpack")
mark("const pathM=chart(","maps")
mark("/* ---------- models of buildings and things ---------- */","models")
mark("/* ---------- building the ground around you ---------- */","lists")
mark("/* ---------- air: lantern halos","air")
mark("/* ---------- characters ---------- */","characters")
mark("/* the witch: P is where she stands","game")
mark("/* ---------- pad ---------- */","pad")
mark("function body(kind)","devils")
mark("/* ---------- loop ---------- */","loop")
open('/tmp/perf.html','w').write(s)
async def f(pg):
    t=await pg.evaluate("()=>TM");e=await pg.evaluate("()=>performance.now()")
    for i,(n,v) in enumerate(t):print('%-16s %6.0f ms   +%.0f'%(n,v,(t[i+1][1] if i+1<len(t) else e)-v))
    print(await pg.evaluate("()=>{const a=[];for(const[n,r,f]of[['coven',-90,-92],['square',0,0],['church',33,16],['farm',156,-22],['forest',-150,150],['meadow',124,64],['marsh',-150,-72]]){const[x,z]=G.at(r,f),t=performance.now();G.art.near(x,z,1e9);const d=performance.now()-t;let n=0,m=0,c=0;for(const p of G.art.patches.values())for(const o of p.out){m++;n+=o.tris;c+=o.m.geometry.attributes.position.count}a.push([n&&[n,d.toFixed(0)+' ms',G.art.patches.size+' patches',m+' meshes',c+' corners']].flat().join(', ').replace(/^/,' '+n+': '))}return a}"))
    print('heap MB',await pg.evaluate("()=>Math.round(performance.memory.usedJSHeapSize/1e6)"))
asyncio.run(session('/tmp/perf.html',f,414,896,1))
