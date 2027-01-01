# do the lights ever lead home to the pot while something can still be picked: python3 lights.py PAGE [parts] [seconds]
import sys,asyncio;sys.path.insert(0,'/home/claude/work/new/t')
import nl,shots2
page=sys.argv[1];parts=[int(v) for v in (sys.argv[2] if len(sys.argv)>2 else '3,6,13,14').split(',')];sec=float(sys.argv[3]) if len(sys.argv)>3 else 900
JS="""([p,sec])=>{const B=G.bot,o=[];B.log.length=0;B.said.clear();G.TUTOR.tale.jump(p);let n=0,pot=0,bad=new Map(),last='';const way=[];B.run(sec,()=>{if(n++%20)return false;const m=G.TRAIL.mark,a=G.TUTOR.tale.aim,t=m?m.n:a?a[2]:'';if(t!==last){last=t;if(t)way.push(t)}if(t!=='your pot')return false;pot++;const l=G.BAG.active().filter(k=>!G.BAG.has(k)),q=G.BAG.missing(l),k=Object.keys(q).filter(k=>G.BAG.best(k,1).length);if(k.length){const s='day '+G.sv.day+(G.DAY.night?' night':'')+': '+l.join('+')+' still needs '+k.map(i=>i+' '+q[i]).join(', ');bad.set(s,(bad.get(s)||0)+1)}return false});return[pot,[...bad],way.slice(0,60).join(' > '),G.TUTOR.oops.splice(0)]}"""
async def fn(pg):
    ev=pg.evaluate;await ev("("+open('/home/claude/work/new/t/bot1.js').read()+")()")
    for p in parts:
        r=await ev(JS,[p,sec]);print('part',p,'| seconds to the pot',round(r[0]/3),'| wrong',r[1],'|',r[3] or '');print('   ',r[2][:900],flush=True)
asyncio.run(shots2.session(page,fn,390,844,1,True,"localStorage.clear()"))
