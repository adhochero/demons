# where a few plants of one kind can stand together: free ground, next to what they need, seen from a path. python3 beds.py PAGE
import sys,json;sys.path.insert(0,'/home/claude/work/new/t')
import nl as tl
W=[('knitbone',-87,-119,9,5,(.9,2.9),.5),('bark',-79,-121,9,2,(1.2,3.6),.5),('knitbone2',47,-53,13,4,(.7,2.4),.5),('bark2',-3,58,10,2,(1.0,3.6),.5),('bark3',-20,61,9,2,(1.0,3.6),.5)]
JS="""(W)=>{const out={},free=(r,f,q)=>{const[x,z]=G.at(r,f),t={x,z};G.solid(t,q);return Math.hypot(t.x-x,t.z-z)<.02},wat=(r,f)=>G.art.waterAt(...G.at(r,f)),path=(r,f)=>G.art.pathAt(...G.at(r,f));
 for(const[n,r0,f0,R,m,[w0,w1],p0]of W){const c=[];for(let r=r0-R;r<=r0+R;r+=.5)for(let f=f0-R;f<=f0+R;f+=.5){if(Math.hypot(r-r0,f-f0)>R||!free(r,f,.45))continue;const w=wat(r,f);if(w<w0||w>w1||path(r,f)<p0||G.art.cobbleAt(...G.at(r,f))<.5)continue;/* can she get there from the front door */const way=G.TRAIL.way(...G.at(r,f),-88.9,-90.4);if(!way)continue;c.push([r,f])}
  let best=null,bs=-1e9;for(const a of c){const l=[a];let s=0;for(const b of c.slice().sort((u,v)=>Math.hypot(u[0]-a[0],u[1]-a[1])-Math.hypot(v[0]-a[0],v[1]-a[1]))){if(l.length>=m)break;if(l.every(q=>Math.hypot(q[0]-b[0],q[1]-b[1])>(n.startsWith('bark')?2.4:1.15))){l.push(b);s-=Math.hypot(b[0]-a[0],b[1]-a[1])}}if(l.length<m)continue;/* close to the path, so she sees it in passing */let d=99;for(let k=0;k<16;k++)for(let q=1;q<9;q+=1){if(path(a[0]+Math.cos(k*.393)*q,a[1]+Math.sin(k*.393)*q)<.1)d=Math.min(d,q)}s-=Math.min(d,9)*.5+Math.hypot(a[0]-r0,a[1]-f0)*.25;if(s>bs){bs=s;best=l}}
  out[n]=[c.length,best&&best.map(q=>q.map(v=>+v.toFixed(1)))]}
 /* and the ones that are there already: is anything in the way now */
 const old=[];for(const n of G.BAG.nodes||[]){if(!free(n.r,n.f,.3))old.push([n.k,n.r,n.f])}return[out,old]}"""
async def fn(pg):
    o,old=await pg.evaluate(JS,W)
    for k,v in o.items():print(k,json.dumps(v))
    print('blocked:',old)
tl.go(sys.argv[1],fn)
