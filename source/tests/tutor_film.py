# the whole of it as one sheet, a picture every few seconds, played by ME.auto. python3 tutor_film.py page.html out.jpg [seconds between] [w h]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,json
sys.path.insert(0,ROOT+'/tests')
import shots2,cv2,numpy as np
src=open(ROOT+'/tests/tutor_look.py').read();exec(src[src.index("shots2.HOOK="):src.index("async def main")])
shots2.HOOK=shots2.HOOK.replace("get emb(){return emb}","get emb(){return emb},update",1)
STEP=float(sys.argv[3]) if len(sys.argv)>3 else 6;W=int(sys.argv[4]) if len(sys.argv)>4 else 390;H=int(sys.argv[5]) if len(sys.argv)>5 else 780
async def main(pg):
    e=pg.evaluate;await e(open(ROOT+'/tests/play.js').read());await e(JS);out=[];await e("k=>{ME.at(k)}",int(sys.argv[6]) if len(sys.argv)>6 else 0)
    for n in range(80):
        r=await e("async m=>{const r=await ME.auto({max:m,read:2.2});ME.hand(.5);return[r,G.TUTOR.on]}",STEP);await pg.wait_for_timeout(330);await e("()=>{G.draw()}");await pg.screenshot(path='/tmp/fi.png');out.append(cv2.resize(cv2.imread('/tmp/fi.png'),(int(W*.62),int(H*.62)),interpolation=cv2.INTER_AREA))
        if not r[1]:break
    print(len(out),'pictures',await e("()=>G.TUTOR.oops"));K=12;blank=np.zeros_like(out[0])
    while len(out)%K:out.append(blank)
    cv2.imwrite(sys.argv[2],np.vstack([np.hstack(out[i:i+K]) for i in range(0,len(out),K)]),[cv2.IMWRITE_JPEG_QUALITY,86])
asyncio.run(shots2.session(sys.argv[1],main,W,H,1))
