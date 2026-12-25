# small things that were tuned after playing on a phone
# ---- the devils last a bit longer
for a,b in(("imp:{n:'Fangs',hp:60,",75),("brute:{n:'The Bear',hp:120,",140),("hexer:{n:'The Clown',hp:50,",65),("boss:{n:'Death',hp:260,",300),("fire:{n:'Fire',hp:130,",150),("dark:{n:'The Dark',hp:140,",160),("snake:{n:'The Snake',hp:110,",130),("spider:{n:'The Spider',hp:120,",140),("knife:{n:'Knives',hp:90,",105),("storm:{n:'Lightning',hp:110,",130)):
    r(a,re.sub(r"hp:\d+","hp:%d"%b,a))
# ---- the thumbstick stands far enough from the edge that you can pull it all the way into a sprint to the left, and still clear of the spells
r("  cx=sl+30+T.R*1.35;cy=","  cx=Math.max(sl+30+T.R*1.35,Math.min(sl+T.R+T.pop+14,innerWidth-(parseFloat(s.paddingRight)||0)-158-T.R));cy=")
r("save();if(k==='R')layout()});","save();if(k==='R'||k==='pop')layout()});")
