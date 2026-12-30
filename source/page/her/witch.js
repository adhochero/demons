/* the witch. Whoever plays her decides how she looks: skin, eyes, hair, hat, clothes and what she has around her neck. She is made like the people in town, only with a hat and with points where cloth ends.
   dress(look) can be called at any time. The joints stay the same, so everything she does still fits, no matter what she wears */
const OUTFIT=(()=>{
  const V=(...a)=>a;
  return{
    skin:V({s:0xfbdcc6,d:0xdc9c7e,b:0xee8a72},{s:0xf9cda6,d:0xd98a66,b:0xec7a5c},{s:0xefb98c,d:0xc07850,b:0xe8704f},{s:0xd99a70,d:0x9c5238,b:0xd8583f},{s:0xb87852,d:0x7d4532,b:0xd2503c},{s:0x8c5a40,d:0x57322b,b:0xbd4a3c}),
    eyes:V({i:0xa6d98e,d:0x2f7a55},{i:0x9ad0ea,d:0x33658c},{i:0xe8a04e,d:0x7a3a1c},{i:0xc6abee,d:0x5e438f},{i:0xb7c6cc,d:0x4a5a6a},{i:0xf2b24c,d:0x9c4f1e}),
    tone:V({m:0xcf4f2a,d:0x7c2a24,l:0xf2904a},{m:0x9a3f2c,d:0x561f24,l:0xc9683f},{m:0xa8703f,d:0x63382a,l:0xd6a064},{m:0x7a4630,d:0x432421,l:0xab6d45},{m:0x55332e,d:0x2f1c22,l:0x7f5140},{m:0x35262f,d:0x211823,l:0x574250},{m:0xecc26e,d:0xb07c40,l:0xffe09a},{m:0xe6dfdd,d:0xab9ea8,l:0xffffff}),
    hair:V('long','braids','bob','curls','short'),
    hat:V('witch','rope','pages','hood','straw','none'),
    coat:V('witch','rope','long','robe'),
    neck:V('scarf','silk','wool','kerchief','none'),
    /* what a dye does to cloth. '': the color it came in */
    dye:{red:0xab4149,orange:0xcb7436,yellow:0xdcae45,green:0x5d8a52,blue:0x44719f,purple:0x6a4f9c,pink:0xcf7f93,brown:0x87604a,black:0x3f3b49,white:0xe8dfcf}}})();
const DRESS={
  witch:{coat:0x56447e,coatD:0x382a54,coatL:0x6d599b,in:0x8a3f62,inD:0x57264a,cape:0x8a3f62,capeD:0x57264a,trim:0xf5b04c,trimD:0xc97a34,boot:0x3b2640,bootL:0x6a4560,bag:0xb8693a,bagD:0x7a3f2a,bagL:0xd8894c},
  rope:{coat:0x5d6680,coatD:0x3c4259,coatL:0x7a849e,in:0x7b5f4c,inD:0x4e3a34,trim:0x828ca6,tr:0x927056,trD:0x634a3f,trL:0xa98768,rope:0xc99a62,ropeD:0x8f6238,boot:0x503a37,bootL:0x7a5a4c},
  long:{coat:0x4b5796,coatD:0x2f3766,coatL:0x6674b4,in:0x2a2f56,star:0xf4b557,button:0xd9a066,buttonD:0x85552f,trim:0x7381c0,boot:0x5a3b30,bootL:0x8a604a,bag:0xa86338,bagD:0x6e3d28,bagL:0xcb8450},
  robe:{coat:0x565469,coatD:0x363343,coatL:0x74718a,in:0x3a3646,trim:0x3b3747,belt:0x8d5538,beltD:0x5a3325,rope:0xb99768,bone:0xf3e9cf,boneD:0xc9b48e,boot:0x33303c,bootL:0x575366,bag:0x96583a,bagD:0x5f3526,bagL:0xb8764e}};
const HATS={witch:{hat:0x4c3a72,hatD:0x33264f,hatL:0x6f5a9d,tip:0xb79be0,trim:0xf5b04c,trimD:0xc97a34},rope:{hat:0x59617a,hatD:0x393f55,hatL:0x7b849e,tip:0x9aa3ba,rope:0xc99a62,ropeD:0x8f6238},
  pages:{hat:0x4650a0,hatD:0x2d3468,hatL:0x6874c0,tip:0x8d99dc,paper:0xe6cfa2,paperD:0xa98257},hood:{hat:0x565469,hatD:0x363343,hatL:0x74718a,tip:0x7d7a90},straw:{hat:0xf2c866,hatD:0xc28a3c,hatL:0xffe08e,band:0x7a5aa6,bandD:0x523a78}};
const NECKS={scarf:[0xf2ae48,0xb8662f,0x9a4a28],silk:[0xc3b0f7,0x8a6fd0,0x6a4fae],wool:[0x6fb0cc,0x3c7298,0x2e5a80],kerchief:[0xcf5344,0x8f2f34,0x742530]};
/* a dye goes into the cloth. Gold, rope, leather, paper and straw stay the way they are */
const DYED={shades(k){const d=OUTFIT.dye[k];if(!d)return null;const pale=k==='white'||k==='yellow';return{d,dk:mixc(d,0x24162e,pale?.27:.38),lt:mixc(d,0xfff0d8,k==='black'?.16:.20),tr:mixc(d,0xfff4e4,k==='white'?.45:.30)}},
  hat(k,c){const C=HATS[k],q=C&&DYED.shades(c);return!q?C:C.band?{...C,band:q.d,bandD:q.dk}:{...C,hat:q.d,hatD:q.dk,hatL:q.lt,tip:mixc(q.d,0xffffff,.38)}},
  coat(k,c){const C=DRESS[k],q=DYED.shades(c);if(!q)return C;const o={...C,coat:q.d,coatD:q.dk,coatL:q.lt};if(k==='witch'){/* the inside and the cape go along with it */const w=mixc(q.dk,0x57264a,.30);o.cape=o.in=mixc(w,q.d,.18);o.capeD=o.inD=mixc(w,0x24162e,.35)}else{o.trim=q.tr;if(k==='long')o.in=mixc(q.dk,0x1c1230,.30)}return o},
  neck(k,c){const C=NECKS[k],q=C&&DYED.shades(c);return!q?C:[q.d,mixc(q.d,0x3a1a20,.34),mixc(q.d,0x2a1220,.50)]}};
const WITCH={lash:0x2c1526,white:0xfffdf7};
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
  const w={tris:0},K=300,FACES=5,W=.64,TOP=.470,LOW=-.055,RG=Math.PI/180,E0=239.6/512,E1=255/512,EDGE_=237.5/512,IN_=205/512;
  const uv=(o,f)=>{for(let i=0;i<o.g.length;i++){const[a,b]=f(o.u[i*2],o.u[i*2+1]);o.u[i*2]=a;o.u[i*2+1]=b}return o},at_=(o,m)=>clay().add(o,m);
  /* ---- the sheet: five faces, the front of what she wears, a strip that is written on, a strip of edge and the folds of her scarf ---- */
  const sheet=L=>{const S=OUTFIT.skin[L.skin],E=OUTFIT.eyes[L.eyes],H=OUTFIT.tone[L.tone],D=DYED.coat(L.coat,L.coatC),F={...WITCH,iris:E.i,deep:E.d},brow=mixc(H.m,H.d,L.tone===7?.35:.55);
    return fineSheet((p,l)=>{
      const sx=128/(W*K),sy=96/((TOP-LOW)*K);
      for(let m=0;m<FACES;m++){const ox=m%4*128,oy=(m>>2)*101;for(const q of[p,l]){q.save();q.beginPath();q.rect(ox,oy,128,101);q.clip();q.translate(ox+64,oy+.5+TOP*K*sy);q.scale(sx,sy)}
        p.fillStyle=css(S.s);p.fillRect(-120,-170,240,190);
        /* the hat keeps the sun off her forehead */
        p.fillStyle=fade(p,0,-138,0,-88,[0,S.d,.72],[1,S.d,0]);p.fillRect(-120,-170,240,100);
        p.fillStyle=fade(p,0,-6,0,8,[0,S.d,0],[1,S.d,.55]);p.fillRect(-120,-6,240,30);
        const X=38.5,Y=-59,a=20.5,b=20,red=m===4?.60:.42;
        for(const s of SD){p.fillStyle=css(S.b,red);p.beginPath();p.ellipse(s*58,-33,12,6,s*-.10,0,TAU);p.fill();
          if(L.skin<4)for(const[u,v]of[[52,-36],[58,-32.5],[63.5,-36.5]]){p.fillStyle=css(S.d,.55);p.beginPath();p.arc(s*u,v,1.05,0,TAU);p.fill()}}
        for(const s of SD){const x=s*X;
          if(m===1)shutP(p,x,Y+2.5,a*.98,b*.86,s,F.lash);
          else if(m===4)shutP(p,x,Y+3.5,a*.98,b*1.15,s,F.lash,1);
          else if(m===3){eyeW(p,l,x,Y,a,b,s,F,{inn:.02,out:.46,arch:.08,pup:[.38,.42],look:[0,.05],wing:.12});dropP(p,x+s*19,Y+22,3)}
          else if(m===2)eyeW(p,l,x,Y,a,b,s,F,{inn:.40,out:.18,arch:.05,rx:.58,pup:[.36,.41],wing:.22});
          else eyeW(p,l,x,Y,a,b,s,F,{inn:.09,out:.32,arch:.205,wing:.20});
          /* her brows do half of the talking. From up there a straight one looks like a frown, so they fall off a little toward the outside */
          const len=23,by=Y-b-6.5-(m===4?3:0),tl=m===2?-8:m===3?9:3.2,bow=m===2?1.5:m===4?5.5:4.4;swash(p,[[x-s*len*.52,by-tl*.65-1.2],[x+s*len*.02,by-bow],[x+s*len*.55,by+tl*.65+2.2]],t=>2.3*(.62+.55*Math.sin(.4+t*2.0)),css(brow))}
        /* a hint of a nose, and what her mouth says about it all */
        p.fillStyle=css(S.d,.75);p.beginPath();p.ellipse(0,-41,2.4,1.6,0,0,TAU);p.fill();
        const ink=0x7c2a34;
        if(m===2)lineP(p,[[-7,-24.4],[0,-26.2],[7.5,-24]],2.3,ink);
        else if(m===3)lineP(p,[[-9,-21.5],[-4.4,-26],[.5,-22.8],[5.4,-26.2],[10,-22]],2.1,ink);
        else if(m===4){p.fillStyle=css(ink);p.beginPath();p.moveTo(-11,-31);p.quadraticCurveTo(0,-27,11,-31);p.quadraticCurveTo(8.8,-16,0,-15.5);p.quadraticCurveTo(-8.8,-16,-11,-31);p.fill();p.fillStyle=css(0xf07f7a);p.beginPath();p.ellipse(0,-18.8,5.4,2.8,0,0,TAU);p.fill()}
        else lineP(p,[[-8.5,-27],[-3.8,-23.4],[3,-23.6],[9,-28.2]],2.3,ink);
        for(const q of[p,l])q.restore()}
      /* what she wears, unrolled. 0 is the middle of the front, 190 goes all the way to the back, 0 is her neck and 98 the hem */
      p.save();p.beginPath();p.rect(130,103,382,99);p.clip();p.translate(320,103);COATS[L.coat].paint(p,D,L);p.restore();
      /* old pages, for the hat that has them wrapped around it */
      if(L.hat==='pages'){p.save();p.beginPath();p.rect(0,203,486,22);p.clip();const q=k=>{const v=Math.sin(k*91.7)*43758.55;return v-Math.floor(v)};for(let j=0;j<3;j++)for(let x=5+q(j)*7,c=j*50;x<470;){/* a word: loops, now and then a tall one */const k=2+Math.floor(q(x*1.3+j)*5),y=210.4+j*6.2,W_=[[x-.8,y-.3]];for(let e=0;e<k;e++){const h=q(++c)>.76?4.5:1.9+q(c*2.3)*.7;for(let i=0;i<6;i++){const u=i/6;W_.push([x+(e+u)*2.05+.75*Math.sin(u*TAU),y-h*(1-Math.cos(u*TAU))/2])}}W_.push([x+k*2.05+1,y-.5]);swash(p,W_,()=>.40,css(0x3f2c30,.88));x+=k*2.05+3+q(x*1.7)*3}p.restore()}
      /* gold edge for hat and cape */
      p.fillStyle=css(HATS.witch.trim);p.fillRect(0,226,486,8);p.fillStyle=css(HATS.witch.hatD);p.fillRect(0,234,486,4);
      /* the scarf, unrolled: folds that run into the knot */
      const N=DYED.neck(L.neck,L.neckC);if(N&&(L.neck==='scarf'||L.neck==='silk')){p.save();p.beginPath();p.rect(0,239,480,16.5);p.clip();const kx=283,ky=246.5;
        for(const[x,y,q,bow]of[[70,241.5,1.15,-1],[110,247.5,1.35,2.6],[60,253,1.2,3.2],[196,243.2,.8,-.6],[196,251.4,.9,2.4],[420,242.5,1.1,-1],[400,249.5,1.2,2.2]])swash(p,[[kx+(x<kx?-9:9),ky+(y-ky)*.25],[(kx*1.4+x*.6)/2,(ky+y)/2+bow*.5],[(kx*.5+x*1.5)/2,y+bow*.4],[x,y]],t=>q*(1-.75*t),css(N[2],.62));p.restore()}})};
  /* ---- hair. Every lock is a column of points: distance from the middle, height, a bit to the side ---- */
  const R0=[.262,.440],R1=[.334,.372],R2=[.345,.360],B0=[.225,.330],B2=[.328,.232];  // B: lower at the back, so it stays under the hat when that tips back in a hug
  const col=(a,q,m=1)=>q.map(([r,y,da=0])=>{const t=(a+da*m)*RG;return[Math.sin(t)*r,y,Math.cos(t)*r*.94-.012,...EMPTY,0]});
  const shadeHair=(o,H,y0=-.20,y1=.10)=>{for(let i=0;i<o.g.length;i++){const y=o.p[i*3+1],t=mixc(mixc(H.l,H.m,smooth(y0,y1,y)),H.d,smooth(.27,.42,y)*.70);for(let j=0;j<3;j++)o.t[i*3+j]=t[j]}return o};
  const lump=(o,x,y,z,r,c,d,n=6)=>o.loft(n,[{y:y-r*.80,r:0,x,z,c:d},{y:y-r*.30,r:r*.98,x,z,c:mixc(d,c,.45)},{y:y+r*.42,r:r*.84,x,z,c},{y:y+r*.86,r:0,x,z,c:mixc(c,0xffffff,.14)}],{turn:x*11+z*5});
  const ear=(c,d)=>{const o=clay();for(const s of SD)o.loft(5,[{y:.150,r:0,x:s*.300,z:.006,c:d},{y:.185,r:.024,rz:.040,x:s*.326,z:-.002,c},{y:.222,r:.026,rz:.042,x:s*.332,z:-.008,c},{y:.246,r:0,x:s*.310,z:-.004,c}]);return blank(o)};
  /* the fringe. Uneven, but softer than it used to be */
  const FRINGE={
    long:[[-49,.285,-3],[-37,.330,2],[-24,.302,6],[-13,.345,6],[-1,.268,7],[13,.342,7],[25,.306,6],[38,.332,3],[49,.280,3]],
    braids:[[-49,.226,0],[-39,.262,-1],[-28,.306,-1],[-14,.356,-1],[-1,.404,0],[12,.356,1],[26,.306,1],[38,.262,1],[49,.226,0]],
    bob:[[-49,.292,0],[-37,.300,0],[-25,.306,0],[-12,.309,0],[0,.310,0],[12,.309,0],[25,.306,0],[37,.300,0],[49,.292,0]],
    curls:[[-49,.310,-2],[-37,.345,2],[-24,.330,4],[-13,.352,4],[-1,.330,4],[13,.352,4],[25,.332,4],[38,.345,2],[49,.310,2]],
    short:[[-49,.330,-4],[-37,.300,4],[-24,.338,6],[-13,.290,8],[-1,.334,8],[13,.282,9],[25,.330,8],[38,.296,6],[49,.325,3]]};
  const SIDE={
    long:[[58,[R0,R2,[.356,.215],[.352,.075]]],[69,[R0,R2,[.376,.175],[.384,.045],[.362,-.085,-3],[.352,-.185,-7]]],[82,[R0,R2,[.382,.180],[.402,.050],[.388,-.060]]],[98,[[.250,.395],[.340,.305],[.386,.170],[.424,.020],[.438,-.110],[.484,-.190]]],[115,[B0,B2,[.384,.170],[.420,.010],[.424,-.105]]],[134,[B0,B2,[.380,.170],[.428,-.005],[.444,-.125],[.476,-.215]]],[156,[B0,B2,[.376,.170],[.420,-.010],[.426,-.130]]],[180,[B0,B2,[.374,.170],[.428,-.025],[.446,-.140],[.468,-.240]]]],
    braids:[[59,[R0,R2,[.348,.235]]],[71,[R0,[.342,.345],[.344,.245]]],[85,[R0,[.340,.330],[.342,.250]]],[104,[[.250,.395],[.336,.300],[.352,.180],[.344,.080]]],[122,[B0,B2,[.350,.170],[.336,.030]]],[141,[B0,B2,[.348,.170],[.326,.000]]],[160,[B0,B2,[.346,.170],[.318,-.010]]],[180,[B0,B2,[.346,.170],[.316,-.014]]]],
    bob:[[59,[R0,R2,[.362,.215],[.368,.080],[.350,-.020]]],[71,[R0,R2,[.378,.170],[.394,.050],[.372,-.045]]],[85,[R0,R2,[.382,.170],[.402,.045],[.378,-.055]]],[104,[[.250,.395],[.340,.305],[.386,.170],[.406,.040],[.380,-.062]]],[122,[B0,B2,[.386,.170],[.406,.035],[.378,-.066]]],[141,[B0,B2,[.384,.170],[.404,.035],[.374,-.068]]],[160,[B0,B2,[.382,.170],[.402,.035],[.372,-.070]]],[180,[B0,B2,[.382,.170],[.402,.035],[.372,-.070]]]],
    curls:[[59,[R0,R2,[.350,.250]]],[71,[R0,R2,[.352,.200]]],[85,[R0,R2,[.352,.180]]],[104,[[.250,.395],[.338,.305],[.350,.150]]],[122,[B0,B2,[.350,.150]]],[141,[B0,B2,[.348,.130]]],[160,[B0,B2,[.346,.130]]],[180,[B0,B2,[.346,.130]]]],
    short:[[59,[R0,[.340,.350],[.340,.235]]],[71,[R0,[.336,.345],[.336,.170]]],[85,[R0,[.334,.330],[.336,.262]]],[104,[[.250,.395],[.332,.300],[.342,.190],[.338,.110]]],[122,[B0,B2,[.344,.170],[.336,.050]]],[141,[B0,B2,[.342,.170],[.330,.085]]],[160,[B0,B2,[.342,.170],[.326,.035]]],[180,[B0,B2,[.342,.170],[.324,.070]]]]};
  const hair=(k,H,hat)=>{const bare=hat==='none',hood=hat==='hood',up=q=>bare?[[0,.560],[.165,.532],...q]:q;
    /* without a hat the back starts at the crown as well. Under the hood only what hangs in front of it is left */
    const fr=FRINGE[k].map(([a,y,da])=>col(a,up([R0,R1,[.345,y,da]]))),sd=SIDE[k].map(([a,q])=>[a,bare&&q[0]!==R0?[R0,[.338,.330],...q.slice(2)]:hood?q.map(([r,y,d])=>[Math.min(r,.350),y,d]).filter((v,i)=>i<2||v[1]>.10):q]);
    const o=shadeHair(blank(quilt([...sd.slice(0,-1).reverse().map(([a,q])=>col(-a,up(q),-1)),...fr,...sd.map(([a,q])=>col(a,up(q)))],H.m)),H);
    if(k==='braids'&&!hood)for(const s of SD){/* one strand over the other */for(const[x,y,z,r,t]of[[.340,.112,.030,.070,.5],[.362,.040,.066,.076,-.5],[.368,-.040,.100,.076,.5],[.372,-.116,.130,.070,-.5],[.374,-.182,.152,.058,.5]])o.add(lump(clay(),0,0,0,r,H.m,mixc(H.d,H.m,.45),5),mat4(s*x,y,z,0,[1.0,1.08,1.0],-.42,s*t));
      o.loft(5,[{y:-.246,r:.026,x:s*.374,z:.168,c:0xd98f38},{y:-.226,r:.040,x:s*.375,z:.164,c:0xf9c463},{y:-.206,r:.030,x:s*.375,z:.160,c:0xe9a845}]);o.loft(5,[{y:-.330,r:0,x:s*.372,z:.196,c:H.l},{y:-.272,r:.050,x:s*.374,z:.180,c:H.m},{y:-.236,r:.026,x:s*.374,z:.168,c:H.m}])}
    if(k==='curls'&&!hood){for(const s of SD)for(const[x,y,z,r]of[[.325,.205,.105,.090],[.365,.075,.055,.098],[.360,.190,-.060,.112],[.335,.030,-.110,.112]])lump(o,s*x,y,z,r,H.m,H.d);for(const[x,y,z,r]of[[-.17,.10,-.300,.130],[.17,.10,-.300,.130],[0,.18,-.330,.125],[0,-.01,-.315,.118]])lump(o,x,y,z,r,H.m,H.d);
      if(bare)for(const[x,y,z,r]of[[0,.500,.02,.180],[-.19,.450,.09,.120],[.19,.450,.09,.120],[-.22,.40,-.09,.140],[.22,.40,-.09,.140],[0,.42,-.20,.170],[0,.440,.20,.110]])lump(o,x,y,z,r,H.m,H.d)}
    return blank(o)};
  /* ---- hats: what stays on her head, the part that swings, where that is, how it sits ---- */
  const ring=(o,y,lean,ph,R,rad,C,D,n=9,sides=3)=>{const q=[];for(let i=0;i<=n;i++){const a=i/n*TAU,y1=y+Math.sin(a+ph)*lean,c=R(y1);q.push([c[1]+Math.sin(a)*(c[0]+rad*.45),y1,c[2]+Math.cos(a)*(c[0]+rad*.45),rad])}return o.tube(sides,q,q.map((_,i)=>i%2?C:D),{up:[0,1,0]})};
  const along=B=>y=>{let i=1;while(i<B.length-1&&B[i].y<y)i++;const a=B[i-1],b=B[i],t=clamp((y-a.y)/(b.y-a.y||1));return[lerp(a.r,b.r,t),lerp(a.x||0,b.x||0,t),lerp(a.z||0,b.z||0,t)]};
  const HAT={
    /* the one she came with: the brim lifts in front so you see her face, droops at the sides, and the top curls over like a horn */
    witch(C){const brim=a=>{const c=Math.cos(a),s=Math.sin(a),f=Math.max(0,c),b=Math.max(0,-c);return[lerp(1,.80,f)*(1+.05*b),.150*Math.pow(f,1.3)-.115*s*s-.035*b+.012*Math.sin(a*3+1)]},half=a=>{const q=brim(a);return[lerp(1,q[0],.45),q[1]*.42]};
      const BR=uv(clay().loft(14,[{y:-.055,r:.625,k:brim,v:EDGE_,c:C.hat},{y:.010,r:.460,k:half,v:IN_,c:C.hatL},{y:.075,r:.325,v:IN_,c:C.hatD}],{wrap:true,turn:Math.PI}),(a,b)=>[a*.94,b]);
      const crown=blank(clay().loft(8,[{y:.13,r:.318,c:C.hatD},{y:.29,r:.250,z:-.015,x:.01,c:C.hat},{y:.45,r:.170,z:-.04,x:.02,c:C.hat}])),band=blank(clay().loft(8,[{y:.056,r:.360,c:C.trimD},{y:.176,r:.316,c:C.trim}]));
      return{on:join(BR,crown,band),top:blank(clay().loft(6,[{y:-.080,r:.196,z:.004,c:C.hat},{y:.004,r:.180,c:C.hat},{y:.125,r:.130,x:-.060,z:-.015,tz:.55,c:C.hat},{y:.196,r:.092,x:-.215,z:-.035,tz:1.15,c:C.hatL},{y:.150,r:.062,x:-.385,z:-.050,tz:1.95,c:C.hatL},{y:.010,r:.035,x:-.478,z:-.055,tz:2.75,c:C.tip},{y:-.105,r:0,x:-.452,z:-.05,c:C.tip}])),at:[.02,.445,-.04],sit:[-.20,0,.09]}},
    /* soft and heavy, like a bell, with a rope around it so the wind can't have it */
    rope(C){const brim=a=>{const c=Math.cos(a),s=Math.sin(a),f=Math.max(0,c),b=Math.max(0,-c);return[lerp(1,.86,f)*(1+.03*b),.245*Math.pow(f,1.25)-.040*s*s+.014*Math.sin(a*3+.4)]},half=a=>{const q=brim(a);return[lerp(1,q[0],.6),q[1]*.55]};
      const B=[{y:.040,r:.362,z:0},{y:.170,r:.352,x:-.004},{y:.310,r:.302,x:-.024,z:-.022},{y:.430,r:.218,x:-.066,z:-.045}];
      const o=blank(clay().loft(14,[{y:-.196,r:.575,k:brim,c:C.hatD},{y:-.160,r:.590,k:brim,c:C.hatL},{y:-.020,r:.500,k:half,c:C.hat},{y:.070,r:.358,c:C.hatD}],{turn:Math.PI}).loft(9,[{...B[0],c:C.hatD},{...B[1],c:C.hat},{...B[2]},{...B[3],c:C.hatL},{y:.455,r:0,x:-.070,z:-.048}]));
      const R=along(B),rp=clay();ring(rp,.092,.028,.4,R,.030,C.rope,C.ropeD);ring(rp,.180,.050,2.6,R,.028,C.rope,C.ropeD);
      /* the knot, with both ends hanging */
      const k=[.315,.150,.272];lump(rp,...k,.050,C.rope,C.ropeD,5);rp.tube(4,[[k[0],k[1],k[2],.020],[k[0]+.045,k[1]-.055,k[2]+.040,.021],[k[0]+.060,k[1]-.130,k[2]+.050,0]],[C.rope,C.ropeD]);rp.tube(4,[[k[0],k[1],k[2],.018],[k[0]+.085,k[1]+.005,k[2]-.015,.020],[k[0]+.130,k[1]-.045,k[2]-.020,0]],[C.rope,C.ropeD]);
      return{on:join(o,blank(rp)),top:blank(clay().loft(6,[{y:-.050,r:.236,x:.014,z:.008,c:C.hatL},{y:.020,r:.204,x:-.006,c:C.hatL},{y:.110,r:.156,x:-.066,z:-.018,tz:.55,c:C.hat},{y:.155,r:.114,x:-.190,z:-.034,tz:1.15,c:C.hat},{y:.110,r:.080,x:-.315,z:-.044,tz:1.75,c:C.hatL},{y:.060,r:.056,x:-.405,z:-.048,tz:1.45,c:C.hatL},{y:.080,r:.040,x:-.475,z:-.050,tz:.75,c:C.tip},{y:.160,r:0,x:-.500,z:-.05,c:C.tip}])),at:[-.066,.430,-.045],sit:[-.17,0,.08]}},
    /* tall, with a curl at the top, and somebody's old notes wrapped around it */
    pages(C){const brim=a=>{const c=Math.cos(a),s=Math.sin(a),f=Math.max(0,c),b=Math.max(0,-c);return[lerp(1,.80,f)*(1+.05*b),.185*Math.pow(f,1.3)-.120*s*s-.050*b+.016*Math.sin(a*2+.8)]},half=a=>{const q=brim(a);return[lerp(1,q[0],.5),q[1]*.45]};
      const B=[{y:.050,r:.340},{y:.240,r:.268,x:.004,z:-.012},{y:.410,r:.190,x:.012,z:-.032},{y:.520,r:.138,x:.026,z:-.045}];
      const o=blank(clay().loft(14,[{y:-.082,r:.620,k:brim,c:C.hatL},{y:-.052,r:.628,k:brim,c:C.hatL},{y:.006,r:.468,k:half,c:C.hat},{y:.070,r:.336,c:C.hatD}],{turn:Math.PI}).loft(9,[{...B[0],c:C.hatD},{...B[1],c:C.hat},{...B[2]},{...B[3],c:C.hat},{y:.535,r:0,x:.028,z:-.046}]));
      const R=along(B),pg=clay(),V0=204/512,V1=223/512,note=(q,u0,du,ys)=>{for(let i=0;i<q.g.length;i++){q.u[i*2]=(4+(u0+q.u[i*2]*du)*470)/512;if(ys)q.u[i*2+1]=lerp(V1,V0,clamp((q.p[i*3+1]-ys[0])/(ys[1]-ys[0])))}return q};
      /* three broad strips, one over the other. How tall they are compared to the hat is measured in his picture */
      for(const[y0,y1,tx,tz,t,u0]of[[.070,.226,.04,-.075,.2,.02],[.214,.346,-.02,.045,1.4,.42],[.338,.436,.05,-.10,2.7,.18]]){const a=R(y0),b=R(y1),m=(y0+y1)/2,wob=(a,i)=>[1,[.006,-.005,.004,-.007,.003][i%5]];
        const q=note(clay().loft(9,[{y:y0-m,r:a[0]+.030,k:wob,c:C.paperD},{y:y0-m+.022,r:lerp(a[0],b[0],.14)+.030,k:wob,c:C.paper},{y:y1-m,r:b[0]+.026,k:wob,c:C.paper}],{wrap:true,turn:t}),u0,.55,[y0-m,y1-m]);pg.add(q,mat4((a[1]+b[1])/2,m,(a[2]+b[2])/2,0,1,tx,tz))}
      /* and the ends that stick out: where around the hat, how high, how tall, how long, how far they lean out, and which way they point */
      const flap=(a,y,h,l,out,up,u)=>{const c=R(y),s=Math.sin(a),k=Math.cos(a),r=c[0]+.034,P=(d,v)=>[c[1]+s*(r+d*out)+k*d,y+v+d*up,c[2]+k*(r+d*out)-s*d],f=clay();const e=-.03*Math.sign(l),Q=[P(e,-h/2),P(l*.86,-h*.58),P(l,h*.10),P(l*.80,h*.52),P(e,h/2)],U=[0,.11,.13,.10,0],W_=[V1,V1,(V0+V1)/2,V0,V0],T_=[C.paperD,C.paper,C.paper,C.paper,C.paper];if(l<0)for(const q of[Q,U,W_,T_])q.reverse();f.face(Q,T_.map(hex));for(let i=0;i<5;i++){f.u[i*2]=(4+(u+U[i])*470)/512;f.u[i*2+1]=W_[i]}pg.add(f,ID)};
      flap(1.15,.262,.105,.15,.30,.30,.30);flap(1.25,.128,.130,.17,.34,.22,.62);flap(-.46,.392,.090,-.16,.12,.02,.80);
      /* one lies across, with a pointed end down on the brim */
      {const q=[[.10,.158],[.46,.122],[.80,.076],[1.10,.030]].map(([a,y])=>{const c=R(Math.max(.05,y));return[a,y,c[0]+.050+Math.max(0,.05-y)*1.7]}),o1=clay(),W_=.052;for(let i=0;i<3;i++){const P=(n,e)=>{const[a,y,r]=q[n];return[Math.sin(a)*(r+(e<0?.018:0)),y+e*W_,Math.cos(a)*(r+(e<0?.018:0))]};o1.face([P(i,-1),P(i+1,-1),P(i+1,1),P(i,1)],[C.paperD,C.paperD,C.paper,C.paper].map(hex));const u=k=>(4+(.40+k*.075)*470)/512,b=i*4;for(const[n,k,v]of[[0,i,V1],[1,i+1,V1],[2,i+1,V0],[3,i,V0]]){o1.u[(b+n)*2]=u(k);o1.u[(b+n)*2+1]=v}}
        const[a,y,r]=q[3],s=Math.sin(a),k=Math.cos(a);o1.face([[s*(r+.018),y-W_,k*(r+.018)],[s*(r+.10)+k*.10,y-.062,k*(r+.10)-s*.10],[s*r,y+W_,k*r]],[C.paperD,C.paper,C.paper].map(hex));for(const[n,v,k]of[[12,V1,0],[13,(V0+V1)/2,.07],[14,V0,0]]){o1.u[n*2]=(4+(.625+k)*470)/512;o1.u[n*2+1]=v}pg.add(o1,ID)}
      return{on:join(o,pg),top:blank(clay().tube(6,[[-.010,-.075,.012,.150],[.006,.030,0,.126],[.046,.130,-.010,.098],[.040,.225,-.018,.078],[-.030,.292,-.022,.064],[-.120,.286,-.024,.054],[-.172,.214,-.022,.046],[-.142,.142,-.018,.038],[-.078,.140,-.014,.028],[-.050,.180,-.012,0]],[C.hat,C.hat,C.hatL,C.hatL,C.hatL,C.hatL,C.hatL,C.tip,C.tip,C.tip],{up:[0,0,1]})),at:[.026,.520,-.045],sit:[-.20,0,-.05]}},
    /* a big hood, a little worn. It goes all the way around her face and closes under her chin. Four rings from the edge to the back, each from the top down one side */
    hood(C){const off=[0,.345,-.02],R=[[[0,.524,.292],[.140,.468,.304],[.262,.364,.284],[.334,.224,.236],[.340,.092,.204],[.276,-.004,.214],[.150,-.054,.246],[0,-.068,.262]],
        [[0,.658,.090],[.178,.584,.094],[.330,.440,.088],[.410,.255,.060],[.412,.080,.044],[.346,-.060,.062],[.196,-.126,.130],[0,-.142,.168]],
        [[0,.664,-.120],[.184,.588,-.118],[.334,.442,-.120],[.412,.255,-.124],[.408,.080,-.128],[.334,-.066,-.124],[.186,-.128,-.104],[0,-.142,-.094]],
        [[0,.530,-.292],[.150,.490,-.296],[.266,.380,-.302],[.316,.240,-.302],[.306,.100,-.296],[.240,-.020,-.282],[.130,-.084,-.262],[0,-.100,-.252]]],
        at=(q,s)=>[q[0]*s-off[0],q[1]-off[1],q[2]-off[2]],cols=[],end=[0,.235,-.378];
      for(let k=0;k<14;k++){const j=k<8?k:14-k,m=k<8?1:-1;cols.push([...R.map(q=>[...at(q[j],m),...EMPTY,0]),[...at(end,1),...EMPTY,0]])}
      const o=blank(quilt(cols.reverse(),C.hat));for(let i=0;i<o.g.length;i++){const y=o.p[i*3+1]+off[1],c=mixc(mixc(C.hatD,C.hat,smooth(-.14,.20,y)),C.hatL,smooth(.40,.66,y)*.7);for(let q=0;q<3;q++)o.t[i*3+q]=c[q]}
      /* the edge is folded over */
      const e=[];for(let k=0;k<=14;k++){const j=k%14<8?k%14:14-k%14,m=k%14<8?1:-1,q=at(R[0][j],m);e.push([q[0],q[1],q[2],.025+[.004,-.003,.003,-.002][k%4]])}
      return{on:join(o,blank(clay().tube(4,e,C.hatL,{up:[0,0,1]}))),top:blank(clay().tube(5,[[0,-.030,.080,.150],[0,.012,-.020,.112],[-.008,.022,-.110,.062],[-.020,-.012,-.185,0]],[mixc(C.hat,C.hatL,.45),mixc(C.hat,C.hatL,.4),C.hat,C.hat],{up:[0,1,0]})),at:[0,.200,-.225],sit:[0,0,0]}},
    /* the farmer had two of them */
    straw(C){const dip=a=>[1,.060*Math.pow(Math.max(0,Math.cos(a)),1.4)-.055*Math.pow(Math.abs(Math.sin(a)),2)];
      const o=clay().loft(14,[{y:-.006,r:.560,rz:.535,k:dip,c:C.hatD},{y:.018,r:.565,rz:.540,k:dip,c:C.hatL},{y:.060,r:.330,rz:.322,c:C.hatD}]).loft(9,[{y:.040,r:.352,rz:.342,c:C.bandD},{y:.118,r:.336,rz:.326,c:C.band},{y:.118,r:.336,rz:.326,cut:1,c:C.hatD},{y:.215,r:.290,rz:.280,c:C.hat},{y:.285,r:0,c:C.hatL}]);
      /* two daisies */
      for(const[a,y,r]of[[.52,.085,.058],[.80,.070,.046]]){const c=Math.sin(a),s=Math.cos(a),d=.362,X=c*d,Z=s*d,p=[];for(let i=0;i<10;i++){const t=i/10*TAU,q=i%2?r*.55:r;p.push([X+s*Math.cos(t)*q,y+Math.sin(t)*q,Z-c*Math.cos(t)*q])}o.face(p,0xfffaf0);const m=r*.34,g=[];for(let i=0;i<5;i++){const t=i/5*TAU;g.push([X+c*.010+s*Math.cos(t)*m,y+Math.sin(t)*m,Z+s*.010-c*Math.cos(t)*m])}o.face(g,0xf6c04a)}
      return{on:blank(o),top:null,at:[0,.2,0],sit:[-.16,0,.06]}},
    none:()=>({on:null,top:null,at:[0,.2,0],sit:[0,0,0]})};
  /* ---- what she wears: the body, two arms, two legs, and what is painted on the front ---- */
  const wrapped=o=>uv(o,(a,b)=>[(130+a*380)/512,(103.5+b*97)/512]);
  /* where a strap or a rope lies on the body. a: around, 0 is the front */
  const on_=B=>(a,y,off=0)=>{let i=1;while(i<B.length-1&&B[i].y<y)i++;const p=B[i-1],q=B[i],t=clamp((y-p.y)/(q.y-p.y||1)),rx=lerp(p.r,q.r,t)+off,rz=lerp(p.rz,q.rz,t)+off;return[Math.sin(a)*rx,y,Math.cos(a)*rz]};
  const strap=(o,at,q,h,c,off=.022)=>{for(let i=0;i<q.length-1;i++){const a=at(...q[i],off),b=at(...q[i+1],off);o.face([[a[0],a[1]-h,a[2]],[b[0],b[1]-h,b[2]],[b[0],b[1]+h,b[2]],[a[0],a[1]+h,a[2]]],c)}return o};
  const sleeve=(s,D,{cuff=.158,rings=null,droop=.075,skin,rag=0}={})=>{const S=OUTFIT.skin[skin],dr=(a,i)=>[1+(rag?(i%2?.06:-.05):0),-droop*Math.max(0,Math.sin(a)*s)+.02+(rag?(i%2?-rag:rag*.6):0)],hand=clay().loft(5,[{y:-.575,r:0,c:S.s},{y:-.520,r:.064,c:S.s},{y:-.360,r:.050,c:mixc(S.s,S.d,.4)}]);
    return blank(hand.loft(7,rings?rings(dr):[{y:-.425,r:cuff,rz:cuff*.925,k:dr,c:D.trim},{y:-.382,r:cuff*.95,rz:cuff*.88,k:dr,c:D.trim},{y:-.382,r:cuff*.95,rz:cuff*.88,k:dr,cut:1,c:D.coatD},{y:-.190,r:.104,rz:.098,c:D.coat},{y:.030,r:.066,c:D.coatL}]))};
  const boot=D=>blank(clay().tube(5,[[0,-.100,-.005,.098],[0,-.225,.005,.094],[0,-.262,.095,.070],[0,-.212,.205,0]],[D.bootL,D.boot,D.boot,D.bootL],{up:[1,0,0]}));
  const satchel=(D,at)=>{const bag=clay().loft(5,[{y:.29,r:.058,rz:.115,x:-.340,z:.05,c:D.bagD},{y:.48,r:.092,rz:.160,x:-.325,z:.05,c:D.bag},{y:.48,r:.102,rz:.170,x:-.325,z:.05,cut:1,c:D.bagL},{y:.60,r:0,rz:0,x:-.270,z:.05,c:D.bag}]);
    for(const q of[[-1.25,.56,-.62,.66,.02,.77],[-1.9,.56,-2.55,.66,-3.2,.77]])for(let i=0;i<4;i+=2){const a=at(q[i],q[i+1]),b=at(q[i+2],q[i+3]),h=.024;bag.face([[a[0],a[1]-h,a[2]],[b[0],b[1]-h,b[2]],[b[0],b[1]+h,b[2]],[a[0],a[1]+h,a[2]]],D.bagD)}return blank(bag)};
  const COATS={
    witch:{make(D,L){const hem=(a,i)=>i%2?[1.05,-.040]:[.97,.030],rag=(a,i)=>i%2?[1.10,-.070]:[.90,.045];
        const coat=wrapped(clay().loft(10,[{y:.212,r:.392,rz:.340,k:hem,v:1,c:D.coatD},{y:.370,r:.332,rz:.284,v:.72,c:D.coat},{y:.800,r:.190,rz:.170,v:0,c:D.coatL}],{wrap:true,turn:Math.PI}));
        const cape=uv(clay().loft(12,[{y:.745,r:.355,rz:.310,k:rag,v:EDGE_,c:D.capeD},{y:.835,r:.292,rz:.258,k:(a,i)=>i%2?1.03:.97,v:IN_,c:D.cape},{y:.900,r:.205,rz:.190,v:IN_,c:D.cape}],{wrap:true,turn:Math.PI}),(a,b)=>[a*.94,b]);
        const at=(a,y)=>{const t=clamp((y-.37)/.43),rx=lerp(.332,.190,t)*1.07,rz=lerp(.284,.170,t)*1.09;return[Math.sin(a)*rx,y,Math.cos(a)*rz]};
        return{body:join(coat,cape,satchel(D,at)),arms:SD.map(s=>sleeve(s,D,{skin:L.skin})),legs:SD.map(()=>boot(D))}},
      /* open in front, gold along the edges */
      paint(p,D){p.fillStyle=fade(p,0,0,0,98,[0,D.in,1],[1,D.inD,1]);p.beginPath();p.moveTo(-9,0);p.lineTo(9,0);p.quadraticCurveTo(14,52,33,99);p.lineTo(-33,99);p.quadraticCurveTo(-14,52,-9,0);p.fill();
        for(const s of SD){swash(p,[[s*9,-2],[s*14,46],[s*34,101]],()=>2.1,css(D.trim));p.fillStyle=css(D.trim);if(s>0)p.fillRect(33,89.5,170,9);else p.fillRect(-203,89.5,170,9)}}},
    /* a short, thick jacket, tied crosswise with a rope */
    rope:{make(D,L){const B=[{y:.285,r:.376,rz:.334},{y:.420,r:.350,rz:.306},{y:.620,r:.282,rz:.244},{y:.800,r:.196,rz:.176},{y:.870,r:.130,rz:.124}],at=on_(B),un=(a,i)=>[i%2?1.02:.99,i%2?-.014:.010];
        const coat=wrapped(clay().loft(11,[{...B[0],k:un,v:1,c:D.trim},{y:.318,r:.372,rz:.330,k:un,v:.94,c:D.trim},{y:.318,r:.366,rz:.324,k:un,cut:1,v:.94,c:D.coatD},{...B[1],v:.77,c:D.coat},{...B[2],v:.42},{...B[3],v:.12,c:D.coatL},{...B[4],v:0}],{wrap:true,turn:Math.PI}));
        /* the rope: over both shoulders, crossed in front, tied at the side */
        const rp=clay(),run=(q,r=.022)=>{const n=q.length-1,P=[];for(let i=0;i<=n*2;i++){const k=Math.min(n-1,i>>1),t=(i-k*2)/2;P.push([...at(lerp(q[k][0],q[k+1][0],t),lerp(q[k][1],q[k+1][1],t),.012),r*1.1])}rp.tube(3,P,P.map((_,i)=>i%2?D.rope:D.ropeD),{up:[0,1,0]})};
        run([[-1.05,.845],[-.55,.740],[.10,.610],[.80,.510],[1.45,.470]]);run([[1.05,.845],[.55,.740],[-.10,.610],[-.80,.510],[-1.45,.470]]);run([[1.45,.470],[2.58,.462],[3.70,.462],[4.83,.470]]);
        const k=at(.62,.500,.040);lump(rp,...k,.056,D.rope,D.ropeD,5);for(const[dx,dy]of[[.030,-.175],[-.040,-.150]])rp.tube(3,[[k[0],k[1]-.02,k[2],.020],[k[0]+dx*.6,k[1]+dy*.55,k[2]+.040,.020],[k[0]+dx,k[1]+dy,k[2]+.052,.026],[k[0]+dx*1.05,k[1]+dy-.040,k[2]+.052,0]],[D.rope,D.ropeD,D.rope,D.ropeD]);
        const leg=()=>blank(clay().loft(6,[{y:-.150,r:.122,c:D.trL},{y:-.108,r:.128,c:D.trL},{y:-.108,r:.118,cut:1,c:D.trD},{y:.030,r:.122,c:D.tr}]).tube(5,[[0,-.120,-.005,.092],[0,-.225,.005,.094],[0,-.262,.090,.072],[0,-.222,.185,0]],[D.bootL,D.boot,D.boot,D.bootL],{up:[1,0,0]}));
        return{body:join(coat,blank(rp)),arms:SD.map(s=>sleeve(s,D,{skin:L.skin,rings:dr=>[{y:-.420,r:.150,rz:.140,k:dr,c:D.trim},{y:-.345,r:.158,rz:.146,k:dr,c:D.trim},{y:-.345,r:.142,rz:.132,k:dr,cut:1,c:D.coatD},{y:-.180,r:.116,rz:.108,c:D.coat},{y:.035,r:.074,c:D.coatL}],droop:.030})),legs:SD.map(leg)}},
      /* it closes in the middle, and opens a little at the bottom */
      paint(p,D){p.fillStyle=css(D.inD);p.beginPath();p.moveTo(-1.6,58);p.lineTo(1.6,58);p.lineTo(13,99);p.lineTo(-13,99);p.fill();swash(p,[[0,-2],[1,30],[0,62]],()=>1.3,css(D.coatD));for(const s of SD)swash(p,[[s*1.5,58],[s*6,78],[s*14,101]],()=>1.6,css(D.trim))}},
    /* a long coat with a high collar, three big buttons and stars all over */
    long:{make(D,L){const B=[{y:.170,r:.418,rz:.368},{y:.370,r:.342,rz:.296},{y:.600,r:.262,rz:.226},{y:.800,r:.198,rz:.178}],at=on_(B),un=(a,i)=>[i%2?1.02:.985,i%2?-.016:.012];
        const coat=wrapped(clay().loft(11,[{...B[0],k:un,v:1,c:D.coatD},{...B[1],v:.68,c:D.coat},{...B[2],v:.32},{...B[3],v:0,c:D.coatL}],{wrap:true,turn:Math.PI}));
        /* the collar stands up if there's no scarf over it */
        const no=L.neck==='none',front=d=>a=>[1,-d*Math.pow(Math.max(0,Math.cos(a)),2)],col=blank(clay().loft(9,no?[{y:.795,r:.205,rz:.186,c:D.coat},{y:.870,r:.262,rz:.246,c:D.coatL},{y:.985,r:.330,rz:.312,k:front(.075),c:D.trim},{y:.972,r:.296,rz:.280,k:front(.075),c:D.in},{y:.880,r:.140,rz:.134,c:D.in}]:[{y:.790,r:.208,rz:.190,c:D.coat},{y:.850,r:.250,rz:.232,c:D.trim},{y:.880,r:.150,rz:.140,c:D.coatD}]));
        /* buttons */
        const bt=clay();for(const[y,r]of[[.700,.040],[.565,.042],[.430,.044]]){const c=at(.0,y,.010),q=[];for(let i=0;i<8;i++){const t=i/8*TAU;q.push([c[0]+Math.cos(t)*r,c[1]+Math.sin(t)*r,c[2]+.012-Math.sin(t)*r*.42])}bt.face(q,D.buttonD);bt.face(q.map(v=>[c[0]+(v[0]-c[0])*.80,c[1]+(v[1]-c[1])*.80+.004,v[2]+.008]),D.button)}
        const wide=dr=>[{y:-.440,r:.176,rz:.162,k:dr,c:D.trim},{y:-.408,r:.170,rz:.156,k:dr,c:D.trim},{y:-.408,r:.170,rz:.156,k:dr,cut:1,c:D.coatD},{y:-.210,r:.116,rz:.108,c:D.coat},{y:.035,r:.070,c:D.coatL}];
        return{body:join(coat,col,blank(bt),satchel(D,(a,y)=>at(a,y,.022))),arms:SD.map(s=>sleeve(s,D,{skin:L.skin,rings:wide})),legs:SD.map(()=>boot(D))}},
      paint(p,D){swash(p,[[0,-2],[.8,46],[0,101]],()=>1.2,css(D.coatD));p.fillStyle=css(D.trim);p.fillRect(-200,93.5,400,5);
        /* small stars */
        const q=k=>{const v=Math.sin(k*127.1)*43758.55;return v-Math.floor(v)};p.fillStyle=css(D.star);for(let j=0;j<5;j++)for(let i=0;i<9;i++){const x=(i-4+(j%2)*.5)*42+q(i*7+j*3)*14-7,y=14+j*18+q(i*3+j*11)*8-4,r=3.1+q(i+j*5)*1.1;if(Math.abs(x)<17)continue;p.beginPath();for(let k=0;k<8;k++){const t=k/8*TAU,m=k%2?r*.36:r;p.lineTo(x+Math.sin(t)*m,y-Math.cos(t)*m)}p.closePath();p.fill()}}},
    /* a dark robe that has seen better days. Belt, pouch, and a little skull that keeps her company */
    robe:{make(D,L){const B=[{y:.185,r:.392,rz:.345},{y:.380,r:.322,rz:.280},{y:.560,r:.262,rz:.228},{y:.800,r:.202,rz:.182}],at=on_(B),J=[.9,-.5,.3,-1,.6,-.2,1,-.8,.1,-.6,.7],rag=(a,i)=>[1+(i%2?.05:-.03)+.03*J[i%14%11],(i%2?-.045:.045)+.035*J[(i*3)%11]];
        const coat=wrapped(clay().loft(14,[{...B[0],k:rag,v:1,c:D.coatD},{...B[1],v:.68,c:D.coat},{...B[2],v:.38},{...B[3],v:0,c:D.coatL}],{wrap:true,turn:Math.PI}));
        /* a short cape over the shoulders */
        const cape=blank(clay().loft(12,[{y:.700,r:.332,rz:.292,k:(a,i)=>[1+(i%2?.05:-.04),(i%2?-.040:.030)+.025*J[(i*5)%11]],c:D.coatD},{y:.800,r:.280,rz:.248,c:D.coat},{y:.892,r:.200,rz:.186,c:D.coatL}]));
        const o=clay();const T=[...Array(9)].map((_,i)=>[i/8*TAU,.545]);strap(o,at,T,.026,D.belt,.016);const a2=[...Array(9)].map((_,i)=>[i/8*TAU,.500+Math.sin(i/8*TAU)*.012]);strap(o,at,a2,.012,D.rope,.020);
        strap(o,(a,y,f)=>at(a,y,f+.085*smooth(.60,.70,y)),[[-1.0,.845],[-.72,.770],[-.42,.690],[0,.625],[.42,.560],[.95,.495]],.022,D.belt,.030);
        /* the skull */
        const c=at(.0,.575,.062),S_=clay().loft(7,[{y:-.050,r:.030,rz:.026,z:.004,c:D.boneD},{y:-.020,r:.036,rz:.034,c:D.bone},{y:.014,r:.060,rz:.052,c:D.bone},{y:.052,r:.054,rz:.048,z:-.004,c:D.bone},{y:.078,r:0,z:-.006,c:0xfffaf0}]);
        for(const s of SD){const q=[];for(let i=0;i<6;i++){const t=i/6*TAU;q.push([s*.022+Math.cos(t)*.0155,.014+Math.sin(t)*.018,.0535-Math.abs(s*.022+Math.cos(t)*.0155)*.34])}S_.face(q,0x2b2330)}S_.face([[-.006,-.014,.046],[.006,-.014,.046],[0,.002,.053]],0x2b2330);
        o.add(S_,mat4(c[0],c[1],c[2],0,1.12,-.10));
        /* the pouch */
        const h=at(1.05,.430,.052);o.loft(6,[{y:h[1]-.078,r:.040,x:h[0],z:h[2],c:D.bagD},{y:h[1]-.030,r:.078,rz:.066,x:h[0],z:h[2],c:D.bag},{y:h[1]+.034,r:.052,rz:.046,x:h[0],z:h[2],c:D.bagL},{y:h[1]+.058,r:.030,x:h[0],z:h[2],c:D.bagD},{y:h[1]+.092,r:.044,x:h[0],z:h[2],c:D.bagL},{y:h[1]+.080,r:0,x:h[0],z:h[2],c:D.bagD}]);
        return{body:join(coat,cape,blank(o)),arms:SD.map(s=>sleeve(s,D,{skin:L.skin,rag:.026,droop:.050,rings:dr=>[{y:-.425,r:.152,rz:.140,k:dr,c:D.coatD},{y:-.300,r:.132,rz:.122,c:D.coat},{y:.032,r:.072,c:D.coatL}]})),legs:SD.map(()=>boot(D))}},
      /* it's wrapped: one side lies over the other */
      paint(p,D){p.fillStyle=css(D.in,.85);p.beginPath();p.moveTo(-14,-2);p.lineTo(14,-2);p.lineTo(2,30);p.closePath();p.fill();swash(p,[[15,-2],[3,32],[-4,60],[-20,101]],()=>1.7,css(D.coatD));swash(p,[[-15,-2],[-4,20],[3,32]],()=>1.7,css(D.coatD));for(const[x,y,n]of[[-96,70,16],[88,64,18],[150,74,15],[-150,62,17],[52,78,12]])swash(p,[[x,y],[x+3,y+n*.6],[x+1,y+n*1.6]],t=>1.4*(1-t*.6),css(D.coatD,.8))}}};
  /* ---- around her neck ---- */
  const throat=S=>blank(clay().loft(6,[{y:-.130,r:.108,rz:.104,c:mixc(S.s,S.d,.55)},{y:.020,r:.098,rz:.098,z:.014,c:mixc(S.s,S.d,.45)}]));
  const NECK={
    /* wrapped twice, with both ends hanging down on one side */
    scarf([c,d]){const wr=(u,q,e,dip=0)=>a=>[1+Math.sin(a*2+u)*.05,Math.sin(a+q)*e-dip*Math.pow(Math.max(0,Math.cos(a)),1.5)],vv=k=>lerp(E1,E0,k);
      const o=uv(clay().loft(8,[{y:.842,r:.222,rz:.210,k:wr(1,2.2,.010),v:vv(0),c:d},{y:.884,r:.300,rz:.284,k:wr(1,2.2,.012),v:vv(.36),c},{y:.936,r:.284,rz:.268,k:wr(2.0,.4,.014,.026),v:vv(.72),c},{y:.984,r:.222,rz:.210,k:wr(2.4,.4,.012,.042),v:vv(1),c},{y:.930,r:.100,rz:.095,v:vv(1),c:d}],{wrap:true,turn:Math.PI}),(a,b)=>[a*.9375,b]),kn=clay();
      /* the knot, and both ends below it, cut at a slant */
      kn.loft(4,[{y:.836,r:0,x:.158,z:.268,c:d},{y:.868,r:.058,rz:.044,x:.160,z:.280,c},{y:.912,r:.050,rz:.040,x:.150,z:.276,c},{y:.944,r:0,x:.140,z:.262,c}],{turn:.3});
      for(const[x1,y1,w0,w1,z]of[[.228,.640,.030,.052,.0],[.108,.700,.026,.042,-.008]]){const x0=.158,m=(x0+x1)/2,ym=(.860+y1)/2+.02;kn.face([[x0-w0,.862,.296+z],[m-w0*1.15,ym,.340+z],[m+w0*1.15,ym+.012,.336+z],[x0+w0,.866,.290+z]],c).face([[m-w0*1.15,ym,.340+z],[x1-w1,y1+.045,.374+z],[x1+w1*.7,y1-.020,.374+z],[m+w0*1.15,ym+.012,.336+z]],[hex(c),hex(d),hex(d),hex(c)])}
      return join(o,blank(kn))},
    silk:C=>NECK.scarf(C),
    /* thick wool, with stripes, and fringes at both ends */
    wool([c,d]){const l=mixc(c,0xfff4e2,.62),wr=(u,e)=>a=>[1+Math.sin(a*2+u)*.045,Math.sin(a+u)*e-.030*Math.pow(Math.max(0,Math.cos(a)),1.5)],o=clay().loft(9,[{y:.822,r:.230,rz:.216,k:wr(1,.010),c:d},{y:.862,r:.322,rz:.306,k:wr(1,.012),c},{y:.900,r:.338,rz:.320,k:wr(1.4,.012),c:l},{y:.938,r:.330,rz:.312,k:wr(1.8,.012),c},{y:.976,r:.292,rz:.276,k:wr(2.2,.012),c},{y:1.000,r:.236,rz:.222,k:wr(2.4,.012),c:d},{y:.930,r:.100,rz:.095,c:d}]);
      const end=(x,y0,y1,z,t)=>{const n=4,W_=.062,P=(e,y,q)=>[x+e*W_+(y0-y)*t,y,z+(y0-y)*.24+q],R=[y0,lerp(y0,y1,.36),lerp(y0,y1,.62),lerp(y0,y1,.86)],K=[c,c,l,c];for(let i=0;i<3;i++)o.face([P(-1,R[i+1],0),P(1,R[i+1],0),P(1,R[i],0),P(-1,R[i],0)],[K[i+1],K[i+1],K[i],K[i]].map(hex));for(let i=0;i<n;i++){const a=-1+i*2/n,b=a+2/n;o.face([P((a+b)/2,y1,.004),P(b,R[3],0),P(a,R[3],0)],i%2?c:l)}};
      end(.150,.890,.610,.318,.10);end(.060,.880,.690,.312,-.16);return blank(o)},
    /* a small one, tied at the back, like the baker's */
    kerchief([c,d]){const o=clay().loft(8,[{y:.872,r:.215,rz:.202,c:d},{y:.914,r:.240,rz:.228,c},{y:.956,r:.200,rz:.190,c},{y:.930,r:.100,rz:.095,c:d}]);
      o.face([[-.190,.905,.150],[-.075,.800,.262],[0,.905,.250]],[c,d,c].map(hex)).face([[-.075,.800,.262],[0,.690,.300],[.075,.800,.262],[0,.905,.250]],[d,d,d,c].map(hex)).face([[0,.905,.250],[.075,.800,.262],[.190,.905,.150]],[c,d,c].map(hex));
      o.loft(4,[{y:.885,r:0,z:-.225,c:d},{y:.905,r:.040,z:-.235,c},{y:.930,r:.034,z:-.232,c},{y:.950,r:0,z:-.222,c}]);for(const s of SD)o.face([[s*.010,.915,-.245],[s*.095,.820,-.275],[s*.040,.800,-.280]],d);return blank(o)}};
  /* ---- the joints. They never change ---- */
  const HR=[{y:-.006,r:.130,rz:.128,z:.098},{y:.040,r:.232,rz:.226,z:.060},{y:.125,r:.302,rz:.276,z:.030},{y:.265,r:.313,rz:.292,z:.010},{y:.420,r:.232,rz:.222,z:-.008}];
  const FIRST={skin:1,eyes:0,tone:0,hair:'long',hat:'witch',coat:'witch',neck:'scarf',hatC:'',coatC:'',neckC:''};let now=null;
  const skin=paint({...SOFT,velvet:1,fear:1,px:2.2,map:sheet(FIRST),light:0xfff2d8,lining:[0,0,0,0],lift:1.35}),M=o=>mesh(o,skin);w.skin=skin;
  w.faces=[...Array(FACES)].map((_,m)=>{const o=shell(16,HR.map(q=>({...q,v:(TOP-q.y)/(TOP-LOW),c:0xffffff})),4,12,[0,.5/512,1,96.5/512]);for(let i=0;i<o.g.length;i++){o.u[i*2]=(m%4*128+.7+clamp(.5+o.p[i*3]/W)*126.6)/512;o.u[i*2+1]+=(m>>2)*101/512}if(!m)w.face=o.tris;const q=M(o);q.visible=!m;return q});
  w.tip=group(0,0,0);w.hat=group(0,.345,-.02,w.tip);const nod=group(0,0,0,...w.faces,w.hat);nod.rotation.x=-LEAN;w.head=group(0,.98,0,nod);
  /* see: 1 when she looks at the camera, -1 when she looks away from it. keep: 1 holds the lean, for a hug */
  w.lean=(see,keep)=>{nod.rotation.x=-LEAN*Math.max(keep,smooth(-.25,.5,see))};
  w.arms=SD.map(s=>{const g=group(s*.135,.875,0);g.rotation.z=s*.56;return g});w.legs=SD.map(s=>group(s*.138,.30,0));w.up=group(0,0,0,...w.arms,w.head);w.root=group(0,0,0,w.up,...w.legs);
  /* put something in a joint, and throw away what was there */
  const put=(g,key,o)=>{const a=(w.on=w.on||{})[key];if(a){g.remove(a);a.geometry.dispose()}w.on[key]=null;if(!o)return;w.tris+=o.tris;const q=M(o);g.add(q);w.on[key]=q};
  w.dress=L=>{L={...FIRST,...L};for(const k of['hair','hat','coat','neck'])if(!OUTFIT[k].includes(L[k]))L[k]=FIRST[k];for(const k of['skin','eyes','tone'])if(!OUTFIT[k][L[k]])L[k]=FIRST[k];for(const k of['hatC','coatC','neckC'])if(!OUTFIT.dye[L[k]])L[k]='';const k=JSON.stringify(L);if(k===now)return;now=k;w.look=L;w.tris=w.face;
    const old=skin.uniforms.tMap.value;skin.uniforms.tMap.value=sheet(L);old.dispose();
    const S=OUTFIT.skin[L.skin],H=OUTFIT.tone[L.tone],h=HAT[L.hat](DYED.hat(L.hat,L.hatC)),c=COATS[L.coat].make(DYED.coat(L.coat,L.coatC),L),N=DYED.neck(L.neck,L.neckC);
    put(nod,'hair',join(hair(L.hair,H,L.hat),L.hair==='braids'||L.hair==='short'?ear(S.s,mixc(S.s,S.d,.5)):clay(),throat(S)));
    put(w.hat,'hat',h.on);put(w.tip,'tip',h.top);w.tip.position.set(...h.at);w.hat.rotation.set(...h.sit);w.hat.position.y=.345;/* how it sits, and whether it's loose: a hood doesn't tip back in a hug, and it doesn't jump */w.sit=h.sit[0];w.loose=L.hat==='hood'?0:1;
    put(w.up,'body',c.body);put(w.up,'neck',N?NECK[L.neck](N):null);SD.forEach((s,i)=>{put(w.arms[i],'arm'+i,c.arms[i]);put(w.legs[i],'leg'+i,c.legs[i])})};
  w.dress(FIRST);
  /* the colors a piece comes in: cloth and trim */
  w.cloth=(k,v)=>{const C=k==='hat'?HATS[v]:k==='coat'?DRESS[v]:NECKS[v];return!C?[0xffffff]:k==='neck'?[C[0],C[1]]:C.band?[C.band,C.hat]:k==='hat'?[C.hat,C.trim||C.rope||C.paper||C.hatL]:[C.coat,C.trim||C.coatL]};
  /* ---- faces: calm, blink, set on something, hurt, happy ---- */
  const NAMES={calm:0,blink:1,focus:2,hurt:3,happy:4};let next=2,shut=0;w.mood='calm';w.show=m=>w.faces.forEach((f,i)=>f.visible=i===(NAMES[m]===undefined?0:NAMES[m]));
  w.blink=dt=>{next-=dt;if(next<0){shut=.13;next=1.6+Math.random()*3.4}shut-=dt;w.show(shut>0&&w.mood!=='happy'?'blink':w.mood)};
  return w}
