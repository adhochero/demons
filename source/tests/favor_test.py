# everybody says what they need and what she gets for it, a yes starts with Yes and a no with No, and she gets exactly what they've promised. Also the frights, the big requests, and a game that was saved before there was any of this. python3 favor_test.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import os,sys,json;os.environ.setdefault('KNOWS_CH','6');sys.path.insert(0,ROOT+'/tests')
import tl,shots2
page=sys.argv[1];bad=0
def ok(b,t):
    global bad
    bad+=not b;print(('  ok   ' if b else '  !!   ')+str(t),flush=True)
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={GIFTS,WARD,given,gets,hero,",1)
JS="""()=>{window.$=i=>document.getElementById(i);window.Q={
 /* somebody stands in front of her and says what's in l. pick: which answers she gives. All of it comes back, with the answers and the picture */
 talk(kind,pick,actor){const p=G.TOWN.folk.find(p=>p.kind===kind);if(p.x>9e3||p.far)G.TOWN.back(p);/* there may be a wall on that side of them */for(const[x,z]of[[1.2,1.2],[-1.2,1.2],[1.2,-1.2],[-1.2,-1.2]]){G.goOut(p.x+x,p.z+z,.8);G.run(40);G.TALK.forget(p);if(!G.TALK.ask(p))return'no';let n=0;while(G.TALK.on()&&!G.TALK.talks()&&n++<600)G.run(1);if(G.TALK.talks())break}const o=[];let k=0;
   while(G.TALK.talks()&&o.length<24){let j=0;while(j++<900){G.run(1);if(!$('tmore').hasAttribute('hidden')||$('tpick').querySelector('.call.in')&&[...$('tpick').children].every(b=>b.classList.contains('in')))break}const b=[...$('tpick').children],t=$('tsay').textContent,g=$('tgift').hidden?'':$('tgift').textContent||'?';o.push([t,b.map(b=>b.textContent),g]);
     if(b.length){const w=typeof pick==='function'?pick(b.map(b=>b.textContent),k):(pick[k]||0);k++;b[w].click()}else $('tpaper').click();G.run(2)}return o},
 have(){return[...G.sv.own,...G.sv.pages.map(p=>'r:'+p),...Object.keys(G.sv.bag)]}}}"""
async def fn(pg):
    ev=pg.evaluate;await ev(JS)
    await ev("()=>{G.TUTOR.tale.jump(21);let n=0;G.sv.ch=0;while(G.sv.ch<11&&n++<400)G.run(1);G.run(60);G.JOBS.s.rest=1e9}")
    ALL=await ev("()=>G.JOBS.ALL.map(j=>[j.w,j.k,j.q])")
    print('what they ask, and what they offer');seen=0
    for i,(w,k,q) in enumerate(ALL):
        g=await ev("([w,i])=>{const o=G.GIFTS.OF[w];return[...o.list.map(l=>l[0]),o.food[0]]}",[w,i])
        for x in g:
            r=await ev("([w,i,x])=>{G.sv.own=Object.values(G.GIFTS.OF).filter(o=>o.story).map(o=>o.story[0]).filter(k=>k!==x);G.sv.pages=[];G.sv.bag={};G.sv.heard=[];const j={i,st:0,door:false,g:x};G.sv.jobs=[j];const a=Q.talk(w,[0]);const st=j.st;G.sv.bag={[G.JOBS.ALL[i].k]:1};const had=Q.have(),b=Q.talk(w,()=>0);return[a,st,b,Q.have().filter(q=>!had.includes(q)),G.sv.jobs.length]}",[w,i,x])
            a,st,b,new,left=r
            if type(a) is str or not [l for l in a if l[1]]:ok(False,[w,k,x,r]);break
            last=[l for l in a if l[1]][0]
            good=last[0].startswith(q) and '?' in last[0] and len(last[0])>len(q)+8 and last[1][0].startswith('Yes') and last[1][1].startswith('No') and last[2] not in('','?') and st==1 and (x in new) and left==0
            if not good:ok(False,[w,k,x,last,st,new,left])
            seen+=1
    ok(seen>=38,'%d different ones, and she always gets what they promised'%seen)
    r=await ev("()=>{G.sv.pages=[];G.sv.bag={};G.sv.jobs=[{i:0,st:0,door:false,g:'pie'}];const a=Q.talk('farmer',[1]);return[a.slice(-2),G.sv.jobs.length]}");ok(r[1]==0 and 'Another time' in r[0][-1][0],'a no is a no: %s'%r[0][-1][0])
    r=await ev("()=>{G.sv.pages=[];G.sv.bag={balm:1};G.sv.jobs=[{i:0,st:0,door:false,g:'pie'}];const a=Q.talk('farmer',()=>0);return[a.map(l=>l[1]).flat(),G.sv.bag,G.sv.jobs.length]}");ok(r[0][0]=='Yes, here you are' and r[1].get('pie')==1 and r[2]==0,'if she has it already: %s'%r)
    print('a game from before');r=await ev("()=>{G.sv.own=['hat:rope'];G.sv.pages=[];G.sv.bag={plaster:1};G.sv.jobs=[{i:2,st:1,door:false}];const a=Q.talk('woodcutter',()=>0);return[a.map(l=>l[0]),G.sv.pages,G.sv.jobs.length]}");ok(r[1]==['dye:brown'] and r[2]==0,r)
    r=await ev("()=>{G.sv.own=['hat:rope'];G.sv.pages=[];const o={jobs:[{i:2,st:1,door:false,g:'hat:rope'},{i:3,st:1,g:{}},{i:99,st:1}]};G.JOBS.load(o);return[JSON.parse(JSON.stringify(G.sv.jobs)),G.JOBS.pays(G.sv.jobs[0])]}");ok(r[0][0]['g']=='hat:rope' and r[0][1]['g'] is None and len(r[0])==2 and r[1]=='r:dye:brown','what she has got in the meantime is something else then: %s'%r)
    print('somebody has had a fright');await ev("()=>{G.TUTOR.tale.jump(8);let n=0;G.sv.ch=-1;while(G.sv.ch!==6&&n++<400)G.run(1);for(const d of['people','mass','sheepAsk','sheep','burnAsk','burn','bakerTold','wish'])if(!G.sv.did.includes(d))G.sv.did.push(d);G.MILL.set(4);G.run(60);G.JOBS.s.rest=1e9}")
    for w in('farmer','girl','digger','woodcutter','innkeeper'):
        r=await ev("""w=>{G.sv.own=Object.values(G.GIFTS.OF).filter(o=>o.story).map(o=>o.story[0]);G.sv.jobs=[];G.sv.bag={};if(G.MILL.state()<4)G.MILL.set(4);const i=+Object.keys(G.berserk).find(i=>G.berserk[i].kind==='imp'||1);G.sv.worry={who:w,what:G.berserk[i].kind,i,r:60,f:75,door:false,st:0};const a=Q.talk(w,[0]);const st=G.WORRY.now()&&G.WORRY.now().st;G.sv.worry={...G.sv.worry,st:2};const had=Q.have(),b=Q.talk(w,()=>1);const got=Q.have().filter(q=>!had.includes(q));
          G.sv.worry={who:w,what:G.berserk[i].kind,i,r:60,f:75,door:false,st:0};const c=Q.talk(w,[1]);const s2=G.WORRY.now()&&G.WORRY.now().st;G.sv.worry=null;return[a,st,b.map(l=>l[0]),got,c.map(l=>l[0]),s2]}""",w)
        if not [l for l in r[0] if l[1]]:ok(False,[w,r]);continue
        last=[l for l in r[0] if l[1]][0];ok('?' in last[0] and last[1][0].startswith('Yes') and last[1][1].startswith('No') and last[2] and r[1]==1 and len(r[3])==1 and r[5]==0,[w,last,r[3],r[4][-1]])
    print('the big ones')
    for n,ch,w,who,pick,gift in((6,6,'sheepAsk','shepherd',[1,0],'Wool scarf'),(7,6,'burnAsk','baker',[1,0],'Kerchief')):
        r=await ev("([n,ch,w,who,pick])=>{G.TUTOR.tale.jump(5);let m=0;G.sv.ch=-1;while(G.sv.ch!==ch&&m++<400)G.run(1);G.run(60);G.sv.jobs=[];if(G.MILL.state()<4&&who==='baker'){G.MILL.set(4);G.sv.did.push('bakerTold')}G.run(120);const a=Q.talk(who,pick);G.run(40);return[a,G.sv.did.includes(w)]}",[n,ch,w,who,pick])
        l=[q for q in r[0] if q[1]];ok(r[1] and all(q[1][0].startswith('Yes') and q[2]==gift for q in l),[who]+[[q[0],q[1],q[2]] for q in l])
    ok(not await ev("()=>G.TUTOR.oops.length+G.WILD.oops.length"),'no mistakes %s'%await ev("()=>G.TUTOR.oops.slice(0,1).map(t=>t.slice(0,300))"));print('all fine' if not bad else '%d not right'%bad)
tl.go(page,fn,390,780,.4)
