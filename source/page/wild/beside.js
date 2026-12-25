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
  const WIDE={imp:.55,fire:.52,hexer:.70,brute:1.05,snake:.55,spider:.66,knife:.45,dark:.64,storm:.66,boss:.72};
  const push=(p,r)=>{if(room)coven.bump(p,r,0);else solid(p,r)},floor=(x,z)=>room?coven.floor(x,z,0):art.lift(x,z);
  const T={x:0,z:0},free=(x,z,r)=>{T.x=x;T.z=z;push(T,r);return Math.hypot(T.x-x,T.z-z)<.02};
  const sight=(p,x,z)=>{const n=Math.ceil(Math.hypot(x-p.x,z-p.z)/.3);for(let i=1;i<=n;i++)if(!free(p.x+(x-p.x)*i/n,p.z+(z-p.z)*i/n,SLIM-.03))return false;return true};
  /* x, z: how fast it goes. hx to vz: where she was and how fast she really goes. The rest: where it wants to be, and how it gets there */
  const fresh=()=>({x:0,z:0,hx:P.position.x,hz:P.position.z,vx:0,vz:0,dir:yaw,rest:false,last:now2,t:0,a:0,l:0,A:0,L:0,slim:false,way:[],via:null,see:0,side:null,path:null,hid:0,lost:0,nag:0});
  /* how much of her it hides from the camera if it stands there, 0 to 1. Below 0: how much of it she hides */
  function hides(o,x,z){const r=A(x*RT.x+z*RT.z),u=x*F.x+z*F.z,lap=lim((WIDE[o.kind]+.46-r)/.4,0,1);return u<0?lap*lim(o.k.h+u*.745-.3,0,1):-lap*lim((1.9-u*.745)/o.k.h,0,1)}
  /* the others on the same floor, and how much room they take up */
  const mates=(o,f)=>{for(const d of room?guests:demons)if(d!==o&&!d.dead&&A(d.g.position.y-o.g.position.y)<1.6)f(d.g.position,d.k.r*d.g.scale.x)};

  /* ---- outside ---- */
  /* how well a spot suits it. a: which way from her, l: how far, back: the way behind her. Less is better */
  function rate(o,h,a,l,back){const p=o.g.position,f=A(wrap(a-back)),v=hides(o,S(a)*l,C(a)*l);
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
