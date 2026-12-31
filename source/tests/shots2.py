import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,json
from playwright.async_api import async_playwright
HOOK="""window.G={/* everybody out there is fine */calm(){for(const h of haunts)h.free=true;fearT=0;fearStep(0)},/* nobody else around, as far as her familiar is concerned */alone(){for(const p of TOWN.folk){p.led=()=>{};p.x=p.z=9e3}},/* everything as on the first day. The closest home where one of this kind rages. only: the others in there are fine */first(k,only){goHome();sv.worry=null;sv.mill=k==='spider'?3:4;sv.free=[];for(const h of haunts){h.free=h.friend=false;h.back=0}for(const g of packs)g.fear=null;for(const i in berserk)delete berserk[i];fearT=0;fearStep(0);const b=G.rage[k];if(b&&only){for(const h of b.g.who)if(h!==b.h)h.free=true;moodOf(b.g)}return b},get rage(){const o={};for(const i in berserk){const b=berserk[i],q=o[b.kind];if(!q||Math.hypot(b.r,b.f)<Math.hypot(q.r,q.f))o[b.kind]=b}return o},CHART:typeof CHART==='undefined'?null:CHART,TRAIL:typeof TRAIL==='undefined'?null:TRAIL,WILD:typeof WILD==='undefined'?null:WILD,packs:typeof packs==='undefined'?null:packs,spare:typeof spare==='undefined'?null:spare,spawn,goHome,goOut,haunts,guests,coven,travel,ground,NOOK,wayOn,KINDS,PERK,cols:null,get room(){return room},get up(){return up},set up(v){up=v},get climb(){return climb},get trip(){return trip},get yaw(){return yaw},set yaw(v){yaw=v},keys,startDodge,choose,stun,harm,settle,placeAt,resize,me,demons,P,T,THREE,scene,renderer,cam,art,camT,sv,summon,cast,hits,shots,teles,st,get target(){return target},set target(v){target=v},get pet(){return pet},pad,vel,strike,
 at:(r,f)=>[RT.x*r+F.x*f,RT.z*r+F.z*f],
 run(n,f){for(let i=0;i<n;i++){update(typeof TUTOR==='undefined'||!TUTOR.clock?1/60:TUTOR.clock(1/60));f&&f(i)}},
 draw(){drawPad(1/60);drawCombat(1/60);renderer.render(scene,cam)},
 go(r,f,n=1){const[x,z]=G.at(r,f);goOut(x,z,.8);G.run(n);G.draw()},
 in(x,z,u=0,n=2,a=.75){goHome(x,z,u,a);G.run(n);G.draw()}};G.run(1);
}"""
import base64
FD=ROOT+'/node_modules/@fontsource/'
_CV='/tmp/caveat/package/files/caveat-latin-700-normal.woff2'
FONTS="@font-face{font-family:'Caveat';font-weight:700;src:url(data:font/woff2;base64,%s) format('woff2')}"%base64.b64encode(open(_CV,'rb').read()).decode()+''.join("@font-face{font-family:'%s';font-weight:%d;font-display:swap;src:url(data:font/woff2;base64,%s) format('woff2')}"%(n,w,base64.b64encode(open(FD+p+'/files/%s-latin-%d-normal.woff2'%(p,w),'rb').read()).decode()) for n,p,w in(('Fredoka','fredoka',400),('Fredoka','fredoka',600),('Almendra','almendra',700)))
# a game in which everything has been learned already. The tests of the beginning bring their own
import os
# ch: which part of the story it is. KNOWS_CH=12: after the end
KNOWS="if(!localStorage.getItem('demons-save'))localStorage.setItem('demons-save',JSON.stringify({bound:[],mill:0,tut:99,ch:%s,did:[],know:['stick','run','roll','stam','heart','mana','s0','s1','s2','s3','map','book','smoke','circle','hide','call','read','home','priest','bag','odd','why']}));"%os.environ.get('KNOWS_CH','12')
async def session(html,fn,w=414,h=896,dpr=2,touch=True,init=KNOWS):
    s=open(html).read();three=open(ROOT+'/node_modules/three/build/three.min.js').read()
    a="goHome();requestAnimationFrame(frame);\n}";assert a in s;s=s.replace(a,"goHome();document.body.classList.remove('fresh');"+HOOK)
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        c=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=dpr,has_touch=touch);pg=await c.new_page()
        if init:await pg.add_init_script(init)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text[:1500]) if m.type in('error','warning') else None)
        async def h_(r):
            u=r.request.url
            if 'three' in u: await r.fulfill(body=three,content_type='text/javascript')
            elif u=='http://x.test/': await r.fulfill(body=s,content_type='text/html')
            elif 'googleapis' in u: await r.fulfill(body=FONTS,content_type='text/css')
            else: await r.fulfill(body='',content_type='text/css')
        await pg.route('**/*',h_)
        import time;t=time.time();await pg.goto('http://x.test/');await pg.evaluate("Promise.all([document.fonts.load('600 20px Fredoka'),document.fonts.load('400 20px Fredoka'),document.fonts.load('600 20px \"Almendra\"')])");
        await fn(pg);
        for e in errs[:6]:print('ERR',e)
        await b.close()
async def main():
    async def f(pg):
        import time
        print(await pg.evaluate("JSON.stringify([G.art.count,G.art.cols.length,G.renderer.info.programs.length])"))
        for name,r,ff in json.loads(sys.argv[1]):
            t=time.time();await pg.evaluate(f"G.go({r},{ff},2)");print(name,'%.1fs'%(time.time()-t),await pg.evaluate("JSON.stringify([G.renderer.info.render.calls,G.renderer.info.render.triangles])"));await pg.screenshot(path=f'{name}.png')
    w=int(sys.argv[2]) if len(sys.argv)>2 else 414;h=int(sys.argv[3]) if len(sys.argv)>3 else 896
    await session('index.html',f,w,h)
if __name__=='__main__':asyncio.run(main())
