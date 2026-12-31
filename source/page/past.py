# what really happened: two old friends, the cages, and everybody who knows a piece of it. Runs after goal.py
P_=ROOT+'/page/tale/past/'
rd=lambda n:open(P_+n+'.js').read().rstrip('\n')
# ---- the cages, the sled and the other things, see tale/past/things.js
r(" /* ---------- the glimmer: a glint that sits on the plant, and a few that come off it ---------- */",rd('things')+"\n /* ---------- the glimmer: a glint that sits on the plant, and a few that come off it ---------- */")
# ---- the pictures from back then
r("    /* ================= the little girl =================\n",rd('memory')+"\n"+rd('books')+"\n"+rd('bear')+"\n"+rd('clown')+"\n"+rd('snake')+"\n\n    /* ================= the little girl =================\n")
r("    function step2(dt){newsStep(dt);tomeStep(dt);","    function step2(dt){newsStep(dt);tomeStep(dt);yardStep();if(olds.length)oldStep(dt);")
r("#shout.keep{opacity:1!important}","#shout.keep{opacity:1!important}#then{position:fixed;inset:0;pointer-events:none;opacity:0;transition:opacity .5s;background:radial-gradient(ellipse 74% 66% at 50% 47%,#0000 62%,#f6d9a02e 78%,#f3cf8ea6 100%);box-shadow:inset 0 0 0 10px #f7e2b4d9,inset 0 0 0 12px #7a5a4a99}#then.on{opacity:1}")
# for testing: one of those pictures right away
r("    return{herd(){","    const SHOWS={hunter:()=>[FIRST,CALM,GONE,PRINTS],wood:()=>[NIGHT],truth:()=>[],inn:()=>[FRIENDS,ASKED,ROW_,ALONE_]};\n    return{show_:n=>{halt();run_=staged(()=>memory(SHOWS[n]()));rest=0},herd(){")

# ---- she rides on something: the boat isn't the only one
r("  function ride(dt){const q=rides;if(q.hop===undefined){","  function ride(dt){const q=rides;if(q.on)return q.on(dt);if(q.hop===undefined){")
# ---- the woodcutter comes after the flower
r("yield 2;yield*wish();yield*work(2);yield*calmly(1)};","yield 2;yield*wish();yield*wood();yield*show();yield*calmly(1)};")

# ---- the big things have a reward of their own. If she already has that one from before they give her the next one they've got
r("    woodcutter:{list:[['hat:rope','I’d make you a hat for it.',[['Here’s your hat.'],['The rope is so the wind doesn’t get it.','happy']]],['r:dye:brown',","    woodcutter:{story:['hat:rope','sled','',[['Here’s your hat.'],['The rope is so the wind doesn’t get it.','happy']]],\n      list:[['r:dye:brown',")
r("    innkeeper:{list:[['r:quick','I’ve got a recipe for quick fingers. It’s yours, love.',[['And here’s the recipe, love. A traveler paid me with it.'],['I didn’t ask what he needed that for.']]]],food:","    innkeeper:{story:['r:quick','laughed','',[['Here’s the recipe, love. A traveler paid me with it.'],['I didn’t ask what he needed that for.']]],list:[],food:")
r(",['coat:rope','I’ve got a coat you could have.',[['Here’s the coat.'],['It’s been everywhere with me. I washed it, though.']]]],\n      food:['sausage',","],story:['coat:rope','shed','',[['Here. It’s cold.'],['It’s been everywhere with me. I washed it, though.']]],\n      food:['sausage',")
r("still=(kind,k)=>!!find(kind,k)&&(k===OF[kind].food[0]||!had(k)),next=kind=>(OF[kind].list.find(q=>!had(q[0]))||OF[kind].food)[0];","still=(kind,k)=>!!find(kind,k)&&(k===OF[kind].food[0]||!had(k)),next=kind=>(OF[kind].list.find(q=>!had(q[0]))||OF[kind].food)[0],/* what she gets for the big thing */big=kind=>had(OF[kind].story[0])?next(kind):OF[kind].story[0];")
r("offer:(kind,k)=>find(kind,k)[1],/* for the big things. then: what they say after that */story(kind,then){const s=OF[kind]&&OF[kind].story;return s&&!had(s[0])?hand(kind,s[0],s[3],then):then||[]},","big,/* t: what they say when it's the big one */offer:(kind,k,t)=>t&&k===OF[kind].story[0]?t:find(kind,k)[1],/* for the big things. then: what they say after that */story(kind,then){const s=OF[kind]&&OF[kind].story;return s&&!had(s[0])?tail_(s[0],hand(kind,s[0],s[3],then),then):then||[]},")
r("  const owes=kind=>{","  /* only something to wear has a question after it. Everything else simply goes on */\n  const tail_=(k,l,then)=>wear_(k)?l:[...l,...(then||[])];\n  const owes=kind=>{")
# ---- the parts of the story, for testing. New ones go to the end, so the numbers stay the same. ORDER: how they're listed
r("SEVEN=[...THREE_,'mass','missing','lamp','dark','girl'],NINE=[...SEVEN,'sent','teaAsk','slept'];","SIX_=[...THREE_,'mass','hand','wish','woodAsk','bear','sled','wood','showAsk','laughed','show'],SEVEN=[...SIX_,'missing','lamp','dark','girl'],NINE=[...SEVEN,'marshAsk','shed','marsh','sent','teaAsk','slept'];")
for a,b in (("['The girl is missing',7,ALL,[...THREE_,'mass'],","['The girl is missing',7,ALL,[...SIX_],"),("['Her lantern',7,ALL,[...THREE_,'mass','missing'],","['Her lantern',7,ALL,[...SIX_,'missing'],"),("['The Dark at the standing stones',7,ALL,[...THREE_,'mass','missing','lamp'],","['The Dark at the standing stones',7,ALL,[...SIX_,'missing','lamp'],"),("['“It isn’t evil!”',7,ALL,[...THREE_,'mass','missing','lamp','dark'],","['“It isn’t evil!”',7,ALL,[...SIX_,'missing','lamp','dark'],"),
  ("['The priest can’t sleep',8,ALL,[...SEVEN,'sent'],","['The priest can’t sleep',8,ALL,[...SEVEN,'marshAsk','shed','marsh','sent'],"),("['The sleep tea',8,ALL,[...SEVEN,'sent','teaAsk'],","['The sleep tea',8,ALL,[...SEVEN,'marshAsk','shed','marsh','sent','teaAsk'],")):r(a,b)
r("'won','small'],{},4,[.4,-9]]];","'won','small'],{},4,[.4,-9]],\n      /* 22 */['His books',6,ALL,[...THREE_,'mass'],{},4,[-86,-91]],['The woodcutter’s last log',6,ALL,SIX_.slice(0,SIX_.indexOf('woodAsk')),{},4,[8,-5]],['The Bear and the sled',6,ALL,SIX_.slice(0,SIX_.indexOf('bear')),{},4,[-98,3]],['The sixth cage',6,ALL,SIX_.slice(0,SIX_.indexOf('wood')),{},4,[-40,14]],\n      /* 26 */['The innkeeper can’t sleep',6,ALL,SIX_.slice(0,SIX_.indexOf('showAsk')),{},4,[4,-4]],['The travelling show',6,ALL,SIX_.slice(0,SIX_.indexOf('laughed')),{},4,[90,-90]],['The hunter and the marsh',8,ALL,[...SEVEN],{},4,[8,-12]],['The Snake',8,ALL,[...SEVEN,'marshAsk'],{},4,[-140,-22]]],ORDER_=[0,1,2,3,4,5,6,7,8,22,23,24,25,26,27,9,10,11,12,28,29,13,14,15,16,17,18,19,20,21];")
r("SITES,PARTS:PARTS_,did,note,","SITES,PARTS:PARTS_,ORDER:ORDER_,did,note,")
r("...TUTOR.tale.PARTS.map(([n],i)=>['Story: '+n,0,0,null,()=>TUTOR.tale.jump(i)]));","...TUTOR.tale.ORDER.map(i=>['Story: '+TUTOR.tale.PARTS[i][0],0,0,null,()=>TUTOR.tale.jump(i)]));")
# ---- meanwhile the others of that kind keep out of it, and once somebody has stopped being afraid of a kind it stays calm for good
r("o=k==='storm'&&did('sheepAsk')&&!did('sheep')?FOLD:k==='dark'&&sv.ch===7&&!did('girl')?RING:null;","o=k==='storm'&&did('sheepAsk')&&!did('sheep')?FOLD:k==='dark'&&sv.ch===7&&!did('girl')?RING:k==='brute'&&did('woodAsk')&&!did('wood')?SLED_:k==='hexer'&&did('showAsk')&&!did('show')?SHOW_:k==='snake'&&did('marshAsk')&&!did('marsh')?LAIR:null;")
r("k==='storm'&&did('sheep')||k==='fire'&&did('burn')||k==='dark'&&did('girl'),","k==='storm'&&did('sheep')||k==='fire'&&did('burn')||k==='dark'&&did('girl')||k==='brute'&&did('wood')||k==='hexer'&&did('show')||k==='snake'&&did('marsh'),")

# ---- she can laugh. glee: how much longer
r("  hero.mood=TUTOR.tale.lies>.55?'blink':","  {const g=TUTOR.tale.glee;if(g>0){const a=Math.abs(Math.sin(now2*11)),k=Math.min(1,g*4);hero.up.position.y+=.075*a*k;hero.up.rotation.x+=(-.14+.10*a)*k;hero.head.rotation.x+=(-.26+.16*a)*k;hero.arms.forEach((o,i)=>{o.rotation.x+=(-.95-o.rotation.x)*k;o.rotation.z+=((i?-1:1)*.22-o.rotation.z)*k})}}\n  hero.mood=TUTOR.tale.glee>0?'happy':TUTOR.tale.lies>.55?'blink':")
r("yardStep();if(olds.length)oldStep(dt);","yardStep();if(olds.length)oldStep(dt);if(glee_>0)glee_-=dt;")
r("/* 1 while she lies there */get lies(){return lies_},","/* 1 while she lies there */get lies(){return lies_},get glee(){return glee_},")

# ---- the hunter, before the priest sends for her. And the small requests are up to her now, nothing waits for them
r("      if(!did('sent')){yield*work(3);yield*calmly(5);","      yield*marsh();\n      if(!did('sent')){yield*calmly(5);")
r("due_=()=>helped()>1&&sv.cures>=T.jobs,","due_=()=>helped()>1,")
# ---- and if she goes down in there he says something else
r("k=night?'night':where==='The old ruin'?'ruin':","k=night?'night':did('marshAsk')&&!did('marsh')?'snake':where==='The old ruin'?'ruin':")
r("      if(k==='ruin')return[['You were up at the old ruin, weren’t you?','scared'],","      if(k==='snake'){told_c.delete(k);return[['You went down, and I just stood there.','scared'],['I couldn’t move. I’m sorry.','scared',[['We’ll try again',()=>[['… All right. By the lantern.'],...rest]]]]]}\n      if(k==='ruin')return[['You were up at the old ruin, weren’t you?','scared'],")

# ---- his handwriting: in both of his books, with the leaf he always draws under it
r("family=Almendra:wght@700&display=swap","family=Almendra:wght@700&family=Caveat:wght@700&display=swap")
r("const badge=k=>","/* he draws one under everything he writes */const SIG='<svg class=\"sig\" viewBox=\"0 0 44 26\" aria-hidden=\"true\"><path d=\"M4 23C11 9 23 3 40 4 38 17 26 24 10 20.500M4 23C14 17.500 24 12 34 8M16 16.500l1-6M23 13l1.500-6M20 14.500l6 3.500M27 11l6 3\"/></svg>';\nconst badge=k=>")
r('<p class="tale">${p.l}</p>`,`<h2>${KINDS[k].n}</h2>','<p class="tale${k===\'cherub\'?\' hers\':\'\'}">${p.l}${k===\'cherub\'?\'\':SIG}</p>`,`<h2>${KINDS[k].n}</h2>')
r('<p class="tale">${b.tale}</p>${n?','<p class="tale${part(k)===\'cure\'?\'\':\' hers\'}">${b.tale}${part(k)===\'cure\'?SIG:\'\'}</p>${n?')
r("#shout.keep{opacity:1!important}#then{","#book .tale:not(.hers),#pack .tale:not(.hers),#two .tale{font:700 20px/1 Caveat,'Bradley Hand',cursive;color:#4a4a8a}.sig{display:block;width:34px;height:20px;margin:3px auto 0;overflow:visible}.sig path{fill:none;stroke:#4a4a8a;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}#shout.keep{opacity:1!important}#then{")
for a,b in (("l:'Bites when it’s happy. It is always happy.'","l:'Bites when it’s happy. Loves carrots.'"),("l:'Woken up far too early. Gives very tight hugs.'","l:'Gives very tight hugs. My ribs will be fine.'"),("l:'That isn’t its face. Don’t ask to see its face.'","l:'Tells the same joke every night. I always laugh.'"),("l:'In no hurry. It always gets there in the end.'","l:'The gentlest of them all. Nobody ever stays long enough to find out.'"),
  ("l:'It only ever wants a hug.'","l:'It’s only afraid of going out.'"),("l:'It took your blanket, so there’s nowhere left to hide.'","l:'It’s afraid of the dark. I didn’t have the heart to tell it.'"),("l:'Says it won’t bite. It’s smiling, though.'","l:'Always cold. Sleeps on my feet.'"),("l:'She made you a hammock. Don’t lie down in it.'","l:'It made me a handkerchief. I don’t dare to use it.'"),("l:'Nothing up its sleeves. Stop asking.'","l:'Nothing up its sleeves. I’ve checked. Twice.'"),("l:'Count the seconds after the flash. There aren’t any.'","l:'Likes sheep. Thinks that it is one.'")):r(a,b)
r("#fin{position:fixed;inset:0;z-index:60;","""#two{position:fixed;left:50%;top:calc(env(safe-area-inset-top) + 7vh);width:min(94vw,430px);translate:-50% 0;pointer-events:none;opacity:0;transition:opacity .35s}#two[hidden]{display:none}#two.on{opacity:1}#two .pg{position:absolute;top:0;width:47%;height:min(46vh,290px);padding:18px 10px 10px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;background:linear-gradient(#f9efd4,#efdcae);border:2px solid var(--edge);border-radius:5px;box-shadow:0 9px 18px #1a0d2a80;transition:transform .55s cubic-bezier(.2,1.2,.4,1)}#two .l{left:1%;transform:translateX(-60%) rotate(-14deg)}#two .r{right:1%;transform:translateX(60%) rotate(12deg)}#two.on .l{transform:rotate(-3deg)}#two.on .r{transform:rotate(2.4deg)}
#two h2{margin:5px 0 4px;font:700 22px/1 Almendra,serif;color:#6a3557}#two .tale{margin:0}#two .pic{flex:0 1 auto;height:46%;width:100%;object-fit:contain}#two .sig{width:44px;height:26px;margin:9px 0 0;transition:scale .4s cubic-bezier(.2,1.6,.4,1)}#two.lit .sig{scale:1.35;filter:drop-shadow(0 0 5px #ffb43a) drop-shadow(0 0 9px #ffcf5a)}#two.lit .sig path{stroke:#7a3f9a;stroke-width:2.6}#two .pg{transition:transform .55s cubic-bezier(.2,1.2,.4,1),opacity .4s}#two.low .pg{opacity:0}@media (max-height:500px){#two{top:calc(env(safe-area-inset-top) + 74px);width:min(80vw,480px)}#two .pg{height:min(58vh,236px)!important;padding:12px 10px 8px!important}#two .odd{top:22px!important}}
#two .odd{position:absolute;left:0;right:0;top:calc(min(46vh,290px)*.56);display:flex;justify-content:center;gap:2%}#two .odd>div{width:23%;opacity:0;scale:.4;transition:opacity .18s,scale .34s cubic-bezier(.2,1.7,.4,1);text-align:center}#two.o0 .odd>div:nth-child(1),#two.o1 .odd>div:nth-child(2),#two.o2 .odd>div:nth-child(3),#two.o3 .odd>div:nth-child(4){opacity:1;scale:1}#two .odd b{display:block;position:relative;width:66px;height:66px;margin:auto;background:#fff1d9;border:2.5px solid var(--edge);border-radius:50%;box-shadow:0 5px 9px #1a0d2a80}#two .odd i{position:absolute;inset:0;display:grid;place-items:center;transition:opacity .35s,scale .4s cubic-bezier(.2,1.6,.4,1)}#two .odd i+i{opacity:0;scale:.3}#two .odd i+i svg{width:46px;height:46px}#two.who .odd i:first-child{opacity:0;scale:.5}#two.who .odd i+i{opacity:1;scale:1}#two .odd .wi,#two .odd .wi i{width:44px;height:44px;position:static;border:0;background-color:#0000;box-shadow:none;padding:0;margin:0}#two .odd span:last-child{display:block;margin-top:5px;font:600 12.5px/1.12 Fredoka,sans-serif;color:#fff1d9;text-shadow:0 1px 2px #1c1130,0 0 5px #1c1130,0 0 9px #1c1130}
#fin{position:fixed;inset:0;z-index:60;""")
r("else if(k==='herbs'){const j=JOBS.unread()[0],","else if(k==='herbs'&&read_)read_();else if(k==='herbs'){const j=JOBS.unread()[0],")
r("yield 2;yield*wish();","yield 2;yield*books();yield*wish();")

i=s.index("  return{all,",s.index("const NOTES="));s=s[:i]+"  return{pic:svg,all,"+s[i+len("  return{all,"):]

# ---- what the priest tells her at the ruin
a=s.index("    /* what really happened that night. He tells it, and it doesn't fit what you see */");b=s.index("    /* ================= the evening after =================",a)
s=s[:a]+rd('truth')+"\n\n"+s[b:]

# ---- the evening at her door
a=s.index("    /* ================= the village at her door =================");b=s.index("    let god=null;",a)
s=s[:a]+rd('mob')+"\n"+s[b:]
r("p=hire(k,a,b,look_(a,b,...SKY,.4),'scared',mob);p.torch=mob==='torch'}};","p=hire(k,a,b,look_(a,b,...SKY,.4),'scared',mob);p.torch=mob==='torch'}if(edge&&!kin('girl'))hire('girl',...EDGE_.girl,YAW,'scared').panic=.6};")
r("""yield*speaks(pr,'There she is!',1.7);yield*speaks(pr,'She’s a witch!',2);yield*speaks(inn,'A witch?',1.4);yield*speaks(fa,'But she’s our apothecary! My knees …',2.7);yield*speaks(pr,'She lives with devils. I saw it with my own eyes!',3.1);
      for(const p of L)p.panic=.35;""","""yield*speaks(pr,'There she is!',1.7);yield*speaks(pr,'She’s a witch!',2);yield*speaks(fa,'But she’s our apothecary! My knees …',2.7);yield*speaks(pr,'She lives with devils. I saw it with my own eyes!',3.1);
      /* and one after the other they walk over to her */
      {const g=hire('girl',-93.4,-96.2,look_(-93.4,-96.2,...SKY),'calm');L.push(g);for(const[k,[r,f],when,t]of SIDE_){if(when&&!did(when))continue;const p=kin(k);p.mood='calm';p.panic=0;walks(p,[[r,f,look_(r,f,...MOB[0].slice(1,3),.35)]],k==='girl'?4.4:2.7);if(k==='woodcutter')SCENE.at(-90.1,-90.8,.98,{v:1.2});yield k==='girl'?.75:.35;yield*speaks(p,t,1.9+t.length*.03)}
       pr.nod=0;pr.mood='scared';pr.panic=.25;yield*speaks(pr,'They’ve got into your heads!',2.1);yield*speaks(pr,'That’s how it started with him, too!',2.4);pr.panic=0}
      for(const p of L)if(!mine_(p.kind))p.panic=.35;""")
r("yield*together_(...cast.map((p,i)=>(function*(){yield i*.13;yield*stream(","yield*together_(...cast.filter(p=>!mine_(p.kind)).map((p,i)=>(function*(){yield i*.13;yield*stream(")
r("['farmer','shepherd']],[.27,'baker','We … we’re not afraid of you!',['baker','innkeeper','digger','woodcutter']]]","['farmer','shepherd','seamstress']],[.27,'baker','We … we’re not afraid of you!',['baker','digger']]]")
r("[[.72,'girl','It’s only scared! Just like all of you!',['girl']],","[[.72,'girl','It’s only scared! Just like all of you!',['girl','woodcutter','innkeeper','hunter']],")
r("revive=()=>['Get up! Please!','Don’t stop now!','You can do it!'][calls++%3];start();if(!kin('girl')){const g=hire('girl',-87.6,-95.4,YAW,'scared');g.panic=.6}","revive=()=>['Get up! Please!','Don’t stop now!','You can do it!'][calls++%3];start();")
r("if(!cast.length){crowd(true);hire('girl',-87.6,-95.4,YAW,'scared')}}","if(!cast.length)crowd(true)}")
r("['digger',-88.6,-94.6,'calm'],['woodcutter',-86.2,-90.2,'calm']];","['digger',-88.6,-94.6,'calm'],['woodcutter',-86.2,-90.2,'calm'],['hunter',-87.3,-88.4,'calm'],['seamstress',-86.0,-92.1,'calm']];")
# ---- he's buried, and they have all come: the five from the cages
r("yield 1.4;yield*thinks('Death helped. It has big hands for that.',3.2);yield*thinks('Now everybody can come and visit him.',3)});","yield 1.4;yield*thinks('Death helped. It has big hands for that.',3.2);yield*all5();yield*thinks('Now everybody can come and visit him.',3)});")
r("    CH[10]=function*(){want=null;enters=null;","""    /* he had let them out, and they haven't forgotten him */
    function*all5(){SCENE.at(148.0,258.1,.66,{v:1.1});const l=[['brute',[143.4,253.2],[146.0,256.6],'sit'],['snake',[152.8,252.6],[149.9,257.0],'low'],['hexer',[154.4,256.2],[151.0,258.3],'off'],['spider',[141.8,257.2],[145.2,258.9],'rest'],['imp',[147.2,251.2],[148.0,256.3],'sit']].map(([k,a,b,how],i)=>{const h=devil(k,...a),d=h.d,q=at(...b),c=at(...PLACE);h.friend=true;h.keeps_=true;h.sees=0;WILD.start(d,(function*(){const m=d.mind;yield i*.45;yield*WILD.do.go(d,q.x,q.z,2.1,.2,8);m.aim=way(d.g.position,c);yield .5;WILD.pose(d,WILD.POSE[k][how]||null,.8);for(;;)yield 1})(),5);return h});
      yield 3.4;yield*thinks('They’ve all come. The five from the cages.',3.4);yield 1.2;later_.push(function f(){const left=l.filter(alive);for(const h of left)if(room||gap(h.d.g.position,you)>26&&unseen(h.d.g.position))drop_h(h);if(left.length&&sv.ch===10)later_.push(f);else for(const h of left)drop_h(h)})}
    CH[10]=function*(){want=null;enters=null;""")
# ---- she asks the priest about it. He'd rather not say
r("yield*show();yield*calmly(1)};","yield*show();if(!did('asked')){yield*calmly(2);yield*hear('priest',FRIEND,{at:[3],seek:true});unaim();note('asked')}yield*calmly(1)};")
r("    CH[6]=function*(){","    const FRIEND=()=>[['Yes, apothecary?',null,[['You were his best friend',()=>[['Who told you that?','scared'],['I warned him. He got too close to them, and you know how that ended.'],['Stay away from those things. And stay away from that ruin.','scared']]]]]];\n    CH[6]=function*(){")
r("'showAsk','laughed','show'],SEVEN=","'showAsk','laughed','show','asked'],SEVEN=")
# ---- what the priest tells them all: that's how he keeps them away from it
r("""yield*speaks(pr,'And you should be!',1.9);
        yield*together_(speaks(pr,'It’s your own fear that brings the devils here!',3.6),""","""yield*speaks(pr,'And you should be!',1.9);
        yield*together_(speaks(pr,'The last apothecary got too close to them. And now he’s dead!',3.8),""")
r("yield*speaks(pr,'All of you. Every single night!',2.4);","yield*speaks(pr,'Stay away from them. All of you! Or you’re next!',2.9);")

# ---- her notes: what the story is about now
r("      if(did('wish'))add('moon','A flower that glows',","""      if(m>3&&did('sheep')&&did('burn')&&did('mass')){const P_=T_.SPOT,g=k=>GIFTS.big(k);
        if(!did('hand'))add('book','His two books','“He got too close to them.” Is there anything about that in there?',home);
        else if(!did('wish'))add('talk','The little girl','She’s looking for you.',()=>SQUARE);
        else if(!did('woodAsk'))ask('woodcutter','He’s out of wood, and he doesn’t want to talk about it.');
        else if(!did('bear'))add('brute','The woodcutter’s sled','It’s in the berry woods, right behind the big rock.',at_(...P_.sled,'the berry woods'),g('woodcutter'));
        else if(!did('sled'))add('brute','The woodcutter’s sled','The Bear wants to pull it home.',at_(...P_.sled,'the berry woods'),g('woodcutter'));
        else if(!did('wood'))add('talk','The woodcutter','He wants to show you something.',at_(...P_.bridge,'the woodcutter'));
        else if(!did('showAsk'))ask('innkeeper','The last apothecary sat at her table every week.');
        else if(!did('laughed'))add('hexer','The travelling show','Somebody laughs there, every single night.',at_(...P_.show,'the travelling show'),g('innkeeper'));
        else if(!did('show'))add('talk','The innkeeper','She still owes you a story.',()=>folk('innkeeper'));
        else if(!did('asked'))ask('priest','They were best friends. He has to know more.')}
      if(did('wish'))add('moon','A flower that glows',""")
r("    else if(c===8){if(!did('sent'))add('talk','The priest',did('pace')?","    else if(c===8){if(!did('marsh')&&!did('sent')){if(!did('marshAsk'))ask('hunter','He was going to go in there with his spear. Now he only stands around.');else add('snake','The hunter','He isn’t waiting for you. At the edge of the marsh.',at_(...T_.SPOT.edge,'the edge of the marsh'),GIFTS.big('hunter'))}\n      if(did('marsh')&&!did('sent'))add('talk','The priest','Somebody was up there with him. And he was his best friend.',()=>did('pace')?null:church());else if(!did('sent'))add('talk','The priest',did('pace')?")
r("    svg=k=>PIC[k]?`<svg viewBox=\"0 0 64 64\" width=\"34\" height=\"34\" aria-hidden=\"true\">${PIC[k]}</svg>`:BAG.svg(k,34),","    svg=k=>PIC[k]?`<svg viewBox=\"0 0 64 64\" width=\"34\" height=\"34\" aria-hidden=\"true\">${PIC[k]}</svg>`:KINDS[k]?`<svg viewBox=\"0 0 32 32\" width=\"34\" height=\"34\" aria-hidden=\"true\">${FACE[k]}</svg>`:BAG.svg(k,34),")
# ---- and the dark spots of the story on her map, for as long as it's there
r("SITES,PARTS:PARTS_,ORDER:ORDER_,did,note,","""SITES,PARTS:PARTS_,ORDER:ORDER_,SPOT:{sled:SLED_,bridge:BRIDGE_,show:SHOW_,edge:EDGE1},/* where one has gone berserk that belongs to the story. She has heard about all of them */get spots(){return[[did('sheepAsk')&&!did('cloud')&&sv.ch===6,'storm',CLOUD],[did('woodAsk')&&!did('bear'),'brute',BEAR_],[did('showAsk')&&!did('laughed'),'hexer',SHOW_],[did('marshAsk')&&!did('shed'),'snake',LAIR]].filter(q=>q[0]).map(([,kind,[r,f]])=>({kind,r,f,told:true}))},did,note,""")
r("function chartFear(){const l=Object.values(berserk).filter(b=>WORRY.known(b)&&!b.guest),","let darks=[];function chartFear(){const l=darks=[...Object.values(berserk).filter(b=>WORRY.known(b)&&!b.guest),...TUTOR.tale.spots],")
r("for(const f of Object.values(berserk))if(f.on&&WORRY.known(f)&&Math.hypot(","for(const f of darks)if(f.on&&Math.hypot(")
r("(Object.values(berserk).some(b=>WORRY.known(b)&&!b.guest)?', or one of the dark spots.'","(darks.length?', or one of the dark spots.'")

# ---- every kind has a page in the grimoire. It's hers as soon as she has dispelled the first one, also if she lets it go. What she can't do with those is call them
r("  function freed_(d){const h=d.mind.h;if(!sv.met.includes(d.kind)){sv.met.push(d.kind);keep();fearT=0}","  function freed_(d){const h=d.mind.h;if(!sv.met.includes(d.kind)){sv.met.push(d.kind);keep();fearT=0;newPage(d)}")
r("/* the grimoire: on the left the devil,","""/* all the pages there are so far: first the ones that are with her, then the others she has met */
const PAGES=()=>[...sv.bound,...sv.met.filter(k=>!sv.bound.includes(k)&&PERK[k]&&PERK[k].n&&k!=='cherub')];
/* its page comes flying out of what's left of the wisps, and into the book */
function newPage(d){if(TUTOR.no('book')||!PERK[d.kind]||!PERK[d.kind].n)return;const k=d.kind;setTimeout(()=>{const p=d.g.position,[x,y]=onScreen(p.x,p.y+1.2,p.z),b=$('bookb').getBoundingClientRect(),e=document.createElement('div');e.className='leaf1';e.innerHTML=badge(k)+'<i></i><i></i><i></i>';document.body.append(e);for(let i=0;i<4;i++)art.spark(p.x,p.y+1.2,p.z,[0xffe2a0,0xe3c8ff][i%2],4,1.8,.05);
    const X=b.left+b.width/2,Y=b.top+b.height/2,a=e.animate([{transform:`translate(${x}px,${y}px) translate(-50%,-50%) scale(.2) rotate(-30deg)`,opacity:0},{transform:`translate(${x}px,${y-66}px) translate(-50%,-50%) scale(1.15) rotate(6deg)`,opacity:1,offset:.28},{transform:`translate(${x}px,${y-70}px) translate(-50%,-50%) scale(1.1) rotate(-3deg)`,opacity:1,offset:.62},{transform:`translate(${X}px,${Y}px) translate(-50%,-50%) scale(.24) rotate(24deg)`,opacity:.9}],{duration:2100,easing:'cubic-bezier(.4,0,.3,1)'});a.onfinish=()=>{e.remove();nudge('bookb');if(!TUTOR.tale.acts&&!TALK.on())say('A new page in your grimoire: '+KINDS[k].n+'.',3.4)}},900)}
/* the grimoire: on the left the devil,""")
r("if(!sv.bound.includes(leaf))leaf=sv.active||sv.bound[0]||null;","const P_=PAGES();if(!P_.includes(leaf))leaf=sv.active||sv.bound[0]||null;")
r("$('tabs').classList.toggle('many',sv.bound.length>6);$('tabs').innerHTML=sv.bound.map(k=>`<button class=\"tab${k===sv.active?' out':''}\"","$('tabs').classList.toggle('many',P_.length>6);$('tabs').innerHTML=P_.map(k=>`<button class=\"tab${k===sv.active?' out':sv.bound.includes(k)?'':' only'}\"")
r("on=sv.bound.indexOf(k)>sv.bound.indexOf(old),","on=PAGES().indexOf(k)>PAGES().indexOf(old),")
r("turnTo(sv.bound[sv.bound.indexOf(leaf)+(d<0?1:-1)])","turnTo(PAGES()[PAGES().indexOf(leaf)+(d<0?1:-1)])")
r("  const on=sv.active===k,p=PERK[k],want=!on&&TUTOR.tale.swaps;return[","  const on=sv.active===k,p=PERK[k],want=!on&&TUTOR.tale.swaps,only=!sv.bound.includes(k);return[")
r("<button class=\"call${want?' want':''}\" data-k=\"${on?'':k}\">","${only?'<p class=\"one\">It isn’t yours yet. Draw a circle around a calm one, and it comes along.</p>':''}<button class=\"call${want?' want':''}\"${only?' hidden':''} data-k=\"${on?'':k}\">")
r(".tab[aria-selected=true]{",".tab.only{background:linear-gradient(#bca985,#a08b66)}.tab.only svg{opacity:.62;filter:saturate(.45)}.tab.only[aria-selected=true] svg{opacity:.85}.leaf1{position:fixed;left:0;top:0;width:58px;height:74px;box-sizing:border-box;padding:7px 9px;pointer-events:none;background:linear-gradient(#f9efd4,#efdcae);border:2px solid var(--edge);border-radius:4px;box-shadow:0 6px 12px #1a0d2a70}.leaf1 svg{display:block;width:36px;height:36px;margin:0 auto 4px}.leaf1 i{display:block;height:2px;margin:3px 2px 0;border-radius:2px;background:#8a7aa8}.leaf1 i:last-child{width:55%}.call[hidden]{display:none}.tab[aria-selected=true]{")

# ---- the cages are in the way, like everything big. The lights that lead her go around them, too
r("CAMP.all=CAMP.sites.flat();","CAMP.all=CAMP.sites.flat();\n/* the cages at the old ruin, and the sixth one: right and up, which way each of them looks. Three circles each */\nconst OAK=[[139.9,263.6,.55],[137.3,263.4,.75],[134.7,263.7,.97],[132.2,264.7,1.18],[130.3,266.5,1.36],[-68.2,1.7,.95]].flatMap(([r,f,a])=>[-.62,0,.62].map(d=>{const[x,z]=W(r,f);return[x+Math.cos(a)*d,z-Math.sin(a)*d,.74]}));CAMP.all.push(...OAK);")
i=s.index("  const H=CAMP.sites[CAMP.at];if(H&&");s=s[:i]+"  for(let i=0;i<OAK.length;i++){const o=OAK[i],dx=p.x-o[0],dz=p.z-o[1];if(Math.abs(dx)<2.6&&Math.abs(dz)<2.6){const d=Math.hypot(dx,dz),q=o[2]+r;if(d<q&&d>1e-4){p.x=o[0]+dx/d*q;p.z=o[1]+dz/d*q}}}\n"+s[i:]
# ---- he has been in there now
r("where==='The marsh'?'marsh':n<2?'first':null;","where==='The marsh'&&!did('marsh')?'marsh':n<2?'first':null;")
# ---- a game from before there were any of these: whatever comes before the chapter she's in has happened
r("sv.jobs=o.jobs;sv.cures=o.cures;","{const l=[],c=sv.ch;if(c>6)l.push('hand','wish','woodAsk','bear','sled','wood','showAsk','laughed','show','asked');if(c>8||sv.did.includes('sent'))l.push('marshAsk','shed','marsh');for(const k of l)if(!sv.did.includes(k))sv.did.push(k)}sv.jobs=o.jobs;sv.cures=o.cures;")
r("['Towards!','happy']]],\n      innkeeper:","['Towards!','happy']],[['He opened them himself, you say? All five?'],['So I did build them well enough.','happy']]],\n      innkeeper:")

# ---- the morning she comes home: the hunter is there, too, ready to go out and look for her. And he hears what she says. (He used to be away until you left the village, so nobody could tell you how it goes on)
r("if(!['girl','priest','innkeeper','baker'].includes(k))gone.add(k)","if(!['girl','priest','innkeeper','baker','hunter'].includes(k))gone.add(k)")
r("ba=s('baker',1.95,-8.35,-.15,-7);","ba=s('baker',1.95,-8.35,-.15,-7);s('hunter',.62,-5.16,-.15,-7);")

# ---- somebody who was just walking off is needed again: then they stay (the little girl walked out of her own homecoming)
r("function lead(kind,own){if(!own)TALE.taken(kind);let p=crew[kind];if(p)return p;","function lead(kind,own){if(!own)TALE.taken(kind);let p=crew[kind];if(p){if(p.off){p.off=false;p.to=p.then=null}return p}")

# ---- while she stands in front of the mill and that thing is still in there, the lights don't lead her somewhere else
r("const keepUp=()=>{if(aim&&!TRAIL.mark","const atMill=()=>{const s=MILL.state();return!room&&(s===1||s===2)&&sv.ch===6&&gap(you,MILL.YARD)<24};\n    const keepUp=()=>{if(aim&&!atMill()&&!TRAIL.mark")
r("if(!bell_&&(cur==='sheep'||!cur)){const g=[0,1,2].find(","if(!bell_&&!atMill()&&(cur==='sheep'||!cur)){const g=[0,1,2].find(")
r("if(TRAIL.mark||!free_()||want)return;if(!has_)","if(TRAIL.mark||!free_()||want||atMill())return;if(!has_)")
r("function lead_(dt){if(room||aim||(cool_-=dt)>0)return;","function lead_(dt){if(room||aim||atMill()||(cool_-=dt)>0)return;")
r("else if(!TRAIL.mark&&free_()&&!room){\n          if(cur==='mill')","else if(!TRAIL.mark&&free_()&&!room&&!atMill()){\n          if(cur==='mill')")

# ---- at the innkeeper's table: the camera is so close that the wall next to them opened up, and nobody is behind it
r("function step(dt,hero,foe,fight){const far=(x,z,p)=>Math.abs(p.x-x)","function step(dt,hero,foe,fight){if(U.shut){s.a=s.b=s.A=s.B=0;U.uHid.value.set(0,0);return}const far=(x,z,p)=>Math.abs(p.x-x)")
r("const ends=()=>{$c.remove('scene');","const ends=()=>{art.U.shut=false;$c.remove('scene');")
