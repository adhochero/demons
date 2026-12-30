/* ================= mercy =================
   She'd have gone down. Suddenly the small one is behind her, and for a moment it has its big wings again: they close around her, and when they open she's back on her feet.
   Whatever was at her gets pushed back a step. After that it needs a good rest.
   t: how long ago that was */
const MERCY=(()=>{
  const S=Math.sin,ez=u=>{u=u<0?0:u>1?1:u;return u*u*(3-2*u)},mix=(a,b,u)=>a+(b-a)*u,s={t:9,n:0};let G_=null,W=null;
  function build(){G_=new THREE.Group();W=[-1,1].map(q=>{const w=new THREE.Group();w.add(art.wing(q));w.position.set(q*.10,1.0,-.24);G_.add(w);return w});G_.visible=false;rig.add(G_)}
  /* is it there for her. Then she keeps standing */
  function saves(){if(!pet||pet.kind!=='cherub'||pet.cd>0||pet.grow<1||!pet.g.visible||HUG.with(pet))return false;if(!G_)build();
    me.hp=1;me.inv=2.4;me.hit=1;SIPS.s.left=49;SIPS.s.sip=0;SIPS.s.c=0xffe6a0;s.t=0;s.n=0;rest();/* right behind her. If that's between her and the camera, next to her */let a=yaw+Math.PI;if(S(a)*F.x+Math.cos(a)*F.z<-.35)a=yaw+(S(yaw+1.5708)*F.x+Math.cos(yaw+1.5708)*F.z>0?1.75:-1.75);BESIDE.leap(pet,a,.95);pet.yaw=yaw;pet.mode='hold';pet.t=1.7;
    float(P.position.x,P.position.z,2.3,'Caught you!','#ffe7a8');try{navigator.vibrate&&navigator.vibrate([25,50,60])}catch(e){}return true}
  function step(dt){if(s.t>1.75){/* they're made as soon as it comes along, so nothing stutters when it matters */if(!G_&&pet&&pet.kind==='cherub'){build();G_.visible=true;for(const w of W)w.scale.setScalar(.01)}else if(G_&&G_.visible)G_.visible=false;return}const b=s.t,t=s.t+=dt,p=P.position,on=x=>b<x&&t>=x;G_.visible=true;
    /* out they come, around her, open again, gone */
    const k=ez(t/.16)*(1-ez((t-1.42)/.30)),shut=ez((t-.24)/.26)*(1-ez((t-.92)/.16)),flap=S(Math.min(1,Math.max(0,(t-.92)/.42))*Math.PI);
    W.forEach((w,i)=>{const q=i?1:-1;w.scale.setScalar(Math.max(.01,k*(1.02+.10*flap)*mix(1,.60,shut)));w.position.set(q*mix(.10,.40,shut),mix(1.0,.86,shut),mix(-.24,-.02,shut));w.rotation.set(-.06*shut,q*mix(mix(.30,-.10,ez(t/.24)),-2.06,shut)+q*.35*flap,q*(mix(-.02,-.34,shut)+.16*flap),'YXZ')});
    if((s.n-=dt)<0){s.n=.03;const a=Math.random()*6.283,r=.3+Math.random()*.5;art.spark(p.x+S(a)*r,p.y+.2+Math.random()*1.4,p.z+Math.cos(a)*r,Math.random()<.5?0xfff4de:0xffdf8a,1,.9,.055)}
    if(on(.92)){for(const d of demons)if(d.mad&&!d.dead&&!d.stun&&dist2(d.g.position,p)<5.5)shock(d,1.1);for(let i=0;i<18;i++){const a=i*.349;art.spark(p.x+S(a)*.5,p.y+.8,p.z+Math.cos(a)*.5,i%2?0xfff4de:0xffdf8a,1,4.6,.075);if(i%2)puff(p.x+S(a)*.4,p.z+Math.cos(a)*.4,S(a)*4,Math.cos(a)*4)}}}
  return{s,saves,step,get on(){return s.t<1.75}}})();
