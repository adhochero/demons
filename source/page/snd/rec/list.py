# name, how loud on a phone (LUFS), how much is left at the top (Hz), and then one list of parts for each version
P=piece
# ---- the map: she dabs a cross on it with a soft brush. Two small, dull touches, nothing scratches
S('mark',-37,1500,*[[P(a,1,0,p,cut=(0,.12),a=5,fade=.030),P(b,.62,.105,p*q,cut=(0,.12),a=5,fade=.026),P('impactGeneric_light_000',.34,.004,p*.42,cut=(0,.1),a=5,fade=.022),P('impactGeneric_light_003',.20,.109,p*.38,cut=(0,.1),a=5,fade=.020),P('cloth3',.08,.0,1,cut=(.02,.16),a=14,d=60,lp=1400)] for a,b,p,q in(('impactSoft_medium_001','impactSoft_medium_004',2.1,.90),('impactSoft_medium_003','impactSoft_medium_000',2.25,.92),('impactSoft_medium_002','impactSoft_medium_001',2.0,.88))])
# taking it away again: one
S('unmark',-39,1300,*[[P(a,1,0,p,cut=(0,.12),a=6,fade=.034),P('impactGeneric_light_002',.28,.004,.72,cut=(0,.1),a=6,fade=.024),P('cloth2',.12,.01,.9,cut=(.05,.25),a=20,d=80,lp=1200)] for a,p in(('impactSoft_medium_004',1.7),('impactSoft_medium_000',1.8))])
# a parchment that's unrolled, with a wooden stick at each end
S('map.open',-37,1900,*[[P('cloth1',1,0,p,cut=(.04,.44),a=30,d=120),P('bookFlip2',.22,.10,p*.8,cut=(.04,.36),a=60,d=140,lp=1700),P(w,.30,.40,.9,cut=(0,.2),a=2,fade=.05)] for p,w in((.86,'impactWood_light_000'),(.92,'impactWood_light_002'))])
S('map.close',-37.5,1800,*[[P('cloth2',1,0,p,cut=(.02,.32),a=20,d=90),P(w,.42,.24,.85,cut=(0,.2),a=2,fade=.05)] for p,w in((.95,'impactWood_light_002'),(1.02,'impactWood_light_000'))])
# books are heavy and soft
S('book.open',-37,2100,*[[P('bookPlace2',.8,0,p,cut=(.02,.3),a=3,fade=.10),P('bookFlip2',.26,.09,p*.86,cut=(.02,.34),a=40,d=130,lp=1900)] for p in(.82,.88)])
S('book.close',-37.5,1900,*[[P('bookFlip3',.16,0,.8,cut=(.03,.2),a=25,d=60,lp=1700),P('bookClose',1,.13,p,cut=(.03,.23),a=2,fade=.09),P('impactSoft_medium_001',.7,.135,1.05,cut=(0,.18),a=2,fade=.06)] for p in(.80,.86)])
S('page',-38,2100,*[[P(f,1,0,p,cut=c,a=26,d=60,lp=2000),P('cloth3',.5,.05,1.1,cut=(.04,.22),a=20,d=70)] for f,p,c in(('bookFlip3',.80,(.03,.21)),('bookFlip2',.90,(.04,.26)),('bookFlip2',.84,(.16,.38)),('bookFlip3',.72,(.03,.21)))])
# her bag: leather, and a flap that falls shut
S('bag.open',-37,2000,*[[P('handleSmallLeather',1,0,p,a=18,d=70),P('cloth3',.42,.05,.9,cut=(.02,.3),a=20,d=90),P('impactGeneric_light_000',.10,.02,.8,cut=(0,.1),a=3,fade=.03)] for p in(.84,.92)])
S('bag.close',-38,1700,*[[P('dropLeather',1,0,p,cut=(.0,.34),a=16,d=80),P('impactSoft_medium_004',.8,.16,1.2,cut=(0,.14),a=2,fade=.05)] for p in(.86,.94)])
# ---- cloth, rolls and falls
S('cloth',-41,1600,*[[P(f,1,0,p,cut=c,a=22,d=80)] for f,p,c in(('cloth3',1,(.02,.22)),('cloth4',.86,(.03,.24)),('cloth2',.95,(.03,.2)),('cloth1',.95,(.05,.24)),('handleSmallLeather2',.9,(.04,.26)))])
S('roll',-34,1500,*[[P('cloth1',.75,0,p,cut=(.04,.42),a=50,d=140),P('impactSoft_medium_001',.8,.12,1.25,cut=(0,.18),a=3,fade=.05),P(s,1,.33,1.1,cut=(0,.18),a=3,fade=.06),P('footstep_carpet_001',.22,.33,.8,a=3,fade=.05,lp=1300)] for p,s in((.78,'impactSoft_medium_003'),(.84,'impactSoft_medium_001'),(.80,'impactSoft_medium_004'),(.88,'impactSoft_medium_000'))])
S('stumble',-36,1500,*[[P(a,1,0,.9,a=2,fade=.07),P(b,.7,.13,.95,a=2,fade=.06),P(c,.5,.24,1,a=2,fade=.05),P('cloth2',.30,.02,.9,a=20,d=80,lp=1300)] for a,b,c in(('footstep_carpet_000','footstep_carpet_003','footstep_carpet_004'),('footstep_carpet_003','footstep_carpet_000','footstep_carpet_003'),('footstep_carpet_004','footstep_carpet_003','footstep_carpet_000'))])
S('fall',-33,1400,*[[P(a,1,0,.9,a=2,fade=.16),P('impactSoft_heavy_002',.7,.0,1.2,cut=(0,.4),a=2,fade=.12),P('impactSoft_medium_001',.5,.17,1.1,a=2,fade=.06),P('cloth1',.25,.03,.85,cut=(.04,.5),a=20,d=160)] for a in('impactPunch_medium_000','impactPunch_medium_001')])
# ---- wood
S('rung',-38,1700,*[[P(a,1,0,p,a=2,fade=.09),P(b,.35,.002,.8,cut=(0,.2),a=2,fade=.05)] for a,b,p in(('footstep_wood_000','impactWood_light_000',1.5),('footstep_wood_001','impactWood_light_001',1.42),('footstep_wood_003','impactWood_light_002',1.55),('footstep_wood_002','impactWood_light_004',1.47),('footstep_wood_004','impactWood_light_003',1.38))])
S('creak',-40,1500,*[[P(f,1,0,p,cut=c,a=30,d=90)] for f,p,c in(('creak3',.72,(.03,.34)),('creak2',.62,(0,.24)),('creak1',.60,(.12,.34)),('creak3',.62,(.03,.34)),('creak2',.55,(.28,.5)))])
S('door',-36,1700,*[[P('metalLatch',.10,0,.8,cut=(.02,.2),a=3,fade=.03,lp=1400),P('creak3',.20,.10,p,cut=(.03,.34),a=40,d=120,lp=1300),P('impactWood_heavy_000',.9,.60,.95,a=2,fade=.10),P('doorClose_4',.35,.56,.9,cut=(.08,.5),a=6,fade=.12,lp=1500)] for p in(.62,.70)])
S('knock',-32,1700,*[[P(w,g,t+j*k,p,cut=(0,.24),a=1.5,fade=.07) for w,g,t,j in(('impactWood_light_000',1,0,0),('impactWood_light_002',.8,.17,1),('impactWood_light_001',.95,.46,1),('impactWood_light_000',.75,.62,2))] for p,k in((.86,.004),(.80,.007),(.92,.002))])
S('log',-37,1600,*[[P(a,1,0,p,a=2,fade=.09),P(b,.5,.095,p*1.1,a=2,fade=.07)] for a,b,p in(('impactWood_medium_000','impactWood_medium_001',.95),('impactWood_medium_002','impactWood_medium_000',1.05),('impactWood_medium_001','impactWood_medium_002',.88),('impactWood_medium_000','impactWood_medium_002',1.12))])
# ---- what she picks: the grass moves, and it comes off with a small soft pop
S('snap',-34,2000,*[[P(g,.60,0,p,cut=(0,.24),a=14,fade=.055),tone(lambda t,f=f:f*(1+.55*ease(t/.022)),.09,.50,.045,4,13),P('cloth3',.16,.05,1.15,cut=(.03,.2),a=14,d=60)] for g,p,f in(('footstep_grass_000',1.15,330),('footstep_grass_003',1.05,300),('footstep_grass_004',1.2,350),('footstep_grass_001',.95,315),('footstep_grass_002',1.0,290),('footstep_grass_003',1.25,365))])
S('berry',-35,2000,*[[tone(lambda t,f=f:f*(1+1.2*ease(t/.030)),.09,.8,.03,4,13),P(g,.30,.0,1.2,cut=(0,.2),a=14,fade=.05)] for g,f in(('footstep_grass_000',330),('footstep_grass_003',350),('footstep_grass_004',310),('footstep_grass_001',340),('footstep_grass_002',320))])
S('mushroom',-35.5,1500,*[[tone(lambda t,f=f:f*(1+.95*ease(t/.032)),.11,.85,.02,5,18),P('footstep_carpet_003',.22,.02,.9,a=6,fade=.05)] for f in(235,250,222,262,242)])
# the spade: into the ground, and off it again
S('dig',-35,1600,*[[P(a,1,0,.72,a=8,fade=.12),P('impactSoft_medium_001',.6,.02,1.0,a=2,fade=.06),P(b,.32,.38,.85,a=20,fade=.14)] for a,b in(('footstep_snow_001','footstep_snow_003'),('footstep_snow_002','footstep_snow_004'),('footstep_snow_004','footstep_snow_001'),('footstep_snow_000','footstep_snow_002'))])
