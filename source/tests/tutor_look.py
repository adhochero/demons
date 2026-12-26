# pictures from the first five minutes. python3 tutor_look.py page.html "JS that gets there" out.jpg [w h]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,json
sys.path.insert(0,ROOT+'/tests')
import shots2,cv2,numpy as np
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={TUTOR,TALK,TOWN,LINES,HUG,MILL,hero,say,berserk,quiet,onScreen,drawPad,drawCombat,gest,openWin,F_:F,RT_:RT,get emb(){return emb},get cx(){return cx},get cy(){return cy},get wh(){return wh},get told(){return told},",1)
JS=open(ROOT+'/tests/tutor_play.js').read()
async def main(pg):
    e=pg.evaluate;await e(open(ROOT+'/tests/play.js').read());await e(JS)
    n=0;out=[]
    for step in json.loads(sys.argv[2]):
        r=await e("async s=>{const f=eval('(async()=>{'+s+'})');return await f()}",step)
        await pg.wait_for_timeout(380);await e("()=>{G.draw()}");await pg.screenshot(path=f'/tmp/tl{n}.png');out.append(cv2.imread(f'/tmp/tl{n}.png'));n+=1
        print(n,step[:60],'->',json.dumps(r)[:300])
    print('oops',await e("()=>G.TUTOR.oops"))
    cv2.imwrite(sys.argv[3],np.hstack(out),[cv2.IMWRITE_JPEG_QUALITY,86])
W=int(sys.argv[4]) if len(sys.argv)>4 else 390;H=int(sys.argv[5]) if len(sys.argv)>5 else 780
asyncio.run(shots2.session(sys.argv[1],main,W,H,1))
