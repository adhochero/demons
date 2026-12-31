# the whole story with the ears open: what is played where, and does anything go wrong. snd_story.py page.html OUT.json [WxH]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys,json,os;sys.path.insert(0,ROOT+'/tests');os.environ['KNOWS_CH']='0'
import tl,begin_test as B,shots2,asyncio
page,out=sys.argv[1:3];W,H=(int(v) for v in (sys.argv[3] if len(sys.argv)>3 else '390x780').split('x'))
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={EARS,",1)
EAR="""()=>{window.LOG=[];window.OUT=[];SND.lab(1);const run=G.run;window.SEC=0;window.TUNES=[];let last='';G.run=(n,f)=>{for(let i=0;i<n;i++){run(1);f&&f(i);SND.tick(1/60);SEC+=1/60;G.EARS.frame(1/60);const c=SND.playing||'-';if(c!==last){last=c;TUNES.push([+SEC.toFixed(1),c,G.EARS.place,G.sv.ch])}}};return SND.stats()}"""
async def fn(pg):
    ev=pg.evaluate;await ev("async()=>{for(let i=0;i<100&&!SND.list.size;i++)await new Promise(f=>setTimeout(f,100));SND.need([...SND.list.keys()]);for(let i=0;i<300;i++){let ok=true;for(const q of SND.list.values())if(q.raw.filter(Boolean).length+q.buf.filter(Boolean).length<q.n)ok=false;if(ok)break;await new Promise(f=>setTimeout(f,200))}}")
    print(await ev(EAR));await B.start(pg,0)
    for k in range(40):
        on=await ev("()=>{ME.auto({max:20,stop:()=>!G.TUTOR.on});return G.TUTOR.on}")
        if not on:break
    print('the first day',await ev("[ME.t,G.sv.ch,LOG.length]"),flush=True);await ev("ME.off();G.pad.id=null");await ev("("+open(ROOT+'/tests/story_bot.js').read()+")()");last=None;t=0;allp=[]
    for k in range(200):
        r=await ev("[G.bot.run(20,()=>G.sv.ch>11),G.bot.log.splice(0),[...G.TUTOR.oops.splice(0),...G.EARS.oops.splice(0),...SND.oops.splice(0)],G.sv.ch,G.sv.did.join(' '),SND.stats().live,SND.levels()]")
        for a,l in r[1]:
            if 'STUCK' in l:print('     ',a,l)
        for o in r[2]:print('OOPS',o[:700],flush=True)
        if (r[3],r[4])!=last:print('%5.0f'%(t+(k+1)*20),'ch',r[3],r[4][-60:],r[5],r[6],flush=True);last=(r[3],r[4])
        if r[0]<20:print('the end after %.0f s'%(t+k*20+r[0]));break
    print('no such sound:',await ev('[...SND.lost]'));json.dump({'log':await ev('LOG'),'tunes':await ev('TUNES'),'sec':await ev('SEC')},open(out,'w'))
asyncio.run(shots2.session(page,fn,W,H,1,True,"localStorage.clear()"))
