# she keeps backing away while she fights: does it ever get its health back in the middle of it? python3 heal_test.py page [kinds]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import os,sys,json;os.environ.setdefault('KNOWS_CH','6');sys.path.insert(0,ROOT+'/tests')
import tl,shots2
page=sys.argv[1];KS=(sys.argv[2] if len(sys.argv)>2 else 'fire,imp,brute').split(',')
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={berserk,harm,",1)
async def fn(pg):
    ev=pg.evaluate;await ev("("+open(ROOT+'/tests/story_bot.js').read()+")()")
    await ev("()=>{G.TUTOR.tale.jump(5);let n=0;G.sv.ch=0;while(G.sv.ch!==6&&n++<400)G.run(1);G.run(200)}")
    for k in KS:
        r=await ev("""k=>{const b=Object.values(G.berserk).find(b=>b.kind===k&&b.h&&!b.guest),P=G.P.position,l=[];let n=0;G.goOut(b.x+6,b.z+5,0);while(!b.h.d&&n++<400)G.run(1);const d=b.h.d;for(const e of G.demons)if(e!==d&&e.fear)e.fear=0;
          let was=d.hp,t=0,mad=false,down=0,cast=0;const x0=P.x,z0=P.z,ang=Math.atan2(P.x-b.x,P.z-b.z);
          for(;t<60&&!d.stun;t+=1/60){G.me.hp=G.me.mp=100;const p=d.g.position,q=Math.hypot(p.x-P.x,p.z-P.z);
            /* two steps back all the time, the way people do it */if(q<6.5)G.bot.push(Math.sin(ang),Math.cos(ang),q<3.4);else G.bot.rest();
            if((cast-=1/60)<=0&&d.mad&&q<10&&G.me.cd[0]<=0){G.target=d;G.cast(0);cast=.75}
            G.run(1);if(d.hp>was+1)l.push([+t.toFixed(1),'from '+Math.round(was)+' to '+Math.round(d.hp)+' of '+Math.round(d.max),'she is '+q.toFixed(1)+' m away, home is '+Math.hypot(p.x-d.home.x,p.z-d.home.z).toFixed(1)]);if(mad&&!d.mad&&!d.stun)l.push([+t.toFixed(1),'gives up with '+Math.round(d.hp)+' of '+Math.round(d.max)]);mad=d.mad;was=d.hp}
          G.bot.rest();return[d.kind,Math.round(d.max),d.stun?'worn out after '+t.toFixed(0)+' s':'still '+Math.round(d.hp),l.slice(0,8)]}""",k);print(json.dumps(r),flush=True)
tl.go(page,fn)
