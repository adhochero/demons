# From a real line to what they say instead: as many sounds as it has syllables, the weight on the same ones, a breath where there's a comma. "Stay close to me." becomes "bˈʌ dəhəbˈʌ."
import re,random
SMALL=set("a an the and or but of to in on at for from with by as is are was were be been am do does did have has had will would can could should may might must i you he she it we they me him her us them my your his its our their this that there then than so just if it’s i’m you’re he’s she’s we’re they’re i’ll you’ll he’ll she’ll we’ll they’ll i’ve you’ve we’ve they’ve i’d you’d he’d she’d they’d that’s there’s what’s some into onto".split())
BIG=set("never nobody nothing everybody everyone everything all always no not very really too only every what why who where how now evil dead killed died devil devils god run fire help please alone scared afraid stop wait away yes mine witch gone burn burned burns look listen".split())
SECOND=re.compile(r"^(a(bout|bove|cross|fraid|gain|gainst|go|head|live|llow|lone|long|lready|lright|ppear|round|sleep|wake|way|nother|pothecar)|be(cause|come|fore|gan|gin|hind|lieve|long|low|side|tween|yond)|con|de(cide|serve)|dis|en(ough|joy)|e(ven(?!i)|xactly|xplain|xpect)|for(ever|get|got|give)|her?self|himself|im(agine|portant)|in(side|stead)|myself|per(haps)|pre|pro(tect|mise(?!d))|re(ally(?!)|member|turn|pair|cipe(?!))|surprise|to(day|gether|morrow|night|ward)|un|up(set|on)|with(in|out)|yourself|familiar|grimoire|volunteer)")
COUNT=dict(every=2,everyone=3,everybody=4,everything=3,apothecary=5,evil=2,people=2,something=2,nothing=2,someone=2,somebody=3,nobody=3,anybody=4,sometimes=2,didnt=2,couldnt=2,wouldnt=2,shouldnt=2,isnt=2,wasnt=2,doesnt=2,havent=2,hasnt=2,hadnt=2,arent=1,werent=1,its=1,really=2,idea=3,quiet=2,being=2,doing=2,going=2,seeing=2,lion=2,area=3,familiar=3,recipe=3,recipes=3,creature=2,creatures=2,hour=1,fire=2,fires=2,ruin=2,ruins=2,ones=1,once=1,sleeves=1,clothes=1,volunteered=4)
def parts(w):
    k=re.sub("[’']",'',w)
    if k in COUNT:return COUNT[k]
    s=k
    if re.search('[^aeiouyl]es$',s) and not re.search('(s|x|z|ch|sh|g|c)es$',s):s=s[:-2]+'s'
    elif re.search('[^aeiouytd]ed$',s):s=s[:-2]+'d'
    elif re.search('[^aeiouy]e$',s) and not re.search('[^aeiouyrl]le$',s):s=s[:-1]
    return max(1,len(re.findall('[aeiouy]+',s)))
NOT=re.compile('bub|dudu|hudu|buhu|hib|bud[ʌi]|dubi|hʌbʌhʌ|hʌbi|dɛd|(..)\\1\\1')
def breaths(text):
    """[(words, mark)], a word: how many syllables, which one has the weight, and how much it matters (0 to 3)"""
    text=text.replace("'",'’').replace('...','…');text=re.sub('[“”"()]','',text);B=[]
    for m in re.finditer(r'([^,.!?…;:—–]*)([,.!?…;:—–]*)',text):
        w=[q for q in re.findall('[A-Za-zÀ-ÿ’0-9]+',m[1]) if re.search('[A-Za-z0-9]',q)]
        if not w:
            if B and m[2]:B[-1][1]+=m[2]
            continue
        L=[]
        for q in w:
            k=q.lower();caps=len(q)>1 and q==q.upper() and bool(re.search('[A-Z]{2}',q));n=parts(k);small=k in SMALL and not caps;L.append(dict(w=q,n=n,hit=1 if n>1 and SECOND.search(k.replace('’','')) else 0,v=3 if caps else 0 if small else 2 if k in BIG else 1))
        # the last one that matters carries the most
        i=len(L)-1
        while i>0 and L[i]['v']==0:i-=1
        if L[i]['v']==0:i=len(L)-1
        L[i]['v']=max(L[i]['v'],1)+.5;B.append([L,m[2] or '.'])
    return B
def spell(text,seed=1,long_=2,how='calm'):
    """long_: how many sounds are held at most. Who yells holds the word that matters most, "Stay baaaack!", everybody else more often one of the first"""
    loud=how in('yell','call','angry')
    R=random.Random(seed*7+len(text));out=[]
    for tries in range(400):
        used=0;res=[];last='';ok=True;since=9
        for L,mark in breaths(text):
            words=[];cur='';lit=0;top=max(q['v'] for q in L)
            for qi,q in enumerate(L):
                for s in range(q['n']):
                    hit=s==q['hit'] and q['v']>0;c=R.choice([z for z in 'bdh' if z!=last]);last=c
                    if hit:
                        v='ʌ' if R.random()<.80 else 'ɛ';hold=used<long_ and since>2 and ((q['v']==top or q['v']>=3) and (how=='yell' or R.random()<.8) if loud else q['v']>=3 or q['v']>=2 and R.random()<.8 or q['v']>=1.5 and len(L)>2 and R.random()<.45 or qi==0 and R.random()<.35);used+=hold;since=0 if hold else since+1;cur+=c+'ˈ'+v+('ː' if hold else '');lit+=1
                    else:cur+=c+('ə' if R.random()<.93 or hit else 'u');since+=1
                # small words lean on what comes after them. And a word with its weight ends here
                nxt=L[qi+1] if qi+1<len(L) else None
                if lit and (nxt is None or nxt['v']>0 or len(re.findall('[ʌəɛui]',cur))>=4):words.append(cur);cur='';lit=0
            if cur:
                if words:words[-1]+=cur
                else:words.append(re.sub('ə(?=[^ə]*$)','ˈʌ',cur,1))
            m=mark.strip();e='?' if '?' in m else '!' if '!' in m else '…' if re.search('[…—–]',m) else '.' if '.' in m else ',';res.append(' '.join(words)+e)
        p=' '.join(res);c=re.sub('[ˈ,ː.!?… ]','',p).replace('ə','ʌ')
        # an uh at the end of a word is a full one
        p=re.sub('ə(?=[ ,.!?…]|$)','ʌ',p)
        if NOT.search(c) or c.count('u')>1:continue
        if p[-1]==',':p=p[:-1]+'.'
        return p
    return p
if __name__=='__main__':
    for t in ("You must be the new apothecary!","I volunteered to walk you to your place.","A DEVIL! RUN!","Stay back!","You’re just like him.","A witch, with these devils. I saw you!","Is there something on my back?","It lights my oven every morning.","Look, it sits! I said “sit”, and it sat!","We don’t talk about him anymore…","And you should be!"):print(t.ljust(46),spell(t))
