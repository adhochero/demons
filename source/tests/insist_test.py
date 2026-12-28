# she says she knows her way: the farmer insists, and the first day goes on as always. python3 insist_test.py page
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys,asyncio;sys.path.insert(0,ROOT+'/tests')
import tl,begin_test as B,shots2
page=sys.argv[1]
async def fn(pg):
    ev=pg.evaluate;await B.start(pg,0);said=[]
    for k in range(60):
        r=await ev("()=>{const seen=[];ME.auto({max:4,pick:/^I know/,stop:()=>!G.TUTOR.on||G.TUTOR.part>2});return[G.TUTOR.on,G.TUTOR.part,G.sv.ch,!!G.room,document.getElementById('tsay').textContent]}")
        if r[4] and (not said or said[-1]!=r[4]):said.append(r[4])
        if not r[0] or r[1]>2:break
    print('said last:',said[-4:]);print('  ok  ' if r[0] and r[1]>2 and not r[3] else '  !!  ','still on the first day, part',r[1],'at home:',r[3])
    for k in range(40):
        if not await ev("()=>{ME.auto({max:20,pick:/^I know/,stop:()=>!G.TUTOR.on});return G.TUTOR.on}"):break
    e=await ev("[G.sv.ch,G.sv.know.length,G.TUTOR.oops,ME.t]");print('  ok  ' if e[0]==1 and e[1]==7 and not e[2] else '  !!  ','the end of the first day:',e)
    print('  ok  ' if await ev("!/See you around|back to my carrots/.test(document.documentElement.innerHTML)") else '  !!  ','no way to skip it any more')
asyncio.run(shots2.session(page,fn,390,844,1,True,"localStorage.clear()"))
