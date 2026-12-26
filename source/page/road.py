# the way home along the roads, every two metres, for ROAD in wild/tutor.js. python3 road.py  (needs node). If a road between the docks and the coven moves, run it again and paste the line in
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import subprocess
s=open(ROOT+'/world/core.js').read()
cut=lambda a,b:s[s.index(a):s.index(b)]
js="const YAW=Math.PI/4,lerp=(a,b,t)=>a+(b-a)*t,grid=()=>({add(){}});\n"+cut('function spline(','const inPoly')+cut('const RIVERS=','/* the water lies')+cut('const ROADS={','const worn=[]')+"""
const L=n=>{const[w,...q]=ROADS[n],o=[];spline(q,.55,(r,f)=>o.push([r,f]));return o},S=L('south'),H=L('shore');
const at=(l,[r,f])=>{let k=0,m=1e9;l.forEach(([a,b],i)=>{const d=Math.hypot(a-r,b-f);if(d<m){m=d;k=i}});return k};
/* off the dock, up the south road to the fork, along the shore, over the bridge, and to the front door */
const way=[[52.4,-131],...S.slice(at(S,[52,-127]),at(S,[34.5,-90.5])),...H.slice(at(H,[30.5,-89]),at(H,[-88,-94.5])),[-89,-92.5],[-89.2,-89.6]];
const o=[way[0]];let need=2;for(let i=1;i<way.length;i++){let[a,b]=way[i-1],[c,d]=way[i],l=Math.hypot(c-a,d-b);while(l>=need){const t=need/l;a+=(c-a)*t;b+=(d-b)*t;o.push([a,b]);l=Math.hypot(c-a,d-b);need=2}need-=l}o.push(way[way.length-1]);
console.log(JSON.stringify(o.map(p=>p.map(v=>+v.toFixed(1)))))"""
print(subprocess.run(['node','-e',js],capture_output=True,text=True,check=True).stdout.strip())
