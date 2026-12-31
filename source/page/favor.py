# people say what they need and what they'll give her for it, and a yes is a yes and a no is a no. Runs after herbs.py. The requests themselves are in tale/jobs.js, and what people give in tale/gifts.js
# ---- what she gets: its picture with the name under it, next to what they say
r("gift_.hidden=!pic;","gift_.hidden=!pic;gift_.classList.toggle('offer',!!pic&&pic.includes('\"deal\"'));")
r("#tgift svg{overflow:visible}","#tgift svg{overflow:visible}\n#tgift.offer{width:90px;height:auto;min-height:88px;margin:-4px 12px 2px -8px;border-radius:0;background:radial-gradient(circle at 50% 36%,#ffe7a0 0,#ffdf9470 34%,#ffd98a00 58%)}#tgift .deal{display:grid;justify-items:center;gap:1px}#tgift.offer svg{width:58px;height:58px}#tgift.offer .wi,#tgift.offer .wi i{width:58px;height:58px}#tgift b{display:block;max-width:86px;font:600 12.5px/1.12 Fredoka,sans-serif;color:#5a3a4c;text-align:center}#tgift b i{display:block;font-style:normal;font-weight:500;font-size:11px;color:#8a6250}")
# ---- somebody who has had a fright. They've come for something from an apothecary, and what they'd give for it is said out loud. That she goes and has a look is her own idea
cut("    if(q.st===0)return[...(q.door?[","    if(q.st===1){WORRY.show()","""    const eat=GIFTS.food(k);
    if(q.st===0)return[...(q.door?[p.actor?FRIGHT.inside[(q.i+30)%3]:FRIGHT.door[2]]:[]),FRIGHT.open[k],[at(FRIGHT.what[q.what]),'scared'],/* they've come for something from an apothecary. The rest is up to her */[FRIGHT.ask[k],'scared',[[YES,()=>{WORRY.yes();return[FRIGHT.yes[k]]}],[NO,()=>[['The hunter. Yes. You’re right.','scared']]]],GIFTS.tag(eat)]];
""")
r("    const over_=l=>()=>{WORRY.done();return l};","    const over_=l=>()=>{WORRY.done();return[...l,...GIFTS.from(k,eat)]};")
r("  const YES='I’ll have a look at it',NO='Try a cup of tea';","  const YES='Yes, I’ll go and have a look',NO='No, that’s one for the hunter';")
r("    yes:{baker:['Thank you. I’ll stay right here, where it’s safe.','happy'],","""    /* what they'd like to have, and what it's worth to them */
    ask:{farmer:'Do you have something for my nerves, dear? I’d give a whole pie to know that it’s gone.',girl:'Can you do something about it? You can have my toffee apple if it’s gone.',digger:'Do you have something for my nerves? There’s a bag of biscuits for whoever tells me that it’s gone.',
      woodcutter:'Do you have something for my nerves? I’d give all my chestnuts to know that it’s gone.',innkeeper:'Do you have something for my nerves, love? I’d give a jar of my best soup to know that it’s gone.',
      baker:'Do you have something for my nerves? I’d give my best loaf to know that it’s gone.',seamstress:'Do you have something for my nerves, dear? I’d give a whole plum cake to know that it’s gone.',shepherd:'Do you have something for my nerves? I’d give my best cheese to know that it’s gone.'},
    yes:{baker:['Thank you. I’ll stay right here, where it’s safe.','happy'],""")
r("farmer:[['Good. Have a carrot.','happy']],girl:[['Gone where?']]","farmer:[['Good! Then I can climb down now. In my head, I mean.','happy']],girl:[['Gone where?']]")
r("['Scared, you say. Hm. Have a carrot.','happy']]","['Scared, you say. Hm.']]")
r("['I’ll bake you something. Nothing burnt.']","['You’ll get the best loaf I have. Nothing burnt.']")
