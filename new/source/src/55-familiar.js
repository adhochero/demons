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
const wisps=[],pets={};let pet=null;
const rune=art.bindRing();rune.position.y=.05;rune.visible=false;scene.add(rune);
/* ================= the one that goes along with her =================
   It is as big as it is in the wild. So it walks beside her or behind her, never between her and the camera, goes in single file where it's narrow,
   and makes way when she walks into it. At home it looks for a free place near her and stays there until she is a few steps away. Up a ladder she goes alone */
const BESIDE=(()=>{
  const S=Math.sin,C=Math.cos,A=Math.abs,wrap=a=>Math.atan2(S(a),C(a)),lim=(v,a,b)=>v<a?a:v>b?b:v,SLIM=.2;
  /* how far from its side to the middle of her: out in the country, where it's narrow, and at home */
  const APART=1.16,TIGHT=.66,HOME=.92;
  /* the camera looks down at a slant, so up and down the screen it takes more ground to look as far apart. a: which way from her */
  const off=(o,a,m)=>WIDE[o.kind]+m*(1+.35*(S(a)*F.x+C(a)*F.z)**2);
  /* half as wide as it looks, arms and all */
  const WIDE={imp:.55,fire:.52,hexer:.70,brute:1.05,snake:.55,spider:.66,knife:.45,dark:.64,storm:.66,boss:.72,cherub:.60};
  const push=(p,r)=>{if(room&&NAVE.in)NAVE.bump(p,r);else if(room)coven.bump(p,r,0);else solid(p,r)},floor=(x,z)=>room?NAVE.in?NAVE.floor(x,z):coven.floor(x,z,0):art.lift(x,z);
  const T={x:0,z:0},free=(x,z,r)=>{T.x=x;T.z=z;push(T,r);return Math.hypot(T.x-x,T.z-z)<.02};
  const sight=(p,x,z)=>{const n=Math.ceil(Math.hypot(x-p.x,z-p.z)/.3);for(let i=1;i<=n;i++)if(!free(p.x+(x-p.x)*i/n,p.z+(z-p.z)*i/n,SLIM-.03))return false;return true};
  /* x, z: how fast it goes. hx to vz: where she was and how fast she really goes. The rest: where it wants to be, and how it gets there */
  const fresh=()=>({x:0,z:0,hx:P.position.x,hz:P.position.z,vx:0,vz:0,dir:yaw,rest:false,last:now2,t:0,a:0,l:0,A:0,L:0,slim:false,way:[],via:null,see:0,side:null,path:null,hid:0,lost:0,nag:0});
  /* how much of her it hides from the camera if it stands there, 0 to 1. Below 0: how much of it she hides */
  function hides(o,x,z){const r=A(x*RT.x+z*RT.z),u=x*F.x+z*F.z,lap=lim((WIDE[o.kind]+.46-r)/.4,0,1);return u<0?lap*lim(o.k.h+u*.745-.3,0,1):-lap*lim((1.9-u*.745)/o.k.h,0,1)}
  /* the others on the same floor, and how much room they take up */
  const mates=(o,f)=>{const v=room&&JOBS.s.guest;if(v)f(v.o.g.position,.34);if(!room){if(sv.ch>11)for(const p of TOWN.folk)if(p.o&&p.o.g.visible)f(p,.42);for(const p of TUTOR.tale.cast)if(p.x===+p.x&&p.o.g.visible)f(p,.42)}for(const d of room?guests:demons)if(d!==o&&!d.dead&&A(d.g.position.y-o.g.position.y)<1.6)f(d.g.position,d.k.r*d.g.scale.x)};

  /* ---- outside ---- */
  /* how well a spot suits it. a: which way from her, l: how far, back: the way behind her. Less is better */
  const chat=(o,h,x,z,p)=>{const u=h.x+x-p.x,w=h.z+z-p.z,v=hides(o,u,w),m=hides(o,x,z),up=x*F.x+z*F.z,q=o.g.position;return 5*Math.max(0,v)+4*Math.max(0,m)-.5*Math.min(0,v)-.5*Math.min(0,m)+Math.max(0,.4-up)*1.1+Math.max(0,WIDE[o.kind]+1.1-Math.hypot(u,w))*3+.12*Math.hypot(h.x+x-q.x,h.z+z-q.z)};
  function rate(o,h,a,l,back){if(TALK.partner)return chat(o,h,S(a)*l,C(a)*l,TALK.partner);const p=o.g.position,f=A(wrap(a-back)),v=hides(o,S(a)*l,C(a)*l);
    /* beside her and a little behind is best. Ahead of her it would be in the way */
    return(f>1.7?.55+(f-1.7)*1.6:A(f-1.05)*.8)+(v>0?2.6*v:-1.1*v)+.22*Math.hypot(h.x+S(a)*l-p.x,h.z+C(a)*l-p.z)}
  /* is she standing in the way, it walks around her: a point beside her, seen from her. false: there is no way past her, it's too narrow */
  function round(o,h,x,z){const p=o.g.position,X=x-p.x,Z=z-p.z,l=X*X+Z*Z,t=((h.x-p.x)*X+(h.z-p.z)*Z)/(l||1),nx=p.x+X*t-h.x,nz=p.z+Z*t-h.z;if(t<=0||t>=1||Math.hypot(nx,nz)>.55)return null;
    const k=(o.k.r*.8+.44)/Math.sqrt(l)*(nx*Z-nz*X<0?-1:1);for(const q of[k,-k])if(sight(h,h.x+Z*q,h.z-X*q))return{x:Z*q,z:-X*q};return false}
  /* is there room for it, can it walk there from her, and is somebody standing there already */
  function crowd(o,h,a,l){const W=WIDE[o.kind],x=h.x+S(a)*l,z=h.z+C(a)*l;if(!sight(h,x,z))return 9;let c=free(x,z,Math.min(W,.75))?0:.9;
    mates(o,(q,r)=>{if(Math.hypot(q.x-x,q.z-z)<r+W*.8)c+=2});return round(o,h,x,z)===false?c+3:c}
  function pick(o,h,back){const b=o.by,tight=WIDE[o.kind]+TIGHT,far=(o.k.h-.3)/.745,l=[];
    for(let i=0;i<16;i++){const a=back+i*.3927,near=off(o,a,APART),mine=b.L&&A(wrap(a-b.A))<.3?.45:0;l.push([rate(o,h,a,near,back)-mine,a,near]);
      /* no room for that, then closer */
      l.push([rate(o,h,a,tight,back)+.6-mine,a,tight]);
      /* walking up the screen in single file, it stays far enough behind that you still see her */
      if(far>near+.1&&S(a)*F.x+C(a)*F.z<-.6)l.push([rate(o,h,a,far,back)+.3,a,far])}
    l.sort((p,q)=>p[0]-q[0]);let best=l[0],low=1e9;for(const q of l){if(q[0]>=low)break;const c=q[0]+crowd(o,h,q[1],q[2]);if(c<low){low=c;best=q}}b.A=best[1];b.L=best[2]}
  /* which way it wants to go, and how fast at most. outside and inside both set it, and say how much room it needs beside it */
  const to={x:0,z:0,top:0};
  function outside(o,dt,gap,go,walks){const p=o.g.position,h=P.position,b=o.by,mx=walks?b.vx/go:0,mz=walks?b.vz/go:0;
    if(target)b.dir=yaw;else if(walks)b.dir=Math.atan2(mx,mz);
    if(walks||gap<o.k.r*.8+.24||gap>b.L+(target?.5:1.1)||hides(o,p.x-h.x,p.z-h.z)>.45)b.rest=false;
    if(!b.chat!==!TALK.partner){b.chat=!!TALK.partner;b.rest=false;b.L=0}
    if(!b.rest&&(b.t-=dt)<=0){b.t=.12;pick(o,h,b.dir+Math.PI);b.side=round(o,h,h.x+S(b.A)*b.L,h.z+C(b.A)*b.L)}
    b.a+=lim(wrap(b.A-b.a),-3.6*dt,3.6*dt);b.l+=(b.L-b.l)*(1-Math.exp(-6*dt));
    let ux=h.x+S(b.a)*b.l-p.x,uz=h.z+C(b.a)*b.l-p.z,k=3.4;const q=Math.hypot(ux,uz);
    /* it remembers where she walked. Is something in between, it goes the same way round */
    const w=b.way,at=w[w.length-1];if(!at||Math.hypot(h.x-at.x,h.z-at.z)>.5){w.push({x:h.x,z:h.z});if(w.length>40)w.shift()}
    if(!b.slim)b.via=null;else if((b.see-=dt)<=0){b.see=.1;b.via=null;if(!sight(p,p.x+ux,p.z+uz))for(let i=w.length;i--;)if(sight(p,w[i].x,w[i].z)){b.via=w[i];break}}
    if(b.via){ux=b.via.x-p.x;uz=b.via.z-p.z;k=8/Math.max(.3,Math.hypot(ux,uz))}else if(b.side){ux=h.x+b.side.x-p.x;uz=h.z+b.side.z-p.z;k=Math.max(3.4,2.4/Math.max(.1,Math.hypot(ux,uz)))}
    to.x=ux*k;to.z=uz*k;to.top=q>2.4?9:Math.max(2.8,go*1.35+1.6);
    /* it goes as fast as she does. Is it ahead of its place, then it lets her catch up and only steps aside */
    if(b.via);else if(walks&&!dg){const on=lim(1.15+(ux*mx+uz*mz)/.7,0,1);to.x+=b.vx*on;to.z+=b.vz*on;const back=to.x*mx+to.z*mz;if(back<0){to.x-=mx*back;to.z-=mz*back}}
    else if(q<.12&&A(wrap(b.A-b.a))<.1)b.rest=true;
    /* it keeps off the walls. Is it falling behind, it squeezes through */
    const wide=Math.min(o.k.r,.6);if(q>1.3)b.slim=true;else if(b.slim&&q<.9&&free(p.x,p.z,wide))b.slim=false;return b.slim?SLIM:wide}

  /* ---- at home ---- a small map of where it can walk, so it finds its way around the table, the others and her */
  const X0=-4.6,Z0=-4.6,G=.2,NX=64,NZ=59,cx=c=>X0+c%NX*G,cz=c=>Z0+(c/NX|0)*G,cell=(x,z)=>lim(Math.round((z-Z0)/G),0,NZ-1)*NX+lim(Math.round((x-X0)/G),0,NX-1);
  let wide=null,high=null,count=0,rings=[];const steps=new Int16Array(NX*NZ),from=new Int16Array(NX*NZ),line=new Int16Array(NX*NZ);
  /* every place it can get to from there, the nearest first */
  function explore(o,h,x,z){if(!wide){wide=new Float32Array(NX*NZ);high=new Float32Array(NX*NZ);for(let c=0;c<NX*NZ;c++){wide[c]=coven.room(cx(c),cz(c),0);high[c]=coven.floor(cx(c),cz(c),0)}}
    rings=[[h.x,h.z,o.k.r*.6+.32]];mates(o,(q,r)=>rings.push([q.x,q.z,r*.8+o.k.r*.55]));for(const q of rings)q[2]=Math.min(q[2],Math.max(0,Math.hypot(q[0]-x,q[1]-z)-.12));
    const open=c=>{if(wide[c]<SLIM)return false;const X=cx(c),Z=cz(c);for(const q of rings)if((X-q[0])**2+(Z-q[1])**2<q[2]*q[2])return false;return true};
    steps.fill(-1);count=0;let s=cell(x,z),d=1e9;if(!open(s))for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const c=cell(x+i*G,z+j*G),q=Math.hypot(cx(c)-x,cz(c)-z);if(q<d&&open(c)){d=q;s=c}}
    steps[s]=0;from[s]=-1;line[count++]=s;for(let i=0;i<count;i++){const c=line[i],a=c%NX;if(steps[c]>45)break;for(const e of[1,-1,NX,-NX,NX+1,NX-1,1-NX,-1-NX]){const k=c+e,s=k%NX-a;if(k<0||k>=NX*NZ||A(s)>1||steps[k]>=0||A(high[k]-high[c])>.45||!open(k))continue;
      /* not across a corner */
      if(s&&k-c!==s&&!(open(c+s)&&open(k-s)))continue;steps[k]=steps[c]+1;from[k]=c;line[count++]=k}}}
  /* the best of them, and the way there */
  function choose(o,h,back,on,was){const W=WIDE[o.kind];let best=-1,low=1e9;
    for(let i=0;i<count;i++){const c=line[i],x=cx(c)-h.x,z=cz(c)-h.z,d=Math.hypot(x,z);if(d<o.k.r*.8+.3||d>3.5||A(high[c]-h.y)>1.1)continue;const a=Math.atan2(x,z),near=off(o,a,HOME),v=hides(o,x,z),f=A(wrap(a-back));
      let m=(d<near?(near-d)*2.4:d>near+.7?(d-near-.7)*.9:0)+(f>1.9?(f-1.9)*(on?.9:.3):0)+(v>0?2.6*v:-.9*v)+lim((Math.min(W,.8)-wide[c])*2.2,0,1.5)+steps[c]*G*.14;if(m>=low)continue;
      for(let j=1;j<rings.length;j++)if(Math.hypot(cx(c)-rings[j][0],cz(c)-rings[j][1])<rings[j][2]+W*.5)m+=1.5;if(was&&Math.hypot(cx(c)-was[0],cz(c)-was[1])<.45)m-=.35;if(m<low){low=m;best=c}}
    if(best<0)return null;const way=[];for(let c=best;c>=0;c=from[c])way.push([cx(c),cz(c)]);return way.reverse()}
  function inside(o,dt,gap,go,walks){const p=o.g.position,h=P.position,b=o.by;b.hid=hides(o,p.x-h.x,p.z-h.z)>.3?b.hid+dt:0;
    if(walks)b.dir=Math.atan2(b.vx,b.vz);b.nag-=dt;/* she came close: it looks for a better place, but not over and over */if(gap<WIDE[o.kind]+.6&&b.nag<=0){b.nag=.9;b.rest=false}if(gap<o.k.r*.8+.24||b.hid>.3||gap>WIDE[o.kind]+HOME+(go>4?.7:1.33)||A(h.y-p.y)>1.15)b.rest=false;to.x=to.z=0;to.top=Math.max(2.8,go*1.35+1.4);if(b.rest)return SLIM;
    if((b.t-=dt)<=0||!b.path){b.t=.25;explore(o,h,p.x,p.z);b.path=choose(o,h,b.dir+Math.PI,walks,b.path&&b.path[b.path.length-1])}
    const w=b.path;if(!w)return SLIM;while(w.length>1&&Math.hypot(w[1][0]-p.x,w[1][1]-p.z)<=Math.hypot(w[0][0]-p.x,w[0][1]-p.z)+.08)w.shift();
    let i=Math.min(4,w.length-1);while(i>0&&!sight(p,w[i][0],w[i][1]))i--;const x=w[i][0]-p.x,z=w[i][1]-p.z,q=Math.hypot(x,z),left=q+(w.length-1-i)*G;
    if(left<.16){b.rest=true;b.path=null}else{const v=Math.min(to.top,left*3.4+.3)/(q||1);to.x=x*v;to.z=z*v}return SLIM}

  /* ---- both ---- */
  /* right next to her, at once. Is she up a ladder, then next to the foot of it */
  function put(o){const p=o.g.position,b=o.by=fresh();let h=P.position,back=yaw+Math.PI;
    if(room&&up){const L=LADDERS[h.z>-1.3?1:0];h={x:L.foot[0]-L.dir[0]*.34,y:coven.MID,z:L.foot[1]-L.dir[1]*.34};back=Math.atan2(-L.dir[0],-L.dir[1])}
    p.set(h.x,h.y,h.z);if(room){explore(o,h,h.x,h.z);const w=choose(o,h,back,true),q=w?w[w.length-1]:[h.x,h.z];p.x=q[0];p.z=q[1]}else{pick(o,h,back);b.a=b.A;b.l=b.L;p.x=h.x+S(b.a)*b.l;p.z=h.z+C(b.a)*b.l}
    push(p,SLIM);p.y=floor(p.x,p.z);b.rest=true}
  /* one step along with her. Says how fast it goes */
  function step(o,dt){const p=o.g.position,h=P.position;let b=o.by;if(!b){put(o);b=o.by}
    /* back from something else, like an attack or a hug */
    if(now2-b.last>.2){b.x=b.z=b.vx=b.vz=0;b.hx=h.x;b.hz=h.z;b.rest=false;b.path=null}b.last=now2;
    /* how she really moves, whatever the thumb says */
    const k=1-Math.exp(-12*dt);b.vx+=((h.x-b.hx)/dt-b.vx)*k;b.vz+=((h.z-b.hz)/dt-b.vz)*k;b.hx=h.x;b.hz=h.z;
    if(room&&up){b.x=b.z=0;b.rest=true;return 0}
    const gap=Math.hypot(p.x-h.x,p.z-h.z);b.lost=room&&!climb&&A(p.y-h.y)>2.1?b.lost+dt:0;
    /* only when it can't keep up at all */
    if(gap>(room?7:14)||b.lost>1.6){put(o);puff(p.x,p.z,0,0);return 0}
    const go=Math.hypot(b.vx,b.vz),r=(room?inside:outside)(o,dt,gap,go,go>.45&&!climb),v=Math.hypot(to.x,to.z);if(v>to.top){to.x*=to.top/v;to.z*=to.top/v}if(b.rest)to.x=to.z=0;
    const e=1-Math.exp(-10*dt);b.x+=(to.x-b.x)*e;b.z+=(to.z-b.z)*e;p.x+=b.x*dt;p.z+=b.z*dt;
    /* never inside her, or inside anybody else */
    const apart=(q,R,s)=>{const x=p.x-q.x,z=p.z-q.z,d=Math.hypot(x,z);if(d<R&&d>1e-4){const k=(R-d)*share(s,dt)/d;p.x+=x*k;p.z+=z*k}};
    if(!climb)apart(h,o.k.r*.85+.30,.35);mates(o,(q,r)=>apart(q,room?r*.8+o.k.r*.5:r*.9+WIDE[o.kind]*.7,.2));
    push(p,r);p.y=floor(p.x,p.z);return Math.hypot(b.x,b.z)}
  /* one quick jump to that side of her, r metres off. It goes round her, and behind her rather than in front of the camera */
  function leap(o,a,r){const p=o.g.position,h=P.position,x=p.x-h.x,z=p.z-h.z,b=Math.atan2(x,z);let d=wrap(a-b);const m=b+d/2;if(A(d)>2.2&&S(m)*F.x+C(m)*F.z<0)d-=Math.sign(d)*6.2832;
    o.leap={at:now2,T:.08+.02*A(d),a:b,d,l:Math.max(.9,Math.hypot(x,z)),r,x:h.x,z:h.z,y:p.y}}
  function leaping(o){const l=o.leap;if(!l)return false;const u=(now2-l.at)/l.T,k=u<1?1-(1-u)*(1-u):1,a=l.a+l.d*k,q=l.l+(l.r-l.l)*k,p=o.g.position;if(u>4){o.leap=null;return false}
    p.x=l.x+S(a)*q;p.z=l.z+C(a)*q;const y=floor(p.x,p.z);p.y=u<1?l.y+(y-l.y)*k+S(u*Math.PI)*.22:y;if(u<1)return true;
    /* and down it comes */
    o.leap=null;o.sq=1;for(let i=0;i<6;i++)puff(p.x,p.z,S(i)*2,C(i)*2);return false}
  return{put,step,floor,leap,leaping,WIDE}})();
/* knocked out of the air, or called back */
function unhop(d){d.hop=null;if(d.w.ext)d.w.ext=0}
function stun(d){SND.play('stun',{x:d.g.position.x,z:d.g.position.z,far:30});SND.play(d.kind+'.hurt',{x:d.g.position.x,z:d.g.position.z,far:28,r:.84,gap:0});d.stun=true;d.sunk=now2;d.cry=0;d.hp=0;d.run=null;d.wind=0;d.dash=d.rush=null;unhop(d);d.held=d.venom=0;d.later.length=0;d.slow=0;clearOf(d);
  if(target===d)target=nearest(RANGE);if(unrest())giveBack(d);else for(const o of demons)if(o.mind&&o.fear&&!o.stun)o.mind.rest=Math.max(o.mind.rest||0,8)}
function choose(bind,d=stunned()){if(!d||d.bye)return;
  if(bind){if(!d.offer||owns(d.kind))return;SND.play('bind');if(d.mind)WILD.vow(d);else d.bye=.8;return}
  if(!d.stun)return;const p=d.g.position;SND.play('slash');SND.play('slash.hit',{at:.05});SND.play('dispel',{at:.34});SND.play(d.kind+'.calm',{x:p.x,z:p.z,at:1.7,v:1.1,gap:0});
  const n=PERK[d.kind].soot,fog=d.fog||[];d.fog=null;
  /* the ones that went round and round it let go and fly on from where they are */
  for(let i=0;i<n;i++){const q=fog[i];if(q){const t=.7*(1-Math.sqrt(Math.max(0,1-Math.min(1,q.r))));wisps.push({o:q.o,t,a:q.at-t*5,x:p.x,z:p.z});continue}
    const o=art.wisp();o.position.set(p.x,p.y+d.k.h*.5,p.z);wisps.push({o,t:-i*.05,a:i/n*6.283+now2,x:p.x,z:p.z})}
  freed(d)}
/* ================= setting one free, and taking one home =================
   First comes the slash, always: a worn-out devil still has the smoke on it. Slash through it, and the smoke lets go and pours into her as wisps. What's left is calm.
   If she has none like it yet it stays for a moment, looks at her, and shows a circle: d.offer. Draw that, and it's hers. Or let it be, then it says thank you and goes home.
   After the circle they walk up to each other and she hugs it. Then it takes a step back, the binding lights up under it, and it goes along with her,
   or ahead to the coven if somebody is with her already. The thumb cuts the hug short.
   Nobody gets hugged in the middle of a fight, so as long as others are after her the circle isn't there.
   d.vow: from the closed circle until it's hers. d.bye: how much longer the binding takes */
const owns=k=>sv.bound.includes(k),vowing=()=>demons.some(d=>d.vow),unrest=()=>demons.some(d=>d.mad&&!d.dead&&!d.stun);
/* she's in the middle of something. The others can see that, and wait */
const lull=()=>!!emb||vowing()||TALK.on()||TUTOR.quiet;
/* a ring under it, and round and round it goes, smaller and smaller */
function bindStep(d,dt){const p=d.g.position;HANDS.at(d,.30);d.flash=0;for(const x of d.ms)x.emissive.setHex(x.userData.e);d.sq*=Math.exp(-8*dt);d.b.scale.set(1+.12*d.sq,1-.2*d.sq,1+.12*d.sq);d.b.rotation.x=0;art.act(d,dt,now2,{calm:true});if(d.mind)WILD.dress(d,dt);
  if(Math.random()<30*dt)art.spark(p.x,p.y+.4,p.z,0x9d7bf5,1,2.6,.07);d.bye-=dt;const u=1-Math.max(0,d.bye)/.8;d.g.scale.setScalar(Math.max(.01,1-u*u));d.g.rotation.y+=dt*(4+u*18);
  rune.visible=true;rune.position.set(p.x,p.y+.05,p.z);rune.scale.set(2.6-2*u,1,2.6-2*u);rune.rotation.y=-now2*2.4;if(d.bye<=0)taken(d)}
/* and it's hers. quiet: she went through a door in the middle of it, so it's at the coven when she gets there */
function taken(d,quiet){const k=d.kind,with_=pet||SHADE.who;let two=false;rune.visible=false;d.vow=0;sv.vow=null;gone(d);if(!owns(k)){sv.bound.push(k);fresh=k;TUTOR.give('book');nudge('bookb');/* the second one: the book opens on whoever isn't with her, and shows how to switch */two=TUTOR.tale.second();if(two&&!with_&&!quiet)fresh=sv.bound.find(q=>q!==k)}
  if(with_||quiet){keep();paintBook();if(!quiet)two?say('Your familiars are in your book. You can switch them any time.',6):say(d.k.n+' is waiting for you at home.')}else{summon(k,d);/* on the road she has something to think about that */if(!TUTOR.on)say(d.k.n+' is your familiar now! '+PERK[k].d+'.',3.2)}}
function gone(d){d.stun=false;d.bye=d.offer=0;d.dead=7;d.g.visible=false;if(d.mind)WILD.gone(d)}
function stunned(){if(vowing()||TUTOR.mute)return null;let b=null,bd=8;for(const d of demons)if((d.stun||d.offer)&&!d.bye&&!d.odd&&!(d.cry>0)&&!HUG.with(d)){const q=dist2(d.g.position,P.position);if(q<bd){bd=q;b=d}}return b}
function summon(kind,at){
  HUG.stop();if(pet){pet.g.visible=false;puff(pet.g.position.x,pet.g.position.z,0,0)}
  sv.active=kind;pet=null;if(SHADE.meet(kind)){if(room)settle();keep();paintBook();return}
  if(kind&&!SHADE.calls){SND.play('summon');SND.play(kind+'.calm',{at:.8,gap:0,v:.9})}else if(!kind)SND.play('dismiss');
  if(kind){pet=pets[kind]||(pets[kind]=Object.assign(body(kind),{kind,k:KINDS[kind]}));pet.grow=0;pet.g.scale.setScalar(.05);pet.g.visible=true;
    pet.cd=1;pet.mode='follow';pet.t=0;pet.sq=0;pet.yaw=yaw;BESIDE.put(pet);if(at){const p=at.g.position;pet.g.position.set(p.x,p.y,p.z);pet.yaw=Math.atan2(P.position.x-p.x,P.position.z-p.z);pet.by.rest=false}
    if(!SHADE.calls)for(let i=0;i<9;i++){const a=i*.698,q=pet.k.r*.9;puff(pet.g.position.x+Math.sin(a)*q,pet.g.position.z+Math.cos(a)*q,Math.sin(a)*1.5,Math.cos(a)*1.5)}}
  if(room)settle();keep();paintBook()}
function rest(){pet.cd=PERK[pet.kind].cd*T.ccd}
/* called when a hit is about to land: true if the companion takes it */
function guard(){
  if(!pet||pet.kind!=='brute'||pet.cd>0)return false;
  const e=nearest(20),a=e?Math.atan2(e.g.position.x-P.position.x,e.g.position.z-P.position.z):yaw;
  BESIDE.leap(pet,a,1.05);pet.yaw=a;pet.mode='hold';pet.t=.6;rest();me.inv=.5;SND.play('ward.hit',{r:.72});SND.play('brute.hurt',{v:.7,at:.06});
  float(P.position.x+Math.sin(a)*1.05,P.position.z+Math.cos(a)*1.05,2.2,'Guarded!','#7fd4ff');return true}
function petStep(dt){
  if(!pet)return;
  const p=pet.g.position;pet.cd=Math.max(0,pet.cd-dt);pet.t-=dt;if(pet.mind)WILD.undress(pet);if(pet.grow<1){pet.grow=Math.min(1,pet.grow+dt/.3);const u=pet.grow-1;pet.g.scale.setScalar(Math.max(.05,1+2.5*u*u*u+1.5*u*u))}
  /* hugging her */
  if(HUG.with(pet)){HUG.hop(pet,dt);pet.sq*=Math.exp(-16*dt);pet.g.rotation.y=pet.yaw=turn(pet.yaw,Math.atan2(P.position.x-p.x,P.position.z-p.z),1-Math.exp(-13*dt));const w=Math.sin(now2*3)*.02;pet.b.scale.set(1-w*.5,1+w,1-w*.5);pet.b.rotation.x=0;art.act(pet,dt,now2,{calm:!pet.mind.mood,wind:pet.mind.mood==='wind'?1:0});WILD.dress(pet,dt);return}
  const t=target&&target.mad&&!me.down&&dist2(target.g.position,P.position)<RANGE?target:null;
  let run=0,sq=0;
  if(pet.mode==='follow'){
    run=BESIDE.step(pet,dt);
    /* locked on: keep eyes on that devil, even while moving. At home it watches her */
    if(target)pet.yaw=turn(pet.yaw,Math.atan2(target.g.position.x-p.x,target.g.position.z-p.z),1-Math.exp(-12*dt));
    else if(run>.7)pet.yaw=turn(pet.yaw,Math.atan2(pet.by.x,pet.by.z),1-Math.exp(-9*dt));
    else if(room&&pet.by.rest)pet.yaw=turn(pet.yaw,Math.atan2(P.position.x-p.x,P.position.z-p.z),1-Math.exp(-5*dt));
    else if(pet.by.rest)pet.yaw=turn(pet.yaw,yaw,1-Math.exp(-4*dt));
    /* Lightning waits until the devil starts something, and stops it */
    if(t&&pet.cd<=0&&pet.kind!=='brute'&&pet.kind!=='knife'&&pet.kind!=='cherub'&&(pet.kind!=='dark'||me.hp<70)&&(pet.kind!=='storm'||t.wind)){pet.mode='wind';pet.t=pet.kind==='storm'?.34:.5;pet.foe=t}
  }else if(pet.mode==='hold'&&BESIDE.leaping(pet)){sq=pet.sq=-.35;
  }else if(pet.mode==='hold'){sq=pet.t>.3?1:0;const y=BESIDE.floor(p.x,p.z);if(p.y>y+.01)p.y=Math.max(y,p.y-4*dt);if(pet.t<=0)pet.mode='follow'}
  else{const e=pet.foe,x=e.g.position.x-p.x,z=e.g.position.z-p.z,q=Math.hypot(x,z);
    if(e.dead||e.stun||!e.mad)pet.mode='follow';
    else{pet.yaw=Math.atan2(x,z);
      if(pet.mode==='wind'){sq=1;if(pet.t<=0){if(pet.kind==='knife'){show('cut','c',e.g.position.x,e.g.position.z,0,e.r+.5,e.r+.5,.08);hits[hits.length-1].o.children[1].scale.setScalar(e.k.h/1.75);harm(e,10);rest();pet.mode='hold';pet.t=.25}
        else if(pet.kind==='storm'){const c=e.g.position;show('storm','c',c.x,c.z,0,e.r+.7,e.r+.7,.06);art.spark(c.x,.5,c.z,0xffe25a,9,4.5,.07);harm(e,8);shock(e,1.4);rest();pet.mode='hold';pet.t=.3}
        else if(pet.kind==='hexer'||pet.kind==='fire'||pet.kind==='spider'){shoot({fire:'cburn',spider:'cweb'}[pet.kind]||'chex',e,p);rest();pet.mode='hold';pet.t=.25}else if(pet.kind==='dark'){me.mend=4;float(P.position.x,P.position.z,1.9,'+15','#cfc6ff');SND.play('dark.hug',{v:.9});SND.play('gift',{i:1,at:.15});SND.play('gift',{i:3,at:.35});rest();pet.mode='hold';pet.t=.4}else pet.mode='dash'}}
      else{run=1;const v=20*dt;if(q>e.r+Math.max(.45,pet.k.r*.9)+v){p.x+=x/q*v;p.z+=z/q*v}
        else{rest();pet.mode='hold';pet.t=.3;
          if(pet.kind==='imp'){strike('imp','c',e.g.position.x,e.g.position.z,0,e.r+.5,e.r+.5,.06,0);hits[hits.length-1].own=1;harm(e,14);for(let i=0;i<5;i++)puff(p.x,p.z,Math.sin(i*1.26)*2,Math.cos(i*1.26)*2)}
          else if(pet.kind==='snake'){show('snake','c',e.g.position.x,e.g.position.z,0,e.r+.6,e.r+.6,.06);harm(e,6);if(!e.stun){e.venom=6;float(e.g.position.x,e.g.position.z,e.k.h+.35,'Weakened','#d9f77a')}}
          else{const c=e.g.position;strike(pet.kind,'c',c.x,c.z,0,2.6,2.6,.12,0);hits[hits.length-1].own=1;for(const o of demons)if(o.mad&&!o.dead&&!o.stun&&dist2(o.g.position,c)<2.6)harm(o,24)}}}}}
  pet.sq+=(sq-pet.sq)*(1-Math.exp(-16*dt));pet.g.rotation.y=pet.yaw;
  const w=Math.sin(now2*3)*.02,dash=pet.mode==='dash';pet.b.scale.set(1+.12*pet.sq,(dash?1.08:1-.2*pet.sq)+w,dash?1.3:1+.12*pet.sq);pet.b.rotation.x=dash?.35:0;art.act(pet,dt,now2,{wind:pet.mode==='wind'?1:0,dash,calm:!target,dim:pet.cd>0?1:0});
  if(pet.mind)WILD.dress(pet,dt);
}
/* things that last a few seconds: a devil on fire, and being tucked in */
function tend(dt){MERCY.step(dt);
  for(const d of demons)if(d.burn>0){if(d.dead||d.stun||!d.mad){d.burn=0;continue}
    const p=d.g.position;d.burn-=dt;d.burnT-=dt;if(Math.random()<42*dt)art.spark(p.x+(Math.random()-.5)*d.r*1.6,.2+Math.random()*d.k.h*.7,p.z+(Math.random()-.5)*d.r*1.6,Math.random()<.4?0xffd45a:0xff7a1c,1,1.3,.075);
    if(d.burnT<=0){d.burnT+=.8;harm(d,4)}}
  for(const d of demons)if(d.venom>0){if(!d.mad){d.venom=0;continue}const p=d.g.position;d.venom-=dt;if(Math.random()<21*dt)art.spark(p.x+(Math.random()-.5)*d.r*1.6,.3+Math.random()*d.k.h*.7,p.z+(Math.random()-.5)*d.r*1.6,Math.random()<.4?0xf2ffb8:0x9be03a,1,.8,.065)}
  for(const d of demons)if(d.zap>0){d.zap-=dt;if(!d.dead&&Math.random()<30*dt){const p=d.g.position;art.spark(p.x+(Math.random()-.5)*d.r*2,.3+Math.random()*d.k.h*.8,p.z+(Math.random()-.5)*d.r*2,0xffe25a,1,1.6,.055)}}
  if(me.mend>0){me.mend=me.down?0:me.mend-dt;me.hp=Math.min(100,me.hp+3.75*dt);if(Math.random()<30*dt)art.spark(P.position.x+(Math.random()-.5)*.7,P.position.y+1.2+Math.random()*.6,P.position.z+(Math.random()-.5)*.7,Math.random()<.5?0xffeec2:0x8f89ff,1,.7,.05)}
}
/* out goes the light while The Dark attacks: it rolls out from under its blanket, and seeps away after */
function gloomStep(dt){const g=art.U.uGloom.value,d=demons.find(o=>o.kind==='dark'&&o.mad&&!o.dead&&!o.stun&&(o.wind||o.dash));
  if(d){g.x=d.g.position.x;g.y=d.g.position.z;g.z=Math.min(15,(g.w<.02?1.5:g.z)+dt*12);g.w+=(1-g.w)*(1-Math.exp(-8*dt))}else g.w=Math.max(0,g.w-dt*1.8)}
let wispN=0;
function wispStep(dt){
  for(let i=wisps.length;i--;){const w=wisps[i];w.t+=dt;if(w.t<0)continue;const p=w.o.position;
    /* they swirl up around the spot where the devil stood, wider and wider, then bend over and pour into her */
    if(w.t<.7){const u=w.t/.7,r=u*(2-u),dr=(2-2*u)/.7,a=w.a+w.t*5,S=Math.sin(a),C=Math.cos(a);p.x=w.x+S*r;p.z=w.z+C*r;w.vx=C*r*5+S*dr;w.vz=C*dr-S*r*5;w.vy=1.6*(1-u);p.y+=w.vy*dt}
    else{const dx=P.position.x-p.x,dy=.9-p.y,dz=P.position.z-p.z,q=Math.hypot(dx,dy,dz),m=w.t-.7,v=3+m*16,f=share(Math.min(1,(5+m*60)/60),dt);
      if(q<v*dt+.2){art.wispIn(w.o);wisps.splice(i,1);SND.play('wisp',{v:.9,gap:.05,i:wispN++});continue}
      w.vx+=(dx/q*v-w.vx)*f;w.vy+=(dy/q*v-w.vy)*f;w.vz+=(dz/q*v-w.vz)*f;p.x+=w.vx*dt;p.y+=w.vy*dt;p.z+=w.vz*dt}}}
/* a stunned devil slumps and waits for your choice; walk far away and it recovers */
function stunStep(d,dt){
  const p=d.g.position;d.flash=Math.max(0,d.flash-dt);for(const x of d.ms)x.emissive.setHex(d.flash>0?0xaaaaaa:x.userData.e);
  d.sq+=(1.6-d.sq)*(1-Math.exp(-8*dt));d.b.scale.set(1+.1*d.sq,1-.2*d.sq,1+.1*d.sq);d.b.rotation.x=.18;d.b.rotation.z=Math.sin(now2*4)*.08;if(d.b.position.y)d.b.position.y=Math.max(0,d.b.position.y-7*dt);art.act(d,dt,now2,{stun:true});
  if(d.cry>0){d.b.position.x=Math.sin(now2*46)*.03;cryStep(d,dt);if(!(d.cry>0))d.b.position.x=0;return}
  if(dist2(p,P.position)>LEASH&&!d.odd){if(d.mind){/* left alone, it gets up where it is, and the fear is still on it */d.home={x:p.x,z:p.z};const a=d.yaw,f=d.fear;reset(d);d.yaw=a;d.fear=f;WILD.calmed(d)}else reset(d)}}
