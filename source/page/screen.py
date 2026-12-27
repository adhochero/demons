# the new screen: a grimoire and a map in place of the pills. Runs after game.py, on s
U=lambda f:open(ROOT+'/page/ui/'+f).read()
seal=U('seal.svg').strip()
# ---- what is on the screen
i=s.index("#hud{position:fixed;");j=s.index("#tip{position:fixed;",i);s=s[:i]+s[j:]
i=s.index('<div id="hud">');j=s.index('<div id="bars">',i);s=s[:i]+s[j:]
r('d="M8 2.5h6.5V12l5.7 2.6c1.3.7 1.8 2 1.3 5.4H6c-.8-2.2.1-3.8.9-5.8C7.8 11.7 8 7.5 8 2.5Z"/></svg></div></div>','d="M8 2.5h6.5V12l5.7 2.6c1.3.7 1.8 2 1.3 5.4H6c-.8-2.2.1-3.8.9-5.8C7.8 11.7 8 7.5 8 2.5Z"/></svg></div><div id="pet" role="img" hidden><i id="petb"></i><span id="petf"></span></div></div>')
i=s.index('<style>\n#pet{position:fixed');j=s.index('<style>\n#panel{position:fixed',i)
s=s[:i]+'<style>\n'+U('screen.css')+U('kit.css')+'</style>\n'+U('screen.html').replace('<!--SEAL-->',seal)+U('icons.html')+s[j:]
r("right:calc(env(safe-area-inset-right) + 12px);--top:calc(env(safe-area-inset-top) + 66px);top:var(--top);","right:calc(env(safe-area-inset-right) + 12px);--top:calc(env(safe-area-inset-top) + 106px);top:var(--top);")
# the list and the sliders scroll, the buttons below stay. The last line fades, so you can tell that there's more
r("#panel h2{margin:0 0 4px;","#tunes{flex:0 1 auto;min-height:0;overflow:hidden auto;overscroll-behavior:contain;touch-action:pan-y;scrollbar-width:none;--fade:linear-gradient(#000 calc(100% - 34px),#0000);-webkit-mask-image:var(--fade);mask-image:var(--fade)}#tunes::-webkit-scrollbar{display:none}\n#panel h2{margin:0 0 4px;")
# ---- the code behind it
r("function setState(s){if(s===state)return;state=s;const el=$('st');el.textContent=s[0].toUpperCase()+s.slice(1);el.className=s}\n","")
r("  setState(mode);\n","")
r("let state='',zoom=0","let zoom=0")
r("let placeT=0;function placeStep(dt){placeT-=dt;if(placeT>0)return;placeT=.4;const n=placeAt(),e=$('where');if(e.textContent!==n)e.textContent=n}","let placeT=0;function placeStep(dt){placeT-=dt;if(placeT>0)return;placeT=.4;const n=placeAt(),e=$('where');if(e.textContent!==n)e.textContent=n;mapStep()}")
r("if(me.ward<=0&&panel.hidden&&book.hidden){","if(me.ward<=0&&!busy()){")
r("if(dg||me.down||me.inv>0||!panel.hidden||!book.hidden)return;","if(dg||me.down||me.inv>0||busy())return;")
r("gear.addEventListener('click',()=>{showBook(false);showPanel(panel.hidden)});","gear.addEventListener('click',()=>{openWin(null);showPanel(panel.hidden)});\n/* out of the way for now: add ?tune to the address to get it back */\ngear.hidden=!/[?&#]tune\\b/.test(location.search+location.hash);")
r("/* companion button, wisp count and the list of bound devils */\nconst book=$('book');\n/* each devil's face, for the companion button and the grimoire */","/* ================= her things: the grimoire and the map ================= */\nconst book=$('book'),chart=$('chart'),busy=()=>!panel.hidden||!book.hidden||!chart.hidden;\n/* each devil's face, for the companion's bar and the tabs of the grimoire */")
i=s.index("const badge=k=>k?");j=s.index("addEventListener('keydown',e=>{if(e.repeat)return;if(e.code==='KeyB')",i)
chartjs=U('map.js').replace("/*DATA*/null",U('map_data.json').strip()).replace("/*WOOD*/''","'"+U('wood.txt').strip()+"'")
s=s[:i]+"const badge=k=>`<svg viewBox=\"0 0 32 32\" aria-hidden=\"true\">${FACE[k]}</svg>`;\n"+chartjs+U('guide.js')+U('ui.js')+s[j:]
r("if(!sv.bound.includes(k))sv.bound.push(k);","if(!sv.bound.includes(k)){sv.bound.push(k);fresh=k;nudge('bookb')}")
r("wisps.splice(i,1);sv.soot+=w.s;keep();paintBook();continue}","wisps.splice(i,1);continue}")
r("Includes tuning sliders. Similar","Bound devils get a page in an illustrated grimoire, and a hand-drawn parchment map shows where you are. Similar")
r("$('petb').style.width=(pet?100*(1-Math.min(1,pet.cd/full)):0)+'%';$('petc').textContent=pet?(pet.cd>0?Math.ceil(pet.cd)+'s':'Ready'):''}","$('petb').style.width=(pet?100*(1-Math.min(1,pet.cd/full)):0)+'%';$('pet').classList.toggle('ready',!!pet&&pet.cd<=0)}")
# ---- the spot she marked: kept with the save, and the lights that lead there
r("const sv={soot:0,bound:[],active:null};","const sv={bound:[],active:null,mark:null};")
# wisps are only there to be seen, nobody counts them
r("/* what the player owns. Wisps are saved under their first name, soot */","/* what the player owns */")
r("sv.soot=Math.max(0,+o.soot||0);","")
r("sv.active=sv.bound.includes(a)?a:null};","sv.active=sv.bound.includes(a)?a:null;sv.mark=Array.isArray(o.mark)&&o.mark.length===3&&isFinite(o.mark[0])&&isFinite(o.mark[1])?[+o.mark[0],+o.mark[1],String(o.mark[2]).slice(0,40)]:null};")
r("  art.airStep(dt);art.bitStep(dt);\n","  art.airStep(dt);art.bitStep(dt);TRAIL.step(dt);\n")
r("goHome();requestAnimationFrame(frame);\n}","if(sv.mark)TRAIL.set(...sv.mark);cross();goHome();requestAnimationFrame(frame);\n}")
# a lighter kind of wisp: gold with a violet edge. The same loose smoke, but made of light
r("const WISP_F=`varying vec3 q;varying float go;uniform float uTime,seed,o;","const WISP_F=`varying vec3 q;varying float go;uniform float uTime,seed,o,lit;")
r("smoothstep(.60,1.10,b)*(q.z>8.?.46:.26));gl_FragColor=vec4(c,al);}`;","smoothstep(.60,1.10,b)*(q.z>8.?.46:.26));if(lit>.5){c=mix(vec3(.55,.36,.80),vec3(1.,.74,.36),smoothstep(.10,.50,b));c=mix(c,vec3(1.,.97,.84),smoothstep(.42,.90,b)*lit);al=min(1.,al*1.35)*lit;}gl_FragColor=vec4(c,al);}`;")
r("const wisp=quiet=>{const o=take('wisp',","const wisp=(quiet,lit=0)=>{const o=take(lit?'wisplit':'wisp',")
r("seed:{value:0},o:{value:0},uTime:U.uTime,tNoise:U.tNoise},vertexShader:WISP_V","seed:{value:0},o:{value:0},lit:{value:lit},uTime:U.uTime,tNoise:U.tNoise},vertexShader:WISP_V")
r("d.h=[];d.age=d.gone=0;d.quiet=quiet;","d.h=[];d.age=d.gone=d.fade=0;d.quiet=quiet;")
r("  h.unshift([p.x,p.y,p.z,d.age]);while(h.length>2","  if(d.fade){d.fade+=dt;if(d.fade>.55){give(o);wispAll.splice(i,1);continue}}\n  h.unshift([p.x,p.y,p.z,d.age]);while(h.length>2")
r("*(d.gone?Math.max(0,1-d.gone/.34):1);","*(d.gone?Math.max(0,1-d.gone/.34):1)*(d.fade?Math.max(0,1-d.fade/.55):1);")
