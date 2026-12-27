# several calm ones around her that all ask for the circle: she draws it for one. What do the others do? With a real finger. python3 twins_test.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys,math;sys.path.insert(0,ROOT+'/tests')
import tl,shots2
from PIL import Image
if 'stunned,' not in shots2.HOOK:shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={HUG,get emb(){return emb},stunned,riteAt,riteSpot,owns,tick(n){for(let i=0;i<n;i++){update(1/60);drawPad(1/60);drawCombat(1/60)}},",1)
page=sys.argv[1]
SET=r"""([kinds,own])=>{const P=G.P.position,R=n=>{for(let i=0;i<n;i++)G.run(1)};G.sv.bound=own;G.summon(null);
  /* a home of the first one's, and everybody she needs around her there */
  const g=(G.haunts.find(h=>h.kind===kinds[0]&&kinds.every((k,i)=>G.haunts.filter(q=>q.g===h.g&&q.kind===k).length>=kinds.filter(q=>q===k).length))||G.haunts.find(h=>h.kind===kinds[0])).g;window.L=[];G.goOut(g.x+3,g.z+3,.8);R(2);
  const seen=new Set();for(const k of kinds){const h=G.haunts.filter(h=>h.kind===k&&!seen.has(h)).sort((a,b)=>(a.g===g?0:1)-(b.g===g?0:1))[0];seen.add(h);h.back=0;L.push(h)}
  for(let i=0;i<30;i++)R(1);
  const ds=[];L.forEach((h,i)=>{if(!h.d&&G.place_)G.place_(h);const d=h.d;if(!d)return;ds.push(d)});window.O=ds;for(const e of G.demons)if(!ds.includes(e)){e.fear=0;e.mad=false}
  ds.forEach((d,i)=>{d.fear=1;d.stun=false;G.harm(d,99999)});G.tick(80);
  ds.forEach((d,i)=>{const a=.8+(i-(ds.length-1)/2)*1.25,x=P.x+Math.sin(a)*2.3,z=P.z+Math.cos(a)*2.3;d.g.position.x=x;d.g.position.z=z});R(3);for(const d of ds)if(d.stun)G.choose(false,d);
  let t=0;while(t++<600&&!ds.every(d=>d.offer))R(1);G.draw();return[ds.map(d=>[d.kind,!!d.offer]),t/60]}"""
async def fn(pg):
    ev=pg.evaluate;m=pg.mouse;pics=[]
    async def circle(i):
        x,y,R=await ev(f"(()=>{{G.draw();const q=G.riteSpot(O[{i}]);return[q.x,q.y,q.R]}})()");p=[(x+math.cos(i/22*6.6)*R*1.05,y+math.sin(i/22*6.6)*R*.95) for i in range(23)];await m.move(*p[0]);await m.down()
        for q in p[1:]:await m.move(*q)
        await m.up()
    async def pic():await ev("G.draw()");await pg.wait_for_timeout(120);await pg.screenshot(path='/tmp/tw.png');pics.append(Image.open('/tmp/tw.png').convert('RGB'))
    st="O.map(d=>[d.kind,d.offer?'asks':d.vow?'vow':d.mind?'-':'gone'])"
    for name,kinds in(('two Fangs',['imp','imp']),('three Fangs',['imp','imp','imp']),('two different ones',None)):
        kinds=kinds or await ev("(()=>{for(const h of G.haunts){const o=G.haunts.find(q=>q.g===h.g&&q.kind!==h.kind&&h.kind!=='boss'&&q.kind!=='boss');if(o)return[h.kind,o.kind]}return['imp','imp']})()");print(name,await ev(SET,[kinds,[]]));await pic();first=await ev("O.indexOf(G.stunned())");await circle(first);await ev("G.tick(6)");print('   circle for number',first+1,'->',await ev(st))
        for a in range(16):
            await ev("G.tick(30)");s=await ev(st);own=await ev("G.sv.bound.join()")
            if a in(1,3,6,9,12):print('   %.1f s'%((a+1)/2),s,'owned:',own,'| a ring to draw on:',await ev("(()=>{const d=G.stunned();return d?d.kind:null})()"))
            if a==12:await pic()
        r=await ev("O.findIndex(d=>d.offer)")
        if r>=0:
            await circle(r);await ev("G.tick(240)");print('   circle for the other one ->',await ev(st),'owned:',await ev("G.sv.bound.join()"))
    print('oops',await ev("G.TUTOR.oops"));w,h=pics[0].size;S=Image.new('RGB',(w*len(pics),h))
    for i,p in enumerate(pics):S.paste(p,(i*w,0))
    S.save('/tmp/twins.jpg',quality=85)
tl.go(page,fn)
