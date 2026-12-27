# the first day, and the story in the same place where the lessons are
# ---- a road of its own, for somebody who leads her somewhere else
r("const ROAD=/*ROAD*/","const ROAD0=/*ROAD*/")
r("FANGS=26,LAWN=[43.05,-108.55];","FANGS=26,LAWN=[43.05,-108.55];let ROAD=ROAD0,walk_=false;")
r("    if(on)far(me_,you);\n","    if(on||walk_)far(me_,you);\n")
# ---- the bag is one more thing you don't have at first
r("for(const k of['map','stam','mana','heart','book'])$c.toggle","for(const k of['map','stam','mana','heart','book','bag'])$c.toggle")
# ---- what he told you about yourself: his map isn't one of those things any more
r("shout(p,p.hand&&p.hand.visible?'Don’t forget the map!':'I wasn’t finished!',2)","shout(p,'I wasn’t finished!',2)")
# ---- whatever somebody says goes on while he tells his side of it
r("if(sh&&((sh.t+=dt/Math.max(.12,pace))>sh.T||TALK.talks()||trip||!sh.p.o))hush_();","if(sh&&((sh.t+=dt/Math.max(.12,pace))>sh.T||TALK.talks()&&!sh.keep||trip&&!sh.keep||!sh.p.o))hush_();")
r("  function say_(p){return p===talker&&lines||(on||p.off&&p.off.stay)&&crew[p.kind]===p&&(p.idle?p.idle():[['Not now!','scared']])||null}","  function say_(p){return p.tell||p===talker&&lines||(on||p.off&&p.off.stay||p.idle)&&crew[p.kind]===p&&(p.idle?p.idle():[['Not now!','scared']])||TALE.says(p)||null}")
# ---- on the way: somebody else can say something, too
r("while(l.length&&me_.s>(l[0][2]||l[0][0]+34))l.shift();if(l.length&&me_.s>l[0][0]&&!sh&&!lost)shout(E,l.shift()[1]);","while(l.length&&me_.s>(l[0][2]||l[0][0]+34))l.shift();if(l.length&&me_.s>l[0][0]&&!sh&&!lost){const q=l.shift();shout(q[3]&&crew[q[3]]||E,q[1])}if(crew.hunter&&on)tails(crew.hunter);")
r("  /* a jump into the middle of it: where you are, and where she is, metres from the docks */","""  /* he walks a few steps behind, and keeps his eyes open */
  function tails(p,l0=2.7){const l=gap(p,you);if(l>17&&unseen(p)){const q=from(you,8,16,-.4);put(p,q.x,q.z,way(q,you));return}if(l>l0+.9||p.to&&l>l0+.15)p.to={x:you.x+(p.x-you.x)/l*l0,z:you.z+(p.z-you.z)/l*l0,v:lim((l-l0)*2.2+1.2,1.2,6.8),hard:1};else p.to=null}
  /* a jump into the middle of it: where you are, and where she is, metres from the docks */""")
# ---- after the fight: he has killed it, and the two of them walk you home
i=s.index("  const AFTER=(took)=>{");j=s.index("  /* the part with the long way */",i)
s=s[:i]+"""  const AFTER=()=>{const home=[['Come on. We’ll walk you home.','happy']];return[['It’s gone. That was a devil.'],['They’ve been a real problem lately. You handled yourself well, though.','happy',[['Did it have to die?',()=>[['It’s a devil. It would have had your leg off.'],...home]],['Thank you',()=>home]]]]};
  /* at your door. She has something to ask, and then he takes her back */
  const HERE=()=>{const knees=[['And my knees will never forgive me for today. Can you make something for them?','scared',[['I’ll find something',()=>[['You’re a treasure!','happy'],['All his recipes are still in there, on the table with the herbs.']]],['I’ve only just got here',()=>[['Then you’ve got time!','happy'],['All his recipes are still in there, on the table with the herbs.']]]]]];
    return[['Here we are! This is your place.','happy'],['The last apothecary lived here, too. Then a devil got him, out at the old ruin.','scared',[['What kind of devil?',()=>[['The worst one. They call it Death.','scared'],['Nobody has dared to go there since. Not even to bring him home.','scared'],...knees]],['I’m sorry',()=>[['So am I. He was a good one.'],['Nobody has dared to go there since. Not even to bring him home.','scared'],...knees]]]]]};
"""+s[j:]
# part two: nobody knows yet what happened to the one before you
r("[7,'Nobody has lived there since the last apothecary left.'],[15,'We could use one. Half the village can’t sleep any more.']","[7,'It’s a nice place. A bit dusty.'],[15,'We could really use an apothecary. Half the village can’t sleep any more.']")
i=s.index("      E.fear=0;E.eye=H;H.eye=null;let took=false;");j=s.index("    /* 6: the rest of the way.",i)
s=s[:i]+"""      E.fear=0;E.eye=H;H.eye=null;yield*trio(chat(H,AFTER()),E,H);if(!on)return;H.gives=false;H.hand.visible=false;yield .2;E.eye=null;shout(E,'I’ve never been so glad to see a spear.',2.6);yield .5},
"""+s[j:]
r("    /* 5: she comes back, now that it's over. And he isn't a bad one, he gives you his map */","    /* 5: she comes back, now that it's over. And he isn't a bad one: he comes along */")
r("    /* 6: the rest of the way. It's quiet out there now, and she has a lot to say */\n    function*(){const s0=Math.max(FANGS+8,sv.road),E=fresh?stand(s0,s0+4):lead('farmer');give('stick','stam','run','roll','heart','mana','s0','map');","    /* 6: the rest of the way, with both of them. She has a lot to say, he hasn't */\n    function*(){const s0=Math.max(FANGS+8,sv.road),E=fresh?stand(s0,s0+4):lead('farmer'),H=lead('hunter');give('stick','stam','run','roll','heart','mana','s0');H.stab=null;H.hand.visible=false;if(fresh||gap(H,you)>9){const q=on_(Math.max(0,(fresh?s0:me_.s)-3));put(H,q.x,q.z,way(q,you))}H.idle=()=>[['Keep walking. I’m right behind you.']];")
r("put(E,q.x,q.z,way(q,p));E.s=s+4;me_.s=s});while(!there||trip)yield 0}","put(E,q.x,q.z,way(q,p));{const o=on_(Math.max(0,s-3));put(H,o.x,o.z,way(o,p))}E.s=s+4;me_.s=s});while(!there||trip)yield 0}")
r("[66,'The priest came up with that name. Devils.'],[84,'They used to run away from us, you know.'],","[66,'The priest came up with that name. Devils.'],[84,'They used to run away from us, you know.'],[91,'Not any more.',104,'hunter'],")
r("[121,'That one goes to the village, too. Remember it!',136],[142,'Can you make something for my knees?',160]],","[121,'That one goes to the village, too. Remember it!',136],[142,'My poor knees …',160]],")
r("return me_.s>166&&gap(you,E)<5},3)},","return me_.s>166&&gap(you,E)<5},3)},",1)
i=s.index("    /* 7: your place. She waits outside while you have a look at it");j=s.index("  function*play(k){",i)
s=s[:i]+"""    /* 7: your place. She asks you for something, and he tells you to be careful. Then he takes her back to the village */
    function*(){const E=fresh?stand(166,171):lead('farmer'),H=lead('hunter');give('stick','stam','run','roll','heart','mana','s0');H.stab=null;H.hand.visible=false;H.idle=()=>[['Go on in. It’s safe in there.']];E.road=null;E.waits=false;E.then=E.eye=E.face=null;E.fear=0;E.idle=()=>[['Go on in! It’s all yours.','happy']];if(fresh){put(E,STEP.x,STEP.z,way(STEP,you));const q=on_(162);put(H,q.x,q.z,way(q,you))}else{E.to={x:STEP.x,z:STEP.z,v:3};shout(E,'There it is!',2.2)}
      look={o:PORCH,k:.5,max:2.3};goal=E;aside={x:-RT.x*.6+F.x*.3,z:-RT.z*.6+F.z*.3,near:.36};/* right up to the house */for(let t=0;t<14&&(E.to||gap(you,E)>2.9)&&gap(you,E)<14;t+=D){tails(H);if(t>4&&!tip_&&!E.to)hint('Follow the farmer.',SHOW.drag);yield 0}done();
      {const q=at(-86.5,-88.1);H.to={x:q.x,z:q.z,v:2.2};H.eye=E}yield*chat(E,HERE());look=null;if(!on)return;aside=TIGHT;E.eye=null;H.eye=null;yield .15;
      yield*trio(chat(H,[['Stay on the road when you’re out there. They usually stay off it.'],['But there’s no guarantee.','scared'],['Come on. I’ll take you back to the village.','happy']]),E,H);if(!on)return;open_=true;
      E.idle=()=>[['I’ll be at my stall, dear!','happy']];E.wave=1.5;yield .7;{const l=[[-88.2,-93.6],[-81,-95.6],[-70,-95.7]].map(q=>at(...q));leaves(E,l,1.7);leaves(H,l.map((q,i)=>({x:q.x+.8,z:q.z-.7})),1.8)}yield 1.2}];

"""+s[j:]
r("if(on){finish();TRAIL.set(6.2,-2.4,'the priest');say('Follow the lights to the village.',5)}}","if(on){finish();if(!(sv.ch>0))sv.ch=1;keep()}}")
# ---- the beginning is over
r("give('run','roll','stam','heart','mana','s0','map');sv.tut=99;","give('run','roll','stam','heart','mana','s0');sv.tut=99;if(!(sv.ch>0))sv.ch=1;")
r("give(...KNOW.filter(k=>k!=='priest'));goHome();say('Your new place. Whenever you’re ready, the priest wants to see you in the village.',6)}}","give(...KNOW.filter(k=>!['priest','smoke','odd','why','bag','map','circle','hide','call','read','book'].includes(k)));sv.ch=1;sv.did=[];goHome()}}")
i=s.index("  function next(){if(on||TRAIL.mark)return;const n=MILL.state();");j=s.index("\n",i);s=s[:i]+"function next(){if(on||TRAIL.mark)return;TALE.goes_()}"+s[j:]
r("  function begin(k,kept){quit_();open_=false;","  function begin(k,kept){quit_();if(!kept){sv.ch=0;sv.did=[];sv.bag={};sv.brew=null}TALE.halt();open_=false;")
r("if(k>5)has.add('map');if(been)has.add('home');","")
r("const been=kept&&k>6&&!no('home');","")
# ---- lessons
r("  const lies=()=>{let b=null,bd=14;for(const d of demons)if(d.stun&&!d.bye){","  const lies=()=>{let b=null,bd=14;for(const d of demons)if(d.stun&&!d.bye&&!d.odd&&d.kind!=='fallen'){")
r("    /* the first one that nobody kills: something isn't right about that smoke */","""    /* the hunter's one burned up. This one doesn't, and what's on it stays there. She lets it be */
    *odd(d){const p=d.g.position;still=deep=true;d.odd=1;yield .5;look={o:d,k:lean_(p,.5)};hold=true;yield .6;say('It doesn’t burn up like the other one.',2.8);yield 2.7;say('And the smoke stays on it.',2.4);yield 2.4;say('Better leave it alone.',2.4);hold=false;look=null;give('odd');yield 1},
    /* the next one: something isn't right about that smoke */""")
r("    const d=lies();if(d&&no('smoke'))return start(L.smoke(d));","    if(TALE.acts)return;const d=lies();if(d&&no('odd'))return start(L.odd(d));if(d&&no('smoke'))return start(L.smoke(d));")
r("    if(room){if(no('home')){give('home');say(sv.mill?'Your new place. The cat was here first.':'Your new place. The cat was here first.'+(no('priest')?' And the priest is still waiting for you.':''),5)}else if(no('read')","    if(room){if(NAVE.in||TALE.acts);else if(no('read')")
r("    if(MILL.state()===3&&calm_>1.6&&!MILL.looks","    if(MILL.state()===3&&sv.ch===6&&calm_>1.6&&!MILL.looks")
r("    if(MILL.state()===0){const a=folk_('baker')","    if(MILL.state()===0&&sv.ch>3&&sv.ch<7&&!TOWN.absent(folk_('baker'))&&!folk_('baker').led&&!folk_('priest').led){const a=folk_('baker')")
r("    if(no('home')&&(no('book')||!no('read'))&&calm_>5&&MILL.state()>3&&!TRAIL.mark&&!asked){asked=true;say('You haven’t even seen your new place yet.',4.5);TRAIL.set(PORCH.x*RT.x+PORCH.z*RT.z,PORCH.x*F.x+PORCH.z*F.z,'your new place')}}","    }")
# the tale has its own place in every step
r("    if(!on&&sv.tut>=99)later(dt);\n","    if(!on&&sv.tut>=99){TALE.step(dt);later(dt)}\n")
r("  function quit_(){run=null;hold=false;","  function quit_(){TALE.halt();run=null;hold=false;")
r("  return{/* they're saying something in passing */says:",T_('story1.js')+T_('story2.js')+T_('story3.js')+T_('story4.js')+T_('story5.js')+T_('story7.js')+T_('story6.js')+"\n  return{tale:TALE,offer:TALE.offer,uses:TALE.uses,wants:()=>TALE.want,church:TALE.church,inside:TALE.inside,/* they're saying something in passing */says:")
r("lose('s1','s2','s3','book','smoke','circle','hide','call','read','home','priest')}","lose('s1','s2','s3','book','smoke','circle','hide','call','read','home','priest','odd','why','bag','map')}")
r("    down(){if(!on)return false;const E=crew.farmer;","    down(){if(!on){const t=TALE.revives();if(!t)return false;say(t,2.4);return true}const E=crew.farmer;")
r("    up(){if(!on)return false;me.down=0;","    up(){if(!on&&!TALE.revive)return false;me.down=0;")
r("    wakes(d){if(on)for(const h of mine)","    wakes(d){for(const h of mine)")
r("dress();next()}},next,","dress();if(sv.ch>=1&&sv.ch<13&&sv.did.includes('calmed')===false)next()}},next,")
# ---- the list for testing
r("const LESSONS=['The boat','The dock','The farmer and the Fangs','Run, roll, attack','The hunter','The map','The way home','Your place'];","const LESSONS=['The boat','The dock','The farmer and the Fangs','Run, roll, attack','The hunter','After the fight','The way home','At your door'];")
r("if(NEW)JUMPS.unshift(...LESSONS.map((n,i)=>['Tutorial: '+n.replace(/^The /,'the '),0,0,null,()=>{sv.bound=[];summon(null);MILL.again();TUTOR.begin(i)}]),['Tutorial: the square',4.6,-12.5,()=>JOB(0)],['Tutorial: the mill',-40.5,76,()=>JOB(1)]);else JUMPS.push(['The beginning, as a new player',0,0,null,()=>{location.href=location.pathname+'?tune&new'}]);","JUMPS.unshift(...LESSONS.map((n,i)=>['First day: '+n.replace(/^The /,'the '),0,0,null,()=>{sv.bound=[];summon(null);MILL.again();TUTOR.begin(i)}]),...TUTOR.tale.PARTS.map(([n],i)=>['Story: '+n,0,0,null,()=>TUTOR.tale.jump(i)]));")
r("travel(()=>{TUTOR.stop();TUTOR.quit();if(first)first();","travel(()=>{TUTOR.stop();TUTOR.quit();TUTOR.tale.halt();if(first)first();")
