# what people give her, day by day, in a whole game: python3 gifts.py PAGE SEED SECONDS [from part]
import sys,asyncio;sys.path.insert(0,'/home/claude/work/new/t');sys.path.insert(0,'/home/claude/work/live')
import nl,shots2
page,seed,secs=sys.argv[1],int(sys.argv[2]),float(sys.argv[3]);frm=sys.argv[4] if len(sys.argv)>4 else 'new';BOT=open('/home/claude/work/new/t/bot1.js').read()
async def fn(pg):
    ev=pg.evaluate;await ev("("+BOT+")()")
    await ev("s=>{let a=s>>>0;Math.random=()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}}",seed)
    await ev("frm=>{if(frm==='new'){G.travel(()=>{});G.sv.bound=[];G.summon(null);G.TUTOR.begin(0)}else G.TUTOR.tale.jump(+frm)}",frm)
    await ev("""()=>{const W=window.W_={l:[],own:new Set(G.sv.own),kn:new Set(),t:0},K=Object.keys(G.BAG.BOOK);for(const k of K)if(G.BAG.knows(k))W.kn.add(k);const S0=G.bot.step;
      G.bot.step=function(){const r=S0.apply(this,arguments);W.t+=1/60;const D='day '+G.sv.day+(G.DAY.day?'':G.DAY.night?' night':' evening')+' (ch '+G.sv.ch+', '+W.t.toFixed(0)+' s)';
        for(const k of G.sv.own)if(!W.own.has(k)){W.own.add(k);W.l.push(D+'  '+k)}for(const k of K)if(!W.kn.has(k)&&G.BAG.knows(k)){W.kn.add(k);W.l.push(D+'  recipe '+k)}return r}}""")
    t=0
    while t<secs:
        r=await ev("()=>{const n=G.bot.run(10);G.bot.log.splice(0);return[n,W_.l.splice(0),G.sv.ch,G.sv.day,G.TUTOR.oops.splice(0)]}");t+=r[0]
        for x in r[1]:print(x,flush=True)
        if r[4]:print('OOPS',r[4][:2],flush=True)
    print('end',round(t),'ch',r[2],'day',r[3],flush=True)
asyncio.run(shots2.session(page,fn,w=390,h=844,dpr=1,init="localStorage.clear()"))
