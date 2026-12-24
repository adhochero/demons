# where the little trees stand on the map: thick in the forests, a few everywhere else, never on ink, water, roads or names.  -> wood.txt
import os
ROOT=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import asyncio,sys,json,base64
import numpy as np,cv2
sys.path.insert(0,ROOT+'/tests')
from shots2 import FONTS
from playwright.async_api import async_playwright
K=3
async def ink():
    js=open('map.js').read().replace("/*DATA*/null",open('map_data.json').read())
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();await pg.set_content("<style>"+FONTS+"</style><canvas id=c></canvas><script>"+js+"</script>");await pg.evaluate("Promise.all([document.fonts.load('700 20px Almendra')])")
        d=await pg.evaluate("(k)=>CHART.draw(document.getElementById('c'),k).toDataURL('image/png')",K);w=await pg.evaluate("(k)=>CHART.draw(document.getElementById('c'),k,1).toDataURL('image/png')",K);await b.close();return [cv2.imdecode(np.frombuffer(base64.b64decode(x.split(',')[1]),np.uint8),cv2.IMREAD_UNCHANGED)[...,3] for x in(d,w)]
A,Wa=asyncio.run(ink());H,Wd=A.shape;print(A.shape)
m=((A>40)|(Wa>20)).astype(np.uint8)
S=np.zeros((H+1,Wd+1),np.int64);S[1:,1:]=m.cumsum(0).cumsum(1)
def free(x,y,w,h):
    x0,x1,y0,y1=[int(round(v*K)) for v in(x-w/2-1.3,x+w/2+1.3,y-h-1.2,y+1.8)]
    if x0<int(7*K) or x1>=Wd-7*K or y0<0 or y1>=H:return False
    return S[y1,x1]-S[y0,x1]-S[y1,x0]+S[y0,x0]==0
X=lambda r:14+(r+236)*.788
Y=lambda f:18+(350-f)*.866
WOOD=[[-150,112,46],[-162,160,54],[-130,216,50],[-182,214,44],[-118,150,36],[-190,96,40],[-176,254,44],[-122,264,40],[-200,50,34],[-206,150,40],[-216,210,34],[-216,100,34],[-92,262,22],[118,268,24],[128,240,22],[168,246,22],[160,284,16],[136,288,18]]
NONE=[[4,0,46],[124,74,42],[-155,-78,40],[36,240,58],[-14,240,40],[98,-106,14],[156,-28,24],[-92,-88,20]]
rng=np.random.default_rng(12);T=[]
def ok(x,y,dx,dy):return all(((x-a)/dx)**2+((y-b)/dy)**2>=1 for a,b,_ in T)
inside=lambda r,f:f>-118 and r<200 and f<296
for _ in range(60000):  # the thick woods
    a,b,R=WOOD[rng.integers(len(WOOD))];q=R*np.sqrt(rng.random());t=rng.random()*6.283;r,f=a+q*np.cos(t),b+q*np.sin(t);x,y=X(r),Y(f);k=rng.integers(4);fir=rng.random()<.55
    w,h=(6.6,9.6) if fir else (8.6,10)
    edge=1+1.0*max(0,q/R-.70)/.3
    if free(x,y,w,h) and ok(x,y,7.9*edge,5.9*edge):T.append((x,y,int(fir)|int(k)<<1))
n=len(T)
for _ in range(5200):  # and now and then a few together
    r,f=rng.uniform(-206,196),rng.uniform(-112,290);x,y=X(r),Y(f)
    if not inside(r,f) or any(np.hypot(r-a,f-b)<R for a,b,R in NONE):continue
    if not ok(x,y,25,19):continue
    fir=rng.random()<.3
    for j in range(rng.integers(1,4)):
        xx,yy=x+(j*7.4 if j else 0)*(1 if j%2 else -1)*.8,y+rng.uniform(-2.4,2.4);k=rng.integers(4)
        if free(xx,yy,8.6,10):T.append((xx,yy,int(fir)|int(k)<<1))
T.sort(key=lambda t:t[1]);b=bytes(v for x,y,t in T for v in(int(round(x*255/400)),int(round(y/2)),t));open('wood.txt','w').write(base64.b64encode(b).decode());print(n,len(T),len(b))
