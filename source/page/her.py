# The witch looks like the people in town now, and whoever plays her decides how: wild/witch.js has her face, her hair, and everything there is to wear. Runs last
i=s.index("/* ---- the witch ---- */\n");j=s.index("  return w}\n",s.index("function witch(){",i))+len("  return w}\n");s=s[:i]+"/* ---- the witch ---- */\n"+open(ROOT+'/page/her/witch.js').read()+s[j:]
r("witch,folk:FOLK.make,","witch,looks:OUTFIT,folk:FOLK.make,")
# ---- how she looks is saved. own: what people have given her to wear, besides what she came with
r("mill:0,scarf:null,worry:null,","mill:0,/* how she looks, see OUTFIT */look:{},/* what she has been given to wear */own:[],worry:null,")
r("sv.scarf=o.scarf==='silk'?'silk':null;","sv.own=Array.isArray(o.own)?o.own.filter((k,i,q)=>typeof k==='string'&&/^(hat|coat|neck):[a-z]+$/.test(k)&&q.indexOf(k)===i):[];sv.look=o.look&&typeof o.look==='object'?{...o.look}:{};/* a game from before that */if(o.scarf==='silk'){if(!sv.own.includes('neck:silk'))sv.own.push('neck:silk');if(!sv.look.neck)sv.look.neck='silk'}")
r("const hero=art.witch(),tip=hero.tip;hero.wear(sv.scarf);","const hero=art.witch(),tip=hero.tip;/* what she wears now. n: only that, and it stays */const wear=n=>{if(n){Object.assign(sv.look,n);keep()}hero.dress(sv.look)},given=k=>sv.own.includes(k),gets=k=>{if(!given(k)){sv.own.push(k);keep()}};wear();")
r("sv.mill=0;sv.scarf=null;hero.wear(null);","sv.mill=0;sv.own=sv.own.filter(k=>k!=='neck:silk');if(sv.look.neck==='silk')wear({neck:'scarf'});")
r("function dress(){MILL.set(4);sv.scarf='silk';keep();hero.wear('silk');","function dress(){MILL.set(4);gets('neck:silk');wear({neck:'silk'});")
# ---- every hat sits a little differently, and a hood stays where it is
r("hero.hat.position.y=.345+.17*s.hat*Math.abs(S(now2*31));","hero.hat.position.y=.345+.17*s.hat*hero.loose*Math.abs(S(now2*31));")
r("hero.hat.rotation.x=-.20-.34*hk;","hero.hat.rotation.x=hero.sit-.34*hk*hero.loose;")
assert "sv.scarf" not in s,s[s.index("sv.scarf")-200:s.index("sv.scarf")+200]
# ---- back to the first day: what people gave her is gone, but her face stays the way it was made
r("sv.cures=0;sv.seen=[];sv.met=[];SEEN.clear();","sv.cures=0;sv.seen=[];sv.met=[];SEEN.clear();sv.own=[];wear({hat:'witch',coat:'witch',neck:'scarf',hatC:'',coatC:'',neckC:''});")
