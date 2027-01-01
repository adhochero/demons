# the spots the berserk ones keep to: off the roads but in sight of them, in their own home, with room around them, and not next door to somebody else's. python3 dens.py page.html
# Prints how far they are from the roads and writes the line for page/wild/fear.js to /tmp/dens.txt
import asyncio,sys,json
sys.path.insert(0,'/home/claude/work/new/t')
import nl,shots2
R=json.load(open('/home/claude/work/new/world/out/map_data.json'))['road']
segs=[(a,b) for n,v in R.items() if n not in('night','yard') for a,b in zip(v,v[1:])]
CALM=[5,6,7,17,18,61]  # right by a road all around: they never had too much of it
FIXED={78:[[155.5,247.7]]}  # Death, in front of the old ruin, where you can see it
# nobody rages next to somebody's house, or in the churchyard
M=json.load(open('/home/claude/work/new/world/out/world.meta.json'));HOUSES=[]
for q in M['raised']:
    n=M['builds'][q[0]][0]
    if n in('fountain','stallA','stallB','board','well','frame','bridge','woodbridge','plankbridge','dock','boat','stairs','oldhouse_m','oldarch','lastlamp'):continue
    x,z=q[1],q[3];HOUSES.append([(x-z)*.7071068,-(x+z)*.7071068,9 if n in('tent','wagon') else 14 if n!='church' else 24])
HOUSES+=[[-32,-75,26],[-6,-67.5,18],[-94,-88,15]]
NIGHT=list(range(69,78))
JS="""([segs,CALM,HOUSES,NIGHT])=>{let N_=0;const homes=(r,f)=>HOUSES.some(h=>Math.hypot(h[0]-r,h[1]-f)<(N_?Math.min(h[2],13):h[2]));const road=(x,y)=>{let b=1e9;for(const[p,q]of segs){const dx=q[0]-p[0],dy=q[1]-p[1],l=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((x-p[0])*dx+(y-p[1])*dy)/l));b=Math.min(b,Math.hypot(x-p[0]-dx*t,y-p[1]-dy*t))}return b},
 pts=[];for(const[p,q]of segs){const l=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.max(1,Math.round(l));for(let i=0;i<n;i++)pts.push([p[0]+(q[0]-p[0])*i/n,p[1]+(q[1]-p[1])*i/n])}
 const free=(r,f,q)=>{const[x,z]=G.at(r,f),t={x,z};G.solid(t,q);return Math.hypot(t.x-x,t.z-z)<.02&&G.art.waterAt(x,z)>1.4&&G.art.cobbleAt(x,z)>.8&&G.art.pathAt(x,z)>.6},
  /* metres of road from which it is on the screen of a phone held upright */
  seen=(r,f)=>{let n=0;for(const[a,b]of pts){const dr=r-a,df=f-b;if(Math.abs(dr)<3.3&&df>-4.4&&df<11.2)n++}return n},
  roomy=(r,f)=>{let n=0;for(let i=0;i<16;i++)for(const q of[1.3,2.5])if(free(r+Math.cos(i*.3927)*q,f+Math.sin(i*.3927)*q,.6))n++;return n/32};
 const out={},info={},taken=[],rf=g=>[g.x*G.RT_.x+g.z*G.RT_.z,g.x*G.F_.x+g.z*G.F_.z];
 for(const g of G.packs){if(CALM.includes(g.i)||g.pal)continue;N_=NIGHT.includes(g.i);const[r0,f0]=rf(g),n=g.who.length;let best=null,bs=-1e9;for(let r=r0-g.R-4;r<=r0+g.R+4;r+=.6)for(let f=f0-g.R-4;f<=f0+g.R+4;f+=.6){const q=Math.hypot(r-r0,f-f0);if(q>g.R+4)continue;const w=road(r,f);if(w<6.6||homes(r,f)||!free(r,f,.95))continue;const o=roomy(r,f);if(o<.7)continue;let t=1e9;for(const p of taken)t=Math.min(t,Math.hypot(p[0]-r,p[1]-f));if(t<17)continue;
   const s=Math.min(14,seen(r,f))*1.0+o*4-q*.22-Math.max(0,Math.min(w,20)-9)*.15+(t<24?-3:0);if(s>bs){bs=s;best=[+r.toFixed(1),+f.toFixed(1)]}}
  if(!best){info[g.i]='no room';continue}
  const l=[best];while(l.length<n){let b=null,c=-1e9;for(let a=0;a<48;a++)for(let q=2.6;q<5.4;q+=.3){const x=best[0]+Math.cos(a*.1309)*q,y=best[1]+Math.sin(a*.1309)*q,e=Math.min(...l.map(o=>Math.hypot(o[0]-x,o[1]-y)));if(e<2.6||!free(x,y,.95))continue;const w=road(x,y);if(w<6||homes(x,y))continue;const s=-Math.abs(q-3.2)*1.5+Math.min(e,4)*.8+Math.min(8,seen(x,y))*.25;if(s>c){c=s;b=[+x.toFixed(1),+y.toFixed(1)]}}if(!b)break;l.push(b)}
  out[g.i]=l;l.forEach(p=>taken.push(p));info[g.i]=g.kinds[0]+' x'+n+' '+l.length+' spots, road '+road(...best).toFixed(1)+' m, seen from '+seen(...best)+' m of road, '+Math.hypot(best[0]-r0,best[1]-f0).toFixed(1)+' of '+g.R+' m from the middle'}
 return[out,info]}"""
async def f(pg):
    out,info=await pg.evaluate(JS,[segs,CALM+list(FIXED),HOUSES,NIGHT])
    out.update({str(k):v for k,v in FIXED.items()})
    for k,v in info.items():print(k,v)
    open('/tmp/dens.txt','w').write('const DENS={'+', '.join(f"{k}:{json.dumps(v).replace(' ','')}" for k,v in out.items())+'};')
    s=[int(v.split('seen from ')[1].split()[0]) for v in info.values() if 'seen' in v];print(len(out),'homes, in sight of a road:',sum(x>0 for x in s),'on average from',sum(s)/len(s),'m of it')
asyncio.run(shots2.session(sys.argv[1],f,390,640,1))
