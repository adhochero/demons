# what stands on a street or a path: every thing that was put down, with its outline, and how far it sticks out into the road.  python3 onroad.py OUT.json
import asyncio,sys,json,os
sys.path.insert(0,'/home/claude/work')
from shots import session
os.chdir('/home/claude/work/new/world/out')
OUT=sys.argv[1]
JS=r"""()=>{const M_=FN.M_,RT={x:.70710678,z:-.70710678},F={x:-.70710678,z:-.70710678},B={};const box=n=>{if(B[n])return B[n];const p=M_[n].p;let a=1e9,b=-1e9,c=1e9,d=-1e9,h=0;for(let i=0;i<p.length;i+=3){a=Math.min(a,p[i]);b=Math.max(b,p[i]);c=Math.min(c,p[i+2]);d=Math.max(d,p[i+2]);h=Math.max(h,p[i+1])}return B[n]=[a,b,c,d,h]};
 const rf=(x,z)=>[RT.x*x+RT.z*z,F.x*x+F.z*z],L=[];
 const test=(n,x,y,z,yaw,sx,sy,sz,b,kind)=>{const C=Math.cos(yaw),S=Math.sin(yaw),pts=[];let cob=9,worn=9;for(let i=0;i<=6;i++)for(let j=0;j<=6;j++){const u=(b[0]+(b[1]-b[0])*i/6)*sx,v=(b[2]+(b[3]-b[2])*j/6)*sz,X=x+u*C+v*S,Z=z-u*S+v*C,[r,f]=rf(X,Z);cob=Math.min(cob,FN.cobD(r,f));worn=Math.min(worn,FN.wornAt(r,f));if((i===0||i===6)&&(j===0||j===6))pts.push([r,f])}
  const[r,f]=rf(x,z);if(cob<.3||worn<.3||window.ALL_)L.push({n,kind,r:+r.toFixed(2),f:+f.toFixed(2),y:+y.toFixed(2),h:+(b[4]*sy).toFixed(2),cob:+cob.toFixed(2),worn:+worn.toFixed(2),pts:[pts[0],pts[1],pts[3],pts[2]].map(q=>q.map(v=>+v.toFixed(2)))})};
 for(const[n,x,y,z,yaw,sx,sy,sz]of REC.inst)test(n,x,y,z,yaw,sx,sy,sz,box(n),'put');
 REC.raised.forEach(([i,x,y,z,yaw,s])=>{const q=REC.stands[i],F_=q.B.foot;test(q.name||'(stand '+i+')',x,y,z,yaw,s,s,s,[-F_[0],F_[0],-F_[1],F_[1],q.B.tall||1],'raise')});
 for(const[x,y,z,rx,ry,rz]of REC.ball)test('leafball',x,y,z,0,1,1,1,[-rx*.7,rx*.7,-rz*.7,rz*.7,ry],'ball');
 /* the edge of every street and path */
 for(const n in M_)try{box(n)}catch(e){};return JSON.stringify({B,L,cols:FN.cols.map(c=>{const[r,f]=rf(c.x,c.z);return[+r.toFixed(2),+f.toFixed(2),+c.r.toFixed(2),c.n||'']})})}"""
s=open('cook.html').read();a='TREES};\n/* turn it all into as few meshes as possible */';assert s.count(a)==1;open('cook_m.html','w').write(s.replace(a,'TREES,M_};\n/* turn it all into as few meshes as possible */'))
async def main():
    async def g(pg):
        if len(sys.argv)>2:await pg.evaluate('()=>{window.ALL_=1}')
        import base64,numpy as np
        if len(sys.argv)>2:
            r0,r1,f0,f1=map(float,sys.argv[2].split(','));st=.1;nx=int((r1-r0)/st);ny=int((f1-f0)/st)
            a=await pg.evaluate('([r0,f0,nx,ny,st])=>{const o=[];for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const r=r0+(i+.5)*st,f=f0+(j+.5)*st;o.push(Math.round(Math.max(-3,Math.min(3,FN.cobD(r,f)))*100),Math.round(Math.max(-3,Math.min(3,FN.wornAt(r,f)))*100),Math.round(Math.max(-3,Math.min(3,FN.fieldD(r,f)))*100))}return o}',[r0,f0,nx,ny,st]);np.save(OUT+'.npy',np.array(a,np.int16).reshape(ny,nx,3))
        open(OUT,'w').write(await pg.evaluate(JS))
    await session('cook_m.html',g,300,300,1)
asyncio.run(main())
