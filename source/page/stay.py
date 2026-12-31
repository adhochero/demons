# a berserk one stays berserk until she dispels it herself. Nothing calms any of them down from afar any more: not a quest, not the end of the story, and there are none left out there that were calm all along.
# So whoever is calm out there is one that she has helped. The ones from the story live out there now, too, and the one that's with her is missing at its home.
# And it takes more than one quest until people stop being afraid of a kind. That only keeps more of them from going berserk
def r(a,b,n=1):
    global s
    c=s.count(a)
    assert c==n,(c,'times',a[:120]);s=s.replace(a,b)

# ---- what's saved: which one of them is with her
r("free:[],seen:[],","free:[],/* the one that's with her is missing out there: for each kind the number of its home, like in free */from:{},/* the ones from the story live out there, too. A game from before that doesn't know yet where */kin:1,seen:[],")
r("sv.free=nums(o.free);","sv.free=nums(o.free);sv.kin=o.kin?1:0;sv.from={};if(o.from&&typeof o.from==='object')for(const k of K)if(nums([o.from[k]]).length)sv.from[k]=o.from[k];")

# ---- who lives where
r("{if(n>>j&1)h.free=h.friend=true})}\n","""{if(n>>j&1)h.free=h.friend=true})}
/* the number of one of them, and is it the one that lives with her now */
const num=h=>h.g.i*32+h.j,with_=h=>!h.g.pal&&sv.bound.includes(h.kind)&&sv.from[h.kind]===num(h);
/* she has helped this one, and that's remembered: 32 times the number of its home, plus a bit for each of them */
function marks(h){h.free=h.friend=true;const i=h.g.i,l=sv.free.filter(n=>n>>5!==i);let m=0;h.g.who.forEach((o,j)=>{if(o.free)m|=1<<j});l.push(i*32+m);sv.free=l}
/* the closest home of one like that. free: of one she has helped already, or of one she hasn't */
const nearOne=(kind,x,z,free)=>{let b=null,l=1e9;for(const h of haunts){if(h.kind!==kind||h.g.pal||h.free!==free||with_(h))continue;const q=Math.hypot(h.g.x-x,h.g.z-z);if(q<l){l=q;b=h}}return b};
/* the ones she has helped in the story so far, each at home where it happened. That's for a game from before they had one, and for starting in the middle */
function kin_(){const d=(...l)=>l.some(k=>sv.did.includes(k)),helps=(kind,n,r,f)=>{const x=RT.x*r+F.x*f,z=RT.z*r+F.z*f,g=packs.filter(g=>!g.pal&&g.kinds.includes(kind)).sort((a,b)=>Math.hypot(a.x-x,a.z-z)-Math.hypot(b.x-x,b.z-z))[0];let c=0;for(const h of g.who)if(h.kind===kind&&c<n){if(!h.free)marks(h);c++}};
  if(sv.know.includes('smoke'))helps('imp',1,-57.2,-84.3);if(sv.mill>1)helps('spider',1,-46,81);if(d('cloud','sheep'))helps('storm',2,130.4,48.8);if(d('bear','wood'))helps('brute',1,-118.2,-1.7);if(d('laughed','show'))helps('hexer',1,98,-107);
  if(d('dark','girl'))helps('dark',1,-185.6,205.6);if(d('shed','marsh'))helps('snake',1,-149.8,-57.2);if(d('calmed'))helps('boss',1,155.5,247.7);
  for(const k of sv.bound)if(sv.from[k]===undefined){const h=nearOne(k,0,0,true);if(h)sv.from[k]=num(h)}sv.kin=1}
if(!sv.kin)kin_();
""")
r("/* one entry for each devil: whose home, and its body while she is near. back: when the next one moves in, after she took one away */","/* one entry for each devil: whose home, and its body while she is near. free: she has helped it. back: when somebody comes again after she took one away. That's only in town, and when the one she took goes home */")
# out there it's either berserk or one she has helped. If it's neither, it isn't there
r("/* is it out for the moment. Nobody is calm whose kind she has never calmed down. There is only one Death: once it lives with her, nobody else moves in */","/* is it out for the moment. Out there they're either berserk, or she has helped them. If one is neither it isn't there, and the one that's with her isn't, either */")
r("const out=h=>h.back>now2||","const out=h=>h.back>now2||with_(h)||")
r("||h.g.pal&&!TOWNED.here(h.g)||TUTOR.tale.quiet(h.g)||(!h.g.fear||h.free)&&(TUTOR.no('smoke')||!met(h.kind));","||TUTOR.tale.quiet(h.g)||(h.g.pal?!TOWNED.here(h.g)||!met(h.kind):!h.free&&!h.g.fear);")
r("  /* she has dispelled the first one of its kind, and from now on there are calm ones like that. Whoever lives close by waits until she has been somewhere else */\n  {const n=TUTOR.no('smoke')?-1:sv.met.length;if(n!==shy){if(n>shy&&shy>-9&&!now)for(const g of packs)if(!g.on&&Math.hypot(p.x-g.x,p.z-g.z)<52)g.later=true;shy=n}}\n","")
r("let stirT=0,shy=-9;function stir","let stirT=0;function stir")
r("if(g.later&&(now||q>52))g.later=false;if(!g.on&&(q>62||g.later))continue;","/* whoever has kept out of the story's way only comes back once she has been somewhere else */if(q<110&&TUTOR.tale.quiet(g))g.later=true;else if(g.later&&(now||q>52)){g.later=false;moodOf(g)}if(!g.on&&(q>62||g.later))continue;")

# ---- the fear
# The Bear and Fangs who live together in the deep forest
r(" 62:[[-159.2,113.6],"," 61:[[-122.8,126],[-121.6,129]], 62:[[-159.2,113.6],")
r("   Wear one out, slash the smoke off, and it is itself again, and stays that way. And once people stop being afraid of something, all of that kind calm down.\n   The calm ones can't be hurt, spells pass them by. The smoke is what the wisps are */","""   Wear one out, slash the smoke off, and it is itself again. Nothing else helps: what's on it doesn't go away by itself. So whoever is calm out there is one she has helped.
   Once people stop being afraid of a kind no more of them go berserk, but the ones that already are stay that way until she gets there. And it takes a while until people stop, see fears below.
   The calm ones can't be hurt, spells pass them by. The smoke is what the wisps are */""")
r("page/dens.py finds them: off the roads, but in sight of them wherever that works */","page/dens.py finds them: off the roads, but in sight of them wherever that works. The five homes without any, right by her place or by the lake road, are empty until one she has helped moves in there */")
r("/* homes far out, where nobody ever goes. None of it has reached them. And the one next to Death (38), so that one really is alone */\nconst QUIET=new Set([8,13,26,33,35,37,38,41,43,45,50,55,64]);\n","")
i=s.index("/* what nobody is afraid of any more. If she has let the first one go");j=s.index("function fearStep(dt)")
s=s[:i]+"""/* how afraid people still are of a kind. There's always one it has hurt, and she has to help them. The others only stop when they see for themselves that nothing happens: three of the places where it lives have to be calm.
   Four things altogether (for The Knives, who haven't hurt anybody, it's four places), and each of them makes it a little less. At 0 nobody is afraid any more, and from then on no more of them go berserk */
const quietAt=k=>packs.filter(g=>!g.pal&&g.kinds[0]===k&&DENS[g.i]).reduce((a,g)=>[a[0]+1,a[1]+(g.who.every(h=>h.free)?1:0)],[0,0]),
  fears=k=>{if(sv.ch>=12)return 0;const[all,n]=quietAt(k),b=TUTOR.tale.brave(k);return(b===false?1:0)+Math.max(0,Math.min(b===null?4:3,all)-n)},over=g=>fears(g.kinds[0])<1;
/* what people say once somebody has got over it */
const lessFear=(k,who,what)=>fears(k)?who+' isn’t afraid of '+what+' anymore. The others still are.':'Nobody is afraid of '+what+' anymore. No more of them will go berserk.';
/* how many of those in there still have too much of it. Whoever keeps out of the story's way isn't there at all, but nobody disappears before her eyes */
const restless=g=>!TUTOR.on&&!!DENS[g.i]&&(g.on||!g.later&&!TUTOR.tale.quiet(g))&&(g.kinds[0]!=='boss'||sv.ch<12),ragers=g=>restless(g)?g.who.filter(h=>!h.free&&!with_(h)):[];
/* a place is calm, and people are a little less afraid. She thinks of that as soon as there's nothing else to say */
let hope=null;const hopeStep=()=>{if(!hope)return;if((hope.t+=.5)>30){hope=null;return}if(hope.t<2.5||room||trip||me.down||sayT>0||lull()||TUTOR.run||TUTOR.tale.acts||demons.some(d=>d.mad&&!d.dead&&!d.stun))return;say(hope.s,4.2);hope=null};
"""+s[j:]
r("function fearStep(dt){if((fearT-=dt)>0)return;fearT=.5;","function fearStep(dt){if((fearT-=dt)>0)return;fearT=.5;hopeStep();")
r("if(b){g.fear=null;delete berserk[g.i];for(const h of g.who){const d=h.d;if(d&&d.fear&&!d.stun&&!d.vow)WILD.relieve(d)}chartFear();WORRY.calmed(g.i)}return}","if(b){g.fear=null;delete berserk[g.i];chartFear();if(g.who.every(h=>h.free))WORRY.calmed(g.i)}return}")
i=s.index("/* this one is over it, and that's remembered: 32 times");j=s.index("/* the smoke on a devil: as many wisps as she'll get out of it")
s=s[:i]+"""/* she has dispelled this one. One that was only there for the story gets a home, too: the closest one of its kind that she hasn't helped yet turns out to be this one. first: it has just happened. Without that it was calm when it came, so it has been counted before */
function eased(h,first){
  if(h.g.i<0){if(h.as)return;/* where it was when she met it, not where they ended up */const o=!first&&nearOne(h.kind,h.x,h.z,true)||nearOne(h.kind,h.x,h.z,false);if(!o)return;h.as=o;if(!o.free){marks(o);moodOf(o.g)}return}
  if(h.free)return;const k=h.kind,n=fears(k);marks(h);moodOf(h.g);const m=fears(k);if(m<n&&!h.g.pal)hope={t:0,s:m?'This place is calm now. People will be a little less afraid.':'Nobody in the village is afraid of them anymore. No more of them will go berserk.'}}

"""+s[j:]
r("h.friend=true;eased(h);d.mind.was=false;start(d,thanks(d),3)}","h.friend=true;eased(h,1);d.mind.was=false;start(d,thanks(d),3)}")
i=s.index("  /* nobody is afraid of its kind any more: the smoke just goes */\n");j=s.index("  /* it doesn't forget who helped it */\n");s=s[:i]+s[j:]
r("freed:freed_,relieve,vow:vow_}","freed:freed_,vow:vow_}")
# she takes one home: its place out there stays empty
r("  /* she took one: a while later another one wanders in from somewhere she can't see */\n  function gone_(d){const h=d.mind.h;eased(h);h.friend=false;d.dead=1e9;h.back=now2+rnd(45,85);stop(h.g)}","  /* she took one, so it's missing out there. In town another one comes along a while later */\n  function gone_(d){const h=d.mind.h;eased(h);const o=h.g.i<0?h.as:h.g.pal?null:h;if(o)sv.from[d.kind]=num(o);else delete sv.from[d.kind];if(o!==h)h.friend=false;d.dead=1e9;h.back=now2+rnd(45,85);stop(h.g)}")

# ---- who comes and tells her about one: nobody any more, once they aren't afraid of that kind
r("const berserk_=i=>packs[i]&&DENS[i]&&!QUIET.has(i)&&packs[i].who.some(h=>!h.free);","const berserk_=i=>packs[i]&&DENS[i]&&packs[i].who.some(h=>!h.free);")
r("if(b.guest||b.kind==='boss'||b.kind===last)continue;","if(b.guest||b.kind==='boss'||b.kind===last||over(b.g))continue;")
# after the end the small one sees where the closest one of every kind is that still needs her
r("&&!met(b.kind)&&!Object.values(berserk).some(","&&!Object.values(berserk).some(")
r("/* the small one sees everything: where the closest one of every kind is that she hasn't helped yet */","/* the small one sees everything: where the closest one of every kind is that still needs her */")

# ---- the story. One person less who's afraid of a kind, that's all
r("say('She isn’t afraid of spiders anymore. They’re all calming down.',4.5);chartFear()","say(lessFear('spider','She','spiders'),4.5)")
r("say('Nobody has to be afraid of bears anymore. They’re all calming down.',4.4)","say(lessFear('brute','He','bears'),4.4)")
r("say('And nobody has to be afraid of clowns anymore.',3.8)","say(lessFear('hexer','She','clowns'),4.2)")
r("say('And nobody has to be afraid of snakes anymore.',3.8)","say(lessFear('snake','He','snakes'),4.2)")
r("      /* what nobody is afraid of any more */\n      over:k=>all_calm||sv.ch>=12||k==='storm'&&did('sheep')||k==='fire'&&did('burn')||k==='dark'&&did('girl')||k==='brute'&&did('wood')||k==='hexer'&&did('show')||k==='snake'&&did('marsh'),",
  "      /* everybody in the village has something they're afraid of: is the one with this kind over it. Nobody has anything against The Knives */\n      brave:k=>({spider:MILL.state()>3,imp:did('knees'),storm:did('sheep'),fire:did('burn'),dark:did('girl'),brute:did('wood'),hexer:did('show'),snake:did('marsh'),boss:did('grave')})[k]??null,")
# the friend that was hiding has been helped, too
r("note('cloud');if(other){other.friend=true;other.keeps_=false;","note('cloud');if(other){other.friend=true;other.keeps_=false;eased(other,1);")
# Death really is alone up there, until the end. And the sermon: half of them. Not the ones that have a friend in the village by now
r("const quiet_=g=>{const k=g.kinds[0],","const quiet_=g=>{if(g.i===38)return sv.ch<12;const k=g.kinds[0],")
r("    /* the storms of the meadow keep out of it meanwhile. There's one that matters */","    /* the storms of the meadow keep out of it meanwhile. There's one that matters. And the one that lives next to Death (38) stays away until the end, so Death really is alone */")
r("    /* whoever was calm goes wild again, but not the ones somebody has stopped being afraid of */\n    function relapse(){const l=[];for(const n of sv.free){const g=packs[n>>5];if(!g||over(g)||g.kinds[0]==='boss'||dice()<.35){l.push(n);continue}g.who.forEach(h=>{h.free=h.friend=false;h.back=0})}sv.free=l;",
  "    /* half of those she has helped go wild again. Not a kind that nobody is afraid of any more, not the ones that have a friend in the village by now, and not the one that's with her */\n    function relapse(){for(const g of packs){if(g.pal||g.kinds[0]==='boss'||!g.who.some(h=>h.free)||over(g)||g===MILL.home||g.i===27&&did('sheep')||dice()<.5)continue;for(const h of g.who)if(!with_(h)){h.free=h.friend=false;h.back=0}}sv.free=[];for(const h of haunts)if(h.free)marks(h);")
r("sv.free=[];for(const h of haunts){h.free=h.friend=false;h.back=0}fearT=0;fearStep(0);","sv.free=[];for(const h of haunts){h.free=h.friend=false;h.back=0}for(const h of haunts)if(with_(h))marks(h);kin_();fearT=0;fearStep(0);")
