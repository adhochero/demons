# the first quest: a Spider has wrapped up the mill. wild/web.js has the wheel, the webs and the silk, wild/mill.js what happens there, wild/lines.js what people say about it
# ---- the wheel is a piece of its own, so it can turn: WHEEL in wild/web.js. The one that was built into the wall goes
i=s.index("const W1=clay(),N=12,z=2.75;");j=s.index("B.o.add(W1,mat4(-.4,1.75,z));",i);s=s[:i]+"const z=2.75;"+s[j+len("B.o.add(W1,mat4(-.4,1.75,z));"):]
r("/* FANGS. A round, eager little thing",rdw('web.js')+"\n/* FANGS. A round, eager little thing")
r("folk:FOLK.make,demon,act,","folk:FOLK.make,millk:MILLK,silk:SILK,strand:STRAND,demon,act,")
a,b=rdw('mill.js').split('//== in\n')
r("const WILD=(()=>{\n",a+"\nconst WILD=(()=>{\n")
r("  /* the circle is closed and the smoke is off */\n",b+"  /* the circle is closed and the smoke is off */\n")
# ---- where it goes berserk
r("for(const g of packs){if(!DENS[g.i]||g.on||g.kinds[0]!==kind||g.i===lastDen[kind]&&packs.some(o=>o!==g&&o.kinds[0]===kind&&DENS[o.i]))continue;const[r,f]=DENS[g.i],",
  "for(const g of packs){const den=MILL.den(g,kind);if(!den||g.on||g.kinds[0]!==kind||den===DENS[g.i]&&g.i===lastDen[kind]&&packs.some(o=>o!==g&&o.kinds[0]===kind&&DENS[o.i]))continue;const[r,f]=den,")
# ---- what comes after
r("reset(d);d.yaw=a;d.sq=q;if(!d.mind)return;","reset(d);d.yaw=a;d.sq=q;if(!d.mind)return;MILL.calmed(d);")
r("else yield*hold(d,K.thanks,1.9);\n    yield .3;yield*goBack(d)}","else yield*hold(d,K.thanks,1.9);\n    yield .3;if(MILL.mine(d))yield*tidy(d);yield*goBack(d)}")
r("    m.slip=null;m.aim=way(p,H);yield .3;\n","    m.slip=null;m.aim=way(p,H);yield .3;if(MILL.mine(d))yield*tidy(d);\n")
r("d.vow=0;fogOff(d);d.g.visible=true;","d.vow=d.chore=0;fogOff(d);d.g.visible=true;")
r("function hush(h){h.on=false;const d=h.d;h.d=null;if(!d)return;","function hush(h){h.on=false;const d=h.d;h.d=null;if(!d)return;d.chore=0;")
r("&&!d.dead&&!d.stun&&!d.vow)see(d,'wild');","&&!d.dead&&!d.stun&&!d.vow&&!d.chore)see(d,'wild');")
r("function calm(){HUG.stop();","function calm(){HUG.stop();MILL.finish();")
# ---- all of it is made while the screen is dark
r("stir(0,true);TOWN.arrive();","stir(0,true);TOWN.arrive();MILL.build();")
r("WILD.step(dt);TOWN.step(dt);","WILD.step(dt);TOWN.step(dt);MILL.step(dt);")
# ---- the camera shows her more of the mill
r("FAR=DIST*(1+.14*zoom)*(1-.47*tk);","FAR=DIST*(1+.14*zoom)*(1-.47*tk)*(1+.24*MILL.s.k);")
r("lerp(P.position.x+vel.x*.22+tx2,TALK.s.x-F.x*.95,tm)","lerp(P.position.x+vel.x*.22+tx2+MILL.s.x,TALK.s.x-F.x*.95,tm)")
r("lerp(P.position.z+vel.z*.22+tz2,TALK.s.z-F.z*.95,tm)","lerp(P.position.z+vel.z*.22+tz2+MILL.s.z,TALK.s.z-F.z*.95,tm)")
# ---- it's remembered
r("sv.mark=Array.isArray(o.mark)","sv.mill=o.mill===2?3:[1,3,4].includes(o.mill)?o.mill:0;sv.scarf=o.scarf==='silk'?'silk':null;sv.mark=Array.isArray(o.mark)")
# ---- her scarf can have another color
r("w.up=group(0,0,0,M(join(coat,cape,scarf,blank(bag))),...w.arms,w.head);","const body=M(join(coat,cape,scarf,blank(bag)));w.up=group(0,0,0,body,...w.arms,w.head);\n"+rdw('scarf.js'))
# ---- for testing
r("const[,r,f]=JUMPS[b.dataset.i];showPanel(false);travel(()=>{","const[,r,f,first]=JUMPS[b.dataset.i];showPanel(false);travel(()=>{if(first)first();")
r("['The mill',-48,77],","['The mill',-48,77],['The mill quest, all over',.4,-13.5,()=>MILL.again()],")
r("const hero=art.witch(),tip=hero.tip;","const hero=art.witch(),tip=hero.tip;hero.wear(sv.scarf);")
r("const sv={soot:0,bound:[],active:null,mark:null};","const sv={soot:0,bound:[],active:null,mark:null,mill:0,scarf:null};")
# ---- the one at the mill comes first. The others keep their distance from it, not the other way round
r("for(const k in NATURE)if(!berserk[k]&&now2>=(quiet[k]||0))darken(k)}","if(MILL.state()<2&&!berserk.spider&&now2>=(quiet.spider||0))darken('spider');for(const k in NATURE)if(!berserk[k]&&now2>=(quiet[k]||0))darken(k)}")
r("s=(far<40?-2:0)+far/90+dice()*.8+","s=(den!==DENS[g.i]?9:0)+(far<40?-2:0)+far/90+dice()*.8+")
r("gapTo(at(d),her())<GOES&&","gapTo(at(d),her())<MILL.wakes(d)&&")
r("  if(TALK.on()){if(dg||me.down||trip||climb||me.cast>0||TALK.enough(spd))","  if(MILL.looks){if(dg||me.cast>0||MILL.enough(spd))MILL.skip();else{spd=0;mode='idle'}}\n  if(TALK.on()){if(dg||me.down||trip||climb||me.cast>0||TALK.enough(spd))")
