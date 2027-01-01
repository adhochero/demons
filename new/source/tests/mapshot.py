# the map drawing by itself: python3 mapshot.py PAGE OUT.jpg
import sys,base64;sys.path.insert(0,'/home/claude/work/live')
import tl
async def fn(pg):
    d=await pg.evaluate("()=>{const c=document.createElement('canvas');G.CHART.draw(c,2.6);const o=document.createElement('canvas');o.width=c.width;o.height=c.height;const x=o.getContext('2d');x.fillStyle='#2a2038';x.fillRect(0,0,o.width,o.height);x.drawImage(c,0,0);return o.toDataURL('image/jpeg',.9)}")
    open(sys.argv[2],'wb').write(base64.b64decode(d.split(',')[1]))
tl.go(sys.argv[1],fn)
