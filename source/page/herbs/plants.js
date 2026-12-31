 /* ---------- plants that only grow in one place ----------
    witch hazel at the wood's edge by the travelling show, moss on the stones of the gorge, wild fennel along the fences of the far farm. And the ones that only open at night, by the standing stones.
    The first two come in two parts, because the bush and the stone stay when she has picked what's on them. part 0: that, part 1: what she takes */
 S.hazel=(r,f,k=1,s=5,part=1)=>{const o=A.clay(),fl=A.clay(),n=N(s*89+11),TW=[0x4a3436,0x7a5a50,0xa08068],PET=[[0xe8a41e,0xffd23e,0xfff0a0],[0xe08a1c,0xffb92e,0xffe486]],LF=[[0xb8541e,0xf0953a],[0xc8761e,0xf7bd4a],[0x8f9a3a,0xc9c95a]];const m=6;
  for(let i=0;i<m;i++){const a=i/m*TAU+n()*.7,h=.78+n()*.36,q=.10+n()*.10,l=.34+n()*.20,X=t=>Math.sin(a)*(q*t+l*t*t*.8),Z=t=>Math.cos(a)*(q*t+l*t*t*.8),b=(n()-.5)*.14,at=t=>[X(t)+Math.cos(a)*b*Math.sin(t*3.1),h*t,Z(t)-Math.sin(a)*b*Math.sin(t*3.1)];
   o.tube(4,[[...at(0),.030],[...at(.4),.022],[...at(.75),.015],[...at(1),.007]],[TW[0],TW[1],TW[1],TW[2]]);
   /* a side twig */{const p=at(.52),c=a+(i%2?.9:-.9),e=[p[0]+Math.sin(c)*.20,p[1]+.20,p[2]+Math.cos(c)*.20];o.tube(4,[[...p,.013],[(p[0]+e[0])/2,p[1]+.12,(p[2]+e[2])/2,.010],[...e,.005]],[TW[1],TW[1],TW[2]]);tuft(e,1)}
   tuft(at(.66),.9);tuft(at(1),1.1);
   for(let j=0;j<2;j++){const p=at(.30+j*.26),c=a+(j?1.5:-1.4)+n()*.5,w=LF[(i+j)%3];leaf(o,p[0],p[1],p[2],c,.17,.050,.55,w[0],w[1],0xffe0a0,.03)}}
  /* thin, crinkled ribbons, four to a flower */
  function tuft(p,k){for(let q=0;q<2;q++){const c=PET[(q+(k>1?1:0))%2],x=p[0]+(n()-.5)*.05,y=p[1]+q*.035,z=p[2]+(n()-.5)*.05,a0=n()*TAU;for(let i=0;i<4;i++){const a=a0+i*1.571,d=(t,u,w)=>[x+Math.sin(a)*t+Math.cos(a)*w,y+u,z+Math.cos(a)*t-Math.sin(a)*w],l=.105*k,F1=[d(.008,.0,-.011),d(l*.55,.050,-.014),d(l*.55,.050,.014),d(.008,.0,.011)],F2=[d(l*.55,.050,-.014),d(l,.012,-.010),d(l,.012,.010),d(l*.55,.050,.014)],C1=[H(c[0]),H(c[1]),H(c[1]),H(c[0])],C2=[H(c[1]),H(c[2]),H(c[2]),H(c[1])];
     fl.face(F1,C1,{g:.10});fl.face(F1.slice().reverse(),C1.slice().reverse(),{g:.10});fl.face(F2,C2,{g:.10});fl.face(F2.slice().reverse(),C2.slice().reverse(),{g:.10})}}}
  return S.add(part?fl:o,r,f,n()*6,0,k)};
 S.moss=(r,f,k=1,s=5,part=1)=>{const st=A.clay(),o=A.clay(),n=N(s*61+17),ST=[0x6a6480,0x8d879c,0xb3adb8],G_=[[0x2f6a3c,0x5fa03c,0xa6d050],[0x3a7a44,0x74b344,0xc0e064]];
  /* the stone */const R=.34+n()*.06,a0=n()*TAU,w=a=>1+.13*Math.sin(a*2+a0)+.08*Math.sin(a*3+a0*2);st.loft(8,[{y:0,r:R*1.08,k:a=>[w(a),0],c:ST[0]},{y:.13,r:R*1.04,k:a=>[w(a),0],c:ST[1]},{y:.25,r:R*.74,k:a=>[w(a),.03*Math.sin(a*2+a0)],c:ST[2]},{y:.29,r:0,c:ST[2]}]);
  /* the cushions on it, and one that has slipped down */
  const P=[[-.03,.21,-.02,.25],[.21,.14,.10,.17],[-.20,.14,.15,.16],[.05,.13,-.24,.17],[-.31,.02,-.12,.13],[.33,.01,-.12,.12]];P.forEach(([x,y,z,q],i)=>{const c=G_[i%2],b=n()*TAU,v=a=>1+.10*Math.sin(a*3+b);o.loft(7,[{y:y-.02,r:q*1.02,x,z,k:a=>[v(a),0],c:c[0]},{y:y+q*.34,r:q*.92,x,z,k:a=>[v(a),0],c:c[1],g:.04},{y:y+q*.66,r:q*.52,x,z,c:c[2],g:.06},{y:y+q*.76,r:0,x,z,c:c[2],g:.06}]);
   /* tiny stalks */if(i<4)for(let j=0;j<4;j++){const a=b+j*1.57+n(),d=q*(.25+n()*.4),X=x+Math.sin(a)*d,Z=z+Math.cos(a)*d,h=y+q*.52,t=.050+n()*.030,e=.012;o.tube(3,[[X,h,Z,.005],[X+Math.sin(a)*e,h+t,Z+Math.cos(a)*e,.004]],[0x8aa040,0xc8b45a]);o.loft(4,[{y:h+t-.004,r:.004,x:X+Math.sin(a)*e,z:Z+Math.cos(a)*e,c:0xc8a24a},{y:h+t+.010,r:.012,x:X+Math.sin(a)*e*1.3,z:Z+Math.cos(a)*e*1.3,c:0xe8c86a,g:.08},{y:h+t+.022,r:0,x:X+Math.sin(a)*e*1.5,z:Z+Math.cos(a)*e*1.5,c:0xffe8a0}])}});
  return S.add(part?o:st,r,f,n()*6,0,k)};
 S.fennel=(r,f,k=1,s=5)=>{const o=A.clay(),n=N(s*103+5),m=4;
  for(let i=0;i<m;i++){const a=i/m*TAU+n()*.8,h=.78+n()*.34,q=.04+n()*.05,l=.10+n()*.10,at=t=>[Math.sin(a)*(q+l*t*t),h*t,Math.cos(a)*(q+l*t*t)],e=at(1);o.tube(4,[[...at(0),.020],[...at(.5),.015],[...e,.009]],[0x4f8a48,0x7fb05a,0xa6c866]);
   /* feathery leaves: a few thin ones in a bunch */for(let j=0;j<3;j++){const p=at(.18+j*.20),c=a+j*2.3+n();for(let b=-2;b<3;b++)blade(o,p,c+b*.36,.25-.04*j-.02*A_(b),.011,1.05-.22*A_(b),0x4f8a44,0xaad468)}
   /* the umbrella */const u=.125+n()*.03,c0=n()*TAU;for(let j=0;j<7;j++){const b=c0+j/6*TAU,d=j<6?u:0,x=e[0]+Math.sin(b)*d,z=e[2]+Math.cos(b)*d,y=e[1]+(j<6?.085:.115);o.tube(3,[[...e,.005],[x,y,z,.004]],[0x9cc060,0xc8d070]);o.loft(5,[{y:y-.010,r:.010,x,z,c:0xc09a24},{y:y+.004,r:.036,x,z,c:0xe8c032,g:.08},{y:y+.026,r:.022,x,z,c:0xffe268,g:.12},{y:y+.034,r:0,x,z,c:0xfff2a0,g:.12}])}}
  return S.add(o,r,f,n()*6,0,k)};
 const A_=Math.abs,/* one thin blade that bends over a little */blade=(o,p,a,l,w,up,c0,c1)=>{const S_=Math.sin(a),C_=Math.cos(a),m=[Math.cos(up)*l*.55,Math.sin(up)*l*.55],e=[m[0]+Math.cos(up-.6)*l*.5,m[1]+Math.sin(up-.6)*l*.5],v=(d,s)=>[p[0]+S_*d[0]+C_*s,p[1]+d[1],p[2]+C_*d[0]-S_*s],a0=v([0,0],0),a1=v(m,-w),a2=v(m,w),a3=v(e,0),F_=[a0,a1,a3,a2],K_=[H(c0),H(mix(c0,c1,.6)),H(c1),H(mix(c0,c1,.6))];o.face(F_,K_,{g:.03});o.face(F_.slice().reverse(),K_.slice().reverse(),{g:.03})};
 /* open: how far it is open, 0 to 1. By day it's only a bud */
 S.moonflower=(r,f,k=1,s=5,open=1)=>{const o=A.clay(),n=N(s*47+9),g=open?.9:.06,m=3+Math.floor(n()*2);for(let i=0;i<5;i++)leaf(o,0,.01,0,i/5*TAU+n()*.5,.20+n()*.06,.060,.75,0x2c5a52,0x6aa07a,0xb4d8a8,.04);
  for(let i=0;i<m;i++){const a=i/m*TAU+n()*.8,h=.24+n()*.20,q=.05+n()*.09,x=Math.sin(a)*q*1.8,z=Math.cos(a)*q*1.8;o.tube(4,[[Math.sin(a)*.02,0,Math.cos(a)*.02,.012],[x*.5,h*.6,z*.5,.010],[x,h,z,.007]],[0x3a6a58,0x5f9676,0x8fc09a]);
   if(open){/* six petals around a warm middle */const b=n()*TAU,R=.090+n()*.018;for(let j=0;j<6;j++){const c=b+j*1.047,d=(t,y,w)=>[x+Math.sin(c)*t+Math.cos(c)*w,h+y,z+Math.cos(c)*t-Math.sin(c)*w],F_=[d(.012,.004,0),d(R*.62,.036,-.034),d(R,.022,0),d(R*.62,.036,.034)],C_=[H(0xb8a2ff),H(0xe6dcff),H(0xffffff),H(0xe6dcff)];o.face(F_,C_,{g});o.face(F_.slice().reverse(),C_.slice().reverse(),{g})}
     o.loft(6,[{y:h+.004,r:.020,x,z,c:0xffd27a,g:1},{y:h+.030,r:.016,x,z,c:0xffeeb0,g:1},{y:h+.036,r:0,x,z,c:0xffffff,g:1}])}
   else o.loft(6,[{y:h-.012,r:.008,x,z,c:0x5f9676},{y:h+.012,r:.030,x,z,c:0x8a86c0},{y:h+.050,r:.026,x,z,c:0xc4b8ec,g},{y:h+.092,r:.006,x,z,c:0xe6dcff,g},{y:h+.098,r:0,x,z,c:0xe6dcff,g}])}
  return S.add(o,r,f,n()*6,0,k)};
