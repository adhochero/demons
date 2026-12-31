/* ================= the people who need something =================
   That's her job. Somebody knocks while she's at home, or stops her in the village: they've cut themselves, they can't sleep, they fell out of a tree. She looks it up in the recipe book, finds what goes in, brews it and hands it over.
   Whoever came to her door comes back to pick it up. Whoever asked in the village is somewhere around the square. If she already has it in her bag they get it right away, so it's a good idea to have a few things at home.
   sv.jobs: i: which one of these, st: 0 they're about to ask, 1 she said yes, door: they came to her place. sv.cures: how many she has helped so far. sv.heard: which ones she had already.
   sv.read: the pages of the recipe book she has seen. The first time she has to look up what helps, after that she knows
   j.g: what they'll give her for it, see GIFTS. They say so before she says yes
   w: who, k: what helps, ask: what happened, q: what they'd like to have, thx: what they say when it works */
const JOBS=(()=>{
  const ALL=[
    {w:'farmer',k:'balm',ask:[['A pumpkin fell on my foot. A big one.','scared'],['It wasn’t an accident. It was looking at me.']],q:'Do you have something for bruises, dear?',thx:[['Oh, that’s better!','happy'],['Now I’ll go and have a word with that pumpkin.']]},
    {w:'farmer',k:'rub',ask:[['My back and I aren’t talking anymore.'],['I say up, and it says no.','scared']],q:'Do you have something for a sore back?',thx:[['It says yes! Quick, where are my carrots?','happy']]},
    {w:'woodcutter',k:'plaster',ask:[['I was fighting with a tree. The tree won.','scared']],q:'Do you have something for a cut?',thx:[['Thank you. I’ll go and tell the tree it’s a draw.','happy']]},
    {w:'woodcutter',k:'broth',ask:[['I ate something in the woods. It was red, and it had dots.','scared'],['It was pretty!']],q:'Do you have something for my belly?',thx:[['Is there any more of that?','happy'],['My belly’s fine. It just tastes good.']]},
    {w:'shepherd',k:'sneeze',ask:[['Achoo! Sorry. It’s the wool.'],['Please don’t tell the sheep.','scared']],q:'Do you have something for my nose?',thx:[['I can smell again! I can smell the …','happy'],['Oh. So that’s what sheep smell like.']]},
    {w:'shepherd',k:'tea',ask:[['I can’t sleep. So I count my sheep.'],['But there’s always one missing. And then I have to get up and look for it.','scared']],q:'Do you have something that helps me sleep?',thx:[['Tonight I’ll count something else.','happy'],['Not clouds, though.']]},
    {w:'baker',k:'sneeze',ask:[['Achoo! It’s the flour. Every single time.','scared'],['And I’m a baker!']],q:'Do you have something that stops the sneezing?',thx:[['Not one sneeze! That’ll be good for the bread.','happy'],['You didn’t hear that.']]},
    {w:'baker',k:'ache',ask:[['My head! Somebody’s been hammering since five in the morning.','scared'],['It was me. It was the dough.']],q:'Do you have something for a headache?',thx:[['It’s so quiet in there now.','happy'],['I’ll be gentle with the dough tomorrow.']]},
    {w:'seamstress',k:'plaster',ask:[['I’ve pricked my finger, dear. Eleven times.','scared'],['It’s a very difficult button.']],q:'Do you have something I can put on it?',thx:[['Oh, it’s sticky! I like it.','happy'],['I’m going back in. That button won’t win.']]},
    {w:'seamstress',k:'ache',ask:[['All those tiny stitches, dear. I see them when I close my eyes.','scared']],q:'Do you have something for my poor head?',thx:[['The stitches are gone!','happy'],['Oh no. The stitches are gone! Where did I put that dress?','scared']]},
    {w:'girl',k:'balm',ask:[['I fell out of a tree. I was being a bird.'],['I was really good at it. Until the end.','scared']],q:'Do you have something that makes it stop hurting?',thx:[['It doesn’t hurt anymore!','happy'],['I’m going to be a squirrel now. They hold on better.']]},
    {w:'girl',k:'broth',ask:[['My belly hurts. I only ate the berries.','scared'],['And the other berries. And the ones the cat didn’t want.']],q:'Do you have something for my belly?',thx:[['Can I have that every day?','happy']]},
    {w:'digger',k:'rub',ask:[['Forty years of digging. You feel it in your back.'],['The others never complain about theirs.']],q:'Do you have something for a sore back?',thx:[['I feel like I’m sixty again!','happy']]},
    {w:'digger',k:'cough',ask:[['It’s so dusty down there.','scared'],['Don’t worry. I always come back up.']],q:'Do you have something for this cough?',thx:[['Listen! Nothing. Not even a wheeze.','happy'],['It’s almost a bit too quiet now.','scared']]},
    {w:'innkeeper',k:'plaster',ask:[['Somebody broke a glass, love.'],['It was me. I was showing somebody how not to drop it.']],q:'Do you have something for a cut?',thx:[['Good as new!','happy'],['Now where was I? Right. How not to drop it.']]},
    {w:'innkeeper',k:'ache',ask:[['They sang until three in the morning, love.','scared'],['I sang until three in the morning.']],q:'Do you have something for my head?',thx:[['Oh, that’s lovely.','happy'],['I think I’ll sing again tonight.']]},
    {w:'hunter',k:'balm',ask:[['It’s nothing.'],['Well. It’s my elbow. And the other elbow. And my knee.','scared']],q:'You wouldn’t have something for bruises?',thx:[['I would’ve been fine.'],['… Thank you.','happy']]},
    {w:'hunter',k:'tea',ask:[['I can’t sleep. I’m not scared or anything.'],['I just keep thinking about how they look at me.','scared']],q:'You wouldn’t have something for that?',thx:[['I’ll try it tonight.'],['Don’t tell anybody, all right?']]}];
  /* how far it is to what goes in. The first ones aren't far, and later on it takes her everywhere */
  const FAR={plaster:0,sneeze:0,tea:1,balm:1,cough:1,ache:2,broth:2,rub:2};
  const OK={farmer:'Oh, thank you, dear!',woodcutter:'That’s kind of you.',shepherd:'You’re the best!',baker:'You’re a lifesaver!',seamstress:'You’re a treasure, dear.',girl:'Yay!',digger:'Good. I’m in no hurry.',innkeeper:'You’re the best, love.',hunter:'If you insist.'},
    BACK={girl:'Is it done? Is it done?',digger:'I was just passing by.',hunter:'I was in the area.',innkeeper:'Is it ready, love?',seamstress:'Is it ready, dear?',farmer:'Is it ready, dear?'};
  const l=()=>sv.jobs,job=j=>ALL[j.i],names=k=>TALK.NAME[k].replace('The ','the ');
  /* guest: whoever is in her house right now. rest: how long until somebody else needs something */
  const s={guest:null,rest:9};
  /* the ones she still has to brew. Two people can need the same thing */
  const recipes=()=>{const left={...sv.bag},o=[];for(const j of l())if(j.st){const k=job(j).k;if(left[k]>0)left[k]--;else o.push(k)}return o};
  const knows=k=>sv.read.includes(k),/* leafing through it doesn't count, only when somebody needs it */learn=k=>{if(!knows(k)&&recipes().includes(k)){sv.read.push(k);keep()}},unread=()=>recipes().filter(k=>!knows(k));
  const waits=k=>{const q=l().filter(j=>j.st&&job(j).k===k);return q.length?'For '+q.map(j=>names(job(j).w)).join(' and '):''};
  const of=p=>l().find(j=>job(j).w===p.kind&&(p.actor?p===s.guest:!j.door||j.st));
  function drop(j){const i=l().indexOf(j);if(i>=0)l().splice(i,1);keep()}
  function done(j,p){const q=job(j);BAG.add(q.k,-1);sv.cures++;sv.heard=[...sv.heard.filter(i=>i!==j.i),j.i];drop(j);const g=p.o&&p.o.g.position;if(g)for(let i=0;i<3;i++)art.spark(g.x,g.y+1,g.z,[0xffe9a0,0xffb0d8,0xd7f0b0][i],4,1.7,.06);s.rest=Math.max(s.rest,room?16:10);return[...q.thx,...GIFTS.from(p.kind,j.g)]}
  /* what they say to her */
  function says(p){const j=of(p);if(!j)return null;const q=job(j),ready=BAG.has(q.k);
    if(j.st){if(!ready)return j.door&&!p.actor?null:[['Take your time.'+(p.kind==='seamstress'||p.kind==='farmer'?' I’m not going anywhere, dear.':'')]];return[[BACK[p.kind]||'Is it ready?','happy',[['Here you are',()=>done(j,p)]]]]}
    const yes=ready?['Yes, here you are',()=>done(j,p)]:['Yes, I’ll make you something',()=>{j.st=1;keep();return[[OK[p.kind],'happy'],[j.door?'I’ll come by later and pick it up.':p.kind==='digger'?'You’ll find me in the churchyard.':'You’ll find me by the fountain.']]}];
    /* what they need and what she gets for it, all at once. Then she can say yes or no */
    pays(j);return[...q.ask,[q.q+' '+GIFTS.offer(p.kind,j.g),null,[yes,['No, I can’t right now',()=>{drop(j);s.rest=Math.max(s.rest,60);return[['Oh. Another time, then.']]}]],GIFTS.tag(j.g)]]}
  /* what somebody will give her. It stays the same from the moment they ask, unless she has got one of those in the meantime */
  const pays=j=>{if(!j.g||!GIFTS.still(job(j).w,j.g))j.g=GIFTS.next(job(j).w);return j.g};
  const sign=p=>{const j=of(p);return j&&!(j.st&&(j.door&&!p.actor||!BAG.has(job(j).k)))?j.st?'cure':'talk':null};
  /* somebody new. who: whether they can come at all. Never the same remedy twice at the same time. Then what she hasn't been out for lately, so it's another part of the world every time, then the ones she hasn't heard yet, and nothing far away at the beginning */
  function next(who){const busy_=l().map(j=>job(j).k),mine=l().map(j=>job(j).w),lately=sv.heard.slice(-5).map(i=>ALL[i].k);let p=ALL.map((q,i)=>i).filter(i=>!busy_.includes(ALL[i].k)&&!mine.includes(ALL[i].w)&&who(ALL[i].w));if(!p.length)return null;
    for(const f of[i=>!lately.includes(ALL[i].k),i=>!sv.heard.includes(i),i=>FAR[ALL[i].k]<=1+sv.cures/2]){const q=p.filter(f);if(q.length)p=q}
    const i=p[Math.floor(dice()*p.length)],j={i,st:0,door:false};pays(j);l().push(j);return j}
  const load=(o)=>{sv.jobs=(Array.isArray(o.jobs)?o.jobs:[]).filter(j=>j&&Number.isInteger(j.i)&&ALL[j.i]&&j.st===1).slice(0,3).map(j=>({i:j.i,st:1,door:!!j.door,g:typeof j.g==='string'?j.g:null}));/* a game from before there was any of this: nobody has to catch up */sv.cures=o.cures===undefined?T.jobs*(sv.ch>7?3:sv.ch>6||sv.did.includes('mass')?2:0):o.cures>0?Math.min(999,Math.floor(o.cures)):0;sv.heard=(Array.isArray(o.heard)?o.heard:[]).filter(i=>Number.isInteger(i)&&ALL[i]);sv.read=(Array.isArray(o.read)?o.read:[]).filter(k=>typeof k==='string').slice(0,20)};
  /* where somebody waits for it: the one place of theirs that is closest to the fountain. -1: they aren't waiting for anything */
  const stop=p=>{if(!l().some(j=>j.st&&!j.door&&job(j).w===p.kind))return-1;let b=-1,bd=1e9;(p.far||p.day).forEach((s,i)=>{const q=Math.hypot(s.x,s.z);if(!s.only&&q<bd){bd=q;b=i}});return b};
  return{ALL,s,job,pays,recipes,unread,stop,knows,learn,waits,of,says,sign,next,drop,done,load,mine:p=>!!of(p),open:()=>l().filter(j=>j.st),ready:()=>l().filter(j=>j.st&&BAG.has(job(j).k)),
    /* a tap on whoever is in her house */
    tap(x,y){const p=s.guest;if(!p||!p.o.g.visible||tapOn({g:p.o.g,k:{h:p.o.tall}},x,y)>1e8)return false;return TALK.ask(p)}}})();
