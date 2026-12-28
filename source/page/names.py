# Her home is "The apothecary" now, not a coven: there are no other witches. Only what somebody can read, the code still calls it coven. Runs last
r("go inside the coven and climb its stairs and ladders","go inside the apothecary and climb its stairs and ladders")
# ---- the sign at the top of the screen, and the names of places
r('<text id="where" x="98" y="17" text-anchor="end">The coven</text>','<text id="where" x="98" y="17" text-anchor="end">The apothecary</text>')
r("['The coven',-92,-89,15]","['The apothecary',-92,-89,15]")
r("return NAVE.in?'Church':'The coven'","return NAVE.in?'Church':'The apothecary'")
# ---- on the map. It's longer, so it's as small as the others and fits between the compass and the river
r("name('The coven',-92,-88,16,-3,15.5)","name('The apothecary',-92,-88,14.3,-11,15.5)")
# ---- when somebody talks about it, it's hers
r("'The coven':['near','the coven']","'The apothecary':['near','your place']")
r("'The coven':'almost at your own door'","'The apothecary':'almost at your own door'")
r("' is waiting for you at the coven.'","' is waiting for you at the apothecary.'")
# ---- testing: jump straight to a place
r("[['The coven'],['Outside the coven',","[['The apothecary'],['Outside the apothecary',")
# ---- the page in the grimoire: hugging a calm one works, too
r("<p>Dispel it first. Then draw a circle around it. If it likes you, it stays.</p>","<p>Dispel it first, or hug it if it’s calm. Then draw a circle around it. If it likes you, it stays.</p>")
for q in("The coven'","the coven'",'The coven<','the coven<',"the coven.'",'Outside the coven'):assert q not in s.replace("in the coven's",'').replace("the coven's",''),q
