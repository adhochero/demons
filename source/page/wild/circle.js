/* ================= taking one home =================
   A worn-out devil shows one sign: a circle if she has none like it yet, a slash if she has. Both take the smoke off, and it pours into her as wisps.
   After the circle they walk up to each other and she hugs it. Then it takes a step back, the binding lights up under it, and it goes along with her,
   or ahead to the coven if somebody is with her already. The thumb cuts the hug short.
   Nobody gets hugged in the middle of a fight, so as long as others are after her the circle isn't there.
   d.vow: from the closed circle until it's hers. d.bye: how much longer the binding takes */
const owns=k=>sv.bound.includes(k),vowing=()=>demons.some(d=>d.vow),unrest=()=>demons.some(d=>d.mad&&!d.dead&&!d.stun);
/* a ring under it, and round and round it goes, smaller and smaller */
function bindStep(d,dt){const p=d.g.position;d.flash=0;for(const x of d.ms)x.emissive.setHex(x.userData.e);d.sq*=Math.exp(-8*dt);d.b.scale.set(1+.12*d.sq,1-.2*d.sq,1+.12*d.sq);d.b.rotation.x=0;art.act(d,dt,now2,{calm:true});if(d.mind)WILD.dress(d,dt);
  if(Math.random()<30*dt)art.spark(p.x,p.y+.4,p.z,0x9d7bf5,1,2.6,.07);d.bye-=dt;const u=1-Math.max(0,d.bye)/.8;d.g.scale.setScalar(Math.max(.01,1-u*u));d.g.rotation.y+=dt*(4+u*18);
  rune.visible=true;rune.position.set(p.x,p.y+.05,p.z);rune.scale.set(2.6-2*u,1,2.6-2*u);rune.rotation.y=-now2*2.4;if(d.bye<=0)taken(d)}
/* and it's hers. quiet: she went through a door in the middle of it, so it's at the coven when she gets there */
function taken(d,quiet){const k=d.kind;rune.visible=false;d.vow=0;gone(d);if(!owns(k)){sv.bound.push(k);fresh=k;nudge('bookb')}
  if(pet||quiet){keep();paintBook();if(!quiet)say(d.k.n+' is waiting for you at the coven.')}else{summon(k,d);say(d.k.n+' comes with you! '+PERK[k].d+'.')}}
//== in
  /* the circle is closed and the smoke is off */
  function*vow(d){const m=d.mind,H=her(),p=at(d);peek(d,H,30);m.aim=way(p,H);yield*hold(d,POSE[d.kind].shake||shudder,.5,.1);pose(d,null,.25);mark(d,'heart');
    /* she may still be in the middle of a roll or a spell */
    for(let t=0;t<1.4&&!HUG.ask(d,'wild',1);t+=m.dt)yield 0;
    while(HUG.with(d)&&!HUG.on()){const q=gapTo(p,H);m.aim=way(p,H);if(q>d.r+1.1)send(d,H.x,H.z,q>4?m.N.run*.6:m.N.walk*1.5,d.r+.9);else m.go=null;yield 0}
    m.go=null;while(HUG.with(d))yield 0;
    /* a step back, facing her */
    pose(d,null,.25);yield .1;const w=way(H,p),b=[0,.45,-.45,.9,-.9,1.4,-1.4].map(o=>w+o).find(b=>free(p.x+SN(b)*.5,p.z+CS(b)*.5,d.r)&&free(p.x+SN(b),p.z+CS(b),d.r));
    if(b!==undefined)for(let t=0;t<.55;t+=m.dt){const v=SN(Math.min(1,t/.55)*Math.PI)*2.7;m.slip=[SN(b)*v,CS(b)*v];m.aim=way(p,H);yield 0}
    m.slip=null;m.aim=way(p,H);yield .3;
    pose(d,POSE[d.kind].thanks,.3);d.bye=.8;yield 9}
  function vow_(d){const h=d.mind.h;h.friend=true;if(berserk[d.kind]&&berserk[d.kind].h===h)eased(d.kind);d.mind.was=false;start(d,vow(d),4)}
