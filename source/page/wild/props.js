/* ---- things for the first five minutes: the boat, her luggage, a stick, what the hunter leaves behind, and his map ---- */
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
    /* rolled up, with a ribbon around it */
    map(){return clay().loft(7,[{y:-.215,r:0,c:0xc9a468},{y:-.215,r:.050,c:0xc9a468},{y:-.215,r:.050,cut:1,c:0xe9cf94},{y:.215,r:.050,c:0xf3deaa},{y:.215,r:0,c:0xc9a468}]).loft(7,[{y:-.030,r:.056,c:0xa83248},{y:.030,r:.056,c:0xc94a5c}])}};
  return n=>{if(!made[n]){const q=MAKE[n]();made[n]=q.isMesh?q:mesh(q,mat||(mat=paint({...SOFT,px:1.5})))}return made[n].clone()}})();

