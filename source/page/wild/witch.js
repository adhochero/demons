/* the witch, made the way the devils are: big framed eyes, a face for every mood, solid colors that run into each other, and points where cloth and hair end.
   Same joints as before, so everything she does still fits */
const WITCH={skin:0xf9cda6,blush:0xec7a5c,lash:0x2c1526,white:0xfffdf7,
  hair:0xcf4f2a,hairD:0x7c2a24,hairL:0xf2904a,
  coat:0x56447e,coatD:0x382a54,coatL:0x6d599b,wine:0x8a3f62,wineD:0x57264a,trim:0xf5b04c,trimD:0xc97a34,
  hat:0x4c3a72,hatD:0x33264f,hatL:0x6f5a9d,tip:0xb79be0,scarf:0xf2ae48,scarfD:0xb8662f,fold:0x9a4a28,boot:0x3b2640,bootL:0x6a4560,bag:0xb8693a,bagD:0x7a3f2a,
  iris:0x8ce59a,deep:0x1d8262};
/* x, y: the middle. a, b: half as wide, half as tall. s: which side, 1 is to the right. inn, out: how far the lid is down at the nose and at the temple, arch: how much it bows */
const eyeW=(p,l,x,y,a,b,s,C,{inn=.24,out=.29,arch=.13,rx=.62,ry=.90,pup=[.40,.44],look=[0,0],line=.115,wing=.34}={})=>{
  const yi=y-b+2*b*inn,yo=y-b+2*b*out,xi=x-s*a*1.04,xo=x+s*a*1.08,cy=(yi+yo)/2-b*arch*2;
  const lid=(q,d=0)=>{q.beginPath();q.moveTo(xi,yi+d);q.quadraticCurveTo(x,cy+d,xo,yo+d);q.lineTo(xo,y+b*1.5);q.lineTo(xi,y+b*1.5);q.closePath()},el=(q,u,v,m,n,c)=>{q.fillStyle=c;q.beginPath();q.ellipse(u,v,m,n,0,0,TAU);q.fill()};
  /* a soft line around the white, softer than theirs because her skin is light */
  p.save();lid(p,-1);p.clip();el(p,x,y,a*1.045,b*1.055,css(0x9c5a48));el(p,x,y,a*.985,b*.985,css(C.white));p.restore();
  p.save();lid(p);p.clip();p.beginPath();p.ellipse(x,y,a*.985,b*.985,0,0,TAU);p.clip();p.lineWidth=b*.36;p.strokeStyle=css(0x9a6a88,.42);p.beginPath();p.moveTo(xi,yi);p.quadraticCurveTo(x,cy,xo,yo);p.stroke();p.restore();
  l.save();lid(l);l.clip();l.beginPath();l.ellipse(x,y,a*.97,b*.965,0,0,TAU);l.clip();const ex=x+look[0]*a,ey=y+look[1]*b,U=a*rx,V_=b*ry;el(l,ex,ey,U*1.07,V_*1.05,css(C.lash));el(l,ex,ey,U,V_,fade(l,ex,ey-V_,ex,ey+V_,[0,C.deep,1],[.36,C.deep,1],[.86,C.iris,1],[1,C.iris,1]));
  el(l,ex,ey-V_*.02,U*pup[0],V_*pup[1],css(C.lash));el(l,ex-U*.36,ey-V_*.30,U*.27,V_*.22,'#fff');el(l,ex+U*.34,ey+V_*.46,U*.17,V_*.12,css(0xffffff,.85));l.restore();
  /* the lid: one clean line that starts where it meets the eye, gets heavier toward the outside and ends in a short flick */
  const on=[];for(let i=0;i<=40;i++){const t=i/40,u=1-t,X=u*u*xi+2*u*t*x+t*t*xo,Y=u*u*yi+2*u*t*cy+t*t*yo;if(((X-x)/a)**2+((Y-y)/b)**2<=1.03)on.push([X,Y])}
  const n=on.length-1,e=on[n],q=[0,.2,.42,.64,.86,1].map(k=>on[Math.round(k*n)]);swash(p,[...q,[e[0]+s*a*wing*.42,e[1]+b*.02],[e[0]+s*a*wing*.86,e[1]-b*wing*.16]],t=>b*line*(t<.70?lerp(.42,1.12,smooth(0,.55,t)):lerp(1.12,.08,smooth(.72,1,t))),css(C.lash))};
/* how far her head leans back, so her face and not her hat looks into the camera. Turned away from it she holds her head straight, so her hat stands up (pose) */
const LEAN=.17;
function witch(){
  const C=WITCH,w={tris:0},K=300,FACES=5,W=.64,TOP=.470,LOW=-.055;
  /* the sheet: five faces, the front of the coat, and a strip of gold edge */
  const map=fineSheet((p,l)=>{
    const sx=128/(W*K),sy=96/((TOP-LOW)*K);
    for(let m=0;m<FACES;m++){const ox=m%4*128,oy=(m>>2)*101;for(const q of[p,l]){q.save();q.beginPath();q.rect(ox,oy,128,101);q.clip();q.translate(ox+64,oy+.5+TOP*K*sy);q.scale(sx,sy)}
      p.fillStyle=css(C.skin);p.fillRect(-120,-170,240,190);
      /* the hat keeps the sun off her forehead */
      p.fillStyle=fade(p,0,-138,0,-84,[0,0xa8503f,.80],[1,0xd87a55,0]);p.fillRect(-120,-170,240,100);
      p.fillStyle=fade(p,0,-6,0,8,[0,0xd98a66,0],[1,0xd98a66,.55]);p.fillRect(-120,-6,240,30);
      const X=40.5,Y=-60,a=24.5,b=24,red=m===4?.62:.40;
      for(const s of SD){p.fillStyle=css(C.blush,red);p.beginPath();p.ellipse(s*60,-32,12.5,6,s*-.10,0,TAU);p.fill();
        for(const[u,v]of[[54,-35.5],[60.5,-32],[66,-36]]){p.fillStyle=css(0xc8683f,.55);p.beginPath();p.arc(s*u,v,1.05,0,TAU);p.fill()}}
      for(const s of SD){const x=s*X;
        if(m===1)shutP(p,x,Y+3,a*.98,b*.86,s,C.lash);
        else if(m===4)shutP(p,x,Y+4,a*.98,b*1.15,s,C.lash,1);
        else if(m===3){eyeW(p,l,x,Y,a,b,s,C,{inn:.02,out:.54,arch:.08,pup:[.34,.40],look:[0,.05]});dropP(p,x+s*21,Y+25,3.2)}
        else if(m===2)eyeW(p,l,x,Y,a,b,s,C,{inn:.50,out:.20,arch:.03,rx:.56,pup:[.34,.40]});
        else eyeW(p,l,x,Y,a,b,s,C,{inn:.11,out:.32,arch:.205})}
      /* a hint of a nose, and what her mouth says about it all */
      p.fillStyle=css(0xe08f66,.85);p.beginPath();p.ellipse(0,-42,2.3,1.5,0,0,TAU);p.fill();
      const ink=0x7c2a34;
      if(m===2)lineP(p,[[-8,-24],[0,-26.2],[8.5,-23.6]],2.4,ink);
      else if(m===3)lineP(p,[[-9.5,-21.5],[-4.6,-26.4],[.5,-22.8],[5.6,-26.6],[10.5,-22]],2.1,ink);
      else if(m===4){p.fillStyle=css(ink);p.beginPath();p.moveTo(-12,-32);p.quadraticCurveTo(0,-28,12,-32);p.quadraticCurveTo(9.5,-15.5,0,-15);p.quadraticCurveTo(-9.5,-15.5,-12,-32);p.fill();p.fillStyle=css(0xf07f7a);p.beginPath();p.ellipse(0,-18.4,5.8,3,0,0,TAU);p.fill()}
      else lineP(p,[[-9.5,-28],[-4.2,-23.6],[3.2,-23.8],[10.5,-29.6]],2.4,ink);
      for(const q of[p,l])q.restore()}
    /* the coat, unrolled: open in front, gold along the edges. 0 is the middle of the front */
    p.save();p.beginPath();p.rect(130,103,382,99);p.clip();p.translate(320,103);
    p.fillStyle=fade(p,0,0,0,98,[0,C.wine,1],[1,C.wineD,1]);p.beginPath();p.moveTo(-9,0);p.lineTo(9,0);p.quadraticCurveTo(14,52,33,99);p.lineTo(-33,99);p.quadraticCurveTo(-14,52,-9,0);p.fill();
    for(const s of SD){swash(p,[[s*9,-2],[s*14,46],[s*34,101]],()=>2.1,css(C.trim));p.fillStyle=css(C.trim);if(s>0)p.fillRect(33,89.5,170,9);else p.fillRect(-203,89.5,170,9)}
    p.restore();
    /* the scarf, unrolled: folds that run into the knot */
    p.save();p.beginPath();p.rect(0,239,480,16.5);p.clip();const kx=283,ky=246.5;
    for(const[x,y,w,bow]of[[70,241.5,1.15,-1],[110,247.5,1.35,2.6],[60,253,1.2,3.2],[196,243.2,.8,-.6],[196,251.4,.9,2.4],[420,242.5,1.1,-1],[400,249.5,1.2,2.2]])swash(p,[[kx+(x<kx?-9:9),ky+(y-ky)*.25],[(kx*1.4+x*.6)/2,(ky+y)/2+bow*.5],[(kx*.5+x*1.5)/2,y+bow*.4],[x,y]],t=>w*(1-.75*t),css(C.fold,.62));
    p.restore();
    /* gold edge for the hat and the cape */
    p.fillStyle=css(C.trim);p.fillRect(0,226,486,8);p.fillStyle=css(C.hatD);p.fillRect(0,234,486,4)});
  const skin=paint({...SOFT,velvet:1,fear:1,px:2.2,map,light:0xfff2d8,lining:[0,0,0,0],lift:1.35}),M=o=>{w.tris+=o.tris;return mesh(o,skin)};w.skin=skin;
  const uv=(o,f)=>{for(let i=0;i<o.g.length;i++){const[a,b]=f(o.u[i*2],o.u[i*2+1]);o.u[i*2]=a;o.u[i*2+1]=b}return o},EDGE_=237.5/512,IN_=205/512;
  /* ---- head ---- */
  const HR=[{y:-.006,r:.130,rz:.128,z:.098},{y:.040,r:.232,rz:.226,z:.060},{y:.125,r:.302,rz:.276,z:.030},{y:.265,r:.313,rz:.292,z:.010},{y:.420,r:.232,rz:.222,z:-.008}];
  w.faces=[...Array(FACES)].map((_,m)=>{const o=shell(16,HR.map(q=>({...q,v:(TOP-q.y)/(TOP-LOW),c:0xffffff})),4,12,[0,.5/512,1,96.5/512]);for(let i=0;i<o.g.length;i++){o.u[i*2]=(m%4*128+.7+clamp(.5+o.p[i*3]/W)*126.6)/512;o.u[i*2+1]+=(m>>2)*101/512}const n=w.tris,q=M(o);if(m)w.tris=n;q.visible=!m;return q});
  /* hair: a fringe in uneven points, a long lock on each side of her face, and the rest down her back */
  const R0=[.262,.440],R1=[.334,.372],R2=[.345,.360],B0=[.225,.330],B2=[.328,.232];  // B: lower at the back, so it stays under the hat when that tips back in a hug
  const fr=[[-49,[R0,R1,[.352,.262,-3]]],[-37,[R0,R1,[.346,.338,2]]],[-24,[R0,R1,[.345,.292,7]]],[-14,[R0,R1,[.340,.345,8]]],[-2,[R0,R1,[.342,.232,9]]],[13,[R0,R1,[.340,.340,8]]],[25,[R0,R1,[.345,.300,8]]],[38,[R0,R1,[.347,.340,4]]],[49,[R0,R1,[.353,.255,3]]]];
  const side=[[59,[R0,R2,[.358,.215],[.352,.105]]],
    [71,[R0,R2,[.374,.170],[.394,.010],[.356,-.190,-5]]],[85,[R0,R2,[.376,.180],[.402,.030]]],[104,[[.250,.395],[.340,.305],[.380,.170],[.436,.000],[.530,-.150]]],[122,[B0,B2,[.378,.170],[.424,-.010]]],[141,[B0,B2,[.376,.170],[.438,-.030],[.520,-.200]]],[160,[B0,B2,[.374,.170],[.420,-.025]]],[180,[B0,B2,[.374,.170],[.440,-.045],[.505,-.235]]]];
  const col=(a,q,m=1)=>q.map(([r,y,da=0])=>{const t=(a+da*m)*Math.PI/180;return[Math.sin(t)*r,y,Math.cos(t)*r*.94-.012,...EMPTY,0]});
  const hair=quilt([...side.slice(0,-1).reverse().map(([a,q])=>col(-a,q,-1)),...fr.map(([a,q])=>col(a,q)),...side.map(([a,q])=>col(a,q))],C.hair);
  for(let i=0;i<hair.g.length;i++){const y=hair.p[i*3+1],t=mixc(mixc(C.hairL,C.hair,smooth(-.20,.10,y)),C.hairD,smooth(.27,.42,y)*.70);for(let j=0;j<3;j++)hair.t[i*3+j]=t[j]}
  /* ---- hat: the brim lifts in front so you see her face, droops at the sides, and the top curls over like a horn ---- */
  const brim=a=>{const c=Math.cos(a),s=Math.sin(a),f=Math.max(0,c),b=Math.max(0,-c);return[lerp(1,.80,f)*(1+.05*b),.150*Math.pow(f,1.3)-.115*s*s-.035*b+.012*Math.sin(a*3+1)]},half=a=>{const q=brim(a);return[lerp(1,q[0],.45),q[1]*.42]};
  const BR=uv(clay().loft(14,[{y:-.055,r:.625,k:brim,v:EDGE_,c:C.hat},{y:.010,r:.460,k:half,v:IN_,c:C.hatL},{y:.075,r:.325,v:IN_,c:C.hatD}],{wrap:true,turn:Math.PI}),(a,b)=>[a*.94,b]);
  const crown=blank(clay().loft(8,[{y:.13,r:.318,c:C.hatD},{y:.29,r:.250,z:-.015,x:.01,c:C.hat},{y:.45,r:.170,z:-.04,x:.02,c:C.hat}])),band=blank(clay().loft(8,[{y:.056,r:.360,c:C.trimD},{y:.176,r:.316,c:C.trim}]));
  const top=blank(clay().loft(6,[{y:-.080,r:.196,z:.004,c:C.hat},{y:.004,r:.180,c:C.hat},{y:.125,r:.130,x:-.060,z:-.015,tz:.55,c:C.hat},{y:.196,r:.092,x:-.215,z:-.035,tz:1.15,c:C.hatL},{y:.150,r:.062,x:-.385,z:-.050,tz:1.95,c:C.hatL},{y:.010,r:.035,x:-.478,z:-.055,tz:2.75,c:C.tip},{y:-.105,r:0,x:-.452,z:-.05,c:C.tip}]));
  w.tip=group(.02,.445,-.04,M(top));w.hat=group(0,.345,-.02,M(join(BR,crown,band)),w.tip);w.hat.rotation.set(-.20,0,.09);
  const neck=blank(clay().loft(6,[{y:-.075,r:.084,z:.010,c:0xe3a27c},{y:.030,r:.094,z:.020,c:0xe3a27c}]));
  /* her head sits a little back, the way theirs do, so you see her face from above */
  const nod=group(0,0,0,...w.faces,M(join(blank(hair),neck)),w.hat);nod.rotation.x=-LEAN;w.head=group(0,.98,0,nod);
  /* see: 1 when she looks at the camera, -1 when she looks away from it. keep: 1 holds the lean, for a hug */
  w.lean=(see,keep)=>{nod.rotation.x=-LEAN*Math.max(keep,smooth(-.25,.5,see))};
  /* ---- body ---- */
  const hem=(a,i)=>i%2?[1.05,-.040]:[.97,.030];
  const coat=uv(clay().loft(10,[{y:.212,r:.392,rz:.340,k:hem,v:1,c:C.coatD},{y:.370,r:.332,rz:.284,v:.72,c:C.coat},{y:.800,r:.190,rz:.170,v:0,c:C.coatL}],{wrap:true,turn:Math.PI}),(a,b)=>[(130+a*380)/512,(103.5+b*97)/512]);
  const rag=(a,i)=>i%2?[1.10,-.070]:[.90,.045];
  const cape=uv(clay().loft(12,[{y:.745,r:.355,rz:.310,k:rag,v:EDGE_,c:C.wineD},{y:.835,r:.292,rz:.258,k:(a,i)=>i%2?1.03:.97,v:IN_,c:C.wine},{y:.900,r:.205,rz:.190,v:IN_,c:C.wine}],{wrap:true,turn:Math.PI}),(a,b)=>[a*.94,b]);
  /* the scarf, wrapped twice, with both ends hanging down on one side */
  const wr=(u,q,d,dip=0)=>a=>[1+Math.sin(a*2+u)*.05,Math.sin(a+q)*d-dip*Math.pow(Math.max(0,Math.cos(a)),1.5)],V0=239.6/512,V1=255/512,vv=k=>lerp(V1,V0,k);
  const scarf=uv(clay().loft(8,[{y:.842,r:.222,rz:.210,k:wr(1,2.2,.010),v:vv(0),c:C.scarfD},{y:.884,r:.300,rz:.284,k:wr(1,2.2,.012),v:vv(.36),c:C.scarf},{y:.936,r:.284,rz:.268,k:wr(2.0,.4,.014,.026),v:vv(.72),c:C.scarf},{y:.984,r:.222,rz:.210,k:wr(2.4,.4,.012,.042),v:vv(1),c:C.scarf},{y:.930,r:.100,rz:.095,v:vv(1),c:C.scarfD}],{wrap:true,turn:Math.PI}),(a,b)=>[a*.9375,b]),kn=clay();
  /* the knot, and both ends below it, cut at a slant */
  kn.loft(4,[{y:.836,r:0,x:.158,z:.268,c:C.scarfD},{y:.868,r:.058,rz:.044,x:.160,z:.280,c:C.scarf},{y:.912,r:.050,rz:.040,x:.150,z:.276,c:C.scarf},{y:.944,r:0,x:.140,z:.262,c:C.scarf}],{turn:.3});
  for(const[x1,y1,w0,w1,z]of[[.228,.640,.030,.052,.0],[.108,.700,.026,.042,-.008]]){const x0=.158,m=(x0+x1)/2,ym=(.860+y1)/2+.02;kn.face([[x0-w0,.862,.296+z],[m-w0*1.15,ym,.340+z],[m+w0*1.15,ym+.012,.336+z],[x0+w0,.866,.290+z]],C.scarf).face([[m-w0*1.15,ym,.340+z],[x1-w1,y1+.045,.374+z],[x1+w1*.7,y1-.020,.374+z],[m+w0*1.15,ym+.012,.336+z]],[hex(C.scarf),hex(C.scarfD),hex(C.scarfD),hex(C.scarf)])}
  scarf.add(blank(kn),ID);
  const bag=clay().loft(5,[{y:.29,r:.058,rz:.115,x:-.340,z:.05,c:C.bagD},{y:.48,r:.092,rz:.160,x:-.325,z:.05,c:C.bag},{y:.48,r:.102,rz:.170,x:-.325,z:.05,cut:1,c:0xd8894c},{y:.60,r:0,rz:0,x:-.270,z:.05,c:C.bag}]);
  {const at=(a,y)=>{const t=clamp((y-.37)/.43),rx=lerp(.332,.190,t)*1.07,rz=lerp(.284,.170,t)*1.09;return[Math.sin(a)*rx,y,Math.cos(a)*rz]};
    for(const q of[[-1.25,.56,-.62,.66,.02,.77],[-1.9,.56,-2.55,.66,-3.2,.77]])for(let i=0;i<4;i+=2){const a=at(q[i],q[i+1]),b=at(q[i+2],q[i+3]),h=.024;bag.face([[a[0],a[1]-h,a[2]],[b[0],b[1]-h,b[2]],[b[0],b[1]+h,b[2]],[a[0],a[1]+h,a[2]]],C.bagD)}}
  /* wide sleeves that hang to a point, and small hands */
  w.arms=SD.map(s=>{const droop=(a,i)=>[1,-.075*Math.max(0,Math.sin(a)*s)+.02],o=clay().loft(5,[{y:-.575,r:0,c:C.skin},{y:-.520,r:.064,c:C.skin},{y:-.360,r:.050,c:0xe8b28c}]).loft(7,[{y:-.425,r:.158,rz:.146,k:droop,c:C.trim},{y:-.382,r:.150,rz:.139,k:droop,c:C.trim},{y:-.382,r:.150,rz:.139,k:droop,cut:1,c:C.coatD},{y:-.190,r:.104,rz:.098,c:C.coat},{y:.030,r:.066,c:C.coatL}]);const g=group(s*.135,.875,0,M(blank(o)));g.rotation.z=s*.56;return g});
  /* boots with a turned-up toe */
  w.legs=SD.map(s=>group(s*.138,.30,0,M(blank(clay().tube(5,[[0,-.100,-.005,.098],[0,-.225,.005,.094],[0,-.262,.095,.070],[0,-.212,.205,0]],[C.bootL,C.boot,C.boot,C.bootL],{up:[1,0,0]})))));
  w.up=group(0,0,0,M(join(coat,cape,scarf,blank(bag))),...w.arms,w.head);w.root=group(0,0,0,w.up,...w.legs);
  /* ---- faces: calm, blink, set on something, hurt, happy ---- */
  const NAMES={calm:0,blink:1,focus:2,hurt:3,happy:4};let next=2,shut=0;w.mood='calm';w.show=m=>w.faces.forEach((f,i)=>f.visible=i===(NAMES[m]===undefined?0:NAMES[m]));
  w.blink=dt=>{next-=dt;if(next<0){shut=.13;next=1.6+Math.random()*3.4}shut-=dt;w.show(shut>0&&w.mood!=='happy'?'blink':w.mood)};
  return w}
