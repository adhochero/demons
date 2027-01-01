const FOLK=(()=>{
  const RG=Math.PI/180,K=300;
  /* the witch's head, made wider, taller or heavier in the jaw */
  const RINGS=[[-.006,.130,.128,.098],[.040,.232,.226,.060],[.125,.302,.276,.030],[.265,.313,.292,.010],[.420,.232,.222,-.008]];
  const skull=({w=1,h=1,jaw=1,cheek=1,top=1,chin=0}={})=>{const m=[jaw,(jaw+cheek)/2,cheek,(cheek+top)/2,top];return[...RINGS.map(([y,r,rz,z],i)=>({y:y*h-(i?0:chin),r:r*w*m[i],rz:rz*(m[i]*.6+.4),z})),{y:.500*h,r:.125*w*top,rz:.120,z:-.012},{y:.522*h,r:0,z:-.012}]};
  /* how wide something is at a height */
  const at=(R,y)=>{let i=1;while(i<R.length-1&&R[i].y<y)i++;const a=R[i-1],b=R[i],t=clamp((y-a.y)/(b.y-a.y||1)),f=(k,d)=>lerp(a[k]===undefined?d(a):a[k],b[k]===undefined?d(b):b[k],t);return{r:f('r'),rz:f('rz',q=>q.r),z:f('z',()=>0)}};
  const spot=(R,a,y,off=0)=>{const q=at(R,y);return[Math.sin(a)*(q.r+off),y,Math.cos(a)*(q.rz+off)+q.z]};
  /* a piece of cloth that lies on a body. cols: angles, rows: heights from the top, wide(y): how far around it reaches there, low(a): how much further down it hangs */
  const panel=(R,cols,rows,c,{off=.016,wide=()=>1,low=()=>0,uv=null,tint=null}={})=>{const L=rows.length-1,o=quilt(cols.map((d,i)=>rows.map((y,j)=>{const yy=j===L?y-low(d):y,a=d*wide(y)*RG,q=spot(R,a,yy,off*(1+j*.25));return[...q,...(uv?[lerp(uv[0],uv[2],i/(cols.length-1)),lerp(uv[1],uv[3],j/L)]:EMPTY),0]})),c,0);
    if(tint)for(let i=0;i<o.g.length;i++){const C=tint(o.p[i*3+1]);for(let j=0;j<3;j++)o.t[i*3+j]=C[j]}return o};
  /* hair that lies on the head: each column runs from the crown to the hairline. H: the head, line: [angle, height, how far it stands off] */
  const comb=(H,line,c,{top=.545,round=0,tint=null}={})=>{if(round)line=[...line.filter(q=>Math.abs(q[0])<=101),...round.map(([a,y,o])=>[a,y,o])];const h=H[H.length-1].y/.522,o=quilt(line.map(([d,y,off=.026])=>{const a=d*RG,r=[[0,top*h,-.012,...EMPTY,0]];for(const q of[.485*h,.420*h,.300*h].filter(q=>q>y+.030))r.push([...spot(H,a,q,off+.004),...EMPTY,0]);r.push([...spot(H,a,y,off),...EMPTY,0]);return r}),c,round);
    if(tint)for(let i=0;i<o.g.length;i++){const C=tint(o.p[i*3+1]);for(let j=0;j<3;j++)o.t[i*3+j]=C[j]}return o};
  const ball=(o,x,y,z,r,c,{n=6,f=.85,d=null}={})=>o.loft(n,[{y:y-r*f,r:0,x,z,c:d||c},{y:y-r*f*.55,r:r*.84,x,z,c:d||c},{y:y+r*f*.30,r:r*.95,x,z,c},{y:y+r*f*.82,r:r*.55,x,z,c},{y:y+r*f,r:0,x,z,c}],{turn:x*9+z*7});
  const bead=(o,x,y,z,r,c,n=4)=>o.loft(n,[{y:y-r,r:0,x,z,c},{y,r,x,z},{y:y+r,r:0,x,z,c:mixc(c,0xffffff,.25)}]);
  const ears=(H,c,{y=.185,s=.050}={})=>{const o=clay();for(const q of SD){const e=at(H,y);o.loft(5,[{y:y-s*.95,r:0,x:q*(e.r-.012),z:.006,c:mixc(c,0x9c4a38,.35)},{y:y-s*.1,r:s*.42,rz:s*.78,x:q*(e.r+.012),z:-.002,c},{y:y+s*.55,r:s*.50,rz:s*.80,x:q*(e.r+.018),z:-.008,c},{y:y+s*1.05,r:0,x:q*(e.r-.004),z:-.004,c}])}return blank(o)};
  /* two boots, and trouser legs if you see them */
  const feet=(x,y,c,cl,{s=1,leg=0,r=.10,lc=0,lcl=0}={})=>SD.map(q=>{const o=blank(clay().tube(5,[[0,-y+.200*s,-.005,.098*s],[0,-y+.075*s,.005,.094*s],[0,-y+.038*s,.095*s,.070*s],[0,-y+.088*s,.205*s,0]],[cl,c,c,cl],{up:[1,0,0]}));if(leg)o.add(blank(clay().loft(6,[{y:-y+.125*s,r:Math.max(r,.116*s),c:lc},{y:.03,r:Math.max(r*1.08,.112*s),c:lcl||lc}])),ID);return{x:q*x,y,o}});
  /* an arm that bends. P: shoulder, elbow, wrist, fingertips. The sleeve ends at the wrist unless it's rolled up */
  const arm=(P,{c,cl=c,skin,r=.066,cuff=.080,hand=.058,roll=0,end=null})=>{const[a,b,d,e]=P,m=(u,v,t)=>u.map((q,i)=>lerp(q,v[i],t)),el=roll?m(a,b,.92):b,o=clay();
    if(roll)o.tube(5,[[...a,r*.9],[...m(a,b,.5),r*1.35],[...el,r*1.45],[...m(b,d,.10),r*1.40]],[cl,c,c,c]).tube(5,[[...m(a,b,.8),r*.7],[...b,r*1.0],[...m(b,d,.55),r*1.05],[...d,r*.82]],skin);
    else o.tube(5,[[...a,r*1.02],[...m(a,b,.9),r*1.22],[...m(b,d,.35),(r*1.6+cuff)/2.6],[...d,cuff]],[cl,c,c,end||c]);
    if(hand)o.tube(5,[[...m(b,d,.9),hand*.72],[...m(d,e,.35),hand*1.04],[...m(d,e,.78),hand*.95],[...e,0]],[mixc(skin,0x9c5a48,.18),skin,skin,skin]);return blank(o)};
  /* ---- faces: calm, blink, scared, happy ---- */
  /* the camera looks down on them, and from up there a straight brow looks like a frown. So they fall off a little toward the outside */
  const brow=(p,x,y,s,len,w,tilt,bow,c)=>swash(p,[[x-s*len*.52,y-tilt*.65-1.5],[x+s*len*.02,y-bow],[x+s*len*.55,y+tilt*.65+2.5]],t=>w*(.62+.55*Math.sin(.4+t*2.0)),css(c));
  const face=(p,l,m,F)=>{const E=F.eye,X=E.x,Y=-E.y,a=E.a,b=E.b;
    p.fillStyle=css(F.skin);p.fillRect(-150,-190,300,240);
    p.fillStyle=fade(p,0,-F.shade[0],0,-F.shade[1],[0,F.dark,F.shade[2]],[1,F.dark,0]);p.fillRect(-150,-190,300,190-F.shade[1]);
    p.fillStyle=fade(p,0,-7,0,9,[0,F.dark,0],[1,F.dark,.55]);p.fillRect(-150,-7,300,60);
    if(F.under)F.under(p,m);
    for(const s of SD){p.fillStyle=css(F.blush,m===3?F.red+.18:F.red);p.beginPath();p.ellipse(s*(X+F.cheek[0]),-F.cheek[1],F.cheek[2],F.cheek[2]*.5,s*-.10,0,TAU);p.fill()}
    for(const s of SD){const x=s*X,k=E.lid||{};
      if(m===1)shutP(p,x,Y+b*.10,a*.98,b*.86,s,F.lash);
      else if(m===3)shutP(p,x,Y+b*.16,a*.98,b*1.15,s,F.lash,1);
      else if(m===2)eyeW(p,l,x,Y-b*.04,a,b*1.06,s,F,{...k,inn:.05,out:.13,arch:.10,rx:(k.rx||.62)*.66,ry:(k.ry||.90)*.66,pup:[.42,.46],look:[0,.04]});
      else eyeW(p,l,x,Y,a,b,s,F,{inn:.11,out:.32,arch:.205,...k});
      const B=F.brow;if(B)brow(p,x+s*(B.x||0),Y-b-B.y-(m===3?3.5:m===2?5:0),s*1,B.len,B.w*(s>0?B.right||1:1),m===2?7:m===3?-1.5:B.tilt||0,m===3?5.5:B.bow,B.c)}
    if(F.nose!==0){p.fillStyle=css(F.noseC||F.dark,.85);p.beginPath();p.ellipse(0,-(F.nose||42),2.6,1.7,0,0,TAU);p.fill()}
    const y=-F.mouth.y,w=F.mouth.w,ink=F.ink||0x7c2a34;
    if(m===2){p.fillStyle=css(ink);p.beginPath();p.ellipse(0,y+1,w*.52,w*.60,0,0,TAU);p.fill();p.fillStyle=css(0xf07f7a);p.beginPath();p.ellipse(0,y+w*.34,w*.32,w*.20,0,0,TAU);p.fill()}
    else if(m===3){p.fillStyle=css(ink);p.beginPath();p.moveTo(-w*1.15,y-4);p.quadraticCurveTo(0,y,w*1.15,y-4);p.quadraticCurveTo(w*.9,y+12,0,y+12.6);p.quadraticCurveTo(-w*.9,y+12,-w*1.15,y-4);p.fill();p.fillStyle=css(0xf07f7a);p.beginPath();p.ellipse(0,y+9,w*.52,3,0,0,TAU);p.fill();if(F.tooth)F.tooth(p,y-1)}
    else F.mouth.draw?F.mouth.draw(p,y,w,ink):lineP(p,[[-w,y],[-w*.42,y+3.8],[w*.34,y+3.6],[w,y-1]],2.3,ink);
    if(F.over)F.over(p,m,l)};
  const lump=(o,x,y,z,r,c,d,n=5)=>o.loft(n,[{y:y-r*.80,r:0,x,z,c:d},{y:y-r*.30,r:r*.98,x,z,c:mixc(d,c,.45)},{y:y+r*.42,r:r*.84,x,z,c},{y:y+r*.86,r:0,x,z,c:mixc(c,0xffffff,.18)}],{turn:x*11+z*5});
  /* a soft spot */
  const soft=(p,x,y,a,b,t,c,k)=>{p.save();p.translate(x,y);p.rotate(t);p.scale(a,b);const g=p.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,css(c,k));g.addColorStop(.45,css(c,k*.75));g.addColorStop(1,css(c,0));p.fillStyle=g;p.beginPath();p.arc(0,0,1,0,TAU);p.fill();p.restore()};
  const wrapUV=(o,y0,y1,w=510)=>{for(let i=0;i<o.g.length;i++){o.u[i*2]=(1+o.u[i*2]*w)/512;o.u[i*2+1]=lerp(238,104,clamp((o.p[i*3+1]-y0)/(y1-y0)))/512}return o};
  const nose=(z,y,r,c,d,{n=5,h=1}={})=>blank(clay().loft(n,[{y:y-r*.95*h,r:0,z:z-.004,c:d},{y:y-r*.35*h,r,rz:r*.90,z:z+.006,c:d},{y:y+r*.55*h,r:r*.86,rz:r*.82,z,c},{y:y+r*1.35*h,r:0,z:z-r*.42,c}]));
  /* the sign of the Order: the round window of the church. From a little way off it looks like an eye */
  const SIGN=[440,108,64],sign=p=>{const[x0,y0,w]=SIGN,x=x0+w/2,y=y0+w/2,R=w/2;const d=(r,c)=>{p.fillStyle=css(c);p.beginPath();p.arc(x,y,r,0,TAU);p.fill()};d(R*1.1,0xb8762b);d(R*.98,0xf6c35a);d(R*.76,0x4a1f38);for(let i=0;i<8;i++){const a=i/8*TAU;p.save();p.translate(x,y);p.rotate(a);p.fillStyle=css(i%2?0xfff0cf:0xf2a24a);p.beginPath();p.ellipse(0,-R*.50,R*.15,R*.23,0,0,TAU);p.fill();p.restore()}d(R*.25,0xfff0cf);d(R*.14,0x2b1524)};
  const medal=(x,y,z,r,up=0)=>{const o=clay(),N=10,P=surf(x,y,z,0,up),q=[...Array(N)].map((_,i)=>[Math.cos(i/N*TAU),Math.sin(i/N*TAU)]);o.face(q.map(([a,b])=>P(a*r,b*r,.012)),0xffffff);for(let i=0;i<N;i++){o.u[i*2]=(SIGN[0]+(q[i][0]*.5+.5)*SIGN[2])/512;o.u[i*2+1]=(SIGN[1]+(.5-q[i][1]*.5)*SIGN[2])/512}return o};
  /* their mark: a stiff round collar, and a flat round hat. The higher somebody is, the wider they are */
  const collar=(y,r,{rz=r*.96,up=.055,neck=.135,edge=0xe9a93c}={})=>blank(clay().loft(14,[{y:y-.016,r,rz,c:0xc98a34},{y:y+.006,r:r*.972,rz:rz*.972,c:edge},{y:y+.006,r:r*.972,rz:rz*.972,cut:1,c:0xfffaf0},{y:y+up,r:neck*1.35,rz:neck*1.30,c:0xf1e6da},{y:y+up+.045,r:neck,rz:neck*.96,c:0xd9cbc6}]));
  const flatHat=(y,r,c,cl,{h=.135,crown=.235,z=-.012,edge=0xe9a93c,band=0xfffaf0}={})=>blank(clay().loft(14,[{y,r,rz:r*.97,z,c:mixc(edge,0x5a2a10,.45)},{y:y+.022,r:r*.965,rz:r*.935,z,c:edge},{y:y+.022,r:r*.965,rz:r*.935,z,cut:1,c:cl},{y:y+.032,r:crown,z,c}]).loft(10,[{y:y+.028,r:crown*1.03,z,c:band},{y:y+.068,r:crown*1.02,z,c:band},{y:y+.068,r:crown*1.02,z,cut:1,c},{y:y+h,r:crown*.95,z,c:cl},{y:y+h+.024,r:0,z,c:mixc(cl,0xffffff,.10)}]));
  /* a fire on a stick: one big tongue and two small ones */
  const flame=(o,x,y,z,k)=>{const C=[0xfff0b4,0xffc24a,0xff8a30,0xf05a2a];for(const[dx,dz,h,r,b]of[[0,0,.40,.092,.05],[-.055,.02,.22,.054,-.05],[.060,-.01,.26,.056,.07]])o.tube(5,[[x+dx*.5*k,y,z+dz*k,r*.55*k],[x+dx*k-b*.35*k,y+h*.28*k,z+dz*k,r*k],[x+(dx+b*.25)*k,y+h*.62*k,z+dz*k,r*.62*k],[x+(dx+b*1.1)*k,y+h*k,z+dz*k,0]],C,{gl:1,up:[0,0,1]});return o};
  const E0={white:0xfffdf7,lash:0x2c1526};
  /* ---- who lives here ---- */
  const WHO={
    /* THE HUNTER. The only one who isn't scared to go out there, or so he says. Everything on him is thick where something could bite. The horn is for calling the others */
    hunter(S){const C={co:0x8f3f35,coD:0x55262a,coL:0xad574a,li:0xe0b06a,ve:0x73543f,veD:0x47322a,le:0x6b4836,leD:0x412c29,leL:0x966a4b,sh:0xf3e6ca,hat:0x666a4b,hatD:0x3c4234,hatL:0x858860,tr:0x5c5148,trD:0x3d3835,hair:0xc2914f,hairD:0x80562f,sk:0xeab38c,go:0xe0a94a,st:0x8d90a3,stL:0xd3d7e2},
      H=skull({w:.99,h:1.02,jaw:1.24,cheek:1.02,top:.98,chin:.006});
      S({H,W:.66,face:{...E0,skin:C.sk,dark:0xb06f50,blush:0xdf6e50,red:.34,cheek:[18,38,11],shade:[140,102,.62],iris:0xb9cfae,deep:0x4c6a50,eye:{x:36.5,y:69,a:19,b:17,lid:{inn:.07,out:.34,arch:.12,wing:.08,line:.14,rx:.56,ry:.78}},brow:{y:5.5,len:28,w:4.8,tilt:5.2,bow:3.0,c:0x8a5a32},nose:0,mouth:{y:25,w:9,draw:(p,y,w,ink)=>lineP(p,[[-8,y+.6],[-2.5,y+2.8],[4,y+1.4],[10.5,y-3.6]],2.4,ink)},
        under:p=>{soft(p,0,-14,58,20,0,0x8a5a3a,.62)},
        over:p=>{/* something got him once, right through the brow */lineP(p,[[47,-108],[42,-92]],3.6,0xf8d2b8);lineP(p,[[39,-46],[35,-30]],3.6,0xf8d2b8);lineP(p,[[48.4,-108],[43.4,-92]],1.1,0xb4614c);lineP(p,[[40.4,-46],[36.4,-30]],1.1,0xb4614c)}},
        cloth:p=>{const m=215;/* his coat is open in front: a leather vest, a bit of shirt, two rows of buttons */
          const f=(w0,w1,y0,y1,c)=>{p.fillStyle=css(c);p.beginPath();p.moveTo(m-w0,y0);p.lineTo(m+w0,y0);p.lineTo(m+w1,y1);p.lineTo(m-w1,y1);p.closePath();p.fill()};
          f(43,33,104,240,C.li);f(37,27,104,240,C.ve);f(17,0,104,137,C.sh);p.strokeStyle=css(C.veD);p.lineWidth=3;p.beginPath();p.moveTo(m-17,104);p.lineTo(m,137);p.lineTo(m+17,104);p.moveTo(m,137);p.lineTo(m,240);p.stroke();
          for(let i=0;i<4;i++)for(const s of SD){p.fillStyle=css(C.go);p.beginPath();p.arc(m+s*10,150+i*18,3.6,0,TAU);p.fill()}
          p.strokeStyle=css(C.coD,.8);p.lineWidth=2.4;for(const s of SD){p.beginPath();p.moveTo(m+s*46,104);p.lineTo(m+s*36,240);p.stroke()}}});
      const flap=(a,i)=>{const f=Math.max(0,Math.cos(a));return[1+.03*Math.sin(a*3+.4)-.05*Math.pow(f,6),.045*Math.pow(f,8)+.012*Math.sin(a*5)]};
      const body=wrapUV(clay().loft(12,[{y:.345,r:.408,rz:.372,k:flap,c:C.coD},{y:.40,r:.398,rz:.360,k:flap,c:C.co},{y:.70,r:.292,rz:.250,c:C.co},{y:.79,r:.284,rz:.236,c:C.coL},{y:1.00,r:.330,rz:.256,z:.006,c:C.co},{y:1.125,r:.282,rz:.222,c:C.coL},{y:1.205,r:.140,rz:.134,c:C.coD}],{wrap:true,turn:Math.PI}),.345,1.205,430);
      /* what you see when it swings open, a wide belt, and something thick around the neck */
      const up=(a,i)=>{const f=Math.max(0,Math.cos(a)),b=Math.max(0,-Math.cos(a));return[1-.10*Math.pow(f,3)+.04*b,-.115*Math.pow(f,1.5)+.040*b]};
      const bl=blank(clay().loft(9,[{y:.700,r:.314,rz:.272,c:C.leD},{y:.768,r:.304,rz:.258,c:C.le}]).loft(4,[{y:.684,r:.052,rz:.020,z:.272,c:0x9a6a2c},{y:.734,r:.060,rz:.022,z:.272,c:C.go},{y:.784,r:.052,rz:.020,z:.266,c:C.go}],{turn:Math.PI/4})
        .loft(10,[{y:1.095,r:.232,rz:.200,k:up,c:C.coD},{y:1.255,r:.262,rz:.232,k:up,c:C.coL},{y:1.262,r:.236,rz:.206,k:up,cut:1,c:C.li},{y:1.150,r:.165,rz:.150,c:0x9a6a34}])
        .loft(7,[{y:1.110,r:.176,rz:.170,z:.012,c:C.leD},{y:1.215,r:.176,rz:.172,z:.014,c:C.leL}]));
      /* the horn, on a strap across his chest */
      const hn=blank(clay().tube(5,[[-.300,.560,-.150,.020],[-.375,.500,-.030,.036],[-.392,.520,.105,.054],[-.360,.610,.205,.078],[-.356,.622,.212,.040]],[0x5a4034,0xb08a62,0xe2c79a,0xf6e6c4,0x3a2826]));
      const sr=clay();{const P=[[.200,1.130,.140],[.120,1.010,.272],[-.040,.870,.272],[-.200,.760,.215],[-.330,.660,.060]];sr.tube(4,P.map(q=>[...q,.030,.36]),[C.leD,C.leL,C.leL,C.le,C.leD],{up:[0,.5,1]})}blank(sr);
      /* hair tied back */
      const hair=blank(comb(H,[[-108,.085,.030],[-90,.120,.036],[-72,.235,.040],[-48,.345,.040],[-20,.400,.036],[0,.415,.034],[20,.400,.036],[48,.345,.040],[72,.235,.040],[90,.120,.036],[108,.085,.030]],C.hair,{top:.50,tint:y=>mixc(C.hairD,C.hair,smooth(.05,.34,y))}));
      hair.add(blank(clay().tube(5,[[0,.200,-.250,.050],[.010,.130,-.335,.068],[.030,.000,-.360,.056],[.055,-.120,-.330,0]],[C.leD,C.hair,C.hair,C.hairD])),ID);
      /* a hat that has seen a lot of weather. One side is pinned up so it doesn't get in the way of the spear */
      const brim=a=>{const s=Math.sin(a),c=Math.cos(a),u=Math.pow(Math.max(0,s),2.2),f=Math.max(0,c);return[1-.30*u+.05*f+.02*Math.sin(a*4+1),.190*u-.050*f*f-.045*Math.max(0,-c)+.016*Math.sin(a*3+.8)]},hb=a=>{const q=brim(a);return[(q[0]+1)/2,q[1]*.42]};
      const h0=clay().loft(12,[{y:-.020,r:.500,k:brim,c:C.hatD},{y:.000,r:.490,k:brim,c:C.hatL},{y:.000,r:.490,k:brim,cut:1,c:C.hat},{y:.052,r:.300,c:C.hatD}])
        .loft(9,[{y:.030,r:.316,c:C.leD},{y:.100,r:.306,c:0x8a4a34},{y:.100,r:.306,cut:1,c:C.hatD},{y:.200,r:.290,z:-.010,c:C.hat},{y:.262,r:.236,z:-.014,c:C.hatL},{y:.240,r:.110,z:-.004,c:C.hatD},{y:.236,r:0,c:C.hatD}]);
      /* two feathers. He says what they're from is none of your business */
      for(const[l,w,x,c]of[[1,1,0,[0x8a3a26,0xd9622b,0xf0a24a,0x6a2c22,0xf6d08a]],[.66,.8,.035,[0x5a4636,0xe9d6ae,0xf6ead0,0x8a6a4c,0xf6ead0]]])h0.tube(3,[[.292,.060,.060,.012],[.318+x*.4,.165,-.020,.040*w],[.318+x,.300*l+.02,-.160*l,.056*w],[.280+x,.400*l,-.340*l,.044*w],[.200+x,.440*l,-.520*l,0]],c,{up:[1,.25,0]});
      const hat=clay();hat.add(blank(h0),mat4(0,.392,-.050,0,1,-.27,.055));
      const brd=quilt([[-94,.215,.050],[-70,.150,-.030],[-40,.098,-.075],[-14,.078,-.098],[14,.078,-.098],[40,.098,-.075],[70,.150,-.030],[94,.215,.050]].map(([d,t,b])=>{const a=d*RG,P=(y,o,rr)=>{const q=rr?[Math.sin(a)*rr,y,Math.cos(a)*rr*.95+.050]:spot(H,a,y,o);return[...q,...EMPTY,0]};return[P(t,.010),P(lerp(t,b,.45),.040),P(b,0,.215)]}),0xa9703c,0);for(let i=0;i<brd.g.length;i++){const c=mixc(0x7a4c2a,0xb97c44,smooth(-.09,.14,brd.p[i*3+1]));for(let j=0;j<3;j++)brd.t[i*3+j]=c[j]}
      const ns=blank(clay().loft(4,[{y:.120,r:.040,rz:.026,z:.318,c:0xcf8a66},{y:.146,r:.050,rz:.060,z:.332,c:0xe5a47e},{y:.262,r:.020,rz:.020,z:.302,c:C.sk}],{turn:Math.PI/4}));
      const sk={skin:C.le,c:C.co,cl:C.coL,r:.074,cuff:.098,hand:.066,end:C.leL};
      /* thick leather on the arm he holds out first */
      const pad=(o,x,y,z)=>o.loft(7,[{y:y-.085,r:.122,rz:.128,x:x-.028,z,c:C.leD},{y:y+.010,r:.128,rz:.134,x:x-.008,z,c:C.leL},{y:y+.080,r:.088,rz:.094,x:x+.018,z,c:C.le},{y:y+.108,r:0,x:x+.030,z,c:C.le}],{turn:.3});
      /* the spear */
      const spear=(a,b)=>{/* from the butt to the tip */const o=clay(),A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A),L=d.length();o.tube(5,[[0,0,0,.021],[0,L-.44,0,.023]],[0x6b4636,0xa8745a]).tube(5,[[0,L*.34,0,.030],[0,L*.50,0,.030]],C.leD)
          .tube(4,[[-.125,L-.440,0,.012],[0,L-.455,0,.026],[.125,L-.440,0,.012]],[C.stL,C.st,C.stL]).loft(6,[{y:L-.50,r:.036,c:0x9a6a2c},{y:L-.43,r:.032,c:C.go}]).loft(4,[{y:L-.44,r:.030,rz:.020,c:C.st},{y:L-.32,r:.098,rz:.022,c:C.st},{y:L-.20,r:.078,rz:.018,c:C.stL},{y:L,r:0,c:0xffffff}])
          .tube(3,[[.020,L-.47,.012,.020],[.085,L-.56,.030,.030],[.110,L-.70,.020,0]],[0x9a4038,0xc8503f,0x9a4038],{up:[0,0,1]});
        const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());return clay().add(blank(o),new THREE.Matrix4().compose(A,q,new THREE.Vector3(1,1,1)))};
const L=[[-.262,1.085,0],[-.430,.860,.02],[-.330,.735,.200],[-.265,.735,.262]],R=[[.262,1.085,0],[.440,.900,.06],[.480,.960,.260],[.470,1.010,.305]];
      const l=arm(L,sk);pad(l,-.292,1.075,.004);{const[a,b]=[L[1],L[2]],m=t=>a.map((q,i)=>lerp(q,b[i],t));l.tube(6,[[...m(.30),.112],[...m(.62),.116],[...m(.94),.104]],[C.leD,C.leL,C.le])}
      blank(l);
      /* it's a thing of its own, so it can be thrust and pulled out again: see TUTOR */
      const r=arm(R,sk),gear={o:blank(spear([0,-1.91,0],[0,0,0])),p:[.478,1.94,.300],d:[.016,1.91,.015]};
      return{H,headY:1.265,neck:0xb87455,body:join(body,bl,hn,sr),hat:join(hair,brd,hat,ears(H,C.sk,{y:.20,s:.050}),ns),back:C.hairD,arms:[l,r],gear,sh:[.262,1.085],sk,legs:feet(.150,.40,0x4a352e,0x6d4f40,{s:1.12,leg:1,r:.112,lc:C.trD,lcl:C.tr})}},
    /* THE BAKER. Works at a big oven and is scared of fire. Half his moustache is gone, and he keeps his bread at arm's length */
    baker(S){const C={shirt:0x5d84ad,shirtD:0x40618a,ap:0xf5e6cb,apD:0xd9bd98,tr:0x6d5349,trD:0x4b3738,cap:0xf8ecd6,capD:0xdcc3a2,ker:0xc04a3c,kerD:0x8c2f34,mo:0xc08a4e,moD:0x8c5a34,sk:0xf4bd96},H=skull({w:1.06,h:.96,jaw:1.30,cheek:1.08,top:.96});
      S({H,W:.72,face:{...E0,skin:C.sk,dark:0xc97a58,blush:0xea6f55,red:.50,cheek:[20,40,15],shade:[132,92,.62],iris:0xe0a860,deep:0x6b3d20,eye:{x:36,y:70,a:18.5,b:17.5,lid:{inn:.08,out:.30,arch:.19,wing:.10,line:.13}},brow:{y:6,len:27,w:3.7,tilt:3.2,bow:4.2,c:0xa8733e,right:.62},nose:0,mouth:{y:20,w:9,draw:(p,y,w,ink)=>lineP(p,[[-5,y+4],[0,y+5.4],[5,y+4]],1.9,ink)},
        /* soot on his cheek */
        over:p=>{p.fillStyle=css(0x4a3540,.45);p.beginPath();p.ellipse(70,-52,9,5.5,-.5,0,TAU);p.fill();p.beginPath();p.ellipse(62,-60,4,2.8,-.3,0,TAU);p.fill()}}});
      const B=[{y:.22,r:.335,rz:.315,c:C.shirtD},{y:.40,r:.405,rz:.400,z:.035,c:C.shirt},{y:.62,r:.402,rz:.392,z:.040},{y:.86,r:.335,rz:.300,z:.010},{y:1.02,r:.235,rz:.205,c:mixc(C.shirt,0xffffff,.12)},{y:1.09,r:.120,rz:.115}];
      const body=blank(clay().loft(11,B)),ap=panel(B,[-62,-40,-14,14,40,62],[.93,.76,.57,.38,.17],C.ap,{off:.028,wide:y=>y>.85?.50:y>.7?.78:1.04,low:d=>.035*Math.cos(d*RG),tint:y=>mixc(C.apD,C.ap,smooth(.14,.50,y))});
      body.add(blank(clay().loft(11,[{y:.545,r:.416,rz:.404,z:.036,c:C.apD},{y:.590,r:.414,rz:.402,z:.036,c:C.ap}])),ID);
      const ker=blank(clay().loft(8,[{y:1.005,r:.225,rz:.215,z:.012,c:C.kerD},{y:1.055,r:.235,rz:.225,z:.012,c:C.ker},{y:1.105,r:.150,rz:.145,c:C.ker}]).loft(4,[{y:.93,r:0,z:.262,c:C.kerD},{y:.985,r:.045,rz:.025,z:.246,c:C.ker},{y:1.045,r:.030,rz:.03,z:.232,c:C.ker},{y:1.06,r:0,z:.22,c:C.ker}]));
      /* a flat white cap that leans to one side */
      const cap=blank(clay().loft(10,[{y:.358,r:.326,rz:.312,z:-.016,c:C.capD},{y:.435,r:.320,rz:.306,z:-.020,c:C.cap}]).loft(10,[{y:.425,r:.316,rz:.303,z:-.020,c:C.capD},{y:.490,r:.402,rz:.385,x:.02,z:-.03,k:(a,i)=>i%2?1.03:.97,c:C.cap},{y:.595,r:.350,rz:.335,x:.060,z:-.04,tz:-.10,c:C.cap},{y:.660,r:0,x:.09,z:-.04,c:0xfff8e8}]));
      const nose=blank(clay().loft(6,[{y:.118,r:0,z:.318,c:0xe58a6c},{y:.140,r:.050,rz:.045,z:.328,c:0xe58a6c},{y:.180,r:.046,rz:.044,z:.322,c:0xf0a183},{y:.212,r:0,z:.300,c:C.sk}]));
      const mou=blank(clay().tube(5,[[-.005,.112,.322,.030],[-.085,.100,.312,.050],[-.180,.088,.262,.040],[-.250,.128,.205,0]],[C.mo,C.mo,C.mo,C.moD],{up:[0,1,0]}).tube(5,[[.005,.112,.322,.030],[.070,.102,.314,.044],[.120,.106,.292,.026],[.140,.118,.276,0]],[C.mo,C.mo,0x5a3b30,0x2f2028],{up:[0,1,0]}));
      /* the long wooden shovel he gets his bread out with */
      const peel=blank(clay().tube(5,[[0,-.62,0,.022],[0,.74,0,.022]],[0x8a5a43,0xc98f62]).slab([[-.165,.72],[.165,.72],[.180,1.02],[.105,1.18],[-.105,1.18],[-.180,1.02]],-.018,.018,0xd8a873,{side:0x9a6a50,shape:.94,bevel:.008}));
      peel.add(blank(clay().loft(7,[{y:0,r:.120,rz:.155,c:0xa5602f},{y:.055,r:.135,rz:.172,c:0xd08a45},{y:.118,r:0,c:0xf0c078}])),mat4(0,.965,-.018,0,1,-Math.PI/2,0));
      const hold=new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(1.02,.62,0,'YXZ')).setPosition(.56,.80,.36);
      const skin={skin:C.sk,c:C.shirt,cl:C.shirtD,r:.078,hand:.068,roll:1};
      const R=join(arm([[.27,.95,.0],[.47,.80,.10],[.545,.78,.335],[.570,.80,.440]],skin),(()=>{const o=clay();o.add(peel,hold);return o})()),L=arm([[-.27,.95,.0],[-.485,.74,.03],[-.415,.555,.250],[-.350,.520,.330]],skin);
      return{H,headY:1.075,body:join(body,ap,ker),hat:join(cap,nose,mou,ears(H,C.sk,{y:.175,s:.056})),back:C.moD,arms:[L,R],sh:[.27,.95],sk:skin,legs:feet(.165,.34,0x4a3540,0x6a4a4a,{s:1.02,leg:1,r:.125,lc:C.trD,lcl:C.tr})}},
    /* THE SEAMSTRESS. Can't stand spiders, and wears a bun full of pins that looks just like one */
    seamstress(S,mob){const C={d:0x3f8a83,dD:0x265d61,dL:0x5fa79a,ap:0xf6e8cf,apD:0xdcc3a4,hair:0x6b3b33,hairD:0x432330,tape:0xf6c94a,sk:0xd99a70,skD:0xa8603f},H=skull({w:.98,h:.98,jaw:1.02,cheek:1.02});
      S({H,W:.66,face:{...E0,skin:C.sk,dark:0x9c5238,blush:0xd8583f,red:.42,cheek:[19,33,12.5],shade:[128,100,.42],iris:0xe8a04e,deep:0x7a3a1c,eye:{x:39.5,y:62,a:21.5,b:21,lid:{inn:.07,out:.33,arch:.205,wing:.28}},brow:{y:8.5,len:26,w:2.4,tilt:4.6,bow:5.0,c:0x5a3030},nose:42,mouth:{y:26,w:8.5}},
        cloth:p=>{/* the apron's pocket with her scissors in it */const x=52,y=182;p.fillStyle=css(C.apD);p.beginPath();p.roundRect(x-15,y-2,34,25,4);p.fill();p.fillStyle=css(0xf0dcba);p.fillRect(x-15,y-2,34,4.5);p.lineWidth=2.4;p.strokeStyle=css(0xc23f3a);for(const s of SD){p.beginPath();p.ellipse(x+2+s*4.6,y-8,3.7,5,s*.35,0,TAU);p.stroke()}
          /* her measuring tape */p.fillStyle=css(C.tape);p.fillRect(120,104,16,134);p.fillStyle=css(0x6a3a30);for(let i=0;i<22;i++)p.fillRect(120,107+i*6,i%4?5:10,1.3)}});
      const B=[{y:.06,r:.385,rz:.360},{y:.24,r:.352,rz:.330},{y:.46,r:.285,rz:.262},{y:.645,r:.205,rz:.182},{y:.80,r:.232,rz:.200,z:.018},{y:.93,r:.165,rz:.148},{y:.99,r:.088,rz:.086}];
      const body=blank(clay().loft(10,[{...B[0],k:(a,i)=>i%2?1.04:.96,c:C.dD},{...B[1],k:(a,i)=>i%2?1.02:.985,c:C.d},{...B[2]},{...B[3],c:C.dD},{...B[4],c:C.d},{...B[5],c:C.dL},{...B[6]}]));
      const ap=panel(B,[-50,-30,-10,10,30,50],[.665,.50,.32,.15],C.ap,{off:.020,wide:y=>y>.6?.86:1.02,low:d=>.045*Math.cos(d*1.6*RG),uv:[2,106,102,236],tint:y=>mixc(C.apD,C.ap,smooth(.10,.42,y))});
      body.add(blank(clay().loft(12,[{y:.625,r:.224,rz:.200,c:C.apD},{y:.680,r:.222,rz:.198,c:C.ap}])),ID);
      const tape=clay();for(const[s,low]of[[-1,.46],[1,.36]]){const q=[[.095,.965,.055],[.118,.900,.135],[.128,.78,.232],[.140,.62,.232],[.150,low,.300]],n=q.length-1;tape.add(quilt([-1,1].map(e=>q.map(([x,y,z],i)=>[s*x+e*.021,y,z+(e*s>0?-.006:.004),e<0?120:136,104+i/n*134,0])),0xffffff,0),ID)}
      /* her hair is parted and pulled back into the bun */
      const line=[[-104,.10,.022],[-84,.205,.026],[-62,.330,.030],[-36,.372,.032],[-12,.402,.030],[0,.425,.020],[12,.402,.030],[36,.372,.032],[62,.330,.030],[84,.205,.026],[104,.10,.022]],tint=y=>mixc(C.hair,C.hairD,smooth(.42,.52,y)*.7);
      const hair=blank(comb(H,line,C.hair,{tint})),bun=clay();bun.loft(8,[{y:.455,r:.095,z:-.095,c:C.hairD},{y:.505,r:.170,z:-.105,c:C.hair},{y:.600,r:.178,z:-.110,c:0x84493b},{y:.680,r:.110,z:-.110,c:C.hair},{y:.702,r:0,z:-.11}]);
      const PIN=[0xf6c94a,0xe0574a,0x7fc7e8,0xf4eee0];for(const s of SD)[[-.02,.44],[.30,.52],[.62,.50],[.95,.42]].forEach(([e,L],i)=>{const z0=-.105+(i-1.5)*.045,c=Math.cos(e),n=Math.sin(e),x=s*(.10+c*L*.62),y=.590+n*L*.52;bun.tube(3,[[s*.10,.590,z0,.0100],[x,y,z0,.0100]],0xe8dcc8);bead(bun,x,y,z0,.033,PIN[(i+(s>0?2:0))%4])});
      /* round glasses */
      const gl=clay();for(const s of SD){const f=s*.40,u=[Math.cos(f),0,-Math.sin(f)],c=[s*.134,.207,.272],N=[Math.sin(f)*.030,0,Math.cos(f)*.030],P=(t,r)=>[c[0]+u[0]*Math.cos(t)*r+N[0],c[1]+Math.sin(t)*r*.98+N[1],c[2]+u[2]*Math.cos(t)*r+N[2]];for(let i=0;i<10;i++){const t=i/10*TAU,v=(i+1)/10*TAU;gl.face([P(t,.080),P(t,.094),P(v,.094),P(v,.080)],0xb57a35)}}
      gl.face([[-.050,.214,.322],[.050,.214,.322],[.050,.228,.322],[-.050,.228,.322]],0xb57a35);
      const sk={skin:C.sk,c:C.d,cl:C.dL,r:.056,cuff:.064,hand:.050,end:C.dD},puff=clay();for(const s of SD)lump(puff,s*.205,.895,0,.112,C.dL,C.d,6);
      /* what she's working on, over one arm, and her needle */
      const cl=clay(),CL=0xa83f5a,CD=0x74294a;for(const[z,f]of[[.375,1],[.235,-1]])cl.add(quilt([-1,-.35,.35,1].map((e,i)=>[[-.150+e*.115,.660,.305],[-.150+e*.125,.640,.305+f*.060],[-.150+e*.135,.50,z+f*.020*(i%2?1:-1)],[-.150+e*.143,.300-(i%2)*.02,z+f*.018*(i%2?-1:1)]].map(q=>[...q,...EMPTY,0])).slice()[f>0?'slice':'reverse'](),0xffffff,0),ID);
      for(let i=0;i<cl.g.length;i++){const y=cl.p[i*3+1],c=mixc(CD,CL,smooth(.30,.62,y));for(let j=0;j<3;j++)cl.t[i*3+j]=c[j]}
      const nd=clay().tube(3,[[.145,.700,.440,.006],[.215,.905,.455,.011],[.222,.925,.455,0]],0xf4f1ea).tube(3,[[.217,.905,.455,.008],[.150,.840,.475,.008],[.045,.700,.480,.008],[-.060,.640,.420,.008]],0xe0574a);
      const L=arm([[-.20,.900,0],[-.330,.69,.06],[-.190,.600,.255],[-.090,.600,.300]],sk),R=arm([[.20,.900,0],[.325,.71,.07],[.215,.720,.340],[.160,.745,.425]],sk);
      return{H,headY:1.005,neck:0xb87550,body:mob?join(body,ap,tape,blank(puff)):join(body,ap,tape,blank(puff),blank(cl),blank(nd)),hat:join(hair,blank(bun),blank(gl),ears(H,C.sk)),back:C.hair,arms:[L,R],still:{l:1,f:1},sh:[.20,.900],sk,legs:feet(.125,.24,0x4b2f36,0x74504a,{s:.94})}},
    /* THE SHEPHERD. Scared of storms, so he keeps an eye on the sky. His hair looks like the cloud he's worried about */
    shepherd(S){const C={wo:0xfaf0de,woD:0xc9b49e,g:0x7b8a4c,gD:0x566238,tr:0x66788a,trD:0x46566a,sc:0x5fa3c4,scD:0x3c7298,hair:0xecc26e,hairD:0xb07c40,sk:0xefb98c},H=skull({w:.95,h:1,jaw:.98,cheek:.98});
      S({H,W:.64,face:{...E0,skin:C.sk,dark:0xc07850,blush:0xe8704f,red:.42,cheek:[18,32,11.5],shade:[142,104,.55],iris:0x9ad0ea,deep:0x33658c,eye:{x:38,y:64,a:21,b:21,lid:{inn:.03,out:.32,arch:.18,wing:.12,line:.12,look:[.14,-.12],rx:.56,ry:.80}},brow:{y:8,len:22,w:2.7,tilt:6.4,bow:4.4,c:0xb8823f},nose:42,mouth:{y:25,w:8,draw:(p,y,w,ink)=>lineP(p,[[-8,y+1],[-3,y-1.6],[2.5,y+1.4],[8,y-1]],2.2,ink)},
        under:p=>{for(const s of SD)for(const[u,v]of[[44,-37],[51,-33.5],[57,-38],[36,-33]]){p.fillStyle=css(0xc4703f,.6);p.beginPath();p.arc(s*u,v,1.3,0,TAU);p.fill()}}},
        cloth:p=>{/* curls */p.strokeStyle=css(0xd0b698,.95);for(let j=0;j<6;j++)for(let i=0;i<17;i++){const x=(i+(j%2)*.5+.18*Math.sin(i*5.1+j*3.3))*30.1,y=113+j*21+3*Math.sin(i*2.7+j*1.9),t=.5+Math.sin(i*3.1+j*2.3)*.5;p.lineWidth=2.5;p.beginPath();p.ellipse(x,y,5.6,5.0,t,.2,3.9);p.stroke()}}});
      const B=[{y:.36,r:.258,rz:.232},{y:.60,r:.235,rz:.205},{y:.84,r:.222,rz:.188},{y:.96,r:.150,rz:.135},{y:1.02,r:.080}];
      const body=blank(clay().loft(10,[{...B[0],c:C.gD},{y:.52,r:.250,rz:.222,c:C.g}]));
      const lu=n=>(a,i)=>(i+n)%2?[1.055,-.022]:[.955,.022],lc=n=>(a,i)=>hex((i+n)%2?0xfffaf0:0xeddcc6);
      const wool=wrapUV(clay().loft(12,[{y:.455,r:.268,rz:.245,c:C.woD},{y:.485,r:.338,rz:.312,k:lu(0),c:lc(0)},{y:.600,r:.352,rz:.324,k:lu(1),c:lc(1)},{y:.725,r:.318,rz:.288,k:lu(0),c:lc(0)},{y:.850,r:.262,rz:.230,k:lu(1),c:lc(1)},{y:.955,r:.170,rz:.152,c:0xfffaf0}],{wrap:true,turn:Math.PI}),.455,.955);
      const sc=blank(clay().loft(8,[{y:.935,r:.190,rz:.180,z:.010,c:C.scD},{y:.985,r:.205,rz:.195,z:.010,c:C.sc},{y:1.040,r:.130,rz:.126,c:C.sc}]).add(quilt([-1,1].map(e=>[[.075+e*.036,.990,.180],[.090+e*.046,.900,.250],[.105+e*.052,.775,.292]].map(q=>[...q,...EMPTY,0])),C.sc,0),ID));
      const hair=clay();for(const[x,y,z,r]of[[.02,.500,.020,.215],[-.165,.455,.170,.135],[.030,.478,.225,.130],[.205,.440,.140,.140],[-.270,.370,.000,.150],[.285,.345,-.030,.150],[.155,.385,-.200,.185],[-.155,.385,-.200,.185],[0,.235,-.235,.195]])lump(hair,x,y,z,r,C.hair,C.hairD);
      const cr=clay().tube(5,[[.520,.02,.300,.022],[.500,1.46,.270,.022],[.470,1.62,.262,.022],[.365,1.700,.255,.022],[.265,1.640,.250,.021],[.262,1.540,.250,0]],[0x7a5140,0xc08a5e,0xc08a5e,0xd6a272,0xd6a272,0xe6bd8a]);
      const sk={skin:C.sk,c:C.g,cl:C.g,r:.056,cuff:.066,hand:.054,end:C.gD};
      const L=arm([[-.190,.900,0],[-.345,.680,.02],[-.385,.485,.120],[-.375,.415,.160]],sk),R=join(arm([[.190,.900,0],[.375,.735,.06],[.480,.830,.255],[.515,.900,.300]],sk),blank(cr));
      return{H,headY:1.045,body:join(body,wool,sc),hat:join(blank(hair),ears(H,C.sk,{y:.18})),back:y=>y>.2?C.hairD:C.sk,arms:[L,R],sh:[.190,.900],sk,legs:feet(.118,.40,0x5a4038,0x80604a,{s:1,leg:1,r:.092,lc:C.trD,lcl:C.tr})}},
    /* THE FARMER. Has been bitten more than once. Something took a good bite out of her apron too */
    farmer(S){const C={d:0xb85148,dD:0x7f3038,ap:0x9aa05a,apD:0x6f7741,shw:0xf0d9ae,shwD:0xc9a678,hat:0xf2c866,hatD:0xc28a3c,hatL:0xffe08e,hair:0xf1ebe6,hairD:0xbfb0b6,sk:0xf0b48e},H=skull({w:1.05,h:.92,jaw:1.18,cheek:1.05,top:1});
      S({H,W:.70,face:{...E0,skin:C.sk,dark:0xc47654,blush:0xe5654c,red:.52,cheek:[19,37,14],shade:[126,92,.62],iris:0xb9d17a,deep:0x4f6a35,eye:{x:36.5,y:66,a:18,b:16.5,lid:{inn:.12,out:.42,arch:.25,wing:.06,line:.13}},brow:{y:6.5,len:23,w:3.4,tilt:3.2,bow:5.0,c:0xe8ded8},nose:0,mouth:{y:21,w:10.5},
        under:p=>{/* laughter lines */for(const s of SD){lineP(p,[[s*59,-74],[s*66,-78]],1.2,0xc47654);lineP(p,[[s*60,-68],[s*68,-68.5]],1.2,0xc47654)}},tooth:(p,y)=>{p.fillStyle=css(0xfffaf0);p.fillRect(1.5,y-1.5,4.6,4.6)}},
        cloth:p=>{const dots=(x0,x1,ox,oy)=>{p.fillStyle=css(0xf6dcb4,.92);for(let j=0;j<7;j++)for(let i=0;i<18;i++){const x=(i+(j%2)*.5+.25)*21.17+ox;if(x<x0||x>x1)continue;p.beginPath();p.arc(x,116+j*18.5+oy,2.5,0,TAU);p.fill()}};dots(0,384,0,0);
          /* something took a good bite out of her apron. What you see there is the dress underneath */
          p.save();p.beginPath();p.rect(390,104,122,136);p.clip();p.translate(392,106);const E=[[49,128],[53,104],[72,88],[90,71],[112,60]],hole=e=>{p.beginPath();p.moveTo(49,140);for(const[x,y]of E)p.lineTo(x,y);p.lineTo(130,60);p.lineTo(130,140);p.closePath();p.fill();for(const[x,y]of E){p.beginPath();p.arc(x,y,14.5+e,0,TAU);p.fill()}};
          p.fillStyle=css(0x5c6a34);hole(2.6);p.fillStyle=fade(p,0,60,0,130,[0,C.d,1],[1,C.dD,1]);hole(0);p.restore();p.save();p.beginPath();p.rect(390,104,122,136);p.clip();p.fillStyle=css(0xf6dcb4,.92);for(const[x,y]of[[454,222],[474,206],[494,190],[474,228],[495,214],[513,199],[494,236],[456,240]]){p.beginPath();p.arc(x,y,2.9,0,TAU);p.fill()}p.restore()}});
      const B=[{y:.06,r:.400,rz:.382},{y:.26,r:.390,rz:.375},{y:.48,r:.350,rz:.338,z:.012},{y:.66,r:.288,rz:.264,z:.010},{y:.79,r:.195,rz:.175},{y:.85,r:.095,rz:.092}];
      const body=wrapUV(clay().loft(11,B.slice(0,4).map((q,i)=>({...q,c:i?mixc(C.d,0xffffff,i*.02):C.dD})),{wrap:true,turn:Math.PI}),.02,.86,382);
      const ap=panel(B,[-54,-33,-11,11,33,54],[.545,.43,.29,.150],C.ap,{off:.018,wide:y=>y>.52?.92:1.02,low:d=>.045*Math.cos(d*1.5*RG),uv:[392,106,502,236],tint:y=>mixc(C.apD,C.ap,smooth(.12,.42,y))});
      const shw=blank(clay().loft(11,[{y:.545,r:.396,rz:.376,k:(a,i)=>i%2?[1.01,-.022]:[.99,.012],c:C.shwD},{y:.690,r:.322,rz:.294,c:C.shw},{y:.800,r:.200,rz:.182,c:C.shw},{y:.850,r:.120,rz:.115,c:C.shwD}]));
      const hair=blank(comb(H,[[-108,.08,.020],[-86,.20,.028],[-62,.300,.034],[-34,.335,.036],[0,.372,.022],[34,.335,.036],[62,.300,.034],[86,.20,.028],[108,.08,.020]],C.hair,{top:.50,tint:y=>mixc(C.hair,C.hairD,smooth(.30,.42,y)*.8)}));
      const br=clay();for(const s of SD)for(const[x,y,z,q]of[[.330,.110,.030,.088],[.350,-.030,.070,.074]])lump(br,s*x,y,z,q,C.hair,C.hairD);for(const s of SD)bead(br,s*.350,-.110,.080,.034,C.d);
      const h0=clay().loft(14,[{y:-.020,r:.530,rz:.505,k:a=>[1,-.050*Math.pow(Math.abs(Math.sin(a)),2)],c:C.hatD},{y:.004,r:.535,rz:.510,k:a=>[1,-.050*Math.pow(Math.abs(Math.sin(a)),2)],c:C.hatL},{y:.044,r:.292,rz:.282,c:C.hatD}]).loft(9,[{y:.030,r:.312,rz:.300,c:C.d},{y:.092,r:.300,rz:.288,c:C.d},{y:.092,r:.300,rz:.288,cut:1,c:C.hatD},{y:.185,r:.255,rz:.244,c:C.hat},{y:.250,r:0,c:C.hatL}]),hat=clay();hat.add(blank(h0),mat4(0,.372,-.020,0,1,-.24,.05));
      const sk={skin:C.sk,c:C.d,cl:C.d,r:.060,cuff:.070,hand:.056,end:C.dD};
      /* a basket of carrots over her arm */
      const bk=clay().loft(7,[{y:0,r:.105,rz:.090,c:0x8a5a3a},{y:.150,r:.166,rz:.142,c:0xe0b072},{y:.120,r:.140,rz:.118,c:0x5a3a2c},{y:.118,r:0,c:0x4a2f28}]).tube(4,[[-.150,.140,0,.013],[-.110,.270,0,.013],[0,.320,0,.013],[.110,.270,0,.013],[.150,.140,0,.013]],0xc58f52);
      for(const[x,z,t]of[[-.060,.030,-.2],[.030,-.020,.15],[.070,.040,.35]]){bk.tube(4,[[x,.110,z,.034],[x+t*.05,.185,z,.040],[x+t*.07,.212,z,0]],[0xd8662c,0xf08a3a,0xf7a050]);bk.tube(3,[[x+t*.05,.190,z,.012],[x+t*.12,.300,z,.030],[x+t*.20,.375,z,0]],[0x5b7a35,0x86a34a,0x9cb95c])}
      const L=arm([[-.205,.745,0],[-.470,.600,-.05],[-.385,.430,.130],[-.330,.400,.210]],sk),R=join(arm([[.205,.745,0],[.425,.560,.02],[.455,.590,.260],[.440,.625,.330]],sk),(()=>{const o=clay();o.add(blank(bk),mat4(.462,.275,.160,.5));return o})());
      return{H,headY:.865,neck:0xd08a68,body:join(body,ap,shw),hat:join(hair,blank(br),hat,nose(.306,.150,.044,mixc(C.sk,0xe8806a,.35),0xe07f62)),back:C.hairD,arms:[L,R],still:{f:1},sh:[.205,.745],sk,legs:feet(.150,.24,0x5d6b3e,0x86945a,{s:1.05})}},
    /* THE LITTLE GIRL. The Dark took her blanket. Now she doesn't go anywhere without the biggest lantern she could find */
    girl(S){const C={c:0xf0b43e,cD:0xb87a26,cL:0xffd468,bo:0x2f6f72,boL:0x58a09c,hair:0x3a2733,hairD:0x241823,hairL:0x5c3d48,sk:0xb87852},H=skull({w:.93,h:.90,jaw:1.04,cheek:1.05,top:1});
      S({H,W:.63,face:{...E0,skin:C.sk,dark:0x7d4532,blush:0xd2503c,red:.42,cheek:[18,28,12],shade:[118,86,.50],iris:0xf0a850,deep:0x6b2f1c,eye:{x:38.5,y:55,a:24.5,b:24.5,lid:{inn:.0,out:.30,arch:.13,wing:.16,rx:.60,ry:.84,pup:[.42,.46],look:[0,-.04]}},nose:37,mouth:{y:22,w:6.5,draw:(p,y,w,ink)=>lineP(p,[[-6,y+1.4],[-2,y-1.4],[2,y+1],[6,y-1.4]],2.1,ink)}}});
      const B=[{y:.085,r:.292,rz:.278},{y:.27,r:.240,rz:.225},{y:.41,r:.186,rz:.170},{y:.51,r:.135,rz:.125},{y:.56,r:.075,rz:.072}];
      const body=blank(clay().loft(10,[{...B[0],c:C.cD},{y:.115,r:.292,rz:.277,c:C.cL},{...B[1],c:C.c},{...B[2]},{...B[3],c:C.cL},{...B[4]}]));
      /* the hood lies on her back */
      const hd=blank(clay().loft(9,[{y:.440,r:.205,rz:.190,z:-.030,c:C.cD},{y:.505,r:.262,rz:.235,z:-.060,tx:-.10,c:C.c},{y:.575,r:.240,rz:.205,z:-.075,tx:-.18,c:C.cL},{y:.560,r:.150,rz:.130,z:-.030,c:C.cD}]));
      const bt=clay();for(const y of[.20,.30,.40])bead(bt,0,y,at(B,y).rz+.006,.022,0x7a4a2c);
      /* a round bob with a straight fringe, and two buns */
      const RB=[.255,.465],cl=(d,q)=>{const a=d*RG;return[[0,.492,-.010,...EMPTY,0],...q.map(([r,y])=>[Math.sin(a)*r,y,Math.cos(a)*r*.94-.010,...EMPTY,0])]};
      const half=[[13,[[.225,.440],[.322,.345],[.332,.282]]],[31,[[.225,.440],[.324,.345],[.336,.294]]],[49,[[.225,.440],[.326,.335],[.342,.268]]],[62,[[.225,.440],[.330,.320],[.350,.200],[.352,.070],[.318,.010]]],[82,[[.225,.440],[.334,.320],[.362,.190],[.368,.040],[.325,-.030]]],[110,[[.225,.440],[.334,.320],[.366,.185],[.374,.020],[.325,-.050]]],[140,[[.225,.440],[.332,.320],[.362,.185],[.370,.010],[.320,-.060]]],[180,[[.225,.440],[.330,.320],[.358,.185],[.366,.005],[.315,-.065]]]];
      const hair=quilt([...half.slice(0,-1).reverse().map(([d,q])=>cl(-d,q)),...half.map(([d,q])=>cl(d,q))],C.hair);for(let i=0;i<hair.g.length;i++){const y=hair.p[i*3+1],c=mixc(mixc(C.hairD,C.hair,smooth(-.08,.12,y)),C.hairL,smooth(.10,.20,y)*(1-smooth(.26,.40,y))*.7);for(let j=0;j<3;j++)hair.t[i*3+j]=c[j]}
      const bn=clay();for(const s of SD){lump(bn,s*.185,.500,-.030,.120,C.hairL,C.hair,6);bn.loft(6,[{y:.425,r:.085,x:s*.170,z:-.025,c:C.c},{y:.455,r:.088,x:s*.175,z:-.026,c:C.cL}])}
      /* the lantern */
      const Z=.345,ln=clay().loft(6,[{y:.085,r:0,z:Z,c:0x3a2f3a},{y:.085,r:.105,z:Z,c:0x3a2f3a},{y:.120,r:.100,z:Z,c:0x5c4a50},{y:.120,r:.082,z:Z,cut:1,c:0xffc65a,g:1},{y:.200,r:.100,z:Z,c:0xfff0b0,g:1},{y:.285,r:.080,z:Z,c:0xffc65a,g:1},{y:.285,r:.112,z:Z,cut:1,c:0x3a2f3a,g:0},{y:.300,r:.112,z:Z,c:0x5c4a50},{y:.355,r:.045,z:Z,c:0x4a3b44},{y:.370,r:0,z:Z}]).tube(4,[[-.050,.345,Z,.011],[-.045,.410,Z,.011],[.045,.410,Z,.011],[.050,.345,Z,.011]],0x5c4a50);
      const sk={skin:C.sk,c:C.c,cl:C.cL,r:.052,cuff:.066,hand:.046,end:C.cD};
      const L=arm([[-.120,.500,0],[-.265,.410,.09],[-.120,.408,.285],[-.045,.412,.350]],sk),R=arm([[.120,.500,0],[.265,.410,.09],[.120,.408,.285],[.045,.412,.350]],sk);
      return{H,headY:.590,lean:.26,body:join(body,hd,blank(bt),blank(ln)),hat:join(blank(hair),blank(bn)),back:C.hairD,arms:[L,R],still:{l:1,r:1},sh:[.12,.50],sk,legs:feet(.112,.18,C.bo,C.boL,{s:.92})}},
    /* THE GRAVEDIGGER. Has dug every grave in the churchyard, and can't bear to think about his own. He puts a flower on each of them, just in case */
    digger(S){const C={c:0x64806f,cD:0x3f574f,cL:0x7f9a86,sc:0xc46a3e,scD:0x8c4430,tr:0x6b5a58,trD:0x4b3d42,hat:0x7a5a48,hatD:0x523a36,hatL:0x977259,sk:0xecc4a8,hair:0xd8d2cc,hairD:0xa39aa0},H=skull({w:.90,h:1.12,jaw:1.04,cheek:.92,chin:.02});
      S({H,W:.62,face:{...E0,skin:C.sk,dark:0xb5806a,blush:0xd9745e,red:.34,cheek:[15,34,11],shade:[156,116,.62],iris:0xb8c4a0,deep:0x5b6650,eye:{x:36.5,y:75,a:19.5,b:19,lid:{inn:.10,out:.46,arch:.22,wing:.06,line:.13,rx:.58,ry:.84}},brow:{y:7,len:25,w:3.6,tilt:7.5,bow:3.6,c:0xb0a6a6},nose:0,mouth:{y:19,w:8,draw:(p,y,w,ink)=>lineP(p,[[-6,y+3.2],[0,y+1.6],[6,y+3.2]],2.0,ink)},
        under:p=>{for(const s of SD){p.fillStyle=css(0xa86f68,.34);p.beginPath();p.ellipse(s*37,-61,17,8,s*.08,0,TAU);p.fill()}}}});
      const B=[{y:.20,r:.300,rz:.278},{y:.52,r:.250,rz:.228},{y:.86,r:.226,rz:.196},{y:1.08,r:.182,rz:.158},{y:1.17,r:.095,rz:.092}];
      const body=blank(clay().loft(10,B.map((q,i)=>({...q,k:i?undefined:(a,j)=>j%2?[1.05,-.03]:[.98,.02],c:[C.cD,C.c,C.c,C.cL,C.cL][i]}))));
      /* two pockets full of bulbs, and a scarf */
      for(const s of SD)body.add(blank(clay().loft(4,[{y:.42,r:.075,rz:.030,c:C.cD},{y:.55,r:.085,rz:.045,c:C.cL},{y:.56,r:.070,rz:.030,c:C.cD}],{turn:Math.PI/4})),mat4(s*.150,0,.205,s*.55));
      const sc=blank(clay().loft(8,[{y:1.080,r:.185,rz:.175,z:.012,c:C.scD},{y:1.135,r:.205,rz:.195,z:.014,c:C.sc},{y:1.195,r:.130,rz:.126,c:C.sc}]).add(quilt([-1,1].map(e=>[[-.080+e*.034,1.135,.185],[-.098+e*.044,1.02,.245],[-.108+e*.050,.85,.262]].map(q=>[...q,...EMPTY,0])),C.sc,0),ID));
      const side=[[56,.36,.020],[74,.22,.030],[92,.10,.034],[112,.06,.026]],ht={top:.50,tint:y=>mixc(C.hairD,C.hair,smooth(.04,.22,y))},hair=blank(join(comb(H,side.map(([a,y,o])=>[-a,y,o]).reverse(),C.hair,ht),comb(H,side,C.hair,ht)));
      /* a long moustache that hangs down on both sides */
      const mo=blank(clay().tube(5,[[0,.128,.310,.024],[-.070,.116,.305,.040],[-.135,.058,.268,.030],[-.150,-.040,.240,0]],[C.hair,C.hair,C.hair,C.hairD],{up:[0,1,0]}).tube(5,[[0,.128,.310,.024],[.070,.116,.305,.040],[.135,.058,.268,.030],[.150,-.040,.240,0]],[C.hair,C.hair,C.hair,C.hairD],{up:[0,1,0]}));
      /* a felt hat that has given up, with a flower in the band */
      const h0=clay().loft(12,[{y:-.022,r:.420,rz:.400,k:a=>[1,-.060*Math.pow(Math.abs(Math.sin(a)),2)],c:C.hatD},{y:.002,r:.425,rz:.405,k:a=>[1,-.060*Math.pow(Math.abs(Math.sin(a)),2)],c:C.hatL},{y:.036,r:.275,rz:.265,c:C.hatD}]).loft(8,[{y:.020,r:.290,rz:.280,c:C.sc},{y:.075,r:.280,rz:.270,c:C.sc},{y:.075,r:.280,rz:.270,cut:1,c:C.hatD},{y:.200,r:.235,rz:.225,x:.015,z:-.02,c:C.hat},{y:.285,r:.120,rz:.115,x:.045,z:-.05,c:C.hatL},{y:.270,r:0,x:.055,z:-.055,c:C.hat}]),hat=clay();
      for(let i=0;i<5;i++){const a=i/5*TAU,b=(i+.5)/5*TAU,c=(i-.5)/5*TAU,P=(q,t,f)=>[-.150+Math.cos(t)*q,.085+Math.sin(t)*q,.262+f];h0.face([P(0,0,.012),P(.045,c,.004),P(.070,a,0),P(.045,b,.004)],0xfffaf0)}bead(h0,-.150,.085,.275,.022,0xf6c94a);
      hat.add(blank(h0),mat4(0,.425,-.012,0,1,-.20,-.06));
      const bl=clay();bl.add(blank(clay().slab([[-.115,.05],[0,0],[.115,.05],[.125,.26],[.060,.33],[-.060,.33],[-.125,.26]],-.014,.014,0x9aa0b2,{side:0x5c6070,shape:.95,bevel:.006})),mat4(.473,.045,.277));
      const shaft=blank(clay().tube(5,[[.470,.34,.277,.022],[.455,1.50,.245,.022]],[0x7a5140,0xc08a5e]).tube(4,[[.375,1.505,.243,.020],[.535,1.515,.243,.020]],0x8a5a43));
      const sk={skin:C.sk,c:C.c,cl:C.cL,r:.058,cuff:.072,hand:.056,end:C.cD};
      const L=arm([[-.190,1.055,0],[-.330,.790,.02],[-.355,.560,.110],[-.345,.480,.150]],sk),R=join(arm([[.190,1.055,0],[.370,.830,.06],[.440,.965,.235],[.458,1.045,.270]],sk),shaft,bl);
      return{H,headY:1.215,neck:0xc9967c,body:join(body,sc),hat:join(hair,mo,ears(H,C.sk,{y:.21,s:.056}),nose(.300,.190,.050,mixc(C.sk,0xe0806a,.30),0xd88a70,{h:1.35}),hat),back:y=>y>.05?C.hairD:C.sk,arms:[L,R],sh:[.190,1.055],sk,legs:feet(.118,.34,0x4a3a38,0x6d5a50,{s:1.02,leg:1,r:.098,lc:C.trD,lcl:C.tr})}},
    /* THE PRIEST. Everything about him is straight, round and spotless. He hasn't slept in a long time, because he feels watched */
    priest(S,mob){const C={r:0x343248,rD:0x1f1d30,rL:0x4d4a68,wi:0x8a2f4c,go:0xe9a93c,sk:0xf3d9c4,hair:0x2c2434},H=skull({w:.90,h:1.12,jaw:.90,cheek:.88,top:1.02,chin:.022});
      S({H,W:.60,face:{...E0,skin:C.sk,dark:0xa9806f,blush:0xc9706a,red:0,cheek:[14,30,9],shade:[158,122,.60],iris:0xd6ecf4,deep:0x6d97ad,eye:{x:36.5,y:73,a:21,b:21.5,lid:{inn:.02,out:.22,arch:.13,wing:.08,line:.10,rx:.42,ry:.58,pup:[.40,.42]}},brow:{y:8,len:24,w:2.5,tilt:7.0,bow:3.6,c:0x2c2434},nose:0,mouth:{y:22,w:7,draw:(p,y,w,ink)=>lineP(p,[[-7.5,y+2.2],[-2.5,y+.4],[2.5,y+.4],[7.5,y+2.2]],2.0,0x6d3a44)},
        under:(p)=>{for(const s of SD){/* he hasn't slept */p.fillStyle=css(0x7d5a78,.46);p.beginPath();p.ellipse(s*37,-57,20,11,s*.08,0,TAU);p.fill();soft(p,s*64,-30,20,30,s*.30,0xa07468,.55)}}},
        cloth:p=>{sign(p);/* a wine-red strip down the front, with gold edges */p.fillStyle=css(C.wi);p.fillRect(205,100,22,140);p.fillStyle=css(C.go);p.fillRect(202.6,100,3,140);p.fillRect(226.4,100,3,140);p.fillRect(0,231.5,432,6)}});
      const B=[{y:.012,r:.338,rz:.325},{y:.12,r:.322,rz:.306},{y:.55,r:.262,rz:.242},{y:.95,r:.226,rz:.200},{y:1.17,r:.216,rz:.184},{y:1.27,r:.135,rz:.128}];
      const body=wrapUV(clay().loft(12,B.map((q,i)=>({...q,c:[C.rD,C.r,C.r,C.r,C.rL,C.rL][i]})),{wrap:true,turn:Math.PI}),.012,1.27,430);
      const col=collar(1.232,.470,{up:.066,neck:.150});
      /* a chain with the sign on it */
      const ch=clay();for(const s of SD)ch.tube(3,[[s*.135,1.250,.250,.010],[s*.075,1.130,.335,.010],[s*.018,1.066,.250,.010]],C.go);blank(ch).add(medal(0,.985,.236,.088,-.02),ID);
      const cuff={skin:C.sk,c:C.r,cl:C.rL,r:.066,cuff:.110,hand:0,end:C.rD};
      /* a white edge on his wide sleeves, and his hands pressed together */
      const wr=clay();for(const s of SD)wr.tube(5,[[s*.106,.800,.272,.112],[s*.092,.803,.280,.108],[s*.092,.803,.280,.094],[s*.096,.803,.278,0]],[0xfffaf0,0xfffaf0,0x4a4560,0x1f1d30]);
      const hn=clay();for(const s of SD)hn.tube(5,[[s*.085,.795,.288,.034],[s*.034,.822,.318,.044,.8],[s*.020,.900,.345,.036,.7],[s*.010,.975,.362,0]],[mixc(C.sk,0xb98a78,.35),C.sk,C.sk,C.sk]);
      const L=arm([[-.175,1.150,0],[-.325,.930,.04],[-.110,.798,.268],[-.030,.800,.300]],cuff),R=arm([[.175,1.150,0],[.325,.930,.04],[.110,.798,.268],[.030,.800,.300]],cuff);
      const hair=blank(comb(H,[[-108,.12,.018],[-92,.15,.022],[-76,.26,.026],[-58,.375,.030],[-38,.425,.034],[-20,.455,.040],[-6,.440,.034],[14,.405,.038],[36,.375,.036],[58,.330,.030],[76,.25,.026],[92,.15,.022],[108,.12,.018]],C.hair,{top:.545,round:[[122,.080,.026],[150,.045,.028],[180,.035,.030],[210,.045,.028],[238,.080,.026]],tint:y=>mixc(C.hair,0x57465c,smooth(.34,.50,y)*.55)})),gr=clay();
      /* a little grey at the temples */
      for(let i=0;i<hair.g.length;i++){const x=Math.abs(hair.p[i*3]),y=hair.p[i*3+1],k=smooth(.24,.29,x)*smooth(.36,.24,y)*.55,c=hex(0x9a90a0);for(let j=0;j<3;j++)hair.t[i*3+j]=lerp(hair.t[i*3+j],c[j],k)}
      const ns=blank(clay().loft(4,[{y:.118,r:.030,rz:.022,z:.292,c:0xd9a58f},{y:.140,r:.036,rz:.060,z:.305,c:0xeec4ae},{y:.268,r:.016,rz:.018,z:.292,c:C.sk}],{turn:Math.PI/4}));
      return{H,headY:1.315,/* mob: his hands aren't folded for once */body:mob?join(body,col,ch):join(body,col,ch,blank(wr),blank(hn)),hat:join(hair,ears(H,C.sk,{y:.20,s:.052}),ns),back:C.hair,arms:mob?[arm([[-.175,1.150,0],[-.255,1.000,.015],[-.258,.860,.060],[-.235,.775,.100]],{...cuff,hand:undefined,r:.060}),R]:[L,R],sk:{...cuff,hand:undefined,r:.060},still:mob?{f:1}:{l:1,r:1,f:1},sh:[.175,1.15],legs:feet(.110,.18,0x1f1d30,0x343248,{s:.95})}},
    /* THE WOODCUTTER. Hasn't been to the berry woods since he saw a bear there. In his fur vest he looks like one himself */
    woodcutter(S,mob){const C={fu:0x9c5f3c,fuD:0x6c3d2c,sh:0x47788c,shD:0x2f5568,ke:0xf6e3c0,keD:0xd2ab84,tr:0x6b6a4a,trD:0x4b4a38,be:0x6a3c2a,beD:0x43291f,beL:0x94583a,sk:0xefb48e},H=skull({w:1.03,h:.99,jaw:1.22,cheek:1.04});
      S({H,W:.70,face:{...E0,skin:C.sk,dark:0xb8704f,blush:0xe2694f,red:.44,cheek:[17,40,12],shade:[134,96,.62],iris:0xc99a5a,deep:0x5a3a20,eye:{x:36.5,y:69,a:18,b:17.5,lid:{inn:.05,out:.34,arch:.18,wing:.06,line:.13,rx:.60,ry:.84}},brow:{y:6,len:27,w:4.6,tilt:6.4,bow:3.2,c:0x5a3526},nose:0,mouth:{y:19,w:8,draw:(p,y,w,ink)=>lineP(p,[[-6,y+2],[-2,y-.4],[2,y+1.4],[6,y-.4]],2.1,ink)}},
        cloth:p=>{/* fur */p.strokeStyle=css(0x5a3022,.75);for(let j=0;j<5;j++)for(let i=0;i<19;i++){const x=(i+(j%2)*.5+.15*Math.sin(i*4.7+j*2.9))*27,y=112+j*25+2.5*Math.sin(i*2.3+j*3.1);p.lineWidth=2.6;p.beginPath();p.moveTo(x-4.5,y);p.quadraticCurveTo(x-1.5,y+7,x,y+8);p.quadraticCurveTo(x+1.5,y+7,x+4.5,y);p.stroke()}}});
      const B=[{y:.26,r:.292,rz:.268},{y:.50,r:.306,rz:.280,z:.008},{y:.78,r:.312,rz:.268,z:.008},{y:.95,r:.225,rz:.190},{y:1.04,r:.115,rz:.110}];
      const body=blank(clay().loft(10,[{...B[0],c:C.shD},{y:.40,r:.300,rz:.275,c:C.sh}]));
      const lu=n=>(a,i)=>(i+n)%2?[1.05,-.024]:[.96,.020],lc=n=>(a,i)=>hex((i+n)%2?C.fu:0x87503a);
      const vest=wrapUV(clay().loft(12,[{y:.355,r:.338,rz:.312,k:lu(0),c:C.fuD},{y:.530,r:.350,rz:.322,k:lu(1),c:lc(1)},{y:.780,r:.345,rz:.300,k:lu(0),c:lc(0)},{y:.930,r:.262,rz:.222,k:lu(1),c:lc(1)},{y:1.030,r:.150,rz:.140,c:C.fu}],{wrap:true,turn:Math.PI}),.33,1.03);
      vest.add(blank(clay().loft(12,[{y:.470,r:.380,rz:.352,c:0x3f2a26},{y:.538,r:.376,rz:.348,c:0x5f4036}],{turn:Math.PI})),ID);
      /* a pale kerchief, about where a bear has its moon */
      const ke=blank(clay().add(quilt([-46,-28,-10,10,28,46].map((d,i)=>{const q=[.055,.105,.145,.145,.105,.055][i];return[[...spot(B,d*RG,.985,.050),...EMPTY,0],[...spot(B,d*1.02*RG,.985-q*.55,.072),...EMPTY,0],[...spot(B,d*.96*RG,.985-q,.068),...EMPTY,0]]}),C.ke,0),ID).loft(8,[{y:.965,r:.190,rz:.180,z:.012,c:C.keD},{y:1.020,r:.200,rz:.192,z:.012,c:C.ke},{y:1.065,r:.135,rz:.132,c:C.keD}]));
      const hair=clay();for(const[x,y,z,q]of[[0,.490,-.030,.215],[-.120,.470,.165,.125],[.105,.485,.170,.120],[-.245,.400,.050,.130],[.245,.400,.050,.130],[-.160,.330,-.190,.180],[.160,.330,-.190,.180],[0,.190,-.225,.180]])lump(hair,x,y,z,q,C.be,C.beD);
      for(const q of SD)lump(hair,q*.215,.575,-.020,.095,C.beL,C.be);
      /* and a beard you could lose a squirrel in */
      const brd=quilt([[-98,.23,.06],[-80,.17,-.01],[-60,.115,-.075],[-34,.092,-.115],[-13,.036,-.140],[13,.036,-.135],[34,.092,-.120],[60,.115,-.070],[80,.17,-.015],[98,.23,.06]].map(([d,t,b],i)=>{const a=d*RG,P=(y,o,rr)=>{const q=rr?[Math.sin(a)*rr,y,Math.cos(a)*rr*.95+.045]:spot(H,a,y,o);return[...q,...EMPTY,0]};return[P(t,.016),P(lerp(t,b,.34),.074),P(b,0,.262-(i%2)*.012)]}),C.be,0);for(let i=0;i<brd.g.length;i++){const y=brd.p[i*3+1],c=mixc(C.beD,C.beL,smooth(-.14,.12,y));for(let j=0;j<3;j++)brd.t[i*3+j]=c[j]}
      const mo=blank(clay().tube(5,[[0,.128,.322,.026],[-.075,.112,.318,.044],[-.165,.088,.280,0]],[C.beL,C.beL,C.be],{up:[0,1,0]}).tube(5,[[0,.128,.322,.026],[.075,.112,.318,.044],[.165,.088,.280,0]],[C.beL,C.beL,C.be],{up:[0,1,0]}));
      const sk={skin:C.sk,c:C.sh,cl:C.shD,r:.076,hand:.066,roll:1};
      /* firewood on his shoulder */
      const lg=clay();if(!mob)for(const[y,z,h]of[[1.030,.030,.02],[1.030,-.105,-.03],[1.140,-.035,.0]])lg.add(blank(clay().loft(6,[{y:-.36+h,r:0,c:0xe6bd8a},{y:-.36+h,r:.060,c:0xd09a66},{y:-.36+h,r:.064,cut:1,c:0x5e4038},{y:.36+h,r:.064,c:0x7d5644},{y:.36+h,r:.060,cut:1,c:0xecc594},{y:.36+h,r:0,c:0xf3d5a6}])),new THREE.Matrix4().makeRotationX(Math.PI/2-.06).setPosition(.315,y,z));
      const L=arm([[-.265,.900,0],[-.440,.690,.02],[-.440,.500,.140],[-.430,.430,.190]],sk),R=join(arm([[.265,.900,0],[.470,.780,.10],[.420,.960,.270],[.385,1.040,.290]],sk),lg);
      return{H,headY:1.065,body:join(body,vest,ke),hat:join(blank(hair),brd,mo,ears(H,C.sk,{y:.19,s:.054}),nose(.316,.180,.050,mixc(C.sk,0xe07a5e,.35),0xd8866a)),back:C.beD,arms:[L,R],sh:[.265,.900],sk,legs:feet(.140,.36,0x4a3630,0x70523f,{s:1.08,leg:1,r:.112,lc:C.trD,lcl:C.tr})}},
    /* THE INNKEEPER. Hates the clown at the travelling show. Nobody has the heart to tell her about her hair and her nose */
    innkeeper(S,mob){const C={d:0xc9798c,dD:0x8f4c68,dL:0xe09aa6,ap:0xfaf0dc,apD:0xdcc6aa,hair:0xb9472f,hairD:0x7c2a2c,hairL:0xd9683f,sk:0xf8cba8},H=skull({w:1.02,h:.96,jaw:1.10,cheek:1.05});
      S({H,W:.69,face:{...E0,skin:C.sk,dark:0xc9805f,blush:0xee6a5a,red:.60,cheek:[17,35,13.5],shade:[132,100,.45],iris:0xa8d49a,deep:0x3f7050,eye:{x:38,y:66,a:20.5,b:20,lid:{inn:.05,out:.33,arch:.19,wing:.24}},brow:{y:8.5,len:24,w:2.6,tilt:5.4,bow:5.0,c:0x8c3a2c},nose:0,mouth:{y:23,w:9.5}},
        cloth:p=>{/* three soft diamonds on her apron */for(const[x,y,q]of[[34,150,8],[70,150,8],[52,178,8],[34,206,8],[70,206,8]]){p.fillStyle=css(0xe7a3a4,.85);p.beginPath();p.moveTo(x,y-q*1.35);p.lineTo(x+q,y);p.lineTo(x,y+q*1.35);p.lineTo(x-q,y);p.fill()}}});
      const B=[{y:.05,r:.388,rz:.364},{y:.26,r:.352,rz:.332},{y:.48,r:.294,rz:.272},{y:.655,r:.232,rz:.208,z:.006},{y:.80,r:.258,rz:.228,z:.020},{y:.93,r:.178,rz:.160},{y:.99,r:.092,rz:.090}];
      const body=blank(clay().loft(11,B.map((q,i)=>({...q,k:i<2?(a,j)=>j%2?1.03:.97:undefined,c:[C.dD,C.d,C.d,C.dD,C.d,C.dL,C.dL][i]}))));
      const ap=panel(B,[-50,-30,-10,10,30,50],[.672,.49,.31,.15],C.ap,{off:.020,wide:y=>y>.6?.86:1.02,low:d=>.045*Math.cos(d*1.6*RG),uv:[2,106,102,236],tint:y=>mixc(C.apD,C.ap,smooth(.10,.40,y))});
      body.add(blank(clay().loft(11,[{y:.635,r:.248,rz:.224,z:.006,c:C.apD},{y:.692,r:.246,rz:.222,z:.008,c:C.ap}])),ID);
      /* a frill around her neck */
      const fr=blank(clay().loft(14,[{y:.915,r:.235,rz:.218,z:.012,k:(a,i)=>i%2?[1.08,-.018]:[.94,.020],c:0xfffaf0},{y:.968,r:.165,rz:.155,z:.006,c:0xf0dfc9},{y:1.010,r:.115,rz:.112,c:C.dL}]));
      const hair=blank(comb(H,[[-100,.16,.030],[-84,.23,.034],[-62,.325,.034],[-34,.365,.036],[0,.400,.026],[34,.365,.036],[62,.325,.034],[84,.23,.034],[100,.16,.030]],C.hair,{top:.550,round:[[125,.090,.036],[152,.060,.040],[180,.050,.042],[208,.060,.040],[235,.090,.036]],tint:y=>mixc(C.hair,C.hairD,smooth(.44,.54,y)*.6)})),cu=clay();
      for(const q of SD)for(const[x,y,z,k]of[[.330,.330,-.020,.150],[.385,.205,-.010,.150],[.325,.095,-.030,.130],[.250,.300,-.170,.150],[.230,.120,-.190,.150]])lump(cu,q*x,y,z,k,C.hairL,C.hairD);
      const sk={skin:C.sk,c:C.d,cl:C.dL,r:.062,cuff:.074,hand:.054,end:C.dD};
      /* a tray with two mugs */
      const X=.375,Z=.330,Y=.835,tr=clay();if(!mob){tr.loft(9,[{y:Y-.012,r:.130,x:X,z:Z,c:0x7a4b34},{y:Y+.024,r:.205,x:X,z:Z,c:0xc48a58},{y:Y+.004,r:.180,x:X,z:Z,c:0x9a6844},{y:Y+.004,r:0,x:X,z:Z,c:0xa8734c}]);for(const[x,z]of[[-.072,-.030],[.070,.030]])tr.loft(6,[{y:Y,r:.050,x:X+x,z:Z+z,c:0x8a93a8},{y:Y+.125,r:.054,x:X+x,z:Z+z,c:0xc9d2de},{y:Y+.125,r:.050,x:X+x,z:Z+z,cut:1,c:0xfff6e0},{y:Y+.165,r:.036,x:X+x,z:Z+z,c:0xffffff},{y:Y+.175,r:0,x:X+x,z:Z+z}])}
      const L=arm([[-.205,.900,0],[-.400,.720,-.02],[-.290,.605,.170],[-.225,.600,.235]],sk),R=join(arm([[.205,.900,0],[.385,.690,.03],[.385,.765,.240],[.378,.800,.310]],sk),blank(tr));
      return{H,headY:1.005,neck:0xd8a07e,body:join(body,ap,fr),hat:join(hair,blank(cu),nose(.312,.158,.050,0xf06a50,0xc9402f)),back:C.hairD,arms:[L,R],still:{f:1},sh:[.205,.900],sk,legs:feet(.140,.24,0x5a3038,0x8a4a4e,{s:1.12})}}
  };
  /* a square with round corners, for things that are folded or boxed */
  const sq=(a)=>{const c=Math.abs(Math.cos(a)),s=Math.abs(Math.sin(a));return 1/Math.pow(Math.pow(c,5)+Math.pow(s,5),.2)*.86};
  /* torches and pitchforks only come out when they're a mob. at: where the hand is */
  const torch=([x,y,z])=>{const o=clay().tube(5,[[x-.045,y-.275,z-.045,.022],[x+.035,y+.225,z+.035,.026]],[0x6b4636,0x9a6a50]).loft(6,[{y:y+.190,r:.030,x:x+.029,z:z+.029,c:0x4a3432},{y:y+.240,r:.062,x:x+.037,z:z+.037,c:0x5f4440},{y:y+.310,r:.056,x:x+.048,z:z+.047,c:0x3a2a2c},{y:y+.325,r:0,x:x+.050,z:z+.049}]);return blank(flame(o,x+.045,y+.300,z+.045,1.0))};
  const fork=([x,y,z])=>{const t=y+.46,o=clay().tube(5,[[x+.010,.02,z+.010,.021],[x,t,z-.015,.021]],[0x7a5140,0xc08a5e]).tube(4,[[x-.160,t+.140,z-.018,.018],[x-.140,t+.040,z-.018,.019],[x,t+.005,z-.016,.020],[x+.140,t+.040,z-.018,.019],[x+.160,t+.140,z-.018,.018]],0x5a5868);for(const u of[-.160,0,.160])o.tube(3,[[x+u,t+(u?.130:0),z-.018,.018],[x+u,t+.340,z-.022,.015],[x+u,t+.440,z-.028,0]],[0x5a5868,0x8a8a9c,0xc4c6d4]);return blank(o)};
  const held=(b,what)=>{const[x,y]=b.sh,h=what==='torch'?[x+.275,y+.165,.315]:[x+.275,y+.010,.290];return join(what==='torch'?arm([[x,y,0],[x+.205,y-.115,.09],[x+.255,y+.080,.280],h],b.sk):arm([[x,y,0],[x+.180,y-.170,.05],[x+.255,y-.060,.240],h],b.sk),what==='torch'?torch(h):fork(h))};
  /* their sheet is half as fine as the witch's: nobody looks at them as closely, and there are many of them */
  const sheet=draw=>{const n=512,h=256,mk=()=>{const c=document.createElement('canvas');c.width=n;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.lineCap=x.lineJoin='round';return x},P=mk(),L=mk();draw(P,L);
    const d=new Uint8Array(n*n*4);[P,L].forEach((x,k)=>{x.setTransform(1,0,0,1,0,0);x.clearRect(490,240,22,16);const im=x.getImageData(0,0,n,h).data,o=k*n*h*4;for(let i=0;i<im.length;i+=4){const a=im[i+3]/255;d[o+i]=im[i]*a;d[o+i+1]=im[i+1]*a;d[o+i+2]=im[i+2]*a;d[o+i+3]=im[i+3]}});return dataTex(d,n,{wrap:false,sharp:4})};
  /* still: what never moves by itself is made in one piece with the body. l, r: the arms, f: the feet */
  const SHEETS={},make=(kind,mob=null)=>{const q={tris:0,kind,mob};let map,skin;
    const S=o=>{const h=o.H[o.H.length-1].y/.522;q.W=o.W;q.TOP=.470*h;q.LOW=-.050+Math.min(0,o.H[0].y);
      map=SHEETS[kind]=SHEETS[kind]||sheet((p,l)=>{cells(p,l,o.W,q.TOP,q.LOW,m=>face(p,l,m,o.face));if(o.cloth){p.save();p.beginPath();p.rect(0,103,512,137);p.clip();o.cloth(p,l);p.restore()}});
      /* skin turns gray in a blue shade, so theirs is a little warmer */
      skin=paint({...SOFT,shaded:[.72,.70,.80],velvet:1,fear:1,px:2.2,map,light:0xfff2d8,lining:[0,0,0,0],lift:1.35})};
    const M=o=>{q.tris+=o.tris;return mesh(o,skin)},b=WHO[kind](S,mob),st=b.still||{},body=b.body;/* free: nothing in their hands at all */if(mob)b.arms[1]=mob==='free'?(([x,y],k)=>arm([[x,y,0],[x+.085*k,y-.165*k,.015],[x+.085*k,y-.300*k,.060],[x+.060*k,y-.375*k,.095*k]],b.sk))(b.sh,Math.min(1,b.sh[1]/.84)):held(b,mob);
    if(b.neck)body.add(blank(clay().loft(6,[{y:b.headY-.13,r:.105,rz:.100,c:b.neck},{y:b.headY+.03,r:.100,rz:.098,z:.012,c:b.neck}])),ID);
    if(st.f)for(const f of b.legs)body.add(f.o,mat4(f.x,f.y,0));
    q.arms=b.arms.map((a,i)=>{if((i?st.r:st.l)&&!(i&&mob)&&mob!=='free'){body.add(a,ID);return null}const[x,y]=b.sh,X=i?x:-x;return group(X,y,0,M(clay().add(a,mat4(-X,-y,0))))});
    /* something in their hand that can go its own way. Its tip is at 0, and it points up */
    if(b.gear){const[x,y]=b.sh,[u,v,w]=b.gear.p,G=q.gear=group(u-x,v-y,w,M(b.gear.o));G.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(...b.gear.d).normalize());G.userData.p=G.position.clone();G.userData.q=G.quaternion.clone();q.arms[1].add(G)}
    q.legs=st.f?null:b.legs.map(f=>group(f.x,f.y,0,M(f.o)));
    const{faces}=headOf(o=>mesh(o,skin),b.H.slice(0,5),16,4,12,q.TOP,q.LOW,q.W,0),back=shell(8,b.H.map(e=>({...e,v:0,c:typeof b.back==='function'?b.back(e.y):b.back})),6,10,null);q.tris+=faces[0].geometry.index.count/3;
    const nod=group(0,0,0,...faces,M(b.hat.add(blank(back),ID))),LEAN=b.lean||.17;q.head=group(0,b.headY,0,nod);
    /* like the witch: they hold their heads so you see their faces, and straight when they're turned away */
    q.lean=see=>{nod.rotation.x=-LEAN*smooth(-.25,.5,see)};q.lean(1);
    q.up=group(0,0,0,M(body),...q.arms.filter(a=>a),q.head);q.g=group(0,0,0,q.up,...(q.legs||[]));q.tall=b.headY+.5;
    const NAMES={calm:0,blink:1,scared:2,happy:3};let on=-1;q.show=m=>{const k=NAMES[m]||0;if(k!==on){on=k;faces.forEach((f,i)=>f.visible=i===k)}};q.show('calm');return q};
  return{make,kinds:Object.keys(WHO)}})();

/* ---- the mill: its wheel, which can turn, the Spider's webs all over it, the flour sacks that got caught in them, and a ball of silk ---- */
/* the wheel. Every board is built facing the middle, so they all line up: two rims, six spokes on each side, twelve paddles */
const WHEEL=()=>{const o=clay(),N=12,IN=1.90,OUT=2.20,T=i=>i/N*TAU,at=(a,r,t,z)=>[Math.cos(a)*r-Math.sin(a)*t,Math.sin(a)*r+Math.cos(a)*t,z],shade=(c,i)=>mixc(c,i%2?0xffffff:0x2a1a30,.05);
  /* a board that points away from the middle: from r0 to r1, 2 t thick, from z0 to z1 */
  const board=(a,r0,r1,t,z0,z1,c)=>{const m=at(a,(r0+r1)/2,0,(z0+z1)/2),q=(...l)=>out(o,l.map(([r,t,z])=>at(a,r,t,z)),c,m);for(const s of[-t,t])q([r0,s,z0],[r1,s,z0],[r1,s,z1],[r0,s,z1]);for(const z of[z0,z1])q([r0,-t,z],[r1,-t,z],[r1,t,z],[r0,t,z]);q([r1,-t,z0],[r1,t,z0],[r1,t,z1],[r1,-t,z1])};
  for(const z of[-.42,.42]){const y0=z-.06,y1=z+.06;for(let i=0;i<N;i++){const a=T(i),b=T(i+1),c=shade(TIM,i),m=at((a+b)/2,(IN+OUT)/2,0,z);for(const r of[IN,OUT])out(o,[at(a,r,0,y0),at(b,r,0,y0),at(b,r,0,y1),at(a,r,0,y1)],c,m);for(const y of[y0,y1])out(o,[at(a,IN,0,y),at(b,IN,0,y),at(b,OUT,0,y),at(a,OUT,0,y)],c,m)}
    for(let i=0;i<N;i+=2)board(T(i),.12,IN+.02,.07,z-.045,z+.045,TIM)}
  for(let i=0;i<N;i++)board(T(i),1.70,2.44,.045,-.455,.455,shade(TIM_H,i));
  return pole(o,[0,0,-.9],[0,0,.7],.18,.18,6,BARK_D,TIM_E)};
/* everything is placed as seen from the middle of the mill */
const MILLK=()=>{const q=LIST.raised.find(q=>LIST.builds[q[0]][0]==='millK'),g=group(q[1],q[2],q[3]),SILKY=paint({...SOFT,px:1.1,lift:1.15}),L=[0xe9dcf2,0xfff6e6],V=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)];
  g.rotation.y=q[4];const wheel=mesh(WHEEL(),paint(Object.assign({side:THREE.DoubleSide},LOOKS.trim)));wheel.position.set(-.4,1.75,2.75);g.add(wheel);
  /* foam where the paddles go through the water. It bobs by itself, see WIND */
  const foam=(()=>{const o=clay();for(const[x,z,r]of[[-1.05,-.30,.20],[-.95,.34,.17],[.35,.62,.16],[1.05,-.26,.30],[1.18,.36,.27],[1.62,.10,.24],[2.05,-.22,.17],[2.2,.42,.14]])o.add(clay().loft(7,[{y:-.16,r:r*.95,c:0xdcefee,g:.25},{y:r*.35,r:r*1.05,c:0xf2faf8},{y:r*.85,r:0}]),mat4(x,0,z,x*3,1));for(let i=0;i<o.s.length;i++)o.s[i]=-.05;const j=joiner();j.add(o,[1,0,0,0,1,0,0,0,1,0,0,0]);const m=new THREE.Mesh(j.end().geo,MATS.solid[0]);m.receiveShadow=true;m.position.set(-.4,-LOW,2.75);m.visible=false;g.add(m);return m})();
  let k=77;const rn=()=>(k=k*16807%2147483647)/2147483647;
  /* one web. at: the point it is pulled in from */
  const piece=(at,make)=>{const o=clay(),line=(p,w=.024)=>o.tube(3,p.map(q=>[q[0]-at[0],q[1]-at[1],q[2]-at[2],w]),L);
    /* c: its middle. ends: what the long threads hold on to. The others sag between them */
    const web=(c,ends,rows,{sag=.13,close=true,w=.024,r0=.16}={})=>{ends.forEach(e=>line([c,e],w));const n=ends.length;for(let j=1;j<=rows;j++){const t=r0+(1-r0)*Math.pow(j/rows,1.12)*.93;for(let i=0;i<(close?n:n-1);i++){const a=V(c,ends[i],t*(1+(rn()-.5)*.05)),b=V(c,ends[(i+1)%n],t*(1+(rn()-.5)*.05)),m=V(V(a,b,.5),c,sag);line([a,m,b],w*.78)}}};
    /* a sack that was in the way, wrapped up and hung on a thread */
    const sack=(X,Y,Z,s,top)=>{const x=X-at[0],y=Y-at[1],z=Z-at[2];o.loft(8,[{y:y-.30*s,r:0,x,z,c:0xe6d8ea},{y:y-.24*s,r:.17*s,x,z},{y:y-.02*s,r:.23*s,x,z,c:0xfaf0e6},{y:y+.18*s,r:.16*s,x,z},{y:y+.27*s,r:.06*s,x,z,c:0xe6d8ea},{y:y+.36*s,r:.09*s,x,z},{y:y+.38*s,r:0,x,z}]);for(let i=0;i<4;i++){const h=Y-.18*s+i*.11*s,r=(.215-.02*Math.abs(i-1.3))*s;line(Array.from({length:7},(_,j)=>{const a=j/6*Math.PI*1.25-.9+i;return[X+Math.sin(a)*r*1.05,h+Math.sin(j*1.3+i)*.05*s,Z+Math.cos(a)*r*1.05]}),.016)}line([[X,Y+.36*s,Z],top],.026)};
    make(web,line,sack);const m=mesh(o,SILKY);m.position.set(...at);m.userData.at=at;m.tris=o.tris;g.add(m);return m};
  const round=(c,R,n,a0=.2)=>Array.from({length:n},(_,i)=>{const a=a0+i/n*TAU+(rn()-.5)*.16,r=R*(.93+rn()*.16);return[c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r,c[2]]});
  const webs=[
    /* over the wheel, with threads up to the roof and across to the wall */
    piece([-.25,1.95,3.34],(web,line,sack)=>{web([-.25,1.95,3.34],round([-.40,1.78,3.30],2.34,11),7);
      for(const[a,b]of[[[1.7,2.9,3.3],[2.42,4.0,2.1]],[[.6,3.95,3.3],[1.0,4.18,2.62]],[[-1.4,3.85,3.3],[-1.9,4.18,2.62]],[[1.9,.9,3.3],[3.7,.55,2.75]],[[-2.6,2.3,3.3],[-2.45,3.9,2.0]]])line([a,V(V(a,b,.5),[a[0],a[1]-.2,a[2]],.1),b],.028);
      sack(1.35,1.15,3.62,1.15,[1.05,3.05,3.36]);sack(-1.55,1.5,3.62,.95,[-1.45,3.3,3.36])}),
    /* in the corner beside it */
    piece([2.46,2.0,2.4],(web,line,sack)=>{web([2.46,2.5,2.0],[[2.42,4.25,1.85],[1.75,3.35,3.2],[1.95,2.0,3.3],[2.3,.75,3.2],[3.4,.03,3.3],[3.1,.03,2.2],[2.46,.2,1.85]],5,{close:false,sag:.10});sack(3.02,.42,2.75,1.0,[2.55,2.35,2.15])}),
    /* across the door, on the side */
    piece([2.70,1.20,-1.62],web=>web([2.70,1.20,-1.62],[[2.60,2.25,-1.95],[2.60,2.30,-1.15],[2.60,1.55,-.85],[2.62,.45,-.80],[2.95,.12,-1.35],[2.95,.12,-2.05],[2.62,.55,-2.45],[2.60,1.65,-2.40]],4))];
  /* three flour sacks, once they are out of there. from: where they hung, to: beside the door */
  const CLOTH=paint({...SOFT,px:1.3}),sacks=[[[1.35,.85,3.62],[3.62,0,-.62],.2],[[-1.55,1.2,3.62],[3.98,0,-.12],1.3],[[3.02,.1,2.75],[3.66,0,.34],2.2]].map(([from,to,a],i)=>{const s=[1.1,.95,1.02][i],o=clay().loft(7,[{y:0,r:.20*s,c:0xb98f5e},{y:.06*s,r:.245*s},{y:.26*s,r:.235*s,c:0xe2c490},{y:.40*s,r:.15*s},{y:.455*s,r:.075*s,c:0xb98f5e},{y:.50*s,r:.075*s,c:0x9a4a48},{y:.60*s,r:.135*s,c:0xeed6a6},{y:.605*s,r:.06*s,c:0xfff8ea},{y:.60*s,r:0,c:0xfff8ea}]),m=mesh(o,CLOTH);m.position.set(...to);m.rotation.y=a;Object.assign(m.userData,{from,to});m.visible=false;g.add(m);return m});
  g.visible=false;country.add(g);return{g,wheel,foam,webs,sacks}};
/* a ball of its silk */
const SILK=()=>{const o=clay().loft(9,[{y:0,r:0,c:0x9a86cf},{y:.03,r:.10},{y:.13,r:.165,c:0xc9b8f5},{y:.23,r:.10},{y:.265,r:0,c:0xe9defc}]);for(let i=0;i<4;i++){const t=i*.8;o.tube(3,Array.from({length:9},(_,j)=>{const a=j/8*TAU,x=Math.cos(a)*.168,y=Math.sin(a)*.140;return[x*Math.cos(t),.133+y*Math.cos(.5)+x*Math.sin(t)*.3,Math.sin(t)*x*.9+y*.45*(i%2?1:-1),.013]}),[0xf4ecff,0xffffff])}o.tube(3,[[.12,.05,.08,.013],[.24,.012,.16,.012],[.36,.012,.10,.012],[.46,.012,.20,.008]],0xf4ecff);
  return group(0,0,0,mesh(o,paint({...SOFT,px:1.3,lift:1.25})))};
/* one thread, a metre long, from here straight ahead */
const STRAND=()=>group(0,0,0,mesh(clay().tube(3,[[0,0,0,.016],[0,-.02,.5,.013],[0,0,1,.016]],[0xe9dcf2,0xfff6e6]),paint({...SOFT,px:.9,lift:1.15})));

/* ---- things for the first five minutes: the boat, her luggage, a stick, what the hunter leaves behind, and his map ---- */
