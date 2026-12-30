/* ================= after the end: devils in town =================
   Nobody is afraid of them any more, so they come and hang out, a few at a time. Everybody gets along with exactly the one they used to be afraid of.
   Only kinds she has already helped: a new one is still berserk out there, and until she has been to it whoever is waiting for it says so.
   k: which devil, w: who it's with, n: which of their places in WHO, or me: a place of its own for the two (where they stand, where they look, the corner next to it), at: where the devil is, right and up from the square, yaw: which way it looks.
   always: it's there every time. own: the small one, in front of her house. It lives there and does what the ones in the wild do */
const TOWNIES=[
  {k:'imp',w:'farmer',n:0,at:[4.45,-6.55],yaw:.15},
  {k:'spider',w:'seamstress',n:0,at:[1.75,-8.05],yaw:.30},
  {k:'fire',w:'baker',n:0,at:[-17.35,-7.35],yaw:.35,see:[-19.7,-5.2]},
  {k:'storm',w:'shepherd',n:0,at:[-28.35,16.75],yaw:1.25},
  {k:'dark',w:'girl',me:[9.7,-2.2,11.2,-2.5,'v1'],at:[11.35,-2.45],yaw:.30},
  {k:'brute',w:'woodcutter',me:[25.2,5.4,26.8,4.8,'h2'],at:[26.9,4.7],yaw:.35},
  {k:'hexer',w:'innkeeper',n:0,at:[-1.7,7.6],yaw:1.15,far:4.4},
  {k:'snake',w:'hunter',me:[12.5,-10.1,14,-10.6,'e2'],at:[14.15,-10.45],yaw:.30},
  {k:'knife',at:[1.25,-12.5],yaw:2.0},
  {k:'boss',w:'digger',n:3,at:[50.7,28.9],yaw:.25,see:[49.5,29.7],always:1},
  {k:'cherub',at:[-88.4,-90.4],yaw:.45,R:3.2,own:1}];
/* who is here today. A few at a time, whoever hasn't been here for the longest comes first */
const TOWNED={now:new Set(),near:false,left:-999,seen:{},all:[],
  of:w=>TOWNED.all.find(g=>g.pal.w===w),
  here:g=>sv.ch>11&&(g.pal.own?!sv.bound.includes('cherub'):!!g.pal.always||TOWNED.now.has(g)),
  step(){const n=!room&&sv.ch>11&&Math.hypot(P.position.x,P.position.z)<86;if(n&&!TOWNED.near&&(now2-TOWNED.left>90||!TOWNED.now.size))TOWNED.pick();if(n)TOWNED.left=now2;TOWNED.near=n},
  pick(){const l=TOWNED.all.filter(g=>!g.pal.own&&!g.pal.always&&met(g.kinds[0])).map(g=>[g,(TOWNED.seen[g.i]||0)+dice()*.5]).sort((a,b)=>a[1]-b[1]).slice(0,4).map(q=>q[0]);TOWNED.now=new Set(l);for(const g of l)TOWNED.seen[g.i]=now2},
  /* is one of them standing there */
  in:(x,z,r)=>TOWNED.all.some(g=>{const d=g.who[0].d;return!!d&&d.g.visible&&Math.hypot(d.g.position.x-x,d.g.position.z-z)<r+d.r}),
  /* where the other one of the two has to be */
  place(p){const g=TOWNED.of(p.kind);return g&&g.on&&g.who[0].d&&g.pal.n!==undefined?[g.pal.n]:null},
  /* somebody else's spot, as long as there are two of them */
  taken:(p,s)=>TOWNED.all.some(g=>g.on&&g.who[0].d&&g.pal.w&&g.pal.w!==p.kind&&(Math.hypot(g.x-s.x,g.z-s.z)<1.9||g.pal.spot&&Math.hypot(g.pal.spot.x-s.x,g.pal.spot.z-s.z)<1.3)),
  /* it has just come: whoever it's with is there, too. If she can't see either of the two places, right away */
  call(g){for(const o of TOWN.folk)if(o.kind!==g.pal.w&&!o.path&&!o.led&&!o.far&&!LINES.waits(o)&&TOWNED.taken(o,o))o.t=0;const p=g.pal.w&&TOWN.folk.find(o=>o.kind===g.pal.w);if(!p||p.led||p.far||p.talk||p.x>9e3||!LINES.waits(p)||LINES.waits(p)[0]!==g.pal.n)return;const s=p.day[g.pal.n],see=(x,z)=>{const[a,b]=onScreen(x,.8,z);return a>-50&&a<cw+50&&b>-70&&b<ch+60};if(p.n===g.pal.n&&!p.path)return;
    if(!see(p.x,p.z)&&!see(s.x,s.z))Object.assign(p,{n:g.pal.n,x:s.x,z:s.z,yaw:s.at,path:null,run:null,act:s.act,t:s.t0,since:0,stuck:0,v:0});else p.t=0},
  /* what they say about it. There, or still waiting for theirs */
  WITH:{farmer:[[['It ate my whole basket. The basket, too.'],['Tomorrow I’ll bring two!','happy']],[['Look, it sits! I said “sit”, and it sat!','happy'],['All right, I said “shoo”. But it sat.']]],
    seamstress:[[['She holds my yarn now.','happy'],['With eight legs you never drop a stitch.','happy']],[['She made me a scarf, dear. It’s forty feet long.'],['It’s lovely.','happy']]],
    baker:[[['It lights my oven every morning.','happy'],['After that it wants a hug. I leave the oven gloves on.','happy']],[['I’ve never had such a good crust!','happy']]],
    shepherd:[[['Ten sheep! This one crackles when you pet it.','happy']],[['I pet it before it rains.'],['And after that I comb my hair again.','happy']]],
    girl:[[['We’re playing hide and seek. It always wins.','happy'],['It’s the dark. That isn’t fair!']],[['It looked under my bed for me.'],['There was nothing there. It was so relieved!','happy']]],
    woodcutter:[[['It carries my logs. All of them at once.','happy'],['And then it takes a nap on them.']],[['It hugged me this morning. Something went crack.'],['That was my back. It’s better now!','happy']]],
    innkeeper:[[['It juggles my plates, love. It hasn’t dropped a single one yet.','happy'],['Well. Now it has.']],[['Everybody comes for the show now. And then they stay for the soup.','happy']]],
    hunter:[[['I told it I’m sorry. It stuck its tongue out.'],['I think that means it’s all right.','happy']],[['We don’t talk much. That suits us both.']]],
    digger:[[['It looks after the flowers now.'],['I’ve never had such a quiet helper.','happy']],[['It carried him home, all by itself.'],['It only stopped once, to look at some flowers.','happy']]]},
  WAITS:{woodcutter:[[['The others all have one now.'],['Mine’s still out there, roaring. It must be lonely.']]],innkeeper:[[['Everybody has one now, love.'],['Do you think there’s one out there for me, too?']]],baker:[[['I put a cushion next to the oven.'],['In case one of the hot ones comes by one day.','happy']]],hunter:[[['I’m looking for one that lets me say sorry.'],['The snakes just hiss and leave.']]]},
  lines(p,then){const g=TOWNED.of(p.kind);if(!g||g.pal.own)return then;const k=g.kinds[0],l=g.on&&g.who[0].d&&g.who[0].d.g.visible?TOWNED.WITH[p.kind]:!met(k)?TOWNED.WAITS[p.kind]:null;return l?[...l,...then]:then}};
