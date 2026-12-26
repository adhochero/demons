# the whole beginning in one go, on foot, by somebody who only does what the screen says: from the boat to the first familiar and the first job.
# Writes down everything that is said, and how long it takes. python3 story_test.py page.html [answers, like "did it do|only scared"] [30, pictures a second]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
exec(open(ROOT+'/tests/begin_test.py').read())
P0=PLAYER.replace("G.TUTOR.begin(+(new URLSearchParams(location.search).get('part')||0));return 1","G.renderer.render=()=>{};return 1")
async def f(pg):
    await pg.evaluate(P0);pick=sys.argv[2] if len(sys.argv)>2 else 'xxx';fps=sys.argv[3] if len(sys.argv)>3 else '60'
    r=await pg.evaluate("""([pick,fps])=>{ME.dt=1/fps;let near=99,by=new Set();const see=()=>{if(!G.TUTOR.on&&!G.room)for(const d of G.demons)if(d.fear&&!d.stun&&!d.dead&&!d.mad&&d.mind){const l=Math.hypot(d.g.position.x-G.P.position.x,d.g.position.z-G.P.position.z);if(l<13)by.add(d.mind.h);if(d.mind.h.g!==G.MILL.home)near=Math.min(near,l)}};
      const ok=ME.auto({max:900,stuck:95,react:.8,read:1.1,pick:new RegExp(pick),mess:()=>{see()},stop:()=>G.MILL.state()===4&&!G.TUTOR.no('read')&&!G.TUTOR.crew.seamstress});ME.off();ME.tick(200);return[ok,(ME.t/60).toFixed(1)+' minutes','berserk ones she passed: '+by.size+', the closest '+near.toFixed(1)+' m','familiar '+(G.pet&&G.pet.kind),'scarf '+G.sv.scarf,'knows '+G.sv.know.length+' of 19, still not: '+['stick','run','roll','stam','heart','mana','s0','s1','s2','s3','map','book','smoke','circle','hide','call','read','home','priest'].filter(k=>G.TUTOR.no(k))]}""",[pick,int(fps)])
    for q in await pg.evaluate("()=>ME.L.splice(0)"):print('  ',q)
    print(r,await pg.evaluate("()=>[G.TUTOR.oops,G.WILD.oops]"))
if __name__=='__main__':asyncio.run(shots2.session(sys.argv[1],f,390,844,.25,init="localStorage.clear();window.requestAnimationFrame=()=>0"))
