# after the end nobody hides: the one at her side comes out by itself and stays out in the village and in the church, those at home stay where they are when somebody comes in, and nobody walks through them. Before the end everything hides like it used to. python3 after_test.py page.html [out.jpg]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys,io;sys.path.insert(0,ROOT+'/tests')
import tl
from PIL import Image
page=sys.argv[1];out=sys.argv[2] if len(sys.argv)>2 else None
ok=lambda b,t:print(('  ok   ' if b else '  !!   ')+t,flush=True)
JS="""()=>{const D=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);window.V={
 st:()=>({ch:G.sv.ch,room:G.room,nave:G.NAVE.in,pet:G.pet&&G.pet.kind,vis:!!G.pet&&G.pet.g.visible,who:G.SHADE.who}),
 folk:()=>G.TOWN.folk.filter(p=>p.o&&p.o.g.visible),
 /* one visit. How close they get to any devil, compared to how big it is, and how it ends */
 visit(x,z,shot){const P=G.P.position,J=G.JOBS;P.x=x;P.z=z;P.y=1.5;G.run(40);J.s.rest=0;let t=0,seen=0,low=9,who='',said='',hid=0,talk=0,arr=null,done=null;
  for(;t<150;t+=1/60){G.run(1);const g=J.s.guest;const s=document.getElementById('shout');if(!s.hidden&&!s.classList.contains('off'))said=s.textContent;
   if(g){seen=1;const all=[...G.guests,G.pet].filter(o=>o);for(const o of all){if(o.hid||!o.g.visible){hid++;continue}const p=o.g.position;if(Math.abs(p.y-g.y)>1)continue;const q=D(p,g)-o.k.r*o.g.scale.x;if(q<low){low=q;who=o.kind}}
     if(arr===null&&D(g,P)<2.2)arr=t;
     if(G.TALK.on()&&(++talk%40)===0){const b=document.querySelector('#tpick .call.in');if(b)b.click();else G.TALK.next()}}
   else if(seen&&!J.s.guest){done=t;break}}
  G.run(120);return{arr:arr&&+arr.toFixed(1),done:done&&+done.toFixed(1),low:+low.toFixed(2),who,said,hid,company:G.TUTOR.tale.company,oops:G.TUTOR.oops.length}}}}"""
async def fn(pg):
    ev=pg.evaluate;await ev(JS);ims=[]
    async def shot():
        await ev("G.draw()");await pg.wait_for_timeout(80);ims.append(Image.open(io.BytesIO(await pg.screenshot(type='png'))).convert('RGB'))
    ALL="['imp','fire','hexer','brute','snake','spider','knife','dark','storm','boss']"
    print('the end, with somebody in her shadow');await ev(f"()=>{{G.sv.bound={ALL};G.goHome();G.run(60);G.summon('brute');G.run(60);G.TUTOR.tale.jump(20);G.run(200)}}");a=await ev("V.st()");await ev("()=>{G.TUTOR.tale.jump(21);G.run(260)}");b=await ev("V.st()");ok(b['pet'] and b['vis'],'it comes out by itself: %s -> %s'%(a,b))
    print('a walk through the village');
    for k in ('imp','brute','storm','boss'):
        r=await ev("""k=>{G.goOut(...G.at(2,-3),.8);G.summon(k);G.run(60);const P=G.P.position,R=G.at(1,0),F=G.at(0,1);let hid=0,run=0,low=9,near=0,t=0,x=0,z=0;for(let i=0;i<60*50;i++){if(i%150===0){const l=V.folk().sort((a,b)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(b.x-P.x,b.z-P.z)),p=l[(i/150)%Math.min(4,l.length)|0];x=p.x;z=p.z}
          const dx=x-P.x,dz=z-P.z,l=Math.hypot(dx,dz)||1,r=(dx*R[0]+dz*R[1])/l,f=(dx*F[0]+dz*F[1])/l,k2=l>1.6?G.T.R*.98:0;G.pad.id=9;G.pad.x=r*k2;G.pad.y=-f*k2;G.pad.mode='walk';G.run(1);if(!G.pet||!G.pet.g.visible)hid++;for(const p of V.folk()){if(p.run)run++;const q=Math.hypot(p.x-G.pet.g.position.x,p.z-G.pet.g.position.z)-G.pet.k.r;if(q<low)low=q;if(q<.05)near++}}G.pad.id=null;return{hid,run,low:+low.toFixed(2),through:+(near/60).toFixed(1),oops:G.TUTOR.oops.length}}""",k)
        ok(r['hid']==0 and r['run']==0 and not r['oops'],'%s next to her for 50 s among people: %s'%(k,r))
    if out:await shot()
    print('somebody stops her in the village')
    for k in ('imp','brute','boss'):
        r=await ev("""k=>{for(let i=0;i<60*40&&G.TOWN.folk.some(p=>p.led);i++){if(G.TALK.on())G.TALK.stop();G.run(1)}G.sv.jobs.length=0;G.goOut(...G.at(3.4,-4.5),.8);G.summon(k);G.run(80);G.JOBS.s.rest=0;let low=9,t=0,talk=0,who='',ok=false;const P=G.P.position;let asked=0;for(;t<40;t+=1/60){G.run(1);/* the ones who can't leave their work call her over */const j=G.sv.jobs[0];if(j){G.JOBS.s.rest=1e6;if(j.n>=0&&!asked&&t>1){asked=1;const w=G.TOWN.folk.find(p=>p.kind===G.JOBS.job(j).w),n=G.TOWN.N[G.TOWN.tools.nearest(w)];P.x=n.x;P.z=n.z;G.run(2);G.TALK.ask(w)}}const p=G.TOWN.folk.find(p=>p.led);if(p){who=p.kind;const q=Math.hypot(p.x-G.pet.g.position.x,p.z-G.pet.g.position.z)-G.pet.k.r;if(q<low)low=q}if(G.TALK.on()){ok=true;if((++talk%40)===0){const b=document.querySelector('#tpick .call.in');if(b)b.click();else G.TALK.next()}}else if(ok)break}G.run(60);return{t:+t.toFixed(1),who,low:+low.toFixed(2),talked:ok,vis:G.pet&&G.pet.g.visible,jobs:G.sv.jobs.length,oops:G.TUTOR.oops.length}}""",k)
        ok(r['talked'] and r['vis'] and r['low']>-.12 and not r['oops'],'%s at her side: %s'%(k,r))
    print('in the church');r=await ev("()=>{G.NAVE.enter();G.run(120);return V.st()}");ok(r['nave'] and r['vis'],str(r))
    if out:await shot()
    print('at home, with all of them')
    for k in ('imp','brute','boss'):
        await ev(f"()=>{{G.goHome();G.run(40);G.summon('{k}');G.run(80);G.sv.jobs.length=0}}")
        for x,z in ((.95,1.75),(-1.2,-1.6),(2.6,-.6),(-2.6,1.6)):
            r=await ev("([x,z])=>{G.sv.jobs.length=0;return V.visit(x,z)}",[x,z]);ok(r['done'] is not None and r['hid']==0 and not r['company'] and r['low']>-.12 and not r['oops'],'%s at her side, she is at %s: %s'%(k,(x,z),r))
    if out:
        await ev("()=>{G.sv.jobs.length=0;G.P.position.set(.95,1.5,1.75);G.run(30);G.JOBS.s.rest=0;for(let i=0;i<60*30&&!G.JOBS.s.guest;i++)G.run(1);for(let i=0;i<60*12&&!G.TALK.on();i++)G.run(1);G.run(50)}");await shot()
    print('before the end');await ev(f"()=>{{G.TUTOR.tale.jump(8);G.run(100);G.sv.bound={ALL};G.sv.jobs.length=0;G.goHome();G.run(40);G.summon('imp');G.run(60)}}");r=await ev("()=>V.visit(.95,1.75)");ok(r['done'] is not None and r['hid']>300,'all of them hide when somebody comes in: %s'%r);
    r=await ev("()=>{G.run(300);return[G.guests.filter(o=>o.g.visible).length,V.st()]}");ok(r[0]==9 and r[1]['vis'],'and come out again: %s'%r)
    r=await ev("()=>{G.NAVE.enter();G.run(120);return V.st()}");ok(r['who']=='imp' and not r['vis'],'in the church it stays in her shadow: %s'%r)
    r=await ev("()=>{G.goOut(...G.at(2,-3),.8);G.run(120);return V.st()}");ok(r['who']=='imp' and not r['vis'],'in the village, too: %s'%r)
    if ims:
        w,h=ims[0].size;S=Image.new('RGB',(w*len(ims),h));[S.paste(m,(i*w,0)) for i,m in enumerate(ims)];S.save(out,quality=88);print(S.size)
tl.go(page,fn,390,844,1 if out else .5)
