# everything people say, once more: does it make sense that they say this, to her, right now? Nobody explains things for no reason, and what's behind it all comes out in the story. Runs after moon.py
# ---- the first day
r("shout(E,'Oh no. Don’t look at it.',2)","shout(E,'Oh no … Is that …',2)")
r("shout(E,'A DEVIL!',1.7)","shout(E,'A DEVIL! RUN!',1.7)")
r("give('stam');shout(E,'Run!',1.4)","give('stam');shout(E,'Don’t just stand there! RUN!',1.8)")
r("[['Did you see it? It looked so evil!','scared']]","[['Did you see that? It looked so evil!','scared']]")
r("return[['It’s gone. That was a devil.'],['They’ve been a real problem lately. You handled yourself well, though.','happy',[['Did it have to die?',()=>[['It’s a devil. It would have had your leg off.'],...home]]","return[['It’s gone. Are you all right?'],['You handled yourself well. Most people just scream.','happy',[['Did it have to die?',()=>[['It’s a devil. It would’ve had your leg off.'],...home]]")
r("Half the village can’t sleep any more.","Half the village can’t sleep anymore.")
r("[63,'The priest came up with that name. Devils.'],[74,'And they do look evil, don’t they?'],[86,'They used to run away from us, you know.'],[91,'Not any more.',104,'hunter'],[102,'Now one of them sits in our mill. No flour, no bread!'],",
  "[63,'They never used to come this close to the road.'],[72,'Every week there are more of them.',90,'hunter'],[92,'Let’s talk about something nice. Do you like carrots?'],")
r("[['The priest came up with that name. Devils.'],['And they do look evil, don’t they?'],['They used to run away from us, you know.'],['Not any more.','hunter'],['My poor knees …']]","[['They never used to come this close to us.'],['Every week there are more of them.','hunter'],['Let’s talk about something nice. Do you like carrots?'],['My poor knees …']]")
# at your door. She only tells you about him because you ask
i=s.index("  const HERE=()=>{const knees=");j=s.index("  /* the part with the long way */")
s=s[:i]+"""  const HERE=()=>{const herbs=['All his recipes are still in there, on the table with the herbs.'],him=()=>[['He went out one night. And in the morning the priest told us that Death had got him.','scared'],['That’s the worst one of them all. Out at the old ruin.','scared'],['Nobody has dared to go there since. Not even to bring him home.','scared'],
      ['Well. And my knees will never forgive me for today.'],['Can you make something for them? You can have my old hat for it.','scared',[['Yes, I’ll make you something',()=>[['You’re a treasure!','happy'],herbs]],['But I’ve only just got here',()=>[['Then you’ve got time!','happy'],herbs]]],GIFTS.tag('hat:straw')]];
    return[['Here we are! This is your place.','happy'],['The last apothecary lived here, too. It still smells like his tea.',null,[['What happened to him?',him],['Where is he now?',him]]]]};
"""+s[j:]
# ---- the sheep, and the burn
r("['It ran right through my flock. Now my sheep are all over the meadow.','scared',[yes,['And where were you?',()=>[['In front of them. Running.','scared',[yes]]]]]]]","['It ran right through my flock. Now my sheep are all over the meadow.','scared'],['Can you help me find them? I’d make you a scarf for it. The warmest one there is.','scared',[yes,['And where were you?',()=>[['In front of them. Running.','scared'],['So? Can you help me?','scared',[yes],GIFTS.tag('neck:wool')]]]],GIFTS.tag('neck:wool')]]")
r("const YES_S='I’ll find them';","const YES_S='Yes, I’ll find them';")
r("const yes=['I’ll make you something',()=>{note('burnAsk');","const yes=['Yes, I’ll make you something',()=>{note('burnAsk');")
r("return[['Do you have something for burns?','scared'],['It’s only a small one. It’s just … my whole hand.','scared',[yes,","return[['I’ve burned myself. It’s nothing. It’s just … my whole hand.','scared'],['Do you have something for burns? You can have my good kerchief for it.','scared',[yes,")
r("['Now I can’t even go near my own oven.','scared',[yes]]]]]]]};","['Now I can’t even go near my own oven.','scared',[yes],GIFTS.tag('neck:kerchief')]]]],GIFTS.tag('neck:kerchief')]]};")
r("['It doesn’t hurt any more!','happy'],['You know, he always said","['It doesn’t hurt anymore!','happy'],['You know, he always said")
# ---- he wants to see her. Nobody says why
r("const DIG=()=>[['There you are. The priest sent me.'],['He can’t sleep. You’re supposed to come to the church and give him something.','scared'],['He doesn’t come down to anybody, he says.']];","const DIG=()=>[['There you are. The priest wants to see you. In the church.'],['He didn’t say why. But he looks as if he hasn’t slept in days.','scared'],['And I know what people look like when they’re well rested.']];")
r("'The priest wants something to help him sleep.',{every:22}","'The priest is waiting for you in the church.',{every:22}")
r("const AWAKE=()=>{const yes=['I’ll make you some tea',()=>{note('teaAsk');sv.brew='tea';keep();return[['Good.'],['And don’t tell anybody that I can’t sleep.','scared']]}];","const AWAKE=()=>{const yes=['Yes, I’ll make you some tea',()=>{note('teaAsk');sv.brew='tea';keep();return[['Good. God will thank you for it.'],['And don’t tell anybody that I can’t sleep.','scared']]}];")
r("return[['There you are.'],['I can’t sleep. Make me something.','scared',[yes,['Since when?',()=>[['Since that child said that it sat with her.','scared'],['As if they could sit with somebody! As if they were …','scared'],['Just make me something.',null,[yes]]]]","return[['There you are.'],['I can’t sleep. Do you have something for that?','scared',[yes,['Since when?',()=>[['Since that child …','scared'],['Never mind. That’s none of your business.'],['Just make me something.',null,[yes]]]]")
# ---- the ruin
r("[['I woke up, and you were gone. So I knew.','scared',","[['I talk in my sleep. I know that I do. So I knew where you’d be.','scared',")
r("aloud(a,'See? It isn’t evil.');yield .9;yield*tells('priest',[['He smiled at that thing.','scared']]);mute_();","aloud(a,'You call them devils. But they’re not even evil.');yield 3;aloud(a,'They’re not devils at all.');yield 1.2;yield*tells('priest',[['He smiled at that thing.','scared']]);mute_();")
# ---- in the village. What they talk about when there's nothing else: only what's true right now, and nobody gives away what she still has to find out
i=s.index("  const SMALL={");j=s.index("  /* the first time you talk to them */")
s=s[:i]+"""  /* only what's true right now: some of it until she has helped them, some after the sermon, and some after what the little girl has said */
  const did=k=>sv.did.includes(k),jumpy=()=>did('mass')&&!did('dark'),told=()=>did('girl')&&sv.ch<12;
  const SMALL={
    baker:()=>[did('burn')?[['The oven and I are talking again.','happy'],['Mostly about bread.']]:[['Morning, apothecary! Mind the oven. I always do. From over here.','happy']],[['I’ve got flour in my mustache again, haven’t I?'],['Don’t tell me. I’ll only sneeze.','happy']],
      jumpy()&&[['I’ve locked the door, and I’ve locked the window.'],['Can you lock a chimney?','scared']],told()&&[['She says it sat with her. Just like that.','scared'],['I can’t even sit with my own mother-in-law.']]],
    seamstress:()=>[[['Careful with the pins, dear.','happy']],mill()>3&&[['I left a button at the mill. Just one. To be polite.','happy']],[['Is there something on my back?','scared'],['Oh, a button. That’s mine.','happy']],
      jumpy()&&[['I’ve dropped three stitches since church, dear.'],['I never drop stitches.','scared']],told()&&[['A whole night in the dark. And she comes back smiling.'],['I’d have come back with white hair, dear.','scared']]],
    shepherd:()=>[did('sheep')&&!jumpy()?[['Is that a cloud?'],['Hm. It looks a bit like a sheep.','happy']]:[['Is that a cloud?','scared'],['That is a cloud, isn’t it.','scared']],[['I count them every evening. Then they move, and I start again.'],['It’s very calming. For them.','happy']],
      jumpy()&&[['Did you hear thunder last night?','scared'],['Me neither. That’s what worries me.','scared']],told()&&[['All alone in the woods, all night. And she’s fine?'],['I was in my bed all night, and I’m not.','scared']]],
    farmer:()=>[[['Fresh carrots! Don’t ask for the ones from the far field.','happy'],['Something with a lot of teeth lives there now.','scared']],[['See this apron? It used to be a whole apron.']],[['You’re faster than you look.','happy'],['So am I. That was a good run, for eighty-two.']],
      jumpy()&&[['I slept so well for a while.'],['And since church I’ve been lying awake again.','scared']],told()&&[['That child was in the woods all night, and she’s the only one here who got any sleep.','happy']]],
    girl:()=>did('dark')?[[['It glows all night!','happy'],['I don’t even need my lantern anymore.']],[['I didn’t tell anybody.'],['Only the cat.','happy']]]:
      [did('wish')&&[['How long does a night take?'],['I mean, if you walk fast.']],[['My lantern never goes out. I checked. All night.']],[['Something took my blanket.'],['I’m not even mad. I think it was cold.','happy']],[['The hunter says they burn up, and then they’re gone.'],['I asked him if it hurts. He didn’t say.','scared']]],
    digger:()=>[[['Forty years I’ve been digging these, and not one of them is mine.'],['I’d like to keep it that way.','scared']],[['I always bring them flowers. You never know who’s looking.']],
      jumpy()&&[['Everybody’s so quiet since church.'],['Even quieter than my lot.','scared']],told()&&[['I don’t mind the dark, you know.'],['It’s what’s at the end of it.','scared']]],
    woodcutter:()=>[[['Something lives in the berry woods. Huge. Hairy. Big beard.','scared'],['Why are you looking at me like that?']],[['People run when I come out of the trees. I don’t get it.']],
      jumpy()&&[['I was fine this morning. Then I went to church.'],['Now I’m scared of my own axe.','scared']],told()&&[['It was just as scared as she was. That’s what she said.'],['I know that feeling.']]],
    innkeeper:()=>[[['Sit down, love! This one’s on the house.','happy'],['Just don’t bring up the travelling show.','scared']],[['Why does everybody laugh when I say I’m scared of clowns?']],
      jumpy()&&[['Nobody’s singing anymore, love.'],['They just sit there and look at the door.','scared']],told()&&[['I gave her some soup, and she asked for a second spoon.'],['I didn’t ask, love.','scared']]],
    priest:()=>did('mass')?[[['Do you feel it, too?','scared'],['As if somebody was watching. All the time.','scared']],[['God looks after us.','happy'],['He does. Doesn’t He?','scared']]]:[[['People speak well of you, apothecary.'],['Don’t let it go to your head.']],[['I’ll see you in church.'],['I also see who isn’t there.']]],
    hunter:()=>[mill()>3&&[['I had the torch ready. And then the wheel was already turning.'],['Not bad for an apothecary.','happy']],[['Still in one piece? Good.'],['Stay on the road out there.']],[['They burn up. Every single time. There’s never anything left to look at.'],['I try not to think about that too much.']],[['I’ve been everywhere that’s on that map. Except for the marsh.'],['No reason.','scared']],
      jumpy()&&[['It was quiet for days. And now they’re all over the place again.','scared']],told()&&[['I was going to go as soon as it got light.'],['And then she walks out of there all by herself.']]]};
"""+s[j:]
r("const l=SMALL[p.kind],i=said","const l=SMALL[p.kind]().filter(Boolean),i=said")
r("[['The mill is running! And it’s still standing!','happy'],['The oven and I are still not speaking.']]","[['The mill is running! And it’s still standing!','happy'],did('burn')?['I’ve been baking since five in the morning.','happy']:['The oven and I are still not speaking.']]")
# the priest doesn't explain himself, and he's friendly enough
r("['You’ve met one of them already, I hear. Devils. Somebody had to give them a name.','scared'],","['You’ve met one of them already, I hear. God was with you.'],")
# the seamstress wants something for her bad dreams, and says what it's worth to her. That she goes up there is her own idea
i=s.index("return[...hi,['You don’t happen to have something for bad dreams?','scared']");j=s.index("    1:()=>[['You’re really going up there?','scared']")
s=s[:i]+"""return[...hi,['I can’t sleep. As soon as I close my eyes I’m back up at the mill.','scared'],['There were webs all over it. Webs like bedsheets. And something sat in the middle of them and looked at me. It looked evil.','scared'],
      ['Do you have something for bad dreams? I’d sew you a new scarf for it.','scared',[['Yes, I’ll go and look at that mill',go([['You want to go up there? On purpose?','scared'],['It’s up the road, over the bridge. I’ll stay here. Far away from it.','scared']])],['No, that’s one for the hunter',()=>[['He wants to burn it all down, dear.','scared'],['With my flour sacks in it.','scared']]]],GIFTS.tag('neck:silk','New scarf')]]},
"""+s[j:]
r("['Give me your scarf. This is much too good for a drawer.','happy'","['I’ve promised you a new scarf, haven’t I? This is much too good for a drawer.','happy'")
r("['That’s the hunter’s job',()=>[['That’s what they all say.','scared']]]","['No, that’s the hunter’s job',()=>[['That’s what they all say.','scared']]]")
r("tag=k=>`<span class=\"deal\">${pic(k)}<b>${k.startsWith('r:')?'<i>Recipe</i>':''}${name(k)}</b></span>`","tag=(k,n)=>`<span class=\"deal\">${pic(k)}<b>${k.startsWith('r:')?'<i>Recipe</i>':''}${n||name(k)}</b></span>`")
# by the hunter's fire
r("['Nobody knows. Nobody goes up there. Nobody!','scared']","['You’ve seen it, haven’t you? Then you know.','scared']")
r("[did('lamp')?['No. But there’s something over by the standing stones.','scared']:['Only a light, between the trees.','scared'],","[did('lamp')?['No. But something’s glowing over there, by the standing stones.','scared']:['No. Only a light, between the trees.','scared'],")
# ---- the same word in the same way everywhere
for a,n in(("There won’t be a mill any more!",1),("is afraid any more.<br>",1),("His grave isn’t empty any more.",2),("She isn’t afraid of spiders any more.",1)):
    assert s.count(a)==n,(s.count(a),a);s=s.replace(a,a.replace("any more","anymore"))
