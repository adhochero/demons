import sys,json;sys.path.insert(0,'/home/claude/work/new/t')
import nl
s=open(sys.argv[1]).read();a="return{fromChurch,atChurch,strewn";assert a in s;open('/tmp/_doors.html','w').write(s.replace(a,"return{BUILD,LIST,fromChurch,atChurch,strewn"))
JS="""()=>{const L=G.art.LIST,o=[];for(const q of L.raised){const n=L.builds[q[0]][0];if(!/home|tavern|store|apoth|tower|bakery|tailor|pair|smithy|digger|frame|mill|church/.test(n))continue;const m=n.endsWith('_m'),f=G.art.BUILD[n]||G.art.BUILD[n.replace('_m','')];if(!f)continue;let B;try{B=f()}catch(e){o.push([n,String(e).slice(0,60)]);continue}let d=B.door;if(!d){o.push([n,'no door']);continue}if(m&&!G.art.BUILD[n])d=[-d[0],d[1],d[2]];const c=Math.cos(q[4]),s=Math.sin(q[4]),k=q[5];let best=null;/* walk out of the door until there's room */for(let e=0;e<2.5&&!best;e+=.1){const u=d[2]?d[0]:d[0]+Math.sign(d[0])*e,v=d[2]?d[1]+e:d[1],x=q[1]+(u*c+v*s)*k,z=q[3]+(-u*s+v*c)*k,t={x,z};G.solid(t,.3);if(Math.hypot(t.x-x,t.z-z)<.02)best=[+(x*G.RT_.x+z*G.RT_.z).toFixed(2),+(x*G.F_.x+z*G.F_.z).toFixed(2),+e.toFixed(1)]}
 const a=q[4]+(d[2]?0:Math.PI/2*Math.sign(d[0]));o.push([n,best,+Math.atan2(Math.sin(a),Math.cos(a)).toFixed(2),[+(q[1]*G.RT_.x+q[3]*G.RT_.z).toFixed(1),+(q[1]*G.F_.x+q[3]*G.F_.z).toFixed(1)]])}return o}"""
async def fn(pg):
    for q in await pg.evaluate(JS):print(json.dumps(q))
nl.go('/tmp/_doors.html',fn)
