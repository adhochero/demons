# games that were saved by the version before this one, in different states: do they go on? python3 old.py PAGE
import sys,asyncio,json;sys.path.insert(0,'/home/claude/work/new/t')
import nl,shots2
page=sys.argv[1];C3=['back','met','l:book','l:coat','l:glasses','kneeAsk','kneeRead','glim','knees','chart'];K=['stick','run','roll','stam','heart','s0','s1','s2','s3','odd','smoke','circle','book','home','map','bag','hide','call','read','cure']
def sv(ch,did,hour,day=0,bag={},**k):return dict(ch=ch,did=C3+did,hour=hour,day=day,bag=bag,tut=99,know=K,bound=['imp'],met=['imp'],mill=4 if 'mill' in did else 0,own=['hat:straw'],at=1e12,cures=0,**k)
S=['shepAsk'];D=S+['drops'];C=D+['ring9','cloud'];H=C+['sniff','coat','sheep'];M=['sewAsk','sewTea','eyes','mill']
L={'asked the shepherd first, drops made':sv(3,S,0,0,{'drops':1}),'gave him the drops, evening':sv(3,D,1),'in the meadow with the sheep':sv(3,C,1),'sheep counted, first night':sv(3,H,2),'both done, night':sv(3,M+H,2),'tea given, night, looking for the shepherd':sv(3,M[:2],2),'mill done, night':sv(3,M,2),'mill done, day, shepherd asked':sv(3,M+['scarf','sewThx']+S,0,1,{'skullcap':3}),
 'after Part 1, evening, two requests':sv(4,M+H+['window','scarf','sewThx','part1'],1,3,jobs=[dict(i=0,st=1,door=True),dict(i=11,st=1,door=False)]),'after Part 1, a fright':sv(4,M+H+['window','scarf','sewThx','part1'],0,3,worry=dict(who='farmer',what='imp',i=7,r=-130,f=72,door=True,st=1)),'v2, tea given, first evening':sv(3,M[:2],1),'v2, first night':sv(3,M[:2]+['dark1'],2),'v2, mill done, first night':sv(3,M+['dark1'],2),'v2, second morning':sv(3,M+['dark1'],0,1),'v2, second day, has to pick':sv(3,M+['dark1','scarf','sewThx']+S,0,1),'v2, second evening':sv(3,M+['dark1','scarf','sewThx']+S,1,1,{'skullcap':2}),'v2, second night':sv(3,M+['dark1','scarf','sewThx']+S,2,1,{'skullcap':2}),'v2, sheep back':sv(3,M+['dark1','scarf','sewThx']+S+['ring9','cloud','sniff','herd'],2,1,{'skullcap':2}),'v2, only the book':dict(sv(2,[],0),did=['back','met','l:book'],know=K[:17]),'v2, knees done':dict(sv(2,[],0),did=C3[:-1]),
 'house, first day':dict(sv(2,[],0),did=['back','met'],know=K[:14]),'asked about the knees':dict(sv(2,[],0),did=['back','met','l:book','kneeAsk'],know=K[:14])}
async def one(n,o):
    async def fn(pg):
        ev=pg.evaluate;await ev("("+open('/home/claude/work/new/t/bot1.js').read()+")()");t=0;out=[]
        while t<1500:
            r=await ev("()=>{const n=G.bot.run(10,()=>G.sv.ch>4||G.sv.ch===4&&G.sv.did.includes('good1')&&G.DAY.night);return[n,G.TUTOR.oops.splice(0),G.sv.ch,G.sv.did.slice(-2).join(' '),G.sv.hour,G.sv.day,G.bot.log.splice(0).map(q=>q[1])]}")
            t+=r[0];out+=r[1]
            if r[0]<10:break
        print(('ok   ' if t<1500 else 'STUCK'),n,'%.0f s'%t,r[2:6],out[:2],'' if t<1500 else await ev("[G.sv.did.join(' '),G.TUTOR.wants(),G.TUTOR.tale.aim,G.room,JSON.stringify(G.sv.jobs),JSON.stringify(G.sv.worry),JSON.stringify(G.sv.bag),G.TUTOR.tale.notes.map(o=>o.t+': '+o.s)]"),flush=True)
    await shots2.session(page,fn,390,760,1,True,init="if(!sessionStorage.getItem('x')){sessionStorage.setItem('x','1');localStorage.setItem('demons2-save',"+json.dumps(json.dumps(o))+")}")
async def main():
    for n,o in L.items():
        if len(sys.argv)<3 or sys.argv[2] in n:await one(n,o)
asyncio.run(main())
