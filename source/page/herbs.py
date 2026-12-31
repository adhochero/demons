# what she needs grows in different places: every remedy has one thing in it that only grows in one area. Runs after calls.py
# ---- the plants themselves, see herbs/plants.js
r(" /* ---------- the glimmer: a glint that sits on the plant, and a few that come off it ---------- */",open(ROOT+'/page/herbs/plants.js').read().rstrip()+"\n /* ---------- the glimmer: a glint that sits on the plant, and a few that come off it ---------- */")
# ---- what they're called, what they look like in the bag, and where they grow
r("skullcap:['Skullcap','Small and blue. It likes the shade.','In the shade of the woods'],","skullcap:['Skullcap','Small and blue. It likes the shade.','In the deep forest'],\n    hazel:['Witch hazel','It’s only called that.','By the travelling show'],moss:['Rock moss','Soft as a pillow, and always a bit wet.','On the stones of the gorge'],fennel:['Wild fennel','It smells like candy, and bellies love it.','By the fences of the far farm'],")
r("fireweed:['Fireweed','It only grows where there has been a fire.','Where something burned']","fireweed:['Fireweed','It only grows where there has been a fire.','On burnt ground, like in the Ember fields']")
r("cattail:['Cattails','Pull at one and it turns into a cloud.','In the reeds']","cattail:['Cattails','Pull at one and it turns into a cloud.','In the marsh']")
r("  const ICON={honey:","""  /* a flower of witch hazel: a few crinkled ribbons */
  const wisp=(x,y,k,a)=>{const l=[0,1,2,3,4].map(i=>{const b=a+i*1.2566,q=[C(b)*9*k,S(b)*9*k];return`M${x} ${y}q${(q[0]*.4-q[1]*.3).toFixed(1)} ${(q[1]*.4+q[0]*.3).toFixed(1)} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`}).join('');return L_(l,EDGE,7*k)+L_(l,'#ffc933',3.6*k)+DOT(x,y,2.7*k,'#b8431f','')},
    dots=(l,c)=>l.map(([x,y,r])=>DOT(x,y,r,c,THIN)).join('')+l.map(([x,y,r])=>DOT(x-r*.25,y-r*.3,r*.42,'#fff3b0','')).join('');
  const ICON={hazel:L_('M31 61C32 50 29 42 24 34L15 20M29 45C36 38 43 30 48 16M26 37L38 28',EDGE,8)+L_('M31 61C32 50 29 42 24 34L15 20M29 45C36 38 43 30 48 16M26 37L38 28','#8f6650',3.6)+P_('M31 53c6-7 14-8 21-5-4 7-12 10-21 5Z','#e8902f',OUT)+wisp(15,17,1.05,.3)+wisp(48,13,1.1,.9)+wisp(37,29,.95,.1),
    moss:P_('M7 57C3 44 13 34 32 34s29 9 25 23c-9 5-41 5-50 0Z','#9a92ab',OUT)+P_('M12 55c-3-5-2-9 1-12l7 5-3 8Z','#b9b1c6')+P_('M10 42c-4-9 4-17 12-15 2-9 15-11 20-3 8-2 15 6 12 14-3 7-9 5-12 10-4 5-10 1-13 4-5 3-8-2-10-6-4 1-8-1-9-4Z','#6fae3f',OUT)+P_('M15 38c0-5 4-8 8-7-3 2-5 4-5 8ZM29 31c1-5 6-7 9-5-3 1-5 3-6 7Z','#bfe268')+L_('M24 24V15M34 18V9M45 22v-8',EDGE,5)+L_('M24 24V15M34 18V9M45 22v-8','#b9a04c',2.2)+dots([[24,13,3.2],[34,7,3.2],[45,12,3.2]],'#e8c86a'),
    fennel:L_('M32 61C32 48 31 36 32 24M32 46C26 38 20 33 14 28M32 42C38 34 44 30 51 26',EDGE,7)+L_('M32 58C24 57 18 52 14 45M32 54c8 0 14-5 18-10',EDGE,6)+L_('M32 61C32 48 31 36 32 24M32 46C26 38 20 33 14 28M32 42C38 34 44 30 51 26','#7fb05a',3)+L_('M32 58C24 57 18 52 14 45M32 54c8 0 14-5 18-10','#a6d468',2.4)+L_('M32 25l-9-10M32 25V11M32 25l9-10M14 29l-7-7M14 29l3-9M51 27l-3-9M51 27l7-7',EDGE,4.5)+L_('M32 25l-9-10M32 25V11M32 25l9-10M14 29l-7-7M14 29l3-9M51 27l-3-9M51 27l7-7','#a6c866',1.8)+dots([[23,13,4.6],[32,8,5],[41,13,4.6],[7,20,4],[17,18,4],[47,16,4],[58,19,4]],'#f5cf3c'),
    honey:""")
# ---- the remedies. One thing in each of them only grows in one place, and the rest is on the way
r("need:[['knitbone',2],['mallow',2]],have:['wax']},\n    plaster:","need:[['hazel',2],['knitbone',1]],have:['wax']},\n    plaster:")
r("need:[['cattail',2],['mallow',1]],have:['honey']}","need:[['cattail',3]],have:['honey']}")
r("need:[['redcap',3],['bark',1]],have:['wax']}","need:[['fireweed',2],['redcap',2]],have:['wax']}")
r("need:[['bark',1],['lavender',2]],have:[]}","need:[['lavender',3],['bark',1]],have:[]}")
r("need:[['mallow',2],['berries',2]],have:['honey']}","need:[['moss',3]],have:['honey']}")
r("need:[['foxcap',2],['bun',2]],have:[]}","need:[['fennel',2],['bun',2]],have:[]}")
# ---- the lavender in the village stands in front of somebody's house
r("const x=leaf1.x[i],z=leaf1.z[i];let o=l.find(","const x=leaf1.x[i],z=leaf1.z[i];/* in the village it's in somebody's garden */if(k==='lavender'&&Math.hypot(x,z)<62)continue;let o=l.find(")
# ---- where they stand
r("[14.95,234.05,1.3,9]],","[14.95,234.05,1.3,9],[68.2,222.9,1.35,5],[69.3,223.6,1.3,7],[70.1,222.4,1.3,9],[68.9,221.3,1.25,4],[70.0,221.2,1.3,12]],\n    hazel:[[91.6,-92.6,1.1,3],[93.6,-91.4,1.0,6],[90.4,-90.8,1.05,9],[112.4,-106.4,1.1,4],[114.2,-105.0,1.0,7],[113.6,-108.0,1.05,11]],moss:[[46.5,46.9,1.1,3],[50.2,46.2,1.15,5],[51.2,44.9,1.0,8],[69.4,47.0,1.15,4],[69.6,49.0,1.0,6],[70.6,45.6,1.1,9]],fennel:[[161.6,-32.0,1.1,3],[163.4,-30.2,1.15,5],[165.2,-28.4,1.05,8],[159.0,-31.6,1.0,11]],")
r("[-120.9,26.6,1.5,9]]};","[-120.9,26.6,1.5,9],[-154.4,155.2,1.5,11],[-155.6,153.4,1.6,12],[-153.4,153.0,1.5,13],[-154.8,151.4,1.55,14]]};")
r("Four of them have places of their own: right and up","Some of them have places of their own: right and up")
r("const BURNT=[[-31.4,-60.1,2.3],[14.2,233.3,2.4]]","const BURNT=[[-31.4,-60.1,2.3],[14.2,233.3,2.4],[69.2,222.4,2.5]]")
# the bush and the stone stay when she has picked what's on them. By the road the grass grows back once the baker's hand is fine
r("const g=n.k==='bark'?T.willow(n.r,n.f,n.s,n.i):T[n.k](n.r,n.f,n.s,n.i);n.top={knitbone:.42,bark:1.05,fireweed:.75,skullcap:.36}[n.k]*n.s;","if(TWO[n.k])T[n.k](n.r,n.f,n.s,n.i,0);const g=n.k==='bark'?T.willow(n.r,n.f,n.s,n.i):T[n.k](n.r,n.f,n.s,n.i);n.top={knitbone:.42,bark:1.05,fireweed:.75,skullcap:.36,hazel:1,moss:.40,fennel:1}[n.k]*n.s;")
r("  function plant(n){const T=STAGE();","  const TWO={hazel:1,moss:1},healed=n=>n.k==='fireweed'&&n.r<0&&sv.did.includes('burn');\n  function plant(n){const T=STAGE();")
r("for(const n of nodes){const q=gapTo(n);if(q>46){","for(const n of nodes){const q=gapTo(n);if(healed(n)&&(q>50||!n.b)){if(n.b){n.b.drop();n.b=null}n.gone=1e12;continue}if(q>46){")
r("if(!n.b)plant(n);else if(!n.b.v.visible&&!n.gone)n.b.show(true)}","if(!n.b)plant(n);else if(!n.b.v.visible&&!n.gone)n.b.show(true);else if(TWO[n.k]&&!n.b.l[0].visible)n.b.l[0].visible=true}")
r("for(const o of BURNT){const q=Math.hypot(o.x-P.position.x,o.z-P.position.z);","for(const o of BURNT){const q=Math.hypot(o.x-P.position.x,o.z-P.position.z);if(o===BURNT[0]&&sv.did.includes('burn')&&(q>50||!o.b)){if(o.b){o.b.drop();o.b=null}continue}")
r("fireweed:0xf07cc0,skullcap:0x6f8fe0,","fireweed:0xf07cc0,skullcap:0x6f8fe0,hazel:0xffc933,moss:0x74b344,fennel:0xf5cf3c,")
r("const NEAR_={bark:.95,","const NEAR_={bark:.95,hazel:.85,moss:.80,")
# ---- somewhere else than the last time, if there is another place for it
r("  /* a lot of it is better than very close, up to a point */\n  function best(k,m=2,from=RFP()){const l=places(k).filter(still).map(p=>({...p,s:Math.hypot(p.r-from[0],p.f-from[1])+30-Math.min(12,p.n)*2.5}))",
  "  /* a lot of it is better than very close, up to a point. And where she has been for it lately comes last, if it isn't right here */\n  const been=p=>{const t=went[p.r+','+p.f];return t===undefined||Math.hypot(p.r-RFP()[0],p.f-RFP()[1])<25?0:120*Math.exp((t-now2)/900)},went={};\n  function best(k,m=2,from=RFP()){const l=places(k).filter(still).map(p=>({...p,s:Math.hypot(p.r-from[0],p.f-from[1])+30-Math.min(12,p.n)*2.5+been(p)}))")
r("const was=wants(n.k);add(n.k);haul[n.k]","const was=wants(n.k);{const[r,f]=[n.x*RT.x+n.z*RT.z,n.x*F.x+n.z*F.z],p=places(n.k).map(p=>[Math.hypot(p.r-r,p.f-f),p]).sort((a,b)=>a[0]-b[0])[0];if(p&&p[0]<18)went[p[1].r+','+p[1].f]=now2}add(n.k);haul[n.k]")
# ---- in the deep forest, like it says in the book
r("skullcap:[[-121.5,24.4,1.6,5],[-119.6,22.8,1.5,6],[-123.4,23.1,1.55,8],[-120.9,26.6,1.5,9],","skullcap:[[-145.2,83.4,1.6,5],[-144.0,82.2,1.5,6],[-146.4,84.8,1.55,8],[-143.6,84.9,1.5,9],")
r("at:[-121.5,24,'the skullcap']","at:[-145,83.6,'the skullcap']")
# everything of it has been picked just now: it grows back while she's somewhere else, so that's still where to go
r("function best(k,m=2,from=RFP()){const l=places(k).filter(still).map(","function best(k,m=2,from=RFP()){const all=places(k),l=(all.some(still)?all.filter(still):all).map(")
