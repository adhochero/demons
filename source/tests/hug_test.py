# taps on real devils with a real finger: outside, at home, the companion, while walking, while fighting. python3 hug_test.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,json
sys.path.insert(0,ROOT+'/tests')
import shots2
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={berserk,HUG,get emb(){return emb},PERK,onScreen,",1)
if 'get pet()' not in shots2.HOOK:shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={get pet(){return pet},",1)
AT="""o=>{G.run(1);G.draw();const p=o.g.position,[x,y]=G.onScreen(p.x,p.y+o.k.h*o.g.scale.x*.5,p.z);return[x,y]}"""
async def f(pg):
    e=pg.evaluate;await e(open(ROOT+'/tests/play.js').read())
    async def tap(who):
        x,y=await e("w=>(%s)(eval(w))"%AT,who);inside=0<x<390 and 0<y<844
        if inside:await pg.mouse.move(x,y);await pg.mouse.down();await pg.mouse.up()
        return[round(x),round(y),inside]
    ph="()=>G.emb?G.emb.who+' '+G.emb.ph+' '+G.emb.o.kind:'-'"
    # outside: a calm one six metres off
    for k in('imp','fire','storm','hexer','snake','knife','dark','spider','brute','boss'):
        r=await e("""k=>{G.goHome();G.first(k);(G.sv.met=['imp','fire','hexer','brute','snake','spider','knife','dark','storm','boss'],G.calm());const g=G.packs.filter(g=>g.kinds[0]===k&&!g.pal===(k!=='boss')).sort((a,b)=>G.haunts.filter(h=>h.g===a).length-G.haunts.filter(h=>h.g===b).length)[0];G.goOut(g.x+1,g.z+1,0);G.run(120);const p=G.P.position,d=G.demons.filter(d=>d.kind===k&&!d.fear).sort((a,b)=>Math.hypot(a.g.position.x-p.x,a.g.position.z-p.z)-Math.hypot(b.g.position.x-p.x,b.g.position.z-p.z))[0];p.x=d.g.position.x+2.2;p.z=d.g.position.z+3.4;G.run(4);window.O=d;return+Math.hypot(d.g.position.x-p.x,d.g.position.z-p.z).toFixed(1)}""",k)
        t=await tap('O');a=await e(ph);q=await e("()=>{let i=0;while(G.emb&&G.emb.ph!=='hug'&&i++<600)G.run(1);const a=G.emb?G.emb.ph+' after '+(i/60).toFixed(1)+' s':'gave up';let j=0;while(G.emb&&j++<400)G.run(1);G.run(200);return[a,'lasts '+(j/60).toFixed(1)+' s','she is free again: '+(G.HUG.s.k===0),isFinite(O.yaw+O.g.position.x+O.g.position.y)]}")
        print('outside %-6s %s m, tap at %s -> %s | %s'%(k,r,t,a,q))
    # walking when she taps it: a quick one, then she walks on
    print('while walking',await e("""()=>{(G.sv.met=['imp','fire','hexer','brute','snake','spider','knife','dark','storm','boss'],G.calm());const g=G.packs.find(g=>g.kinds[0]==='imp'&&!g.pal);G.goOut(g.x+3,g.z+3,0);G.run(120);const p=G.P.position,d=G.demons.find(d=>d.kind==='imp'&&!d.fear&&d.mind.g===g);p.x=d.g.position.x+3;p.z=d.g.position.z;const go=()=>{G.pad.id=1;G.pad.mode='walk';G.pad.x=G.T.R;G.pad.y=0};go();G.run(5);const ok=G.HUG.ask(d,'wild');let i=0;while(G.emb&&G.emb.ph!=='hug'&&i++<600){go();G.run(1)}const a=G.emb&&G.emb.ph;let j=0;while(G.emb&&j++<400){go();G.run(1)}const x0=p.x,z0=p.z;for(let k=0;k<60;k++){go();G.run(1)}PLAY.stop();return[ok,a,'hug lasts '+(j/60).toFixed(1)+' s','walks on '+Math.hypot(p.x-x0,p.z-z0).toFixed(1)+' m']}"""))
    # a fight starts, she rolls, she goes home in the middle of it
    print('interrupted',await e("""()=>{const out=[];const mk=()=>{(G.sv.met=['imp','fire','hexer','brute','snake','spider','knife','dark','storm','boss'],G.calm());const g=G.packs.find(g=>g.kinds[0]==='fire'&&!g.pal);G.goOut(g.x+3,g.z+3,0);G.run(120);const p=G.P.position,d=G.demons.find(d=>d.kind==='fire'&&!d.fear&&d.mind.g===g);p.x=d.g.position.x+1.6;p.z=d.g.position.z+.4;G.HUG.ask(d,'wild');let i=0;while(G.emb&&G.emb.ph!=='hug'&&i++<600)G.run(1);G.run(30);return d};
      let d=mk();const e=G.demons.find(o=>o!==d)||(G.spawn('imp',9,G.P.position.x+5,G.P.position.z),G.demons[G.demons.length-1]);e.mad=true;G.run(3);out.push('fight: '+(G.emb?'!! still hugging':'ends'));e.mad=false;
      d=mk();const was=!!G.emb;G.goHome();G.run(3);out.push('home: '+(was&&!G.emb?'ends':'!! '+was));G.run(60);out.push('pose '+G.HUG.s.k.toFixed(3));return out}"""))
    # at home
    await e("()=>{G.sv.bound=['imp','fire','snake','storm','hexer','dark','spider','knife','brute','boss'];G.sv.active=null;G.goHome();G.alone();G.run(5)}")
    for k in('imp','fire','snake','storm','hexer','dark','spider','knife','brute','boss'):
        await e("k=>{const N=G.NOOK[k];G.goHome(N[0]+.8,N[2]+1.1,N[1]>3.2?1:0,.75);G.run(12);window.O=G.guests.find(o=>o.kind===k)}",k);t=await tap('O');a=await e(ph)
        q=await e("()=>{let i=0;while(G.emb&&G.emb.ph!=='hug'&&i++<600)G.run(1);const a=G.emb?G.emb.o.kind+' '+G.emb.ph+' after '+(i/60).toFixed(1)+' s':'gave up',H=O.g.position.toArray().map(v=>+v.toFixed(2));let j=0;while(G.emb&&j++<400)G.run(1);G.run(60);const N=G.NOOK[O.kind],p=O.g.position;return[a,H,'lasts '+(j/60).toFixed(1)+' s','back on its spot: '+(Math.hypot(p.x-N[0],p.y-N[1],p.z-N[2])<.02),isFinite(O.yaw+p.x+p.y)]}")
        print('at home %-6s tap at %s -> %s | %s'%(k,t,a,q))
    # the one that goes along with her, outside and at home. It is as big as in the wild, and it stays on the ground
    for at in('outside','at home'):
        for k in('imp','fire','snake','storm','hexer','dark','spider','knife','brute','boss'):
            await e("([k,at])=>{G.sv.active=k;if(at==='outside')G.goOut();else G.goHome();G.summon(k);G.run(90);window.O=G.pet}",[k,at]);t=await tap('O');a=await e(ph)
            q=await e("()=>{let i=0;while(G.emb&&G.emb.ph!=='hug'&&i++<600)G.run(1);const a=G.emb?G.emb.ph+' after '+(i/60).toFixed(1)+' s':'gave up',P=G.P.position,p=O.g.position,H=+(p.y-P.y).toFixed(2),D=+Math.hypot(p.x-P.x,p.z-P.z).toFixed(2);let j=0;while(G.emb&&j++<400)G.run(1);G.run(120);return[a,'size '+O.g.scale.x,'higher than her by '+H,'lasts '+(j/60).toFixed(1)+' s',+Math.hypot(p.x-P.x,p.z-P.z).toFixed(1)+' m away after',Math.abs(p.y-P.y)<.1,isFinite(O.yaw+p.x+p.y)]}")
            print('companion %s %-6s tap at %s -> %s | %s'%(at,k,t,a,q))
    print('mistakes',await e("G.WILD.oops"))
asyncio.run(shots2.session(sys.argv[1],f,390,844,.5))
