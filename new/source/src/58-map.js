const CHART=(()=>{
  const D={"river":[[[-72,312,3],[-73,292,3.4],[-60,262,2.7],[-66,236,2.6],[-84,204,2.8],[-90,166,2.6],[-74,126,2.7],[-56,92,3.1],[-55,78,3.2],[-46,69,3.1],[-31,65,3.1],[-12,63.4,3.1],[8,65,3.3],[26,67,3.6],[41,65,4.4],[54,55,5.8],[62.5,44,5.3],[68,31,4.3],[71,17,3.7],[72.4,0,3.3],[72.2,-16,3.1],[73,-52,3.0],[76,-82,3.3],[78,-110,4.0],[79,-136,6]]],"pond":[[47,-53,7.5,5.5],[-168,-70,8,5],[-146,-88,9,6],[-184,-86,7,5],[-122,-104,7,4.5],[-158,-52,5,3.4],[-136,-64,3.2,2.2],[-174,-54,3.4,2.4],[-130,-86,3.6,2.4],[-164,-88,3.4,2.4],[-178,-74,3,2],[-150,-76,2.8,2]],"road":{"south":[[52,-128],[47,-112],[33,-88],[17,-62],[5,-48],[0.6,-40],[0.2,-34]],"west":[[-33.8,18],[-48.5,14.2],[-66,12.4],[-88,14],[-108,28],[-122,50],[-134,68],[-142,88]],"north":[[-33.8,18],[-36,27],[-33,39],[-24,47.5],[-11.96,53.4],[-11.98,57.4],[-12,63.4],[-12.02,69.4],[-12.04,73.4],[-7,85],[3,102],[13,126],[14,150],[10,168],[-4,186],[-20,212]],"east":[[31.4,-22.6],[37,-20.6],[42.2,-22.4]],"farm":[[80.4,21.4],[84.4,11.5],[90.5,0],[99.5,-11.5],[110.5,-21],[122,-27.6],[134,-31],[150,-25.4],[156,-22]],"meadow":[[27,17],[33,11.6],[43,8.8],[52,13.4],[60.7,18.24],[64.65,18.89],[70.57,19.87],[76.49,20.85],[80.43,21.5],[92,31],[107,51],[124,64]],"yard":[[-31.6,-71.5],[-26,-74.6],[-18.5,-77.6],[-11.4,-77.2]],"loopA":[[-142,88],[-164,108],[-180,140],[-168,172],[-150,186],[-126,172],[-114,140],[-122,108],[-142,88]],"deep":[[-150,186],[-152,208],[-134,226],[-112,234],[-94,236],[-79.75,231.75],[-76.37,229.61],[-71.3,226.39],[-66.24,223.17],[-62.86,221.03],[-46,217],[-20,212]],"ring":[[-168,172],[-184,186],[-186,204]],"heath":[[-20,212],[14,222],[48,220],[80,234],[104,244]],"ruins":[[104,244],[118,249],[130,253],[139,257.6],[146.4,260.6]],"farmUp":[[156,-22],[161,-4],[155,20],[142,44],[124,64]],"high":[[124,64],[150,92],[166,118],[164,146],[166,172],[150,196],[128,214],[112,230],[104,244]],"pass":[[166,118],[184,122],[204,124]],"mill":[[-12,73.4],[-20,79],[-32,81.4],[-42,80]],"shore":[[33,-88],[8,-94.5],[-20,-92.4],[-44,-90.4]],"marsh":[[-90,-94],[-112,-88],[-134,-74],[-152,-72],[-166,-58],[-158,-38],[-136,-20],[-110,-4],[-88,14]],"camp":[[47,-112],[61,-112],[68.09,-111.96],[72.09,-111.76],[78.08,-111.45],[84.07,-111.14],[88.06,-110.94],[94,-108.4],[98,-104],[122,-92],[132,-72],[136,-50],[134,-31]],"coven":[[-26.6,-18.6],[-29.4,-30],[-29.8,-42],[-28.6,-53],[-29.6,-64],[-33.6,-76],[-42,-87.6],[-57,-94.4],[-74,-97],[-90,-94]],"night":[[-86.5,-88.5],[-83.6,-80],[-86,-68],[-92,-54],[-92,-38],[-84,-20],[-80.5,0],[-79.5,13.6],[-80.4,34],[-79,54],[-74,72],[-68.5,86],[-65.91,89.78],[-62.17,91.21],[-56.57,93.36],[-50.97,95.51],[-47.23,96.94],[-47.2,95.4],[-40.6,91.6],[-38.8,84]]},"cross":{"north":[-12,63.4,3.03,0,-1],"meadow":[70.57,19.87,3.55,0.99,0.16],"deep":[-71.3,226.39,2.78,0.84,-0.54],"camp":[78.08,-111.45,4.13,1,0.05]},"rim":[[-196,-74],[-160,-108],[-118,-124],[-70,-130],[-20,-126],[36,-138],[86,-140],[134,-128],[172,-108],[198,-76],[206,-30],[199,20],[209,70],[200,120],[206,170],[196,222],[176,268],[140,298],[92,304],[44,296],[-6,308],[-70,304],[-112,296],[-160,286],[-194,250],[-207,196],[-199,140],[-209,84],[-201,30],[-208,-24]],"shore":[-96,-97,-98,-97,-96,-95,-94,-94,-94,-94,-95,-95,-97,-98,-99,-100,-101,-100,-100,-100,-102,-105,-108,-112,-115,-117,-118,-117,-117,-118,-119,-121,-123,-126,-128,-129,-129,-128,-125,-122,-118,-116,-114,-114,-114,-115,-117,-117,-117,-117,-117,-117,-119,-121,-124,-128,-131,-133,-134,-135,-135,-135,-134,-134,-133,-134,-134,-135,-135,-134,-133,-130,-127,-123,-120,-118,-117,-118,-118,-117,-115,-112,-109,-106,-104,-102,-96,-88,-80,-75,-73,-62,-42,-33,-32,-28,-23,-18,-14,-10,-8],"crest":[47.3,61,5],"gend":[72.3,-8.3,3]},WOOD='wB8DviIEPSMBySQHoiQHSyUGQSYAvCYAwicGNicHRCgHPSkDtSkEvikAVikHFSoHaSoESioGUCoCOCoDuSsDRSsDPiwEKywBvi0HMy0DVy0HtC0EOi4BSS4ERC4GTi4Gui4F2S8CEy8BNS8BLS8EPzADWDAAUjABSjEEtTEF1jEEMTICujIBNjICQTIGRjMDPDMAVjMHWzMEUDQGIzQBLjQBSzUBKTUGNzYBQTcFUTcGLDgHJzgHOzgESDgFMzkDIToHHDoCQzoHEzoAPTwELTwADzwBGD0FMj0AKD0HHj4BNz4EvT4DCj8GET8EIz8BL0ABZUAAGEAAKkAHTUEDSEIEB0IFMUICEEMHTUQDREQF00QHz0UFFEUApUUECUUHPUUHsEUESUUHDkYGL0YFrEYGUEcHQ0cHE0gACUgAO0gCSUkATkoHbkoGFksFREsBL0wHP0wCOUwDD0wDCUwH4EwCfkwH3E0E1U0GTE0Fgk4HRk4Avk4EO08DDU8FnVACQFEHoFEASVICY1IFYFIDDVMEQ1UGSFYEvFYGq1cBCVgADlgHRVgFTFkDE1kBOlkDeVkEdloEbloGjFoEkFoA31sCD1sD21sESFsCOVwHNF0HXl0APl4HW14ESl8Do18ACl8EFF8CGl8Gp18EIWAHm2ECDWEFSWIFuWIEFWIDvGIAG2MEzmMC2mMETWQFEWQBemQCgWQEIGUBC2UHFWYHTGcEIWgCGWgDEGgDZWgBC2gAFWoDTGsBo2sGIGwBzWwFrmwAq2wAGG0GDm4BJG4FFG8FHm8DOW8HMG8DSW8HkHAANXEFPXEED3IGCnIGI3IAGXMHB3QFOXQESHUBFHUFHnUEDHUBJnYDEXcAOXgBCXgFF3gH13gAJXkGHHkDK3kBUXoCDXoEWXoEE3oApnsAQ3sDGXsDeHsAInwDqnwEHX0FDn0GKX0FLn4FFn4DIn8AQH8HNIADJ4EGHIIEEIICIYICM4MHFoQGJYUHH4UGGYcHVocHSocDE4cBUocF3ogBKogDHogA2okHGYoGEIoDIosBC4sAOYwEFIwCHYwAa4wAMowCqYwHD40HJ44GIo4DGY8EE5ABHpEFJJEEGpMHIJQDEZUHVpUEUpUEHZcAOJcAupcEQJgCvpgG1JoCm6UFN6gDM6kBGKkCHKkCuaoCvasEVK0ESK0GRK0G360DJrAGKrEAr7YGq7YATrcEFbkEzLkAncAGGMIAvMQAlsUG08UAnssEiM8HyM8BdNAG',W=400,H=496,TAU=6.2832,INKC='#43283f',WASH='#5c86bb';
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
    const mouths=[X(78.5)];for(let j=1;j<4;j++){let q=[];shore.forEach(([x,y],i)=>{const gap=mouths.some(m=>Math.abs(x-m)<9)||Math.sin(i*1.9+j*2.1)>1.12-j*.28;if(gap){if(q.length>2)pen(q,.95-j*.17,.3,.3,.3);q=[]}else q.push([x,y+j*4.1+Math.sin(i*.9+j)*.4])});if(q.length>2)pen(q,.95-j*.17,.3,.3,.3)}
    for(const[x,y]of[[92,452],[122,470],[150,456],[196,474],[222,456],[256,472],[290,446],[318,468],[352,430],[366,452],[70,474],[176,440],[330,484],[140,486],[236,487]])for(const o of[0,7.5])pen(curve([[x+o,y],[x+o+2,y-1.7],[x+o+4,y-.2],[x+o+6,y-1.5]],1.2),.75,.3,.3,.03);
    flow.forEach((q,n)=>{for(let i=16;i<q.length-10;i+=24){const a=q[i],b=q[i+4];pen([[X(a[0])+rr(-1,1),Y(a[1])],[X(b[0])+rr(-1,1),Y(b[1])]],.6,.3,.5,.1)}});
    D.pond.forEach(([r,f,a])=>{const x=X(r),y=Y(f);pen([[x-a*.35,y+.5],[x+a*.3,y+.2]],.6);if(a>5)pen([[x-a*.1,y+2.4],[x+a*.45,y+2.1]],.5)});
    /* roads: short strokes of the pen */
    I.fillStyle='#8a5a43';for(const n in D.road){const q=curve(D.road[n].map(XY),1.1);let run=0,p=null,on=[],thin=n==='ruins'||n==='ring'||n==='night'||n==='yard';for(const v of q){if(p){run+=Math.hypot(v[0]-p[0],v[1]-p[1]);if(run%6.4<4.1)on.push(v);else{if(on.length>1)pen(on,thin?1:1.45,.2,.2,.12);on=[]}}p=v}if(on.length>1)pen(on,thin?1:1.45,.2,.2,.12)}I.fillStyle=INKC;
    /* bridges */
    for(const n in D.cross){const[r,f,w,nx,ny]=D.cross[n],x=X(r),y=Y(f),ux=nx,uy=-ny,l=w*.93+3.2,b=2.5,P=(a,c)=>[x+ux*a-uy*c,y+uy*a+ux*c];poly([P(-l,-b),P(l,-b),P(l,b),P(-l,b)]);clear();G.globalCompositeOperation='destination-out';G.beginPath();for(const v of[P(-l,-b),P(l,-b),P(l,b),P(-l,b)])G.lineTo(...v);G.fill();G.globalCompositeOperation='source-over';for(const s of[-1,1])pen(curve([P(-l-1.4,s*(b+1)),P(-l+1,s*b),P(l-1,s*b),P(l+1.4,s*(b+1))],1.5),1.1,.1,.1,.05);for(let a=-l+1.6;a<l;a+=2)pen([P(a,-b),P(a,b)],.55,.1,.1,.02)}
    /* everything that stands up, from the back to the front */
    const T=[],put=(r,f,fn,dx=0,dy=0)=>T.push([Y(f)+dy,()=>fn(X(r)+dx,Y(f)+dy)]);
    {const top=[[-214,252],[-194,256],[-160,288],[-112,300],[-70,308],[-6,312],[44,300],[92,308],[134,304],[160,290]],side=[[176,274],[190,246],[200,214],[209,178],[207,150],[204,120],[211,92],[211,66],[204,40],[205,14],[208,-10],[209,-36],[202,-60],[199,-84]];seed=36;let run=9,p=null;
      for(const v of curve(top,2)){if(p)run+=Math.hypot(v[0]-p[0],v[1]-p[1]);p=v;if(run<21)continue;run=0;if(Math.abs(v[0]+72)<12)continue;const q=rr(.8,1.25);put(v[0],v[1],(x,y)=>peak(x,y,22*q,17*q));put(v[0]+11,v[1]+15,(x,y)=>peak(x,y,rr(23,28),rr(19,26)))}
      side.forEach(([a,b],i)=>{put(a,b,(x,y)=>peak(x,y,rr(19,23),rr(16,20)));put(a+16+(i%2)*4,b+11,(x,y)=>peak(x,y,rr(22,27),rr(20,26)))});
      /* and down the left side, one behind the other, there's only room for one row. With a pen of their own, so nothing else on the map changes */[[-213,232],[-219,209],[-217,185],[-212,160],[-217,135],[-221,111],[-219,86],[-214,61],[-215,36],[-220,11],[-221,-14],[-216,-40],[-213,-65],[-216,-88]].forEach(([a,b],i)=>put(a,b,(x,y)=>{const k=seed;seed=211+i*17;peak(x,y,rr(18,22),rr(16,21));seed=k}))}
    const wood=WOOD?Uint8Array.from(atob(WOOD),c=>c.charCodeAt(0)):[];for(let i=0;i<wood.length;i+=3){const x=wood[i]*W/255,y=wood[i+1]*2,t=wood[i+2];/* no trees in the mountains */if(x<37&&y>96)continue;T.push([y,()=>t&1?fir(x,y,7+(t>>1)%4*.7):tree(x,y,8+(t>>1)%4*.8)])}
    {const keep=seed;seed=97;const near=(x,y)=>{let m=99;for(const n of['north','mill'])for(const q of curve(D.road[n].map(XY),3))m=Math.min(m,Math.hypot(q[0]-x,(q[1]-y)*1.1));return m};const L=[];for(let i=0;i<16000&&L.length<150;i++){const a=rr(0,TAU),q=Math.sqrt(rn()),r=14+Math.cos(a)*q*54,f=118+Math.sin(a)*q*37,x=X(r),y=Y(f);if(f<80||r<-32&&f<106||near(x,y)<6.2||Math.abs(x-176)<33&&Math.abs(y-217)<13||x>196&&x<212&&y>236)continue;if(L.some(([u,v])=>((u-x)/7.2)**2+((v-y)/5.3)**2<1))continue;L.push([x,y]);const k=rn();T.push([y,()=>k<.5?fir(x,y,7+k*4):tree(x,y,7+k*3.4)])}seed=keep}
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
    put(-9,-59,(x,y)=>{const P=(a,b)=>[x+a,y-b];hut(x+5,y,17,1,{chim:0,top:.80});const L=-9.2,R=-3.6;poly([P(L,-.5),P(R,-1),P(R,19),P((L+R)/2,29),P(L,19)]);clear();pen([P(L,19),P(L,-.5),P(R,-1),P(R,19)],.95,.05,.05,.08);pen([P(L-1.4,18.6),P((L+R)/2,29.5),P(R+1.4,18.6),P(L-1.4,18.6)],1.1,.03,.03,.05);G.globalAlpha=.34;G.fillStyle='#7a5c9c';G.beginPath();for(const v of[P(L-1.4,18.6),P((L+R)/2,29.5),P(R+1.4,18.6)])G.lineTo(...v);G.fill();pen([P(L,12.6),P(R,12.4)],.7,.1,.1,.03);const c=(L+R)/2;pen(curve([P(c-1.5,13.8),P(c-1,16.4),P(c,17),P(c+1,16.4),P(c+1.5,13.8)],1),.8,.1,.1,.02);dot(x+c,y-13.4,.6);pen([P(c,29.5),P(c,33.4)],.8,.1,.1,.02);pen([P(c-1.3,32),P(c+1.3,32)],.75,.1,.1,.02)});
    for(const[a,b]of[[18.6,-4.5],[23,-3],[20.4,1.4],[25,2.4]])put(-8,-59,(x,y)=>{const q=curve([[x-1.5,y],[x-1.5,y-2.7],[x,y-4],[x+1.5,y-2.7],[x+1.5,y]],1);poly(q);clear();pen(q,.8,.05,.05,.04)},a,b);
    /* the gravedigger's hut */
    put(-38,-55,(x,y)=>hut(x,y,10.5,1));
    for(const[a,b,s]of[[29,15,9.5],[37,20,9],[43,13,9.5],[34,9,9],[-62,-36,9.5],[-69,-29,9],[-56,-26,9],[-78,-58,9.5],[-69,-62,9],[-62,-54,9.5],[-52,-20,9],[-60,36,9.5],[-52,46,9],[-47,33,9],[-64,50,9.5]])put(a,b,(x,y)=>tree(x,y,s));for(const[a,b,s]of[[-65,-45,8.5],[-73,-48,8],[-58,-8,8.5],[-56,40,8.5],[-44,44,8],[-70,-8,8]])put(a,b,(x,y)=>fir(x,y,s));
    /* the last lantern of the village */
    put(-5.4,74,(x,y)=>{pen([[x+3.6,y+2],[x+3.6,y-12],[x,y-12.4]],1.3,.05,.05,.05);poly([[x-1.7,y-4.6],[x-2.2,y-9],[x,y-11.4],[x+2.2,y-9],[x+1.7,y-4.6]]);clear();G.globalAlpha=.75;G.fillStyle='#f0a93a';G.beginPath();for(const v of[[x-1.7,y-4.6],[x-2.2,y-9],[x,y-11.4],[x+2.2,y-9],[x+1.7,y-4.6]])G.lineTo(...v);G.fill();G.globalAlpha=1;pen([[x-1.7,y-4.6],[x-2.2,y-9],[x,y-11.4],[x+2.2,y-9],[x+1.7,y-4.6],[x-1.7,y-4.6]],.8,.05,.05,.02)});
    /* stones in the water, next to the mill */
    put(-56.57,93.36,(x,y)=>{for(const a of[-3.9,-1.3,1.3,3.9]){I.beginPath();I.ellipse(x+a,y-a*.18,1.25,.85,0,0,TAU);clear();I.beginPath();I.ellipse(x+a,y-a*.18,1.25,.85,0,0,TAU);I.lineWidth=.6;I.strokeStyle=INKC;I.stroke();G.globalCompositeOperation='destination-out';G.beginPath();G.ellipse(x+a,y-a*.18,1.25,.85,0,0,TAU);G.fill();G.globalCompositeOperation='source-over'}});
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
    name('The',33,16,13.2,1,-27);name('village',33,16,13.2,1,-15);name('The apothecary',-92,-88,14.3,-11,15.5);name('The mill',-42,80,14.3,9,-32);name('Waterfall',-72,302,14.3,41,9);name('Berry woods',-118,-8,14.3,-24,-17);name('Travelling show',98,-104,13.8,34,-34.5);name('Lakeside',56,-122,14.3,-54,15);name('Far farm',156,-24,14.3,0,-28);name('The old ruin',147,262,14.3,0,15.5);name('Standing',-186,207,14.3,3,20.5);name('stones',-186,207,14.3,3,33);name('The marsh',-155,-76,14.3,-1,-22.5);name('The meadow',136,68,14.3,-8,1.5);name('Ember fields',34,246,14.3,0,0);name('Deep',-146,138,15,0,-7.5);name('forest',-146,138,15,0,6);
    const F='"Almendra",Fredoka,serif';I.textAlign='center';I.textBaseline='middle';I.lineJoin='round';for(const[t,x,y,s]of LABEL){I.font='700 '+s+'px '+F;I.globalCompositeOperation='destination-out';I.lineWidth=5;I.strokeText(t,x,y);I.fillText(t,x,y);I.globalCompositeOperation='source-over';I.fillText(t,x,y)}
    /* which way is up */
    {const x=54,y=440,R=19;I.beginPath();I.arc(x,y,R*1.02,0,TAU);clear();for(const e of[R*.62,R*.68])pen(Array.from({length:33},(_,i)=>[x+Math.cos(i/32*TAU)*e,y+Math.sin(i/32*TAU)*e]),.6,.02,.02,.05);for(let i=0;i<8;i++){const a=i/8*TAU-TAU/4,l=i%2?R*.60:R*(i?1:1.12),b=a+TAU/16,q=R*.20,c=a-TAU/16;poly([[x+Math.cos(a)*l,y+Math.sin(a)*l],[x+Math.cos(b)*q,y+Math.sin(b)*q],[x,y],[x+Math.cos(c)*q,y+Math.sin(c)*q]]);clear();pen([[x+Math.cos(c)*q,y+Math.sin(c)*q],[x+Math.cos(a)*l,y+Math.sin(a)*l],[x+Math.cos(b)*q,y+Math.sin(b)*q]],.7,.05,.05,.02);poly([[x,y],[x+Math.cos(a)*l,y+Math.sin(a)*l],[x+Math.cos(b)*q,y+Math.sin(b)*q]]);I.fill()}I.font='700 12px '+F;I.fillText('N',x,y-R*1.12-7)}
    /* water and roofs were washed in with thinned ink, under the lines */
    C.globalCompositeOperation='multiply';C.globalAlpha=.46;C.drawImage(G.canvas,0,0,W,H);C.globalAlpha=1;C.drawImage(I.canvas,0,0,W,H);C.globalCompositeOperation='source-over';folds(C,W,H);edges(C,W,H);return wash?G.canvas:I.canvas}
  /* the place whose name is written here, and the spot of the world under a spot on the sheet */
  const nameAt=(x,y)=>{for(const[t,a,b,s,,r,f]of LABEL)if(Math.abs(x-a)<t.length*s*.27+3&&Math.abs(y-b)<s*.5+4)return{n:({Standing:'the standing stones',stones:'the standing stones',Deep:'the deep forest',forest:'the deep forest','The old ruin':'the old ruin',The:'the village',village:'the village','Travelling show':'the travelling show',Waterfall:'the waterfall','Far farm':'the far farm','Berry woods':'the berry woods',Lakeside:'the lakeside'})[t]||t.replace('The','the'),r,f};return null};
  /* is there no name under a patch this big */
  const bare=(x,y,q)=>LABEL.every(([t,a,b,s])=>Math.abs(x-a)>t.length*s*.25+q||Math.abs(y-b)>s*.36+q);
  return{W,H,X,Y,draw,nameAt,bare,world:(x,y)=>[(x-14)/.788-236,350-(y-18)/.866]}})();
/* ================= the way there: mark a spot on the map, and every few seconds lights drift off towards it ================= */
/* The country as squares of a metre: 0 nobody can stand there, 1 close to something, 2 open. From the spot, the steps to every other square are counted
   once, around water, houses and trees. After that the shortest way is always the way down, from wherever she happens to be */
const TRAIL=(()=>{
  const R1=-236,F1=-146,NR=472,NF=470,N=NR*NF,FAR=1e9;let land=null,steps=null,goal=null,indoors=null;
  const cellOf=(x,z)=>[Math.floor(RT.x*x+RT.z*z)-R1,Math.floor(F.x*x+F.z*z)-F1],spot=c=>{const r=c%NR+.5+R1,f=Math.floor(c/NR)+.5+F1;return[RT.x*r+F.x*f,RT.z*r+F.z*f]};
  const ways=NRow=>[[1,5],[-1,5],[NRow,5],[-NRow,5],[NRow+1,7],[NRow-1,7],[1-NRow,7],[-NRow-1,7]];
  /* count the steps out from one square. Buckets instead of sorting: a step costs 14 at most */
  /* more: what a step there costs on top */
  function count(g,w,from,more){const D=new Int32Array(g.length).fill(FAR),B=Array.from({length:64},()=>[]),S=ways(w);let left=1;D[from]=0;B[0].push(from);
    for(let d=0;left>0;d++){const b=B[d&63];while(b.length){const c=b.pop();left--;if(D[c]!==d)continue;
      for(let k=0;k<8;k++){const[s,q]=S[k],n=c+s;if(!g[n])continue;if(k>3){const v=k<6?w:-w;if(!g[c+v]||!g[n-v])continue}const e=d+q+(g[n]<2?q:0)+(more?more(n,q):0);if(e<D[n]){D[n]=e;B[e&63].push(n);left++}}}}
    return D}
  function*spread(D,g,w,from,more){const B=Array.from({length:64},()=>[]),S=ways(w);let left=1,k_=0;D[from]=0;B[0].push(from);
    for(let d=0;left>0;d++){const b=B[d&63];while(b.length){const c=b.pop();left--;if(D[c]!==d)continue;if(++k_>1200){k_=0;yield}
      for(let k=0;k<8;k++){const[s,q]=S[k],n=c+s;if(!g[n])continue;if(k>3){const v=k<6?w:-w;if(!g[c+v]||!g[n-v])continue}const e=d+q+(g[n]<2?q:0)+more(n,q);if(e<D[n]){D[n]=e;B[e&63].push(n);left++}}}}}
  let counting=null;const counts=ms=>{const t=performance.now();while(counting&&performance.now()-t<ms)if(counting.next().done)counting=null};
  function look(){if(land)return;land=art.survey(R1,F1,NR,NF);for(let i=0;i<NR;i++)land[i]=land[N-NR+i]=0;for(let j=0;j<NF;j++)land[j*NR]=land[j*NR+NR-1]=0;
    /* whatever can't be reached from the front door doesn't count */
    const D=count(land,NR,near(land,NR,NF,...cellOf(PORCH.x+1.2,PORCH.z)));for(let c=0;c<N;c++)if(D[c]>=FAR)land[c]=0}
  /* wild: squares that aren't on a road, those are a little longer. risk: where the berserk ones are, whoever just wants to get somewhere stays on the road there, or goes around them. Unless that's where she wants to go */
  let wild=null,risk=null;const spots=c=>{const[x,z]=spot(c);return art.pathAt(x,z)};
  function plan(){look();if(wild)return;wild=new Uint8Array(N);for(let c=0;c<N;c++)if(land[c]&&spots(c)>.3)wild[c]=1}
  function dodge(x,z){plan();risk=new Uint8Array(N);const Q=12;for(const k in berserk){const b=berserk[k];if(b.guest||Math.hypot(b.x-x,b.z-z)<Q+1)continue;for(const h of b.g.who){if(h.free)continue;const o=denOf(h),[i,j]=cellOf(o.x,o.z);for(let v=-Q;v<=Q;v++)for(let u=-Q;u<=Q;u++)if(u*u+v*v<Q*Q){const a=i+u,c=j+v;if(a>0&&c>0&&a<NR&&c<NF&&wild[c*NR+a])risk[c*NR+a]=1}}}}
  /* firm: on the way home it's the road, even if it's a bit longer across the grass. That way goes past the church, and everybody walks it */let firm=false;const homely=(r,f)=>Math.hypot(r-(RT.x*PORCH.x+RT.z*PORCH.z),f-(F.x*PORCH.x+F.z*PORCH.z))<7;
  const more=(n,q)=>(wild[n]?firm?q>5?6:4:q>5?2:1:0)+(risk[n]?q*6:0);
  /* the closest square somebody can stand on */
  function near(g,w,h,i,j,max=999){i=Math.max(1,Math.min(w-2,i));j=Math.max(1,Math.min(h-2,j));let best=-1,bd=FAR;for(let r=0;r<=Math.min(max,bd+1);r++)for(let a=-r;a<=r;a++)for(const[u,v]of r?[[a,-r],[a,r],[-r,a],[r,a]]:[[0,0]]){const x=i+u,y=j+v,d=Math.hypot(u,v);if(d<bd&&x>0&&y>0&&x<w-1&&y<h-1&&g[y*w+x]){bd=d;best=y*w+x}}return best}
  /* inside the coven the way leads to the front door: squares of 15 cm, from the map of what you can walk on */
  const Q=.15,IW=88,IH=84,IX=-4.9,IZ=-5.4;
  function rooms(){if(indoors)return;const g=new Uint8Array(IW*IH);for(let j=1;j<IH-1;j++)for(let i=1;i<IW-1;i++){const d=coven.room(IX+(i+.5)*Q,IZ+(j+.5)*Q,0);g[j*IW+i]=d>.36?2:d>.19?1:0}
    indoors={g,D:count(g,IW,near(g,IW,IH,Math.floor((HALL.x-IX)/Q),Math.floor((HALL.z+.35-IZ)/Q)))}}
  /* from one place in the room to another, every 30 cm */
  /* which of these spots in the room is the shortest walk from where she is */
  function closest(l){rooms();const c=(x,z)=>near(indoors.g,IW,IH,Math.floor((x-IX)/Q),Math.floor((z-IZ)/Q)),D=count(indoors.g,IW,c(P.position.x,P.position.z));let b=null,d=FAR;for(const q of l){const v=D[c(q.x,q.z)];if(v<d){d=v;b=q}}return b}
  function indoor(x,z,x1,z1,who=null){rooms();const cell=(x,z)=>[Math.floor((x-IX)/Q),Math.floor((z-IZ)/Q)],at=c=>[IX+(c%IW+.5)*Q,IZ+(Math.floor(c/IW)+.5)*Q];let g=indoors.g;
    if(who&&who.length){g=g.slice();for(const[a,b,r]of who){const m=r+.32;for(let j=Math.max(0,Math.floor((b-m-IZ)/Q));j<=Math.min(IH-1,(b+m-IZ)/Q);j++)for(let i=Math.max(0,Math.floor((a-m-IX)/Q));i<=Math.min(IW-1,(a+m-IX)/Q);i++)if(Math.hypot(IX+(i+.5)*Q-a,IZ+(j+.5)*Q-b)<m)g[j*IW+i]=0}}
    const D=count(g,IW,near(g,IW,IH,...cell(x1,z1))),q=pieces(g,D,IW,IH,cell,at,x,z,900,[x1,z1]);return q?soften(q,1e9,.3):who&&who.length?indoor(x,z,x1,z1):null}
  /* the next metres of the way as a few straight pieces: follow the squares down, then pull the string tight */
  function pieces(g,D,w,h,cell,at,x,z,max,end){const c0=near(g,w,h,...cell(x,z),5);if(c0<0||D[c0]>=FAR)return null;const risk0=w===NR&&risk&&risk[c0];const S=ways(w),C=[c0];let c=c0;
    while(D[c]>0&&C.length<max){let b=-1,bd=FAR;for(let k=0;k<8;k++){const n=c+S[k][0];if(!g[n]||D[n]>=D[c])continue;if(k>3){const v=k<6?w:-w;if(!g[c+v]||!g[n-v])continue}const d=D[n]+S[k][1]*(g[n]<2?2:1)+(w===NR&&wild?more(n,S[k][1]):0);if(d<bd){bd=d;b=n}}if(b<0)break;C.push(c=b)}
    /* how much of it is off the road up to there. The string may cut a corner, but it doesn't leave the road for good */const off=[0];if(w===NR&&wild)for(let i=1;i<C.length;i++)off.push(off[i-1]+(wild[C[i]]?Math.abs(C[i]-C[i-1])===1||Math.abs(C[i]-C[i-1])===w?1:1.41:0));
    const clear=(a,b,may)=>{let o=0;const l=Math.hypot(b[0]-a[0],b[1]-a[1]),m=Math.ceil(l/(w===NR?.4:.06));for(let i=1;i<m;i++){const t=i/m,[u,v]=cell(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t);if(g[v*w+u]<1)return false;if(w===NR&&wild){if(risk[v*w+u]&&!risk0)return false;if(wild[v*w+u]&&(o+=l/m)>may)return false}}return true};
    const out=[[x,z]];let k=0;while(k<C.length-1){let m=C.length-1;while(m>k+1&&!clear(out[out.length-1],at(C[m]),w===NR&&wild?off[m]-off[k]+1.3:0))m--;out.push(at(C[m]));k=m}
    if(D[C[C.length-1]]===0&&end){if(out.length>1)out.pop();out.push(end)}return out}
  /* a short way around whatever is in between, for something close by. Only the squares around her count. Empty: straight ahead. null: not from here */
  function around(x,z,x1,z1){look();const W=30,[a,b]=cellOf((x+x1)/2,(z+z1)/2),I=a-W/2,J=b-W/2,g=new Uint8Array(W*W);for(let j=1;j<W-1;j++)for(let i=1;i<W-1;i++){const r=I+i,f=J+j;if(r>0&&f>0&&r<NR&&f<NF)g[j*W+i]=land[f*NR+r]}
    const cell=(x,z)=>{const[r,f]=cellOf(x,z);return[r-I,f-J]},to=near(g,W,W,...cell(x1,z1),4);if(to<0)return null;const q=pieces(g,count(g,W,to),W,W,cell,c=>spot((Math.floor(c/W)+J)*NR+c%W+I),x,z,200);return q?q.slice(1,-1):null}
  /* even steps along it, with the corners rounded off */
  function soften(P,len,gap){const o=[P[0]];let left=gap,L=0;for(let i=0;i<P.length-1&&L<len;i++){const[a,b]=P[i],dx=P[i+1][0]-a,dz=P[i+1][1]-b,l=Math.hypot(dx,dz);let t=left;for(;t<=l&&L<len;t+=gap){o.push([a+dx*t/l,b+dz*t/l]);L+=gap}left=t-l}
    for(let n=0;n<3;n++)for(let i=1;i<o.length-1;i++)o[i]=[(o[i-1][0]+o[i][0]*2+o[i+1][0])/4,(o[i-1][1]+o[i][1]*2+o[i+1][1])/4];return o}

  /* the lights: loose dust around a few brighter ones. Each keeps a little halo of dusk around it, so it shows on a pale road as well as in the woods */
  const M=72,pos=new Float32Array(M*12),inf=new Float32Array(M*16),B1=new THREE.BufferAttribute(pos,3).setUsage(THREE.DynamicDrawUsage),B2=new THREE.BufferAttribute(inf,4).setUsage(THREE.DynamicDrawUsage),G=new THREE.BufferGeometry(),ix=[];
  {const c=[];for(let i=0;i<M;i++){c.push(-1,-1,1,-1,1,1,-1,1);const b=i*4;ix.push(b,b+1,b+2,b,b+2,b+3)}G.setAttribute('position',B1);G.setAttribute('inf',B2);G.setAttribute('off',new THREE.BufferAttribute(new Float32Array(c),2));G.setIndex(ix)}
  const dust=new THREE.Mesh(G,new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,
    vertexShader:'attribute vec4 inf;attribute vec2 off;varying vec2 q;varying vec3 k;void main(){q=off;k=inf.yzw;vec4 v=viewMatrix*vec4(position,1.);v.xy+=off*inf.x;v.z+=.3;gl_Position=projectionMatrix*v;}',
    /* k: how bright, gold or violet, and how much of a star it is */
    fragmentShader:`varying vec2 q;varying vec3 k;void main(){float d=length(q);if(d>1.||k.x<.004)discard;vec2 a=abs(q);float core=1.-smoothstep(.10,.26,d),ray=smoothstep(0.,.20,1.-(pow(a.x,.60)+pow(a.y,.60))/.90)*k.z,glow=pow(1.-d,2.2),b=clamp(max(core,ray),0.,1.);
      vec3 c=mix(vec3(1.,.72,.26),vec3(.72,.58,1.),k.y),c1=mix(c,vec3(1.,.985,.93),smoothstep(.35,1.,b));float al=max(b,glow*.66);vec3 col=mix(mix(vec3(.34,.16,.36),c,smoothstep(.06,.46,glow)),c1,b)*al+c*glow*.22;gl_FragColor=vec4(col*k.x,al*k.x);}`}));
  dust.frustumCulled=false;dust.renderOrder=7;dust.visible=false;scene.add(dust);
  /* it should catch the eye, not hold it: how strong the lights are */
  const FAINT=.76;
  const lights=[],leads=[],ways_=[];let free_=[...Array(M).keys()],due=0,mark=null,had=0;
  const light=o=>{if(free_.length){o.i=free_.pop();o.t=-(o.wait||0);lights.push(o)}};
  /* the lights keep their lead on her, not on the place they set out from: whatever she covers of the path herself is added to them. So when she runs, they run ahead */
  function keepUp(w,dt){const p=P.position,k=w.q.length-1,i0=Math.round(w.s/w.gap);let b=i0,bd=FAR;for(let i=Math.max(0,i0-4);i<=Math.min(k,i0+6);i++){const d=(w.q[i][0]-p.x)**2+(w.q[i][1]-p.z)**2;if(d<bd){bd=d;b=i}}
    const A=w.q[Math.max(0,b-1)],B=w.q[Math.min(k,b+1)],h=Math.hypot(B[0]-A[0],B[1]-A[1])||1,on=((p.x-w.q[b][0])*(B[0]-A[0])+(p.z-w.q[b][1])*(B[1]-A[1]))/h,to=Math.max(0,Math.min(w.full,b*w.gap+Math.max(-w.gap,Math.min(w.gap,on))));w.s+=(to-w.s)*(1-Math.exp(-9*dt))}
  /* one breath of it: it gathers around her, then streams away along the path and comes apart at the end. When she runs it stays a little closer, so it doesn't leave the screen */
  /* somewhere in the room she should go */
  let aimIn=null,dueIn=0;
  function inside(q){if(!q){aimIn=null;return}if(aimIn&&aimIn.x===q.x&&aimIn.z===q.z)return;rooms();aimIn={x:q.x,z:q.z,D:count(indoors.g,IW,near(indoors.g,IW,IH,Math.floor((q.x-IX)/Q),Math.floor((q.z-IZ)/Q)))};dueIn=.2}
  function breathe(to=null){const p=P.position;let q,len,gap,more;const fast=Math.min(1,Math.hypot(vel.x,vel.z)/6);
    if(room){rooms();const L=up?LADDERS[p.z<-1.3?0:1].top:null;gap=.16;len=5;more=9;q=L?[[p.x,p.z],L]:pieces(indoors.g,to?to.D:indoors.D,IW,IH,(x,z)=>[Math.floor((x-IX)/Q),Math.floor((z-IZ)/Q)],c=>[IX+(c%IW+.5)*Q,IZ+(Math.floor(c/IW)+.5)*Q],p.x,p.z,90,to?[to.x,to.z]:[HALL.x,HALL.z])}
    else{gap=.5;len=12-4.5*fast;more=30;q=pieces(land,steps,NR,NF,cellOf,spot,p.x,p.z,40,goal)}
    if(!q||q.length<2)return;q=soften(q,len+more,gap);const full=(q.length-1)*gap,l=Math.min(len,full),way={q,l,full,gap,s:0,in:room};if(l<gap*2)return;ways_.push(way);
    const n=room?10:16,k0=Math.random()*6.283,T1=(room?1.5:1.15+fast*.45)+l*(room?.22:.135);
    for(let i=0;i<2;i++){const w=art.wisp(0,FAINT);w.position.set(p.x,p.y+.8,p.z);leads.push({m:w,t:-i*.16,way,T:T1*(.98+i*.1),a:k0+i*3.1,w:k0*2+i*2.6,side:i?.34:-.30,high:.78+i*.22,in:room})}
for(let i=0;i<n;i++){const big=i%8===0;light({way,wait:i*.07+Math.random()*.12,T:T1*(.92+Math.random()*.2),a:k0+i*2.4,w:Math.random()*6.283,s:(big?.18:.075+Math.random()*.085)*(room?.78:1),hue:Math.random()<.36?1:0,star:big?1:0,side:(Math.random()-.5)*(big?.16:.62)*(room?.5:1),high:.62+Math.random()*(big?.25:.62),in:room})}}
  /* where something on its way is by now: around her first, then along the path. It sways as it goes, and drifts apart towards the end */
  function along(o,u){const {q,l,full,gap,s}=o.way,d=(u*u*(3-2*u)*.75+u*.25)*l,m=Math.min(full,s+d)/gap,i=Math.min(q.length-2,m|0),f=m-i,A=q[i],B=q[i+1],dx=B[0]-A[0],dz=B[1]-A[1],h=Math.hypot(dx,dz)||1,k=o.in?.45:1,g=smooth3(u/.24),
      w=(Math.sin(d*(o.in?2.4:1.05)+o.w)*.24+o.side*(1+u*u*1.3))*k,rx=P.position.x+Math.cos(o.a+o.t*4)*.62,rz=P.position.z+Math.sin(o.a+o.t*4)*.62,
      X=A[0]+dx*f-dz/h*w,Z=A[1]+dz*f+dx/h*w,x=rx+(X-rx)*g,z=rz+(Z-rz)*g;return[x,ground(x,z)+(o.high+Math.sin(d*(o.in?3:1.4)+o.w*2)*.13)*(o.in?.85:1)+(1-g)*.25+u*u*.35,z]}
  /* the spot itself: when she gets close, a little dust turns above it */
  function glimmer(){const a=Math.random()*6.283;light({at:goal,T:1.7,a,w:a,s:.055+Math.random()*.075,hue:Math.random()<.36?1:0,star:Math.random()<.2?1:0})}
  function step(dt){if(counting)counts(3);
    if(aimIn&&room&&!WARD.on&&!NAVE.in&&!trip&&!climb&&(dueIn-=dt)<=0){dueIn=2.4;breathe(aimIn)}
    if(mark){const p=P.position,fight=demons.some(d=>d.mad&&!d.dead&&!d.stun);due-=dt;
      if(!room){const[i,j]=cellOf(p.x,p.z),c=near(land,NR,NF,i,j,4),far=c<0?FAR:steps[c]/5;
        if(Math.hypot(p.x-goal[0],p.z-goal[1])<2.4||far<1.6)arrived();
        else{if(far<18&&(had-=dt)<0){had=.2;glimmer()}if(due<=0&&!fight&&!trip&&!me.down){if(far>=FAR/5)due=.1;else{due=3.9-Math.min(1.1,Math.hypot(vel.x,vel.z)*.18);breathe()}}}}
      else if(!NAVE.in&&!aimIn&&!WARD.on&&due<=0&&!trip&&!climb){due=3.9;breathe()}}
    for(let n=ways_.length;n--;){const w=ways_[n];if(w.in!==room||!leads.some(o=>o.way===w)&&!lights.some(o=>o.way===w))ways_.splice(n,1);else keepUp(w,dt)}
    for(let n=leads.length;n--;){const o=leads[n];o.t+=dt;const u=Math.max(0,o.t/o.T);if(u>=1||o.in!==room||WARD.on){o.m.userData.fade=.001;leads.splice(n,1);continue}const[x,y,z]=along(o,u);o.m.position.set(x,y,z)}
    if(!lights.length){if(dust.visible)dust.visible=false;return}
    dust.visible=true;let live=0;
    for(let n=lights.length;n--;){const o=lights[n];o.t+=WARD.on?dt*5:dt;const u=o.t/o.T;if(u>=1){inf.fill(0,o.i*16,o.i*16+16);free_.push(o.i);lights.splice(n,1);continue}
      let x=0,y=0,z=0,al=0,s=o.s;if(u>0){const flick=.78+.22*Math.sin(o.t*13+o.w);
        if(o.at){const r=.75*(1-u*.7),a=o.a+o.t*2.2;x=o.at[0]+Math.cos(a)*r;z=o.at[1]+Math.sin(a)*r;y=ground(x,z)+.15+u*1.9;al=Math.min(1,u*5)*Math.min(1,(1-u)*3)*flick*.8}
        else if(o.out){x=o.x+o.vx*u*(2-u);z=o.z+o.vz*u*(2-u);y=o.y+u*1.5;al=Math.min(1,(1-u)*2.4)*flick}
        else{[x,y,z]=along(o,u);al=Math.min(1,u*7)*Math.min(1,(1-u)*2.6)*flick*FAINT;s*=.7+.5*Math.sin(Math.min(1,u*1.2)*3.1416)}}
      const b=o.i*12,c=o.i*16;for(let v=0;v<4;v++){pos[b+v*3]=x;pos[b+v*3+1]=y;pos[b+v*3+2]=z;inf[c+v*4]=s*1.9;inf[c+v*4+1]=al;inf[c+v*4+2]=o.hue;inf[c+v*4+3]=o.star}live++}
    B1.needsUpdate=B2.needsUpdate=true}
  const smooth3=t=>{t=t<0?0:t>1?1:t;return t*t*(3-2*t)};
  function arrived(){const p=P.position;for(let i=0;i<14;i++){const a=i/14*6.283,v=.8+Math.random()*.9;light({out:1,x:goal[0],y:ground(...goal)+.3+Math.random()*.5,z:goal[1],vx:Math.cos(a)*v,vz:Math.sin(a)*v,T:.9+Math.random()*.5,w:a,s:.07+Math.random()*.09,hue:i%3?0:1,star:i%3===0?1:0})}
    if(QUEST.own)say(mark.n===BAG.LOST?'There it is.':mark.n?'You’ve reached '+mark.n+'.':'You’re there.');clear()}
  function clear(){mark=goal=steps=counting=null;sv.mark=null;keep();cross()}
  return{step,clear,inside,indoor,closest,around,/* done before the first picture, so nothing stutters when she needs it for the first time */ready:plan,get mark(){return mark},get goal(){return goal},
    /* r right, f up from the village square. It lands on the closest place you can walk to */
    set(r,f,n){look();const c=near(land,NR,NF,Math.floor(r-R1),Math.floor(f-F1));goal=spot(c);firm=homely(r,f);dodge(...goal);steps=new Int32Array(N).fill(FAR);counting=spread(steps,land,NR,c,more);counts(3);mark={r:c%NR+.5+R1,f:Math.floor(c/NR)+.5+F1,n:n||''};sv.mark=[mark.r,mark.f,mark.n];keep();due=.4;cross()},
    /* the whole way from here to there, every two metres */
    early(){look();plan()},
    way(x,z,r,f){look();const c=near(land,NR,NF,Math.floor(r-R1),Math.floor(f-F1)),was=risk,fw=firm;firm=homely(r,f);dodge(...spot(c));const D=count(land,NR,c,more),q=pieces(land,D,NR,NF,cellOf,spot,x,z,2400,spot(c));if(was)risk=was;firm=fw;return q?soften(q,1e9,2).map(([x,z])=>({x,z})):null},
    /* a few of them, all to the same place */
    ways(l,r,f){look();const c=near(land,NR,NF,Math.floor(r-R1),Math.floor(f-F1)),was=risk;dodge(...spot(c));const D=count(land,NR,c,more),o=l.map(p=>{const q=pieces(land,D,NR,NF,cellOf,spot,p.x,p.z,2400,spot(c));return q?soften(q,1e9,2).map(([x,z])=>({x,z})):null});if(was)risk=was;return o},
    /* for testing */
    dbg:()=>({leads,ways_,land,steps,NR,NF,R1,F1,lights,pieces,cellOf,spot,FAR})}})();
/* one window at a time. The scene goes dim behind it, and a tap out there puts it away */
const lazy=matchMedia('(prefers-reduced-motion:reduce)'),deskSize=()=>{const r=$('desk').getBoundingClientRect();return[r.width,r.height]};
function openWin(w){if(w===book&&book.hidden)SND.play('book.open');else if(w===chart&&chart.hidden)SND.play('map.open');else if(!w){if(!book.hidden)SND.play('book.close');if(!chart.hidden)SND.play('map.close')}for(const[q,b]of[[book,'bookb'],[chart,'mapb']]){q.hidden=q!==w;$(b).setAttribute('aria-expanded',q===w)}$('dim').classList.toggle('on',!!w);if(w!==chart)$('fly').hidden=true;if(w){showPanel(false);w===book?openBook():openMap()}}
for(const[q,b]of[[book,'bookb'],[chart,'mapb']])$(b).addEventListener('click',()=>openWin(q.hidden?q:null));
$('dim').addEventListener('click',()=>openWin(null));for(const b of document.querySelectorAll('.seal'))b.addEventListener('click',()=>openWin(null));
addEventListener('keydown',e=>{if(e.code==='Escape')openWin(null)});
addEventListener('resize',()=>{if(!book.hidden)openBook(true);if(!chart.hidden)openMap(true)});

/* a small hop when something lands in the book */
const nudge=i=>{const e=$(i);if(lazy.matches)return;if(e.hop)e.hop.cancel();e.hop=e.animate([{transform:'none'},{transform:'translateY(-4px) scale(1.12) rotate(-4deg)',offset:.35},{transform:'none'}],{duration:320,easing:'ease-out'})};

/* the picture on a devil's page is the devil itself. It holds still for a moment in good light and gets a contour in ink */
const PICS={},PIC=[300,340];
/* bare: only the devil itself, without the circle and the strokes around it */
function picture(k,bare){
  if(PICS[k]&&!bare)return PICS[k];
  const n=640,o=art.demon(k),u=art.U,e=art.EDGE.uRes.value,was=[u.uIn.value,u.tGlow.value,u.uGloom.value.w,u.uFar.value,scene.background,renderer.getClearAlpha(),e.x,e.y],bg=renderer.getClearColor(new THREE.Color()).clone(),off=[],none=new THREE.DataTexture(new Uint8Array(4),1,1,THREE.RGBAFormat);none.needsUpdate=true;
  o.g.children[1].visible=false;o.g.position.set(900,0,900);o.g.rotation.y=.52;scene.add(o.g);for(let i=0;i<50;i++)art.act(o,1/60,2+i/60,{calm:true});
  for(const q of scene.children)if(q!==o.g&&!q.isLight&&q.visible){q.visible=false;off.push(q)}
  const h=KINDS[k].h,d=Math.max(h,1.2)*4.6,c=new THREE.PerspectiveCamera(24,1,.1,200),t=.20;c.position.set(900+Math.sin(YAW)*Math.cos(t)*d,h*.5+Math.sin(t)*d,900+Math.cos(YAW)*Math.cos(t)*d);c.lookAt(900,h*.5,900);
  u.uIn.value=0;u.tGlow.value=none;u.uGloom.value.w=0;u.uFar.value=9000;e.set(n,n);scene.background=null;
  const rt=new(renderer.capabilities.isWebGL2?THREE.WebGLMultisampleRenderTarget:THREE.WebGLRenderTarget)(n,n),px=new Uint8Array(n*n*4);
  renderer.setClearColor(0,0);renderer.setRenderTarget(rt);renderer.clear();renderer.render(scene,c);renderer.readRenderTargetPixels(rt,0,0,n,n,px);renderer.setRenderTarget(null);renderer.setClearColor(bg,was[5]);
  [u.uIn.value,u.tGlow.value,u.uGloom.value.w,u.uFar.value,scene.background]=was;e.set(was[6],was[7]);for(const q of off)q.visible=true;
  scene.remove(o.g);o.g.traverse(m=>{if(m.geometry)m.geometry.dispose()});o.ms[0].dispose();rt.dispose();none.dispose();
  /* upside down and mixed with nothing at the edges: put that right, and find how big it is */
  const raw=document.createElement('canvas');raw.width=raw.height=n;const x=raw.getContext('2d'),im=x.createImageData(n,n),q=im.data;let x0=n,x1=0,y0=n,y1=0;const mean=[0,0,0];let m=0;
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=((n-1-j)*n+i)*4,b=(j*n+i)*4,A=px[a+3];if(!A)continue;for(let v=0;v<3;v++){q[b+v]=Math.min(255,px[a+v]*255/A);if(A>250)mean[v]+=px[a+v]}if(A>250)m++;q[b+3]=A;if(A>30){if(i<x0)x0=i;if(i>x1)x1=i;if(j<y0)y0=j;if(j>y1)y1=j}}
  x.putImageData(im,0,0);
  const[W,H]=PIC,s=Math.min(W*.90/(x1-x0),H*.84/(y1-y0)),w2=(x1-x0)*s,h2=(y1-y0)*s,X=(W-w2)/2,Y=H*.90-h2,pic=document.createElement('canvas'),g=pic.getContext('2d');pic.width=W*2;pic.height=H*2;g.scale(2,2);
  const put=(c,dx=0,dy=0)=>g.drawImage(c,x0,y0,x1-x0+1,y1-y0+1,X+dx,Y+dy,w2,h2);
  /* a wash of its color, a circle in ink, and a few strokes of shade under it */
  if(!bare){
  const f=g.createRadialGradient(W/2,H*.47,20,W/2,H*.47,W*.52);f.addColorStop(0,`rgba(${mean.map(v=>v/m|0)},.34)`);f.addColorStop(.72,`rgba(${mean.map(v=>v/m|0)},.20)`);f.addColorStop(1,`rgba(${mean.map(v=>v/m|0)},0)`);g.fillStyle=f;g.fillRect(0,0,W,H);
  g.strokeStyle='#6b4a5c';g.lineCap='round';g.globalAlpha=.75;for(const[r,l]of[[W*.455,2],[W*.425,1.1]]){g.lineWidth=l;g.beginPath();g.arc(W/2,H*.47,r,0,6.2832);g.stroke()}
  g.fillStyle='#6b4a5c';for(let i=0;i<8;i++){const a=i*.7854+.3927,r=W*.455,cx=W/2+Math.cos(a)*r,cy=H*.47+Math.sin(a)*r,R=i%2?6:9;g.beginPath();for(let v=0;v<8;v++){const b=a+v*.7854,l=v%2?R*.36:R;g.lineTo(cx+Math.cos(b)*l,cy+Math.sin(b)*l)}g.closePath();g.fill()}
  g.globalAlpha=.7;g.lineWidth=2;for(let i=0;i<9;i++){const v=i/8*2-1,l=w2*.46*Math.sqrt(1-v*v*.86);g.beginPath();g.moveTo(W/2-l*(.86+.14*Math.sin(i*7)),H*.905+v*8);g.lineTo(W/2+l*(.9+.1*Math.cos(i*5)),H*.900+v*8);g.stroke()}g.globalAlpha=1;}
  const ink=document.createElement('canvas');ink.width=ink.height=n;const y=ink.getContext('2d');y.drawImage(raw,0,0);y.globalCompositeOperation='source-in';y.fillStyle='#251b38';y.fillRect(0,0,n,n);
  for(let i=0;i<16;i++)put(ink,Math.cos(i*.3927)*2.6,Math.sin(i*.3927)*2.6);put(raw);if(!bare)PICS[k]=pic;return pic}

/* all the pages there are so far: the first one, it has been in there all along, then the ones that are with her, then the others she has met */
const PAGES=()=>['@',...sv.bound,...sv.met.filter(k=>!sv.bound.includes(k)&&PERK[k]&&PERK[k].n&&k!=='cherub')];
/* its page comes flying out of what's left of the wisps, and into the book */
function newPage(d){if(TUTOR.no('book')||!PERK[d.kind]||!PERK[d.kind].n)return;const k=d.kind;setTimeout(()=>{const p=d.g.position,[x,y]=onScreen(p.x,p.y+1.2,p.z),b=$('bookb').getBoundingClientRect(),e=document.createElement('div');e.className='leaf1';SND.play('page',{v:.9});SND.play('inked',{at:.5});e.innerHTML=badge(k)+'<i></i><i></i><i></i>';document.body.append(e);for(let i=0;i<4;i++)art.spark(p.x,p.y+1.2,p.z,[0xffe2a0,0xe3c8ff][i%2],4,1.8,.05);
    const X=b.left+b.width/2,Y=b.top+b.height/2,a=e.animate([{transform:`translate(${x}px,${y}px) translate(-50%,-50%) scale(.2) rotate(-30deg)`,opacity:0},{transform:`translate(${x}px,${y-66}px) translate(-50%,-50%) scale(1.15) rotate(6deg)`,opacity:1,offset:.28},{transform:`translate(${x}px,${y-70}px) translate(-50%,-50%) scale(1.1) rotate(-3deg)`,opacity:1,offset:.62},{transform:`translate(${X}px,${Y}px) translate(-50%,-50%) scale(.24) rotate(24deg)`,opacity:.9}],{duration:2100,easing:'cubic-bezier(.4,0,.3,1)'});a.onfinish=()=>{e.remove();nudge('bookb');if(!TUTOR.tale.acts&&!TALK.on())say('A new page in your book: '+KINDS[k].n+'.',3.4)}},900)}
/* the grimoire: on the left the devil, on the right what it does. Each one you have bound gets a page and a tab */
let leaf=null,turning=null,fresh=null;const[pageL,pageR]=document.querySelectorAll('#spread>.page'),leafEl=$('leaf');
function pagesOf(k){if(!k||k==='@'){const p=P.position,o=demons.filter(d=>d.mind&&d.mind.h.friend&&!d.fear&&d.g.visible).sort((a,b)=>dist2(a.g.position,p)-dist2(b.g.position,p))[0];return[`<div class="how"><canvas class="pic" data-k="${o&&dist2(o.g.position,p)<12?o.kind:'imp'}" width="${PIC[0]*2}" height="${PIC[1]*2}"></canvas><svg viewBox="0 0 150 170" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path stroke="#6a3557" stroke-width="3" stroke-dasharray="7.500 7" d="M66 26C30 30 3 62 5 100c3 36 35 59 72 58 38-1 67-29 68-65 1-36-22-62-54-67"/><path stroke="#6a3557" stroke-width="3" d="M101 16.500 89 26l10 11"/></svg></div>`,'<p class="tale hers own_">They aren’t evil. They’re ill. People’s fear finds them and clings to them. Take it off, stop, and let them breathe. If it wants to stay, draw a circle.</p>']}
  const on=sv.active===k,p=PERK[k],want=!on&&TUTOR.tale.swaps,only=!sv.bound.includes(k);return[`<canvas class="pic" width="${PIC[0]*2}" height="${PIC[1]*2}" role="img" aria-label="${KINDS[k].n}"></canvas><p class="tale hers">${p.l}</p>${p.f?`<p class="tale hers why_">${p.f}</p>`:''}`,`<h2>${KINDS[k].n}</h2><p><b>${p.n}</b>${p.d}.</p>${p.more&&Object.keys(berserk).length?`<p>${p.more}</p>`:''}${want?`<p class="one">Summon it, and ${sv.active?KINDS[sv.active].n+' goes home':'it comes along'}.</p>`:''}${only?'<p class="one">It isn’t yours yet. Help more of them, and one day it may come to you by itself.</p>':''}${TUTOR.tale.tired(k)?'<p class="one">It jumped in front of you. It has to rest until the morning.</p>':''}<button class="call${want?' want':''}"${only||TUTOR.tale.tired(k)?' hidden':''} data-k="${on?'':k}">${on?'Send away':'Summon'}${want?`<svg class="hand" viewBox="0 0 54 56" aria-hidden="true">${$('poke').innerHTML}</svg>`:''}</button>`]}
const lay=(el,html,k)=>{el.innerHTML=html;const c=el.querySelector('canvas');if(c)c.getContext('2d').drawImage(picture(k&&k!=='@'?k:c.dataset.k),0,0)};
function paintBook(){
  {/* it keeps its place under the bars while it's in her shadow, just darker */const k=pet?pet.kind:SHADE.who,e=$('pet');e.hidden=!k;e.classList.toggle('hid',!pet&&!!k);if(k&&$('petf').dataset.k!==k){$('petf').dataset.k=k;$('petf').innerHTML=badge(k);e.setAttribute('aria-label',KINDS[k].n)}}
  if(book.hidden)return;const P_=PAGES();if(!P_.includes(leaf))leaf=sv.active||sv.bound[0]||'@';
  $('freeall').hidden=!sv.bound.length;$('tabs').classList.toggle('many',P_.length>7);$('tabs').innerHTML=P_.map(k=>`<button class="tab${k===sv.active?' out':k==='@'||sv.bound.includes(k)?'':' only'}" role="tab" data-k="${k}" aria-selected="${k===leaf}" aria-label="${k==='@'?'The first page':KINDS[k].n}">${k==='@'?'<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#ffe2a0" stroke="#251b38" stroke-width="2" stroke-linejoin="round" d="M20 5A12 12 0 1 0 27 21 10 10 0 0 1 20 5Z"/><path fill="#fff4d6" d="M24.500 8l1 2.500 2.500 1-2.500 1-1 2.500-1-2.500-2.500-1 2.500-1Z"/></svg>':badge(k)}${k===sv.active?'<svg class="on" viewBox="0 0 20 20" aria-hidden="true"><path fill="#ffc46b" stroke="#251b38" stroke-width="2" stroke-linejoin="round" d="M10 2l2.100 5.900L18 10l-5.900 2.100L10 18l-2.100-5.900L2 10l5.900-2.100Z"/></svg>':''}</button>`).join('');
  if(!turning){const[a,b]=pagesOf(leaf);lay(pageL,a,leaf);lay(pageR,b,leaf)}}
/* going on, the right page lifts and lands on the left. Going back, the left one lands on the right */
function turnTo(k){if(!k||k===leaf||turning)return;SND.play('page');const old=leaf,on=PAGES().indexOf(k)>PAGES().indexOf(old),[oa,ob]=pagesOf(old),[na,nb]=pagesOf(k);leaf=k;if(lazy.matches)return paintBook();
  const[f,b]=leafEl.children;f.innerHTML='<div class="page r"></div>';b.innerHTML='<div class="page l"></div>';lay(f.firstChild,on?ob:nb,on?old:k);lay(b.firstChild,on?na:oa,on?k:old);
  lay(pageL,on?oa:na,on?old:k);lay(pageR,on?nb:ob,on?k:old);leafEl.hidden=false;turning=leafEl.animate([{transform:`rotateY(${on?0:-180}deg)`},{transform:`rotateY(${on?-180:0}deg)`}],{duration:430,easing:'cubic-bezier(.45,.05,.35,1)'});turning.onfinish=()=>{turning=null;leafEl.hidden=true;paintBook()};paintBook()}
/* leather, gold corners, a ribbon, and two pages with a few more under them */
function binding(w,h){const m=w/2,side=s=>(d,e)=>{const x=m+s*(m-12+d),a=m+s*w*.12,b=m+s*w*.30,t=11+e,u=h-13+e;return`M${m} ${t+8}C${a} ${t-3} ${b} ${t-3} ${x} ${t+2}V${u+2}C${b} ${u-3} ${a} ${u-3} ${m} ${u+8}Z`},c=(x,y,a,b)=>`<path transform="translate(${x} ${y})scale(${a} ${b})" fill="#eeb062" stroke="#251b38" stroke-width="1.800" d="M2 27V13A11 11 0 0 1 13 2H27C25.500 9 21 10.500 17 13 13.500 16 13 24 2 27Z"/><circle cx="${x+a*9.500}" cy="${y+b*9.500}" r="1.900" fill="#a86a35"/>`;
  return`<defs><linearGradient id="lea" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8260b4"/><stop offset=".5" stop-color="#6d4c9e"/><stop offset="1" stop-color="#4f3680"/></linearGradient>${['a','b'].map((q,i)=>`<linearGradient id="pg${q}" x1="${i}" x2="${1-i}"><stop offset="0" stop-color="#f2e1b6"/><stop offset=".55" stop-color="#f7ecd0"/><stop offset=".84" stop-color="#efdcae"/><stop offset="1" stop-color="#c9a873"/></linearGradient>`).join('')}</defs>
<rect x="1.300" y="1.300" width="${w-2.6}" height="${h-2.6}" rx="13" fill="url(#lea)" stroke="#251b38" stroke-width="2.600"/><path fill="#402c66" d="M${m-12} 2.600h24v${h-5.2}h-24Z"/><path fill="none" stroke="#eeb062" stroke-width="1.700" d="M${m-12} 6.500h24M${m-12} ${h-6.5}h24"/><path fill="#cf4a72" stroke="#251b38" stroke-width="2.200" stroke-linejoin="round" d="M${m-7} ${h-22}v42l6.500-5.500 6.500 5.500v-42Z"/>
${[-1,1].map(s=>[[4.500,3,'#c9a56b'],[3,2,'#dabb84'],[1.500,1,'#e9d3a2'],[0,0,s<0?'url(#pga)':'url(#pgb)']].map(([d,e,f])=>`<path fill="${f}" stroke="#7d5945" stroke-width="${d?.8:1.3}" d="${side(s)(d,e)}"/>`).join('')).join('')}<path fill="none" stroke="#7d5945" stroke-width="1.200" d="M${m} 19V${h-5}"/>${c(0,0,1,1)}${c(w,0,-1,1)}${c(0,h,1,-1)}${c(w,h,-1,-1)}`}
function openBook(again){const[w,h]=deskSize(),W=Math.round(Math.min(w-4,540)),free=sv.bound.length?52:0,H=Math.round(Math.max(236,Math.min(W*.80,340,h-46-free)));$('spread').style.width=W+'px';$('spread').style.height=H+'px';$('book').style.width=W+'px';const c=$('cover');c.setAttribute('viewBox',`0 0 ${W} ${H}`);c.innerHTML=binding(W,H);
  if(!again){leaf=fresh||sv.active||leaf;fresh=null;if(!lazy.matches)book.animate([{transform:'translateY(26px) scale(.9)',opacity:0},{transform:'none',opacity:1}],{duration:210,easing:'cubic-bezier(.2,.9,.3,1.15)'})}paintBook()}
$('tabs').addEventListener('click',e=>{const b=e.target.closest('.tab');if(b)turnTo(b.dataset.k)});
{let x=null;const s=$('spread');s.addEventListener('pointerdown',e=>{x=e.clientX});s.addEventListener('pointerup',e=>{const d=e.clientX-x;if(x!==null&&Math.abs(d)>36)turnTo(PAGES()[PAGES().indexOf(leaf)+(d<0?1:-1)]);x=null})}
$('spread').addEventListener('click',e=>{const b=e.target.closest('.call');if(!b)return;if(b.dataset.k){/* the book closes, and then she calls it */TUTOR.tale.swapped();CALL.from(b.dataset.k);openWin(null)}else summon(null)});
/* TEMPORARY, for testing: empties the grimoire so devils can be bound again. Wisps are kept */
$('freeall').addEventListener('click',()=>{sv.bound=[];summon(null);openBook(true)});

/* the map: she unrolls it, and her hat stands where she is */
let inked=0;
/* it is drawn once for the size of the screen. On a phone held sideways it is wider than high, and slides up and down between its ends */
/* room for the button below the map */const FLY=$('fly'),flat_=()=>innerWidth>innerHeight&&innerHeight<600;
function inkMap(){let[w,h]=deskSize();const A=CHART.H/CHART.W,low=!FLY.hidden&&!flat_()?58:0;h-=low;chart.style.marginBottom=low?low+'px':'';let W=Math.min(w-22,(h-34)/A,760);const roll=W<300;if(roll)W=Math.min(w-22,470);W=Math.round(W);const k=W/CHART.W*Math.min(devicePixelRatio||1,3);if(Math.abs(inked-k)>.02){CHART.draw($('ink'),k);inked=k}return[W,Math.round(Math.min(W*A,h-34)),Math.round(W*A),roll]}
/* home on the wind: not in a fight, not in the middle of something, and not from her own doorstep */
function flyStep(){const on=!chart.hidden&&TUTOR.tale.canFly;if(on){const t=TUTOR.tale.flyTo==='town'?'Travel to the village':'Travel home';if(FLY.lastChild.textContent!==t)FLY.lastChild.textContent=t}if(FLY.hidden===!on)return on;FLY.hidden=!on;return on}
FLY.addEventListener('click',()=>{if(FLY.hidden)return;openWin(null);TUTOR.tale.flyHome()});
function openMap(again){flyStep();const[W,H,L,roll]=inkMap();$('sheet').style.width=W+'px';$('sheet').style.height=H+'px';/* right below it, where it will be once it's unrolled */if(!FLY.hidden&&!flat_()){const r=$('desk').getBoundingClientRect(),h=H+35;FLY.style.top=Math.min(innerHeight-54,r.top+(r.height-58-h)/2+h+12).toFixed(0)+'px'}$('land').style.height=L+'px';mapStep();chartFear();if(!again||roll)$('sheet').scrollTop=parseFloat($('hat').style.top)/100*L-H/2;
  if(!again&&!lazy.matches)$('sheet').animate([{height:'26px'},{height:H+'px'}],{duration:360,easing:'cubic-bezier(.22,.85,.3,1)'})}
/* inside the coven the hat hangs over the house */
function mapStep(){if(chart.hidden){if(!FLY.hidden)FLY.hidden=true;return}flyStep();const p=room&&NAVE.in?NAVE.outside:P.position,r=room&&!NAVE.in?-91:RT.x*p.x+RT.z*p.z,f=room&&!NAVE.in?-88:F.x*p.x+F.z*p.z,s=$('hat').style;s.left=CHART.X(r)/CHART.W*100+'%';s.top=(CHART.Y(f)-(room&&!NAVE.in?25:0))/CHART.H*100+'%'}
const campAt=()=>[CHART.X(TUTOR.tale.FIRE[0]),CHART.Y(TUTOR.tale.FIRE[1])],campMark=()=>{if(!sv.camp)return'';const[x,y]=campAt();return`<svg class="camp" viewBox="0 0 44 34" style="left:${(x/CHART.W*100).toFixed(2)}%;top:${(y/CHART.H*100).toFixed(2)}%"><path d="M4 29L16 6l11 20" fill="#f3e2b9" stroke="#43283f" stroke-width="2.400" stroke-linejoin="round" stroke-linecap="round"/><path d="M13.500 2.500L16 6l3-3.500M16 6l-3 23M4 29h9" fill="none" stroke="#43283f" stroke-width="2.100" stroke-linecap="round"/><path d="M34 12c1 5 6 7 6 12 0 4-3 6-6.500 6S27 28 27 24c0-3 2-4 2.500-7 2 1 2.500 2 3 3.500 1.500-2 2-5 1.500-8.500Z" fill="#d9622b" stroke="#43283f" stroke-width="2.100" stroke-linejoin="round"/><path d="M27 31.500l13 1.500M28 33l11-3" stroke="#43283f" stroke-width="2" stroke-linecap="round"/></svg>`};
/* dark smoke over the places where one has gone berserk, as far as she knows. It moves aside a little where a name would be under it */
let darks=[];function chartFear(){const l=darks=[...Object.values(berserk).filter(b=>WORRY.known(b)&&!b.guest),...TUTOR.tale.spots],q=11*CHART.W/($('land').clientWidth||360);l.forEach((b,i)=>{const x=CHART.X(b.r),y=CHART.Y(b.f)-q*.6;b.on=[x,y];for(let n=0;n<240;n++){const r=q*.14*Math.floor((n+15)/16),a=n*.3927,X=x+Math.sin(a)*r,Y=y+Math.cos(a)*r;if(CHART.bare(X,Y,q*.8)&&!l.some((o,j)=>j<i&&Math.hypot(o.on[0]-X,o.on[1]-Y)<q*1.7)){b.on=[X,Y];break}}});
  $('fears').className=l.length>9?'many':'';$('fears').innerHTML=campMark()+l.map(b=>`<svg viewBox="0 0 24 24" style="left:${(b.on[0]/CHART.W*100).toFixed(2)}%;top:${(b.on[1]/CHART.H*100).toFixed(2)}%"><use href="#wisp"/></svg>`).join('')+BAG.pins().map(p=>`<svg class="grows" viewBox="-7 -7 78 78" style="left:${(CHART.X(p.r)/CHART.W*100).toFixed(2)}%;top:${(CHART.Y(p.f)/CHART.H*100).toFixed(2)}%"><circle cx="32" cy="32" r="36" fill="#fff1d9" stroke="#251b38" stroke-width="4"/><g transform="translate(8 8) scale(.75)">${BAG.pic(p.k)}</g></svg>`).join('')}
/* tap the map to put a cross on it, and tap the cross to take it away. A name takes you to that place, and so does the smoke */
function cross(){const m=TRAIL.mark,e=$('cross');e.style.display=m?'':'none';$('maphint').textContent=sv.lost.length&&!m?'The bundle is what you dropped. Tap it to go there.':BAG.pins().length&&!m?'The pictures show where things grow. Tap one to go there.':m?'Follow the lights. Tap the cross to remove it.':'Tap a place to go there'+(darks.length?', or one of the dark spots.':'.');if(!m)return;e.style.left=CHART.X(m.r)/CHART.W*100+'%';e.style.top=CHART.Y(m.f)/CHART.H*100+'%';if(!chart.hidden&&!lazy.matches)for(const[i,q]of[...e.querySelectorAll('.x')].entries())q.animate([{strokeDashoffset:30},{strokeDashoffset:0}],{duration:150,delay:i%2*130,fill:'backwards',easing:'ease-out'})}
$('land').addEventListener('click',e=>{const b=$('land').getBoundingClientRect(),x=(e.clientX-b.left)/b.width*CHART.W,y=(e.clientY-b.top)/b.height*CHART.H,m=TRAIL.mark;if(m&&Math.hypot(x-CHART.X(m.r),y-CHART.Y(m.f))*b.width/CHART.W<24)return QUEST.off();for(const f of darks)if(f.on&&Math.hypot(x-f.on[0],y-f.on[1])*b.width/CHART.W<17)return QUEST.mine(f.r,f.f,'the dark spot');for(const p of BAG.pins())if(Math.hypot(x-CHART.X(p.r),y-CHART.Y(p.f))*b.width/CHART.W<20)return QUEST.mine(p.r,p.f,p.n);if(sv.camp){const[a,c]=campAt();if(Math.hypot(x-a,y-c)*b.width/CHART.W<18)return QUEST.mine(TUTOR.tale.FIRE[0],TUTOR.tale.FIRE[1]-1.6,'the hunter’s fire')}const n=CHART.nameAt(x,y);QUEST.mine(...(n?[n.r,n.f]:CHART.world(x,y)),n&&n.n)});
/* ================= the way he went =================
   A dotted line draws itself on the map, and the paper comes closer while it does. l: the points of it, {x, z}. It's there until the map is closed.
   says: what she thinks when she sees it. It comes out of her hat */
const WAYLINE=(()=>{let e=null,on=false,t=0,dots=[];const land=$('land'),NS='http://www.w3.org/2000/svg',T0=.75,GAP=.085;
  function clear(){if(e)e.remove();e=null;dots=[];if(on){land.style.transition='none';land.style.transform='';$('hat').style.scale='';$('maphint').style.visibility='';MIND.off()}on=false}
  function show(l){clear();on=true;t=0;const q=l.map(p=>[CHART.X(RT.x*p.x+RT.z*p.z),CHART.Y(F.x*p.x+F.z*p.z)]),o=[q[0]];let d=0;for(let i=1;i<q.length;i++){let[a,b]=q[i-1];const[c,f]=q[i];for(;;){const m=Math.hypot(c-a,f-b);if(d+m<4.6){d+=m;break}const u=(4.6-d)/m;a+=(c-a)*u;b+=(f-b)*u;d=0;o.push([a,b])}}
    e=document.createElementNS(NS,'svg');e.setAttribute('viewBox',`0 0 ${CHART.W} ${CHART.H}`);e.setAttribute('aria-hidden','true');e.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible';
    for(const[x,y]of o){const c=document.createElementNS(NS,'circle');c.setAttribute('cx',x.toFixed(1));c.setAttribute('cy',y.toFixed(1));c.setAttribute('r',1.45);c.setAttribute('fill','#b3243f');c.setAttribute('stroke','#fdf0cf');c.setAttribute('stroke-width',.9);c.setAttribute('paint-order','stroke');c.style.display='none';e.append(c);dots.push(c)}land.append(e);
    /* closer: all of it in the picture, a bit above the middle */
    const W=land.clientWidth,L=land.clientHeight,s=$('sheet'),H=s.clientHeight,k=W/CHART.W,xs=o.map(p=>p[0]*k),ys=o.map(p=>p[1]*k),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),z=Math.max(1,Math.min(2.3,W*.66/(x1-x0),H*.50/(y1-y0))),lim=(v,a,b)=>v<a?a:v>b?b:v,tx=lim(W/2-(x0+x1)/2*z,W-W*z,0),ty=lim(s.scrollTop+H*.40-(y0+y1)/2*z,s.scrollTop+H-L*z,s.scrollTop);
    land.style.transformOrigin='0 0';land.style.transition=lazy.matches?'none':'transform .9s cubic-bezier(.4,0,.2,1)';land.style.transform=`translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px) scale(${z.toFixed(3)})`;$('hat').style.transformOrigin='50% 95%';$('hat').style.scale=(1.15/z).toFixed(3);$('maphint').style.visibility='hidden'}
  function step(dt){if(!on)return;if(chart.hidden){clear();return}const n=Math.floor((t-T0)/GAP);t+=dt;const m=Math.floor((t-T0)/GAP);for(let i=Math.max(0,n+1);i<=m&&i<dots.length;i++){dots[i].style.display='';if(i%3===0)SND.play('tap',{v:.22,r:1.25+i*.006,gap:0})}}
  const head_=()=>{const b=$('hat').getBoundingClientRect();return[b.left+b.width/2,b.top,chart.querySelector('.seal').getBoundingClientRect().left-3]};
  function says(s){if(on)MIND.think(s,3.3,head_)}
  return{show,step,says,clear,get on(){return on},get done(){return on&&t>T0+dots.length*GAP+.5}}})();
/* the letters are drawn too, so it waits for their font. Then it is ready before she first unrolls it */
try{document.fonts.load('700 20px "Almendra"').then(()=>{inked=0;chart.hidden?inkMap():openMap(true)})}catch(e){}
addEventListener('keydown',e=>{if(e.repeat)return;if(e.code==='KeyB'||e.code==='KeyE'){const d=stunned();if(d&&(d.stun||!unrest()))choose(!d.stun,d)}});
function petHud(dt){
  riteHud(dt);
  for(const q of demons)if(q.stun&&!q.bye&&q.ash===undefined){const[x,y]=onScreen(q.g.position.x,q.k.h*.85,q.g.position.z);for(let i=0;i<3;i++){const a=now2*4+i*2.094;twinkle(x+Math.cos(a)*21,y+Math.sin(a)*7,6.5,'#ffe08a')}}
  const full=pet?PERK[pet.kind].cd*T.ccd:1;$('petb').style.width=(pet?100*(1-Math.min(1,pet.cd/full)):0)+'%';$('pet').classList.toggle('ready',!!pet&&pet.cd<=0)}
if(sv.active){summon(sv.active);/* nobody has to hear about that while the page opens */sayT=0;tipEl.classList.add('gone')}paintBook();
/* one of every kind is painted while the game loads, so the first meeting never stutters */
for(const kind in NATURE)newBody({kind,pack:0,x:0,z:0})
/* testing: jump straight to a place */
const JUMPS=[['The apothecary'],['Outside the apothecary',-88.8,-90.1],['The village',.4,-7.9],['The church green',-29.5,-70.5],['Churchyard',-12.4,-73.6],['The last lantern',-7,71],['Lakeside',51.6,-122.1],['Travelling show',94.9,-111.1],['Far farm',153.1,-25.7],['The meadow',117.9,67.9],['The gorge',49.4,50.4],['The mill',-48,77],['Berry woods',-114.1,-15],['The marsh',-140.1,-74.1],['Standing stones',-182,200],['Ember fields',8,222],['The old ruin',147,257.5],['Waterfall',-68.6,300.6],['Make it night',0,0,null,()=>{DAY.to(2);say('It’s night.',2)}],['Make it day',0,0,null,()=>{DAY.to(0);say('It’s day.',2)}],['Somebody had a fright',0,0,null,()=>WORRY.again()]];
const LESSONS=['The boat','The dock','The bushes','The fight','After the fight'];
/* as somebody who has just seen her new place for the first time */
const JOB=n=>{TUTOR.stop();TUTOR.quit();TUTOR.forget();TUTOR.give('home');sv.bound=[];summon(null);MILL.again();if(n)MILL.set(n)};
JUMPS.unshift(...LESSONS.map((n,i)=>['The road: '+n.replace(/^The /,'the '),0,0,null,()=>{if(!i)return anew();sv.bound=[];summon(null);MILL.again();TUTOR.begin(i)}]),...TUTOR.tale.ORDER.map(i=>['Story: '+TUTOR.tale.PARTS[i][0],0,0,null,()=>TUTOR.tale.jump(i)]));
JUMPS.unshift(['Everything to wear, all dyes and recipes',0,0,null,()=>{for(const k of['hat','coat','neck'])for(const v of OUTFIT_[k])if(v!=='none'&&!['hat:witch','coat:witch','neck:scarf'].includes(k+':'+v))gets(k+':'+v);for(const k in BAG.BOOK){if(BAG.BOOK[k].lock)BAG.teach(k);if(BAG.part(k)==='dye')gets(k)}say('It’s all yours. The wardrobe is upstairs at home.',4)}]);
$('go').innerHTML=JUMPS.map(([n],i)=>`<button data-i="${i}">${n}</button>`).join('');
$('go').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||me.down)return;const[,r,f,first,go]=JUMPS[b.dataset.i];showPanel(false);if(go)return go();travel(()=>{TUTOR.stop();TUTOR.quit();TUTOR.tale.halt();if(first)first();if(r===undefined)goHome();else goOut(RT.x*r+F.x*f,RT.z*r+F.z*f,Math.PI/4)})});

/* ---------- loop ---------- */
/* if a phone can't keep up, draw at a lower resolution, one step at a time. If a step doesn't help, undo it and leave things alone */
const pace={n:-90,sum:0,step:0,was:0,off:false};
function keepPace(ms){
  if(pace.off||ms>250||++pace.n<=0)return;pace.sum+=ms;if(pace.n<75)return;
  const avg=pace.sum/75,set=k=>{pace.step=k;renderer.setPixelRatio(Math.min(devicePixelRatio,2)*[1,.8,.62][k])};pace.n=pace.sum=0;
  if(pace.was&&avg>pace.was*.92){set(pace.step-1);pace.off=true;return}
  if(avg<21||pace.step===2){pace.off=true;return}
  pace.was=avg;set(pace.step+1);pace.n=-15}
/* another place can be heavier to draw, so it is measured again */
function rearm(){pace.n=-45;pace.sum=pace.was=0;pace.off=false}
const stepsIn=dt=>Math.max(1,Math.ceil(dt*60-.35));
let last=performance.now(),first=true;
/* the next picture is asked for first: whatever goes wrong in this one, there will be another */
function frame(now){requestAnimationFrame(frame);try{frame_(now)}catch(e){slip(e)}}
function frame_(now){if(HOME.on||first&&HOME.first(now,()=>{last=performance.now()})){HOME.frame(now);return}
  if(first){first=false;if(room===false)goHome();TUTOR.boot();document.body.classList.remove('fresh')}keepPace(now-last);pad.f+=(Math.min(now-last,90)-pad.f)*.15;const dt=Math.max(0,Math.min((now-last)/1000,.1));last=now;sv.time+=dt;
  /* a phone that manages 30 pictures a second takes two steps for each, so it plays exactly like one that manages 60 */
  const go=TUTOR.clock(dt);for(let n=stepsIn(dt),i=1;i<=n;i++)update(go/n,i===n?go:null);
  try{drawPad(dt);drawCombat(dt)}catch(e){slip(e)}EARS.frame(dt);renderer.render(scene,cam)}
fearT=0;fearStep(0);if(sv.mine)QUEST.mine(...sv.mine);cross();goHome();requestAnimationFrame(frame);
}
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
}
</script>
</body>
</html>
