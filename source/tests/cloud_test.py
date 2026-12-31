# the storm by the last three sheep: she can keep it right away, or after a hug when it's walking with the sheep, and the shepherd gets his nine either way. python3 cloud_test.py page
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import os,sys,json;os.environ.setdefault('KNOWS_CH','6');sys.path.insert(0,ROOT+'/tests')
import tl,shots2
page=sys.argv[1]
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={HUG,owns,get emb_(){return emb},get pet(){return pet},",1)
ok=lambda c,t:print('  ok  ' if c else '  !!  ',t,flush=True)
async def fn(pg):
    ev=pg.evaluate;await ev("("+open(ROOT+'/tests/story_bot.js').read()+")()")
    for how in ('circle','hug','never','have one'):
        r=await ev("""how=>{G.sv.bound=how==='have one'?['storm']:[];G.summon(null);G.TUTOR.tale.jump(6);let n=0;while((G.trip||G.sv.ch!==6)&&n++<900)G.run(1);G.run(60);const log=[];let c=null,line=0,off=0,hug=0,done=null;
          for(let i=0;i<60*420;i++){G.me.hp=100;const d=G.demons.find(d=>d.kind==='storm'&&d.mind&&d.mind.h.friend&&d.g.visible&&!d.dead);if(d&&!c){c=d;log.push('calm after '+(i/60|0))}
            if(c&&c.offer&&!off){off=i;log.push('it asks');if(how==='circle'){G.bot.rest();const q=c.g.position,P=G.P.position,l=Math.hypot(q.x-P.x,q.z-P.z);if(l>4){P.x=q.x+(P.x-q.x)/l*3;P.z=q.z+(P.z-q.z)/l*3}G.run(20);G.choose(true);for(let k=0;k<60*12&&!G.sv.bound.includes('storm');k++)G.run(1);log.push(G.sv.bound.includes('storm')?'hers':'NOT hers')}}
            /* whichever of the two storms trots along */const w_=G.demons.find(d=>d.kind==='storm'&&d.pack===98&&d.g.visible&&!d.dead&&!d.offer&&!d.vow&&d.mind&&d.mind.busy===4);if(w_&&(how==='hug'||how==='have one'))c=w_;const walks=!!w_;if(walks&&line<999&&++line===20){log.push('walks along');line=999}
            if(how==='hug'&&line===999&&!hug&&Math.hypot(c.g.position.x-G.P.position.x,c.g.position.z-G.P.position.z)<9){hug=i;G.bot.rest();off=0;G.HUG.ask(c,'wild');for(let k=0;k<60*12&&!G.sv.bound.includes('storm');k++){G.run(1);if(c.offer&&!c.vow){G.run(20);G.choose(true)}}log.push(G.sv.bound.includes('storm')?'hers after the hug':'NOT hers after the hug')}
            if(how==='have one'&&line===999&&!hug&&Math.hypot(c.g.position.x-G.P.position.x,c.g.position.z-G.P.position.z)<9){hug=i;G.bot.rest();G.HUG.ask(c,'wild');G.run(60*7);log.push('hugged: '+document.getElementById('tip').textContent.slice(0,40));line=0}
            if(G.sv.did.includes('sheep')){done=i;break}G.bot.step();G.run(1)}
          return[log,done&&done/60|0,G.sv.bound,G.TUTOR.oops,G.WILD.oops]}""",how)
        ok(r[1] and (r[2]==['storm'] if how!='never' else r[2]==[]) and r[3:]==[[],[]] and not any('NOT' in l for l in r[0]),'%s: %s, the shepherd has his sheep after %s s, she has %s'%(how,', '.join(r[0]),r[1],r[2]))
tl.go(page,fn,390,780,1)
