# How it begins. The farmer runs after you if you walk off, the first fight teaches all four spells, one after the other, and by the river you learn to dispel one and to keep it.
# After that nobody has to be walked home any more: the farmer gets her salve at her stall, and that's where you see where it comes from. Runs last
S_=ROOT+'/page/tale/start/'
def cut(a,b,f):
    global s
    assert s.count(a)==1,(s.count(a),a[:120]);i=s.index(a);j=s.index(b,i);s=s[:i]+f+s[j:]
_o=lambda n:open(S_+n+'.js').read()
# ---- the first day
cut("  function*follow(E,to,tells,off_,quiet=0){","  /* he walks a few steps behind, and keeps his eyes open */",_o('follow'))
cut("    /* 1: up the dock to her, and she tells you why she's here */","    /* 4: before you can do anything, the hunter is there */",_o('parts'))
# away from it, and not into a wall
r("  /* a spot next to it, left or right on the screen so you see what he does","  const flees=(o,p,l,v)=>{const a=way(p,o);for(let i=0;i<9;i++){const b=a+(i%2?1:-1)*Math.ceil(i/2)*.5;let ok=true;for(let k=1;k<=l&&ok;k+=1.2){const q={x:o.x+S(b)*k,z:o.z+C(b)*k},t={...q};solid(t,.34);if(gap(t,q)>.03||art.waterAt(q.x,q.z)<.5)ok=false}if(ok||i===8)return{x:o.x+S(b)*l,z:o.z+C(b)*l,v}}};\n  /* a spot next to it, left or right on the screen so you see what he does")
_a="give('stick','stam','run','roll','heart','s0')";assert s.count(_a)==4,s.count(_a);s=s.replace(_a,"give('stick','stam','run','roll','heart','s0','s1','s2','s3')")
r("give('run','roll','stam','heart','s0');sv.tut=99;","give('run','roll','stam','heart','s0','s1','s2','s3');sv.tut=99;")
r("for(const q of['run','roll','stam','heart','s0'])has.add(q)","for(const q of['run','roll','stam','heart','s0','s1','s2','s3'])has.add(q)")
# the long way home: if you really want to go another way, they come along
r("      yield*follow(E,171,[[FANGS+11,","      let end=171,other_=0;yield*follow(E,171,[[FANGS+11,")
r("()=>{look=me_.s>162&&me_.d<6?{o:PORCH,k:.5,max:2.3}:null;return me_.s>166&&gap(you,E)<5},3)},","()=>{look=me_.s>end-9&&me_.d<6?{o:PORCH,k:.5,max:2.3}:null;return me_.s>end-5&&gap(you,E)<5},3,()=>{const l=TRAIL.way(E.x,E.z,-88.9,-90.4);if(!l||l.length<8)return null;ROAD=l;far(me_,you);far(E,E);end=l.length*2-2;{const t=['All right, dear. We can go this way, too.','You like to walk, don’t you?'][other_++];if(t)shout(E,t,2.6)}return{to:end,tells:[['The priest came up with that name. Devils.'],['And they do look evil, don’t they?'],['They used to run away from us, you know.'],['Not any more.','hunter'],['My poor knees …']].map((q,i)=>[E.s+12+i*Math.max(9,(end-E.s-20)/5.5),q[0],1e9,q[1]])}});ROAD=ROAD0;far(me_,you);far(E,E)},")
# ---- by the river
cut("    /* the hunter's one burned up. This one doesn't, and what's on it stays there. She lets it be */","      /* it has to be right in front of her */let near=null;",_o('dispel'))
cut("    /* 2: what she can use glimmers a little.","    /* 3: first she cuts it, then she stirs it */",_o('chapters'))
# ---- at the farmer's stall
cut("    /* 4: to the farmer with it. And on the way there it is again","    /* over water nothing jumps at her */",_o('farmer'))
cut("    /* the farmer on her new knees. She tells her who else could use an apothecary */","    /* ================= the people she helps =================","")
cut("...GIFTS.story('farmer',[['And today I’m walking home.","]}]]]];","...GIFTS.story('farmer',[['The others could use you, too, dear. The seamstress can’t sleep.'],['And the baker burned his hand. He won’t say on what.'],['I think I know. I’m still shaking from this morning.','scared']])")
r("BAG.add('salve',-1);BAG.add('carrots',2);","BAG.add('salve',-1);GIFTS.bite('carrots',2);")
r("if(down_)drop_h(down_);down_=null;","");r("newsStep(dt);tomeStep(dt);fallen_();","newsStep(dt);tomeStep(dt);")
r("(d.mind.h.keeps_||d.mind.h.fearful&&no('why'))","d.mind.h.keeps_")
# ---- the one she let go trots along behind her for a while. After that it's off for good, and it takes its stick with it: it doesn't stand around at the edge of the village
r("yield*WILD.do.go(d,p.x+S(a)*16,p.z+C(a)*16,4.4,1,6);yield 1e9})(),4)}","h.leave=1;fades(h);yield*WILD.do.go(d,p.x+S(a)*16,p.z+C(a)*16,4.4,1,6);for(;;){m.aim=way(p,you);WILD.pose(d,WILD.POSE.imp.sit,.3);yield 2.4;WILD.pose(d,WILD.POSE.imp.wag,.3);yield 1.6}})(),4)}")
r("function away(h){if(h.d)hush(h);","function away(h){const m=props.stick;if(m&&h.d&&m.parent&&m.parent===h.d.w.head)drop_('stick');if(h.d)hush(h);")
# where on that road you can see best what happens: nobody needs that any more
cut("    /* where on that road you can see best what happens: nothing tall between it and you */","\n",'')
# ---- jumping straight to a part, for testing
r("const BASE=['run','roll','stam','heart','s0'],","const BASE=['run','roll','stam','heart','s0','s1','s2','s3'],KEEPS=['home','map','bag','odd','smoke','book','read','circle'],")
r("['The pot',3,[...BASE,'home','map','bag','s1','s2','s3','odd'],","['The pot',3,[...BASE,...KEEPS],")
r("['It’s up again',4,[...BASE,'home','map','bag','s1','s2','s3','odd'],","['To the farmer',4,[...BASE,...KEEPS],")
r("['The farmer’s knees',5,[...BASE,'home','map','bag','s1','s2','s3','odd','smoke','book','read'],","['The farmer’s knees',5,[...BASE,...KEEPS],")
# ---- the grimoire: she watches until it lies in front of her
r("for(let t=0;t<7&&alive(h)&&tome_&&tome_.d===d&&tome_.ph<2;t+=D)yield 0;","for(let t=0;t<11&&alive(h)&&tome_&&tome_.d===d&&tome_.ph<3;t+=D)yield 0;")
