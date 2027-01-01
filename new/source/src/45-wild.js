/* ================= devils in the wild =================
   Every group has a home: a piece of country it keeps to, with the trees, stones and bushes that happen to stand there. Nobody walks a route.
   Each kind has habits, small things it does by itself with whatever is around, and now and then the group does something together.
   They look up when she comes near, each in its own way, and the calm ones never start a fight. */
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
  {k:'boss',w:'digger',n:3,at:[-4.4,-66.6],yaw:.25,see:[-5.6,-65.8],always:1},
  {k:'cherub',at:[-88.4,-90.4],yaw:.45,R:3.2,own:1}];
/* who is here today. A few at a time, whoever hasn't been here for the longest comes first */
const TOWNED={now:new Set(),near:false,left:-999,seen:{},all:[],
  of:w=>TOWNED.all.find(g=>g.pal.w===w),
  here:g=>TUTOR.tale.over&&(g.pal.own?!sv.bound.includes('cherub'):!!g.pal.always||TOWNED.now.has(g)),
  step(){const n=!room&&TUTOR.tale.over&&Math.hypot(P.position.x,P.position.z)<86;if(n&&!TOWNED.near&&(now2-TOWNED.left>90||!TOWNED.now.size))TOWNED.pick();if(n)TOWNED.left=now2;TOWNED.near=n},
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
/* where they live: which devil, how many, then right and up from the village square */
const HOMES=[
  /* the west and the marsh */ ['imp',3,-92,21],['spider',1,-119,45],['imp',3,-130,72],['brute',1,-118,-8],['snake',2,-151,-38],['snake',1,-141,-75],['hexer',1,-113,-85],['fire',2,-70,-99],['snake',1,-184,-60],['spider',1,-180,8],['dark',1,-76,-50],['hexer',1,-98,62],['dark',1,-172,48],['hexer',2,-197,89],['snake',1,-71,101],
  /* south, by the lake. Nobody lives by the church */ ['storm',2,-10,-107],['snake',1,-62,-112],['imp',3,22,-82],['storm',3,13,-61],['hexer',1,48,-117],
  /* the far farm and the travelling show */ ['hexer',3,99,-112],['brute',1,141,-74],['imp',2,122,-31],['knife',1,94,-16],['imp',3,165,10],['snake',1,85,-57],['knife',2,186,-60],
  /* the meadow and the east */ ['storm',2,140,36],['fire',2,92,25],['storm',5,127,78],['imp',2,154,86],['imp',3,170,133],['spider',1,190,112],['brute',1,169,184],['hexer',2,135,206],['knife',2,121,247],['hexer',2,94,232],['spider',1,100,275],['dark',1,164,235],['spider',1,96,148],['knife',1,136,155],['storm',2,189,56],['imp',2,60,75],
  /* the north */ ['fire',2,59,217],['fire',3,12,229],['storm',3,-12,184],['knife',2,19,171],['imp',4,10,132],['brute',1,8,95],['spider',1,-27,82],['snake',1,-53,212],['brute',1,-52,283],['imp',3,54,122],['storm',2,62,178],['hexer',1,-35,135],['imp',3,27,274],['fire',2,-23,249],
  /* the deep forest */ ['spider',1,-90,227],['imp',3,-125,227],['spider',1,-140,182],['knife',1,-118,157],['brute+imp',2,-110,122],['dark',2,-164,122],['imp',2,-175,156],['dark',2,-186,197],['hexer',1,-135,270],['snake',1,-95,154],['dark',1,-187,248],['imp',2,-99,288],
  /* and the ones that only come out at night, much closer to the houses than they'd ever dare to come by day: between her place and the church, by the lane, past the last lantern, at the ends of the streets, by the docks */
  ['imp',3,-70,-70],['dark',1,-50,-38],['hexer',1,-52,30],['imp',3,6,80],['spider',1,-70,64],['hexer',1,54,-6],['imp',2,40,-64],['storm',2,-24,-104],['dark',1,38,30],
  /* by the old ruin, all by itself. It stays on this side of the wall, where she can see it */ ['boss',1,148,249.5,259.3]];
/* walk, run: metres a second. turn: how fast it can turn. roam: how far from home it goes. see: how near she has to be before it looks up.
   help: when she hits one, how likely the closest friend joins in, and then the next. Whoever doesn't, runs. Tough ones and loners get no help */
const NATURE={
  imp:{walk:1.3,run:3.9,turn:7,roam:9,see:8.5,help:[.55,.4]},
  brute:{walk:.85,run:2.8,turn:2.6,roam:10,see:7,help:[]},
  hexer:{walk:1.1,run:2.9,turn:6,roam:8,see:9,help:[.35]},
  fire:{walk:1.2,run:3.4,turn:7,roam:8.5,see:8.5,help:[.45]},
  dark:{walk:.8,run:2.7,turn:4,roam:8,see:9,help:[]},
  snake:{walk:.85,run:2.2,turn:3,roam:8,see:6.5,help:[]},
  spider:{walk:.9,run:3.2,turn:4,roam:8.5,see:7.5,help:[]},
  knife:{walk:1.2,run:3.6,turn:6,roam:8,see:8,help:[.6]},
  storm:{walk:.9,run:3.6,turn:4.5,roam:11,see:8,help:[.3]},
  boss:{walk:.7,run:2.3,turn:2.2,roam:9,see:9,help:[]},
  cherub:{walk:1.15,run:3.8,turn:6,roam:3.2,see:8,help:[]},
  fallen:{walk:.7,run:2.6,turn:2.2,roam:1,see:0,help:[]}};
/* never more than this many at her at once, unless she hits yet another one herself */
const GANG=3;
/* the wild has its own dice, so a fight never depends on what goes on around it */
let luck=1+Math.floor(performance.now()*997)%2147483645;const dice=()=>(luck=luck*16807%2147483647)/2147483647;
const packs=[...HOMES,...TOWNIES.map(p=>[p.k,1,p.at[0],p.at[1],1e9,p])].map(([kinds,n,r,f,top=1e9,pal=null],i)=>{const k=kinds.split('+');return{i,n,top,pal,kinds:Array.from({length:n},(_,j)=>k[Math.min(j,k.length-1)]),x:RT.x*r+F.x*f,z:RT.z*r+F.z*f,R:pal?pal.R||1.6:NATURE[k[0]].roam,on:false,spots:null,play:null,t:0,meet:0}});TOWNED.all=packs.filter(g=>g.pal);
/* one entry for each devil: whose home, and its body while she is near. free: she has helped it. back: when somebody comes again after she took one away. That's only in town, and when the one she took goes home */
const haunts=packs.flatMap(g=>g.kinds.map((kind,j)=>({kind,pack:g.i+1,g,j,x:g.x,z:g.z,d:null,on:false,back:0,free:false})));for(const g of packs)g.who=haunts.filter(h=>h.g===g);
for(const n of sv.free){const g=packs[n>>5];if(g)g.who.forEach((h,j)=>{if(n>>j&1)h.free=h.friend=true})}
/* the number of one of them, and is it the one that lives with her now */
const num=h=>h.g.i*32+h.j,with_=h=>!h.g.pal&&sv.bound.includes(h.kind)&&sv.from[h.kind]===num(h);
/* she has helped this one, and that's remembered: 32 times the number of its home, plus a bit for each of them */
function marks(h){h.free=h.friend=true;const i=h.g.i,l=sv.free.filter(n=>n>>5!==i);let m=0;h.g.who.forEach((o,j)=>{if(o.free)m|=1<<j});l.push(i*32+m);sv.free=l}
/* the closest home of one like that. free: of one she has helped already, or of one she hasn't */
const nearOne=(kind,x,z,free)=>{let b=null,l=1e9;for(const h of haunts){if(h.kind!==kind||h.g.pal||h.free!==free||with_(h))continue;const q=Math.hypot(h.g.x-x,h.g.z-z);if(q<l){l=q;b=h}}return b};
/* the ones she has helped in the story so far, each at home where it happened. That's for a game from before they had one, and for starting in the middle */
function kin_(){const d=(...l)=>l.some(k=>sv.did.includes(k)),helps=(kind,n,r,f)=>{const x=RT.x*r+F.x*f,z=RT.z*r+F.z*f,g=packs.filter(g=>!g.pal&&g.kinds.includes(kind)).sort((a,b)=>Math.hypot(a.x-x,a.z-z)-Math.hypot(b.x-x,b.z-z))[0];let c=0;for(const h of g.who)if(h.kind===kind&&c<n){if(!h.free)marks(h);c++}};
  if(sv.know.includes('smoke'))helps('imp',1,-57.2,-84.3);if(sv.mill>1)helps('spider',1,-46,81);if(d('cloud','sheep'))helps('storm',2,130.4,48.8);if(d('fire'))helps('fire',1,13.2,230);if(d('bear','tame','wood'))helps('brute',1,-118.2,-1.7);if(d('clown','laughed','show'))helps('hexer',1,98,-107);
  if(d('dark','girl'))helps('dark',1,-185.6,205.6);if(d('snake','shed','marsh'))helps('snake',1,-149.8,-57.2);if(d('calmed','death'))helps('boss',1,155.5,247.7);
  for(const k of sv.bound)if(sv.from[k]===undefined){const h=nearOne(k,0,0,true);if(h)sv.from[k]=num(h)}sv.kin=1}
if(!sv.kin)kin_();
/* has she ever calmed one of these down */
const met=k=>sv.met.includes(k)||owns(k)||k==='cherub'&&sv.did.includes('small');
/* a game from before that was written down: what she must have met by now */
const metBefore=()=>{const l=new Set(sv.bound),d=k=>sv.did.includes(k);for(const n of sv.free){const g=packs[n>>5];if(g)for(const k of g.kinds)l.add(k)}if(sv.know.includes('smoke'))l.add('imp');if(sv.mill>2)l.add('spider');if(d('cloud')||d('sheep'))l.add('storm');if(d('fire'))l.add('fire');if(d('tame')||d('bear'))l.add('brute');if(d('clown'))l.add('hexer');if(d('dark')||d('girl'))l.add('dark');if(d('snake'))l.add('snake');if(d('calmed')||d('death'))l.add('boss');return[...l]};if(!sv.met)sv.met=metBefore();
/* is it out for the moment. Out there they're either berserk, or she has helped them. If one is neither it isn't there, and the one that's with her isn't, either */
const out=h=>h.back>now2||with_(h)||/* the meadow right behind the churchyard: before the end nobody dares to come that close to the houses by day, not even the calm ones */(h.g.i===17||h.g.i===18)&&!TUTOR.tale.over||h.kind==='boss'&&(sv.bound.includes('boss')||!TUTOR.tale.over||/* after the end it's in the churchyard, with its friend */!h.g.pal)||TUTOR.tale.quiet(h.g)||(h.g.pal?!TOWNED.here(h.g)||!met(h.kind):nightly(h.g)&&!DAY.night&&!(sv.mood<0&&lot(h.g)<.6)||!h.free&&!h.g.fear&&!met(h.kind));
/* bodies are used again by whoever lives where she is */
const spare={};
function hush(h){h.on=false;const d=h.d;h.d=null;if(!d)return;d.chore=0;WILD.leave(d);d.fear=0;d.easy=false;d.dark.value=0;fogOff(d);d.g.visible=false;clearOf(d);const i=demons.indexOf(d);if(i>=0)demons.splice(i,1);if(target===d)target=null;(spare[h.kind]||(spare[h.kind]=[])).push(d)}
function newBody(h){spawn(h.kind,h.pack,h.x,h.z);const d=demons.pop();d.g.visible=false;(spare[h.kind]||(spare[h.kind]=[])).push(d)}
/* a home comes to life well before she can see it. Bodies that are missing are made one at a time, so nothing stutters. now: all at once, while the screen is dark */
let stirT=0;function stir(dt,now){stirT-=dt;if(stirT>0&&!now)return;stirT=.1;const p=P.position;
  if(TUTOR.on)return;TOWNED.step();for(const g of packs){const q=Math.hypot(p.x-g.x,p.z-g.z);/* whoever has kept out of the story's way only comes back once she has been somewhere else */if(q<110&&TUTOR.tale.quiet(g))g.later=true;else if(g.later&&(now||q>52)){g.later=false;moodOf(g)}if(!g.on&&(q>62||g.later))continue;const who=g.who;
    if(!g.on){const here=who.filter(h=>!out(h));for(const h of here){const n=here.filter(o=>o.kind===h.kind).length;while((spare[h.kind]||[]).length<n){newBody(h);if(!now)return}}if(q<48&&here.length)WILD.settle(g,here)}
    else if(q>64&&!who.some(h=>h.d&&h.d.mad))WILD.away(g,who);
    else for(const h of who){if(h.on&&h.d.dead)hush(h);if(!h.on&&!out(h)){if(!(spare[h.kind]||[]).length){newBody(h);return}WILD.moveIn(h)}}}}
/* everybody off, when she goes through a door */
function empty(){for(const g of packs)if(g.on)WILD.away(g,g.who)}
/* while she is at home, bodies for the biggest groups are made ahead */
const STOCK={imp:5,storm:5,hexer:3,fire:3,knife:2,dark:2,snake:2};let stockT=2;function stock(dt){if((stockT-=dt)>0)return;stockT=.7;for(const kind in STOCK)if((spare[kind]||[]).length<STOCK[kind])return newBody({kind,pack:0,x:0,z:0})}

/* ================= fear =================
   The village has been scared for so long that its fear has soaked into nearly everything out there. A devil that carries too much of it goes berserk: dark smoke all over it,
   and it goes for anybody who comes close. At the beginning that's most of them. But they don't like the roads, and whoever stays on one can walk right past them.
   Wear one out, slash the smoke off, and it is itself again. Nothing else helps: what's on it doesn't go away by itself. So whoever is calm out there is one she has helped.
   Once people stop being afraid of a kind no more of them go berserk, but the ones that already are stay that way until she gets there. And it takes a while until people stop, see fears below.
   The calm ones can't be hurt, spells pass them by. The smoke is what the wisps are */
/* the spots in their home that berserk ones keep to: right and up from the village square. The first one is for the worst of them. page/dens.py finds them: off the roads, but in sight of them wherever that works. The five homes without any, right by her place or by the lake road, are empty until one she has helped moves in there */
const DENS={0:[[-88.2,22.4],[-85.7,24.3],[-90.7,24.3]], 1:[[-111.7,46.3]], 2:[[-128,71],[-126.8,68],[-129.8,74]], 3:[[-118.8,-1.6]], 4:[[-156.4,-27.8],[-154.1,-25.5]], 8:[[-184,-60]], 9:[[-180.5,8.1]], 10:[[-76,-50]], 11:[[-95.6,64.4]], 12:[[-172,48]], 13:[[-197.6,89.6],[-194.4,89.2]], 14:[[-71,101]], 15:[[-10,-107],[-7.7,-104.7]], 16:[[-62.6,-110.2]], 19:[[42,-118.2]], 20:[[98.4,-116.2],[100,-113.4],[95.6,-117.8]], 21:[[141.4,-73]], 22:[[125.2,-21.2],[122.9,-18.9]], 23:[[94,-16]], 24:[[165.2,10.2],[167.7,8.3],[166.4,13.2]], 25:[[85.6,-56.4]], 26:[[186,-60],[189.2,-60.4]], 27:[[151.4,40.8],[149.5,43.3]], 28:[[81.3,31.1],[78.1,31.5]], 29:[[122.8,72.6],[121.2,69.8],[125.3,74.5],[119.6,72.6],[122.4,75.8]], 30:[[154.8,86.8],[158,86.4]], 31:[[175,130.2],[178.2,129.8],[172,129]], 32:[[193.1,110.9]], 33:[[166.4,183.8]], 34:[[144.6,209],[141.8,210.6]], 35:[[122.2,257.8],[119.4,256.2]], 36:[[94,232],[95.9,229.5]], 37:[[100.1,275.1]], 38:[[164,235]], 39:[[96.1,148.1]], 40:[[136,155]], 41:[[190.2,56.6],[193.4,56.2]], 42:[[60.2,75.2],[58.3,77.7]], 43:[[59.7,217.7],[60.1,214.5]], 44:[[12.1,229.1],[14.4,231.4],[15.2,228.3]], 45:[[1.8,189.4],[3.4,186.6],[-0.1,191.9]], 46:[[19,168],[19.4,164.8]], 47:[[4.8,123.8],[4,120.7],[5.6,126.9],[1.6,124.2]], 48:[[9,95.4]], 49:[[-14.9,84.5]], 50:[[-53,211.4]], 51:[[-52.2,282.8]], 52:[[55.4,122.2],[53.5,124.7],[57.7,124.5]], 53:[[62,178],[62.4,174.8]], 54:[[-35.6,134.4]], 55:[[27.2,273.6],[26.8,276.8],[28.8,270.8]], 56:[[-22.9,249.1],[-22.5,245.9]], 57:[[-89.9,227.1]], 58:[[-133.2,235],[-135.5,232.7],[-130,234.6]], 59:[[-136.9,186.3]], 60:[[-112.6,155.8]], 62:[[-159.2,113.6],[-158,110.6]], 63:[[-180.8,156.8],[-179.2,159.6]], 64:[[-176.4,191],[-176.4,187.8]], 65:[[-134.4,270.6]], 66:[[-90.2,146.8]], 67:[[-187,248]], 68:[[-98.8,287.6],[-97.2,284.8]], 69:[[-69.8,-73.4],[-68.2,-70.6],[-73,-73]], 70:[[-45.8,-38]], 71:[[-53.2,22.8]], 72:[[6.2,78.4],[8.5,80.7],[4.6,75.6]], 73:[[-69.9,64.1]], 74:[[54,-6]], 75:[[30,-70.4],[27.9,-67.6]], 76:[[-32.4,-98],[-35.5,-97.2]], 77:[[33.2,21.6]], 78:[[155.5,247.7]]};
/* how near she can come before it goes for her. They don't like the roads: whoever stays on one is left alone, unless she all but runs into one */
/* and at night they're out for it: they see her from further away, and not even the road helps. Lightning and its herd are always like that */const GOES=8,PASSES=2.4,/* two steps next to it still count: nobody walks in the middle all the time, and everybody cuts a corner */onRoad=()=>{const{x,z}=P.position;if(art.pathAt(x,z)<.9)return true;for(let i=0;i<8;i++)if(art.pathAt(x+Math.sin(i*.785)*1.5,z+Math.cos(i*.785)*1.5)<.9)return true;return false};
/* every home where they are berserk. The key is its number in HOMES. h: the worst of them, x, z, r, f: where, told, seen: does she know about it */
const berserk={},SEEN=new Set(sv.seen);let fearT=0;
/* ---- how many of them are sick ----
   That depends on how the village is doing (TUTOR.tale.vil: 0 at first, 1 better days, 2 after the sermon, 3 nobody talks to her, 4 the last night, 5 after the end), and at night it's always worse. Each home is either sick or it isn't, and that changes from one day to the next, and again when it gets dark.
   One she has never met is always sick the first time. One she has dispelled is well for a while, but only those that are bound are safe for good: AGAIN is how likely the others are to catch it again.
   Some homes are only for the night, and those are a lot closer to the houses */
const SICK=[[.55,.9],[.20,.55],[.60,.95],[.80,1],[1,1],[.10,.28]],AGAIN=[.35,.15,.55,.8,1,.06],NIGHTLY=69,nightly=g=>!g.pal&&g.i>=NIGHTLY&&g.i<NIGHTLY+9,
  /* what last night did to today, see sv.mood */mood_=p=>DAY.night?p:sv.mood>0?p*.3:sv.mood<0?Math.max(.6,p*1.7):p,
  lot=g=>{const n=Math.sin(g.i*12.9898+(sv.day||0)*78.233+7.1)*43758.5453;return n-Math.floor(n)},
  sick=g=>sv.ch<99&&(!met(g.kinds[0])||lot(g)<mood_((SICK[TUTOR.tale.vil]||SICK[0])[DAY.night?1:0])),
  over=g=>!sick(g),/* somebody has met this one, see WORRY */due=g=>{const q=WORRY.now();return!!q&&q.i===g.i&&q.st<2};
/* how many of those in there still have too much of it. Whoever keeps out of the story's way isn't there at all, but nobody disappears before her eyes */
const restless=g=>!TUTOR.on&&!!DENS[g.i]&&(!nightly(g)||DAY.night||sv.mood<0&&lot(g)<.6)&&(g.on?!!g.fear||sick(g):!g.later&&!TUTOR.tale.quiet(g)&&(sick(g)||due(g)))&&g.kinds[0]!=='boss',ragers=g=>restless(g)?g.who.filter(h=>!h.free&&!with_(h)):[];
/* it's a new day, or it got dark */
const WILD_={turn(){for(const h of haunts)if(h.free&&!with_(h)&&!h.g.pal&&dice()<(AGAIN[TUTOR.tale.vil]||0))h.free=h.friend=false;sv.free=[];for(const g of packs)for(const h of g.who)if(h.free){marks(h);break}
  for(const g of packs){if(g.pal)continue;/* whoever she can't see right now is different the next time she comes by */if(g.on&&!g.who.some(h=>h.d&&(h.d.mad||h.d.g.visible&&dist2(h.d.g.position,P.position)<26)))WILD.away(g,g.who);if(!g.on){if(g.fear&&!g.fear.guest){g.fear=null;delete berserk[g.i]}moodOf(g)}}chartFear()}};
function fearStep(dt){if((fearT-=dt)>0)return;fearT=.5;if(!(told&2))for(const d of demons)if(d.fear&&d.mad&&!d.stun&&dist2(d.g.position,P.position)<12.5){told|=2;say('Roll out of the red.',3.5)}for(const g of packs)moodOf(g)}
/* what it's like at one of their homes right now */
function moodOf(g){const l=ragers(g),b=g.fear;if(b&&b.guest)return;
  if(!l.length){if(b){g.fear=null;delete berserk[g.i];chartFear();if(g.who.every(h=>h.free))WORRY.calmed(g.i)}return}
  if(!b){const[r,f]=MILL.den(g)||DENS[g.i][0];g.fear=berserk[g.i]={g,h:l[0],x:RT.x*r+F.x*f,z:RT.z*r+F.z*f,r,f,kind:g.kinds[0],told:false,seen:SEEN.has(g.i)};chartFear()}
  else if(!l.includes(b.h))b.h=l[0]}
/* where in there it rages */
const denOf=h=>{const g=h.g,l=DENS[g.i],b=g.fear,n=b&&b.h===h?0:Math.max(1,g.who.indexOf(h)),q=n&&l&&(l[n]||l[l.length-1]);return q?{x:RT.x*q[0]+F.x*q[1],z:RT.z*q[0]+F.z*q[1]}:{x:b.x,z:b.z}};
/* she has dispelled this one. One that was only there for the story gets a home, too: the closest one of its kind that she hasn't helped yet turns out to be this one. first: it has just happened. Without that it was calm when it came, so it has been counted before */
function eased(h,first){
  if(h.g.i<0){if(h.as)return;/* where it was when she met it, not where they ended up */const o=!first&&nearOne(h.kind,h.x,h.z,true)||nearOne(h.kind,h.x,h.z,false);if(!o)return;h.as=o;if(!o.free){marks(o);moodOf(o.g)}return}
  if(h.free)return;marks(h);moodOf(h.g)}

/* the smoke on a devil: as many wisps as she'll get out of it, going round and round, and more smoke rising off its back */
function fogOn(d,from){d.fog=[];d.fogT=0;const n=d.easy?2:Math.min(5,PERK[d.kind].soot),p=(from||d).g.position;for(let i=0;i<n;i++)d.fog.push({o:art.wisp(),a:i/n*6.283+dice()*.6,h:i*2.1+dice(),x:p.x,z:p.z,y:p.y,k:from?0:1})}
function fogOff(d){if(!d.fog)return;for(const q of d.fog)q.o.userData.fade=.001;d.fog=null}
function fogStep(dt){for(const d of demons){if(d.ash!==undefined)continue;/* the big one has its own */if(d.god){d.dark.value+=((d.god.ph>1?.30:0)-d.dark.value)*(1-Math.exp(-4*dt));fogOff(d);continue}const on=d.fear>0&&!d.dead,/* how much of it is still on it: the less there is, the more you see of the devil itself */left=Math.max(0,Math.min(1,d.hp/(d.max||1)));d.dark.value+=((on?d.bye>0?0:d.stun?.20+left*.6:(d.easy?.22:.26)+(d.easy?.63:.74)*left+(d.rage?.10:0):0)-d.dark.value)*(1-Math.exp(-(on?4.5:4.5)*dt));
    if(!on||!d.g.visible||dist2(d.g.position,P.position)>(d.easy?18:26)){fogOff(d);continue}const p0=d.g.position;if(!d.fog)fogOn(d);
    /* and the fewer wisps go round and round it. Two stay until she dispels it */
    {const n=d.easy?2:Math.min(5,PERK[d.kind].soot),m=Math.max(Math.min(2,n),Math.ceil(n*left));while(d.fog.length>m)d.fog.pop().o.userData.fade=.001;if(d.fog.length<m&&!d.stun)d.fog.push({o:art.wisp(),a:d.fog.length/n*6.283+dice()*.6,h:d.fog.length*2.1+dice(),x:p0.x,z:p0.z,y:p0.y,k:0})}
    const p=d.g.position,h=d.k.h,low=d.low=(d.low||0)+((d.stun?1:0)-(d.low||0))*(1-Math.exp(-5*dt)),s=d.g.scale.x;
    d.fog.forEach((q,i)=>{q.k=Math.min(1,q.k+dt*1.7);const t=(now2+q.h)*(1+i*.07),a=q.a+now2*3,r=(d.r*1.02+.20+.07*Math.sin(t*1.7))*(1-.12*low)*s,y=(h*(.50+.40*Math.sin(t*1.25))*(1-.42*low)+.1)*s,u=q.k*q.k*(3-2*q.k);
      q.r=r;q.at=a;q.o.position.set(q.x+(p.x+Math.sin(a)*r-q.x)*u,q.y+(p.y-q.y)*u+y,q.z+(p.z+Math.cos(a)*r-q.z)*u)});
    if(d.bye>0)continue;d.fogT-=dt*(d.stun||d.rage?1:.40+.60*left);while(d.fogT<=0){d.fogT+=d.stun?.11:d.rage?.055:d.easy&&!d.mad?.15:.075;
      if(dice()<.24){const a=dice()*6.283;art.smoke(p.x+Math.sin(a)*d.r*.8,p.y+.12,p.z+Math.cos(a)*d.r*.8,Math.sin(a)*.75,-.25,Math.cos(a)*.75,.46+d.r*.36,1.5+dice()*.7,.55);continue}
      /* behind it, so its eyes stay clear */
      const b=d.r*(.30+dice()*.55),c=(dice()-.5)*d.r*2;art.smoke(p.x+F.x*b+RT.x*c,p.y+h*(.30+.66*dice())*(d.stun?.6:1),p.z+F.z*b+RT.z*c,RT.x*.22+(dice()-.5)*.3,.75+dice()*.6,RT.z*.22+(dice()-.5)*.3,.34+d.r*.46+dice()*.18,1.7+dice()*.8,d.stun?.5:.8)}}}
/* every hit knocks some of it off */
function knock(d,n){SND.play('wisp',{x:d.g.position.x,z:d.g.position.z,v:.38,gap:.16,at:.06});const p=d.g.position,a=Math.atan2(p.x-P.position.x,p.z-P.position.z);for(let i=0,k=Math.min(8,3+n/8|0);i<k;i++){const b=a+(dice()-.5)*2.1,v=1.5+dice()*2.3;art.smoke(p.x+Math.sin(b)*d.r*.7,p.y+d.k.h*(.35+dice()*.5),p.z+Math.cos(b)*d.r*.7,Math.sin(b)*v,.5+dice()*1.1,Math.cos(b)*v,.32+dice()*.26,.7+dice()*.5,.95)}}
/* the last of it comes off. The devil is still there, and it is itself again */
function freed(d){const p=d.g.position,a=d.yaw,q=d.sq;for(let i=0;i<12;i++){const b=i/12*6.283,v=1.4+dice()*1.6;art.smoke(p.x+Math.sin(b)*d.r*.6,p.y+d.k.h*(.2+dice()*.6),p.z+Math.cos(b)*d.r*.6,Math.sin(b)*v,.7+dice()*1.2,Math.cos(b)*v,.40+dice()*.3,.8+dice()*.6,.95)}
  d.home={x:p.x,z:p.z};reset(d);d.yaw=a;d.sq=q;if(!d.mind)return;MILL.calmed(d);WILD.freed(d)}
/* people's fear on its way to the one that can't take any more of it: dark wisps that fly past her now and then, always towards it. Whoever follows them finds it */
const flow=[];let flowT=1;
function flowStep(dt){for(let i=flow.length;i--;){const w=flow[i];w.t+=dt;const u=w.t/w.T;if(u>=1||room){if(room)w.o.userData.fade=.55;flow.splice(i,1);continue}if(!w.f&&w.T-w.t<.5){w.f=1;w.o.userData.fade=.001}
    const l=w.v*w.t,s=w.s*(1-.45*u)+Math.sin(w.t*2.6+w.h*9)*.45;w.o.position.set(w.x+w.dx*l+w.dz*s,w.h+Math.sin(w.t*3.1+w.h*5)*.22+ground(w.x+w.dx*l,w.z+w.dz*l),w.z+w.dz*l-w.dx*s);
    if((w.p-=dt)<0){w.p+=.13;const p=w.o.position;art.smoke(p.x,p.y,p.z,w.dx*.9,.05,w.dz*.9,.30+dice()*.22,1.1+dice()*.6,.5)}}
  if(room||trip||(flowT-=dt)>0)return;let b=null,q=46;for(const k in berserk){const e=berserk[k];if(!e.told)continue;const d=e.h.d,p=d?d.g.position:e,l=Math.hypot(p.x-P.position.x,p.z-P.position.z);if(d&&(d.mad||d.stun||d.offer)){flowT=1;return}if(l<q){q=l;b=p}}
  if(!b||q<11){flowT=.5;return}const u=(q-11)/35,x=(b.x-P.position.x)/q,z=(b.z-P.position.z)/q,v=6+dice()*1.6,l=Math.min(16,q+5.5);flowT=.55+.95*u+dice()*.3;
  flow.push({o:art.wisp(),t:0,T:l/v,v,dx:x,dz:z,x:P.position.x+vel.x*.9-x*6.5,z:P.position.z+vel.z*.9-z*6.5,s:(dice()<.5?-1:1)*(1.1+dice()*2.6),h:.95+dice()*.9,p:0})}

