/* ---------- the map: ink on parchment, drawn once from the world's own rivers, roads and shore ---------- */
const CHART=(()=>{
  const D=/*DATA*/null,WOOD=/*WOOD*/'',W=400,H=496,TAU=6.2832,INKC='#43283f',WASH='#5c86bb';
  /* a place in the world (right, up the screen) to a place on the sheet */
  const X=r=>14+(r+236)*.788,Y=f=>18+(350-f)*.866,XY=p=>[X(p[0]),Y(p[1])];
  let I,seed=1;const rn=()=>(seed=seed*48271%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*rn();
  /* a smooth line through points */
  const curve=(q,st=4)=>{const o=[];for(let i=0;i<q.length-1;i++){const a=q[i?i-1:0],b=q[i],c=q[i+1],d=q[Math.min(q.length-1,i+2)],n=Math.max(1,Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])/st));for(let k=0;k<n;k++){const t=k/n;o.push(b.map((_,j)=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t)))}}o.push(q[q.length-1]);return o};
  const poly=q=>{I.beginPath();for(const[a,b]of q)I.lineTo(a,b);I.closePath()};
  /* takes away the ink that lies behind something */
  const clear=()=>{I.globalCompositeOperation='destination-out';I.globalAlpha=1;I.fill();I.globalCompositeOperation='source-over'};
  /* a pen line: it swells, thins out at the ends and is never quite straight */
  function pen(p,w=1,t0=.3,t1=.4,wob=.28){
    const q=[];for(let i=0;i<p.length-1;i++){const[a,b]=p[i],[c,d]=p[i+1],n=Math.max(1,Math.ceil(Math.hypot(c-a,d-b)/2.4));for(let k=0;k<n;k++)q.push([a+(c-a)*k/n,b+(d-b)*k/n])}q.push(p[p.length-1]);
    const n=q.length,u=rr(0,9),v=rr(0,9),A=[],B=[];if(n<2)return;
    q.forEach(([x,y],i)=>{const a=q[i?i-1:0],b=q[Math.min(n-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l,t=i/(n-1),o=n>3?wob*(Math.sin(i*.55+u)+.6*Math.sin(i*1.3+v)):0,h=w/2*(.82+.24*Math.sin(i*.8+v))*Math.min(1,.3+t/t0*.7,.3+(1-t)/t1*.7);A.push([x+nx*(o+h),y+ny*(o+h)]);B.push([x+nx*(o-h),y+ny*(o-h)])});
    poly(A.concat(B.reverse()));I.fill()}
  const dot=(x,y,r)=>{I.beginPath();I.arc(x,y,r,0,TAU);I.fill()};

  /* ---- things to draw. x, y is where they stand ---- */
  function tree(x,y,s){const n=3+(rn()*2|0),ph=rr(0,3),cy=y-s*.62,L=[];for(let i=0;i<26;i++){const a=i/26*TAU,r=s*.43*(.78+.30*Math.abs(Math.sin(a*n/2+ph)));L.push([x+Math.cos(a)*r,cy+Math.sin(a)*r*.92])}
    poly(L);clear();L.push(L[0],L[1]);pen(L,.85,.05,.05,.12);pen([[x-.4,cy+s*.34],[x-.5,y]],.8);pen([[x+.7,cy+s*.32],[x+.6,y+.3]],.9);
    pen([[x+s*.10,cy+s*.24],[x+s*.27,cy+s*.10],[x+s*.31,cy-s*.08]],.7);if(s>8)pen([[x-s*.02,cy+s*.10],[x+s*.12,cy+s*.02],[x+s*.15,cy-s*.12]],.55)}
  function fir(x,y,s){const h=s*1.2,w=s*.36;poly([[x,y-h],[x+w,y-1],[x-w,y-1]]);clear();const l=[],r=[];for(let k=0;k<3;k++){const a=y-h+h*(.06+k*.29),b=y-h+h*(.36+k*.29),q=w*(.42+k*.29);l.push([x-q*.32,a],[x-q,b]);r.push([x+q*.32,a],[x+q,b])}
    pen([[x,y-h],...l.slice(1)],.8,.1,.1,.1);pen([[x,y-h],...r.slice(1)],1,.1,.1,.1);pen([[x-w,y-h*.05],[x+w,y-h*.05]],.7);pen([[x,y-1],[x,y+1.6]],1.1);for(let k=0;k<3;k++){const b=y-h*(.60-k*.24),q=w*(.32+k*.24);pen([[x+q*.1,b-1.4],[x+q*.75,b+.6]],.6)}}
  /* a mountain: two slopes, a crooked ridge, and shade on the right of it */
  function peak(x,y,w,h){const tx=x+rr(-.06,.10)*w,ty=y-h,L=x-w*.52,Rr=x+w*.52,ku=rr(.25,.42),kd=rr(.55,.72),a=curve([[L,y],[L+(tx-L)*ku,y-h*.30+rr(-.8,.8)],[L+(tx-L)*kd,y-h*.62+rr(-.8,.8)],[tx-w*.05,ty+h*.10],[tx,ty]],2),b=curve([[tx,ty],[tx+(Rr-tx)*.16,ty+h*.22],[tx+(Rr-tx)*.38,ty+h*.44+rr(-.8,.8)],[tx+(Rr-tx)*.66,ty+h*.76],[Rr,y]],2);
    poly(a.concat(b));clear();pen(a,1.05,.5,.05,.2);pen(b,1.4,.05,.45,.2);
    const at=t=>[tx+w*(.05*Math.sin(t*9+x)+.02*t),ty+h*t];pen(curve([at(0),at(.2),at(.4),at(.62)],1.5),.85,.1,.6,.1);
    const n=w>19?6:4;for(let i=0;i<n;i++){const t=.14+i*.62/n,[p,q]=at(Math.min(.62,t)),e=(Rr-tx)*(t*.96);pen([[p+e*.18,q+h*.03],[p+e*.42,q+h*(.10+.10*t)],[p+e*.60,q+h*(.22+.12*t)]],.72,.15,.6,.05)}}
  /* a house seen from the corner. f: 1 the roof runs off to the right, -1 to the left */
  function hut(x,y,s,f=1,o={}){const P=(a,b)=>[x+a*f*s,y-b*s],hw=o.wall||.34,top=o.top||.86,A=P(-.52,.07),B=P(-.06,0),A1=P(-.52,.07+hw),B1=P(-.06,hw),C=P(-.30,top),D=P(.52,.09),D1=P(.52,.09+hw),E=P(.26,top+.05),Bo=P(-.02,hw-.05),Do=P(.58,hw+.02),Ao=P(-.59,.02+hw);
    poly([A,B,D,D1,E,C,A1]);clear();if(!o.dry){G.globalAlpha=.34;G.fillStyle=o.roof||'#7a5c9c';G.beginPath();for(const q of[C,E,Do,Bo])G.lineTo(...q);G.closePath();G.fill()}
    pen([A1,A,B,D,D1],.9,.05,.05,.12);pen([B1,B],.85,.1,.1,.1);pen([Ao,C,Bo],1.15,.05,.05,.12);pen([C,E,Do,Bo],1.05,.05,.05,.12);
    for(let i=1;i<4;i++){const t=i/4;pen([[C[0]+(E[0]-C[0])*t,C[1]+(E[1]-C[1])*t+s*.03],[Bo[0]+(Do[0]-Bo[0])*t,Bo[1]+(Do[1]-Bo[1])*t-s*.02]],.5,.2,.5,.1)}
    pen([P(-.35,.05),P(-.35,.24),P(-.23,.23),P(-.23,.03)],.75,.05,.05,.05);if(s>12)pen([P(.16,.12+.05),P(.16,.27),P(.30,.28),P(.30,.13+.05),P(.16,.17)],.6,.05,.05,.05);
    if(o.chim!==0){const c=P(.10,top-.02);poly([[c[0]-s*.05,c[1]-s*.17],[c[0]+s*.06,c[1]-s*.17],[c[0]+s*.06,c[1]+s*.03],[c[0]-s*.05,c[1]+s*.03]]);clear();pen([[c[0]-s*.05,c[1]+s*.03],[c[0]-s*.05,c[1]-s*.17],[c[0]+s*.06,c[1]-s*.17],[c[0]+s*.06,c[1]+s*.05]],.8,.05,.05,.05)}
    return P}
  const smoke=(x,y,s)=>pen(curve([[x,y],[x+s*.12,y-s*.22],[x-s*.10,y-s*.42],[x+s*.16,y-s*.66],[x+s*.42,y-s*.72]],1.5),.7,.4,.5,.05);
  const grass=(x,y)=>{for(const[a,h]of[[-1.7,2.4],[0,3.4],[1.7,2.6]])pen([[x+a*.4,y],[x+a,y-h]],.6,.1,.6,.05)};
  const reeds=(x,y,s=1)=>{for(const[a,h]of[[-2.6,6],[-.6,8.4],[1.3,6.8],[3,5]]){pen([[x+a*.5*s,y],[x+a*s,y-h*s]],.65,.1,.2,.1);if(h>6){I.beginPath();I.ellipse(x+a*s,y-h*s,.85*s,1.9*s,.12*a,0,TAU);I.fill()}}};
  const stone=(x,y,w,h,k=0)=>{const q=curve([[x-w*.5,y],[x-w*.46+k,y-h*.7],[x-w*.1+k,y-h],[x+w*.42+k,y-h*.78],[x+w*.5,y]],1.5);poly(q);clear();pen(q,.9,.05,.05,.1);pen([[x+w*.22+k*.7,y-h*.72],[x+w*.26,y-h*.12]],.7,.2,.4,.05)};
  const bush=(x,y,s)=>{const q=[];for(let i=0;i<=14;i++){const a=Math.PI+i/14*Math.PI,r=s*(.86+.2*Math.abs(Math.sin(i*.9)));q.push([x+Math.cos(a)*r,y+Math.sin(a)*r*.8])}poly(q);clear();pen(q,.85,.05,.05,.1);pen([[x-s,y],[x+s,y]],.6);const c=I.fillStyle;I.fillStyle='#a4345a';for(const[a,b]of[[-.45,.3],[.05,.55],[.45,.28],[-.1,.18]])dot(x+a*s,y-b*s,.95);I.fillStyle=c};
  const flower=(x,y)=>{pen([[x,y],[x+.3,y-3]],.5,.1,.1,.05);const c=I.fillStyle;I.fillStyle='#8a63a8';for(let i=0;i<4;i++){const a=i*1.571+.5;dot(x+.3+Math.cos(a)*1.1,y-4+Math.sin(a)*1.1,.72)}I.fillStyle=c};
  const sheep=(x,y,f=1)=>{const q=[];for(let i=0;i<=18;i++){const a=i/18*TAU,r=1+.13*Math.abs(Math.sin(a*3.5));q.push([x+Math.cos(a)*3.9*r,y-3.6+Math.sin(a)*2.6*r])}poly(q);clear();pen(q,.75,.02,.02,.05);for(const a of[-2,-.6,1,2.3])pen([[x+a,y-1.2],[x+a,y+.8]],.65,.1,.1,.02);I.beginPath();I.ellipse(x+f*4.4,y-4.2,1.5,1.15,f*.5,0,TAU);I.fill()};
  let G;
  const LABEL=[],name=(t,r,f,s=13,dx=0,dy=0,a=0)=>LABEL.push([t,X(r)+dx,Y(f)+dy,s,a,r,f]);

  function sheet(c,w,h){ /* the parchment: warm in the middle, browner to the edges, a few stains and two folds */
    const g=c.createRadialGradient(w*.48,h*.45,w*.12,w*.5,h*.5,h*.66);g.addColorStop(0,'#f3e2b9');g.addColorStop(.6,'#ecd6a5');g.addColorStop(1,'#d8b87d');c.fillStyle=g;c.fillRect(0,0,w,h);
    seed=77;for(let i=0;i<46;i++){const x=rr(0,w),y=rr(0,h),r=rr(12,62),q=c.createRadialGradient(x,y,0,x,y,r),d=rn()<.6;q.addColorStop(0,d?'rgba(150,104,50,.075)':'rgba(255,246,216,.13)');q.addColorStop(1,d?'rgba(150,104,50,0)':'rgba(255,246,216,0)');c.fillStyle=q;c.fillRect(x-r,y-r,r*2,r*2)}
    c.lineWidth=.5;for(let i=0;i<260;i++){const x=rr(0,w),y=rr(0,h),l=rr(3,11),a=rr(-.25,.25);c.strokeStyle=rn()<.5?'rgba(126,84,40,.10)':'rgba(255,248,222,.20)';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+l*.5,y+a*8,x+l,y+a*4);c.stroke()}
    for(const[x,y,r]of[[w*.87,h*.925,19]]){c.strokeStyle='rgba(134,84,40,.13)';for(let i=0;i<3;i++){c.lineWidth=1.6-i*.4;c.beginPath();c.ellipse(x+i*.6,y-i*.5,r-i*.7,r*.94-i*.6,.3,i*.9,i*.9+4.6);c.stroke()}}}
  function folds(c,w,h){for(const[x0,y0,x1,y1]of[[w/3,0,w/3+1,h],[w*2/3,0,w*2/3-1,h],[0,h/2,w,h/2+1]]){const v=x1-x0<9,q=v?c.createLinearGradient(x0-5,0,x0+6,0):c.createLinearGradient(0,y0-5,0,y0+6);q.addColorStop(0,'rgba(255,250,228,0)');q.addColorStop(.42,'rgba(255,250,228,.20)');q.addColorStop(.5,'rgba(120,78,40,.24)');q.addColorStop(.62,'rgba(120,78,40,.07)');q.addColorStop(1,'rgba(120,78,40,0)');c.fillStyle=q;c.fillRect(v?x0-6:0,v?0:y0-6,v?13:w,v?h:13)}}

  /* worn at the sides, with a tear or two. Top and bottom are rolled up */
  function edges(c,w,h){seed=21;const side=x=>{const q=[];let v=0;for(let y=-2;y<=h+2;y+=5){v=v*.55+rr(-1,1);const t=[.23,.61,.84].reduce((m,p,i)=>Math.max(m,(i%2===(x?1:0)?1:.35)*Math.max(0,1-Math.abs(y/h-p)*h/8)),0);q.push([x?w-3-v-t*4.5:3+v+t*4.5,y])}return q},a=side(0),b=side(1),out=()=>{c.beginPath();for(const p of a)c.lineTo(...p);for(const p of[...b].reverse())c.lineTo(...p);c.closePath()};
    c.globalCompositeOperation='destination-in';c.fillStyle='#000';out();c.fill();c.globalCompositeOperation='source-atop';for(const[l,v]of[[13,'rgba(134,84,40,.10)'],[7,'rgba(134,84,40,.14)'],[2.6,'#251b38']]){c.lineWidth=l;c.strokeStyle=v;for(const q of[a,b]){c.beginPath();for(const p of q)c.lineTo(...p);c.stroke()}}c.globalCompositeOperation='source-over'}
  function draw(cv,k,wash){ /* k: device pixels for one unit of the drawing */
    const layer=()=>{const e=document.createElement('canvas');e.width=cv.width;e.height=cv.height;const c=e.getContext('2d');c.scale(k,k);c.lineJoin=c.lineCap='round';return c};
    cv.width=Math.round(W*k);cv.height=Math.round(H*k);const C=cv.getContext('2d');C.scale(k,k);sheet(C,W,H);I=layer();G=layer();LABEL.length=0;I.fillStyle=INKC;seed=5;
    const inked=f=>{I.fillStyle=INKC;f();I.fillStyle=INKC};
    /* water: ink a little wider than the water, then take the water out. The river runs into the lake without a line between them */
    const shore=D.shore.map((f,i)=>{const q=-250+i*5;return XY([q,q>196?Math.min(f,-70-(q-196)*.3):f])}),lake=e=>{I.beginPath();shore.forEach(([x,y],i)=>I.lineTo(x,y-e*(.8+.35*Math.sin(i*1.7))));I.lineTo(W+20,H+20);I.lineTo(-20,H+20);I.closePath()},
      flow=D.river.map(q=>curve(q,2)),run=(c,e)=>{flow.forEach((q,n)=>q.forEach(([r,f,w],i)=>{c.beginPath();c.arc(X(r),Y(f),w*.93+e*(.75+.4*Math.sin(i*.31+n*3)),0,TAU);c.fill()}))},
      pool=(c,e)=>D.pond.forEach(([r,f,a,b],n)=>{c.beginPath();for(let i=0;i<22;i++){const t=i/22*TAU,q=1+.07*Math.sin(t*3+n);c.lineTo(X(r)+Math.cos(t)*(a*.9*q+e*(.8+.4*Math.sin(i+n))),Y(f)+Math.sin(t)*(b*.86*q+e*(.8+.4*Math.sin(i+n))))}c.closePath();c.fill()});
    lake(1.5);I.fill();run(I,1.15);pool(I,1.05);I.globalCompositeOperation='destination-out';lake(0);I.fill();run(I,0);pool(I,0);I.globalCompositeOperation='source-over';
    G.fillStyle=WASH;G.globalAlpha=1;G.beginPath();shore.forEach(([x,y])=>G.lineTo(x,y));G.lineTo(W+20,H+20);G.lineTo(-20,H+20);G.closePath();G.fill();run(G,0);pool(G,0);
    /* lines that follow the shore, and little waves */
    const mouths=[X(-39),X(78.5)];for(let j=1;j<4;j++){let q=[];shore.forEach(([x,y],i)=>{const gap=mouths.some(m=>Math.abs(x-m)<9)||Math.sin(i*1.9+j*2.1)>1.12-j*.28;if(gap){if(q.length>2)pen(q,.95-j*.17,.3,.3,.3);q=[]}else q.push([x,y+j*4.1+Math.sin(i*.9+j)*.4])});if(q.length>2)pen(q,.95-j*.17,.3,.3,.3)}
    for(const[x,y]of[[92,452],[122,470],[150,456],[196,474],[222,456],[256,472],[290,446],[318,468],[352,430],[366,452],[70,474],[176,440],[330,484],[140,486],[236,487]])for(const o of[0,7.5])pen(curve([[x+o,y],[x+o+2,y-1.7],[x+o+4,y-.2],[x+o+6,y-1.5]],1.2),.75,.3,.3,.03);
    flow.forEach((q,n)=>{for(let i=16;i<q.length-10;i+=24){const a=q[i],b=q[i+4];pen([[X(a[0])+rr(-1,1),Y(a[1])],[X(b[0])+rr(-1,1),Y(b[1])]],.6,.3,.5,.1)}});
    D.pond.forEach(([r,f,a])=>{const x=X(r),y=Y(f);pen([[x-a*.35,y+.5],[x+a*.3,y+.2]],.6);if(a>5)pen([[x-a*.1,y+2.4],[x+a*.45,y+2.1]],.5)});
    /* roads: short strokes of the pen */
    I.fillStyle='#8a5a43';for(const n in D.road){const q=curve(D.road[n].map(XY),1.1);let run=0,p=null,on=[],thin=n==='ruins'||n==='ring';for(const v of q){if(p){run+=Math.hypot(v[0]-p[0],v[1]-p[1]);if(run%6.4<4.1)on.push(v);else{if(on.length>1)pen(on,thin?1:1.45,.2,.2,.12);on=[]}}p=v}if(on.length>1)pen(on,thin?1:1.45,.2,.2,.12)}I.fillStyle=INKC;
    /* bridges */
    for(const n in D.cross){const[r,f,w,nx,ny]=D.cross[n],x=X(r),y=Y(f),ux=nx,uy=-ny,l=w*.93+3.2,b=2.5,P=(a,c)=>[x+ux*a-uy*c,y+uy*a+ux*c];poly([P(-l,-b),P(l,-b),P(l,b),P(-l,b)]);clear();G.globalCompositeOperation='destination-out';G.beginPath();for(const v of[P(-l,-b),P(l,-b),P(l,b),P(-l,b)])G.lineTo(...v);G.fill();G.globalCompositeOperation='source-over';for(const s of[-1,1])pen(curve([P(-l-1.4,s*(b+1)),P(-l+1,s*b),P(l-1,s*b),P(l+1.4,s*(b+1))],1.5),1.1,.1,.1,.05);for(let a=-l+1.6;a<l;a+=2)pen([P(a,-b),P(a,b)],.55,.1,.1,.02)}
    /* everything that stands up, from the back to the front */
    const T=[],put=(r,f,fn,dx=0,dy=0)=>T.push([Y(f)+dy,()=>fn(X(r)+dx,Y(f)+dy)]);
    {const top=[[-214,252],[-194,256],[-160,288],[-112,300],[-70,308],[-6,312],[44,300],[92,308],[134,304],[160,290]],side=[[176,274],[190,246],[200,214],[209,178],[207,150],[204,120],[211,92],[211,66],[204,40],[205,14],[208,-10],[209,-36],[202,-60],[199,-84]];seed=36;let run=9,p=null;
      for(const v of curve(top,2)){if(p)run+=Math.hypot(v[0]-p[0],v[1]-p[1]);p=v;if(run<21)continue;run=0;if(Math.abs(v[0]+72)<12)continue;const q=rr(.8,1.25);put(v[0],v[1],(x,y)=>peak(x,y,22*q,17*q));put(v[0]+11,v[1]+15,(x,y)=>peak(x,y,rr(23,28),rr(19,26)))}
      side.forEach(([a,b],i)=>{put(a,b,(x,y)=>peak(x,y,rr(19,23),rr(16,20)));put(a+16+(i%2)*4,b+11,(x,y)=>peak(x,y,rr(22,27),rr(20,26)))});
      /* and down the left side, one behind the other, there's only room for one row. With a pen of their own, so nothing else on the map changes */[[-213,232],[-219,209],[-217,185],[-212,160],[-217,135],[-221,111],[-219,86],[-214,61],[-215,36],[-220,11],[-221,-14],[-216,-40],[-213,-65],[-216,-88]].forEach(([a,b],i)=>put(a,b,(x,y)=>{const k=seed;seed=211+i*17;peak(x,y,rr(18,22),rr(16,21));seed=k}))}
    const wood=WOOD?Uint8Array.from(atob(WOOD),c=>c.charCodeAt(0)):[];for(let i=0;i<wood.length;i+=3){const x=wood[i]*W/255,y=wood[i+1]*2,t=wood[i+2];/* no trees in the mountains */if(x<37&&y>96)continue;T.push([y,()=>t&1?fir(x,y,7+(t>>1)%4*.7):tree(x,y,8+(t>>1)%4*.8)])}
    /* the waterfall comes down between the cliffs */
    put(-72,302,(x,y)=>{const t=y-23,b=y+9;poly([[x-5,t],[x+5,t],[x+6,b],[x-6,b]]);clear();G.globalAlpha=1;G.fillStyle=WASH;G.fillRect(x-4.5,t+1,9,b-t);pen([[x-5.2,t-1],[x-5,b-8],[x-6.4,b]],1.3,.05,.3);pen([[x+5.2,t-1],[x+5,b-8],[x+6.4,b]],1.3,.05,.3);for(const a of[-2.8,-.8,1.2,3])pen([[x+a,t+rr(1,5)],[x+a*1.05,b-rr(3,8)]],.7,.2,.4,.12);for(const[a,c,q]of[[-5.4,0,2.6],[-1.6,1.6,3],[2.6,1.2,2.8],[6,-.4,2.4]]){I.beginPath();I.arc(x+a,b+c,q,0,TAU);clear();pen(Array.from({length:9},(_,i)=>[x+a+Math.cos(Math.PI+i/8*3.4)*q,b+c+Math.sin(Math.PI+i/8*3.4)*q]),.8,.1,.1,.03)}},0,0);
    /* the gorge: steep sides where the river lies deep, and its own fall */
    put(62,52,()=>{const q=flow[0],a=q.findIndex(v=>v[0]>47&&v[1]<63),b=q.findIndex(v=>v[0]>71&&v[1]<6);for(let i=a;i<b;i+=2){const[r,f,w]=q[i],[r1,f1]=q[i+1],dx=(r1-r)*.788,dy=-(f1-f)*.866,l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,e=w*.93+.6;for(const s of[-1,1]){const h=rr(3.2,5.6)*(1-.55*(i-a)/(b-a));pen([[X(r)+nx*s*e,Y(f)+ny*s*e],[X(r)+nx*s*(e+h)+rr(-.6,.6),Y(f)+ny*s*(e+h)]],.75,.05,.7,.05)}}
      const c=q[a+1],u=q[a+4],dx=(u[0]-c[0])*.788,dy=-(u[1]-c[1])*.866,l=Math.hypot(dx,dy);for(let j=-3;j<=3;j++){const x=X(c[0])-dy/l*j*1.35,y=Y(c[1])+dx/l*j*1.35;pen([[x,y],[x+dx/l*5.4,y+dy/l*5.4]],.75,.1,.5,.05)}});
    /* the village: a handful of roofs round the square with its fountain */
    for(const[dx,dy,s,f]of[[-19,-9,14.5,1],[-4,-14,15.5,-1],[12,-10,14.5,1],[-27,3,13.5,1],[20,2,14,-1],[-15,13,14.5,1],[13,14,15,-1]])put(2,-3,(x,y)=>hut(x,y,s,f),dx,dy);
    put(2,-3,(x,y)=>{I.beginPath();I.ellipse(x,y,5,2.8,0,0,TAU);clear();G.globalAlpha=1;G.fillStyle=WASH;G.beginPath();G.ellipse(x,y,3.6,1.8,0,0,TAU);G.fill();const e=(a,b,h)=>pen(Array.from({length:17},(_,i)=>[x+Math.cos(i/16*TAU)*a,y+h+Math.sin(i/16*TAU)*b]),.8,.05,.05,.03);e(5,2.8,0);e(3.7,1.9,-.2);pen([[x,y],[x,y-5]],1);for(const s of[-1,1])pen(curve([[x,y-5.4],[x+s*1.8,y-5.8],[x+s*2.8,y-1.6]],1),.6,.1,.4,.02)},1,2);
    for(const[r,f,s,q]of[[-41,-3,12.5,1],[24,-48,12.5,-1],[47,-30,12.5,1],[-17,38,12.5,-1]])put(r,f,(x,y)=>{hut(x,y,s,q);const o=q>0?3:-13;for(let i=0;i<4;i++)pen([[x+o+i*3.2,y+4.2],[x+o+i*3.2,y+1.2]],.6,.1,.1,.02);pen([[x+o-1,y+2.8],[x+o+10.6,y+2.6]],.6)});
    /* the church, thin bell tower first, and its few graves */
    put(33,18,(x,y)=>{const P=(a,b)=>[x+a,y-b];hut(x+5,y,17,1,{chim:0,top:.80});const L=-9.2,R=-3.6;poly([P(L,-.5),P(R,-1),P(R,19),P((L+R)/2,29),P(L,19)]);clear();pen([P(L,19),P(L,-.5),P(R,-1),P(R,19)],.95,.05,.05,.08);pen([P(L-1.4,18.6),P((L+R)/2,29.5),P(R+1.4,18.6),P(L-1.4,18.6)],1.1,.03,.03,.05);G.globalAlpha=.34;G.fillStyle='#7a5c9c';G.beginPath();for(const v of[P(L-1.4,18.6),P((L+R)/2,29.5),P(R+1.4,18.6)])G.lineTo(...v);G.fill();pen([P(L,12.6),P(R,12.4)],.7,.1,.1,.03);const c=(L+R)/2;pen(curve([P(c-1.5,13.8),P(c-1,16.4),P(c,17),P(c+1,16.4),P(c+1.5,13.8)],1),.8,.1,.1,.02);dot(x+c,y-13.4,.6);pen([P(c,29.5),P(c,33.4)],.8,.1,.1,.02);pen([P(c-1.3,32),P(c+1.3,32)],.75,.1,.1,.02)});
    for(const[a,b]of[[17.6,-7],[22,-5],[19.6,-1.6]])put(33,18,(x,y)=>{const q=curve([[x-1.5,y],[x-1.5,y-2.7],[x,y-4],[x+1.5,y-2.7],[x+1.5,y]],1);poly(q);clear();pen(q,.8,.05,.05,.04)},a,b);
    /* home */
    put(-92,-88,(x,y)=>{tree(x-9,y-5,19);hut(x+3,y,23,1,{top:1.06,wall:.32});const tx=x-12.5,L=tx-4.6,R=tx+4.6;poly([[L,y+1],[R,y+1],[R+1.6,y-9],[tx,y-20.5],[L-1.6,y-9]]);clear();pen([[L,y-9],[L,y+.6],[tx,y+1.8],[R,y+.6],[R,y-9]],1,.05,.05,.08);pen(curve([[L-1.8,y-8.6],[tx-3,y-14],[tx+.6,y-21]],2),1.15,.1,.1,.05);pen(curve([[tx+.6,y-21],[tx+3.4,y-14],[R+1.8,y-8.6],[tx,y-7],[L-1.8,y-8.6]],2),1.15,.05,.05,.05);G.globalAlpha=.42;G.fillStyle='#6b4a96';G.beginPath();for(const v of[[L-1.8,y-8.6],[tx-3,y-14],[tx+.6,y-21],[tx+3.4,y-14],[R+1.8,y-8.6]])G.lineTo(...v);G.fill();pen([[tx-1.2,y-2],[tx-1.2,y-5],[tx+1.2,y-5],[tx+1.2,y-2],[tx-1.2,y-2]],.7,.05,.05,.03);smoke(x+6,y-28,13)});
    /* the mill and its wheel */
    put(-42,80,(x,y)=>{hut(x+3,y,18.5,1,{top:.92});const wx=x-8.8,wy=y-3.4,q=5.9;I.beginPath();I.arc(wx,wy,q,0,TAU);clear();for(const e of[q,q*.68])pen(Array.from({length:23},(_,i)=>[wx+Math.cos(i/22*TAU)*e,wy+Math.sin(i/22*TAU)*e]),.85,.04,.04,.05);for(let i=0;i<8;i++){const a=i/8*TAU+.2;pen([[wx+Math.cos(a)*.8,wy+Math.sin(a)*.8],[wx+Math.cos(a)*(q+1),wy+Math.sin(a)*(q+1)]],.75,.1,.1,.02)}});
    /* the farm: a long barn, a house, and rows in the field */
    put(156,-24,(x,y)=>{hut(x-10,y-4,14.5,1);hut(x+9,y-1,19.5,-1,{top:.90,chim:0});const fx=x-3,fy=y+8;for(let j=0;j<4;j++)pen(curve([[fx-13+j*2,fy+j*3],[fx-4+j*2,fy-.8+j*3],[fx+6+j*2,fy+.7+j*3],[fx+16+j*2,fy+j*3]],3),.8,.1,.1,.1);for(const[a,b]of[[-7,1.6],[2,1],[11,1.8],[-3,7.5],[7,7]]){I.beginPath();I.arc(fx+a,fy+b,1.7,0,TAU);clear();G.globalAlpha=.6;G.fillStyle='#d9822f';G.beginPath();G.arc(fx+a,fy+b,1.6,0,TAU);G.fill();pen(Array.from({length:9},(_,i)=>[fx+a+Math.cos(i/8*TAU)*1.7,fy+b+Math.sin(i/8*TAU)*1.4]),.7,.05,.05,.02)}});
    /* the travelling show */
    put(98,-104,(x,y)=>{const tent=(x,y,s,fl)=>{const a=s*.56,w=s*.42,t=s*1.02,L=[[x-a,y-w],[x-a*.9,y],[x-a*.3,y+s*.1],[x+a*.3,y+s*.1],[x+a*.9,y],[x+a,y-w],[x,y-t]];poly(L);clear();G.globalAlpha=.42;G.fillStyle='#b8405f';for(const[p,q]of[[-1,-.55],[-.15,.3],[.72,1]]){G.beginPath();for(const v of[[x,y-t],[x+a*p,y-w+(1-Math.abs(p))*s*.09],[x+a*p*.93,y+(1-Math.abs(p))*s*.09],[x+a*q*.93,y+(1-Math.abs(q))*s*.09],[x+a*q,y-w+(1-Math.abs(q))*s*.09]])G.lineTo(...v);G.closePath();G.fill()}
        pen(curve([[x-a,y-w],[x-a*.46,y-t*.62],[x,y-t]],2),1.05,.05,.05,.05);pen(curve([[x,y-t],[x+a*.46,y-t*.62],[x+a,y-w]],2),1.15,.05,.05,.05);pen(curve([[x-a,y-w],[x-a*.5,y-w+s*.08],[x,y-w+s*.10],[x+a*.5,y-w+s*.08],[x+a,y-w]],1.5),.8,.05,.05,.05);pen([[x-a,y-w],[x-a*.9,y]],.9);pen([[x+a,y-w],[x+a*.9,y]],1);pen(curve([[x-a*.9,y],[x,y+s*.11],[x+a*.9,y]],2),.9,.05,.05,.05);for(const p of[-.5,.5])pen([[x,y-t],[x+a*p,y-w+s*.07],[x+a*p*.93,y+s*.07]],.6,.1,.1,.05);
        if(fl){pen([[x,y-t],[x,y-t-6]],.8,.1,.1,.02);poly([[x,y-t-6],[x+5.4,y-t-4.4],[x,y-t-2.8]]);I.fill()}};tent(x-13,y+2,10);tent(x+14,y+1,10.5);tent(x,y-1,20,1)});
    /* the lake house, its landing and a boat */
    put(56,-122,(x,y)=>{hut(x+3,y+1,14.5,1);const bx=x-7,by=y+3;for(const s of[-2,2])pen([[bx+s,by],[bx+s+.4,by+14]],.95,.1,.1,.08);for(let i=1;i<7;i++)pen([[bx-2,by+i*2.1],[bx+2.4,by+i*2.1]],.55,.1,.1,.02);const q=curve([[bx-15,by+9],[bx-12,by+12],[bx-7,by+12],[bx-4.6,by+8.4]],1.5);pen(q,1,.1,.1,.03);pen([[bx-15,by+9],[bx-4.6,by+8.4]],.8,.1,.1,.05);pen([[bx-10,by+8.6],[bx-10,by+1.6]],.8,.1,.1,.03);const s=curve([[bx-10,by+1.8],[bx-5.6,by+4.6],[bx-10,by+7.2]],1.5);poly(s);clear();pen(s,.8,.1,.1,.03)});
    /* standing stones, in a ring */
    for(let i=0;i<9;i++){const a=i/9*TAU+.35;put(-186,207,(x,y)=>stone(x,y,3.6,7.6+(i*7%4)*.7,(i%3-1)*.5),Math.cos(a)*10.5,Math.sin(a)*5.6+2)}
    /* the forgotten house: walls without a roof, a tree growing out of it */
    put(147,262,(x,y)=>{tree(x+2,y-3,15);const q=[[x-13,y],[x-13,y-9],[x-10,y-12.5],[x-7.5,y-9.4],[x-5,y-10.4],[x-3.6,y-6],[x-1,y-6.6],[x,y+2]];poly(q);clear();pen(q,1.05,.05,.05,.1);const e=[[x,y+2],[x+.4,y-6.2],[x+4,y-4.6],[x+6,y-6.6],[x+8,y-3],[x+11.4,y-4],[x+12,y-.6]];poly(e.concat([[x+12,y-.6]]));clear();pen(e,1,.05,.05,.1);pen([[x-13,y],[x,y+2],[x+12,y-.6]],.95,.05,.05,.1);pen([[x-9.6,y+.4],[x-9.6,y-4.6],[x-8,y-6],[x-6.6,y-4.4],[x-6.6,y+.9]],.85,.05,.05,.04);for(const[a,b]of[[-11.6,-7],[-4,-3.4],[4,-1.6],[8.6,-1.4],[6,.4]])pen([[x+a,y+b],[x+a+2.2,y+b+.1]],.55,.1,.1,.02)});
    /* berry woods, marsh, meadow, heath */
    seed=9;for(const[r,f,s]of[[-124,-4,4.2],[-114,-9,4.8],[-127,-15,4],[-108,2,3.8]])put(r,f,(x,y)=>bush(x,y,s));
    for(const[r,f,s]of[[-176,-62,1],[-157,-78,1.05],[-136,-74,.9],[-190,-78,.9],[-146,-97,.95],[-172,-88,1],[-128,-98,.85],[-184,-50,.85]])put(r,f,(x,y)=>reeds(x,y,s));
    for(const[r,f,a=0,b=0]of[[108,80],[118,92],[126,72],[128,84],[142,86],[150,74],[146,62],[112,68,-11.7,-11.7],[158,82],[136,98],[160,66],[152,96],[104,92],[124,102],[138,70,4.3,-36.5]])put(r,f,(x,y)=>flower(x+a,y+b));
    put(120,78,(x,y)=>sheep(x,y,-1));put(134,80,(x,y)=>sheep(x,y,1));
    for(const[r,f]of[[-34,232],[-10,238],[4,216],[24,238],[40,212],[58,230],[66,246],[12,262],[-24,256],[30,276],[60,268],[84,222],[-8,278],[48,254],[-40,214],[86,262]])put(r,f,(x,y)=>grass(x,y));
    T.sort((a,b)=>a[0]-b[0]);seed=3;for(const[,f]of T)f();
    /* names */
    name('The village',2,-3,18.5,0,33);name('The coven',-92,-88,16,-3,15.5);name('The mill',-42,80,14.3,9,-32);name('Waterfall',-72,302,14.3,41,9);name('Berry woods',-118,-8,14.3,-24,-17);name('Travelling show',98,-104,13.8,34,-34.5);name('Lakeside',56,-122,14.3,-7,31);name('Far farm',156,-24,14.3,0,-28);name('Forgotten',147,262,14.3,5,14.5);name('house',147,262,14.3,5,27);name('Standing',-186,207,14.3,3,20.5);name('stones',-186,207,14.3,3,33);name('The marsh',-155,-76,14.3,-1,-22.5);name('The meadow',136,68,14.3,-8,1.5);name('Ember fields',34,246,14.3,0,0);name('Deep',-146,138,15,0,-7.5);name('forest',-146,138,15,0,6);
    const F='"Almendra",Fredoka,serif';I.textAlign='center';I.textBaseline='middle';I.lineJoin='round';for(const[t,x,y,s]of LABEL){I.font='700 '+s+'px '+F;I.globalCompositeOperation='destination-out';I.lineWidth=5;I.strokeText(t,x,y);I.fillText(t,x,y);I.globalCompositeOperation='source-over';I.fillText(t,x,y)}
    /* which way is up */
    {const x=54,y=440,R=19;I.beginPath();I.arc(x,y,R*1.02,0,TAU);clear();for(const e of[R*.62,R*.68])pen(Array.from({length:33},(_,i)=>[x+Math.cos(i/32*TAU)*e,y+Math.sin(i/32*TAU)*e]),.6,.02,.02,.05);for(let i=0;i<8;i++){const a=i/8*TAU-TAU/4,l=i%2?R*.60:R*(i?1:1.12),b=a+TAU/16,q=R*.20,c=a-TAU/16;poly([[x+Math.cos(a)*l,y+Math.sin(a)*l],[x+Math.cos(b)*q,y+Math.sin(b)*q],[x,y],[x+Math.cos(c)*q,y+Math.sin(c)*q]]);clear();pen([[x+Math.cos(c)*q,y+Math.sin(c)*q],[x+Math.cos(a)*l,y+Math.sin(a)*l],[x+Math.cos(b)*q,y+Math.sin(b)*q]],.7,.05,.05,.02);poly([[x,y],[x+Math.cos(a)*l,y+Math.sin(a)*l],[x+Math.cos(b)*q,y+Math.sin(b)*q]]);I.fill()}I.font='700 12px '+F;I.fillText('N',x,y-R*1.12-7)}
    /* water and roofs were washed in with thinned ink, under the lines */
    C.globalCompositeOperation='multiply';C.globalAlpha=.46;C.drawImage(G.canvas,0,0,W,H);C.globalAlpha=1;C.drawImage(I.canvas,0,0,W,H);C.globalCompositeOperation='source-over';folds(C,W,H);edges(C,W,H);return wash?G.canvas:I.canvas}
  /* the place whose name is written here, and the spot of the world under a spot on the sheet */
  const nameAt=(x,y)=>{for(const[t,a,b,s,,r,f]of LABEL)if(Math.abs(x-a)<t.length*s*.27+3&&Math.abs(y-b)<s*.5+4)return{n:({Standing:'the standing stones',stones:'the standing stones',Deep:'the deep forest',forest:'the deep forest',Forgotten:'the forgotten house',house:'the forgotten house','Travelling show':'the travelling show',Waterfall:'the waterfall','Far farm':'the far farm','Berry woods':'the berry woods',Lakeside:'the lakeside'})[t]||t.replace('The','the'),r,f};return null};
  return{W,H,X,Y,draw,nameAt,world:(x,y)=>[(x-14)/.788-236,350-(y-18)/.866]}})();
