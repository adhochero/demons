# how many devils are on the roads, by day and at night: python3 roads.py PAGE
import sys,asyncio,json;sys.path.insert(0,'/home/claude/work/new/t')
import nl,shots2
page=sys.argv[1]
JS="""async([night])=>{const S=[[0,-40],[30,-60],[60,-95],[20,40],[-20,60],[-45,-60],[-70,-80],[-60,20],[-95,10],[90,-20],[120,-30],[150,-10],[110,58],[130,62],[40,110],[10,160],[-10,200],[-120,60],[-140,120],[80,-110]];
 const kinds=['imp','brute','hexer','fire','dark','snake','spider','knife','storm'];G.sv.met=[...kinds];for(const h of G.haunts)if(!h.g.pal){const a=(h.g.i*7)%3;h.free=h.friend=a>0}
 G.DAY.to(night?2:0);let on=0,all=0,seen=[],bad=0;const near=(r,f)=>{/* the closest spot on a road */let b=null,bd=1e9;for(let i=-16;i<=16;i++)for(let j=-16;j<=16;j++){const[x,z]=G.at(r+i,f+j);if(G.art.pathAt(x,z)<-.3){const d=i*i+j*j;if(d<bd){bd=d;b=[x,z]}}}return b};
 for(const[r,f]of S){const q=near(r,f);if(!q)continue;G.goOut(q[0],q[1],.8);G.run(60);for(let s=0;s<26;s++){G.me.hp=100;G.run(60);for(const d of G.demons){if(!d.mind||d.mad||d.dead||d.stun||!d.g.visible||d.mind.g.pal)continue;const p=d.g.position;if(Math.hypot(p.x-q[0],p.z-q[1])>24)continue;all++;const o=G.art.pathAt(p.x,p.z);if(o<.2){on++;seen.push(d.kind+(d.fear?'*':'')+' '+o.toFixed(2))}}}}
 const c={};for(const k of seen){const n=k.split(' ')[0];c[n]=(c[n]||0)+1}return{night,all,on,share:+(on/all*100).toFixed(1),c,deep:seen.filter(k=>+k.split(' ')[1]<-.1).length,oops:(G.WILD.oops||[]).slice(0,2)}}"""
async def fn(pg):
    await pg.evaluate("()=>{G.run(30)}")
    for n in(False,True):print(json.dumps(await pg.evaluate(JS,[n])))
asyncio.run(shots2.session(page,fn,390,844,1,True,init=shots2.KNOWS.replace('demons-save','demons2-save').replace('did:[]',"did:['back','met','kneeAsk','kneeRead','knees','sewAsk','sewTea','mill','sewThx','shepAsk','drops','cloud','herd','sheep','window','part1','good1']").replace('ch:12','ch:4')))
