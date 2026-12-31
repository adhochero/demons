# walks up to the edge of the world everywhere, straight and at an angle, and looks at what stops her there: is it something you can see? python3 edge_test.py page.html new.json
#   new.json: EDGE_DUMP=new.json python3 pack.py writes it, that's where the foot of every rock is
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import os,sys,json;os.environ.setdefault('KNOWS_CH','12');sys.path.insert(0,ROOT+'/tests')
import tl,shots2
shots2.HOOK=shots2.HOOK.replace('window.G={','window.G={solid,',1)
page,dump=sys.argv[1:3];D=json.load(open(dump));out=sys.argv[3] if len(sys.argv)>3 else None
JS=r"""D=>{const W=(r,f)=>G.at(r,f),R0=-240,F0=-160,N=480,M=490,g=G.art.survey(R0,F0,N,M),seen=new Uint8Array(N*M),q=[Math.floor(-9.5-F0)*N+Math.floor(.5-R0)];seen[q[0]]=1;for(let h=0;h<q.length;h++){const c=q[h],i=c%N;for(const[d,ok]of[[1,i<N-1],[-1,i>0],[N,1],[-N,1]]){const e=c+d;if(ok&&e>=0&&e<N*M&&!seen[e]&&g[e]>0){seen[e]=1;q.push(e)}}}
  const P=D.old,rf=p=>{const a=W(1,0),b=W(0,1);return[p.x*a[0]+p.z*a[1],p.x*b[0]+p.z*b[1]]},seg=(r,f,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((r-a[0])*u+(f-a[1])*v)/(u*u+v*v)));return[Math.hypot(r-a[0]-u*t,f-a[1]-v*t),a[0]+u*t,a[1]+v*t]};
  /* a grid, so it doesn't take forever */const cell=new Map(),key=(r,f)=>Math.floor(r/8)+','+Math.floor(f/8),add=(r,f,o)=>{const k=key(r,f);cell.has(k)?cell.get(k).push(o):cell.set(k,[o])};for(const c of D.cols)add(c[0],c[1],c);for(const F of D.feet)for(let i=0;i<8;i++){const a=F[i],b=F[(i+1)%8];add((a[0]+b[0])/2,(a[1]+b[1])/2,{a,b})}
  const near=(r,f)=>{const l=[];for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)l.push(...(cell.get(key(r+i*8,f+j*8))||[]));return l};const bad=[],stops=[];let walks=0,inside=0,S=0;
  for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=[-u[1],u[0]];for(let k=0;k<L;k+=1){const er=a[0]+u[0]*k,ef=a[1]+u[1]*k;let st=null;for(let d=3;d<11&&!st;d+=1){const r=er+n[0]*d,f=ef+n[1]*d,c=Math.floor(f-F0)*N+Math.floor(r-R0);if(seen[c]&&g[c]===2)st=[r,f]}if(!st)continue;
      for(const turn of[0,.6,-.6]){const c=Math.cos(turn),s=Math.sin(turn),dr=-n[0]*c+n[1]*s,df=-n[1]*c-n[0]*s,[x,z]=W(...st),[dx,dz]=[W(dr,df)[0],W(dr,df)[1]],p={x,z};let still=0,t=0;for(;t<900&&still<40;t++){const ox=p.x,oz=p.z;p.x+=dx*.05;p.z+=dz*.05;G.solid(p,.34);if((p.x-ox)*dx+(p.z-oz)*dz<.004)still++;else still=0}
        walks++;const[r,f]=rf(p);
        let m=1e9;for(const o of near(r,f)){if(o.a){const[d,X,Y]=seg(r,f,o.a,o.b);if(((X-r)*dr+(Y-f)*df)>-.15*d)m=Math.min(m,d-.34)}else{const d=Math.hypot(o[0]-r,o[1]-f);if(((o[0]-r)*dr+(o[1]-f)*df)>0&&!D.foot.has(o[0].toFixed(2)+','+o[1].toFixed(2)))m=Math.min(m,d-o[2]-.34)}}
        for(let e=.2;e<1.6;e+=.2)if(G.art.waterAt(p.x+dx*e,p.z+dz*e)<.02){m=Math.min(m,e-.34);break}
        stops.push(Math.min(m,99));if(m>.45)bad.push([+r.toFixed(1),+f.toFixed(1),+m.toFixed(2),turn])}}}
  stops.sort((a,b)=>a-b);return{walks,bad,gap:[.5,.9,.99].map(k=>+stops[Math.floor(stops.length*k)].toFixed(2)),n:q.length}}"""
async def fn(pg):
    await pg.evaluate("d=>{window.D__=d}",D|{'old':D['rim']});r=await pg.evaluate("()=>{const D=D__;D.foot=new Set();return("+JS+")(D)}");b=r['bad'];print('walks to the edge:',r['walks'],'| from what stops her to what you see, in metres (half, 9 of 10, 99 of 100):',r['gap'],'| with nothing there:',len(b));
    runs=[]
    for q in sorted(b,key=lambda q:(round(q[0]/12),q[1])):
        for R in runs:
            if any((q[0]-w[0])**2+(q[1]-w[1])**2<9 for w in R):R.append(q);break
        else:runs.append([q])
    for R in runs:print('  %3d x near %.0f, %.0f, up to %.1f m'%(len(R),R[len(R)//2][0],R[len(R)//2][1],min(99,max(q[2] for q in R))))
    json.dump(b,open('/tmp/edge/bad2.json','w'))
tl.go(page,fn,300,300,.3)
