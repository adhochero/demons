# the voices: does everybody have theirs, does what they say fit what's written, and does nobody get cut off. python3 vox_test.py page.html
import sys,json,os;os.environ.setdefault('KNOWS_CH','8')
import tl,shots2
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={EARS,NAVE,F,RT,",1)
page=sys.argv[1];bad=[]
def ok(c,t):print(('  ok   ' if c else '  BAD  ')+str(t)[:420],flush=True);c or bad.append(t)
WHO='farmer hunter priest baker shepherd woodcutter digger seamstress innkeeper girl witch old'.split()
async def fn(pg):
    ev=pg.evaluate
    await ev("async()=>{for(let i=0;i<100&&!SND.list.size;i++)await new Promise(f=>setTimeout(f,100))}")
    # nobody's voice is there before it's needed, so the page opens as fast as before
    r=await ev("w=>w.map(k=>[k,[...SND.list.values()].filter(q=>q.name.startsWith(k+'.')).map(q=>q.name.split('.')[1]+q.n).join(' '),SND.has(k+'.s')])",WHO)
    for k,l,h in r:print('      ',k,l)
    ok(all('s' in l and 'hm2' in l and 'oh2' in l for _,l,_ in r),'everybody has a voice');ok(not any(h for k,_,h in r if k in('old','digger','priest')),'and it stays packed until somebody is close: %s'%[k for k,_,h in r if h])
    t=await ev("async w=>{const t=performance.now();SND.need(['digger.']);for(let i=0;i<200&&!SND.ready('digger.s',9);i++)await new Promise(f=>setTimeout(f,5));const a=performance.now()-t;SND.need(w.map(k=>k+'.'));for(let i=0;i<400;i++){if([...SND.list.values()].filter(q=>w.some(k=>q.name.startsWith(k+'.'))).every(q=>q.raw.filter(Boolean).length+q.buf.filter(Boolean).length===q.n))break;await new Promise(f=>setTimeout(f,50))}return[Math.round(a),[...SND.list.values()].filter(q=>w.some(k=>q.name.startsWith(k+'.'))&&q.raw.filter(Boolean).length+q.buf.filter(Boolean).length<q.n).map(q=>q.name)]}",WHO);ok(t[1]==[],'all of them can be unpacked. One person takes %d ms here'%t[0])
    r=await ev("w=>{const o=[];for(const q of SND.list.values())if(w.some(k=>q.name.startsWith(k+'.')))for(let i=0;i<q.n;i++){const x=(q.raw[i]||[null])[0];if(!x){o.push(q.name+i);continue}let m=0;for(const v of x)m=Math.max(m,Math.abs(v));const T=x.length/24000;if(m>1||m<.01||Math.abs(T-q.T[i])>.12||!(x[0]<.02))o.push([q.name+i,m,T,q.T[i]])}return o}",WHO);ok(r==[],'none of them is broken, and all are as long as they say: %s'%r[:4])
    await ev("()=>{window.LOG=[];SND.lab(400);const run=G.run;G.run=(n,f)=>{for(let i=0;i<n;i++){run(1);f&&f(i);SND.tick(1/60);G.EARS.frame(1/60)}};window.heard=()=>LOG.splice(0).filter(q=>/^(%s)\\./.test(q[1]))}"%'|'.join(WHO))
    L=[("farmer","There you are! I was starting to worry."),("hunter","Hm. And who are you?"),("girl","Oh! Can I come with you?"),("priest","There is nothing up there. Only stones, and what grows between them."),("baker","No."),("seamstress","It’s so quiet over there now… I don’t like it."),("woodcutter","Ha ha! You should have seen your face."),("innkeeper","Yes?"),("digger","I dig, I sleep, I dig. And then somebody comes along and asks me what I’m doing."),("shepherd","Come here! All of you!"),("old","They were never what we thought.")]
    for k,t in L:
        r=await ev("([k,t])=>{heard();G.EARS.hush(.01);const a=SND.now();G.EARS.speak(k,t,'calm',null);const l=heard().map(q=>[+(q[0]-a).toFixed(2),q[1],q[3]]);SND.tick(5);return l}",[k,t]);end=max((a+d for a,_,d in r),default=0);gap=all(r[i+1][0]>=r[i][0]+r[i][2]-.02 for i in range(len(r)-1));last=t.rstrip()[-1]
        ok(r and gap and .35<end<4.2 and (last!='?' or r[-1][1].endswith('.q')) and (last!='!' or r[-1][1][-2:] in('.x','.s')),'%-10s %-62s %s'%(k,t[:60],r))
    # the same line again and again: not the same sentence again and again
    r=await ev("()=>{const o=[];for(let n=0;n<8;n++){heard();const l=[];const p=SND.play;G.EARS.speak('baker','You’re not from around here, are you now.','calm',null);o.push(LOG.length?1:0);SND.tick(4)}return[...SND.list.get('baker.s').buf].filter(Boolean).length}");ok(r>=3,'eight times the same line: %d different sentences'%r)
    # tapped on: whoever is speaking finishes, and what hasn't begun yet stays away. The next line: it fades
    r=await ev("()=>{const s=[];const P=AudioBufferSourceNode.prototype,st=P.stop;P.stop=function(t){s.push([+(t-SND.now()).toFixed(2)]);return st.call(this,t)};G.EARS.hush(.01);s.length=0;G.EARS.speak('farmer','One thing after the other. And then we will see about that! All right?','calm',null);SND.tick(.3);const n=s.length;G.EARS.hush(0,true);const a=s.splice(0);G.EARS.speak('hunter','What is it now?','calm',null);const b=s.splice(0);P.stop=st;return[n,a,b]}");ok(r[0]==0 and len(r[1])>=1 and len(r[2])==1 and r[2][0][0]>.15,'tapped on: %s, and with the next line: %s'%(r[1],r[2]))
    # what she answers
    r=await ev("()=>{heard();const o=[];for(const t of['Yes, I will.','No, not now','What happened?','Thank you!']){G.EARS.answer(t);o.push([t,heard().map(q=>q[1]).join(' ')]);SND.tick(3)}return o}");ok(all(q[1] for q in r) and r[2][1]=='witch.q',r)
    ok(await ev("()=>G.EARS.oops.length+SND.oops.length")==0,'nothing went wrong: %s'%await ev("()=>[...G.EARS.oops,...SND.oops].slice(0,3)"))
    ok(await ev("()=>[...SND.lost].filter(n=>/^(farmer|hunter|priest|baker|shepherd|woodcutter|digger|seamstress|innkeeper|girl|witch|old)/.test(n))")==[],'and nothing was asked for that isn’t there')
    print('all fine' if not bad else '%d BAD'%len(bad))
tl.go(page,fn,390,780,.4)
