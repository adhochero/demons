# the new screen: a grimoire, a map and a jar in place of the pills. Runs after game.py, on s
U=lambda f:open(ROOT+'/page/ui/'+f).read()
seal=U('seal.svg').strip()
# ---- what is on the screen
i=s.index("#hud{position:fixed;");j=s.index("#tip{position:fixed;",i);s=s[:i]+s[j:]
i=s.index('<div id="hud">');j=s.index('<div id="bars">',i);s=s[:i]+s[j:]
r('d="M8 2.5h6.5V12l5.7 2.6c1.3.7 1.8 2 1.3 5.4H6c-.8-2.2.1-3.8.9-5.8C7.8 11.7 8 7.5 8 2.5Z"/></svg></div></div>','d="M8 2.5h6.5V12l5.7 2.6c1.3.7 1.8 2 1.3 5.4H6c-.8-2.2.1-3.8.9-5.8C7.8 11.7 8 7.5 8 2.5Z"/></svg></div><div id="pet" role="img" hidden><i id="petb"></i><span id="petf"></span></div></div>')
i=s.index('<style>\n#pet{position:fixed');j=s.index('<style>\n#panel{position:fixed',i)
s=s[:i]+'<style>\n'+U('screen.css')+U('kit.css')+'</style>\n'+U('screen.html').replace('<!--SEAL-->',seal)+U('icons.html')+s[j:]
r("right:calc(env(safe-area-inset-right) + 12px);--top:calc(env(safe-area-inset-top) + 66px);top:var(--top);","right:calc(env(safe-area-inset-right) + 12px);--top:calc(env(safe-area-inset-top) + 106px);top:var(--top);")
r('#pages,#tunes{flex:0 1 auto','#tunes{flex:0 1 auto') if s.count('#pages,#tunes{') else None
# ---- the code behind it
r("function setState(s){if(s===state)return;state=s;const el=$('st');el.textContent=s[0].toUpperCase()+s.slice(1);el.className=s}\n","")
r("  setState(mode);\n","")
r("let state='',zoom=0","let zoom=0")
r("let placeT=0;function placeStep(dt){placeT-=dt;if(placeT>0)return;placeT=.4;const n=placeAt(),e=$('where');if(e.textContent!==n)e.textContent=n}","let placeT=0;function placeStep(dt){placeT-=dt;if(placeT>0)return;placeT=.4;const n=placeAt(),e=$('where');if(e.textContent!==n)e.textContent=n;mapStep()}")
r("if(me.ward<=0&&panel.hidden&&book.hidden){","if(me.ward<=0&&!busy()){")
r("if(dg||me.down||me.inv>0||!panel.hidden||!book.hidden)return;","if(dg||me.down||me.inv>0||busy())return;")
r("gear.addEventListener('click',()=>{showBook(false);showPanel(panel.hidden)});","gear.addEventListener('click',()=>{openWin(null);showPanel(panel.hidden)});\n/* out of the way for now: add ?tune to the address to get it back */\ngear.hidden=!/[?&#]tune\\b/.test(location.search+location.hash);")
r("/* companion button, wisp count and the list of bound devils */\nconst book=$('book');\n/* each devil's face, for the companion button and the grimoire */","/* ================= her things: the grimoire, the map and the jar of wisps ================= */\nconst book=$('book'),chart=$('chart'),busy=()=>!panel.hidden||!book.hidden||!chart.hidden;\n/* each devil's face, for the companion's bar and the tabs of the grimoire */")
i=s.index("const badge=k=>k?");j=s.index("addEventListener('keydown',e=>{if(e.repeat)return;if(e.code==='KeyB')",i)
chartjs=U('map.js').replace("/*DATA*/null",U('map_data.json').strip()).replace("/*WOOD*/''","'"+U('wood.txt').strip()+"'")
s=s[:i]+"const badge=k=>`<svg viewBox=\"0 0 32 32\" aria-hidden=\"true\">${FACE[k]}</svg>`;\n"+chartjs+U('ui.js')+s[j:]
r("if(!sv.bound.includes(k))sv.bound.push(k);","if(!sv.bound.includes(k)){sv.bound.push(k);fresh=k;nudge('bookb')}")
r("wisps.splice(i,1);sv.soot+=w.s;keep();paintBook();continue}","wisps.splice(i,1);sv.soot+=w.s;keep();paintBook();nudge('jar');continue}")
r("Includes tuning sliders. Similar","Bound devils get a page in an illustrated grimoire, and a hand-drawn parchment map shows where you are. Similar")
r("$('petb').style.width=(pet?100*(1-Math.min(1,pet.cd/full)):0)+'%';$('petc').textContent=pet?(pet.cd>0?Math.ceil(pet.cd)+'s':'Ready'):''}","$('petb').style.width=(pet?100*(1-Math.min(1,pet.cd/full)):0)+'%';$('pet').classList.toggle('ready',!!pet&&pet.cd<=0)}")
