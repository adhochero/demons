const PROP=(()=>{
  const made={},Q=Math.PI/4,blank=o=>{o.u=[];return o};let mat=null;
  const MAKE={
    boat(){const B=stand(LIST.builds.findIndex(b=>b[0]==='boat')),j=joiner();j.add(B.o,[1,0,0,0,1,0,0,0,1,0,0,0]);const m=new THREE.Mesh(j.end().geo,MATS.trim[0]),h=new THREE.Mesh(m.geometry,MATS.trim[0].userData.edge);m.castShadow=m.receiveShadow=h.receiveShadow=true;h.renderOrder=2;m.add(h);return m},
    /* packed and strapped, with a hat box on top */
    trunk(){const o=clay(),L=0x9a5644,D=0x5e3230,B=0xe2ad55;
      o.loft(4,[{y:.02,r:.52,rz:.36,c:D},{y:.34,r:.52,rz:.36,c:L}],{turn:Q}).loft(4,[{y:.335,r:.545,rz:.385,c:D},{y:.37,r:.545,rz:.385,c:0x7c4236},{y:.46,r:.51,rz:.33,c:0xa8644e},{y:.53,r:.44,rz:.20,c:0xb87258},{y:.535,r:0,c:0xb87258}],{turn:Q});
      for(const x of[-.20,.20])o.loft(4,[{y:.02,r:.055,rz:.375,x,c:0x4a2a2a},{y:.37,r:.055,rz:.40,x,c:0x6a4038},{y:.47,r:.055,rz:.345,x,c:0x6a4038},{y:.545,r:.055,rz:.21,x,c:0x7a4a3c},{y:.55,r:0,x,c:0x7a4a3c}],{turn:Q});
      o.loft(4,[{y:.27,r:.075,rz:.05,z:.255,c:0xb87f34},{y:.40,r:.075,rz:.05,z:.265,c:B}],{turn:Q});
      return o.loft(10,[{y:.54,r:.205,x:-.06,c:0x7a3350},{y:.70,r:.215,x:-.06,c:0xa24f64},{y:.70,r:.235,x:-.06,cut:1,c:0x6c304b},{y:.755,r:.235,x:-.06,c:0xb8657a},{y:.765,r:0,x:-.06,c:0xc77a8a}]).loft(4,[{y:.545,r:.045,rz:.305,x:-.06,c:B},{y:.772,r:.045,rz:.33,x:-.06,c:B},{y:.775,r:0,x:-.06,c:B}],{turn:Q})},
    /* Fangs found it, and it's the best stick there is. There's still a leaf on it */
    stick(){return clay().tube(5,[[-.50,.03,0,.026],[-.22,-.012,.012,.042],[.12,.016,0,.046],[.48,-.02,.012,.036]],[0x5f3c2b,0x94643f,0xa87448,0xe8c896]).tube(4,[[.14,.02,0,.026],[.25,.14,.03,.020],[.27,.21,.03,0]],[0x94643f,0xa87448,0xc89a66]).tube(3,[[.24,.19,.03,.010],[.34,.27,.05,.050],[.45,.30,.08,0]],[0xc84a28,0xf08a34,0xffb54a],{up:[0,0,1]})},
    /* what's left of a devil the hunter has been to: a handful of flakes, some of them still glowing */
    ash(){const o=clay();let k=7;const n=()=>(k=k*16807%2147483647)/2147483647;for(let i=0;i<30;i++){const a=n()*6.283,q=Math.pow(n(),.7)*.60,w=.022+n()*.050,x=Math.cos(a)*q,z=Math.sin(a)*q*.8,hot=i%8===3;o.loft(3,[{y:.012,r:w,rz:w*(.5+n()*.5),x,z,c:hot?0xff8a34:[0x2c2229,0x46383d,0x6a5a58][i%3]},{y:.020+n()*.02,r:0,x,z,c:hot?0xffc85a:0x52444a}],{turn:n()*3})}return o},
    /* the grimoire, shut and lying on its back: violet leather, gold corners, a moon and a star. It has been in the ground for a while */
    tome(){const o=clay(),P=0x7150a3,D=0x4b3474,L=0x8a68bd,G=0xeeb062,X=.215,Z=.275,q=(x0,x1,z0,z1,y,c)=>o.face([[x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0]],c),
        slab=(x0,x1,z0,z1,y0,y1,c,t)=>{o.face([[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],c);o.face([[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]],c);o.face([[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]],c);o.face([[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]],c);q(x0,x1,z0,z1,y1,t||c)};
      slab(-X,X,-Z,Z,.0,.026,D);slab(-X+.03,X-.022,-Z+.022,Z-.022,.026,.104,0xe9d3a2,0xf3e2b9);slab(-X,X,-Z,Z,.104,.134,D,P);slab(-X-.022,-X+.02,-Z,Z,.0,.134,D,D);
      /* the light falls on the upper edge */q(-X+.035,X-.02,-Z+.02,-Z+.055,.1352,L);
      for(const[u,v]of[[1,1],[1,-1],[-1,1],[-1,-1]])o.face((u*v>0?[[0,0],[-.092,0],[0,-.092]]:[[0,0],[0,-.092],[-.092,0]]).map(([a,b])=>[u*(X+.004+a),.1376,v*(Z+.004+b)]).reverse(),G);
      /* the moon, and a star next to it */const m=[],R=.088,n=7;for(let i=0;i<=n;i++){const a=.75+i/n*4.1;m.push([Math.cos(a)*R,Math.sin(a)*R])}const k=[];for(let i=0;i<=n;i++){const a=.95+i/n*3.7;k.push([.034+Math.cos(a)*R*.80,-.012+Math.sin(a)*R*.80])}for(let i=0;i<n;i++)o.face([m[i],m[i+1],k[i+1],k[i]].map(([x,z])=>[x-.012,.1372,z]).reverse(),G);
      const T=(x,z,r)=>o.face([0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4,l=i%2?r*.36:r;return[x+Math.sin(a)*l,.1374,z+Math.cos(a)*l]}),0xffd98a);T(.086,-.070,.044);
      /* the ribbon */o.face([[.03,.06,Z-.02],[.075,.06,Z-.02],[.082,.012,Z+.085],[.03,.012,Z+.085]],0xcf4a72);return o},
    /* the farmer's shoe. She's only got the other one on now */
    shoe(){const c=0x5d6b3e,l=0x86945a,o=clay().tube(6,[[0,.205,-.040,.100],[0,.090,-.030,.108],[0,.055,.095,.090],[0,.062,.220,.066],[0,.070,.285,0]],[l,c,c,l,l],{up:[1,0,0]}).loft(8,[{y:.190,r:.112,z:-.040,c},{y:.228,r:.120,z:-.040,c:0xb0ba7c},{y:.228,r:.088,z:-.040,cut:1,c:0x39402a},{y:.150,r:.070,z:-.036,c:0x2c3220},{y:.150,r:0,z:-.036,c:0x2c3220}]);
      o.face([[-.052,.128,.060],[.052,.128,.060],[.046,.112,.118],[-.046,.112,.118]].reverse(),0xb0ba7c);return o},
    /* her bag: brown leather, a brass clasp, and a false bottom nobody knows about */
    bag(){const L=0x8a5136,D=0x5f3526,H=0xb06c46,B=0xe9b458,o=clay(),sl=(y0,y1,x0,x1,z0,z1,c,t)=>{const a=[[-x0,y0,z0],[x0,y0,z0],[x0,y0,-z0],[-x0,y0,-z0]],b=[[-x1,y1,z1],[x1,y1,z1],[x1,y1,-z1],[-x1,y1,-z1]];for(let i=0;i<4;i++){const j=(i+1)%4;o.face([a[i],a[j],b[j],b[i]],i%2?mixc(c,0x24162e,.18):c)}if(t)o.face([b[0],b[1],b[2],b[3]],t)};
      sl(-.400,-.345,.225,.232,.120,.126,D);sl(-.345,-.165,.232,.205,.126,.100,L);sl(-.165,-.105,.205,.150,.100,.034,H);sl(-.105,-.082,.158,.158,.030,.030,B,0xffd987);
      for(const x of[-.165,.165])o.face([[x-.024,-.396,.1275],[x+.024,-.396,.1275],[x+.020,-.150,.1000],[x-.020,-.150,.1000]],D);o.loft(5,[{y:-.128,r:0,z:.060,c:B},{y:-.108,r:.030,z:.056,c:B},{y:-.088,r:0,z:.046,c:0xffd987}]);
      o.tube(4,[[-.085,-.085,0,.014],[-.070,-.010,0,.015],[.070,-.010,0,.015],[.085,-.085,0,.014]],[D,H,H,D],{up:[0,0,1]});return o},
    /* a red apple, for afterwards */
    apple(){return clay().loft(7,[{y:-.068,r:.030,c:0x8a2430},{y:-.050,r:.064,c:0xb5303a},{y:.006,r:.086,c:0xd5433f},{y:.048,r:.070,c:0xec6a4e},{y:.058,r:.036,c:0xf0906a},{y:.044,r:0,c:0x8a5a34}]).tube(3,[[0,.044,0,.009],[.010,.100,0,.007]],[0x5a3a2a,0x7a5236]).face([[.008,.082,0],[.052,.106,.022],[.086,.092,.004],[.050,.082,-.016]],0x8fbf5a).face([[.050,.082,-.016],[.086,.092,.004],[.052,.106,.022],[.008,.082,0]],0x6f9c48)},
    /* the small one she had pepper in: open, and nothing falls out */
    pouch(){return clay().loft(7,[{y:-.070,r:.020,c:0x9a6a40},{y:-.050,r:.070,c:0xb98652},{y:.010,r:.084,c:0xd2a068},{y:.060,r:.046,c:0xb98652},{y:.076,r:.044,c:0xcf4a4a},{y:.090,r:.048,c:0xcf4a4a},{y:.130,r:.078,c:0xe0b47c},{y:.128,r:.060,cut:1,c:0x5a3c2a},{y:.090,r:0,c:0x4a3022}])},
    /* a jug of milk, and the cup it should go into */
    jug(){return clay().loft(8,[{y:-.13,r:.060,c:0x8f9ec4},{y:-.10,r:.088,c:0xaab8dc},{y:.02,r:.098,c:0xc3cfee},{y:.09,r:.058,c:0xaab8dc},{y:.14,r:.068,c:0xdfe6fa},{y:.14,r:.050,cut:1,c:0xfff8ee},{y:.11,r:0,c:0xfff8ee}]).tube(4,[[.085,.08,0,.013],[.160,.05,0,.014],[.150,-.05,0,.014],[.092,-.07,0,.012]],0x8f9ec4,{up:[0,0,1]})},
    cup(){return clay().loft(7,[{y:-.055,r:.040,c:0xb5764e},{y:.050,r:.058,c:0xd69a68},{y:.050,r:.044,cut:1,c:0xfff8ee},{y:.030,r:0,c:0xfff8ee}])},
    /* what's in her own bag: a cup, the teapot that goes with it, two books, and a pressed flower in a frame. And something to put them on */
    mug(){const a=0x4a68a6,b=0x7c9cd6,w=0xfff3dc;return clay().loft(8,[{y:0,r:.056,c:a},{y:.030,r:.080,c:b},{y:.112,r:.086,c:b},{y:.130,r:.090,c:w},{y:.130,r:.074,cut:1,c:w},{y:.040,r:.058,c:0x2f4270},{y:.036,r:0,c:0x2f4270}]).tube(4,[[.082,.105,0,.014],[.138,.095,0,.015],[.138,.045,0,.015],[.078,.032,0,.013]],b,{up:[0,0,1]})},
    teapot(){const a=0x4a68a6,b=0x7c9cd6,w=0xfff3dc;return clay().loft(8,[{y:0,r:.078,c:a},{y:.022,r:.108,c:b},{y:.090,r:.134,c:b},{y:.148,r:.104,c:b},{y:.160,r:.078,c:w},{y:.190,r:.046,c:w},{y:.200,r:.014,c:a},{y:.222,r:.024,c:a},{y:.240,r:0,c:a}]).tube(5,[[-.108,.072,0,.034],[-.178,.105,0,.022],[-.214,.160,0,.018]],[b,b,w],{up:[0,0,1]}).tube(4,[[.100,.140,0,.014],[.186,.136,0,.015],[.186,.056,0,.015],[.108,.042,0,.013]],a,{up:[0,0,1]})},
    books(){const o=clay(),bk=(x0,x1,y0,y1,z0,z1,c,a)=>{const C_=Math.cos(a),S_=Math.sin(a),v=[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0]].map(([x,y,z])=>[x*C_+z*S_,y,z*C_-x*S_]);for(const[q,k]of[[[0,1,2,3],0xf3e3c2],[[1,5,6,2],0xe0cda8],[[5,4,7,6],0xe0cda8],[[4,0,3,7],mixc(c,0x24162e,.25)],[[3,2,6,7],c]])o.face(q.map(i=>v[i]),k)};bk(-.135,.135,0,.058,-.100,.100,0x8a3a52,.0);bk(-.118,.112,.060,.108,-.088,.084,0x3f7a6c,.34);return o},
    stand(){const o=clay(),W=0x9a6238,L=0xc08850;for(let i=0;i<3;i++){const a=i/3*6.2832+.5,x=Math.sin(a),z=Math.cos(a);o.tube(4,[[x*.20,0,z*.20,.026],[x*.13,.37,z*.13,.030]],[0x6e4226,W],{up:[0,0,1]})}return o.loft(10,[{y:.350,r:.235,c:0x6e4226},{y:.355,r:.265,c:W},{y:.395,r:.270,c:W},{y:.410,r:.262,c:L},{y:.410,r:0,c:L}])},
    frame(){const o=clay(),W=.092,H=.235,w=0x9a6238,q=(x0,x1,y0,y1,z,c)=>o.face([[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]],c);q(-W,W,0,H,.012,w);o.face([[W,0,.012],[W,0,-.012],[W,H,-.012],[W,H,.012]],0x6e4226).face([[-W,0,-.012],[-W,0,.012],[-W,H,.012],[-W,H,-.012]],0xb57a4a).face([[-W,H,.012],[W,H,.012],[W,H,-.012],[-W,H,-.012]],0xc48a5a).face([[W,0,-.012],[-W,0,-.012],[-W,H,-.012],[W,H,-.012]],0x6e4226);q(-W+.022,W-.022,.022,H-.022,.014,0xfff3dc);
      q(-.006,.006,.040,.140,.016,0x6f9c48);o.face([[.006,.078,.016],[.040,.098,.016],[.046,.116,.016],[.006,.096,.016]],0x8fbf5a);for(let i=0;i<5;i++){const a=i/5*6.2832+.3,c=(r,d)=>[Math.sin(a+d)*r,.158+Math.cos(a+d)*r,.0165];o.face([c(.006,0),c(.030,-.50),c(.042,0),c(.030,.50)].reverse(),0x8a5cc8)}o.face([0,1,2,3,4,5].map(i=>[Math.cos(i/6*6.2832)*.011,.158+Math.sin(i/6*6.2832)*.011,.0175]),0xffd98a);return o},
    /* brown paper and a blue ribbon. And a jar with a cloth over it */
    parcel(){const o=clay(),b=(w,h,d,c,t,y=0)=>{const v=[[-w,y,d],[w,y,d],[w,h,d],[-w,h,d],[-w,y,-d],[w,y,-d],[w,h,-d],[-w,h,-d]];for(const[q,k]of[[[0,1,2,3],1],[[1,5,6,2],.84],[[5,4,7,6],.72],[[4,0,3,7],.86],[[3,2,6,7],0]])o.face(q.map(i=>v[i]),k?mixc(0x24162e,c,k):t)};b(.25,.20,.18,0xb98a58,0xd2a672);b(.256,.206,.034,0x4f72c4,0x7f9fe8);b(.036,.208,.186,0x4f72c4,0x7f9fe8);for(const s of[-1,1])o.face([[0,.212,0],[s*.13,.285,.05],[s*.17,.235,-.02],[s*.10,.214,-.06]].slice(0)[s>0?'slice':'reverse'](),0x8fb0f2);return o},
    jar(){return clay().loft(8,[{y:0,r:.085,c:0xb0662e},{y:.03,r:.115,c:0xd9873e},{y:.15,r:.120,c:0xe89a4c},{y:.19,r:.085,c:0xf1e3c8},{y:.20,r:.105,c:0xc94a5c},{y:.235,r:.090,c:0xd9647a},{y:.245,r:0,c:0xe88a9a}])},
    /* a flat stone by the road, just right to sit on */
    seat(){const o=clay(),w=(k,u)=>a=>[1+k*Math.sin(a*3+u)+.04*Math.sin(a*5+u*2),.012*Math.sin(a*2+u)];return o.loft(9,[{y:-.06,r:.56,rz:.46,k:w(.07,1),c:0x5f5872},{y:.14,r:.55,rz:.45,k:w(.07,1.2),c:0x827a96},{y:.285,r:.47,rz:.38,k:w(.06,1.5),c:0xa199b2},{y:.325,r:.36,rz:.29,k:w(.06,1.8),c:0xc0b8ca},{y:.335,r:0,c:0xcac2d2}])},
    /* somebody's foot without a shoe: a striped sock, pulled over the boot of the model */
    sock(){const a=0xf3e3c2,b=0xc8574b;return clay().loft(6,[{y:.235,r:.122,c:b},{y:.195,r:.120,c:b},{y:.195,r:.120,cut:1,c:a},{y:.120,r:.118,c:a},{y:.120,r:.118,cut:1,c:b},{y:.085,r:.120,c:b}]).tube(6,[[0,.120,-.012,.118],[0,.068,.010,.116],[0,.052,.105,.096],[0,.060,.205,.060],[0,.074,.252,0]],[a,a,a,b,b],{up:[1,0,0]})},
    /* rolled up, with a ribbon around it */
    map(){return clay().loft(7,[{y:-.215,r:0,c:0xc9a468},{y:-.215,r:.050,c:0xc9a468},{y:-.215,r:.050,cut:1,c:0xe9cf94},{y:.215,r:.050,c:0xf3deaa},{y:.215,r:0,c:0xc9a468}]).loft(7,[{y:-.030,r:.056,c:0xa83248},{y:.030,r:.056,c:0xc94a5c}])},
    /* the farmer's carrots, the innkeeper's good plates, a sausage, and what the Spider is knitting */
    carrot(){return clay().tube(5,[[-.18,0,0,0],[-.06,0,0,.036],[.07,0,0,.054],[.115,0,0,.030]],[0xd9642a,0xf0883a,0xf7a050,0xd9642a]).tube(3,[[.10,0,0,.014],[.20,.035,.02,.032],[.28,.02,.03,0]],[0x5f8f3a,0x7fb04a,0x9cc95a]).tube(3,[[.10,0,0,.014],[.19,-.03,-.04,.030],[.26,-.04,-.06,0]],[0x5f8f3a,0x7fb04a,0x9cc95a])},
    plate(){return clay().loft(9,[{y:0,r:.08,c:0xd8cfe0},{y:.012,r:.165,c:0xfff8ec},{y:.022,r:.165,c:0x6f9ad0},{y:.014,r:.115,c:0xfff8ec},{y:.012,r:0,c:0xfff8ec}])},
    sausage(){return clay().tube(5,[[-.17,.03,0,0],[-.13,.018,0,.040],[0,-.02,0,.048],[.13,.018,0,.040],[.17,.03,0,0]],[0x8a3428,0xb84c34,0xcf6a48,0xb84c34,0x8a3428])},
    knit(){const o=clay(),n=6;for(let i=0;i<n;i++){const a=-.36+i*.12,b=a+.12,y=v=>.02*Math.sin(v*9);o.face([[a,-.20+y(a),0],[b,-.20+y(b),0],[b,.18,0],[a,.18,0]],[0xe0648a,0xf6e2c4][i%2])}return o}};
  return n=>{if(!made[n]){const q=MAKE[n]();made[n]=q.isMesh?q:mesh(q,mat||(mat=paint({...SOFT,px:1.5})))}return made[n].clone()}})();

/* FANGS. A round, eager little thing until it opens its mouth, and then it is mostly mouth */
DEMON.imp=(M,S)=>{const FU=0xa32056,FL=0xd94079,FD=0x5e123a,SK=0x3a1c2d,SL=0x5a3247,HOT=0xff2f6e,TO=0xfff3dc,TD=0xe9c9b0,INK=0x160910,GU=0xd93a68;
  /* the top of the head starts at the mouth. Everything above it swings back when it bites */
  const HR=[{y:-.010,r:.392,rz:.352,z:.030},{y:.060,r:.424,rz:.384,z:.028},{y:.200,r:.432,rz:.394,z:.012},{y:.350,r:.372,rz:.345,z:-.010},{y:.455,r:.230,rz:.220,z:-.028},{y:.500,r:0,z:-.028}];
  S(0xff9ab8,[.42,.05,.16,.96],(p,l)=>{cells(p,l,.87,.50,-.010,m=>{p.fillStyle=css(SK);p.fillRect(-150,-170,300,190);p.fillStyle=fade(p,0,-50,0,4,[0,SL,0],[1,SL,.8]);p.fillRect(-150,-60,300,70);
      const o={iris:0xffd23f,deep:0xe0402f,ink:INK,white:0xfff4d8,rx:.62,ry:.84,pup:[.20,.30],line:.13,wing:.16};
      for(const s of SD){const x=s*50,y=-66,a=33,b=31;if(m===1)shutP(p,x,y,a,b,s,0xffa0b8);else if(m===3){eyeP(p,l,x,y,a,b,s,{...o,pup:[.26,.36],inn:.06,out:.40,look:[0,.06]});dropP(p,x+s*25,y+34,4)}else eyeP(p,l,x,y,a,b,s,m===2?{...o,inn:.46,out:.04,arch:.02,rx:.44,ry:.66,pup:[.13,.30]}:{...o,inn:.03,out:.05,arch:.14,pup:[.27,.38]});
        /* the other two, smaller, never quite looking the same way */
        const X=s*101,Y=-104;if(m===1)shutP(p,X,Y,15,14,s,0xffa0b8);else eyeP(p,l,X,Y,17,16.5,s,{...o,glint:0,rx:.60,ry:.82,inn:m===2?.40:.16,out:m===3?.42:.12,look:m?[0,0]:[s*.10,.08],line:.16,wing:.10})}})});
  const{faces}=headOf(M,HR,14,3,11,.50,-.010,.87,SK);
  const fur=(x,y)=>mixc(mixc(FD,FU,smooth(-.10,.16,y)),FL,smooth(.30,.56,y));
  const hair=hood([0,.560,-.045],[[0,[[.235,.520],[.402,.425],[.436,.345]]],[15,[[.235,.520],[.404,.425],[.438,.405]]],[31,[[.235,.520],[.406,.425],[.440,.372]]],[50,[[.235,.520],[.408,.428],[.420,.412]]],[66,[[.235,.520],[.414,.412],[.440,.372]]],[80,[[.235,.520],[.420,.400],[.486,.230],[.565,-.030]]],[96,[[.235,.520],[.420,.400],[.478,.240],[.486,.060]]],[112,[[.235,.520],[.420,.400],[.474,.220],[.545,-.060]]],[136,[[.235,.520],[.418,.400],[.462,.230],[.470,.040]]],[158,[[.235,.520],[.414,.400],[.458,.210],[.520,-.080]]],[180,[[.235,.520],[.412,.400],[.452,.220],[.460,.030]]]],FU,{cz:-.015,tint:fur});
  const ear=clay();for(const s of SD)ear.tube(4,[[s*.215,.430,-.050,.120],[s*.345,.630,-.075,.138],[s*.430,.820,-.075,.098],[s*.535,.935,-.040,.054],[s*.625,.905,.030,0]],[FU,FL,FU,SK,INK],{gl:[0,.10,0,0,0],up:[0,0,1]});
  /* teeth: the top row hangs over the lip, the bottom row hides until it opens */
  const peg=(o,a,w,h,y,r,rz,z,fat)=>{const t=a*Math.PI/180,X=Math.sin(t),Z=Math.cos(t),B=[X*r,y,z+Z*rz,w,.75],T=[X*(r+.006),y-h,z+Z*(rz+.006),0];o.tube(3,fat?[B,[X*(r+.014),y-h*.52,z+Z*(rz+.014),w*.80,.75],T]:[B,T],fat?[TO,TO,0xffffff]:[TO,0xffffff],{up:[Z,0,-X]})};
  const upper=clay();for(const[a,w,h,f]of[[0,.062,.085],[18,.060,.095],[-18,.060,.095],[39,.074,.170,1],[-39,.074,.170,1],[61,.058,.100],[-61,.058,.100],[82,.050,.080],[-82,.050,.080]])peg(upper,a,w,h,.026,.398,.358,.030,f);
  const roof=blank(clay().loft(10,[{y:.002,r:.385,rz:.345,z:.030,c:GU},{y:.055,r:0,z:.0,c:0x5a0d2c}],{flip:true}));
  /* the inside glows at the edge and goes dark toward the throat */
  const jaw=clay().loft(10,[{y:-.180,r:0,z:.040,c:SK},{y:-.150,r:.265,rz:.238,z:.040,c:SK},{y:-.004,r:.392,rz:.352,z:.030,c:SL},{y:.004,r:.345,rz:.306,z:.030,c:GU,g:.3},{y:-.050,r:.245,rz:.215,z:.030,c:HOT,g:.85},{y:-.085,r:.135,rz:.115,z:-.010,c:0x8f1440,g:.6},{y:-.090,r:0,z:-.03,c:0x2a0716,g:.6}]);
  for(const[a,w,h,f]of[[9,.054,.105],[-9,.054,.105],[29,.062,.155,1],[-29,.062,.155,1],[52,.054,.105],[-52,.054,.105],[75,.046,.080],[-75,.046,.080]])peg(jaw,a,w,-h,-.015,.352,.314,.030,f);
  const tongue=blank(clay().tube(4,[[0,-.085,.040,.080,.30],[0,-.030,.230,.125,.26],[0,-.012,.385,.108,.28],[0,-.100,.440,.078,.30],[0,-.150,.446,0]],[HOT,0xff6f98,0xff8fb0,0xffa6c0,0xffa6c0],{gl:[.6,.35,.25,.25,.25],up:[1,0,0]}));
  /* body: small, low, on four short legs */
  const body=blank(clay().tube(7,[[0,.330,-.480,0],[0,.345,-.390,.150],[0,.330,-.200,.205],[0,.360,.010,.200],[0,.430,.110,.120]],[SK,SK,SK,SL,SL],{up:[0,-1,0]}));
  const mane=blank(clay().loft(12,[{y:.330,r:.355,rz:.330,z:.060,tx:.30,k:(a,i)=>i%2?[.78,.075]:[1.12,-.055],c:(a,i)=>hex(i%2?FD:FL)},{y:.500,r:.205,rz:.195,z:.075,tx:.30,c:FU},{y:.540,r:.120,z:.070,c:FD}],{turn:Math.PI/12}));
  const leg=(s,z)=>blank(clay().loft(4,[{y:-.220,r:0,z:z+.03,x:s*.135,c:FL},{y:-.220,r:.092,rz:.118,z:z+.035,x:s*.135,c:FL},{y:-.120,r:.082,rz:.092,z:z+.01,x:s*.132,c:FD},{y:.100,r:.092,z,x:s*.115,c:SK}]));
  const tail=blank(clay().tube(4,[[0,0,0,.050],[0,.070,-.130,.052],[0,.250,-.205,.042],[0,.420,-.150,.032],[.02,.500,-.085,.105,.42],[.06,.660,-.060,0]],[SK,SK,SK,FD,FU,FL],{gl:[0,0,0,0,.2,.6]}));
  const w={};w.faces=faces;w.tongue=M(tongue);const swing=group(0,.020,-.255,...faces,M(blank(join(hair,ear,upper,roof))));swing.children.forEach(q=>q.position.set(0,-.020,.255));w.top=swing;w.jaw=group(0,0,0,M(blank(jaw)),w.tongue);w.head=group(0,.610,.170,w.top,w.jaw);
  w.tail=group(0,.400,-.420,M(tail));w.up=group(0,0,0,M(body),M(mane),w.head,w.tail);w.fore=group(0,.220,.030,M(join(leg(-1,0),leg(1,0))));w.hind=group(0,.220,-.330,M(join(leg(-1,0),leg(1,0))));w.all=[w.up,w.fore,w.hind];for(const g of w.all){g.scale.setScalar(.88);g.position.multiplyScalar(.88)}w.spot=[.38,.46];return w};
ACT.imp=(w,q)=>{mood(w,q);const{t,k,ph,wind,dash,hit,stun,seed,e}=q,c=Math.cos(ph)*.75*k,s=Math.sin(ph)*k,a=t*2.2+seed,open=wind?.92+Math.sin(t*22)*.05:dash?.70:hit?.05:stun?.10:.015+Math.max(0,Math.sin(a*.9))*.03;
  const lick=w.tongue.scale.z+((wind||dash||stun||q.calm&&Math.sin(t*.5+seed)>-.75?1:.6)-w.tongue.scale.z)*Math.min(1,e*1.2);w.tongue.scale.set(1,lick,lick);w.tongue.visible=lick>.64;lean(w.top,-open,stun?.05:0,Math.min(1,e*1.5));lean(w.jaw,open*.34,0,Math.min(1,e*1.5));
  lean(w.fore,stun?-1.15:dash?-1.2:wind?-.35:c,0,e);lean(w.hind,stun?1.15:dash?1.1:wind?.15:-c,0,e);lean(w.up,stun?.02:dash?-.06:wind?.10:s*.08,s*.04+(stun?.06:Math.sin(a)*.02),e);w.up.position.y+=((stun?-.17:wind?-.05:-Math.abs(Math.sin(a))*.012)-w.up.position.y)*e;
  lean(w.head,stun?-.26:wind?-.02:dash?.02:-.12-s*.08+Math.sin(a*.6)*.03,stun?.16:q.calm?Math.sin(a*.35)*.12:Math.sin(a*.8)*.05,e);lean(w.tail,wind?-.45:dash?.8:stun?1.0:Math.sin(a*.7)*.12,wind?Math.sin(t*24)*.3:Math.sin(t*(q.calm?5:3)+seed)*.34,Math.min(1,e*1.6))};

/* THE CLOWN. It has been smiling this whole time. That face is only a mask, and the thing behind it is looking at you */
DEMON.hexer=(M,S)=>{const TE=0x2a968c,TL=0x55cdbd,TD=0x17595c,NA=0x1a3a4e,NL=0x2f6078,ND=0x0e2130,GO=0xe3ae4e,GL_=0xf8dc94,GD=0x9c6a2c,AQ=0x7df5dc,FA=0x0c1922,CR=0xfff3dc,INK=0x050c12,EY=0xffcb45,RE=0xc4203f;
  const HR=[{y:0,r:.130,rz:.135,z:.085},{y:.065,r:.290,rz:.275,z:.060},{y:.185,r:.398,rz:.360,z:.032},{y:.330,r:.396,rz:.362,z:.008},{y:.455,r:.275,rz:.262,z:-.012},{y:.515,r:0,z:-.012}];
  S(0x9ff7e4,[.05,.30,.31,.97],(p,l)=>{
    const star=(x,y,R,r,rot=0)=>[...Array(8)].map((_,i)=>{const a=i*TAU/8+rot,q=i%2?r:R;return[x+Math.sin(a)*q,y-Math.cos(a)*q]});
    cells(p,l,.80,.515,0,m=>{p.fillStyle=css(FA);p.fillRect(-140,-180,280,200);p.fillStyle=fade(p,0,-70,0,6,[0,TD,0],[1,TD,.55]);p.fillRect(-140,-80,280,100);
      const o={iris:0x9dfbe6,deep:0x1d8d8a,ink:INK,white:0xfff6e2,rx:.80,ry:.94,pup:[0,0],glint:0,line:.13,wing:.14};
      for(const s of SD){const x=s*57,y=-74,a=35,b=33;if(m===1){shutP(p,x,y,a,b,s,AQ);continue}
        const e=m===3?{...o,inn:.06,out:.38,look:[0,.05]}:m===2?{...o,inn:.42,out:.02,arch:.03}:{...o,inn:.13,out:.13,arch:.10};eyeP(p,l,x,y,a,b,s,e);
        /* a star where the pupil should be */
        const Y=y+(m===3?2:1);l.save();l.beginPath();l.rect(x-a*1.2,y-b+2*b*Math.max(e.inn,e.out)*.72,a*2.4,b*2.4);l.clip();fill(l,star(x,Y,m===2?20:25,m===2?5.5:7.5),css(INK));l.restore();disc(l,x-11,Y-13,5.2,'#fff');disc(l,x+11,Y+12,3,css(0xffffff,.8));if(m===3)dropP(p,x+s*27,y+36,4.6)}
      /* the smile. It never goes away, not even when it cries */
      if(m===2){const U=[[-74,-46],[-38,-27],[0,-21],[38,-27],[74,-46]],L=[[74,-46],[40,-4],[0,8],[-40,-4],[-74,-46]];l.fillStyle=css(CR);l.beginPath();[...curve(U),...curve(L)].forEach(([x,y],i)=>i?l.lineTo(x,y):l.moveTo(x,y));l.fill();l.save();l.clip();l.strokeStyle=css(INK);l.lineWidth=2.6;l.beginPath();for(let i=0;i<=12;i++){const x=-72+i*12,k=1-(x/76)**2,mid=-40+k*32;l[i?'lineTo':'moveTo'](x,mid+(i%2?-7:7)*k)}l.stroke();l.restore()}
      else swash(l,m===3?[[-66,-40],[-44,-21],[-22,-16],[0,-11],[22,-16],[44,-21],[66,-40]]:[[-70,-46],[-38,-21],[0,-12],[38,-21],[70,-46]],t=>1.9+3.1*Math.sin(t*Math.PI),css(m===3?0x9bdccd:0xa8fff0))});
    /* tunic: big diamonds in two colors, a gold edge */
    p.save();p.beginPath();p.rect(0,104,512,96);p.clip();p.fillStyle=css(NA);p.fillRect(0,104,512,96);const dw=512/8,dh=33;for(let i=0;i<=8;i++)for(let j=0;j<4;j++){const x=i*dw,y=105+j*dh;fill(p,[[x,y-dh/2],[x+dw/2,y],[x,y+dh/2],[x-dw/2,y]],css(TE))}
    for(let i=0;i<=8;i++)for(let j=0;j<3;j++)disc(p,i*dw+dw/2,105+j*dh,3.6,css(GO),.72);p.restore();line(p,[[0,191],[512,191]],9,css(GO))});
  /* the mask and the hat come in two halves, hinged at the neck */
  const H=HR.map(q=>({...q,v:(.515-q.y)/.515,c:0xffffff})),W=.80;
  const half=(m,s)=>{const o=s<0?shell(16,H,4,8,[0,.5/512,1,96.5/512]):shell(16,H,8,12,[0,.5/512,1,96.5/512]);for(let i=0;i<o.g.length;i++)o.u[i*2]=(m*128+.7+clamp(.5+o.p[i*3]/W)*126.6)/512;return M(o)};
  const rim=[[0,[[.265,.520],[.418,.405],[.432,.292]]],[17,[[.265,.520],[.420,.405],[.436,.352]]],[36,[[.265,.520],[.423,.405],[.440,.352]]],[53,[[.265,.520],[.427,.400],[.446,.262]]],[68,[[.265,.520],[.430,.395],[.458,.235],[.462,.100]]],[86,[[.265,.520],[.432,.390],[.468,.225],[.520,-.060]]],[108,[[.265,.520],[.432,.390],[.462,.215],[.478,.045]]],[132,[[.265,.520],[.430,.390],[.456,.205],[.505,-.075]]],[156,[[.265,.520],[.428,.390],[.450,.205],[.465,.035]]],[180,[[.265,.520],[.426,.390],[.446,.200],[.490,-.070]]]];
  const hat=s=>{const base=s<0?TE:NA,lite=s<0?TL:NL,deep=s<0?TD:ND,
    cap=hood([0,.565,-.030],rim,base,{sz:.92,cz:-.012,side:s,tint:(x,y)=>mixc(mixc(deep,base,smooth(-.08,.18,y)),lite,smooth(.34,.62,y))});
    const horn=clay().tube(5,[[s*.165,.430,-.030,.155],[s*.360,.625,-.050,.145],[s*.575,.630,-.040,.100],[s*.715,.470,-.010,.052],[s*.735,.345,.010,.020]],s<0?[lite,NA,NA,ND,ND]:[lite,TE,TE,TD,TD],{up:[0,0,1]});
    const ball=clay().loft(6,[{y:.195,r:0,x:s*.740,z:.012,c:GD},{y:.265,r:.074,x:s*.740,z:.012,c:GO},{y:.335,r:0,x:s*.740,z:.012,c:GL_}]);return blank(join(cap,horn,ball))};
  /* what is really in there */
  const flame=blank(clay().loft(6,[{y:.00,r:.090,c:0x1b9a8c,g:1},{y:.17,r:.215,c:0x5fe6cb},{y:.38,r:.150,x:.015,c:AQ},{y:.58,r:.070,x:-.035,c:0x5fe6cb},{y:.78,r:0,x:.045,c:0x2fb8a6}]));
  const oval=(r,q,z,c)=>clay().face([...Array(8)].map((_,i)=>{const a=i/8*TAU;return[Math.sin(-a)*r,.215+Math.cos(a)*r*q,z]}),c,{g:1}),eye=blank(join(oval(.138,.92,.205,INK),oval(.120,.92,.212,0xfff0b8),oval(.082,1.05,.219,EY),oval(.062,1.05,.225,RE),oval(.026,1.75,.231,INK)));
  /* a small body, a big collar, two-tone legs and shoes that are far too long */
  const tunic=clay().loft(8,[{y:.300,r:.445,rz:.415,k:(a,i)=>i%2?[.84,.095]:[1.08,-.060],v:.3895,c:0xffffff},{y:.560,r:.285,rz:.265,v:.29},{y:.880,r:.130,v:.207}],{wrap:true,turn:Math.PI});
  const ruff=blank(clay().loft(12,[{y:.800,r:.400,rz:.385,z:.02,k:(a,i)=>i%2?[.76,.050]:[1.10,-.030],c:(a,i)=>hex(i%2?GD:GO)},{y:.915,r:.150,c:GL_}],{turn:Math.PI/12}));
  const ball=(x,y,z,r)=>blank(clay().loft(5,[{y:y-r,r:0,x,z,c:GD},{y,r:r*1.05,x,z,c:GO},{y:y+r,r:0,x,z,c:GL_}]));
  const arm=s=>{const a=s<0?NA:TE,b=s<0?ND:TD,o=clay().tube(5,[[0,0,0,.060],[s*.165,-.130,.060,.090],[s*.270,-.330,.140,.150]],[a,a,b]);o.tube(5,[[s*.252,-.296,.124,.168],[s*.290,-.376,.160,.180]],[GO,GL_]);for(const k of[-1,0,1])o.tube(3,[[s*.275+k*.066,-.345,.150,.040],[s*.300+k*.092,-.530,.225,0]],[TL,AQ],{gl:[.1,.8]});return blank(o)};
  const leg=s=>{const a=s<0?TE:NA,b=s<0?ND:TD;return blank(clay().loft(5,[{y:-.200,r:.070,z:0,c:b},{y:-.080,r:.110,c:a},{y:.110,r:.095,c:a}]).tube(5,[[0,-.215,-.085,.050],[0,-.215,.045,.098,1.15],[0,-.225,.200,.074,1.1],[0,-.170,.315,.042],[0,-.085,.300,0]],[s<0?NA:TE,s<0?NA:TE,s<0?NL:TL,GO,GL_],{up:[0,1,0]}))};
  const w={};w.halves=SD.map(s=>{const f=[0,1,2,3].map(m=>half(m,s)),g=group(0,.020,.010,...f,M(hat(s)));g.children.forEach(q=>q.position.set(0,-.020,-.010));g.f=f;return g});w.faces=[0,1,2,3].map(m=>({set visible(v){for(const h of w.halves)h.f[m].visible=v}}));
  w.flame=group(0,.02,0,M(flame),M(eye));w.head=group(0,.880,.020,...w.halves,w.flame);w.arms=SD.map(s=>group(s*.125,.800,.020,M(arm(s))));w.up=group(0,0,0,M(tunic),M(ruff),M(join(ball(0,.225,.440,.055),ball(-.475,.225,0,.055),ball(.475,.225,0,.055))),w.head,...w.arms);w.legs=SD.map(s=>group(s*.135,.315,.010,M(leg(s))));w.all=[w.up,...w.legs];w.spot=[.52,.50];return w};
ACT.hexer=(w,q)=>{mood(w,q);const{t,k,ph,wind,dash,hit,stun,seed,e}=q,a=t*1.5+seed,s0=Math.sin(ph)*k,open=wind?1.02+Math.sin(t*17)*.03:hit?.92:0;
  /* it tips its head like a puppet: hold, snap, hold */
  const tip=Math.tanh(5*Math.sin(a*.55))*.13;w.halves.forEach((h,i)=>lean(h,open*-.14,(i?-1:1)*open,Math.min(1,e*1.3)));const o=clamp(Math.abs(w.halves[1].rotation.z)/1.0);w.flame.visible=o>.04;w.flame.scale.set((.35+.65*o)*(1+Math.sin(t*13)*.05),(.25+.75*o)*(1+Math.sin(t*11)*.06),.35+.65*o);w.flame.rotation.z=Math.sin(t*6)*.05;
  lean(w.up,stun?.08:hit||dash?.24:wind?-.10:.03*k,stun?.06:Math.sin(a)*.035,e);w.up.position.y+=((stun?-.10:wind?-.02:-Math.abs(Math.sin(a))*.016)-w.up.position.y)*e;lean(w.head,stun?-.42:wind?-.10:hit?-.16:-.14,stun?.14:wind||hit?0:tip,Math.min(1,e*1.6));
  w.legs.forEach((l,i)=>lean(l,stun?-.62:(i?1:-1)*s0*.85,stun?(i?.42:-.42):0,e));w.arms.forEach((r,i)=>{const s=i?1:-1;lean(r,stun?.10:hit?-1.2:wind?-.45:Math.sin(a+i*2)*.10+k*.3,stun?-s*.10:wind?s*(1.15+Math.sin(t*11+i)*.06):hit?s*.30:s*(.10+Math.sin(a*.9+i)*.07),e)})};
const oval=(a,b=a,n=10,x=0,y=0,t=0)=>[...Array(n)].map((_,i)=>{const q=(i+.5)/n*TAU+t;return[x+Math.cos(q)*a,y+Math.sin(q)*b]});
/* a double sheet with a front and a back color. rows of [y, [x,z] at the spine, [x,z] at the edge], bowed out by `bow` */
const wing=(rows,n,cf,cb,th=.022,bow=1.5)=>{const o=clay(),at=(r,t,f)=>{const[y,a,b]=r;return[lerp(a[0],b[0],t),y,lerp(a[1],b[1],Math.pow(t,bow))+f]};
  for(let j=0;j<rows.length-1;j++)for(let i=0;i<n;i++){const t0=i/n,t1=(i+1)/n,q=f=>[at(rows[j],t0,f),at(rows[j],t1,t1>.99?0:f),at(rows[j+1],t1,t1>.99?0:f),at(rows[j+1],t0,f)],C=(c,t)=>typeof c==='function'?c(t):hex(c),A=q(th),B=q(-th),ca=[C(cf,t0),C(cf,t1),C(cf,t1),C(cf,t0)],cbk=[C(cb,t0),C(cb,t1),C(cb,t1),C(cb,t0)];
    const flip=rows[0][2][0]*(rows[0][0]>rows[1][0]?1:-1)>0;o.face(flip?[...A].reverse():A,flip?[...ca].reverse():ca);o.face(flip?B:[...B].reverse(),flip?cbk:[...cbk].reverse())}
  /* smooth each side by itself */
  const m=new Map(),key=i=>[0,1,2].map(j=>o.p[i*3+j].toFixed(3)).join()+(o.n[i*3+2]>0?'f':'b');for(let i=0;i<o.g.length;i++){const k=key(i),v=m.get(k)||m.set(k,[0,0,0]).get(k);for(let j=0;j<3;j++)v[j]+=o.n[i*3+j]}for(let i=0;i<o.g.length;i++){const v=m.get(key(i)),L=Math.hypot(...v)||1;for(let j=0;j<3;j++)o.n[i*3+j]=v[j]/L}return blank(o)};
/* THE SNAKE. One long smooth line that ends in a sly face. The hood opens when it means it */
DEMON.snake=(M,S)=>{const V=0x5a3d92,VL=0x8a69c4,VD=0x3a2466,G=0xa9d94a,GD=0x4f7d22,BE=0xf0dfd0,INK=0x1d1030,TO=0xd8304e;
  const HR=[{y:0,r:.10,rz:.115,z:.085},{y:.060,r:.232,rz:.225,z:.070},{y:.165,r:.318,rz:.290,z:.035},{y:.300,r:.312,rz:.290,z:.005},{y:.420,r:.205,rz:.200,z:-.02},{y:.475,r:0,z:-.03}];
  S(0xd8ffb0,[.16,.09,.28,.95],(p,l)=>{cells(p,l,.64,.475,0,m=>{p.fillStyle=css(VL);p.fillRect(-120,-170,240,190);p.fillStyle=fade(p,0,-150,0,-95,[0,V,1],[1,V,0]);p.fillRect(-120,-170,240,90);p.fillStyle=css(BE);p.beginPath();p.moveTo(-70,8);p.quadraticCurveTo(-58,-30,-22,-27);p.quadraticCurveTo(0,-36,22,-27);p.quadraticCurveTo(58,-30,70,8);p.fill();
      const o={iris:0xd6f56a,deep:0x5fa52a,ink:INK,rx:.62,ry:.94,pup:[.10,.46],line:.13,wing:.34};
      for(const s of SD){const x=s*47,y=-58,a=28,b=23.5;if(m===1)shutP(p,x,y,a,b,s,INK);else if(m===3){eyeP(p,l,x,y,a,b,s,{...o,pup:[.26,.46],inn:.10,out:.42,look:[0,.04]});dropP(p,x+s*20,y+29,3.4)}else eyeP(p,l,x,y,a,b,s,m===2?{...o,inn:.50,out:.06,pup:[.07,.50],arch:.02}:{...o,inn:.42,out:.34,arch:.05,low:.10});p.fillStyle=css(INK);p.beginPath();p.ellipse(s*7,-30,1.6,1.1,0,0,TAU);p.fill()}
      if(m===2){p.fillStyle=css(INK);p.beginPath();p.moveTo(-26,-19);p.quadraticCurveTo(0,-14,26,-19);p.quadraticCurveTo(14,4,0,4);p.quadraticCurveTo(-14,4,-26,-19);p.fill();for(const s of SD)fangP(p,s*15,-17.5,3,11)}else if(m===3)lineP(p,[[-10,-13],[0,-17],[10,-13]],1.5,INK);else lineP(p,[[-22,-20],[-10,-14.5],[0,-16.5],[10,-14.5],[24,-22]],1.5,INK)});
    /* belly plates down the front */
    p.fillStyle=css(BE);p.beginPath();p.moveTo(222,105);p.lineTo(290,105);p.bezierCurveTo(302,140,304,180,298,214);p.lineTo(214,214);p.bezierCurveTo(208,180,210,140,222,105);p.fill();p.strokeStyle=css(0xc7a7b4);p.lineWidth=2.4;for(let y=119;y<214;y+=13){p.beginPath();p.moveTo(205,y);p.quadraticCurveTo(256,y+7,307,y);p.stroke()}});
  const{faces,back}=headOf(M,HR,16,4,12,.475,0,.64,V);
  const horn=clay();for(const s of SD)horn.tube(5,[[s*.165,.385,.080,.062],[s*.245,.480,.045,.054],[s*.300,.585,-.030,.036],[s*.290,.690,-.120,0]],[VD,VD,GD,G]);
  const tw=clay().loft(10,[{y:.200,r:.215,v:240/512,c:V},{y:.345,r:.160,v:214/512},{y:.520,r:.152,z:.030,v:188/512},{y:.700,r:.128,z:.035,v:160/512},{y:.880,r:.112,z:.012,v:134/512,c:V},{y:1.075,r:.092,z:-.005,v:106/512}],{wrap:true,turn:Math.PI});for(let i=0;i<tw.g.length;i++){const L=Math.hypot(tw.n[i*3],tw.n[i*3+2])||1;tw.n[i*3]/=L;tw.n[i*3+1]=0;tw.n[i*3+2]/=L}
  const th=[[.640,-55,.235,0],[.585,-28,.110,.055],[.500,0,.088,.084],[.430,32,.105,.106],[.385,66,.118,.120],[.350,102,.124,.130],[.335,140,.128,.136],[.325,180,.130,.140],[.320,222,.134,.145],[.310,264,.142,.150],[.300,306,.158,.152],[.275,348,.200,.152],[.225,390,.262,.150],[.155,432,.325,.148],[.060,470,.390,.146]];
  const coil=limbOf(7,th.map(([R,d,y,r])=>[Math.sin(d*Math.PI/180)*R,y,Math.cos(d*Math.PI/180)*R*.94,r]),th.map((_,i)=>i<1?G:i<3?mixc(G,V,i/3):i%4===1?VL:V),{up:[0,1,0]});
  const cape=s=>{const f=t=>mixc(VD,G,smooth(.30,.95,t)),q=wing([[1.320,[s*.10,-.16],[s*.235,-.10]],[1.180,[s*.05,-.14],[s*.440,.000]],[1.010,[s*.03,-.12],[s*.475,.055]],[.850,[s*.03,-.11],[s*.345,.050]],[.690,[s*.02,-.11],[s*.085,-.02]]],2,f,V);const e=surf(s*.300,1.040,-.008,s*-.34,0);flat(q,e,.026,INK,oval(.080,.094,9));flat(q,e,.032,BE,oval(.060,.074,9));flat(q,e,.038,INK,[[0,.062],[-.015,0],[0,-.062],[.015,0]]);for(let i=0;i<q.g.length;i++)q.p[i*3+1]-=1.0;return blank(q)};
  const arm=s=>limbOf(5,[[0,0,0,.044],[s*.090,-.105,.030,.040],[s*.075,-.205,.120,.044],[s*.020,-.225,.205,.052],[-s*.005,-.215,.245,0]],[V,V,VL,VL,VL]);
  const tong=clay();for(const f of[0,1]){const q=[[-.013,.060,.318],[.013,.060,.318],[.012,.030,.400],[-.012,.030,.400]],a=[[-.012,.030,.400],[0,.030,.400],[-.034,.006,.462]],b=[[0,.030,.400],[.012,.030,.400],[.034,.006,.462]];for(const z of[q,a,b])tong.face(f?[...z].reverse():z,TO)}
  const w={};w.faces=faces;w.tong=group(0,0,0,M(blank(tong)));w.head=group(0,1.055,.0,...faces,M(blank(join(back,horn))),w.tong);w.cape=SD.map(s=>group(0,1.0,-.01,M(cape(s))));w.arms=SD.map(s=>group(s*.100,.905,.035,M(arm(s))));
  const LN=12,mid=u=>Math.sin(u*TAU*1.75)*.17*Math.sin(Math.min(1,u*4)*Math.PI/2)*Math.sin(Math.min(1,(1-u)*5)*Math.PI/2),fat=u=>lerp(.150,.098,u)+.022*Math.sin(u*Math.PI),up_=u=>.34*(1-smooth(0,.09,u));
  const long=limbOf(5,[...Array(LN+2)].map((_,i)=>{const u=i<2?i*.035:(i-1)/LN;return[mid(u),u-(i?0:.01),up_(u),fat(u)]}),[...Array(LN+2)].map((_,i)=>i%2?V:mixc(V,VL,.75)),{up:[0,0,1]});
  for(let i=0;i<long.g.length;i++){const L=Math.hypot(long.n[i*3],long.n[i*3+2])||1;long.n[i*3]/=L;long.n[i*3+1]=0;long.n[i*3+2]/=L}
  /* lime marks down its back */
  for(let i=0;i<6;i++){const u=.13+i*.145,z=u=>-fat(u)*.99-.022,q=[[mid(u)-.055,u,z(u)],[mid(u+.036),u+.036,z(u+.036)],[mid(u)+.055,u,z(u)],[mid(u-.036),u-.036,z(u-.036)]];long.face(q,G,{g:.3})}
  blank(long);
  w.neck=group(0,0,0,M(tw));w.long=group(0,.42,0,M(long));w.long.visible=false;w.x=w.ext=0;w.rise=group(0,.42,0,group(0,-.42,0,w.neck,w.long,w.head,...w.cape,...w.arms));w.coil=group(0,0,0,M(coil));w.up=group(0,0,0,w.coil,w.rise);w.all=[w.up];w.spot=[.58,.56];return w};

ACT.snake=(w,q)=>{mood(w,q);const{t,k,ph,wind,dash,hit,stun,seed,e,dt}=q,a=t*1.3+seed,go=dash||hit,B=Math.sin(ph)*k;
  /* the strike: the coil stays where it is and the neck shoots out flat over the ground, w.ext metres, then pulls itself back in */
  if(stun)w.ext=0;if(w.ext)w.top=w.ext;w.x=w.ext?Math.min(w.ext,w.x+w.ext*dt*10):Math.max(0,w.x-(w.top||0)*dt*(2.2+4*w.x/(w.top||1)));const far=smooth(.1,1.3,Math.max(w.x,w.ext)),flat_=Math.acos(Math.min(1,.36/(.635+w.x)));
  lean(w.rise,lerp(go?.66:wind?-.40:stun?.30:.10*k+Math.sin(a)*.035,flat_,far),(stun?.22:Math.sin(a*.8)*.06+B*.10)*(1-far),w.ext?1-(1-e)**4:e);
  if(far>.02)w.head.rotation.set(-w.rise.rotation.x*far-.12,0,0);else lean(w.head,go?-.62:wind?.10:stun?-.56:-.16-.08*k-Math.sin(a)*.03,stun?.16:-Math.sin(a*.8)*.08,e);
  w.neck.visible=w.x<.25;w.long.visible=!w.neck.visible;w.long.scale.y=.66+w.x;w.head.position.y=1.055+w.x;
  /* the hood opens when it means it */
  w.cape.forEach((r,i)=>{const s=i?1:-1,o=stun?.95:wind||go?-.10:.62+Math.sin(a)*.05,z=wind||go?1.16:1;r.position.y=1+w.x;r.rotation.y+=(s*o-r.rotation.y)*e;r.scale.x+=(z-r.scale.x)*e;r.scale.y=r.scale.x});
  w.arms.forEach((r,i)=>{const s=i?1:-1;r.position.y=.905+w.x;lean(r,wind?-.5:0,wind?s*.8:stun?-s*.05:Math.sin(a+i)*.05,e)});
  w.coil.rotation.y+=((wind?-.22:go?.16:Math.sin(ph*.5)*k*.20)-w.coil.rotation.y)*e;w.coil.scale.z+=((go?1.10:wind?.93:1)-w.coil.scale.z)*e;w.tong.visible=!stun&&!!(wind||Math.sin(t*2.3+seed)>-.2);w.tong.scale.z=1+Math.sin(t*22)*.02};

/* THE SPIDER. A big round silk-spinner on six puffed legs, with her web around her waist and over her behind */
DEMON.spider=(M,S)=>{const INK=0x231527,HR0=0x34203e,HL=0x5d3a68,FU=0x66436f,FL=0x9a6f9f,WD=0x7a1a3b,WI=0x8c1f43,WL=0xb8335a,BO=0xf3e2c8,FA=0x311b39,FB=0x4d2c55,R=0xff6d9b,RD=0xb51653;
  const HR=[{y:0,r:.085,rz:.095,z:.095},{y:.060,r:.215,rz:.205,z:.065},{y:.165,r:.308,rz:.283,z:.035},{y:.300,r:.326,rz:.300,z:.012},{y:.430,r:.235,rz:.225,z:-.01},{y:.490,r:0,z:-.01}];
  S(0xffc2d2,[.20,.05,.14,.92],(p,l)=>{cells(p,l,.66,.49,0,m=>{p.fillStyle=css(FA);p.fillRect(-120,-170,240,190);p.fillStyle=fade(p,0,-56,0,2,[0,FB,0],[1,FB,.95]);p.fillRect(-120,-60,240,80);
      const o={iris:R,deep:RD,ink:INK,white:0xfff1ee,rx:.66,ry:.90,pup:[.19,.32],line:.12,wing:.26};
      for(const s of SD){const x=s*48,y=-56,a=32,b=29;if(m===1)shutP(p,x,y,a,b,s,0xd98aa6);else if(m===3){eyeP(p,l,x,y,a,b,s,{...o,inn:.12,out:.42,look:[0,.05]});dropP(p,x+s*20,y+34,3.4)}else eyeP(p,l,x,y,a,b,s,m===2?{...o,inn:.50,out:.08,ry:.62,rx:.44,pup:[.16,.40],arch:.02}:{...o,inn:.22,out:.12,arch:.08})}
      if(m===2){lineP(p,[[-11,-15],[0,-11.5],[11,-15]],1.7,0xd98aa6);for(const s of SD)fangP(p,s*6,-13.5,2.6,8.5,BO)}else if(m===3)lineP(p,[[-6,-11],[0,-14],[6,-11]],1.5,0xd98aa6);else{lineP(p,[[-7,-14.5],[-3,-12],[0,-13.6],[3,-12],[7,-14.5]],1.5,0xd98aa6);for(const s of SD)fangP(p,s*3.6,-12.6,1.6,4.8,BO)}
      /* short fur grows in from the cheeks */
      p.fillStyle=css(FU);for(const s of SD){p.beginPath();[[130,-170],[98,-120],[89,-86],[94,-66],[82,-48],[89,-36],[72,-20],[77,-9],[52,5],[130,20]].forEach(([x,y],i)=>i?p.lineTo(s*x,y):p.moveTo(s*x,y));p.fill()}});
    /* the web: spokes, and threads that sag between them */
    p.fillStyle=css(WI);p.fillRect(0,105,512,64);p.strokeStyle=css(BO);p.lineWidth=2.2;for(let i=0;i<=6;i++){const x=i/6*512;p.beginPath();p.moveTo(x,105);p.lineTo(x,169);p.stroke();if(i<6)for(const[y,d]of[[122,5],[138,8],[153,10]]){p.beginPath();p.moveTo(x,y);p.quadraticCurveTo(x+42.7,y-d*1.6,x+85.3,y);p.stroke()}}p.fillStyle=css(BO);p.fillRect(0,165,512,4)});
  const{faces}=headOf(M,HR,16,4,12,.49,0,.66,HR0);
  /* fur, not hair: a cap that comes to a point on top and on the brow, and flicks out all round. Under it her head is dark */
  const fur=hood([0,.655,-.02],[[0,[[.185,.555],[.345,.430],[.366,.282]]],[17,[[.185,.555],[.350,.430],[.368,.352]]],[36,[[.185,.555],[.356,.428],[.380,.380]]],[53,[[.185,.555],[.363,.420],[.390,.318]]],[73,[[.185,.555],[.369,.408],[.414,.288],[.535,.215]]],[94,[[.185,.555],[.367,.402],[.402,.268]]],[121,[[.185,.555],[.364,.400],[.402,.270],[.500,.165]]],[148,[[.185,.555],[.360,.400],[.394,.265]]],[180,[[.185,.555],[.358,.400],[.396,.262],[.480,.140]]]],FU,{cz:-.015,tint:(x,y,z)=>mixc(mixc(FU,FL,smooth(.26,.58,y)*.95),WL,smooth(.415,.52,Math.hypot(x,z))*.9)});
  const nape=clay().loft(8,[{y:.015,r:.170,z:.020,c:INK},{y:.140,r:.292,rz:.275,z:.022,c:HR0},{y:.330,r:.312,rz:.290,z:.0,c:HL}]);
  /* broad horns, like petals with a dipped tip, and four more little eyes */
  const orn=clay();for(const s of SD){orn.tube(5,[[s*.150,.440,.02,.064,.6],[s*.212,.565,.015,.118,.52],[s*.280,.700,.0,.132,.46],[s*.332,.810,-.01,.100,.46]],[HR0,WD,WI,WL],{up:[1,0,0]});orn.tube(5,[[s*.332,.810,-.01,.102,.47],[s*.364,.900,-.012,.060,.47],[s*.382,.985,-.012,0]],[BO,BO,BO],{up:[1,0,0]});
    for(const[a,y,r]of[[.17,.428,.030],[.50,.402,.024]])flat(orn,surf(Math.sin(s*a)*.368,y,Math.cos(a)*.346-.012,s*a,.42),.006,INK,oval(r*1.4,undefined,6)),flat(orn,surf(Math.sin(s*a)*.368,y,Math.cos(a)*.346-.012,s*a,.42),.012,R,oval(r,undefined,6),.9)}
  const bod=blank(clay().loft(8,[{y:.690,r:.078,c:INK},{y:.850,r:.128,rz:.108,c:INK},{y:.960,r:.102,rz:.09,c:HR0},{y:1.050,r:.062,c:HR0}]).loft(12,[{y:1.055,r:.075,c:BO},{y:.985,r:.190,k:(a,i)=>i%2?[1.22,-.034]:[.84,.022],c:BO}],{flip:true}));
  const lace=(rings,turn)=>{const q=clay().loft(12,rings,{wrap:true,turn,flip:true});for(let i=0;i<q.g.length;i++)q.u[i*2]*=.999;return q};
  const web=lace([{y:.790,r:.085,v:105.5/512,c:WI},{y:.735,r:.245,k:(a,i)=>i%2?.95:1.02,v:138/512},{y:.640,r:.345,k:(a,i)=>i%2?[.90,.045]:[1.06,-.030],v:168.5/512}],Math.PI/6);
  /* the big round behind, with a cap of web over the end of it. Built pointing up, then tipped back */
  const ball=(a,r,o)=>({y:Math.cos(a)*r,r:Math.sin(a)*r,...o}),tipped=new THREE.Matrix4().compose(new THREE.Vector3(0,.050,-.430),new THREE.Quaternion().setFromEuler(new THREE.Euler(-1.02,0,0)),new THREE.Vector3(1,1,1));
  const belly=clay().add(blank(clay().loft(12,[ball(3.14159,.530,{c:INK}),ball(2.50,.530,{c:INK}),ball(1.95,.530,{c:HR0}),ball(1.42,.530,{c:HL}),ball(1.02,.523,{c:HR0})]).loft(5,[ball(.12,.546,{c:WL}),{y:.592,r:.038,c:BO},{y:.650,r:0,c:BO}])),tipped)
    .add(lace([ball(.05,.552,{v:105.5/512,c:0xffffff}),ball(.48,.552,{v:122/512}),ball(.90,.549,{v:145/512}),ball(1.25,.553,{k:(a,i)=>i%2?[.97,.060]:[1.02,-.035],v:168.5/512})],Math.PI/12),tipped);
  /* a leg: a round puff at the hip, then down to a point */
  const leg=L=>join(limbOf(6,[[0,0,0,.050],[0,.040,.145*L,.146],[0,-.010,.275*L,.176],[0,-.158,.372*L,.100]],[INK,WD,WL,WI]),limbOf(4,[[0,-.120,.352*L,.090],[0,-.360,.445*L,.060],[0,-.640,.500*L,0]],[INK,INK,BO]));
  const arm=s=>limbOf(5,[[0,0,0,.043],[s*.085,-.120,.015,.036],[s*.128,-.210,.052,.076],[s*.142,-.310,.098,.080],[s*.126,-.405,.142,0]],[INK,INK,FU,FL,BO]);
  const w={};w.faces=faces;w.head=group(0,1.030,.01,...faces,M(blank(join(nape,fur,orn))));w.arms=SD.map(s=>group(s*.112,.945,.01,M(arm(s))));w.rump=group(0,.755,-.120,M(belly));w.up=group(0,0,0,M(join(bod,web)),w.head,...w.arms,w.rump);
  w.yaw=[30,80,128,232,280,330].map(d=>d*Math.PI/180);w.ribs=w.yaw.map((a,i)=>{const g=group(Math.sin(a)*.115,.640,Math.cos(a)*.115,M(leg(i===2||i===3?1.12:1)));g.rotation.order='YXZ';g.rotation.y=a;return g});w.all=[w.up,...w.ribs];w.spot=[.78,.78];return w};

ACT.spider=(w,q)=>{mood(w,q);const{t,k,ph,wind,dash,hit,stun,seed,e}=q,a=t*1.5+seed,up=wind||hit;lean(w.up,hit?.20:dash?.34:wind?-.16:0,stun?.05:Math.sin(a*.7)*.025,e);w.up.position.y+=((stun?-.30:wind?.05:-Math.abs(Math.sin(a))*.014)-w.up.position.y)*e;lean(w.head,stun?-.34:wind?-.08:hit||dash?-.30:-.16+Math.sin(a*.8)*.03,stun?.10:Math.sin(a*.6)*.05,e);
  /* her behind sways as she walks, and lifts before she jumps */
  lean(w.rump,stun?.10:wind?.26:hit||dash?-.12:Math.sin(a*1.1)*.035,0,e*.8,Math.sin(ph)*k*.16+(wind?Math.sin(t*16)*.05:0));
  /* six legs to stand on. The middle pair lifts before she strikes, and in the air they all fold back */
  w.ribs.forEach((r,i)=>{const front=i===1||i===4,s=Math.sin(ph+i*2.1)*k,yaw=w.yaw[i]+(front&&up?(i>2?.34:-.34):0);r.rotation.y+=(yaw-r.rotation.y)*e;r.rotation.x+=((stun?-.36:dash?.42:wind&&front?-.98+Math.sin(t*18+i)*.05:hit&&front?-.35:s*.20)-r.rotation.x)*e;r.position.y+=((stun?.40:.640)-r.position.y)*e});w.arms.forEach((r,i)=>{const s=i?1:-1;lean(r,wind?-.9:hit?-1.3:dash?.7:-.12,stun?s*.05:wind?s*.9:s*(.10+Math.sin(a+i)*.05),e)})};
/* KNIVES. Everything about it is folded away. Mind the sleeves */
DEMON.knife=(M,S)=>{const ST=0xa3accc,SL=0xdfe5f5,SD_=0x6b7398,INK=0x2a1d3a,IL=0x4b3763,CR=0xc4264a,CD=0x7a1532,SK=0x9c3450,SKD=0x64193a;
  const HR=[{y:0,r:.080,rz:.095,z:.100},{y:.060,r:.205,rz:.200,z:.070},{y:.165,r:.300,rz:.278,z:.035},{y:.300,r:.318,rz:.292,z:.010},{y:.425,r:.228,rz:.218,z:-.01},{y:.480,r:0,z:-.01}];
  S(0xffd0dc,[.55,.08,.18,.95],(p,l)=>cells(p,l,.65,.48,0,m=>{p.fillStyle=css(SK);p.fillRect(-120,-170,240,190);p.fillStyle=fade(p,0,-112,0,-80,[0,SKD,.95],[1,SKD,0]);p.fillRect(-120,-170,240,100);
      const o={iris:0xc9d6f6,deep:0x5b6da6,ink:0x1c1228,rx:.56,ry:.92,pup:[.10,.42],line:.15,wing:.42};
      for(const s of SD){const x=s*45,y=-51,a=28,b=21.5;if(m===1)shutP(p,x,y,a,b,s,0x1c1228);else if(m===3){eyeP(p,l,x,y,a,b,s,{...o,pup:[.20,.40],inn:.08,out:.44,look:[0,.06]});dropP(p,x+s*20,y+27,3.3)}else eyeP(p,l,x,y,a,b,s,m===2?{...o,inn:.60,out:.10,arch:.0,rx:.42}:{...o,inn:.50,out:.26,arch:.02,low:.06})}
      /* a thin red cut under one eye */
      lineP(p,[[50,-23],[62,-17]],2,0xf2c3c8);
      if(m===2){lineP(p,[[-13,-15],[0,-12],[13,-17]],1.8,0x1c1228);fangP(p,8,-14.5,2.4,6.5)}else if(m===3)lineP(p,[[-6,-11],[0,-14.5],[6,-11]],1.6,0x1c1228);else lineP(p,[[-7,-13],[0,-12.6],[8,-15.4]],1.6,0x1c1228)}));
  const{faces,back}=headOf(M,HR,16,4,12,.48,0,.65,ST);
  /* steel hair with one long blade of a lock on each side, and a fringe cut in a single slanted slash */
  const hair=hood([0,.550,-.03],[[0,[[.20,.515],[.335,.400],[.343,.282]]],[20,[[.20,.515],[.337,.400],[.348,.276]]],[40,[[.20,.515],[.341,.400],[.356,.270]]],[54,[[.20,.515],[.348,.390],[.380,.240],[.376,.180]]],[66,[[.20,.515],[.350,.390],[.394,.230],[.412,.040],[.396,-.160]]],[82,[[.20,.515],[.352,.390],[.394,.230],[.402,.060],[.392,.010]]],[108,[[.20,.515],[.352,.390],[.388,.220],[.394,.060],[.388,.002]]],[144,[[.20,.515],[.350,.390],[.380,.220],[.384,.060],[.380,.000]]],[180,[[.20,.515],[.350,.390],[.378,.220],[.382,.060],[.378,-.002]]]],ST,{cz:-.015,tint:(x,y)=>mixc(mixc(SD_,ST,smooth(-.12,.18,y)),SL,smooth(.34,.54,y))});
  for(let i=0;i<hair.g.length;i++){const x=hair.p[i*3],y=hair.p[i*3+1],z=hair.p[i*3+2];if(z>.2&&y>.25&&y<.30&&Math.abs(x)<.25)hair.p[i*3+1]=.306+x*.235}
  /* two blades for horns: flat, sharp, with a bright edge and a red band where they are set in */
  const knife=(s,h,w,y0=0,o=clay())=>{const A=0x8590bb,B=0xeef2fd,t=.026,L=[[-w,y0],[-w*1.02,y0+(h-y0)*.60]],Q=[[w*.72,y0],[w*.80,y0+(h-y0)*.52]],C=[[-w*.10,y0],[-w*.06,y0+(h-y0)*.56]],T=[w*.30,h],side=(E,c,z)=>{const m=([x,y],d=0)=>[x*s,y,d],q=[m(E[0]),m(E[1]),m(C[1],z),m(C[0],z)],e=[m(E[1]),m(T),m(C[1],z)],f=(E===L?1:-1)*s*Math.sign(z)>0;o.face(f?[...q].reverse():q,c).face(f?[...e].reverse():e,c)};
    side(L,B,t);side(Q,A,t);side(L,B,-t);side(Q,A,-t);return o},top=clay();
  for(const s of SD){const m=new THREE.Matrix4().compose(new THREE.Vector3(s*.165,.430,.0),new THREE.Quaternion().setFromEuler(new THREE.Euler(.06,0,-s*.40)),new THREE.Vector3(1,1,1));top.add(knife(s,.480,.080),m).add(clay().loft(4,[{y:.055,r:.105,rz:.060,c:CD},{y:.125,r:.100,rz:.056,c:CR},{y:.125,r:0}],{turn:Math.PI/4}),m)}
  const bod=blank(clay().loft(8,[{y:.530,r:.084,c:INK},{y:.870,r:.128,rz:.105,c:INK},{y:.980,r:.100,rz:.088,c:IL},{y:1.060,r:.060,c:SKD}]).loft(8,[{y:.640,r:.105,c:CD},{y:.660,r:.124,c:CR},{y:.755,r:.117,c:CR}]).loft(7,[{y:.980,r:.115,c:CR},{y:1.050,r:.137,c:CR},{y:1.085,r:.085,c:CD}]));
  const tail=s=>limbOf(4,[[0,0,0,.040,.5],[s*.075,-.110,-.075,.062,.35],[s*.120,-.290,-.110,.066,.35],[s*.175,-.480,-.090,0]],[CD,CR,CR,CR],{up:[1,0,0]});
  /* big folded trousers that come down to knife points */
  const leg=s=>blank(clay().loft(4,[{y:-.500,r:0,z:.030,c:SL},{y:-.340,r:.052,z:.012,c:ST},{y:-.330,r:.050,z:.01,c:SD_}]).loft(8,[{y:-.345,r:.060,c:CR},{y:-.345,r:.102,c:CR},{y:-.300,r:.106,c:CR},{y:-.300,r:.116,cut:1,c:INK},{y:-.165,r:.190,x:s*.030,c:INK},{y:-.005,r:.165,x:s*.015,c:IL},{y:.090,r:0,c:INK}]));
  const slv=s=>blank(clay().loft(8,[{y:-.400,r:.150,rz:.125,x:s*.03,c:CR},{y:-.360,r:.144,rz:.120,x:s*.03,c:CR},{y:-.360,r:.144,rz:.120,x:s*.03,cut:1,c:INK},{y:-.180,r:.092,rz:.080,x:s*.012,c:INK},{y:.020,r:.055,c:IL}]));
  const edge=s=>blank(clay().add(knife(s,.560,.080,.130),new THREE.Matrix4().makeRotationX(Math.PI)));
  const w={};w.faces=faces;w.head=group(0,1.035,.01,...faces,M(blank(join(hair,top))));w.blades=SD.map(s=>group(s*.026,-.02,0,M(edge(s))));w.arms=SD.map((s,i)=>group(s*.120,.955,.01,M(slv(s)),w.blades[i]));w.tails=SD.map(s=>group(s*.05,.700,-.095,M(tail(s))));
  w.up=group(0,0,0,M(bod),w.head,...w.arms,...w.tails);w.legs=SD.map(s=>group(s*.120,.500,.0,M(leg(s))));w.all=[w.up,...w.legs];w.spot=[.42,.38];return w};

ACT.knife=(w,q)=>{mood(w,q);const{t,k,ph,wind,dash,hit,stun,seed,e}=q,a=t*1.5+seed,s0=Math.sin(ph)*k,at=wind||hit||dash;lean(w.up,dash?.52:hit?.36:wind?-.10:stun?.10:.05*k,stun?.10:Math.sin(a*.7)*.025,e);w.up.position.y+=((stun?-.24:dash?-.10:wind?-.06:-Math.abs(Math.sin(a))*.010)-w.up.position.y)*e;w.legs.forEach((l,i)=>{const s=i?1:-1;lean(l,stun?-1.15:dash?(i?-.95:.95):wind?(i?-.34:.34):(i?1:-1)*s0*.7,stun?s*.12:s*.04,e);l.position.y+=((stun?.26:.500)-l.position.y)*e});
  /* nothing in its hands, until there is */
  lean(w.head,stun?-.44:dash?-.44:wind?-.14:hit?-.30:-.18+Math.sin(a*.8)*.03,stun?-.10:Math.sin(a*.6)*.05,e);w.blades.forEach(b=>{b.position.y+=((stun?.02:at?-.300:.020)-b.position.y)*e});w.arms.forEach((r,i)=>{const s=i?1:-1;lean(r,dash?(i?-1.55:.85):hit?-1.45:wind?(i?-.55:-1.05):stun?.12:-.06,wind?s*(i?1.45:.55):hit?-s*.35:dash?s*.30:stun?s*.06:s*(.30+Math.sin(a+i)*.04),e)});w.tails.forEach((r,i)=>lean(r,-.10-k*.5-(dash?.9:0)+Math.sin(a*1.3+i)*.10,Math.sin(a+i*2)*.08,e))};
/* LIGHTNING. A sheep made of storm cloud, with a short temper. When its wool stands on end, move */
/* THE ANGEL. It has six wings, wheels full of eyes, and it never looks away. What people are afraid of is being watched.
   Two wings hide its face, two carry it, two are wrapped around it like a robe. Its halo is its horns */
{const HOLY={W:0xfff4de,W1:0xf0dab4,W2:0xd6b184,G:0xf3b843,GL:0xffdf8a,GD:0xb06a24,V:0x7a1f45,V1:0xa83a58,VD:0x3a0d28,FA:0x3b1029,IR:0xffc23a,ID:0xe0562a,EW:0xfff8e6,INK:0x1c0612,lin:[.50,.11,.26,.97],light:0xffd9a0};
const FALLEN={W:0x55405f,W1:0x3d2b49,W2:0x2a1b36,G:0xf0843a,GL:0xffc26a,GD:0x8c3322,V:0x8a1c33,V1:0xc8383c,VD:0x240a1c,FA:0x1f0a1a,IR:0xffd25a,ID:0xff5a2a,EW:0xffefcf,INK:0x12050d,lin:[.52,.10,.14,.97],light:0xffa060};
/* one feather: a blade with a ridge. at: root, a: which way it points in the plane of the wing, 0 is outward and -90 degrees is down */
const plume=(o,s,at,a,L,w,cs,{z=0,bend=0,ridge=.13,round=0}={})=>{const c=Math.cos(a),n=Math.sin(a),P=(u,v,f=0)=>[s*(at[0]+c*u-n*v),at[1]+n*u+c*v,at[2]+z+f+bend*(u/L)*(u/L)];
  const U=round?[0,.22,.52,.80,.94,1]:[0,.22,.55,.82,1],H=round?[.30,.47,.53,.46,.30,0]:[.30,.46,.52,.36,0],C=U.map(u=>u<.55?mixc(cs[0],cs[1],u/.55):mixc(cs[1],cs[2],smooth(.55,.92,u)));
  for(let i=0;i<U.length-1;i++)for(const k of[-1,1]){const h0=H[i]*w,h1=H[i+1]*w,q=[P(U[i]*L,0,ridge*w*(1-U[i]*.5)),P(U[i]*L,k*h0),h1?P(U[i+1]*L,k*h1):P(U[i+1]*L,0),...(h1?[P(U[i+1]*L,0,ridge*w*(1-U[i+1]*.5))]:[])],cc=h1?[C[i],C[i],C[i+1],C[i+1]]:[C[i],C[i],C[i+1]],cw=k*s>0;
    o.face(cw?q.slice().reverse():q,cw?cc.slice().reverse():cc)}
  return P};
/* an eye that lies on whatever it is put on. P(x,y,f): x to the right, y up, f off the surface */
const watch=(o,P,w,h,K,{look=[0,0],open=1,g=.85}={})=>{const N=9,al=(W,H)=>[...Array(N*2)].map((_,i)=>{const t=i/(N*2)*TAU,x=Math.cos(t);return[x*W,Math.sin(t)*H*(1-.42*x*x)]}),disc=(x,y,r,n=9)=>[...Array(n)].map((_,i)=>[x+Math.cos(i/n*TAU)*r,y+Math.sin(i/n*TAU)*r]),put=(q,f,c,gl=0)=>{const p=q.map(([x,y])=>P(x,y,f)),b=q.map(([x,y])=>[x,y]);const A=b.reduce((t,a,i)=>{const e=b[(i+1)%b.length];return t+a[0]*e[1]-e[0]*a[1]},0);const N3=cross3(p[0],p[Math.floor(p.length/3)],p[Math.floor(p.length*2/3)]),F=[0,1,2].map(i=>P(0,0,f+.1)[i]-P(0,0,f)[i]),d=N3[0]*F[0]+N3[1]*F[1]+N3[2]*F[2];o.face(d<0?[...p].reverse():p,c,{g:gl})};
  put(al(w*1.20,h*1.32),.014,K.VD);if(open<.3){put([[-w,h*.10],[0,-h*.26],[w,h*.10],[0,-h*.10]],.022,K.GL,.3);return}
  put(al(w*.98,h*open),.022,K.EW,.42);const r=Math.min(h*.80,w*.52),x=look[0]*w*.4,y=look[1]*h*.3;put(disc(x,y,r),.030,K.ID,g*.6);put(disc(x,y+r*.05,r*.78),.036,K.IR,g);put(disc(x,y,r*.48,8),.042,K.INK);put(disc(x,y,r*.18,6),.048,K.GL,1);put(disc(x-r*.42,y+r*.44,r*.20,5),.050,0xffffff,.6)};
/* a flat piece that looks the way you say, whichever way round its corners come */
const toward=(o,q,c,d,op)=>{const n=cross3(q[0],q[1],q[2]),f=n[0]*d[0]+n[1]*d[1]+n[2]*d[2]<0,cc=Array.isArray(c)&&Array.isArray(c[0]);return o.face(f?[...q].reverse():q,f&&cc?[...c].reverse():c,op)};
/* a ring with eyes on both sides, and spikes between them */
const wheel=(R,W,n,K)=>{const o=clay(),N=n*4,t=.055,at=(a,r,z)=>[Math.sin(a)*r,Math.cos(a)*r,z],Ro=R+W/2,Ri=R-W/2;
  for(let i=0;i<N;i++){const a=i/N*TAU,b=(i+1)/N*TAU,m=(a+b)/2,u=[Math.sin(m),Math.cos(m),0],c=i%2?hex(K.G):mixc(K.G,K.GL,.35),d=mixc(K.GD,K.G,.25);for(const z of[1,-1]){toward(o,[at(a,Ri,t*z),at(b,Ri,t*z),at(b,R,t*1.5*z),at(a,R,t*1.5*z)],c,[0,0,z]);toward(o,[at(a,R,t*1.5*z),at(b,R,t*1.5*z),at(b,Ro,t*z),at(a,Ro,t*z)],mixc(c,K.GD,.22),[0,0,z])}
    toward(o,[at(a,Ro,t),at(b,Ro,t),at(b,Ro,-t),at(a,Ro,-t)],d,u);toward(o,[at(a,Ri,t),at(b,Ri,t),at(b,Ri,-t),at(a,Ri,-t)],d,u.map(v=>-v))}
  for(let i=0;i<n;i++){const a=(i+.5)/n*TAU,e=i/n*TAU,L=Ro+W*(i%2?.95:.62);for(const z of[1,-1])toward(o,[at(a-.085,Ro-.01,z*t*.8),at(a+.085,Ro-.01,z*t*.8),at(a,L,0)],[hex(K.G),hex(K.G),hex(K.GL)],[Math.sin(a)*.3,Math.cos(a)*.3,z]);
    for(const z of[1,-1]){const c=Math.cos(e),q=Math.sin(e);watch(o,(x,y,f)=>[q*(R+y)+c*x,c*(R+y)-q*x,z*(t*1.5+f)],W*.62,W*.36,K)}}
  return blank(o)};
const headBits=(M,S,K,small)=>{
  /* ---- its real face, behind the wings ---- */
  const HR=[{y:0,r:.17,rz:.17,z:.12},{y:.10,r:.41,rz:.37,z:.09},{y:.29,r:.555,rz:.50,z:.04},{y:.50,r:.55,rz:.505,z:.0},{y:.70,r:.40,rz:.38,z:-.02},{y:.79,r:0,z:-.02}];
  S(K.light,K.lin,(p,l)=>cells(p,l,1.14,.79,0,m=>{p.fillStyle=css(K.FA);p.fillRect(-200,-260,400,290);p.fillStyle=fade(p,0,-90,0,20,[0,K.V,0],[1,K.V,.75]);p.fillRect(-200,-110,400,140);
    const o={iris:K.IR,deep:K.ID,ink:K.INK,white:K.EW,rx:.74,ry:.90,pup:[.30,.36],line:.12,wing:.16};
    for(const s of SD){const x=s*80,y=-104,a=54,b=52;if(m===1)shutP(p,x,y,a,b,s,K.GL);else{if(m===3){eyeP(p,l,x,y,a,b,s,{...o,inn:.08,out:.40,look:[0,.05]});dropP(p,x+s*42,y+58,7)}else eyeP(p,l,x,y,a,b,s,m===2?{...o,inn:.20,out:.0,arch:.12,rx:.60,ry:.74,pup:[.13,.18],glint:0}:small?{...o,deep:0x9c3a2a,inn:.02,out:.10,arch:.22,rx:.78,ry:.92,pup:[.36,.46],look:[0,-.10]}:{...o,inn:.26,out:.22,arch:.08});
      /* a ring within the ring */if(small&&m===0)continue;l.save();l.strokeStyle=css(K.GL,.95);l.lineWidth=3.4;l.beginPath();l.ellipse(x,y-(m===2?0:2),m===2?17:20,m===2?20:23,0,0,TAU);l.stroke();l.restore()}}
    if(m===2){/* it sings one long note */l.fillStyle=css(K.GL);l.beginPath();l.ellipse(0,-36,17,20,0,0,TAU);l.fill();l.fillStyle=css(K.ID);l.beginPath();l.ellipse(0,-35,12.5,15,0,0,TAU);l.fill();l.fillStyle=css(K.INK);l.beginPath();l.ellipse(0,-37,8,9.5,0,0,TAU);l.fill()}
    else if(m===3)lineP(p,[[-11,-20],[0,-26],[11,-20]],2.6,K.GL);else if(small){for(const s of SD){p.fillStyle=css(K.V1,.75);p.beginPath();p.ellipse(s*112,-48,20,11,0,0,TAU);p.fill()}lineP(p,[[-8,-33],[-3,-36.5],[2,-34],[8,-37]],2.8,K.GL)}else lineP(p,[[-10,-36],[0,-32],[10,-36]],2.6,K.GL)}));
  const{faces}=headOf(M,HR,16,4,12,.79,0,1.14,K.FA);
  const hair=hood([0,.88,-.05],[[0,[[.33,.82],[.555,.68],[.592,.58]]],[14,[[.33,.82],[.557,.68],[.600,.635]]],[30,[[.33,.82],[.562,.67],[.606,.55]]],[46,[[.33,.82],[.575,.65],[.632,.60]]],[60,[[.33,.82],[.590,.60],[.665,.34],[.655,.16]]],[76,[[.33,.82],[.595,.59],[.700,.28],[.800,-.10]]],[94,[[.33,.82],[.595,.58],[.690,.28],[.690,.02]]],[112,[[.33,.82],[.592,.58],[.700,.24],[.820,-.20]]],[134,[[.33,.82],[.590,.57],[.685,.24],[.690,-.04]]],[156,[[.33,.82],[.588,.57],[.690,.22],[.790,-.24]]],[180,[[.33,.82],[.585,.57],[.680,.22],[.690,-.06]]]],K.W,{cz:-.02,tint:(x,y)=>mixc(mixc(K.G,K.W1,smooth(-.18,.02,y)),K.W,smooth(.05,.45,y))});
  return{faces,hair}};
const angelOf=(M,S,K)=>{const{faces,hair}=headBits(M,S,K);
  /* horns that nearly close to a ring */
  const cy=1.36,Rh=.56,horn=blank(join(...SD.map(s=>{const q=[];for(let i=0;i<=9;i++){const f=lerp(-66,76,i/9)*Math.PI/180;q.push([s*Math.cos(f)*Rh,cy+Math.sin(f)*Rh,-.10,lerp(.130,.060,i/9)*(i===9?0:1)])}return clay().tube(6,q,[K.VD,K.V,K.V1,K.GD,K.G,K.G,K.G,K.G,K.GL,K.EW],{gl:[0,0,0,0,.05,.1,.1,.15,.4,1]})})));
  const third=clay();watch(third,(x,y,f)=>[x,cy+y,-.10+f],.30,.20,K,{g:.9});watch(third,(x,y,f)=>[-x,cy+y,-.10-f],.30,.20,K,{g:.9});blank(third);
  /* ---- two wings over its face: from the temple forward to the middle, and a little past it ---- */
  const veilOf=(s,rows,bend=-.10)=>{const o=clay(),n=7;for(const[lay,k,wd,zz,cs]of rows)for(let i=0;i<n;i++){const t=i/(n-1),a=lerp(.86,-1.04,t),L=(1.24+.10*Math.sin(t*Math.PI))*k;plume(o,-s,[0,lerp(.15,-.15,t),0],a,L,wd,cs,{z:zz+.012*i,bend,round:1})}return o},back=new THREE.Matrix4().makeRotationY(Math.PI),
  veil=s=>{const o=veilOf(s,[[0,1,.34,-.02,[K.W1,K.W,K.V1]],[1,.70,.31,.045,[K.W1,K.W,K.W2]],[2,.40,.27,.10,[K.GL,K.W,K.W]]]).add(veilOf(-s,[[0,.95,.32,.06,[K.VD,K.V,K.V1]],[1,.66,.29,.10,[K.VD,K.V,K.G]],[2,.36,.25,.15,[K.VD,K.VD,K.V1]]],.10),back);
    watch(o,(x,y,f)=>[-s*.56+x,.02+y,.175+f],.27,.19,K,{look:[-s*.25,.1],g:.8});return blank(o)};
  /* ---- two to fly with ---- */
  const big=s=>{const o=clay(),B=curve([[0,0],[.50,.52],[1.18,.92],[1.98,1.00],[2.66,.74]],40),at=t=>{const i=Math.min(39.999,t*40),k=i|0,f=i-k;return[lerp(B[k][0],B[k+1][0],f),lerp(B[k][1],B[k+1][1],f)]},ang=t=>lerp(-1.62,.02,Math.pow(t,1.15));
    const row=(n,t0,t1,k,w,z,cs,eye)=>{for(let i=0;i<n;i++){const t=lerp(t0,t1,i/(n-1)),[x,y]=at(t),L=(1.02+1.00*Math.sin(Math.min(1,t*1.12)*2.05))*k,a=ang(t),P=plume(o,s,[x,y,0],a,L,w*(1+.25*t),cs,{z:z+(n-i)*.012,bend:-.18});
        if(eye){const u=L*.74,r=-a*.0;watch(o,(X,Y,f)=>{const c=Math.cos(a*.35),q=Math.sin(a*.35),p=P(u,0,.05+f);return[p[0]+X*c-Y*q*s,p[1]+X*q*s+Y*c,p[2]]},.150,.098,K)}}};
    row(12,.06,1,1,.36,-.10,[K.W1,K.W,K.V1],1);row(10,.04,.97,.62,.34,.06,[K.W1,K.W,K.W2],0);row(9,.03,.94,.34,.30,.18,[K.GL,K.W,K.W],0);
    o.tube(6,[0,.18,.38,.58,.78,1].map((t,i)=>{const[x,y]=at(t);return[s*x,y,.20-.10*t,[.15,.15,.125,.10,.08,0][i]]}),[K.W1,K.W,K.W,K.GL,K.G,K.G]);
    for(const t of[.24,.50,.74]){const[x,y]=at(t);watch(o,(X,Y,f)=>[s*(x+.02)+X,y-.02+Y,.30-.10*t+f],.17,.12,K,{g:.8})}return blank(o)};
  /* ---- two around it like a robe ---- */
  const robe=clay();for(const[y0,y1,r0,r1,n,c]of[[.02,.72,.10,.30,9,0],[.34,1.10,.34,.43,11,1],[.74,1.52,.56,.52,13,0],[1.16,1.92,.70,.56,14,1],[1.58,2.28,.76,.50,14,0]]){const A=mixc(K.W1,K.W2,c?.15:.35);robe.loft(n*2,[{y:y0+.10,r:r0,k:(a,i)=>i%2?[.84,.20]:[1.08,-.12],c:(a,i)=>i%2?A:hex(K.V1)},{y:lerp(y0,y1,.42),r:lerp(r0,r1,.40)*1.05,k:(a,i)=>i%2?.95:1.03,c:(a,i)=>i%2?hex(K.W1):hex(K.W)},{y:y1,r:r1,c:K.W}],{turn:c?Math.PI/n/1:0})}
  const core=blank(clay().loft(10,[{y:1.9,r:.48,c:K.VD},{y:2.36,r:.44,c:K.V},{y:2.66,r:.30,c:K.V},{y:2.90,r:.18,c:K.VD}]));
  const ruff=blank(clay().loft(18,[{y:2.36,r:.82,rz:.76,k:(a,i)=>i%2?[.80,.12]:[1.10,-.10],c:(a,i)=>i%2?hex(K.W2):hex(K.G)},{y:2.60,r:.60,rz:.56,c:K.W1},{y:2.80,r:.30,c:K.W}]).loft(14,[{y:2.62,r:.64,rz:.60,k:(a,i)=>i%2?[.80,.10]:[1.08,-.06],c:(a,i)=>i%2?hex(K.W1):hex(K.W)},{y:2.82,r:.44,c:K.W},{y:2.96,r:.20,c:K.W1}]));
  /* the round window in its chest */
  const rose=clay(),Q=(x,y,f)=>{const a=x/.62;return[Math.sin(a)*(.64+f),1.98+y,Math.cos(a)*(.64+f)*.97+.02]},ringp=(r,n,f=0)=>[...Array(n)].map((_,i)=>[Math.cos(i/n*TAU+f)*r,Math.sin(i/n*TAU+f)*r]),lay=(q,f,c,g=0)=>rose.face(q.map(([x,y])=>Q(x,y,f)),c,{g});
  lay(ringp(.335,16),.020,K.GD);lay(ringp(.315,16),.040,K.G);lay(ringp(.255,16),.050,K.VD);for(let i=0;i<8;i++){const a=i/8*TAU+.2,p=(d,q)=>[Math.cos(a+q)*d,Math.sin(a+q)*d];lay([p(.075,-.30),p(.175,-.30),p(.232,0),p(.175,.30),p(.075,.30)],.060,i%2?K.ID:K.IR,.95)}lay(ringp(.055,7),.062,K.EW,1);blank(rose);
  /* ---- hands that float by themselves ---- */
  const hand=s=>{const o=clay(),sk=K.V,sd=K.VD,F=[[-.165,.03,.40,-.20],[-.058,.07,.50,-.06],[.052,.07,.48,.07],[.155,.02,.38,.22]];o.tube(8,[[0,-.36,0,.10,.75],[0,-.26,0,.135,.70],[0,-.10,.01,.205,.55],[0,.08,.01,.215,.48],[0,.16,0,.15,.45],[0,.20,0,0]],[sd,sd,sk,sk,K.V1,K.V1]);
    for(const[x,y,L,a]of F){const q=[];for(let i=0;i<=3;i++){const u=i/3;q.push([s*(x+Math.sin(a*(1+u*.5))*L*u),y+.05+Math.cos(a)*L*u,.02+.10*Math.sin(u*Math.PI)*.8+.02*u,lerp(.070,.050,u),.9])}const e=q[3],f=q[2];q.push([e[0]+(e[0]-f[0])*1.15,e[1]+(e[1]-f[1])*1.15,e[2]+.05,0]);o.tube(5,q,[sk,sk,K.V1,K.GD,K.GL],{gl:[0,0,0,0,.35]})}
    o.tube(5,[[s*.17,-.14,.03,.075],[s*.30,-.02,.09,.066],[s*.37,.12,.13,.052],[s*.40,.27,.15,0]],[sk,sk,K.G,K.GL],{gl:[0,0,0,.35]});
    o.loft(12,[{y:-.56,r:.27,rz:.24,k:(a,i)=>i%2?[.80,.09]:[1.12,-.05],c:(a,i)=>i%2?hex(K.W2):hex(K.W1)},{y:-.38,r:.18,rz:.16,c:K.W},{y:-.30,r:.12,rz:.10,c:K.W}]).loft(10,[{y:-.36,r:.172,rz:.15,c:K.GD},{y:-.31,r:.180,rz:.155,c:K.G},{y:-.26,r:.165,rz:.14,c:K.GL}]);return blank(o.add(clay(),ID))};
  const w={};w.faces=faces;w.halo=group(0,0,0,M(horn));w.third=group(0,0,0,M(third));
  w.veil=SD.map(s=>group(s*.76,.40,s>0?.10:.02,M(veil(s))));w.veil.forEach((g,i)=>{g.children[0].rotation.y=(i?1:-1)*.77});
  w.head=group(0,2.92,.04,...faces,M(blank(hair)),w.halo,w.third,...w.veil);
  w.big=SD.map(s=>group(s*.34,2.34,-.34,M(big(s))));w.hand=SD.map(s=>{const g=group(s*.13,1.62,1.02,M(hand(s)));g.scale.setScalar(1.32);return g});
  w.wheel=[group(0,2.12,-.62,M(wheel(1.96,.30,12,K))),group(0,.10,0,M(wheel(1.72,.32,10,K)))];
  w.body=group(0,0,0,M(blank(robe)),M(core),M(ruff),M(rose));w.up=group(0,.42,0,w.body,w.head,...w.big,...w.hand,...w.wheel);w.o=0;w.turn=0;w.all=[w.up];w.spot=[1.0,.9];return w};
/* one of the wings it used to fly with, without the eyes: for the moment in which it catches her */
var BIGWING=s=>{const K=HOLY,o=clay(),B=curve([[0,0],[.36,.46],[.88,.84],[1.50,.96],[2.02,.76]],40),at=t=>{const i=Math.min(39.999,t*40),k=i|0,f=i-k;return[lerp(B[k][0],B[k+1][0],f),lerp(B[k][1],B[k+1][1],f)]},ang=t=>lerp(-1.62,.02,Math.pow(t,1.15));
  for(const[n,t0,t1,k,w,z,cs]of[[8,.06,1,1,.40,-.06,[K.W1,K.W,K.V1]],[6,.05,.94,.56,.40,.06,[K.GL,K.W,K.W2]]])for(let i=0;i<n;i++){const t=lerp(t0,t1,i/(n-1)),[x,y]=at(t);plume(o,s,[x,y,0],ang(t),(.86+.84*Math.sin(Math.min(1,t*1.12)*2.05))*k,w*(1+.2*t),cs,{z:z+(n-i)*.012,bend:-.16})}
  o.tube(5,[0,.25,.5,.75,1].map((t,i)=>{const[x,y]=at(t);return[s*x,y,.12-.06*t,[.11,.11,.09,.07,0][i]]}),[K.W1,K.W,K.GL,K.G,K.G]);return mesh(blank(o),paint({...SOFT,px:1.5,lift:1.9,turned:[.97,.93,.93],shaded:[.86,.86,.93]}))};
/* what is left when all the fear is gone. Nobody is watching anybody any more */
DEMON.cherub=(M,S)=>{const K=HOLY,{faces,hair}=headBits(M,S,K,1);
  const horn=s=>{const q=[],T=s>0?52:-4;for(let i=0;i<=7;i++){const f=lerp(-66,T,i/7)*Math.PI/180;q.push([s*Math.cos(f)*.42,1.16+Math.sin(f)*.42,-.10,lerp(.105,.055,i/7)*(i===7?0:1)])}return blank(clay().tube(6,q,[K.V,K.V1,K.GD,K.G,K.G,K.GL,K.GL,K.EW],{gl:[0,0,0,.05,.1,.2,.4,.8]}))};
  const wing=(s,L0,n,a0,a1,z)=>{const o=clay();for(const[k,w,zz,cs]of[[1,.30,0,[K.W1,K.W,K.V1]],[.62,.27,.05,[K.W1,K.W,K.W]],[.34,.22,.09,[K.GL,K.W,K.W]]])for(let i=0;i<n;i++){const t=i/(n-1);plume(o,s,[0,lerp(.08,-.08,t),0],lerp(a0,a1,t),(L0+.12*Math.sin(t*Math.PI))*k,w,cs,{z:zz+.010*i,bend:z,round:1})}return blank(o)};
  const robe=clay();for(const[y0,y1,r0,r1,n]of[[.04,.42,.30,.30,8],[.24,.62,.35,.22,9]])robe.loft(n*2,[{y:y0+.05,r:r0,k:(a,i)=>i%2?[.86,.12]:[1.10,-.07],c:(a,i)=>i%2?mixc(K.W1,K.W2,.3):hex(K.V1)},{y:lerp(y0,y1,.45),r:lerp(r0,r1,.4)*1.04,c:(a,i)=>i%2?hex(K.W1):hex(K.W)},{y:y1,r:r1,c:K.W}]);
  const foot=s=>{const o=clay().loft(7,[{y:0,r:0,z:.05,c:K.V},{y:0,r:.085,rz:.125,z:.06},{y:.07,r:.080,rz:.10,z:.04,c:K.V},{y:.16,r:.05,c:K.VD}]);for(const k of[-1,0,1])o.tube(3,[[k*.045,.03,.16,.024],[k*.055,.012,.235,0]],[K.G,K.GL]);return blank(o)};
  const w={};w.faces=faces;w.horns=SD.map(s=>group(0,0,0,M(horn(s))));w.veil=SD.map(s=>group(s*.70,.30,s>0?.12:.04,M(wing(-s,.86,5,.55,-.75,-.08))));w.veil.forEach((g,i)=>{g.children[0].rotation.y=(i?1:-1)*.77});
  w.head=group(0,.50,.02,...faces,M(blank(hair)),...w.horns,...w.veil);w.head.scale.setScalar(.80);
  w.back=SD.map(s=>group(s*.12,.56,-.20,M(wing(s,.74,6,.62,-.95,-.10))));w.up=group(0,0,0,M(blank(robe)),w.head,...w.back);w.legs=SD.map(s=>group(s*.13,0,.10,M(foot(s))));w.all=[w.up,...w.legs];/* something small */for(const q of w.all){q.scale.setScalar(.80);q.position.multiplyScalar(.80)}w.spot=[.34,.32];return w};
ACT.cherub=(w,q)=>{const{t,dt,k,wind,seed,e}=q,a=t*1.6+seed,shy=w.shy||0;swapFace(w,(t*.31+seed)%1<.03?1:0);w.lit=0;w.o=(w.o||0)+((wind||shy<0?1:shy>0?.02:.50+.22*Math.sin(t*.9))-(w.o||0))*Math.min(1,e*(shy||wind?1.3:.5));w.shy=0;
  const y=.16+Math.sin(t*1.9+seed)*.055;w.up.position.y+=(y-w.up.position.y)*Math.min(1,e);lean(w.up,.40*k,.04*Math.sin(a*.7),e);lean(w.head,-.22-.20*k+.03*Math.sin(a),.06*Math.sin(a*.6),e);
  w.legs.forEach((l,i)=>{l.position.y=w.up.position.y;lean(l,.70*k+.10*Math.sin(a+i*1.3),0,e)});
  w.veil.forEach((g,i)=>{const s=i?1:-1;g.rotation.y=s*2.35*clamp(w.o+(i?.12:-.10)*(shy?0:1));g.rotation.z=s*.12*w.o});
  w.fl=(w.fl||0)+dt*(3.2+9*k);w.back.forEach((g,i)=>{const s=i?1:-1,b=Math.sin(w.fl+i*.25);g.rotation.z=s*(.10+(.12+.30*k)*b);g.rotation.y=s*(.35+(.12+.16*k)*b)})};
DEMON.angel=(M,S)=>angelOf(M,S,HOLY);DEMON.fallen=(M,S)=>angelOf(M,S,FALLEN);
/* low: it's out of breath. Its wings hang down to the ground, the rings nearly stand still, and its eyes stay open */
ACT.angel=ACT.fallen=(w,q)=>{mood(w,q);const{t,dt,wind,dash,hit,stun,seed,e}=q,at=wind||hit||dash,a=t*1.1+seed,k=w.low||0,pant=k*Math.sin(t*6.8);w.o+=((at?1:0)-w.o)*Math.min(1,e*.55);const o=w.o;if(k>.5)swapFace(w,3);
  w.up.position.y=.42+Math.sin(a)*.07*(1-k)-.27*k+.035*pant;lean(w.head,-.16+.05*Math.sin(a*.8)-.10*o+.34*k+.05*pant,Math.sin(a*.6)*.03+.07*k,e);lean(w.body,.02*Math.sin(a*.9)+.07*k,.02*Math.sin(a*.7),e);
  w.veil.forEach((g,i)=>{const s=i?1:-1;g.rotation.y=s*(2.55*o+.03*Math.sin(a*1.3+i));g.rotation.z=s*.10*o});
  w.big.forEach((g,i)=>{const s=i?1:-1,b=Math.sin(t*(1.4+2.2*o));g.rotation.z=s*(lerp(lerp(-.36,.34,o),-.58,k)+b*.05*(1-k)+.03*pant);g.rotation.y=-s*(lerp(lerp(-.30,.10,o),.16,k)+b*.06*(1-k))});
  w.turn+=dt*(.22+1.5*o)*(1-.88*k);w.wheel[0].rotation.set(-.10-.20*k,.16*k,w.turn);w.wheel[1].rotation.set(-1.571+.06*Math.sin(a*.7)+.10*k,.06*Math.sin(a*.5)+.12*k,-w.turn*1.2,'YXZ');w.wheel[1].position.y=.10-Math.sin(a)*.05+.24*k;
  w.hand.forEach((g,i)=>{const s=i?1:-1;g.position.set(s*lerp(.115,1.95,o)*(1-.16*k),lerp(1.10,1.62,o)+Math.sin(a*1.4+i*.6*o)*.05*(1-k)-.92*k,lerp(1.08,1.05,o)+.12*k);g.rotation.set(lerp(-.22,-.20,o),lerp(-s*1.30,-s*.25,o),lerp(s*.10,-s*.34,o),'YXZ')});w.halo.scale.setScalar(1+.03*Math.sin(t*3)*o);
  /* its wings come down on the ground */if(w.beat>.002){const b=w.beat;w.big.forEach((g,i)=>{const s=i?1:-1;g.rotation.z+=s*(1.25*b-.42);g.rotation.x=-.35*b});w.up.position.y-=.20*(1-b);w.hand.forEach((g,i)=>{g.position.y+=.5*b-.3})}else w.big.forEach(g=>{g.rotation.x=0})};}

DEMON.storm=(M,S)=>{const T=0xc3c9ee,C=0x959ed4,D=0x5f68ad,DD=0x434b8f,N=0x272d62,NL=0x434c94,ND=0x1a1e48,Y=0xffd138,YL=0xfff2a8,YD=0xe58d1c,INK=0x11122c;
  const HR=[{y:0,r:.120,rz:.115,z:.115},{y:.055,r:.235,rz:.210,z:.090},{y:.155,r:.300,rz:.250,z:.055},{y:.265,r:.300,rz:.250,z:.025},{y:.365,r:.230,rz:.205,z:0}];
  S(0xfff2b0,[.12,.13,.34,.95],(p,l)=>cells(p,l,.61,.365,0,m=>{p.fillStyle=css(N);p.fillRect(-120,-170,240,190);p.fillStyle=fade(p,0,-46,0,6,[0,NL,0],[1,NL,.85]);p.fillRect(-120,-60,240,80);
      const o={iris:0xffe25a,deep:0xf0a020,ink:INK,white:0xfffbe6,rx:.66,ry:.92,pup:[.13,.34],line:.15,wing:.26};
      for(const s of SD){const x=s*43,y=-56,a=28,b=24.5;if(m===1)shutP(p,x,y,a,b,s,YL);else if(m===3){eyeP(p,l,x,y,a,b,s,{...o,pup:[.24,.36],inn:.10,out:.44,look:[0,.04]});dropP(p,x+s*21,y+29,3.5)}else eyeP(p,l,x,y,a,b,s,m===2?{...o,inn:.56,out:.06,arch:.0,rx:.46,ry:.70}:{...o,inn:.42,out:.22,arch:.03})}
      /* a sheep's nose, and teeth that no sheep has */
      p.fillStyle=css(INK);p.beginPath();p.moveTo(-7,-33);p.quadraticCurveTo(0,-36,7,-33);p.quadraticCurveTo(4,-27,0,-26);p.quadraticCurveTo(-4,-27,-7,-33);p.fill();
      if(m===2){p.fillStyle=css(INK);p.beginPath();p.moveTo(-30,-23);p.quadraticCurveTo(0,-17,30,-23);p.quadraticCurveTo(18,5,0,5);p.quadraticCurveTo(-18,5,-30,-23);p.fill();p.fillStyle=css(0xd8486a);p.beginPath();p.ellipse(0,0,12,6,0,0,TAU);p.fill();for(const s of SD){fangP(p,s*18,-21.5,4,10,YL);fangP(p,s*9,1.5,3,-7,YL)}}
      else if(m===3)lineP(p,[[-10,-12],[0,-17],[10,-12]],2,YL);else{lineP(p,[[-15,-17],[-7,-12.5],[0,-16.5],[7,-12.5],[15,-17]],2.1,INK);for(const s of SD)fangP(p,s*10,-14.5,2.8,7,YL)}}));
  const{faces}=headOf(M,HR,16,4,12,.365,0,.61,N);
  const puff=(o,n,x,y,z,r,q=.90,c=[DD,D,C,T])=>o.loft(n,[{y:y-r*q,r:0,x,z,c:c[0]},{y:y-r*q*.62,r:r*.78,x,z,c:c[1]},{y:y+r*q*.06,r,x,z,c:c[2]},{y:y+r*q*.70,r:r*.71,x,z,c:c[3]},{y:y+r*q,r:0,x,z,c:c[3]}],{turn:x*5+z*3});
  /* the cloud */
  const coat=clay();puff(coat,9,0,.600,-.150,.405,.92);puff(coat,8,0,.610,-.560,.355,.92);puff(coat,7,-.270,.560,-.350,.235);puff(coat,7,.275,.585,-.330,.245);puff(coat,7,.030,.870,-.380,.250,.80);
  const cap=clay();puff(cap,8,0,.390,-.030,.265);puff(cap,6,-.250,.255,-.050,.185);puff(cap,6,.255,.265,-.055,.182);
  const bolt=(s,k=1)=>clay().tube(4,[[0,0,0,.062*k,.55],[s*.085*k,.165*k,0,.056*k,.55],[-s*.030*k,.190*k,0,.086*k,.55],[s*.115*k,.500*k,0,0]],[YD,Y,Y,YL],{gl:.25,up:[1,0,0]});
  const ear=s=>clay().tube(4,[[s*.290,.215,.060,.045,.5],[s*.440,.170,.075,.070,.5],[s*.550,.075,.080,0]],[N,NL,C]);
  const claw=(o,x,y,z,s=1)=>{for(const k of[-1,0,1])o.tube(3,[[x+k*.040,y,z,.024],[x+k*.048,y-.045*s,z+.055,0]],[YD,Y])};
  const leg=(s,f)=>{const o=clay().loft(6,[{y:-.385,r:0,z:.030,c:ND},{y:-.385,r:.090,rz:.112,z:.030,c:ND},{y:-.240,r:.082,rz:.086,z:.008,c:N},{y:.010,r:.098,z:-.01,c:NL},{y:.090,r:0,z:-.03,c:NL}]);claw(o,0,-.330,.115,.7);return blank(o)};
  const w={};w.faces=faces;w.bolts=SD.map(s=>group(s*.130,.580,-.03,M(blank(bolt(s,.95)))));w.ears=SD.map(s=>group(0,0,0,M(blank(ear(s)))));w.mane=group(0,0,0,M(blank(cap)),...w.bolts);w.head=group(0,.560,.255,...faces,...w.ears,w.mane);w.coat=group(0,0,0,M(blank(coat)));w.tail=group(0,.700,-.860,M(blank(bolt(1,.80))));w.tail.rotation.set(-1.0,0,0);
  /* everything but the back legs tips up when it rears */
  w.fore=SD.map(s=>group(s*.190,.385,.080,M(leg(s,1))));w.hind=SD.map(s=>group(s*.185,.385,-.600,M(leg(s,0))));w.body=group(0,.40,-.58,group(0,-.40,.58,w.coat,w.head,w.tail,...w.fore));w.all=[w.body,...w.hind];w.spot=[.50,.66];return w};
ACT.storm=(w,q)=>{mood(w,q);const{t,k,ph,wind,dash,hit,stun,seed,e}=q,a=t*1.5+seed,at=wind||hit,f=ph*1.25;
  /* up on its back legs while it charges, down with a stamp as the bolt lands */
  lean(w.body,stun?.03:wind?-.52+Math.sin(t*31)*.010:hit?.10:dash?.06:Math.sin(a*.7)*.010,stun?.10:Math.sin(a*.6)*.018+Math.sin(f)*k*.03,e);w.body.position.y+=((stun?.170:.40+(at?0:-Math.abs(Math.sin(a))*.012)+Math.abs(Math.sin(f))*k*.045)-w.body.position.y)*e;
  lean(w.head,stun?-.16:wind?.16:hit?-.10:-.14+Math.sin(a*.8)*.03+Math.sin(f*2)*k*.04,stun?.14:Math.sin(a*.55)*.06,e);
  /* a trot: corner to corner */
  const g=Math.sin(f)*k*.62;w.fore.forEach((l,i)=>{const s=i?1:-1;lean(l,stun?-1.35:wind?-.75+Math.sin(t*19+i*2)*.12:-s*g,stun?s*.35:0,e)});w.hind.forEach((l,i)=>{const s=i?1:-1;lean(l,stun?1.30:wind?.10:s*g,stun?s*.35:0,e);l.position.y+=((stun?.16:.385)-l.position.y)*e});
  const p=wind?1.15+Math.sin(t*31)*.014:hit?1.09:stun?.92:1+Math.sin(a*1.3)*.012;for(const o of[w.coat,w.mane]){const h=o===w.mane?1+(p-1)*.6:p;o.scale.x+=(h-o.scale.x)*e;o.scale.y=o.scale.z=o.scale.x}
  w.bolts.forEach((b,i)=>{const s=i?1:-1;lean(b,stun?.2:0,stun?-s*1.0:wind?s*.05:-s*.24+Math.sin(t*1.4+i)*.03,e)});w.ears.forEach((r,i)=>{const s=i?1:-1;lean(r,0,stun?-s*.35:wind?s*.40:s*Math.sin(a*.9+i)*.08,e)});w.tail.rotation.z=Math.sin(a*1.3)*.30+(wind?Math.sin(t*27)*.12:0)};
/* soft round lights: embers that rise off the flames, stars that slip out from under the blanket */
const motes=[];let mi=0;const mote=(x,y,z,c,size,vy)=>{let o=motes[mi++%14];if(!o){o={m:orb(c,size,.20),t:0};motes.push(o)}else if(o.m.userData.c!==c){give(o.m);o.m=orb(c,size,.20)}o.m.visible=true;o.t=1;o.s=size;o.vy=vy;o.vx=(Math.random()-.5)*.5;o.vz=(Math.random()-.5)*.5;o.m.position.set(x,y,z);o.m.scale.setScalar(size)};
const moteStep=dt=>{for(const o of motes)if(o.t>0){o.t-=dt*1.25;if(o.t<=0){o.m.visible=false;continue}const p=o.m.position;p.x+=o.vx*dt;p.z+=o.vz*dt;p.y+=o.vy*dt;o.m.scale.setScalar(o.s*Math.min(1,o.t*2.2))}};
const FX={storm(o,on,dt){if(on&&Math.random()<30*dt){const p=o.g.position,k=o.g.scale.x;spark(p.x+(Math.random()-.5)*1.1*k,(.4+Math.random()*.8)*k,p.z+(Math.random()-.5)*1.1*k,0xffe25a,1,1.7,.055*(.4+k*.6))}},
  boss(o,on,dt){if(on&&Math.random()<18*dt){const e=o.g.matrixWorld.elements,k=o.g.scale.x,a=(Math.random()-.5)*2,q=1.7*k*a;mote(e[12]+e[0]/k*q,(1+Math.random()*1.5)*k,e[14]+e[2]/k*q,Math.random()<.6?0xc79dff:0xffe9d6,(.04+Math.random()*.035)*(.5+k*.5),-.25)}},
  fire(o,on,dt){if(Math.random()<(on?14.4:1.8)*dt){const e=o.w.fl.matrixWorld.elements,k=o.g.scale.x;mote(e[12]+(Math.random()-.5)*.24*k,e[13]+.52*k*o.w.fl.scale.y,e[14],0xff9a34,(.05+Math.random()*.035)*(.5+k*.5),.75)}},
  dark(o,on,dt){if(on&&Math.random()<13.2*dt){const e=o.g.matrixWorld.elements,k=o.g.scale.x,a=Math.random()*TAU;mote(e[12]+Math.sin(a)*.7*k,(.25+Math.random()*.6)*k,e[14]+Math.cos(a)*.7*k,Math.random()<.6?0xffeec2:0x8f89ff,(.035+Math.random()*.03)*(.5+k*.5),.5)}}};
/* ---------- effects ---------- */
/* fat popcorn puffs: small at her feet, swelling as they age, then crumbling away */
const puffMat=paint({side:THREE.FrontSide,grain:0,turned:[.80,.79,.88],shaded:[.70,.80,.88],px:0});
