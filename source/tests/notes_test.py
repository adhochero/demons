# her notes next to the map: only what she has been told, checked off once it's made, gone once they have it, and a tap leads there. python3 notes_test.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import os,sys,json;os.environ.setdefault('KNOWS_CH','6');sys.path.insert(0,ROOT+'/tests')
import tl,shots2
page=sys.argv[1];bad=0
def ok(b,t):
    global bad
    bad+=not b;print(('  ok   ' if b else '  !!   ')+str(t),flush=True)
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={NOTES,",1)
HELP="""()=>{window.$=i=>document.getElementById(i);window.N={jump(i,ch){G.TUTOR.tale.jump(i);let n=0;G.sv.ch=0;while(G.sv.ch!==ch&&n++<400)G.run(1);G.run(60)},
 open(){if($('chart').hidden)$('mapb').click();return $('notes').hidden?[]:[...document.querySelectorAll('#notes button')].map(b=>b.querySelector('span').childNodes[0].textContent+(b.querySelector('small')?' / '+b.querySelector('small').textContent:'')+(b.querySelector('.ck')?b.querySelector('.ck path')?' [x]':' [ ]':'')+(b.classList.contains('now')?' <<':''))},shut(){if(!$('chart').hidden)$('mapb').click()},
 tap(i){document.querySelectorAll('#notes button')[i].click();const m=G.TRAIL.mark;return m&&[Math.round(m.r),Math.round(m.f),m.n]}}}"""
async def fn(pg):
    ev=pg.evaluate;await ev(HELP)
    print('nobody has asked for anything');await ev("()=>{N.jump(5,6);G.sv.jobs=[];G.sv.lost=[]}");r=await ev("()=>N.open()");ok(r==[] and await ev("()=>$('notes').hidden"),r);await ev("()=>N.shut()")
    print('two orders and what the story wants');await ev("()=>{G.sv.did.push('burnAsk');G.sv.jobs=[{i:2,st:1,door:false},{i:14,st:1,door:true},{i:12,st:1,door:false}];G.sv.read=['plaster','rub'];G.sv.bag={mallow:1};G.run(30)}");r=await ev("()=>N.open()")
    for q in r:print('       ',q)
    ok(len(r)==4 and r[0].startswith('Burn salve / For the baker') and '[ ]' in r[1] and 'Cattails 0/2' in r[1] and 'Mallow' not in r[1],'one line each, and what is still missing')
    m=await ev("()=>N.tap(1)");ok(m and m[2]=='the cattails','a tap leads to where the cattails grow: %s'%m);r=await ev("()=>N.open()");ok(r[1].endswith('<<'),'and it is marked');m=await ev("()=>N.tap(1)");ok(not m,'another tap, and the cross is gone');await ev("()=>N.shut()")
    await ev("()=>{G.sv.bag={cattail:2,mallow:1};G.run(10)}");r=await ev("()=>N.open()");ok('You have everything' in r[1],r[1]);m=await ev("()=>N.tap(1)");ok(m and m[2]=='home','to the pot: %s'%m);await ev("()=>N.shut()")
    await ev("()=>{G.sv.bag={plaster:1};G.run(10)}");r=await ev("()=>N.open()");print('       ',r);ok('[x]' in r[1] and '[ ]' in r[2],'one plaster, two people: one check mark');m=await ev("()=>N.tap(1)");ok(m and m[2]=='the woodcutter',m);await ev("()=>N.shut()")
    await ev("()=>{G.sv.bag={plaster:2,rub:1};G.run(10)}");r=await ev("()=>N.open()");print('       ',r);ok(sum('[x]' in q for q in r)==3 and 'pick it up' in r[2] and 'churchyard' in r[3],'three check marks');await ev("()=>N.shut()")
    await ev("()=>{G.JOBS.done(G.sv.jobs[0],{kind:'woodcutter'})}");r=await ev("()=>N.open()");ok(len(r)==3,'he has it, so it is gone: %s'%r);await ev("()=>N.shut()")
    print('the sheep');await ev("()=>{N.jump(6,6);G.sv.jobs=[];G.run(200)}");r=await ev("()=>N.open()");m=await ev("()=>{N.tap(0);return N.tap(0)}") if '<<' in r[0] else await ev("()=>N.tap(0)");ok(r and 'sheep' in r[0] and m and m[2]=='some of the sheep','%s, %s'%(r,m));await ev("()=>N.shut()")
    print('every part of the story')
    for i in range(22):
        c=await ev("i=>{const p=G.TUTOR.tale.PARTS[i];N.jump(i,p[1]);G.sv.jobs=[];G.run(260);if(G.TUTOR.tale.acts||G.TUTOR.holds)return[p[0],'(a scene)'];if(G.TUTOR.no('map'))return[p[0],'(no map yet)'];const l=N.open(),t=[];for(let k=0;k<l.length;k++){const m=/<</.test(l[k])?(N.tap(k),N.tap(k)):N.tap(k);t.push(m?m[2]:'nowhere')}N.shut();return[p[0],l,t]}",i);print('       ',c);
        if len(c)>2:ok('nowhere' not in c[2] or c[0].startswith('The pr') ,'%s: every note leads somewhere'%c[0]) if c[1] else None
    ok(not await ev("()=>G.TUTOR.oops.length+G.WILD.oops.length"),'no mistakes');print('all fine' if not bad else '%d not right'%bad)
tl.go(page,fn,390,780,.4)
