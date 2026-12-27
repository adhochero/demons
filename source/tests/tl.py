# helpers for testing the story: t(page, fn, ...) opens it with everything the tests need in G
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,json
sys.path.insert(0,ROOT+'/tests')
import shots2
shots2.HOOK=shots2.HOOK.replace("G.run(1);\n}","Object.assign(G,{TUTOR,TALK,BAG,NAVE,SCENE,EVE,HERD,MILL,LINES,TOWN,STAGE,WORRY,HUG,SHADE,over,berserk,busy,say,unrest,onScreen,gest:typeof gest==='undefined'?null:gest,JOBS:typeof JOBS==='undefined'?null:JOBS,get emb(){return emb},get cx(){return cx},get cy(){return cy},get dg(){return dg}});G.run(1);\n}")
assert 'STAGE,WORRY' in shots2.HOOK
def go(page,fn,w=390,h=844,dpr=1,init=None):asyncio.run(shots2.session(page,fn,w,h,dpr,True,init or shots2.KNOWS))
BASE="""()=>{const out={ch:G.sv.ch,did:G.sv.did.join(' '),bag:JSON.stringify(G.sv.bag),brew:G.sv.brew,oops:G.TUTOR.oops.slice(-3),room:G.room,nave:G.NAVE.in,mark:G.TRAIL.mark&&G.TRAIL.mark.n,tip:document.getElementById('tip').classList.contains('gone')?'':document.getElementById('tip').textContent,shout:document.getElementById('shout').hidden||document.getElementById('shout').classList.contains('off')?'':document.getElementById('shout').textContent,at:(()=>{const p=G.P.position,R=G.at(1,0),F=G.at(0,1);return[+(p.x*R[0]+p.z*R[1]).toFixed(1),+(p.x*F[0]+p.z*F[1]).toFixed(1)]})(),talks:G.TALK.on(),run:G.TUTOR.run&&G.TUTOR.run.name_};return out}"""
