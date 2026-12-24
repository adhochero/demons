import os
ROOT=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import asyncio,sys,json,re
sys.path.insert(0,ROOT+'/tests')
from shots2 import FONTS
from playwright.async_api import async_playwright
out=sys.argv[1];k=float(sys.argv[2]) if len(sys.argv)>2 else 2.6
js=open('map.js').read().replace("/*DATA*/null",open('map_data.json').read()).replace("/*WOOD*/''","'"+(open('wood.txt').read() if len(sys.argv)<=3 else '')+"'")
html="<style>"+FONTS+"body{margin:0;background:#3b2e54}</style><canvas id=c></canvas><script>"+js+"</script>"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1200,'height':1500});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));await pg.set_content(html)
        await pg.evaluate("Promise.all([document.fonts.load('700 20px Almendra')])");print(await pg.evaluate("(k)=>{const t=performance.now();CHART.draw(document.getElementById('c'),k);const a=performance.now()-t;const u=performance.now();CHART.draw(document.getElementById('c'),k);return [a,performance.now()-u].map(Math.round)}",k),errs)
        d=await pg.evaluate("document.getElementById('c').toDataURL('image/png')");import base64;open(out,'wb').write(base64.b64decode(d.split(',')[1]));await b.close()
asyncio.run(main())
