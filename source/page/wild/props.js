/* ---- things for the first five minutes: the boat, her luggage, the fence with something to aim at, and the map she gives you ---- */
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
    /* three posts with two rails */
    fence(){const o=clay(),G=1.55;for(const x of[-G,0,G])o.loft(4,[{y:0,r:.095,x,c:0x6a4434},{y:.74,r:.085,x,c:0xa87450},{y:.76,r:0,x,c:0xd8a87a}],{turn:Q});for(const y of[.30,.56])o.tube(4,[[-G-.35,y,.02,.045],[0,y+.03,.02,.048],[G+.35,y-.01,.02,.045]],[0x8a5a42,0xb98260,0x8a5a42]);return o},
    pumpkin:()=>M_.pumpkin,pumpkinB:()=>M_.pumpkinB,
    /* rolled up, with a ribbon around it */
    map(){return clay().loft(7,[{y:-.215,r:0,c:0xc9a468},{y:-.215,r:.050,c:0xc9a468},{y:-.215,r:.050,cut:1,c:0xe9cf94},{y:.215,r:.050,c:0xf3deaa},{y:.215,r:0,c:0xc9a468}]).loft(7,[{y:-.030,r:.056,c:0xa83248},{y:.030,r:.056,c:0xc94a5c}])},
    /* an old key, bigger than it needs to be */
    key(){const o=clay(),c=[0xb9803a,0xf6cf7c];o.tube(4,Array.from({length:7},(_,i)=>{const a=i/6*TAU;return[Math.sin(a)*.062,.150+Math.cos(a)*.062,0,.018]}),c).tube(4,[[0,.090,0,.018],[0,-.150,0,.017]],c);for(const y of[-.085,-.135])o.tube(4,[[0,y,0,.016],[.070,y,0,.016]],c);return o}};
  return n=>{if(!made[n]){const q=MAKE[n]();made[n]=q.isMesh?q:mesh(q,mat||(mat=paint({...SOFT,px:1.5})))}return made[n].clone()}})();

