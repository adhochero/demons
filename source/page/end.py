# After the end: the god devil is small now, lives in front of her house, can be hugged and kept, and catches her when she'd go down. And devils hang out in town, next to whoever used to be afraid of them. Runs last
E_=ROOT+'/page/tale/end/'
def cut(a,b,f):
    global s
    assert s.count(a)==1,(s.count(a),a[:120]);i=s.index(a);j=s.index(b,i);s=s[:i]+f+s[j:]
_e=lambda n:open(E_+n).read()
# ================= the small one =================
# ---- it floats. The faster it goes the further it leans into it, and its feet hang behind. shy: -1 the wings in front of its face are open, 1 they're shut
i=s.index("ACT.cherub=(w,q)=>{");j=s.index("DEMON.angel=(M,S)=>angelOf(M,S,HOLY)",i)
s=s[:i]+"""ACT.cherub=(w,q)=>{const{t,dt,k,wind,seed,e}=q,a=t*1.6+seed,shy=w.shy||0;swapFace(w,(t*.31+seed)%1<.03?1:0);w.lit=0;w.o=(w.o||0)+((wind||shy<0?1:shy>0?.02:.50+.22*Math.sin(t*.9))-(w.o||0))*Math.min(1,e*(shy||wind?1.3:.5));w.shy=0;
  const y=.16+Math.sin(t*1.9+seed)*.055;w.up.position.y+=(y-w.up.position.y)*Math.min(1,e);lean(w.up,.40*k,.04*Math.sin(a*.7),e);lean(w.head,-.22-.20*k+.03*Math.sin(a),.06*Math.sin(a*.6),e);
  w.legs.forEach((l,i)=>{l.position.y=w.up.position.y;lean(l,.70*k+.10*Math.sin(a+i*1.3),0,e)});
  w.veil.forEach((g,i)=>{const s=i?1:-1;g.rotation.y=s*2.35*clamp(w.o+(i?.12:-.10)*(shy?0:1));g.rotation.z=s*.12*w.o});
  w.fl=(w.fl||0)+dt*(3.2+9*k);w.back.forEach((g,i)=>{const s=i?1:-1,b=Math.sin(w.fl+i*.25);g.rotation.z=s*(.10+(.12+.30*k)*b);g.rotation.y=s*(.35+(.12+.16*k)*b)})};
"""+s[j:]
# ---- one of the two wings it had, without the eyes: for the moment in which it catches her
r("/* what is left when all the fear is gone. Nobody is watching anybody any more */","""/* one of the wings it used to fly with, without the eyes: for the moment in which it catches her */
var BIGWING=s=>{const K=HOLY,o=clay(),B=curve([[0,0],[.36,.46],[.88,.84],[1.50,.96],[2.02,.76]],40),at=t=>{const i=Math.min(39.999,t*40),k=i|0,f=i-k;return[lerp(B[k][0],B[k+1][0],f),lerp(B[k][1],B[k+1][1],f)]},ang=t=>lerp(-1.62,.02,Math.pow(t,1.15));
  for(const[n,t0,t1,k,w,z,cs]of[[8,.06,1,1,.40,-.06,[K.W1,K.W,K.V1]],[6,.05,.94,.56,.40,.06,[K.GL,K.W,K.W2]]])for(let i=0;i<n;i++){const t=lerp(t0,t1,i/(n-1)),[x,y]=at(t);plume(o,s,[x,y,0],ang(t),(.86+.84*Math.sin(Math.min(1,t*1.12)*2.05))*k,w*(1+.2*t),cs,{z:z+(n-i)*.012,bend:-.16})}
  o.tube(5,[0,.25,.5,.75,1].map((t,i)=>{const[x,y]=at(t);return[s*x,y,.12-.06*t,[.11,.11,.09,.07,0][i]]}),[K.W1,K.W,K.GL,K.G,K.G]);return mesh(blank(o),paint({...SOFT,px:1.5,lift:1.9,turned:[.97,.93,.93],shaded:[.86,.86,.93]}))};
/* what is left when all the fear is gone. Nobody is watching anybody any more */""")
r("strand:STRAND,demon,act,","strand:STRAND,wing:BIGWING,take,demon,act,")
r("give=m=>{scene.remove(m);shelf[m.userData.k].push(m)}","give=m=>{if(m.parent)m.parent.remove(m);shelf[m.userData.k].push(m)}")
# ---- what kind of a devil it is
r("  boss:{walk:.7,run:2.3,turn:2.2,roam:9,see:9,help:[]}};","  boss:{walk:.7,run:2.3,turn:2.2,roam:9,see:9,help:[]},\n  cherub:{walk:1.15,run:3.8,turn:6,roam:3.2,see:8,help:[]}};")
r("  /* ---- small tools ---- */\n  function*keep_(",_e('small.js')+"  /* ---- small tools ---- */\n  function*keep_(")
r("  /* shakes itself, and its wool lets off steam */\n",_e('habit.js')+"  /* shakes itself, and its wool lets off steam */\n")
r("  /* ---- from further off ---- the curious ones come to have a look.",_e('meet.js')+"  /* ---- from further off ---- the curious ones come to have a look.")
r("dark:'lump',boss:'sad'};","dark:'lump',boss:'sad',cherub:'peek'};")
r("snake:.15,brute:.15,boss:.3}","snake:.15,brute:.15,boss:.3,cherub:.9}");r("brute:1.2,boss:1.1}","brute:1.2,boss:1.1,cherub:2.2}");r("boss:['stand','tilt','bow']}","boss:['stand','tilt','bow'],cherub:['look','sway']}")
r("storm:'shake',boss:'tilt'};\n  function*makeWay","storm:'shake',boss:'tilt',cherub:'shake'};\n  function*makeWay")
r("storm:'stare',boss:'stand'};","storm:'stare',boss:'stand',cherub:'peek'};")
r("const SHY={dark:.9,","const SHY={cherub:.2,dark:.9,")
r("boss:K.tilt}[d.kind];","boss:K.tilt,cherub:K.ask}[d.kind];")
r("KINDS.fallen={n:'The Angel',","/* and what's left of it once nobody is afraid. It never fights */\nKINDS.cherub={n:'The Angel',hp:200,r:.46,h:1.38,spd:2.4,cut:3,near:2.4,rest:1,moves:[function*(d){yield .5}]};\nKINDS.fallen={n:'The Angel',")
# ---- a hug: all four wings go around her
r("    boss:{T:3.2,gap:.14,bend:.04,arm:-1.60,wrap:.40}};","    boss:{T:3.2,gap:.14,bend:.04,arm:-1.60,wrap:.40},\n    cherub:{T:3.1,gap:.15,bend:.12,arm:-1.28,wrap:.42}};")
r("    boss(o,t,b){if(at(t,b,.05))o.mind.mood='wind';if(at(t,b,1))o.mind.mood=null;if(at(t,b,2))WILD.mark(o,'heart')}};","    boss(o,t,b){if(at(t,b,.05))o.mind.mood='wind';if(at(t,b,1))o.mind.mood=null;if(at(t,b,2))WILD.mark(o,'heart')},\n    cherub(o,t,b){s.rock=S(t*1.7)*.06*ez(t-.7);if(at(t,b,1.1)||at(t,b,2.2))WILD.mark(o,'heart');if(Math.floor(t*6)!==Math.floor(b*6)){const p=o.g.position;art.spark(p.x+(dice()-.5)*.9,p.y+.5+dice()*.9,p.z+(dice()-.5)*.9,dice()<.5?0xfff4de:0xffdf8a,1,.7,.05)}}};")
r("knife:.45,dark:.64,storm:.66,boss:.72};","knife:.45,dark:.64,storm:.66,boss:.72,cherub:.60};")
r("PERK.fallen={n:'',cd:9,soot:9,d:'',l:''};","PERK.fallen={n:'',cd:9,soot:9,d:'',l:''};\nPERK.cherub={n:'Mercy',cd:90,soot:3,d:'Catches you when you’d go down',l:'It has seen everything you’ve ever done. It likes you anyway.',more:'It also sees who still needs you. That’s on your map now.'};\n"+_e('mercy.js').rstrip('\n'))
r("&&pet.kind!=='brute'&&pet.kind!=='knife'&&(pet.kind!=='dark'","&&pet.kind!=='brute'&&pet.kind!=='knife'&&pet.kind!=='cherub'&&(pet.kind!=='dark'")
r("function fall(){if(me.hp<=0){me.hp=0;","function fall(){if(me.hp<=0){if(MERCY.saves())return;me.hp=0;")
r("function tend(dt){\n","function tend(dt){MERCY.step(dt);\n")
r("  const known=b=>!!b&&(b.told||b.seen);","  /* the small one sees everything: where the closest one of every kind is that she hasn't helped yet */const known=b=>!!b&&(b.told||b.seen||sv.ch>11&&sv.bound.includes('cherub')&&!met(b.kind)&&!Object.values(berserk).some(o=>o!==b&&o.kind===b.kind&&Math.hypot(o.r,o.f)<Math.hypot(b.r,b.f)));")
r("<p><b>${p.n}</b>${p.d}.</p>${want?","<p><b>${p.n}</b>${p.d}.</p>${p.more&&Object.keys(berserk).length?`<p>${p.more}</p>`:''}${want?")
# ---- kept, and known
r("const K=['imp','brute','hexer','boss','fire','dark','snake','spider','knife','storm'],","const K=['imp','brute','hexer','boss','fire','dark','snake','spider','knife','storm','cherub'],")
r("const met=k=>sv.met.includes(k)||owns(k);","const met=k=>sv.met.includes(k)||owns(k)||k==='cherub'&&sv.did.includes('small');")
# ================= in town =================
r("/* where they live: which devil, how many, then right and up from the village square */\nconst HOMES=[",_e('pals.js')+"/* where they live: which devil, how many, then right and up from the village square */\nconst HOMES=[")
r("const packs=HOMES.map(([kinds,n,r,f,top=1e9],i)=>{const k=kinds.split('+');return{i,n,top,","const packs=[...HOMES,...TOWNIES.map(p=>[p.k,1,p.at[0],p.at[1],1e9,p])].map(([kinds,n,r,f,top=1e9,pal=null],i)=>{const k=kinds.split('+');return{i,n,top,pal,")
r("R:NATURE[k[0]].roam,on:false,spots:null,play:null,t:0,meet:0}});","R:pal?pal.R||1.6:NATURE[k[0]].roam,on:false,spots:null,play:null,t:0,meet:0}});TOWNED.all=packs.filter(g=>g.pal);")
r("h.kind==='boss'&&(sv.bound.includes('boss')||sv.ch<12)||","h.kind==='boss'&&(sv.bound.includes('boss')||sv.ch<12||/* after the end it's in the churchyard, with its friend */!h.g.pal)||h.g.pal&&!TOWNED.here(h.g)||")
r("if(TUTOR.on)return;for(const g of packs){const q=Math.hypot(p.x-g.x,p.z-g.z);","if(TUTOR.on)return;TOWNED.step();for(const g of packs){const q=Math.hypot(p.x-g.x,p.z-g.z);")
r("x=e.x;z=e.z}else for(let i=0;i<30;i++){","x=e.x;z=e.z}else if(g.pal&&!g.pal.own);else for(let i=0;i<30;i++){")
r("taken.push([x,z]);place_(h,x,z,dice()*6.283)}","taken.push([x,z]);place_(h,x,z,g.pal?g.pal.yaw:dice()*6.283)}if(g.pal)TOWNED.call(g);")
r("      else if(!m.run){const l=HABIT[d.kind],","      else if(!m.run&&m.g.pal&&!m.g.pal.own){pose(d,null);m.go=m.aim=null;m.busy=0;m.wait=0;m.run=inTown(d,m,m.g)}\n      else if(!m.run){const l=HABIT[d.kind],")
r("if(me.down||trip||room||m.busy>1)return;const q=gapTo(at(d),H),v=Math.hypot(vel.x,vel.z);","if(me.down||trip||room||m.busy>1)return;const q=gapTo(at(d),H),v=Math.hypot(vel.x,vel.z);\n    if(g.pal&&!g.pal.own){/* a hello when she comes by, and then back to what they were doing */if(q<4.2&&m.meet<=0&&!m.busy&&!m.leap&&m.deaf<1&&!m.props.length&&!TALK.on()){m.meet=rnd(18,34);start(d,hello(d),1)}return}")
r("if(m.h.friend&&q<13&&m.meet<=0","if((m.h.friend||g.pal)&&q<13&&m.meet<=0")
r("  function*goBack(d){const m=d.mind,g=m.g;","  function*goBack(d){const m=d.mind,g=m.g;if(g.pal&&!g.pal.own)return;")
r("  /* ================= what floats over their heads ================= */",_e('town.js')+"  /* ================= what floats over their heads ================= */")
r("(d.mind.deaf>=1?.72:1.02)):.75,","(d.mind.deaf>=1?.72:1.02)):d.o?1.66:.75,")
# ---- the other half of the two: where they look and what they do
r("let a=s.at;if(mate&&!close","const e=p.pal&&p.pal.t>now2?p.pal.eyes:null,ea=e?Math.atan2(e.x-p.x,e.z-p.z):0;let a=s.at;if(e)a=ea;else if(mate&&!close")
r("p.look+=(lim(close?wrap(toHer-p.yaw):mate?","p.look+=(lim(e?wrap(ea-p.yaw):close?wrap(toHer-p.yaw):mate?")
r("{ACT[p.act](p.since,W);/* when she's right there they stop and look at her, and only now and then go on */if(q<2.5&&p.act!=='bake'){","{const u_=p.pal&&p.pal.t>now2?p.pal:null;ACT[u_?u_.act:p.act](u_?now2-u_.at:p.since,W);/* when she's right there they stop and look at her, and only now and then go on */if(q<2.5&&p.act!=='bake'&&!u_){")
r("if(!p.run&&!p.path&&p.mate&&p.wave<=0","if(!p.run&&!p.path&&p.mate&&!(p.pal&&p.pal.t>now2)&&p.wave<=0")
r("    /* outside her door: from one foot to the other, and is that a noise? */","""    /* ---- together with one of the devils, after the end ---- */
    looks(t,o){o.hx=.10+.04*S(t*1.4);o.hy=.08*S(t*.8);o.ux=.03;o.mood='happy'},
    throws(t,o){const a=beat(t,-.2,.34),b=beat(t,.40,1.0);o.rx=.50*a-1.75*b;o.ux=-.07*a+.12*b;o.hx=-.12*b;o.mood='happy'},
    /* with the other hand, for those who are holding on to something */
    throwsL(t,o){const a=beat(t,-.2,.34),b=beat(t,.40,1.0);o.lx=.50*a-1.85*b;o.lz=-.16*b;o.ux=-.07*a+.12*b;o.hx=-.12*b;o.mood='happy'},
    petsL(t,o){const k=soft(t/.5);o.ux=.28*k;o.lx=(-1.20+.22*S(t*5.2))*k;o.hx=.12*k;o.mood='happy'},
    claps(t,o){const u=A(S(t*8.5));o.rx=-1.05-.30*u;o.lx=-1.05-.30*u;o.lz=.12;o.hx=.04+.05*S(t*4.2);o.y=.022*u;o.mood='happy'},
    pets(t,o){const k=soft(t/.5);o.ux=.26*k;o.rx=(-1.15+.20*S(t*5.2))*k;o.hx=.12*k;o.mood='happy'},
    jumps(t,o){o.y=.20*A(S(t*6.2));o.lx=-2.3;o.lz=-.30;o.rx=-2.3;o.hx=-.10;o.mood='happy'},
    hides(t,o){const k=soft(t/.3);o.rx=-2.15*k;o.lx=-2.15*k;o.lz=.42*k;o.hx=.22*k;o.mood='blink'},
    sorry(t,o){const k=beat(t,.4,2.3);o.ux=.44*k;o.hx=.24*k;o.mood=k>.3?'blink':'calm'},
    zapped(t,o){const k=t<.7?1:0;o.y=.03*A(S(t*40))*k;o.lx=-2.3*k;o.lz=-.45*k;o.rx=-1.1*k;o.hx=t>.8?-.10+.07*A(S(t*9)):0;o.mood=k?'scared':'happy'},
    laughs(t,o){o.hx=-.14+.10*A(S(t*8));o.ux=-.05+.05*A(S(t*8));o.y=.02*A(S(t*8));o.mood='happy'},
    oops(t,o){const k=soft(t/.2);o.lx=-2.2*k;o.lz=-.30*k;o.rx=-1.6*k;o.hx=.12;o.mood='scared'},
    /* he can look now */
    oven(t,o){const u=t%6.4,k=beat(u,.6,2.6);o.ux=.16*k;o.rx=-.30*k;o.hx=.08+.04*S(t);o.mood=u>2.9?'happy':'calm'},
    sky2(t,o){const u=t%8,k=beat(u,.6,4.8);o.hx=-.34*k;o.hy=.5*S(t*.9)*k;o.ux=-.05*k;o.mood=u>2?'happy':'calm'},
    stack2(t,o){const u=t%6.4,k=beat(u,.5,2.6);o.ux=.34*k;o.hx=.06*k;if(u>4)o.mood='happy'},
    /* outside her door: from one foot to the other, and is that a noise? */""")
r("    /* two of them who meet keep to the right */","    /* two of them who meet keep to the right */",1) if s.count("    /* two of them who meet keep to the right */")==1 else None
r("    others(p,o=>{const a=p.x-o.x,b=p.z-o.z,m=Math.hypot(a,b);if(m<.72&&m>.001){","    /* and around the ones that hang out in town */\n    if(!p.run)for(const g of TOWNED.all){const d=g.on&&!g.pal.own?g.who[0].d:null;if(!d)continue;const a=p.x-d.g.position.x,b=p.z-d.g.position.z,m=Math.hypot(a,b),R=d.r*.85+.30;if(m<R&&m>.001){const k=Math.min(R-m,1.9*dt);T.x=p.x+a/m*k;T.z=p.z+b/m*k;solid(T,.24);p.x=T.x;p.z=T.z}}\n    others(p,o=>{const a=p.x-o.x,b=p.z-o.z,m=Math.hypot(a,b);if(m<.72&&m>.001){")
r("        if(at.kind){const a=at.x-p.x,b=at.z-p.z,m=Math.hypot(a,b),w=BESIDE.WIDE[at.kind],d=wrap(Math.atan2(a,b)-go);","        for(const g of TOWNED.all){const d=g.on&&!g.pal.own?g.who[0].d:null;if(!d)continue;const a=d.g.position.x-p.x,b=d.g.position.z-p.z,m=Math.hypot(a,b),u=wrap(Math.atan2(a,b)-go);if(m<d.r+.95&&A(u)<1.05)go+=(u>0?-1:1)*1.15*lim((d.r+.95-m)/.4,0,1)}\n        if(at.kind){const a=at.x-p.x,b=at.z-p.z,m=Math.hypot(a,b),w=BESIDE.WIDE[at.kind],d=wrap(Math.atan2(a,b)-go);")
r("const l=p.day.map((s,i)=>i===p.n||(stay?!stay.includes(i):s.only)?0:","const l=p.day.map((s,i)=>i===p.n||(stay?!stay.includes(i):s.only||sv.ch>11&&TOWNED.taken(p,s))?0:")
r("  const T_={folk,ACT,NODES,N,route,setOff,absent,pose,","  /* the places for the two of them */\n  for(const g of TOWNED.all){const q=g.pal,p=q.w&&folk.find(o=>o.kind===q.w);if(!p)continue;if(q.me){const[r,f,a,b,node]=q.me,[x,z]=xz(r,f),[u,v]=xz(a,b);q.n=p.day.length;p.day.push({x,z,at:Math.atan2(u-x,v-z),act:'looks',t0:20,t1:35,node,only:1})}q.spot=p.day[q.n]}\n  const T_={folk,ACT,NODES,N,route,setOff,absent,pose,")
r("if(!b||b.run&&unrest())return false;","if(!b||b.run&&unrest())return false;/* she meant the devil next to them */if(TOWNED.all.some(g=>{const d=g.on&&g.who[0].d;return d&&!d.vow&&tapOn(d,x,y)<bd}))return false;")
r("WORRY.near(p):p.kind==='priest'?","WORRY.near(p):sv.ch>11&&!p.far&&TOWNED.place(p)?TOWNED.place(p):p.kind==='priest'?")
r("if(!free(q.x,q.z,.3)||!clear(q,p,.2,.5))continue;","if(!free(q.x,q.z,.3)||!clear(q,p,.2,.5)||TOWNED.in(q.x,q.z,.34))continue;")
r("const l=THEN[p.kind],i=turn_[p.kind]=","const l=TOWNED.lines(p,THEN[p.kind]),i=turn_[p.kind]=")
# ---- the small one lives in front of her house. It isn't part of a scene any more. And there are flowers on his grave
i=s.index("    CH[12]=function*(){all_calm=true;");j=s.index("\n",i)
s=s[:i]+"""    const rest_=()=>put_('rest',()=>{const S_=STAGE();[[-.62,-.06,0],[-.36,-.30,1],[0,-.38,0],[.36,-.30,1],[.62,-.06,0],[-.20,.04,1],[.22,.02,0]].forEach(([a,b,k],i)=>S_.flower(49.5+a,29.55+b,1.75,k?0xffe3f4:0xc08cf4,i+2))});
    CH[12]=function*(){all_calm=true;locked=null;enters=null;want=null;EVE.to(0);fearT=0;for(;;){if(!room&&near(49.5,30,60))rest_();yield .5}};"""+s[j:]
r("EVE.lights([]);SCENE.free(true);gone.clear();all_calm=true;fearT=0;fearStep(0);theEnd()})})};","EVE.lights([]);SCENE.free(true);gone.clear();all_calm=true;fearT=0;fearStep(0);sv.ch=12;stir(0,true);sv.ch=11;theEnd()})})};")
# ---- small things for all of that
r("{y:.030,r:.056,c:0xc94a5c}])}};\n  return n=>","""{y:.030,r:.056,c:0xc94a5c}])},
    /* the farmer's carrots, the innkeeper's good plates, a sausage, and what the Spider is knitting */
    carrot(){return clay().tube(5,[[-.18,0,0,0],[-.06,0,0,.036],[.07,0,0,.054],[.115,0,0,.030]],[0xd9642a,0xf0883a,0xf7a050,0xd9642a]).tube(3,[[.10,0,0,.014],[.20,.035,.02,.032],[.28,.02,.03,0]],[0x5f8f3a,0x7fb04a,0x9cc95a]).tube(3,[[.10,0,0,.014],[.19,-.03,-.04,.030],[.26,-.04,-.06,0]],[0x5f8f3a,0x7fb04a,0x9cc95a])},
    plate(){return clay().loft(9,[{y:0,r:.08,c:0xd8cfe0},{y:.012,r:.165,c:0xfff8ec},{y:.022,r:.165,c:0x6f9ad0},{y:.014,r:.115,c:0xfff8ec},{y:.012,r:0,c:0xfff8ec}])},
    sausage(){return clay().tube(5,[[-.17,.03,0,0],[-.13,.018,0,.040],[0,-.02,0,.048],[.13,.018,0,.040],[.17,.03,0,0]],[0x8a3428,0xb84c34,0xcf6a48,0xb84c34,0x8a3428])},
    knit(){const o=clay(),n=6;for(let i=0;i<n;i++){const a=-.36+i*.12,b=a+.12,y=v=>.02*Math.sin(v*9);o.face([[a,-.20+y(a),0],[b,-.20+y(b),0],[b,.18,0],[a,.18,0]],[0xe0648a,0xf6e2c4][i%2])}return o}};
  return n=>""")
r("return{offer,do:{go,face:face_,","return{offer,PLAYS,alone,do:{go,face:face_,")
# ---- at home it has the big armchair
r("boss:[6.92,-2.05,-1.72,.7,.9]}","boss:[6.92,-2.05,-1.72,.7,.9],cherub:[3.13,1.95,-3.18,.66,.82]}")
r("const badge=k=>","FACE.cherub=`"+_e('face.txt').strip()+"`;\nconst badge=k=>")
# ---- nobody else stands in their spot: whoever does goes on to the next place
r("arrive(){for(const p of folk){if(!p.o)body(p);const stay=LINES.waits(p);","arrive(){for(const p of folk){if(!p.o)body(p);const stay=LINES.waits(p);if(!stay&&!p.run&&!p.far&&sv.ch>11&&TOWNED.taken(p,p.day[p.n])){const n=next_(p),s=p.day[n];Object.assign(p,{n,x:s.x,z:s.z,yaw:s.at,path:null,act:s.act,t:rnd(s.t0,s.t1),since:0,stuck:0})}")
# ---- another one comes along later: from somewhere she can't see, and around the houses
r("const a=dice()*6.283,q=g.R*rnd(.7,1.7),x=g.x+SN(a)*q,z=g.z+CS(a)*q;if(!free(x,z,.7)||!unseen(x,z)","const a=dice()*6.283,q=(g.pal?13:g.R)*rnd(.7,1.7),x=g.x+SN(a)*q,z=g.z+CS(a)*q;if(!free(x,z,.7)||!unseen(x,z)||g.pal&&!TRAIL.way(x,z,g.x*RT.x+g.z*RT.z,g.x*F.x+g.z*F.z)")
r("start(d,(function*(){yield*go(d,g.x+rnd(-2,2),g.z+rnd(-2,2),d.mind.N.walk*1.2,1,26);","start(d,(function*(){if(g.pal&&!g.pal.own){yield*thereBy(d,g);return}yield*go(d,g.x+rnd(-2,2),g.z+rnd(-2,2),d.mind.N.walk*1.2,1,26);")
