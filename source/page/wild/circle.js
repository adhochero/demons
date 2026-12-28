/* ================= setting one free, and taking one home =================
   First comes the slash, always: a worn-out devil still has the smoke on it. Slash through it, and the smoke lets go and pours into her as wisps. What's left is calm.
   If she has none like it yet it stays for a moment, looks at her, and shows a circle: d.offer. Draw that, and it's hers. Or let it be, then it says thank you and goes home.
   After the circle they walk up to each other and she hugs it. Then it takes a step back, the binding lights up under it, and it goes along with her,
   or ahead to the coven if somebody is with her already. The thumb cuts the hug short.
   Nobody gets hugged in the middle of a fight, so as long as others are after her the circle isn't there.
   d.vow: from the closed circle until it's hers. d.bye: how much longer the binding takes */
const owns=k=>sv.bound.includes(k),vowing=()=>demons.some(d=>d.vow),unrest=()=>demons.some(d=>d.mad&&!d.dead&&!d.stun);
/* she's in the middle of something. The others can see that, and wait */
const lull=()=>!!emb||vowing()||TALK.on()||TUTOR.quiet;
/* a ring under it, and round and round it goes, smaller and smaller */
function bindStep(d,dt){const p=d.g.position;d.flash=0;for(const x of d.ms)x.emissive.setHex(x.userData.e);d.sq*=Math.exp(-8*dt);d.b.scale.set(1+.12*d.sq,1-.2*d.sq,1+.12*d.sq);d.b.rotation.x=0;art.act(d,dt,now2,{calm:true});if(d.mind)WILD.dress(d,dt);
  if(Math.random()<30*dt)art.spark(p.x,p.y+.4,p.z,0x9d7bf5,1,2.6,.07);d.bye-=dt;const u=1-Math.max(0,d.bye)/.8;d.g.scale.setScalar(Math.max(.01,1-u*u));d.g.rotation.y+=dt*(4+u*18);
  rune.visible=true;rune.position.set(p.x,p.y+.05,p.z);rune.scale.set(2.6-2*u,1,2.6-2*u);rune.rotation.y=-now2*2.4;if(d.bye<=0)taken(d)}
/* and it's hers. quiet: she went through a door in the middle of it, so it's at the coven when she gets there */
function taken(d,quiet){const k=d.kind,with_=pet||SHADE.who;let two=false;rune.visible=false;d.vow=0;sv.vow=null;gone(d);if(!owns(k)){sv.bound.push(k);fresh=k;TUTOR.give('book');nudge('bookb');/* the second one: the book opens on whoever isn't with her, and shows how to switch */two=TUTOR.tale.second();if(two&&!with_&&!quiet)fresh=sv.bound.find(q=>q!==k)}
  if(with_||quiet){keep();paintBook();if(!quiet)two?say(d.k.n+' is waiting at the apothecary. Tap your grimoire to switch.',6):say(d.k.n+' is waiting for you at the coven.')}else{summon(k,d);say(d.k.n+' is your familiar now! '+PERK[k].d+'.',3.2)}}
//== in
  /* it's calm again, and there's none like it with her yet. It would come along. How long it stays there: a while, but not if she walks off */
  function*offer(d,hugged){const m=d.mind,H=her(),p=at(d),K=POSE[d.kind],look={imp:K.wag,fire:K.open,hexer:K.wave,brute:K.sit,snake:K.sway,spider:K.wait,knife:K.stand,dark:K.sway,storm:K.stare,boss:K.tilt}[d.kind];
    d.offer=1;d.hugged=hugged?1:0;pose(d,look,.35);let left=TUTOR.no('circle')?40:16,far=0;while(left>0&&far<1.2){
      /* she hugs it first, and it goes on asking after that */
      if(HUG.with(d)){let on=0;pose(d,null,.25);m.go=null;peek(d,H,9);while(HUG.with(d)){const q=gapTo(p,H);on=on||HUG.on();if(HUG.on())m.go=null;else{m.aim=way(p,H);if(q>d.r+.62)send(d,H.x,H.z,q>4?m.N.run*.7:m.N.walk*1.7,d.r+.5);else m.go=null}yield 0}if(on)d.hugged=1;far=0;left=Math.max(left,16);yield .2;pose(d,look,.35);continue}
      /* that wasn't quite a circle. It gives her time */if(d.tried){d.tried=0;left=Math.max(left,16)}const q=gapTo(p,H);m.aim=way(p,H);peek(d,H,3);/* nobody asks while there's still somebody after her */if(!unrest()&&!me.down)left-=m.dt;far=q>10||me.down?far+m.dt:0;
      /* a little closer, so you see that it means her */if(q>d.r+2.3&&q<8&&!unrest()){pose(d,null,.2);send(d,H.x,H.z,m.N.walk*1.5,d.r+1.7)}else{m.go=null;pose(d,look,.3)}yield 0}
    m.go=null;d.offer=0;pose(d,null,.3)}
  /* the circle is closed */
  function*vow(d){const m=d.mind,H=her(),p=at(d);peek(d,H,30);m.aim=way(p,H);pose(d,null,.25);mark(d,'heart');yield .25;
    /* a hug, unless they've just had one. She may still be in the middle of a roll or a spell */
    if(!d.hugged){for(let t=0;t<1.4&&!HUG.ask(d,'wild',1);t+=m.dt)yield 0;
      while(HUG.with(d)&&!HUG.on()){const q=gapTo(p,H);m.aim=way(p,H);if(q>d.r+1.1)send(d,H.x,H.z,q>4?m.N.run*.6:m.N.walk*1.5,d.r+.9);else m.go=null;yield 0}
      m.go=null;while(HUG.with(d))yield 0}
    /* a step back, facing her */
    pose(d,null,.25);yield .1;const w=way(H,p),b=[0,.45,-.45,.9,-.9,1.4,-1.4].map(o=>w+o).find(b=>free(p.x+SN(b)*.5,p.z+CS(b)*.5,d.r)&&free(p.x+SN(b),p.z+CS(b),d.r));
    if(b!==undefined)for(let t=0;t<.55;t+=m.dt){const v=SN(Math.min(1,t/.55)*Math.PI)*2.7;m.slip=[SN(b)*v,CS(b)*v];m.aim=way(p,H);yield 0}
    m.slip=null;m.aim=way(p,H);yield .3;
    pose(d,POSE[d.kind].thanks,.3);d.bye=.8;yield 9}
  /* from here on it's hers, even if the page is closed in the middle of the hug: then it waits at the coven */
  function vow_(d){d.offer=0;d.vow=1;sv.vow=d.kind;keep();d.mind.was=false;start(d,vow(d),4)}
