/* ================= what makes a fight hard =================
   They don't only aim at the spot she stands on. Now and then they aim at where she'll be if she keeps walking like that, so going round and round is not enough.
   While it winds up, the mark follows her. Then it stays put, and from there on nothing about it changes any more: that is the moment to get out.
   Worn down to half, a berserk one goes wild. It shakes itself, smoke bursts out of it, and from then on it rests less, is a little quicker, likes to start
   another attack right away, and has one more trick (wild, in KINDS) */
const haste=d=>T.tele*(d.rage?.88:1);
/* how much it can take, with the slider in the Tune panel */
const tough=d=>d.k.hp*T.ehp*(d.easy?.55:1);
/* how long a mark stays put before the hit. One that lies on her: enough to walk on and be out of it. One ahead of her: enough to see it and stop, so the quick ones never do that */
const LOCK=(w,far)=>far?Math.min(.6,w*.8):Math.max(.38,Math.min(.5,w*.45)),SLOW=.6;
/* how she walks, read a little late. Rolls don't count */
const going={x:0,z:0};
function readHer(dt){if(dg)return;const k=1-Math.exp(-9*dt);going.x+=(vel.x-going.x)*k;going.z+=(vel.z-going.z)*k}
/* where she'll be t seconds from now. They don't reckon with her running */
function whereTo(t){const k=t*Math.min(1,3.2/(Math.hypot(going.x,going.z)||1));return{x:P.position.x+going.x*k,z:P.position.z+going.z*k}}
const ahead=w=>w>=SLOW&&T.aim>0&&dice()<T.aim;
/* where the next of a few lands */
const drop=t=>ahead(t)?whereTo(t):{x:P.position.x,z:P.position.z};
/* ms: its marks. off: how far each of them is turned away from where it looks. spot: a round mark it is going to land on. walk: it comes closer meanwhile */
function follow(d,ms,w,o={}){if(!(T.aim>0))return;const far=!o.walk&&ahead(w);d.aim=Object.assign({ms,t:w-(o.spot?Math.max(.72,LOCK(w,far)):LOCK(w,far)),hit:w,ahead:far},o)}
function aimStep(d,q){const m=d.aim,p=d.g.position;m.t-=q;m.hit-=q;
  const s=m.ahead?whereTo(Math.max(0,m.hit)):P.position,x=s.x-p.x,z=s.z-p.z,l=Math.hypot(x,z)||1,k=1-Math.exp(-14*q);
  if(m.walk){if(!stuck(d)){const v=Math.min(m.walk*q,Math.max(0,l-m.near));p.x+=x/l*v;p.z+=z/l*v;solid(p,d.r)}d.yaw=turn(d.yaw,Math.atan2(x,z),k);const o=m.ms[0].o.position;o.x=p.x;o.z=p.z}
  else if(m.spot){const o=m.ms[0].o.position,u=Math.min(1,7.5/l);o.x+=(p.x+x*u-o.x)*k;o.z+=(p.z+z*u-o.z)*k;d.yaw=turn(d.yaw,Math.atan2(o.x-p.x,o.z-p.z),k)}
  else{d.yaw=turn(d.yaw,Math.atan2(x,z),k);m.ms.forEach((t,i)=>t.o.rotation.y=d.yaw+(m.off?m.off[i]:0))}
  if(m.t<=0)d.aim=null}
/* it goes wild. Whatever it was up to stops, and there is a moment to get away */
function enrage(d){d.rage=1;d.run=null;d.wind=0;d.dash=d.rush=null;unhop(d);d.later.length=0;clearOf(d);d.wait=0;d.more=0;d.trick=2;d.run=roar(d);
  float(d.g.position.x,d.g.position.z,d.k.h+.45,'!!','#ff7d9a')}
function* roar(d){const burst=(n,v)=>{const p=d.g.position;for(let i=0;i<n;i++){const b=i/n*6.283+dice()*.3,u=v*(.8+dice()*.4);art.smoke(p.x+Math.sin(b)*d.r*.7,p.y+d.k.h*(.15+dice()*.6),p.z+Math.cos(b)*d.r*.7,Math.sin(b)*u,.4+dice()*.8,Math.cos(b)*u,.44+d.r*.3+dice()*.25,.9+dice()*.5,.95)}};
  d.wind=1;yield .3;burst(12,3.4);d.sq=-.5;yield .28;burst(10,2.4);yield .32;d.wind=0;yield .1}
