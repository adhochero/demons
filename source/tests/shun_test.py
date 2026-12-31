# people and animals get out of the way of a fight: how often is one of them standing where a hit lands. python3 shun_test.py page.html [part ...]   parts: sheep crowd town herd first storm
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import os,sys,json;os.environ.setdefault('KNOWS_CH','6');sys.path.insert(0,ROOT+'/tests')
import tl,shots2
page=sys.argv[1];parts=sys.argv[2:] or['sheep','crowd','town','herd'];bad=0
def ok(b,t):
    global bad
    bad+=not b;print(('  ok   ' if b else '  !!   ')+str(t),flush=True)
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={TOWN,HERD,berserk,WORRY,bump:p=>{const q={x:p.x,z:p.z,y:p.y||0};solid(q,.18);return Math.hypot(q.x-p.x,q.z-p.z)},",1)
JS=r"""()=>{const S=Math.sin,C=Math.cos,A=Math.abs;window.E={
 rf(o){const[a,b]=G.at(1,0),[c,d]=G.at(0,1);return[o.x*a+o.z*b,o.x*c+o.z*d]},
 /* is a spot inside of what a hit has reached by now */
 inHit(h,x,z){if(!h.dmg||h.own)return false;const dx=x-h.x,dz=z-h.z;if(h.hole){const q=Math.hypot(dx,dz);return q<h.w&&q>h.hole}if(h.kind==='c'||h.w>=h.l-1e-6&&h.w>1.2&&h.a===0){return Math.hypot(dx,dz)<Math.max(h.w,h.l)}const f=dx*S(h.a)+dz*C(h.a),s=dx*C(h.a)-dz*S(h.a);return f>-.2&&f<h.l&&A(s)<h.w/2},
 /* get: who. step(i): what she does. Counts how many of them each hit catches */
 watch(get,secs,step){const seen=new Map(),o={hits:0,caught:0,who:{},near:0,secs,fast:0,inside:0,torn:0,moved:0};const last=new Map();
  for(let i=0;i<secs*60;i++){G.me.hp=100;G.me.down=0;step&&step(i);G.run(1);const L=get();
   for(const h of G.hits){let q=seen.get(h);if(!q){if(!h.dmg||h.own)continue;q=new Set();seen.set(h,q);o.hits++}if(h.t>h.go+.05)continue;for(const p of L)if(!q.has(p)&&E.inHit(h,p.x,p.z)){q.add(p);o.caught++;const k=(p.kind||p.k)+' '+h.kindOf;o.who[p.kind||p.k]=(o.who[p.kind||p.k]||0)+1}}
   for(const p of L){const l=last.get(p);if(l){const v=Math.hypot(p.x-l[0],p.z-l[1])*60;o.fast=Math.max(o.fast,v<40?v:0);o.moved+=v/60;/* the ones who catch up may do that where nobody sees it */if(v>40){const[x,y]=G.onScreen(p.x,.5,p.z);if(x>0&&x<innerWidth&&y>0&&y<innerHeight)o.torn++}}last.set(p,[p.x,p.z]);if(i%20===0){for(const d of G.demons)if(d.mad&&!d.dead&&Math.hypot(p.x-d.g.position.x,p.z-d.g.position.z)<d.r+.25)o.near++;if(G.bump(p)>.12)o.inside++}}}
  o.fast=+o.fast.toFixed(1);o.moved=Math.round(o.moved);return o},
 devil(kind,x,z,hp){const n=G.demons.length;G.spawn(kind,60+n,x,z);const d=G.demons[G.demons.length-1];d.home={x,z};d.fear=1;d.hp=d.max=hp||9e4;d.mad=true;d.wait=.6;return d},
 gone(){for(let i=G.demons.length;i--;){const d=G.demons[i];if(d.fear===1){d.mad=false;d.dead=0;G.demons.splice(i,1);d.g.visible=false}}for(let i=G.teles.length;i--;)G.teles[i].t=1e9;G.run(3)},
 /* she walks around it like somebody who dodges now and then */
 dance(d,r=4.2,run=false){let a=Math.random()*6.28,s=1;return i=>{if(i%150===0)s=Math.random()<.5?-1:1;const p=d.g.position,P=G.P.position;a=Math.atan2(P.x-p.x,P.z-p.z)+s*.5;const x=p.x+S(a)*r,z=p.z+C(a)*r;G.bot.push(x-P.x,z-P.z,run);if(i%200===199)G.startDodge&&0}}}}"""
BOT="("+open(ROOT+'/tests/story_bot.js').read()+")()"
async def fn(pg):
    ev=pg.evaluate;await ev(BOT);await ev(JS);await ev("()=>{G.JOBS.s.rest=1e6}")
    if 'sheep' in parts:
        print('the sheep behind her')
        await ev("()=>{G.TUTOR.tale.jump(6);G.run(200)}")
        r=await ev("""()=>{const P=G.P.position,L=()=>G.HERD.all.filter(b=>b.k==='sheep'&&b.lost),o=[];let n=0;while(L().length>3&&n++<12){const b=L()[0];G.goOut(b.x+1.2,b.z+1.2,.8);for(let i=0;i<60*4;i++)G.run(1);o.push(G.HERD.all.filter(b=>b.tame).length)}window.line=G.HERD.all.filter(b=>b.tame);return o}""");n=await ev("()=>line.length");print('   behind her:',r)
        # out on open ground, everybody close behind her
        for kind in('fire','brute','knife','storm','spider','hexer','boss','dark','snake','imp'):
            r=await ev("""kind=>{const[x,z]=G.at(118,58);G.goOut(x,z,.8);for(const b of line){b.x=x+(Math.random()-.5)*3;b.z=z+(Math.random()-.5)*3}for(let i=0;i<60*6;i++){const[a,c]=G.at(118+3*Math.sin(i/60),58+3*Math.cos(i/60));G.bot.push(a-G.P.position.x,c-G.P.position.z,false);G.run(1)}
              const P=G.P.position,d=E.devil(kind,P.x+4,P.z-3),o=E.watch(()=>line,40,E.dance(d));E.gone();G.bot.rest();
              /* and then they come back */let t=0;for(;t<60*14;t++){G.run(1);if(line.every(b=>Math.hypot(b.x-P.x,b.z-P.z)<8))break}o.back=+(t/60).toFixed(1);o.far=+Math.max(...line.map(b=>Math.hypot(b.x-P.x,b.z-P.z))).toFixed(1);return o}""",kind)
            ok(r['caught']<=r['hits']*.03*n and r['back']<13 and not r['torn'],'%-7s %s'%(kind,json.dumps(r)))
    if 'crowd' in parts:
        print('the village at her door')
        for how in('stands with them','goes round it','runs through them'):
            await ev("()=>{G.TUTOR.tale.jump(20);G.run(60)}")
            r=await ev("""()=>{let i=0;for(;i<60*90&&!G.demons.some(d=>d.kind==='fallen'&&d.mad);i++){G.me.hp=100;if(i%30===0&&G.TALK.on())G.TALK.tap&&G.TALK.tap();G.run(1)}window.foe=G.demons.find(d=>d.kind==='fallen');if(foe)foe.hp=foe.max=9e4;return[+(i/60).toFixed(1),!!foe,G.TUTOR.tale.cast.map(p=>p.kind)]}""")
            if not r[1]:ok(False,'no fight: %s'%r);continue
            r=await ev("""how=>{const P=G.P.position,at0=G.TUTOR.tale.cast.map(p=>[p,p.x,p.z]);let to=null;const D=E.dance(foe,5),step=how==='goes round it'?D:how==='stands with them'?i=>{const c=G.TUTOR.tale.cast[2],q=Math.hypot(c.x-P.x,c.z-P.z);if(q>1.6)G.bot.push(c.x-P.x,c.z-P.z,false);else G.bot.rest()}:i=>{if(i%90===0||!to){const c=G.TUTOR.tale.cast[i/90%G.TUTOR.tale.cast.length|0];to={x:c.x,z:c.z}}G.bot.push(to.x-P.x,to.z-P.z,true)};
              const o=E.watch(()=>G.TUTOR.tale.cast,90,step);G.bot.rest();o.out=+Math.max(...at0.map(([p,x,z])=>Math.hypot(p.x-x,p.z-z))).toFixed(1);
              /* down. Does everybody come back to where they stood */foe.hp=1;o.wet=G.TUTOR.tale.cast.filter(p=>G.art.waterAt(p.x,p.z)<-.05).length;return o}""",how)
            ok(r['caught']<=r['hits']*.05 and not r['torn'] and not r['wet'],'she %-18s %s'%(how,json.dumps(r)))
    if 'town' in parts:
        print('people in the village, with one that rages in the square')
        await ev("()=>{G.TUTOR.tale.jump(5);G.run(60)}")
        for kind in('brute','storm','knife'):
            r=await ev("""kind=>{const[x,z]=G.at(1,-6);G.goOut(x,z,.8);G.run(300);const P=G.P.position,L=G.TOWN.folk.filter(p=>p.x<9e3);L.slice(0,5).forEach((p,i)=>{p.x=x+2.6*Math.sin(i*1.26);p.z=z+2.6*Math.cos(i*1.26);p.path=null});const d=E.devil(kind,x+3,z-2),o=E.watch(()=>L,40,E.dance(d));E.gone();G.bot.rest();return o}""",kind)
            ok(r['caught']<=r['hits']*.04*5 and not r['torn'],'%-7s %s'%(kind,json.dumps(r)))
    if 'herd' in parts:
        print('animals that belong there')
        for n,(r_,f_),k in(('meadow',(121,66),'sheep'),('farm',(155.5,-26),'hen'),('geese',(-10,32),'goose'),('pond',(48,-50.5),'duck')):
            r=await ev("""([r,f,k])=>{const[x,z]=G.at(r,f);G.goOut(x,z,.8);G.run(120);const L=G.HERD.near.filter(b=>b.k===k),b=L[0],h=L.map(b=>[b,b.home.x,b.home.z]);const P=G.P.position,d=E.devil('brute',b.x+2.5,b.z+2.5),o=E.watch(()=>L,40,E.dance(d));E.gone();G.bot.rest();o.n=L.length;let t=0;for(;t<60*60;t++){G.run(1);if(h.every(([b,x,z])=>Math.hypot(b.x-x,b.z-z)<12))break}o.home=+(t/60).toFixed(1);o.wrong=G.HERD.near.filter(b=>b.k==='duck'&&G.art.waterAt(b.x,b.z)>-.2).length;return o}""",[r_,f_,k])
            ok(r['caught']<=r['hits']*.04*r['n'] and r['home']<59 and not r['wrong'],'%-7s %s'%(n,json.dumps(r)))
    ok(await ev("()=>G.TUTOR.oops.length+G.WILD.oops.length")==0,'no mistakes: %s'%(await ev("()=>[G.TUTOR.oops,G.WILD.oops]")))
    print('all fine' if not bad else '%d not right'%bad)
tl.go(page,fn,390,780,.4)
