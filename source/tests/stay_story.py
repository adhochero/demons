# the whole story, played by the test player: is everyone who's calm out there one that has been helped. python3 stay_story.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys,json,os;sys.path.insert(0,ROOT+'/tests');os.environ['KNOWS_CH']='0'
import tl,begin_test as B,shots2
page=sys.argv[1]
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={fears,with_,num,out_:out,",1)
EYE="""()=>{const run=G.run,was=new Map();window.HELP=[];window.ODD=[];G.run=(n,f)=>{for(let i=0;i<n;i++){run(1);f&&f(i);for(const d of G.demons){const a=was.get(d),b=d.dead||!d.g.visible?0:d.fear?1:2;if(a===1&&b===2&&d.mind){HELP.push([G.sv.ch,d.kind,d.mind.g.i,d.mind.h.as?d.mind.h.as.g.i:null]);}was.set(d,b);
   if(b===2&&d.mind&&d.mind.g.i>=0&&!d.mind.g.pal&&!d.mind.h.free&&ODD.length<9)ODD.push([G.sv.ch,d.kind,d.mind.g.i])}for(const d of[...was.keys()])if(!G.demons.includes(d))was.delete(d)}}}"""
SUM="()=>{const c=G.haunts.filter(h=>!h.g.pal&&h.free);return[HELP.length,c.length,c.filter(h=>G.with_(h)).length,c.map(h=>h.kind+h.g.i).join(' '),G.sv.bound.join(' '),JSON.stringify(G.sv.from),ODD]}"
async def fn(pg):
    ev=pg.evaluate;await ev(EYE);await B.start(pg,0)
    for k in range(40):
        on=await ev("()=>{ME.auto({max:20,stop:()=>!G.TUTOR.on});return G.TUTOR.on}")
        if not on:break
    print('the first day',await ev("[ME.t,G.sv.ch]"),await ev(SUM),flush=True);await ev("ME.off();G.pad.id=null");await ev("("+open(ROOT+'/tests/story_bot.js').read()+")()");last=None;t=0
    for k in range(220):
        r=await ev("[G.bot.run(20,()=>G.sv.ch>11),G.bot.log.splice(0),G.TUTOR.oops.splice(0),G.sv.ch,G.sv.did.join(' ')]")
        for a,l in r[1]:
            if 'STUCK' in l or 'EMPTY' in l:print('     ',a,l)
        for o in r[2]:print('OOPS',o[:700],flush=True)
        if (r[3],r[4])!=last:print('%5.0f'%(t+(k+1)*20),'ch',r[3],r[4][-50:],await ev(SUM),flush=True);last=(r[3],r[4])
        if r[0]<20:print('the end after %.0f s'%(t+k*20+r[0]));break
    print('helped:',await ev("HELP"));s=await ev(SUM);print(s);print('how afraid they were at the end is 0, who is left:',await ev("[G.fears('imp'),Object.keys(G.berserk).length]"));print('ALL FINE' if s[0]>=s[1]-1 and not s[6] and r[3]>11 else 'BAD')
tl.go(page,fn,390,780,1)
