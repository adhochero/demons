/* ================= out of the way =================
   A fight isn't only about her. Whoever stands where a hit is about to land gets out of there, and nobody goes about their day right next to one that rages.
   That goes for the people of the village, whoever is in a scene, the animals, and the sheep that follow her */
const SHUN=(()=>{
  const S=Math.sin,C=Math.cos,A=Math.abs,rages=d=>d.mad&&!d.dead&&!d.stun;let on=false;
  /* how deep a spot lies in a mark on the ground, in metres. Below 0 it's that far outside of it */
  const deep=(t,x,z)=>{const p=t.o.position,dx=x-p.x,dz=z-p.z;if(t.kind==='c')return t.w-Math.hypot(dx,dz);if(t.kind==='o'){const q=Math.hypot(dx,dz);return Math.min(t.w-q,q-t.l)}
    const a=t.o.rotation.y,u=dx*S(a)+dz*C(a);return Math.min(t.w/2-A(dx*C(a)-dz*S(a)),(t.kind==='open'?t.l+3:t.l)-u,u+.4)};
  /* the same for everything there is right now: marks, whatever is left lying there, and the devils themselves. r: how much room somebody needs, w: how much around a devil */
  function risk(x,z,r,w=.9){let m=-9;for(const t of teles)if(t.ride||t.t<t.dur+.06)m=Math.max(m,deep(t,x,z)+r);
    for(const h of hits)if(h.from&&rages(h.from))m=Math.max(m,h.l-Math.hypot(x-h.x,z-h.z)+r);
    for(const d of demons)if(rages(d)){const p=d.g.position;m=Math.max(m,d.r+w-Math.hypot(x-p.x,z-p.z)+r)}return m}
  /* the closest one that rages, and how far away it is */
  function near(x,z){let b=null;for(const d of demons)if(rages(d)){const p=d.g.position,q=Math.hypot(x-p.x,z-p.z)-d.r;if(!b||q<b.q)b={d,q,x:p.x,z:p.z}}return b}
  /* the closest spot that is out of all of it. ok(x,z): can they get there. Rather away from it than past it */
  function out(x,z,r,ok,w){const n=near(x,z),a0=n?Math.atan2(x-n.x,z-n.z):0;let b=null,bs=1e9;
    for(let l=.5;l<6.5&&l<bs;l+=.45)for(let i=0;i<16;i++){const a=a0+i*.3927,X=x+S(a)*l,Z=z+C(a)*l,s=l*(1.18-.18*C(a-a0));if(s<bs&&risk(X,Z,r,w)<=0&&ok(X,Z)){bs=s;b={x:X,z:Z}}}return b}
  /* somebody on two legs: which way and how fast, or null when there's no reason to. It lasts a moment longer than the danger, or they'd run right back into it */
  function person(p,dt,w){const o=p.out||(p.out={t:0,to:null,calm:9});o.t-=dt;
    if(on&&risk(p.x,p.z,.75,w)>0){o.calm=0;if(o.t<=0||!o.to||risk(o.to.x,o.to.z,.6,w)>0){o.t=.3;o.to=out(p.x,p.z,1.05,(x,z)=>TOWN.tools.sight(p.x,p.z,x,z,.26),w);if(o.to&&now2>(p.eek||0)){/* only the first time, not over and over */p.eek=now2+40;float(p.x,p.z,(p.o.tall||1.6)+.35,'!','#ff7d9a')}}}
    else if((o.calm+=dt)>.6||!on){o.to=null;return null}
    const q=o.to,l=q?Math.hypot(q.x-p.x,q.z-p.z):0;return{a:l>.1?Math.atan2(q.x-p.x,q.z-p.z):null,v:Math.min(4.6,.5+l*9)}}
  return{step(){on=demons.some(rages)},risk,near,out,person,get on(){return on}}})();

