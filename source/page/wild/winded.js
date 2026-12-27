/* ================= out of breath =================
   While the stamina bar flashes red, a roll only goes part of the way, and then she stumbles for a moment: no rolling, no spells, and the thumb comes back bit by bit.
   T.wroll: how much of a roll is left, in percent. 0: she doesn't roll at all. T.wstag: how long she stumbles.
   A spell you swipe while she stumbles comes right after, so no swipe gets lost.
   t: what's left of it. k: how much of it shows. bar: the stamina bar jumps, so it's clear why */
const stag={t:0,len:1,x:0,z:0,k:0,w:0,bar:0,next:null,
  /* u: how far along it is, 0 to 1 */
  get u(){return 1-stag.t/stag.len},
  /* how much of the thumb counts right now, and how fast she still trips forward */
  get grip(){if(stag.t<=0)return 1;const q=Math.min(1,Math.max(0,(stag.u-.35)/.65));return q*q*(3-2*q)},
  get trip(){return stag.t>0?1.5*(1-stag.u)**2:0},
  no(){stag.bar=.36},
  start(x,z){stag.bar=.36;if(!(T.wstag>0))return;stag.t=stag.len=T.wstag;stag.x=x;stag.z=z;stag.w=0;stag.next=null;const p=P.position;for(const q of[-1,0,1])puff(p.x+z*q*.22,p.z-x*q*.22,x*.9+z*q*.5,z*.9-x*q*.5);art.spark(p.x,p.y+1.3,p.z,0xc4ecff,3,1.7,.034)},
  step(dt){stag.bar=Math.max(0,stag.bar-dt);if(stag.t>0&&(me.down||climb||trip)){stag.t=0;stag.next=null}if(stag.t>0){stag.t=Math.max(0,stag.t-dt);if(stag.t<=0&&stag.next&&now2-stag.next[1]<.4){const i=stag.next[0];stag.next=null;cast(i)}}
    const to=stag.t>0?1-stag.u**3:0;stag.k+=(to-stag.k)*(1-Math.exp(-(to>stag.k?34:11)*dt));stag.w+=dt*17;if(stag.k<.002)stag.k=0},
  clear(){stag.t=stag.k=0;stag.next=null},
  /* bent over, arms out so she doesn't fall, her hat all over the place */
  pose(){const K=stag.k,w=stag.w;if(!K)return;hero.up.rotation.x+=.26*K;hero.up.rotation.z+=Math.sin(w)*.15*K;hero.head.rotation.x+=.02*K;hero.head.rotation.z-=Math.sin(w+.7)*.15*K;hero.hat.rotation.x-=.16*K;
    hero.arms.forEach((a,i)=>{const q=i?1:-1;a.rotation.z+=(q*(1.28+.32*Math.sin(w+q))-a.rotation.z)*K;a.rotation.x+=(.32*Math.sin(w*.8+q)-.3-a.rotation.x)*K})}};
