# The language of the village. Three sounds to begin with, b, d and h, and nearly always an uh (ʌ, and ə when it's not stressed) or an eh (ɛ). An oo (u) comes now and then, an ee (i) hardly ever.
# Everybody begins slowly, with one sound held long, and then it comes in little bunches: "duhhh … hehduh … buhduhuhduh"
import random,re
# o: one sound, held. a: a short word by itself, slow. c, d, e: a bunch of three, four, five
SETS=dict(o="dˈʌː hˈʌː bˈʌː hˈɛː dˈɛː",a="dˈʌhʌ hˈɛdʌ bˈʌdʌ dˈʌbʌ bˈɛhʌ bədˈʌ dəhˈɛ bəhˈʌ hudˈʌ dˈuhʌ hˈʌdu dˈɛhʌ hˈʌdʌ bədˈɛ",
 c="hədəbˈʌ bədəhˈɛ dəbədˈʌ dəhəbˈʌ bəhədˈɛ hədəhˈʌ dəbˈɛhʌ bədˈʌhʌ hədˈʌbʌ dəhˈɛdʌ bəhˈʌdʌ hudəbˈʌ dəhˈʌdu",
 d="bədəhˈʌdʌ hədəbˈɛdʌ dəbəhˈʌdʌ dəhədˈʌbʌ hədəbədˈʌ bədəbəhˈɛ dəhədəbˈʌ bəhədˈɛhʌ dəbədˈuhʌ hədəbˈʌhu",
 e="bədəhədˈʌbʌ hədəbədəhˈʌ dəbədəhˈɛdʌ dəhədəbˈʌhʌ bəhədəbˈʌdʌ hədəbəhˈɛdʌ dəbəhədəbˈʌ bədəhudˈʌbʌ")
EE=dict(a="hˈʌdi dəhˈi",c="hədəbˈi bədˈʌhi",d="dəbədˈʌhi",e="bədəhədˈʌbi");SETS,EE=[{k:v.split() for k,v in d.items()} for d in(SETS,EE)]
# How a sentence can go, a comma is a breath. s: said, q: asked, x: called out, w: worried. The number: how long
FORM={'s0':['a','oa','c'],'s1':['oc','ac','ad'],'s2':['oad','oac','aoc','od'],'s3':['oc,d','oad,c','oae','ac,e','od,c'],
 'q0':['a','oa'],'q1':['oc','ac'],'q2':['od','oac','ad'],
 'x0':['o','a'],'x1':['oc','ac','od'],'x2':['o,d','oad','oe'],
 'w1':['oa,a','o,oa'],'w2':['o,ac','oa,c','oa,oa']}
END=dict(s='.',q='?',x='!',w='…')
# with so few sounds some of it would come out as a word that means something. Not these
NOT=re.compile('bub|dudu|hudu|buhu|hib|bud[ʌi]|dubi|hʌbʌhʌ|hʌbi|dɛd|(..)\\1\\1')
def phrase(kind,rnd):
    while 1:
        l=[];used=[]
        for c in rnd.choice(FORM[kind]):
            if c==',':l[-1]+=',';continue
            ee=c in EE and not any('i' in q for q in l) and rnd.random()<.06;w=rnd.choice((EE if ee else SETS)[c])
            if w in used:break
            used.append(w);l.append(w)
        else:
            c=lambda w:re.sub('[ˈ,ː]','',w).replace('ə','ʌ')
            if NOT.search(''.join(map(c,l))) or ''.join(l).count('u')>1 or any(c(a)[-2:]==c(b)[:2] for a,b in zip(l,l[1:])):continue
            return ' '.join(l)+END[kind[0]]
