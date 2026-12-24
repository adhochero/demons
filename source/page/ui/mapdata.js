// takes the rivers, roads, shore and bridges out of the world draft, for the parchment map.  node mapdata.js -> map_data.json
const fs=require('fs');const src=fs.readFileSync(__dirname+'/../../world/core.js','utf8');
const cut=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)));
const pre=`const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t,smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)},YAW=Math.PI/4,TAU=6.283185,ROADW=1;\n`;
const code=pre+cut('const grid=c=>','/* ================= the plan')+cut('const RIM=','/* metres to the nearest water')+cut('/* metres to the nearest water','const worn=[]')+
`;module.exports={RIM,shoreAt,RIVERS,FL,PONDS,ROADS,CROSS,CREST:MR[CREST],GEND:MR[GEND],MR,iC:CREST,iG:GEND,lakeD,riverD,pondD,wet,rim,spline};`;
fs.writeFileSync('/tmp/mapcore.js',code);const M=require('/tmp/mapcore.js');
const n=v=>Math.round(v*10)/10;
const out={river:M.RIVERS.map(q=>q.map(v=>v.map(n))),pond:M.PONDS,road:Object.fromEntries(Object.entries(M.ROADS).map(([k,[w,...q]])=>[k,q.map(p=>p.map(n))])),cross:Object.fromEntries(Object.entries(M.CROSS).map(([k,v])=>[k,[n(v[0]),n(v[1]),n(v[3]),+v[4].toFixed(2),+v[5].toFixed(2)]])),rim:M.RIM,shore:Array.from({length:101},(_,i)=>Math.round(M.shoreAt(-250+i*5))),crest:M.CREST.map(n),gend:M.GEND.map(n)};
fs.writeFileSync('map_data.json',JSON.stringify(out));console.log(JSON.stringify(out).length,JSON.stringify(out.cross),out.crest,out.gend);
