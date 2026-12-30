# Her notes next to the map: what people have asked her for, with a check mark once it's made. Runs last. The list is in tale/notes.js
r("const OUTFIT_=art.looks;\n",open(ROOT+'/page/tale/notes.js').read()+"const OUTFIT_=art.looks;\n")
r("function openMap(again){const[W,H,L,roll]=inkMap();","function openMap(again){NOTES.show(true);const[W,H,L,roll]=inkMap();")
r("$('dim').classList.toggle('on',!!w);if(w){showPanel(false);w===book?openBook():openMap()}}","$('dim').classList.toggle('on',!!w);if(w!==chart)NOTES.show(false);if(w){showPanel(false);w===book?openBook():openMap()}}")
r("function cross(){const m=TRAIL.mark,e=$('cross');","function cross(){const m=TRAIL.mark,e=$('cross');if(!chart.hidden)NOTES.mark();")
# how many of the sheep she has, and where to go next for them
r("return{step,halt,jump,found,","return{herd(){const L=flock(),b=L.filter(b=>b.was&&!b.lost).length,o=[0,1,2].filter(g=>!L.some(b=>b.was)||L.slice(g*3,g*3+3).some(b=>b.lost)).sort((a,c)=>gap(you,at(...LOST[a][0]))-gap(you,at(...LOST[c][0])))[0];return[L.some(b=>b.was)?b:0,o===undefined?[...FOLD,'the shepherd']:[...LOST[o][0],'some of the sheep']]},step,halt,jump,found,")
r("I made the last apothecary a green hat.","I made the last apothecary a blue hat.")
i=s.index('<div id="veil"></div>');s=s[:i]+'''<style>
/* her notes: a sheet of paper under the map, or next to it */
body #desk{bottom:auto;height:calc(100% - env(safe-area-inset-top) - 106px - env(safe-area-inset-bottom) - 14px - var(--low,0px));box-sizing:border-box}
#notes{position:fixed;z-index:25;left:0;right:0;bottom:calc(env(safe-area-inset-bottom) + 10px);width:min(calc(100vw - 22px),430px);margin:0 auto;box-sizing:border-box;padding:20px 8px 8px;display:flex;flex-direction:column;border:2px solid var(--edge);border-radius:14px 18px 13px 17px;background:linear-gradient(#fff3d4,#f0dcae);box-shadow:0 10px 18px #1a0d2a80;color:#3d2a45;animation:notes .34s cubic-bezier(.22,.85,.3,1)}#notes[hidden]{display:none}@keyframes notes{from{transform:translateY(30px);opacity:0}}
#notes h3{position:absolute;left:14px;top:-15px;margin:0;padding:2px 13px 4px;border:2px solid var(--edge);border-radius:12px 15px 11px 14px;background:var(--plate);color:#ffe2a8;font:700 19px/1.1 var(--title);rotate:-1.4deg}
#notes>div{overflow:hidden auto;overscroll-behavior:contain;scrollbar-width:none;display:flex;flex-direction:column;gap:6px;padding:2px}#notes>div::-webkit-scrollbar{display:none}
#notes button{flex:none;display:flex;align-items:center;gap:9px;width:100%;min-height:52px;margin:0;padding:4px 9px 4px 7px;box-sizing:border-box;border:2px solid #c2a470;border-radius:12px;background:#fffaec;color:#3d2a45;font:600 15.5px/1.12 Fredoka,sans-serif;text-align:left}#notes button.now{border-color:var(--edge);box-shadow:0 0 0 2.5px #ffc65a}#notes button:active{background:#ffe9b8}#notes button>svg{flex:none;overflow:visible}#notes button>span{flex:1;min-width:0}#notes small{display:block;margin-top:2px;font:500 12.8px/1.2 Fredoka,sans-serif;color:#8a6a62}
@media(orientation:landscape) and (max-height:600px){body #desk{height:calc(100% - env(safe-area-inset-top) - 16px - env(safe-area-inset-bottom));right:calc(env(safe-area-inset-right) + 206px + var(--side,0px))}#notes{left:auto;right:calc(env(safe-area-inset-right) + 8px);top:calc(env(safe-area-inset-top) + 112px);bottom:calc(env(safe-area-inset-bottom) + 8px);width:258px;margin:0;height:auto}#notes button{font-size:14.5px;gap:8px;min-height:48px}#notes button>svg:first-child{width:30px;height:30px}#notes small{font-size:12.4px}}
</style>
'''+s[i:]
