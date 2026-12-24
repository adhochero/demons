# runs the recorder page once and saves everything the live game needs from it
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,json,base64,time
import numpy as np
sys.path.insert(0,ROOT+'/tests')
from shots import session
# small things are only there to look at: nobody bumps into them. Stones count as small when they are lower than half a metre
SMALL={'pumpkin','pumpkinB','pumpkinC','jack','basket','basketB','potA'}
def small(name,height):return name in SMALL or name in('rock','rockB') and height<.5
B64="""a=>{const u=new Uint8Array(a.buffer,a.byteOffset,a.byteLength);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)}"""
async def main():
    async def g(pg):
        J=lambda e:pg.evaluate("()=>JSON.stringify(%s)"%e)
        o={}
        for k in('inst','raised','ball','card','fall','custom','ao','litter','lampg','wood'):o[k]=json.loads(await J('REC.'+k))
        o['stands']=json.loads(await J("REC.stands.map(q=>{const B=q.B,c=k=>k&&{p:k.p,n:k.n,t:k.t,g:k.g,s:k.s,ix:k.ix};return{name:q.name,seed:q.seed,plain:q.plain,lamp:B.lamp,smoke:B.smoke,foot:B.foot,tall:B.tall,door:B.door||null,geo:q.name?null:{o:c(B.o),skin:c(B.skin),leaf:B.leaf}}})"))
        o['seeds']=json.loads(await J('SEEDS'))
        C=json.loads(await J('FN.cols.map(c=>[c.x,c.z,c.r,c.n||"",c.h||9])'));o['cols']=[c[:3] for c in C if not small(*c[3:])];o['small']=[c[:4] for c in C if small(*c[3:])];o['big']=[c[:4] for c in C if not small(*c[3:])];print('blocks the way',len(o['cols']),'small things you walk past',len(C)-len(o['cols']));o['glows']=json.loads(await J('FN.glows'));o['smoke']=json.loads(await J('FN.SMOKE'))
        o['cross']=json.loads(await J('FN.CROSS'));o['roads']=json.loads(await J('FN.ROADS'));o['yards']=json.loads(await J('FN.YARDS'));o['clear']=json.loads(await J('FN.CLEAR'));o['homes']=json.loads(await J('FN.HOMESTEADS'));o['trees']=json.loads(await J('FN.TREES'));o['placed']=json.loads(await J('FN.PLACED'))
        o['gorge']=json.loads(await J("(()=>{const g=FN.gorgeWater();return{p:[...g.attributes.position.array],ix:[...g.index.array]}})()"))
        json.dump(o,open('cook.json','w'))
        for m in('field','land','zone','glow'):
            a=np.frombuffer(base64.b64decode(await pg.evaluate("()=>(%s)(new Uint8Array(MAPS.%s.map(v=>Math.max(0,Math.min(255,Math.round(v*255))))))"%(B64,m))),np.uint8);n=int((len(a)//4)**.5);np.save(m+'.npy',a.reshape(n,n,4))
        # plain grids, a metre apart, in the world's own x and z: water, edge of the world, paths, fields and paving
        a=np.frombuffer(base64.b64decode(await pg.evaluate("""()=>{const N=720,o=new Float32Array(N*N*5),F={x:-.70710678,z:-.70710678},R={x:.70710678,z:-.70710678};for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=i+.5-360+F.x*80,z=j+.5-360+F.z*80,r=R.x*x+R.z*z,f=F.x*x+F.z*z,q=(j*N+i)*5;if(Math.abs(r)>250||f<-190||f>350){o[q]=9;o[q+1]=-30;o[q+2]=9;o[q+3]=9;o[q+4]=9;continue}o[q]=FN.wet(r,f);o[q+1]=FN.rim(r,f);o[q+2]=FN.wornAt(r,f);o[q+3]=FN.fieldD(r,f);o[q+4]=FN.pavedAt(r,f)}return (%s)(o)}"""%B64)),np.float32);np.save('lay.npy',a.reshape(720,720,5))
        print('axes',await pg.evaluate("()=>JSON.stringify([G.at(1,0),G.at(0,1)])"))
    t=time.time();await session('cook.html',g,300,300,1);print('%.0fs'%(time.time()-t))
asyncio.run(main())
