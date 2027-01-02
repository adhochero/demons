# The little things: hm, ooh, a laugh, ow. The same few sounds, with a melody of their own. path: how far along (0 to 1), and how far up or down (half notes)
from shape import *
def line(who,W,D,path,out=.10,fall=0,end='.'):
    """spoken in one go, D: how long each of them takes. fall: how much softer each one is than the one before (dB)"""
    c=CAST[who];W=W.split();x=say(' '.join(w[0]+'ˈ'+SAY[w[1:]] for w in W)+end,c['look'],c['look'],1.);B=align(who,x,W);X=[a for a,_ in path];Y=[b for _,b in path]
    # nothing before it, and not much after it
    t=np.arange(len(x))/SR;x=x*np.clip((t-B[0]+.02)/.02,0,1)*np.clip(1-(t-B[-1]-.02)/.09,0,1)
    if fall:x=x*10**(np.interp(t,B[:-1],[-fall*i for i in range(len(W))])/20)
    nat=np.diff(B);P=[(0,1.)]
    for i,d in enumerate(D):P+=[(B[i]+.004,d/nat[i]),(B[i+1]-.004,d/nat[i])]
    return soft(dial(tune(x,c['form'],c['f'],.15,0,'s',shake=c['shake']*.7,curve=lambda u:np.interp(u,X,Y),pace=P+[(B[-1]+.02,1.)]),HUMAN),out,2300+2900*HUMAN)
@functools.lru_cache(None)
def hum(who):
    """the m at the end of "um": there the mouth is closed"""
    c=CAST[who];x=say("ˈʌmːm.",c['look'],c['look'],.8);h=int(.010*SR);E=[]
    for i in range(0,len(x)-2*h,h):w=np.abs(np.fft.rfft(x[i:i+2*h]*np.hanning(2*h)))**2;f=np.fft.rfftfreq(2*h,1/SR);E.append((w[f<650].sum(),w[(f>650)&(f<4000)].sum()))
    E=np.array(E);on=E[:,0]>E[:,0].max()*.03;best=(0,0)
    for much in(.06,.12,.22):
        for i in range(len(E)):
            j=i
            while j<len(E) and on[j] and E[j,1]<E[j,0]*much:j+=1
            if j-i>best[1]-best[0]:best=(i,j)
        if best[1]-best[0]>8:break
    a,b=best;return x[a*h:b*h+h]
def hums(who,T,path,out=.13):
    c=CAST[who];x=hum(who);n=len(x);x=x*np.minimum(1,np.minimum(np.arange(n),np.arange(n)[::-1])/(.012*SR));X=[a for a,_ in path];Y=[b for _,b in path];return soft(dial(tune(x,c['form'],c['f'],0,0,'s',shake=c['shake']*.7,curve=lambda u:np.interp(u,X,Y),pace=[(0,T/(n/SR))]),HUMAN),out,2300+2900*HUMAN)
# the second one always asks
def hm(w):return[hums(w,.34,[(0,1),(.3,2),(1,-3.5)]),hums(w,.36,[(0,-1.5),(.35,-1),(1,5)],.10)]
def oh(w):return[line(w,'hoo',[.34],[(0,3),(.2,5),(1,-3)],.13),line(w,'hoo',[.34],[(0,0),(.3,-1),(1,5)],.11)]
def ha(w):v='hee' if w=='girl' else 'heh';return[line(w,' '.join([v]*4),[.18,.17,.165,.19],[(0,5),(.25,4),(.5,2),(.75,.5),(1,-2)],fall=1.6)]
def ow(w):return[line(w,s,[T],[(0,3+u),(.25,6+u),(1,-2+u)],.09) for s,T,u in(('huh',.24,0),('deh',.23,1),('heh',.24,-1),('buh',.24,.5))]
def hup(w):return[line(w,s,[.16],[(0,-1),(.4,3+i*.5),(1,1-i)],.07) for i,s in enumerate(('huh','heh','buh','huh'))]
def aw(w):return[line(w,'hoo',[.55],[(0,1),(.3,3.5),(1,-3.5)],.18),hums(w,.55,[(0,1),(.3,3.5),(1,-3.5)],.18)]
