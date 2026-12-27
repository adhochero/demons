# picking, throwing in, stirring, the bag, the recipes, the map table and the church door, with a real finger. python3 story_touch.py page.html [WxH]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys,math;sys.path.insert(0,ROOT+'/tests')
import tl
page=sys.argv[1];W,H=(int(v) for v in (sys.argv[2] if len(sys.argv)>2 else '390x844').split('x'))
async def drag(c,pts,step=None,pg=None):
    await c.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':pts[0][0],'y':pts[0][1]}]})
    for x,y in pts[1:]:
        await c.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x,'y':y}]})
        if step:await pg.evaluate(f"G.run({step})")
    await c.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
async def fn(pg):
    c=await pg.context.new_cdp_session(pg);ev=pg.evaluate
    async def tap(x,y):await drag(c,[(x,y)]);await ev("G.run(3)")
    async def center(sel):
        b=await pg.locator(sel).bounding_box();return b['x']+b['width']/2,b['y']+b['height']/2
    # her place: the table with the recipes
    await ev("G.TUTOR.tale.jump(0);G.run(60);G.goHome();G.run(120);(()=>{const s=G.BAG.SPOTS.herbs;G.P.position.set(s.x,1.5,s.z);G.run(40);G.draw()})()")
    print('button:',await ev("[G.BAG.use.textContent,G.BAG.use.hidden]"));await tap(*await center('#use'));await ev("G.run(20)")
    print('open:',await ev("G.BAG.open"));await pg.wait_for_timeout(250);await tap(*await center('#pack .go'));await ev("G.run(60)");print('then',await ev("[G.BAG.open,G.sv.ch,G.sv.brew,JSON.stringify(G.sv.bag)]"))
    for k in range(3):
        r=await ev("""()=>{const w=G.TUTOR.wants();if(!w)return null;const s=G.BAG.SPOTS[w];G.P.position.set(s.x,1.5,s.z);G.run(150);G.draw();return[w,G.BAG.use.hidden?'':G.BAG.use.textContent]}""");print('next at home',r)
        if not r:break
        if r[1]:await tap(*await center('#use'));await ev("G.run(90)")
        await pg.wait_for_timeout(250)
        if await ev("G.BAG.open"):await tap(*await center('#pack .go'));await ev("G.run(60)")
        if not await ev("document.getElementById('chart').hidden"):await tap(*await center('#chart .seal'));await ev("G.run(60)")
    print('after her place',await ev("[G.sv.ch,G.sv.brew,JSON.stringify(G.sv.know.slice(-6)),document.getElementById('chart').hidden]"))
    # picking
    await ev("G.TUTOR.tale.jump(1);G.run(90)")
    n=0
    for k in range(9):
        q=await ev("""()=>{const P=G.P.position,l=G.BAG.nodes.filter(n=>n.b&&!n.gone&&G.BAG.wants(n.k)).sort((a,b)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(b.x-P.x,b.z-P.z));if(!l.length)return null;const n=l[0];if(Math.hypot(n.x-P.x,n.z-P.z)>5){P.set(n.x+2.2,0,n.z+1.2);G.run(20)}G.draw();const[x,y]=G.onScreen(n.x,n.y+n.top*.6,n.z);return[x,y,n.k,Math.hypot(n.x-P.x,n.z-P.z)]}""")
        if not q:break
        b=await ev("JSON.stringify(G.sv.bag)");await tap(q[0],q[1]);s=await ev("(()=>{let t=0;const b=JSON.stringify(G.sv.bag);while(t<360&&JSON.stringify(G.sv.bag)===b){G.run(1);t++}return t/60})()");n+=1
        print('pick',q[2],'from %.1f m'%q[3],'took %.1f s'%s,b,'->',await ev("JSON.stringify(G.sv.bag)"));await ev("G.run(40)")
    print('oops',await ev("G.TUTOR.oops"))
    # the pot
    await ev("G.TUTOR.tale.jump(2);G.run(300);(()=>{const s=G.BAG.SPOTS.pot;G.P.position.set(s.x,1.5,s.z);G.run(40);G.draw()})()");print('button:',await ev("G.BAG.use.textContent"));await tap(*await center('#use'));await ev("G.run(20)")
    for k in range(3):
        r=await ev(f"(()=>{{const r=document.querySelector('#cook .tray button[data-j=\"{k}\"]').getBoundingClientRect();return[r.left+r.width/2,r.top+30]}})()");await drag(c,[r]);await ev('G.run(30)');print('thrown in',k+1,await ev('[G.BAG.cooking.ph,G.BAG.cooking.n]'))
    await ev("G.run(110)");print('now',await ev("G.BAG.cooking.ph"))
    x,y=await ev("G.BAG.cooking.c");R=await ev("G.BAG.cooking.R")
    pts=[(x+R*math.sin(a/10*2*math.pi/1.6),y-R*.86*math.cos(a/10*2*math.pi/1.6)) for a in range(56)]
    await drag(c,pts,2,pg);print('stirred',await ev("G.BAG.cooking&&[G.BAG.cooking.ph,G.BAG.cooking.turn]"));await ev("G.run(90)");print('done',await ev("[!!G.BAG.cooking,JSON.stringify(G.sv.bag),G.sv.ch]"))
    # the bag
    await ev("G.run(200)");print('busy',await ev("[G.SCENE.busy,G.busy(),G.BAG.cooking,document.body.className]"),await center('#bagb'));await ev("window.EV=[];for(const t of['pointerdown','pointerup','pointercancel','click','touchstart','touchend'])document.addEventListener(t,e=>EV.push(t+':'+(e.target.id||e.target.tagName)),true)");await tap(*await center('#bagb'));await pg.wait_for_timeout(500);print('bag open',await ev("[G.BAG.open,EV]"));await ev("G.BAG.open||document.getElementById('bagb').click()");await tap(*await center('#pack .cell[data-k]'));print('says',await ev("document.querySelector('#pack .w > div:last-of-type')&&[...document.querySelectorAll('#pack .w > div')].map(d=>d.textContent).join(' | ')"));await tap(*await center('#pack .x'));await ev("G.run(20)");print('closed',await ev("!G.BAG.open"))
    # nothing is out of the picture
    print('oops',await ev("G.TUTOR.oops"))
tl.go(page,fn,W,H)
