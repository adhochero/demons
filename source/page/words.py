# What's on the devils has no name in the game. The people say it looks evil, she doesn't call it anything, and taking it off is called dispelling. Runs last
# ---- the one at the river. She just won't kill it
r("say('It doesn’t burn up like the other one.',2.8);yield 2.7;say('And the smoke stays on it.',2.4);yield 2.4;say('Better leave it alone.',2.4);hold=false;look=null;give('odd');yield 1","say('I won’t kill it.',2.4);yield 2.6;say('Better get out of here.',2.6);yield .9;hold=false;look=null;give('odd');yield 1")
# ---- the next time
r("say('That smoke … it isn’t part of it.',2.7);yield 2.6;","say('Whatever that is … it isn’t part of it.',2.9);yield 2.8;")
r("hint('Slash it off!',","hint('Slash to dispel it!',")
r("k?'First get the smoke off it. Slash straight through.':'Slash straight through the smoke.'","k?'Dispel it first. Slash straight through.':'Slash straight through to dispel it.'")
r("line('Slash the smoke off','#ffd391',y)","line('Slash to dispel it','#ffd391',y)")
r("Wear one out and slash the smoke off it. Then draw a circle around it to keep it.","Wear one out and slash to dispel it. Then draw a circle around it to keep it.")
# ---- on the map
r("', or follow the dark smoke.'","', or one of the dark spots.'")
s=s.replace("'the dark smoke'","'the dark spot'")
# ---- how the people talk about it
r("E.idle=()=>[['It had so many teeth!','scared']]","E.idle=()=>[['Did you see it? It looked so evil!','scared']]")
r("[66,'The priest came up with that name. Devils.'],[84,","[63,'The priest came up with that name. Devils.'],[74,'And they do look evil, don’t they?'],[86,")
r("['And something sat in the middle of them and looked at me.','scared',","['And something sat in the middle of them and looked at me. It looked evil.','scared',")
r("[['It was a storm! On the ground! It ran right through my flock.','scared'],['Now my sheep are all over the meadow.','scared',","[['It was a storm! On the ground! And it looked evil!','scared'],['It ran right through my flock. Now my sheep are all over the meadow.','scared',")
r("[['Something was burning by the road, so I ran to help. And then it turned around.','scared'],['Now I can’t even go near my own oven.','scared',[yes]]]","[['Something was burning by the road, so I ran to help. And then it turned around. It looked evil.','scared'],['Now I can’t even go near my own oven.','scared',[yes]]]")
# ---- for whoever finds the page
r("Most of them are covered in dark smoke and attack when you come close: wear one out, slash the smoke off, and see what's under it.","Most of them look evil and attack when you come close: wear one out, dispel it, and see what's under there.")
# ---- nobody can skip the first day by tapping an answer. She says she knows her way, and the farmer won't hear of it
r("[['Do you? Then I’ll go back to my carrots.','happy',[answer('See you around',skip),['No, show me',()=>null]]]]","[['You’ve only just stepped off the boat!','happy'],['No arguing. I put my good hat on for this.','happy']]")
