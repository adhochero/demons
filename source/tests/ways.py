# the village streets: can people walk along every one of them, and does everybody get to all their places? python3 ways.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys
sys.path.insert(0,ROOT+'/tests')
import shots2
if '{TOWN,RT_' not in shots2.HOOK:shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={TOWN,RT_:RT,F_:F,",1)
JS="""()=>{const T={x:0,z:0},N=G.TOWN.N,free=(x,z,r)=>{T.x=x;T.z=z;G.art.bump(T,r);return Math.hypot(T.x-x,T.z-z)<.03},rf=(x,z)=>[x*G.RT_.x+z*G.RT_.z,x*G.F_.x+z*G.F_.z].map(v=>+v.toFixed(1));
  const line=(a,b,r)=>{const l=Math.hypot(b.x-a.x,b.z-a.z),n=Math.ceil(l/.15);for(let i=0;i<=n;i++){const x=a.x+(b.x-a.x)*i/n,z=a.z+(b.z-a.z)*i/n;if(!free(x,z,r))return rf(x,z)}return null},bad=[];let links=0,places=0;
  for(const k in N)for(const[n]of N[k].to)if(k<n){links++;const q=line(N[k],N[n],.34);if(q)bad.push(`${k}-${n}: something in the way at ${q}`)}
  const seen=new Set(['q1']),todo=['q1'];while(todo.length)for(const[n]of N[todo.pop()].to)if(!seen.has(n)){seen.add(n);todo.push(n)}for(const k in N)if(!seen.has(k))bad.push(k+': no way there');
  const all=[];for(const p of G.TOWN.folk)p.day.forEach((s,i)=>{places++;const w=p.kind+' '+s.act+' '+rf(s.x,s.z);if(!free(s.x,s.z,.34))bad.push(w+': too tight');const q=line(N[s.node],s,.28);if(q)bad.push(w+`: can't get there from ${s.node}, something at ${q}`);for(const[o,x,z,v]of all)if(o!==p.kind&&Math.hypot(x-s.x,z-s.z)<.85)bad.push(w+': too close to '+v);all.push([p.kind,s.x,s.z,w])});
  return[`${links} streets, ${places} places`,...(bad.length?bad:['all fine'])]}"""
async def show(pg):print('\n'.join(await pg.evaluate(JS)))
asyncio.run(shots2.session(sys.argv[1],show,390,800,.5))
