/* ================= what people say =================
   Every talk is a list of lines: [what they say, how they look while they say it, what she can answer]. Short ones, they have to fit on a phone.
   Nobody knows that she lets devils go, let alone that some of them live with her. So nobody ever mentions it, and she doesn't either */
/* ================= somebody had a fright =================
   One of the villagers was somewhere, and something came after them. She never just knows about it: they tell her on the square, or they come and wait outside her door while she's at home.
   Mostly it's one of those that come close to the houses at night, so that's what she does that night, and in the morning they want to hear about it. Now and then it wasn't a devil at all, and she can have a look by day. There is one of these at a time, never more than one a day, and it's on the list for that day like everything else (see TALE.plan). What they say is in LINES (FRIGHT).
   sv.worry: who, what, i: which home it is, r, f: where that is, door: waits outside the coven.
   st: 0 they want to tell her, 1 she'll have a look, 2 it's taken care of, and they want to hear about it */
const WORRY=(()=>{
  /* a saved one: is there still something at that home */
  const berserk_=i=>packs[i]&&DENS[i]&&packs[i].who.some(h=>!h.free);
  let luck_=1+Math.floor(performance.now()*379)%2147483645;const die=()=>(luck_=luck_*16807%2147483647)/2147483647;
  const xz=(r,f)=>[RT.x*r+F.x*f,RT.z*r+F.z*f],far=(x,z)=>Math.hypot(P.position.x-x,P.position.z-z);
  /* what wasn't a devil: where it is, the spot it's best seen from (the lights end there), how close she has to come, how high up it is, how far she has to be past it if it hangs over the way, what she says when she sees it, and who would have known better */
  const NOT={
    goose:{r:-10.5,f:35,s:[-10.6,33.6],q:4.6,y:.4,at:'on the mill road',found:'A goose. A very angry goose.',not:['farmer','shepherd']},
    crow:{r:154.5,f:-35.8,s:[154.4,-38],q:2.8,y:1,at:'in the field at the far farm',found:'It’s only the scarecrow.',not:['farmer']},
    cat:{r:51.1,f:-30,s:[51.7,-30.9],q:3.6,y:.25,at:'outside the last house',found:'It’s a cat. It still hasn’t blinked.',not:['girl','farmer']},
    wash:{r:12.2,f:-21.1,s:[12.4,-25],q:7,y:1.8,under:1.2,at:'in the alley by the stone stairs',found:'It’s the washing.',not:['seamstress']}};
  /* how people call a place they have been to. A bit further out it's past it */
  const WHERE={'Berry woods':['in','the berry woods'],'Deep forest':['in','the deep forest'],'The marsh':['in','the marsh'],'The apothecary':['near','your place'],'The mill':['behind','the mill'],'The village':['just outside','the village'],'Lakeside':['down by','the lake'],'Travelling show':['by','the travelling show'],
    'Far farm':['by','the far farm'],'The meadow':['in','the meadow'],'The gorge':['by','the gorge'],'The old ruin':['by','the old ruin'],'Ember fields':['in','the Ember fields'],'Waterfall':['by','the waterfall'],'Standing stones':['by','the standing stones']};
  function where(r,f){let b=null,l=1e9;for(const[n,a,c,R]of PLACES){if(!WHERE[n])continue;const q=Math.hypot(r-a,f-c)-R;if(q<l){l=q;b=WHERE[n]}}return(l<=6?b[0]:l<=22?'near':'out past')+' '+b[1]}
  const now=()=>sv.worry,put=q=>{sv.worry=q;keep()},someone=()=>{const q=now();return q?TOWN.folk.find(p=>p.kind===q.who):null};
  /* in front of the coven, to the side of the path, so she sees them when she comes out */
  const STEPS=[[-88.4,-90.0],[-90.9,-90.4],[-87.6,-89.0]];
  let note=0,look=0,last=null,lastWho=null;
  /* the small one sees everything: where the closest one of every kind is that still needs her */const known=b=>!!b&&(b.told||b.seen||TUTOR.tale.over&&sv.bound.includes('cherub')&&!Object.values(berserk).some(o=>o!==b&&o.kind===b.kind&&Math.hypot(o.r,o.f)<Math.hypot(b.r,b.f)));
  /* it's on the screen, and not under the words that are about to come up. If she just stands there it takes a moment longer */
  let stare=0;const sees=(x,y,z)=>{const[a,b]=onScreen(x,art.lift(x,z)+y,z);return a>innerWidth*.06&&a<innerWidth*.94&&b>innerHeight*.1&&b<$('tip').getBoundingClientRect().top-6};

  /* somebody new. home: she's in the coven, so they can be outside when she opens the door */
  function begin(home){
    const l=[];let sum=0;
    if(!home&&last&&KINDS[last]&&die()<.34)for(const k in NOT){const o=NOT[k];if(far(...xz(o.r,o.f))>14){l.push([k,o,1]);sum++}}
    /* only those that come out at night. Until then nobody sees them */
    if(!l.length)for(const g of packs){if(!nightly(g)||!DENS[g.i]||g.kinds[0]===last||TUTOR.tale.quiet(g)||g.who.every(h=>with_(h)))continue;const[r,f]=DENS[g.i][0];l.push([g.kinds[0],{g,r,f},owns(g.kinds[0])?.5:1]);sum+=l[l.length-1][2]}
    if(!l.length)return false;let u=die()*sum,n=0;while(n<l.length-1&&(u-=l[n][2])>0)n++;
    const[what,o]=l[n],no=NOT[what]?NOT[what].not:[],who=TOWN.folk.filter(p=>/farmer|girl|digger|woodcutter|innkeeper/.test(p.kind)&&!(home&&p.kind==='innkeeper')&&!p.led&&!TUTOR.tale.called(p.kind)&&!JOBS.mine(p)&&p.kind!==lastWho&&p.w.fear!==what&&!no.includes(p.kind)&&!p.run&&!TALK.with(p)),p=who[Math.floor(die()*who.length)];if(!p)return false;
    if(o.g){/* she may have helped this one before */sv.free=sv.free.filter(n=>n>>5!==o.g.i);for(const h of o.g.who)if(!with_(h))h.free=h.friend=false}
    last=what;lastWho=p.kind;put({who:p.kind,what,i:o.g?o.g.i:-1,r:o.r,f:o.f,door:!!home,st:0});call(p);return true}
  /* they come to where she'll find them */
  function call(p){const q=now();if(q.door&&q.st===0){if(TUTOR.tale.comes(p.kind))return;q.door=false}
    if(p.far&&!p.led)TOWN.back(p);if(!p.led)p.t=Math.min(p.t,.5)}
  /* she says yes */
  function yes(){const q=now();put({...q,st:1});if(NOT[q.what])show();else chartFear()}
  /* the way there, and from now on its smoke is on the map */
  function show(){const q=now(),b=berserk[q.i];if(b)b.told=true;chartFear();if(NOT[q.what]||DAY.night)QUEST.to('Something '+at())}
  /* that's that, whatever it was. The one who had the fright will want to hear about it */
  function solved(){const q=now();put({...q,st:2});note=NOT[q.what]?3.2:0;const p=someone();if(p)call(p)}
  function calmed(i){const q=now();if(!q||q.i!==i||q.st>1)return;if(q.st===1)solved();else/* it was gone before anybody asked her */put(null)}
  function done(){put(null);note=0}

  const spot=p=>{const n=near(p)[0],s=p.day[n];return s};
  /* the places on their round that are close to the fountain */
  const near=p=>{const l=p.day.map((s,i)=>[s.only?1e9:Math.hypot(s.x,s.z),i]).sort((a,b)=>a[0]-b[0]);return now().st===2?[l[0][1]]:l.filter(([q],i)=>!i||q<12).map(q=>q[1])};
  function step(dt){if(TUTOR.on)return;
    /* once she has seen one with her own eyes she knows where it is */
    if((look-=dt)<=0){look=.4;if(!room){let c=false;for(const i in berserk){const b=berserk[i];if(b.seen||b.guest)continue;const d=b.h.d,p=d?d.g.position:null;if(p&&far(p.x,p.z)<13){b.seen=true;SEEN.add(+i);sv.seen=[...SEEN];keep();c=true}}if(c)chartFear()}}
    const q=now();
    for(const p of TOWN.folk)if(p.far&&!p.led&&!TOWN.absent(p)&&!TALK.with(p)&&(!q||q.who!==p.kind||q.st>0)&&(room||far(p.x,p.z)>24))TOWN.back(p);
    if(!q)return;
    const p=someone();if(!p)return;
    /* a saved game: things are the way they were */
    if(q.st===0&&q.door&&!p.far&&(room||far(...xz(...STEPS[0]))>40))call(p);
    const b=berserk[q.i];if(q.st===1&&b&&!b.told){b.told=true;chartFear()}
    if(q.st===1&&NOT[q.what]&&!room&&!trip&&!unrest()){const o=NOT[q.what];let[x,z]=xz(q.r,q.f);if(q.what==='goose')for(const g of HERD.near)if(g.k==='goose'&&Math.hypot(g.x-xz(q.r,q.f)[0],g.z-xz(q.r,q.f)[1])<12&&far(g.x,g.z)<far(x,z)){x=g.x;z=g.z}
      if(far(x,z)>o.q)stare=0;else if(sees(x,o.y,z)&&(!o.under||F.x*(x-P.position.x)+F.z*(z-P.position.z)>o.under)||Math.hypot(vel.x,vel.z)<1&&(stare+=dt)>1.8){stare=0;MIND.think(o.found,3);solved()}}
    if(note>0&&q.st>1&&!room&&!trip&&!me.down&&!unrest()&&!emb&&(note-=dt)<=0){note=0;MIND.think(TALK.NAME[p.kind]+' will want to hear about this.',3.6)}}
  /* for testing: the next one right away */
  function again(){stop();begin(room)}
  function stop(){for(const p of TOWN.folk)if(p.far&&!p.led)TOWN.back(p);put(null);QUEST.kick();note=stare=0}
  return{NOT,begin,/* something she can have a look at by day, or something that only comes out at night */get byDay(){const q=now();return!!q&&!!NOT[q.what]},step,yes,show,done,calmed,known,where,near,again,stop,now,mine:p=>{const q=now();return!!q&&q.who===p.kind},at:()=>{const q=now();return NOT[q.what]?NOT[q.what].at:where(q.r,q.f)},
    load:o=>o&&typeof o==='object'&&sv.ch>3&&TOWN.folk.some(p=>p.kind===o.who&&!/priest|hunter/.test(p.kind))&&(NOT[o.what]||KINDS[o.what]&&berserk_(o.i))&&[0,1,2].includes(o.st)&&isFinite(o.r)&&isFinite(o.f)&&Number.isInteger(o.i)?{who:o.who,what:o.what,i:o.i,r:+o.r,f:+o.f,door:!!o.door,st:o.st}:null}})();
sv.worry=WORRY.load(sv.worry);

const LINES=(()=>{
  const did=k=>sv.did.includes(k);
  /* ---- small talk ----
     It changes with the state of the village, so you can hear how things stand without being told. Every time you talk to somebody they say their next line, and then it starts over.
     0 early: until the first two are helped, 1 better days, 2 after the sermon, 3 nobody talks, 4 the last night, 5 after the end. '!': scared, '+': happy. ok: once you've helped them in "A bad night" */
  const ok={baker:()=>did('burn'),woodcutter:()=>did('wood'),innkeeper:()=>did('syrup')};
  const SMALL={
    farmer:{0:['!I’ve locked the door. Twice. Then I went out to check, and I had to lock it again.','See this apron? It used to be a whole apron. Then I met one of them.'],
      1:['+I left the shutters open last night. On purpose! It was lovely.','+I’ve been thinking about dancing. At my age!'],
      2:['!I’ve closed the shutters again. It’s only the wind, dear. I don’t like the wind.','!The Father wasn’t talking about me, was he? I did leave you alone on that road.'],
      3:['!Here, carrots. Quick, put them away. I don’t care who sees it. … Is anybody looking?'],
      5:['+Carrots for everybody! Even for the ones with the teeth.','+I said “sit” to Fangs, and it sat! All right, I said “shoo”. But it sat.']},
    seamstress:{0:['+Careful with the pins.','!I’d sew by the window, the light’s better. But then they can see me from out there.'],
      1:['+I did twelve buttons by moonlight. Who needs candles?','Is there something on my back? … Oh, a button. That’s mine.'],
      2:['!I’ve dropped three stitches since church. I never drop stitches.','!Eighteen candles. I’ve counted them. It isn’t enough.'],
      3:['!I’m closed. … I’m so sorry. I’m closed.'],
      5:['+The Spider holds my yarn now. With eight legs you never drop a stitch.','+The Spider made me a scarf. It’s forty feet long. It’s lovely.']},
    shepherd:{0:['!Is that a cloud? That is a cloud, isn’t it.','!The good grass is out in the meadow. The sheep know it, and I know it.'],
      1:['+The sheep and I are out in the meadow every day! As long as I can still see the houses.','+I count the sheep every evening. Then they move. It’s very calming. For the sheep.'],
      2:['!Did you hear thunder last night? Me neither. That’s what worries me.','!I’m not straying. I’m only standing a bit further out.'],
      3:['!I shouldn’t have told them that I saw you. … And I shouldn’t be talking to you.'],
      5:['+Ten sheep! This one crackles when you pet it.','+Is that a cloud? … Oh, good. It’s ours.']},
    baker:{0:['I’d offer you bread, but the mill’s standing still. All I’ve got left is hard as a stone. It’s a very nice stone.','!I light the oven from over here. With a long stick.'],
      1:['+Have I got flour in my mustache? Don’t tell me. I’ll only sneeze.','+I took bread to the far farm today. I walked there. I even whistled!'],
      2:[['!We’re closed.'],['!I’m open. Just not very loudly.']],
      3:['!Take the bread. Put it under your coat. I’m a coward, but I can bake.'],
      5:['+My Fire lights the oven every morning. Then it wants a hug. I leave the gloves on.','+Bread for everybody! Even for the ones that eat the basket, too.']},
    woodcutter:{0:['+You didn’t run away. That’s nice.','I only cut what grows right next to the houses. There isn’t much left of it.'],
      1:['+People waved at me today. I looked behind me. There was nobody there.','A tree doesn’t run away. I’ve always liked that.'],
      2:[['!…'],['!I’m staying home today. Just in case the Father’s right about me.']],
      3:['I know what it’s like when they look at you like that. … I should say something. I’m not good at it.'],
      5:['+The Bear carries my logs. All of them at once. And then it takes a nap on them.','+The Bear hugged me this morning. Something went crack. My back’s better now!']},
    innkeeper:{0:['+Welcome, love! The first soup is on the house.','Everybody wants to sit with their back to the wall. But I’ve only got four walls.'],
      1:['+Every table’s full, love! I’ve had to borrow a bench from the church. Don’t tell the Father.','+The old apothecary always sat over there. He used to tell the joke about the goat.'],
      2:[['!…'],['!They come in, they sit down, and they look at the door. Nobody sings.']],
      3:['!I’ve left some soup by your door, love. I don’t know how it got there.'],
      /* for somebody who hasn't found it yet */5:()=>[...(given('hat:pages')?[]:['The old apothecary had a hat just for thinking, love. It must still be out there, by the old ruin.']),'+The Clown juggles my plates. It hasn’t dropped a single one yet. … Well. Now it has.','+I told the joke about the goat last night. They all laughed. The old apothecary was still better at it.']},
    girl:{0:['+Is it true that you met a devil? A real one? Was it soft?','I’m not allowed past the last lantern. From there it’s forty-one steps to the woods. I’ve counted them.'],
      1:['+I lost a tooth! I put it under a stone for the devils. They need them more than I do.','Something took my blanket. I’m not even mad. I think it was cold.'],
      2:['!Mama says I have to be good, or else. She didn’t say or else what.','How long does a night take? I mean, if you walk fast.'],
      3:['I’m not allowed to talk to you. So I’m talking to the cat. Hello, cat. We miss you.'],
      5:['+I told everybody that they’re nice! … No, I didn’t. But I thought it!','+I’m playing hide and seek with The Dark. It always wins. That isn’t fair!']},
    digger:{0:['+Welcome! I’ve got a spot for everybody. No hurry.','Nobody visits me. Well. Everybody does, in the end.'],
      1:['I put fresh flowers on the old apothecary’s grave. I do that every week. … No reason.','Forty years I’ve been digging graves, and not one of them is mine.'],
      2:()=>did('told')?['+I slept last night. Two hours! I’d forgotten what it’s like.']:['!The Father leaves that candle on all night. It must cost a fortune.','!Do you sleep well, apothecary? … Good. That’s good.'],
      3:['!I’m going to tell them. I am. Just not today.'],
      5:['+Death looks after the flowers now. I’ve never had such a quiet helper.','+People knock at my door now. I still jump. But I open it.']},
    hunter:{0:['Pepper. Against a devil. I keep thinking about that.','Stay on the road. The devils usually stay off it. But there’s no guarantee.'],
      1:['I haven’t had anything to do for days. I’ve sharpened the spear four times.','I’ve been everywhere around here. Except for the marsh. No reason.'],
      2:['!The devils are all over the place again. It was so quiet. I don’t get it.','You’re out there a lot, for somebody who picks flowers.'],
      3:()=>did('spear')?['… Somebody brought my spear back. I don’t know who it was. … Tell them thank you.']:['Don’t talk to me.'],
      5:['I’ve hung up the spear. Now I go looking for devils, to say that I’m sorry.','+The Snake sleeps on my foot. I haven’t moved since Tuesday.']},
    priest:{0:['They’re good people. They only need somebody to remind them.','Be home before dark.'],
      1:['I don’t see you in church, apothecary. I see who isn’t there.','They don’t come to confess anymore. I suppose they’ve got nothing on their minds.'],
      2:()=>did('asked12')?['!Go home.']:['You look tired. So do I, I’m told.','!Did you hear that? … No. Of course not.'],
      3:['!…'],5:['!…']}};
  const MOOD={'!':'scared','+':'happy'},bubble=t=>MOOD[t[0]]?[t.slice(1),MOOD[t[0]]]:[t];
  const talkOf=k=>{const v=Math.min(5,TUTOR.tale.over?5:TUTOR.tale.vil),o=SMALL[k];let l=o[v]||o[Math.min(v,3)]||o[0];if(typeof l==='function')l=l();if(Array.isArray(l[0]))l=l[ok[k]&&ok[k]()?1:0];return l};
  /* ---- somebody had a fright, see WORRY. {at} is where it was ---- */
  const FRIGHT={
    open:{farmer:'!I didn’t run, dear! I walked. Very, very fast.',girl:'I know, I know. I’m not supposed to go that far.',digger:'!I’d already taken my hat off. I thought, well, that’s that.',woodcutter:'!For once it was me who ran.',innkeeper:'!Sit down, love. No, wait. I’ll sit down.'},
    what:{imp:'There were teeth {at}. Just teeth, and they were running.',fire:'Something was burning {at}. Then it turned around and looked at me.',hexer:'Somebody was laughing {at}. There was nobody there. And then there was.',brute:'A boulder stood up {at}. It had claws.',dark:'It got dark {at}. In the middle of the day.',snake:'A branch hissed at me {at}. It wasn’t a branch.',
      spider:'There were threads between the trees {at}. I touched one, and something pulled back.',knife:'Somebody bowed to me {at}. Very politely. Then came the knives.',storm:'A cloud came after me {at}. On the ground!',goose:'Something hissed at me {at}. All white, with a neck like this!',crow:'A man was standing {at}. He never moved. He just looked at me.',
      cat:'Something black sat {at}. It never blinked. Not once.',wash:'There were five of them {at}, all in a row. Then they waved.'},
    /* you've told them that it was only ill */
    back:{farmer:'Ill? It? … Well. I hope it isn’t catching.',girl:'+I knew it!',digger:'Hm. I never thought of asking.',woodcutter:'… Like a cold?',innkeeper:'Poor thing. I’m still locking the door.'},
    was:{goose:['It was a goose','Let’s keep that between us.'],crow:['It was a scarecrow','That’s what it wants you to think.'],cat:['It was a cat','It still looked at me funny.'],wash:['It was the washing','… There were five of them.']}};
  function fright(p){const q=WORRY.now(),k=p.kind,at=t=>t.replace('{at}',WORRY.at()),no=FRIGHT.was[q.what],eat=GIFTS.food(k);
    if(q.st===0)return[bubble(FRIGHT.open[k]||'!…'),[at(FRIGHT.what[q.what]),'scared',[['I’ll have a look. From far away',()=>{WORRY.yes();return[['From very far away. Promise?','scared']]}],['Stay inside tonight',()=>[['I wasn’t going to go anywhere.','scared']]]],GIFTS.tag(eat)]];
    if(q.st===1){WORRY.show();return[[as('It was '+WORRY.at()+'.','It was by the mill.'),'scared']]}
    const end=l=>{WORRY.done();return GIFTS.from(k,eat,l)};
    return[['And? Is it gone?','scared',no?[[no[0],()=>end([[no[1]]])]]:[['It won’t bother you again',()=>[['What did you do?',null,[['Pepper',()=>end([['Pepper. Of course.','happy']])]]]]],['It was only ill',()=>end([bubble(FRIGHT.back[k]||'…')])]]]]}
  /* a line that's put together while you play, and the one that was spoken for it */
  const same=new Map(),as=(t,k)=>{same.set(t,k);return t};
  const said={};
  function of(p){const t0=TUTOR.say(p);if(t0)return t0;{const j=JOBS.says(p)||GIFTS.asks(p);if(j)return j}if(WORRY.mine(p))return fright(p);
    const l=talkOf(p.kind),v=p.kind+TUTOR.tale.vil,i=said[v]=(said[v]===undefined?-1:said[v])+1;return[bubble(l[i%l.length])]}
  /* what the bubble over their head shows */
  const about=p=>TUTOR.on||p.led&&!TUTOR.tale.wants(p)?null:TUTOR.tale.sign(p)?TUTOR.tale.sign(p):JOBS.sign(p)?JOBS.sign(p):GIFTS.asks(p)?'talk':WORRY.mine(p)?['smoke',null,'ask'][WORRY.now().st]:null;
  /* who has something on their mind stays where you'll find them. And when it gets dark everybody goes home */
  const waits=p=>TUTOR.tale.stays(p)?TUTOR.tale.stays(p):!p.far&&JOBS.stop(p)>=0?[JOBS.stop(p)]:WORRY.mine(p)&&!p.far&&WORRY.now().st!==1?WORRY.near(p):TUTOR.tale.over&&!p.far&&TOWNED.place(p)?TOWNED.place(p):null;
  return{of,about,waits,fright,talkOf,bubble,same,as}})();
/* ================= talking =================
   Tap somebody. She walks up to them, they turn to each other, the camera comes closer, and they talk. A tap on the paper goes on to the next line, the X leaves.
   Whoever leaves in the middle of it picks up at the same line the next time. heard(p) is true once she has heard them out, so nothing in the story goes on without her.
   Answers only come up once everything has been said: the paper grows, the words move up, and then they pop in one after the other.
   Walking while she is still on her way over ends it before it has begun */
const TALK=(()=>{
  const S=Math.sin,C=Math.cos,wrap=a=>Math.atan2(S(a),C(a)),lim=(v,a,b)=>v<a?a:v>b?b:v;
  const box=$('talk'),who=$('twho'),paper=$('tpaper'),inner=$('tin'),say_=$('tsay'),gift_=$('tgift'),pick=$('tpick'),more=$('tmore');
  /* k: how close the camera is. x, z: what it looks at */
  const s={k:0,x:0,z:0,mood:'calm',speaks:0};let e=null;
  /* where she left off with somebody: the lines, the one that was up, and what was going on in the story at the time. If that has changed they have something else to say */
  const left=new Map(),now_=p=>(TUTOR.on?'t'+TUTOR.part:'c'+sv.ch+'.'+sv.did.length)+(WORRY.mine(p)?'w'+WORRY.now().st:'');
  /* who has been heard out. That stays true until somebody forgets about it: a second one can start to talk right away */
  const out_=new Set();
  const NAME={hunter:'The hunter',baker:'The baker',seamstress:'The seamstress',shepherd:'The shepherd',farmer:'The farmer',girl:'The little girl',digger:'The gravedigger',woodcutter:'The woodcutter',priest:'The priest',innkeeper:'The innkeeper',witch:'You',/* nobody says anything */door:''};
  const free=(x,z,r)=>{const t={x,y:P.position.y,z};block(t,r);return Math.hypot(t.x-x,t.z-z)<.04};
  /* a straight way there */
  const clear=(a,b,r,end=0)=>{const l=Math.hypot(b.x-a.x,b.z-a.z),n=Math.ceil(l/.25);for(let i=1;i<=n;i++)if(l*(1-i/n)>=end&&!free(a.x+(b.x-a.x)*i/n,a.z+(b.z-a.z)*i/n,r))return false;return true};
  /* where she stands: beside them on the screen, so you can see both faces. Best is a place she can walk to right away */
  function place(p){const h=P.position,side=(h.x-p.x)*RT.x+(h.z-p.z)*RT.z<0?-1:1;let spare=null;for(const[a,b]of[[side,-.16],[-side,-.16],[side,-.7],[-side,-.7],[side,.4],[-side,.4],[side*.3,-1],[-side*.3,-1]]){const l=1.34/Math.hypot(a,b),q={x:p.x+(RT.x*a+F.x*b)*l,z:p.z+(RT.z*a+F.z*b)*l};if(!free(q.x,q.z,.3)||!clear(q,p,.2,.5)||TOWNED.in(q.x,q.z,.34))continue;if(clear(h,q,.29))return q;spare=spare||q}return spare||{x:p.x+(h.x-p.x)*.45,z:p.z+(h.z-p.z)*.45}}
  function ask(p){if(e||emb||me.down||trip||climb||dg||TUTOR.tale.off(p)||demons.some(d=>d.mad&&!d.dead&&!d.stun))return false;const q=place(p);HUG.stop();target=null;e={p,q,ph:'go',t:0,best:1e9,stuck:0,hold:true};p.talk=true;p.wave=0;tipEl.classList.add('gone');return true}
  const talks=()=>!!e&&e.ph==='talk';
  /* only the voice of somebody: they stay where they are, and so does she. A tap anywhere goes on */
  function tell(kind,l,who=null){if(e)stop();const h=P.position,p={kind,voice:true,who,tell:l,x:h.x+.9,z:h.z+.9,o:who?who.o:{tall:1.7,g:{position:new THREE.Vector3(h.x+.9,h.y,h.z+.9),scale:{x:1}}}};if(who){who.talk=true;who.wave=0}HUG.stop();target=null;e={p,q:{x:h.x,z:h.z},ph:'go',t:0,best:1e9,stuck:0,hold:true};p.talk=true;tipEl.classList.add('gone');open()}
  function open(){const p=e.p,q=left.get(p),back=q&&q.now===now_(p);left.delete(p);out_.delete(p);e.ph='talk';e.t=0;vel.set(0,0,0);e.l=back?q.l:LINES.of(p);e.i=(back?q.i:0)-1;who.textContent=NAME[p.kind];box.hidden=false;void box.offsetWidth;box.classList.remove('off');document.body.classList.add('talks');next()}
  /* in a scene somebody else can go on. q.by: who it is, {kind:'you'} is herself. q.name, q.all: a few of them at once */
  function speaker(q){const b=q.by,p=e.p;if(!b||!p.voice)return;if(p.who&&p.who!==b)p.who.talk=false;for(const o of p.all||[])o.talk=false;p.all=null;
    if(b.kind==='you'){p.who=null;p.kind='witch';p.o={tall:1.7,g:{position:P.position,scale:{x:1}}};p.x=P.position.x;p.z=P.position.z}else{p.who=b;p.kind=b.kind;p.o=b.o;p.x=b.x;p.z=b.z;b.talk=true;b.wave=0}
    if(q.all){p.all=q.all;for(const o of q.all)o.talk=true}who.textContent=q.name||NAME[p.kind]}
  function line(q){speaker(q);/* something else happens with this line */if(q.does){const f=q.does;q.does=null;f()}e.auto=q.auto;const[t,mood,choices,pic]=q;gift_.innerHTML=pic||'';gift_.hidden=!pic;gift_.classList.toggle('offer',!!pic&&pic.includes('"deal"'));inner.classList.toggle('has',!!pic);e.text=t;e.n=0;e.o=0;const v_=e;e.say={kind:e.p.kind,text:t,p:e.p,/* what she could say to that */pick:choices?choices.map(c=>c[0]):null,fast:false,done:()=>v_.n>=t.length,quick:()=>v_.say&&v_.say.fast};e.grown=false;s.mood=mood||'calm';e.pick=choices||null;say_.innerHTML='';const a=document.createElement('span'),b=document.createElement('i');b.textContent=t;say_.append(a,b);pick.replaceChildren();more.setAttribute('hidden','');/* the paper settles before the next words come */e.rest=fit(!e.h)>4?.24:0}
  /* the paper gets as high as what's on it. now: right away */
  function fit(now){const h=Math.max(parseFloat(getComputedStyle(paper).minHeight)||0,Math.ceil(inner.getBoundingClientRect().height)+4),d=Math.abs(h-(e.h||h));e.h=h;e.w=innerWidth;if(now)paper.style.transition='none';paper.style.height=h+'px';if(now){void paper.offsetHeight;paper.style.transition=''}return d}
  /* the next line, or all of this one if it's still being said */
  function next(){if(!talks())return;if(e.text!==undefined){if(e.n<e.text.length){e.n=e.text.length;if(e.say)e.say.fast=true;write();return}if(e.pick)return}
    if(++e.i>=e.l.length){stop(true);return}line(e.l[e.i])}
  function write(){const n=Math.floor(e.n),[a,b]=say_.children;if(a.textContent.length===n)return;a.textContent=e.text.slice(0,n);b.textContent=e.text.slice(n);if(n>=e.text.length&&!e.pick&&e.auto===undefined)more.removeAttribute('hidden')}
  /* what she can say to that */
  function answers(){for(const[t,f]of e.pick){const o=document.createElement('button');o.className='call';o.textContent=t;o.addEventListener('click',v=>{v.stopPropagation();if(!talks()||!o.classList.contains('in'))return;EARS.answer(t);const l=f();if(!talks())return;e.text=undefined;e.pick=null;if(l){e.l=l;e.i=-1;next()}else stop(true)});pick.append(o)}}
  /* heard: that was all of it. If not, it goes on from here the next time */
  function stop(heard){if(!e)return;const p=e.p,q=e;if(talks()){if(heard===true)out_.add(p);else left.set(p,{l:q.l,i:q.i,now:now_(p)})}e=null;p.talk=false;if(p.who)p.who.talk=false;for(const o of p.all||[])o.talk=false;p.hi=rnd_(24,36);p.t=Math.max(p.t,2.5);s.speaks=0;if(q.ph!=='talk')return;box.classList.add('off');document.body.classList.remove('talks');setTimeout(()=>{if(!talks())box.hidden=true},260)}
  /* enough for now. Has everything been said already, then that was it */
  const last=()=>e.i===e.l.length-1&&!e.pick&&e.n>=e.text.length;
  function leave(){if(talks()&&e.p.voice)return next();if(talks()&&e.t>.45)stop(last())}
  const rnd_=(a,b)=>a+dice()*(b-a);
  /* does the thumb end it now. Once they talk, the controls are gone anyway */
  const enough=v=>{if(e.ph==='talk'||TUTOR.keeps(e.p))return false;if(!(v>0)){e.hold=false;return false}return!e.hold};
  const goal=()=>{const p=P.position,w=e.way;if(w){while(w.length&&Math.hypot(w[0].x-p.x,w[0].z-p.z)<.7){w.shift();e.best=1e9;e.stuck=0}if(w.length>1)return w[0]}return e.q};
  function steer(){const p=P.position,g=goal(),x=g.x-p.x,z=g.z-p.z,l=Math.hypot(x,z)||1;if(e.ph!=='go'||l<.09)return[0,0,0,'idle'];return[(x*RT.x+z*RT.z)/l,-(x*F.x+z*F.z)/l,Math.min(T.walk,.5+l*2.2),'walk']}
  /* face each other, but turned a little to the camera */
  const face=(x,z)=>{const a=Math.atan2(x,z);return a+lim(wrap(YAW-a),-.88,.88)};
  function step(dt){const on=!!e&&e.ph==='talk';s.k+=((on&&!e.p.voice?1:0)-s.k)*(1-Math.exp(-(on?4.2:5.5)*dt));if(!on&&s.k<.002)s.k=0;if(!e)return;const p=e.p,h=P.position,x=p.x-h.x,z=p.z-h.z,l=Math.hypot(x,z);e.t+=dt;
    s.x=(h.x+p.x)/2+TUTOR.aside.x;s.z=(h.z+p.z)/2+TUTOR.aside.z;if(p.run||demons.some(d=>d.mad&&!d.dead&&!d.stun)){stop();return}
    if(e.ph==='go'){const g=goal(),q=Math.hypot(g.x-h.x,g.z-h.z);if(q<e.best-.02){e.best=q;e.stuck=0}else e.stuck+=dt;if(q<.12||e.stuck>.45&&l<2.1)open();else if(e.stuck>.35&&l>=2.1&&!e.way&&!room){e.way=TRAIL.way(h.x,h.z,RT.x*e.q.x+RT.z*e.q.z,F.x*e.q.x+F.z*e.q.z)||[];e.best=1e9;e.stuck=0}else if(e.stuck>.35&&e.way&&e.way.length>1&&(e.skip=(e.skip||0)+1)<6){e.way.shift();e.best=1e9;e.stuck=0}else if(e.stuck>.6||e.t>9){/* something is in between: they can talk across a fence, too */if(l<3.4)open();else{stop();say('Go a little closer to talk.')}}return}
    if(!e.p.voice)yaw=turn(yaw,face(x,z),1-Math.exp(-9*dt));
    const w=e.n<e.text.length&&(e.rest-=dt)<=0;s.speaks+=((w?1:0)-s.speaks)*(1-Math.exp(-10*dt));if(w){const c=e.text[Math.floor(e.n)];e.n=Math.min(e.text.length,e.n+dt*(/[.!?…]/.test(c)?9:/,/.test(c)?16:46));write()}
    else if(e.n>=e.text.length&&e.auto!==undefined&&!e.pick){if((e.auto-=dt)<=0){next();return}}
    else if(e.n>=e.text.length&&e.pick){e.o+=dt;if(!e.grown&&e.o>.14){e.grown=true;answers();fit()}if(e.grown)[...pick.children].forEach((o,i)=>{if(e.o>.48+i*.1&&!o.classList.contains('in')){o.classList.add('in');SND.play('pop',{gap:.03,r:1+i*.06})}})}
    if(e.w!==innerWidth)fit(true);
    const w_=p.who||p,[u]=onScreen(w_.x,p.o.tall*.6,w_.z),r=box.getBoundingClientRect();if(e.p.voice&&!e.p.who)box.style.setProperty('--at','50%');else if(r.width)box.style.setProperty('--at',lim((u-r.left)/r.width*100,14,86)+'%')}
  const taps=()=>{if(e&&e.t>.4)next()};box.addEventListener('click',taps);$('tshut').addEventListener('click',v=>{v.stopPropagation();if(talks())stop(last())});
  /* a finger next to the paper does nothing, there's an X for that. A tap on whoever is talking, or just past the edge of the paper, goes on like one on the paper */
  let down=null;const on_=(x,y)=>{const r=paper.getBoundingClientRect();return x>r.left-14&&x<r.right+14&&y>r.top-24||tapOn(e.p.o,x,y)<1e9};
  gEl.addEventListener('pointerdown',v=>{down=talks()?{id:v.pointerId,x:v.clientX,y:v.clientY,t:when(v)}:null});
  gEl.addEventListener('pointermove',v=>{if(down&&down.id===v.pointerId&&Math.hypot(v.clientX-down.x,v.clientY-down.y)>16)down=null});gEl.addEventListener('pointercancel',()=>{down=null});
  gEl.addEventListener('pointerup',v=>{const q=down;if(!q||q.id!==v.pointerId)return;down=null;if(!talks()||when(v)-q.t>500)return;if(on_(q.x,q.y))taps()});
  addEventListener('keydown',v=>{if(!talks()||v.repeat)return;if(v.code==='Escape')leave();else if((v.code==='Space'||v.code==='Enter')&&!(v.target.closest&&v.target.closest('button')))next()});
  /* a small bubble over somebody who has something on their mind, with a picture of what it is about */
  const PIC={
    /* something came after them */
    smoke(c){c.translate(-12.6,-12.6);c.scale(1.05,1.05);c.fillStyle='#5f43a8';c.strokeStyle='#3a2350';c.lineWidth=1.6;const p=new Path2D('M2.500 17c0 2.900 2.300 5 5.300 5 4 0 5.900-2.300 7.500-5 1.300-2.200 2.700-3.500 5.700-3.400-1.300-1.500-3.300-1.900-5.400-1 2.700-1.900 2.600-5 6-7-3.900-.6-6.700 1.200-8.300 4.100C13.600 7 13.200 4.400 15.700 2c-4.600.7-6.800 3.800-7.300 7.300C7.900 12.900 2.500 12.700 2.500 17Z');c.fill(p);c.stroke(p)},
    /* they'd like a word with her */
    talk(c){c.fillStyle='#5d3a5c';for(const x of[-7,0,7]){c.beginPath();c.arc(x,0,2.500,0,6.3);c.fill()}},
    /* she has what they need */
    cure(c){c.lineWidth=1.700;c.strokeStyle='#5d3a5c';c.beginPath();c.moveTo(-3,-10);c.lineTo(3,-10);c.lineTo(3,-4);c.bezierCurveTo(8,-2,10,2,10,5);c.bezierCurveTo(10,10,5,11.5,0,11.5);c.bezierCurveTo(-5,11.5,-10,10,-10,5);c.bezierCurveTo(-10,2,-8,-2,-3,-4);c.closePath();c.fillStyle='#fff';c.fill();c.save();c.clip();c.fillStyle='#7fc46a';c.fillRect(-11,3,22,10);c.restore();c.stroke();c.fillStyle='#b9855a';c.fillRect(-3.500,-12.5,7,3.500);c.strokeRect(-3.500,-12.5,7,3.500)},
    /* they want to hear how it went */
    ask(c){c.font='700 25px Almendra,serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#5d3a5c';c.fillText('?',0,1.5)},
    web(c){c.lineWidth=1.500;c.strokeStyle='#5d3a5c';for(let i=0;i<4;i++){const a=i*.785+.2;c.beginPath();c.moveTo(Math.cos(a)*10.5,Math.sin(a)*10.5);c.lineTo(-Math.cos(a)*10.5,-Math.sin(a)*10.5);c.stroke()}c.lineWidth=1.4;for(const r of[4.6,8.7]){c.beginPath();for(let i=0;i<=8;i++){const a=i*.785+.2,b=a-.39;if(i)c.quadraticCurveTo(Math.cos(b)*r*.74,Math.sin(b)*r*.74,Math.cos(a)*r,Math.sin(a)*r);else c.moveTo(Math.cos(a)*r,Math.sin(a)*r)}c.stroke()}},
    silk(c){c.translate(-1.5,-.5);c.fillStyle='#cbbaf7';c.strokeStyle='#5d3a5c';c.lineWidth=1.9;c.beginPath();c.moveTo(6,6);c.quadraticCurveTo(10,9.5,13,5.500);c.stroke();c.beginPath();c.arc(0,0,8.6,0,6.3);c.fill();c.save();c.clip();c.lineWidth=1.5;for(const[x,y,r]of[[-9,-7,9],[-9,-7,12.5],[-9,-7,16],[11,-5,8],[11,-5,11.5]]){c.beginPath();c.arc(x,y,r,0,6.3);c.stroke()}c.restore();c.beginPath();c.arc(0,0,8.6,0,6.3);c.stroke()}};
  function draw(dt){if(s.k>.4)return;for(const p of room?NAVE.in?TUTOR.tale.cast.filter(p=>p.tell&&p.kind):JOBS.s.guest?[JOBS.s.guest]:[]:TOWN.folk){const k=TUTOR.says(p)?null:p.nave?TUTOR.tale.sign(p):p.actor?JOBS.sign(p)||LINES.about(p):LINES.about(p);if(!k||!p.o||!p.o.g.visible||p.run&&p.run.own||p===SEES.who)continue;const q=Math.hypot(p.x-P.position.x,p.z-P.position.z);if(q>16)continue;const[x,y0]=onScreen(p.x,p.o.tall+.34+(p.actor||p.nave?p.y:0),p.z),y=y0-12+Math.sin(now2*2.6)*2.2;
    ctx.save();ctx.translate(x,y);ctx.globalAlpha=1-s.k*2.5;ctx.lineJoin='round';const g=()=>{ctx.beginPath();ctx.ellipse(0,-4,18,15.500,0,0,6.3);ctx.moveTo(6,8.500);ctx.lineTo(-1.500,18);ctx.lineTo(-5,9);ctx.closePath()};g();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();g();ctx.fillStyle='#fff4d8';ctx.fill();ctx.translate(0,-4);PIC[k](ctx);ctx.restore()}}
  return{s,NAME,ask,tell,stop,leave,last,enough,steer,step,next,draw,on:()=>!!e,talks,/* the line that is being said */get saying(){return e&&e.ph==='talk'&&e.say||null},with:p=>!!e&&e.p===p,/* the last talk with them is over, and she knows everything they had to say */heard:p=>out_.has(p),/* she left in the middle of it */cut:p=>left.has(p),/* something new to tell her, from the start */forget(p){left.delete(p);out_.delete(p)},get partner(){return e&&e.p}}})();

/* ================= burning up =================
   What the hunter kills doesn't stay. It turns black from the top down, the edge glows, and what's left drifts off as sparks and ash.
   d.ash: how far it is, 0 to 1. The skin does the rest: more than 1 on uFear is fire */
const pyre=[];
const outline=(d,v)=>d.g.traverse(o=>{if(o.isMesh&&o.material===d.ms[0].userData.edge)o.visible=v}),shade_=(d,v)=>d.g.traverse(o=>{if(o.isMesh&&o.material===d.ms[0])o.castShadow=v});
/* wait: how long until it catches fire */
function burnUp(d,then,wait=0){SND.play('burnup',{x:d.g.position.x,z:d.g.position.z,at:wait});fogOff(d);d.ash=0;d.fear=0;d.dark.value=1;pyre.push({d,then,T:1.75,s:0,wait})}
function pyreStep(dt){for(let i=pyre.length;i--;){const q=pyre[i],d=q.d,p=d.g.position,h=d.k.h;if(q.wait>0){q.wait-=dt;continue}if(!d.ash)outline(d,false);d.ash=Math.min(1,d.ash+dt/q.T);d.dark.value=1+d.ash;if(d.ash>.5&&!q.dark){q.dark=true;shade_(d,false)}
    /* sparks where it's burning right now, and flakes that float away */
    q.s+=dt*62;while(q.s>1){q.s--;const a=dice()*6.283,r=d.r*(.3+dice()*.75),y=h*Math.max(.08,1.05-d.ash*1.15)*(.75+dice()*.4);art.spark(p.x+Math.sin(a)*r,p.y+y,p.z+Math.cos(a)*r,[0xffc24a,0xff8a30,0xffe9a0,0x3a2a30,0xff6a2a,0x2a1a22][dice()*6|0],1,1.3+dice()*1.1,.05+dice()*.045)}
    if(d.ash>=1){pyre.splice(i,1);unburn(d);d.g.visible=false;if(q.then)q.then()}}}
/* the next one that gets this body shouldn't be on fire */
function unburn(d){d.ash=undefined;d.dark.value=0;outline(d,true);shade_(d,true)}
/* ================= nobody may see it =================
   People are scared of devils, and of anybody who gets along with them. So as soon as somebody is near, her familiar slips into her shadow, and once nobody is around any more it comes out again. All of that goes by itself, and nobody has to tap on anything.
   It only stays away if she has sent it away herself, in the grimoire. After the end nobody is scared, and it doesn't hide at all.
   who: which one is in her shadow */
const SHADE=(()=>{
  const S=Math.sin,C=Math.cos,NEAR=11.5,ALONE=14.5,IN=.68,OUT=.80,ease=u=>{u=u<0?0:u>1?1:u;return u*u*(3-2*u)};
  let who=null,calls=false,wait=0,slip=null,pool=null,look=0,cool=0,since=0;
  /* how far away the closest person is */
  const eyes=()=>{let b=1e9;/* the story has people coming any moment */if(TUTOR.tale.hush)return 0;if(!room&&!TUTOR.tale.over)for(const p of TOWN.folk){const q=Math.hypot(p.x-P.position.x,p.z-P.position.z);if(q<b)b=q}return b};
  /* and how close somebody gets in the next three seconds, if everybody keeps going. Otherwise it would come out just to hide again */
  const soon=()=>{let b=1e9;if(!TUTOR.tale.over)for(const p of TOWN.folk){const x=p.x-P.position.x,z=p.z-P.position.z;if(Math.abs(x)>60||Math.abs(z)>60)continue;const v=p.v||0,u=S(p.yaw)*v-vel.x,w=C(p.yaw)*v-vel.z,s=u*u+w*w,t=s>.01?Math.max(0,Math.min(3,-(x*u+z*w)/s)):0,q=Math.hypot(x+u*t,z+w*t);if(q<b)b=q}return b};
  /* a dark puddle with a violet rim, on the ground */
  function puddle(){if(pool)return pool;const G=new THREE.CircleGeometry(1,28);G.rotateX(-Math.PI/2);pool=new THREE.Mesh(G,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},k:{value:0}},vertexShader:'varying vec2 q;void main(){q=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec2 q;uniform float t,k;void main(){float a=atan(q.y,q.x),d=length(q)+.045*sin(a*3.+t*2.)+.035*sin(a*5.-t*3.1),e=1.-smoothstep(.90,.96,d);if(e<.02)discard;vec3 c=mix(vec3(.075,.040,.17),vec3(.20,.10,.42),smoothstep(.25,.85,d));c=mix(c,vec3(.80,.64,1.),smoothstep(.83,.90,d));gl_FragColor=vec4(c,e*k*.95);}'}));pool.renderOrder=3;pool.visible=false;scene.add(pool);return pool}
  function lay_(x,z,r,k){const m=puddle();m.visible=r>.02;m.position.set(x,BESIDE.floor(x,z)+.03,z);m.scale.setScalar(Math.max(.01,r));m.material.uniforms.t.value=now2;m.material.uniforms.k.value=k}
  function drops(x,z,r,dt){if(dice()<40*dt){const a=dice()*6.283,q=r*(.5+dice()*.5);art.spark(x+S(a)*q,BESIDE.floor(x,z)+.08,z+C(a)*q,[0xc9a2ff,0x9a6bff,0xe9d8ff,0x5a35a8][dice()*4|0],1,1.5,.055)}}
  /* whatever was going on with it is over at once: the screen went dark, or somebody needs it */
  function over(){const q=slip;if(!q)return;slip=null;if(pool)pool.visible=false;const p=q.o.g.position;p.y=BESIDE.floor(p.x,p.z);if(!q.up)q.o.g.visible=false}
  function hide(now){const o=pet;if(!o)return;if(!now)SND.play('dismiss',{v:.5,r:.9});HUG.stop();/* it had only just begun to come out */const d=slip&&slip.up&&slip.o===o?slip.d:0;slip=null;who=o.kind;wait=0;cool=o.cd||0;since=now2;if(o.mode!=='follow'){o.mode='follow';o.sq=0}pet=null;const p=o.g.position;
    slip={o,up:false,t:0,d,x:p.x-P.position.x,z:p.z-P.position.z};if(now)over();else puff(p.x,p.z,0,0);paintBook();keep();TUTOR.hid()}
  /* it goes down into the puddle and keeps up with her while it does. What's left of the puddle slips under her feet */
  function sink(dt){const q=slip,o=q.o,h=P.position,u=Math.min(1,(q.t+=dt)/IN),p=o.g.position,far=Math.abs(BESIDE.floor(h.x+q.x,h.z+q.z)-h.y)>.9,s=far?0:ease((u-.48)/.52),x=h.x+q.x*(1-s),z=h.z+q.z*(1-s),R=o.k.r+.42,r=R*ease(u*3.4)*(1-.72*s)*(far?1-ease((u-.75)/.25):1);
    p.set(x,BESIDE.floor(x,z)-o.k.h*1.08*(q.d+(1-q.d)*ease((u-.05)/.62)),z);o.g.rotation.y+=dt*2.4*u;art.act(o,dt,now2,{calm:true});lay_(x,z,r,ease(u*4)*(1-ease((u-.88)/.12)));drops(x,z,R,dt);if(u>=1)over()}
  /* and out again: the puddle comes from under her feet to its place next to her, and up it goes. now: it's simply there */
  function back(now){const k=who;if(!k)return;if(!now){SND.play('summon',{v:.45});SND.play(k+'.calm',{at:.7,v:.7})}who=null;calls=true;summon(k);calls=false;if(!pet)return;pet.cd=Math.max(.9,cool-(now2-since));pet.grow=1;pet.g.scale.setScalar(1);if(!now)slip={o:pet,up:true,t:0,d:1}}
  /* after everything has moved. It walks along with her all the time, there's just not much of it to see yet */
  function late(dt){const q=slip;if(!q||!q.up)return;const o=q.o;if(o!==pet||trip||HUG.with(o)||o.mode!=='follow')return over();
    const u=Math.min(1,(q.t+=dt)/OUT),h=P.position,p=o.g.position,s=Math.abs(p.y-h.y)>.9?1:ease(u/.40),x=h.x+(p.x-h.x)*s,z=h.z+(p.z-h.z)*s,R=o.k.r+.42,up=(u-.24)/.50;
    q.d=1-ease(up);p.y-=o.k.h*1.08*q.d;if(up>0&&up<1)o.sq=-.45*S(up*Math.PI);else if(up>=1&&!q.top){q.top=true;o.sq=.55}
    lay_(x,z,R*(.28+.72*s)*ease(u*6)*(1-ease((u-.74)/.26)),ease(u*6));drops(x,z,R,dt);if(u>=1){slip=null;pool.visible=false}}
  /* the one with her has changed. k: who it is now, or nobody. Somebody could see it: then it stays in her shadow for now */
  function meet(k){if(slip)over();who=null;if(k&&!room&&!trip&&eyes()<NEAR){who=k;wait=0;cool=0;since=now2;if(!TUTOR.tale.hush)say('It waits in your shadow until you’re alone.',3);return true}return false}
  function step(dt){
    if(slip&&!slip.up){if(trip)over();else sink(dt)}
    if((look-=dt)>0)return;look=.12;
    if(pet&&!room&&eyes()<NEAR&&!vowing()){hide(!!trip);return}
    if(!who||slip)return;
    /* at home nobody is looking, so it's simply there. In the church and while somebody is visiting it stays where it is */
    if(room){if(!TUTOR.tale.company&&!(NAVE.in&&!TUTOR.tale.over)&&!(trip&&trip.f))back(!!trip);return}
    /* she's alone when nobody has been near for a moment. Never in the middle of a scene or a talk */
    wait=eyes()>ALONE&&soon()>NEAR+.5?wait+.12:0;if(wait>.6&&!trip&&!me.down&&!TUTOR.holds&&!TUTOR.tale.acts&&!TUTOR.tale.lies&&!TALK.on())back()}
  return{step,late,hide,back,meet,eyes,soon,get who(){return who},get slips(){return!!slip},/* it comes up out of the shadow, not out of a cloud of dust */get calls(){return calls},drop(){who=null;paintBook()}}})();
/* ================= who can see her =================
   Nobody may know what she is. So as long as somebody from the village can see her she doesn't cast, and she doesn't dispel or bind anything, either. She can roll, run, or lead it away from them.
   They can see her if they're on the screen, close enough, and there's nothing in between. It takes a moment until that counts, and a moment until it's over, so nothing flickers.
   who: the one who can see her. free: the two times she does it anyway */
const SEES=(()=>{const FAR=17,HID=8;let who=null,on=0,off=0,look=0,rest=0,shown=false,pop=0;
  const sees=p=>{if(!p.o||!p.o.g.visible||p.x>9e3)return false;/* somebody who doesn't take her eyes off her */if(p.all_)return true;if(Math.hypot(p.x-P.position.x,p.z-P.position.z)>(p.far_||(p.hides_?HID:FAR)))return false;/* from a window up there everything in front of that wall */if(p.at_)return(P.position.x-p.x)*p.at_[0]+(P.position.z-p.z)*p.at_[1]>0;const[x,y]=onScreen(p.x,p.o.g.position.y+(p.o.tall||1.6)*.7,p.z);return x>-4&&y>-8&&x<cw+4&&y<ch+26&&TOWN.tools.sight(P.position.x,P.position.z,p.x,p.z,.05)};
  /* somebody at a window can have words of their own for it */const tip=()=>say(who&&who.tip_||'Somebody can see you. Get away from them before you cast.',4.2);
  /* the sign for it: an open eye */
  function eye(x,y,s,al=1){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha=al;ctx.lineJoin='round';const lid=()=>{ctx.beginPath();ctx.moveTo(-13,0);ctx.quadraticCurveTo(0,-13.5,13,0);ctx.quadraticCurveTo(0,13.5,-13,0);ctx.closePath()};lid();ctx.lineWidth=6;ctx.strokeStyle=INK;ctx.stroke();lid();ctx.fillStyle='#fff1d9';ctx.fill();ctx.fillStyle='#8a5bd6';ctx.beginPath();ctx.arc(0,0,5.3,0,6.3);ctx.fill();ctx.fillStyle=INK;ctx.beginPath();ctx.arc(0,0,2.5,0,6.3);ctx.fill();ctx.restore()}
  return{FAR,eye,free:false,get who(){return who},
    step(dt){rest-=dt;pop=Math.max(0,pop-dt*3);if((look-=dt)>0)return;look=.12;
      if(SEES.free||TUTOR.tale.open_||room||trip||TUTOR.on||TUTOR.tale.over){who=null;on=off=0;shown=false;return}
      const war=DUEL.on||!!stunned();let b=null,d=1e9;if(war||who)for(const p of[...TOWN.folk,...TUTOR.tale.eyes]){const q=Math.hypot(p.x-P.position.x,p.z-P.position.z);if(q<d&&(q<FAR||p.all_)&&sees(p)){d=q;b=p}}
      if(b){off=0;if((on+=.12)>.3||who)who=b}else{on=0;if(who&&(off+=.12)>.55)who=null}
      if(!war){shown=false;return}
      if(who&&!shown){shown=true;if(rest<=0){rest=14;tip()}}else if(!who&&shown){shown=false;if(TUTOR.few('unseen'))say('Nobody’s looking.',1.8)}},
    /* she tries anyway */
    no(i){if(i>=0)me.bad[i]=.35;pop=1;SND.play('deny',{gap:.25});if(rest<11.5){rest=14;tip()}},
    /* over whoever it is */
    draw(){if(!who||!who.o||!(DUEL.on||stunned()))return;const[x,y]=onScreen(who.x,who.o.g.position.y+who.o.tall+.30,who.z);eye(x,y-13+Math.sin(now2*3)*1.6,.95+pop*.35)}}})();
