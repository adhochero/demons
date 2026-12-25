# Death isn't a boss any more. It is as tall as the other big ones, lives by the old ruin, and takes longer to wear out than the rest
r("w.arms.forEach(r=>r.visible=false);\n  w.up=group(0,0,0,M(inner),M(blank(ruff)),w.head,w.open,...w.shut,...w.arms);w.all=[w.up];w.spot=[1.04,.98];return w};","w.arms.forEach(r=>r.visible=false);\n  w.up=group(0,0,0,M(inner),M(blank(ruff)),w.head,w.open,...w.shut,...w.arms);const size=group(0,0,0,w.up);size.scale.setScalar(.724);w.all=[size];w.spot=[.75,.71];return w};")
i=s.index("  boss:{n:'Death',hp:340,");j=s.index("  /* small and loud: rams you",i)
s=s[:i]+"""  boss:{n:'Death',hp:260,r:.66,h:2.1,spd:1.7,cut:3,near:4,rest:1.2,moves:[
    function*(d){yield* lunge(d,5.5,.9,18);yield* burst(d,8,0,.7,12);if(d.hp<d.max/2)yield* burst(d,8,.5,.55,12)},
    function*(d){yield* rain(d,d.hp<d.max/2?5:3,1.6,1.1,.5,14)},
    function*(d){yield* slam(d,3.2,1.2,20);yield* burst(d,12,0,.8,12)},
    function*(d){yield* fan(d,5,.3,.8,12);yield* lunge(d,5,.7,18)}]},
"""+s[j:]
r("boss:{n:'Grave slam',cd:12,size:.42,","boss:{n:'Grave slam',cd:12,size:.48,")
r("boss:[6.92,-2.05,-1.72,.7,.5]","boss:[6.92,-2.05,-1.72,.7,.66]")
r("w=d.kind==='boss'?96:52;","w=d.kind==='boss'?78:52;")
