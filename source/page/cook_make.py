# step 1 of packing the world: a copy of the world draft that writes down everything it puts anywhere.  cook_src.html -> cook.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import os
os.chdir(ROOT+'/page');s=open('cook_src.html').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:160]);s=s.replace(a,b)
# everything that goes straight into a tile is written down too
r("const tile=(x,z)=>{const k=Math.floor(x/TILE)+','+Math.floor(z/TILE);let t=tiles.get(k);if(!t)tiles.set(k,t={solid:clay(),leaf:foliage(),flat:clay(),house:clay(),trim:clay()});return t};",
"""const REC={inst:[],raised:[],stands:[],ball:[],card:[],fall:[],custom:[],ao:[],litter:[],lampg:[],wood:[],seedM:0};window.REC=REC;let IN=0;
const spy=(o,b)=>{for(const m of['add','face','loft','tube','slab','rock'])if(o[m]){const f=o[m];o[m]=(...a)=>{if(IN)return f(...a),o;const v0=o.g.length,i0=o.ix.length;IN++;f(...a);IN--;const c={b,p:o.p.slice(v0*3),n:o.n.slice(v0*3),t:o.t.slice(v0*3),g:o.g.slice(v0),s:o.s.slice(v0),ix:o.ix.slice(i0).map(i=>i-v0)};REC.custom.push(c);return o}}return o};
const spyL=o=>{const B=o.ball,C=o.card;o.ball=(...a)=>{if(!IN)REC.ball.push(a);IN++;B(...a);IN--;return o};o.card=(...a)=>{if(!IN)REC.card.push(a);C(...a);return o};return o};
const tile=(x,z)=>{const k=Math.floor(x/TILE)+','+Math.floor(z/TILE);let t=tiles.get(k);if(!t)tiles.set(k,t={solid:spy(clay(),0),leaf:spyL(foliage()),flat:spy(clay(),1),house:spy(clay(),2),trim:spy(clay(),3)});return t};""")
r("const ao=(x,z,rad,amt=.9)=>dab(field,MN,3,x,z,rad,amt),litter=(x,z,rad,amt=.8)=>dab(field,MN,2,x,z,rad,amt);","const ao=(x,z,rad,amt=.9)=>{REC.ao.push([x,z,rad,amt])},litter=(x,z,rad,amt=.8)=>{REC.litter.push([x,z,rad,amt])};")
r("tile(x,z).solid.add(M_[name],mat4(x,y===0&&!/^fall/.test(name)?sink(r,f):y,z,yaw,s,tx,tz),mul||[v,v,v]);","{const Y=y===0&&!/^fall/.test(name)?sink(r,f):y,S_=Array.isArray(s)?s:[s,s,s];REC.inst.push([name,x,Y,z,yaw,...S_,tx,tz,v,mul]);IN++;tile(x,z).solid.add(M_[name],mat4(x,Y,z,yaw,s,tx,tz),mul||[v,v,v]);IN--}")
r("const B=typeof name==='string'?(STAND[name]=STAND[name]||BUILD[name]()):name,","const ss=seed,had=STAND[name],B=typeof name==='string'?(STAND[name]=STAND[name]||BUILD[name]()):name,")
r("  if(!B.skin)skinned(B);(B.plain?T.solid:T.trim).add(B.o,M,null);","  if(!B.skin)skinned(B);{let i=REC.stands.findIndex(q=>q.B===B);if(i<0){i=REC.stands.length;REC.stands.push({B,name:typeof name==='string'?name:'',seed:ss,plain:B.plain?1:0})}REC.raised.push([i,x,name==='boat'?-LOW:0,z,yaw,s])}IN++;(B.plain?T.solid:T.trim).add(B.o,M,null);")
# what blocks the way keeps its name and height, so cook2.py can leave out the small things
r("if(solid)cols.push({x,z,r:solid*k});","if(solid)cols.push({x,z,r:solid*k,n:name,h:tallOf(name)*(Array.isArray(s)?s[1]:s)});")
r("function put(name,r,f,{yaw=YAW","const tallOf=n=>{const p=M_[n].p;let h=0;for(let i=1;i<p.length;i+=3)h=Math.max(h,p[i]);return h};\nfunction put(name,r,f,{yaw=YAW")
r("  const[fw,fl]=B.foot;if(room){","  IN--;const[fw,fl]=B.foot;if(room){")
r("function leafFall(x,z,rad,n,pal){","function leafFall(x,z,rad,n,pal){REC.fall.push([x,z,rad,n,pal[0],pal[1]]);IN++;try{leafFall_(x,z,rad,n,pal)}finally{IN--}}\nfunction leafFall_(x,z,rad,n,pal){")
r("function lamp(x,y,z,s,ground=0){","function lamp(x,y,z,s,ground=0){if(ground)REC.lampg.push([x,z,ground]);")
r("function wood(x,z,rad){","function wood(x,z,rad){REC.wood.push([x,z,rad]);")
# the random number at the start of every file, so the live game models exactly the same things
W=ROOT+'/world/'
for f in('props.js','props2.js','props3.js','town.js','kit.js','houses.js','fill.js'):
    t=open(W+f).read()[:120];assert s.count(t)==1,f;s=s.replace(t,"SEEDS.push(['%s',seed]);\n"%f+t)
r("const REC={inst:","const SEEDS=window.SEEDS=[];const REC={inst:")
i=s.index('/* ---------- characters ---------- */');s=s[:i]+"SEEDS.push(['end of world',seed]);\n"+s[i:]
r("/* turn it all into as few meshes as possible */","SEEDS.push(['before small things done',seed]);window.MAPS={field,land,zone,glow,MN,ZN,GN};window.FN={rim,wet,wornAt,pavedAt,fieldD,cobD,lakeD,riverD,pondD,W,CROSS,ROADS,YARDS,CLEAR,HOMESTEADS,glows,SMOKE,cols,gorgeWater,PLACED,LOW,HUMP:typeof HUMP==='undefined'?null:HUMP,TREES};\n/* turn it all into as few meshes as possible */")
open('cook.html','w').write(s);print('cook.html',len(s))
