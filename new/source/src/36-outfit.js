const OUTFIT=(()=>{
  const V=(...a)=>a;
  return{
    skin:V({s:0xfbdcc6,d:0xdc9c7e,b:0xee8a72},{s:0xf9cda6,d:0xd98a66,b:0xec7a5c},{s:0xefb98c,d:0xc07850,b:0xe8704f},{s:0xd99a70,d:0x9c5238,b:0xd8583f},{s:0xb87852,d:0x7d4532,b:0xd2503c},{s:0x8c5a40,d:0x57322b,b:0xbd4a3c},
      {s:0xffdfd2,d:0xdd9c8c,b:0xf0807a},{s:0xf2b09a,d:0xc06c5c,b:0xe2564e},{s:0x63392a,d:0x381e1e,b:0xa83c38},{s:0x3f2522,d:0x221316,b:0x96343a}),
    eyes:V({i:0xa6d98e,d:0x2f7a55},{i:0x9ad0ea,d:0x33658c},{i:0xe8a04e,d:0x7a3a1c},{i:0xc6abee,d:0x5e438f},{i:0xb7c6cc,d:0x4a5a6a},{i:0xf2b24c,d:0x9c4f1e},
      {i:0x7fe6d4,d:0x1a6c7e},{i:0x86c4ff,d:0x24489c},{i:0xcba4fb,d:0x56309a},{i:0xffa9c8,d:0xa8386c},{i:0xf07a66,d:0x761c2a},{i:0xffdc62,d:0xa86a12},{i:0xc98a56,d:0x54281a},{i:0x7c564e,d:0x24161c},{i:0xd6dce2,d:0x566070}),
    tone:V({m:0xcf4f2a,d:0x7c2a24,l:0xf2904a},{m:0x9a3f2c,d:0x561f24,l:0xc9683f},{m:0xa8703f,d:0x63382a,l:0xd6a064},{m:0x7a4630,d:0x432421,l:0xab6d45},{m:0x55332e,d:0x2f1c22,l:0x7f5140},{m:0x35262f,d:0x211823,l:0x574250},{m:0xecc26e,d:0xb07c40,l:0xffe09a},{m:0xe6dfdd,d:0xab9ea8,l:0xffffff},
      /* and from here on they're the ones in his video, each a bit further away from the next. w: her brows */{m:0xf0b25c,d:0xb0693a,l:0xffd98c,w:0xa8622e},{m:0xfa8a70,d:0xb84c50,l:0xffb79e,w:0xa8453f},{m:0x8f5a3a,d:0x4f2c26,l:0xbd8258,w:0x5a3226},{m:0x563725,d:0x2e1b1c,l:0x80573c,w:0x38221e},{m:0x2b2738,d:0x1a1624,l:0x555068,w:0x1e1a28},{m:0x97607a,d:0x5a3450,l:0xc08ca4,w:0x5e3650},
      {m:0xdccbe6,d:0x9a86b0,l:0xfbf2ff,w:0x86709c},{m:0x9fbae6,d:0x6078b2,l:0xcfe2fd,w:0x566ca4},{m:0x7fa35c,d:0x4b6a3e,l:0xb0cc86,w:0x456038},{m:0xdedb7c,d:0xa09a48,l:0xf7f4b4,w:0x8c8440},{m:0xdd96f2,d:0x9656b8,l:0xf6c8ff,w:0x8a4aac}),
    /* what she can pick from, and in which order. A few of the first ones looked nearly the same, so they aren't in here anymore. Whoever wears one of them keeps it */
    pick:{skin:[6,1,7,3,4,5,8,9],eyes:[0,6,7,8,9,10,11,12,13,14],tone:[0,8,9,10,11,12,13,18,14,15,16,17]},
    /* how her eyes are cut, what's inside them, her brows and her cheeks. The first of each is how she always looked */
    eye:V('soft','round','narrow','cat','lashes','marks'),
    pup:V('round','slit','star','ring','moon','light'),
    brow:V('soft','fine','full','bold','cut','split','dots','short'),
    cheek:V('light','none','wide','freckles','round','dabs','swirl','under','nose','mark'),
    hair:V('long','tails','braids','bun','bob','curls','locs','short'),
    hat:V('witch','rope','pages','hood','straw','none'),
    coat:V('witch','rope','long','robe','wool'),
    neck:V('scarf','silk','wool','kerchief','none'),
    /* what a dye does to cloth. '': the color it came in */
    dye:{red:0xab4149,orange:0xcb7436,yellow:0xdcae45,green:0x5d8a52,blue:0x44719f,purple:0x6a4f9c,pink:0xcf7f93,brown:0x87604a,black:0x3f3b49,white:0xe8dfcf}}})();
const DRESS={
  witch:{coat:0x56447e,coatD:0x382a54,coatL:0x6d599b,in:0x8a3f62,inD:0x57264a,cape:0x8a3f62,capeD:0x57264a,trim:0xf5b04c,trimD:0xc97a34,boot:0x3b2640,bootL:0x6a4560,bag:0xb8693a,bagD:0x7a3f2a,bagL:0xd8894c},
  rope:{coat:0x5d6680,coatD:0x3c4259,coatL:0x7a849e,in:0x7b5f4c,inD:0x4e3a34,trim:0x828ca6,tr:0x927056,trD:0x634a3f,trL:0xa98768,rope:0xc99a62,ropeD:0x8f6238,boot:0x503a37,bootL:0x7a5a4c},
  long:{coat:0x4b5796,coatD:0x2f3766,coatL:0x6674b4,in:0x2a2f56,star:0xf4b557,button:0xd9a066,buttonD:0x85552f,trim:0x7381c0,boot:0x5a3b30,bootL:0x8a604a,bag:0xa86338,bagD:0x6e3d28,bagL:0xcb8450},
  wool:{coat:0xcfae88,coatD:0x957053,coatL:0xe6cda8,in:0x7a5546,trim:0xfff6e4,trimD:0xdcc8ac,button:0x7a4f3a,buttonD:0x4f3028,boot:0x5a3b30,bootL:0x8a604a,bag:0xa86338,bagD:0x6e3d28,bagL:0xcb8450},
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
const eyeW=(p,l,x,y,a,b,s,C,{inn=.24,out=.29,arch=.13,rx=.62,ry=.90,pup=[.40,.44],look=[0,0],line=.115,wing=.34,lash}={})=>{
  const yi=y-b+2*b*inn,yo=y-b+2*b*out,xi=x-s*a*1.04,xo=x+s*a*1.08,cy=(yi+yo)/2-b*arch*2;
  const lid=(q,d=0)=>{q.beginPath();q.moveTo(xi,yi+d);q.quadraticCurveTo(x,cy+d,xo,yo+d);q.lineTo(xo,y+b*1.5);q.lineTo(xi,y+b*1.5);q.closePath()},el=(q,u,v,m,n,c)=>{q.fillStyle=c;q.beginPath();q.ellipse(u,v,m,n,0,0,TAU);q.fill()};
  /* a soft line around the white, softer than theirs because her skin is light */
  p.save();lid(p,-1);p.clip();el(p,x,y,a*1.045,b*1.055,css(0x9c5a48));el(p,x,y,a*.985,b*.985,css(C.white));p.restore();
  p.save();lid(p);p.clip();p.beginPath();p.ellipse(x,y,a*.985,b*.985,0,0,TAU);p.clip();p.lineWidth=b*.36;p.strokeStyle=css(0x9a6a88,.42);p.beginPath();p.moveTo(xi,yi);p.quadraticCurveTo(x,cy,xo,yo);p.stroke();p.restore();
  l.save();lid(l);l.clip();l.beginPath();l.ellipse(x,y,a*.97,b*.965,0,0,TAU);l.clip();const ex=x+look[0]*a,ey=y+look[1]*b,U=a*rx,V_=b*ry;el(l,ex,ey,U*1.07,V_*1.05,css(C.lash));el(l,ex,ey,U,V_,fade(l,ex,ey-V_,ex,ey+V_,[0,C.deep,1],[.36,C.deep,1],[.86,C.iris,1],[1,C.iris,1]));
  PUPIL[C.pup||'round'](l,el,ex,ey,U,V_,pup,C);el(l,ex-U*.36,ey-V_*.30,U*.27,V_*.22,'#fff');el(l,ex+U*.34,ey+V_*.46,U*.17,V_*.12,css(0xffffff,.85));l.restore();
  /* the lid: one clean line that starts where it meets the eye, gets heavier toward the outside and ends in a short flick */
  const on=[];for(let i=0;i<=40;i++){const t=i/40,u=1-t,X=u*u*xi+2*u*t*x+t*t*xo,Y=u*u*yi+2*u*t*cy+t*t*yo;if(((X-x)/a)**2+((Y-y)/b)**2<=1.03)on.push([X,Y])}
  /* wide open: then it follows the top of her eye */if(on.length<14){on.length=0;for(let i=0;i<=40;i++){const q=Math.PI*(1.07+i/40*.86);on.push([x+s*a*.995*Math.cos(q),y+b*.995*Math.sin(q)])}}
  const n=on.length-1,e=on[n],q=[0,.2,.42,.64,.86,1].map(k=>on[Math.round(k*n)]);swash(p,[...q,[e[0]+s*a*wing*.42,e[1]+b*.02],[e[0]+s*a*wing*.86,e[1]-b*wing*.16]],t=>b*line*(t<.70?lerp(.42,1.12,smooth(0,.55,t)):lerp(1.12,.08,smooth(.72,1,t))),css(C.lash));
  /* single lashes: how far along the lid, and how long */if(lash)for(const[t,k]of lash){const[u,v]=on[Math.round(t*n)],du=(u-x)/a+s*.35,dv=Math.min(-.12,(v-y)/b+.18),m=Math.hypot(du,dv);swash(p,[[u,v],[u+du/m*b*k*.55,v+dv/m*b*k*.45],[u+du/m*b*k+s*b*.02,v+dv/m*b*k]],q=>b*.085*(1-q*.92),css(C.lash))}};
/* what's in the middle of her eye */
const PUPIL={
  round(l,el,x,y,U,V,q,C){el(l,x,y-V*.02,U*q[0],V*q[1],css(C.lash))},
  /* like a cat's */slit(l,el,x,y,U,V,q,C){el(l,x,y-V*.02,U*.19,V*.66,css(C.lash))},
  /* a little flower of light in the dark */star(l,el,x,y,U,V,q,C){el(l,x,y+V*.02,U*.54,V*.50,css(mixc(C.deep,C.lash,.55)));const c=css(mixc(C.iris,0xffffff,.55));for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]]){l.save();l.translate(x+a*U*.17,y+V*.05+b*V*.15);l.rotate(a*b*.72);el(l,0,0,U*.20,U*.105,c);l.restore()}},
  /* a bright ring around it */ring(l,el,x,y,U,V,q,C){el(l,x,y,U*.62,V*.58,css(mixc(C.iris,0xffffff,.40)));el(l,x,y,U*.48,V*.45,css(C.deep));el(l,x,y,U*.27,V*.28,css(C.lash))},
  /* none at all, only the light from below */moon(l,el,x,y,U,V,q,C){el(l,x,y+V*.52,U*.74,V*.42,css(mixc(C.iris,0xffffff,.48)));el(l,x,y+V*.20,U*.80,V*.42,css(mixc(C.deep,C.iris,.28)))},
  /* a pale one */light(l,el,x,y,U,V,q,C){el(l,x,y+V*.04,U*.44,V*.50,css(mixc(C.deep,C.lash,.35)));el(l,x,y+V*.07,U*.33,V*.40,css(mixc(C.iris,0xffffff,.50)))}};
/* how her eyes are cut, compared to the first ones. a, b: as wide and as tall, i, o: more or less of the lid at the nose and at the temple, arch, w, line: how much it bows, how long its flick is and how heavy it is, r: how tall what's inside is, lash: see eyeW, dots: little marks below */
const CUT={soft:{},round:{a:.99,b:1.05,i:-.09,o:-.25,arch:-.04,w:-.06,line:.82},narrow:{a:1.07,b:.80,i:.17,o:-.03,arch:-.08,w:.10,line:1.05,r:1.22},cat:{a:1.03,b:.95,i:.20,o:-.25,arch:-.06,w:.44,line:1.3},
  lashes:{b:1.02,i:-.09,o:-.20,arch:-.04,w:.02,line:1.3,lash:[[.58,.34],[.74,.44],[.90,.46]]},marks:{a:.98,o:-.08,line:1.1,lash:[[.84,.34]],dots:[[.60,1.34]]}};
/* her brows, from her nose to her temple. tl: how much they fall off, bow: how much they bend */
const BROWS=(p,k,x,y,s,tl,bow,c,skin)=>{const ink=css(c),q=(n,t=tl,b=bow,u=0)=>[[x-s*n*.52,y-t*.65-1.2-u],[x+s*n*.02,y-b-u],[x+s*n*.55,y+t*.65+2.2-u]],piece=(Q,a,b,w)=>{const C=curve(Q,30),i=Math.round(a*30),j=Math.round(b*30),l=C.slice(i,j+1);swash(p,l.filter((_,n)=>n%3===0||n===l.length-1),t=>w(a+(b-a)*t),ink)},thick=t=>3.9*(1.04-.80*Math.pow(t,1.6));
  ({soft(){swash(p,q(23),t=>2.3*(.62+.55*Math.sin(.4+t*2.0)),ink)},
    fine(){swash(p,q(27,tl,bow+2,.6),t=>.35+1.35*Math.sin(.25+t*2.6),ink)},
    full(){swash(p,q(25,tl,bow+.6),thick,ink)},
    bold(){swash(p,q(18,tl-4.4,bow*.35),t=>4.5*(1-.52*t),ink)},
    /* somebody has nicked it */cut(){const Q=q(26,tl-1.4,bow+.6);swash(p,Q,t=>thick(t*.9),ink);const[u,v]=curve(Q,30)[20];swash(p,[[u+s*2.6,v-5.2],[u-s*1.6,v+5.2]],()=>1.05,css(skin))},
    split(){const Q=q(26,tl,bow+.8);piece(Q,0,.15,()=>1.9);piece(Q,.30,1,t=>2.5*Math.sin(.9+t*2.1)+.2)},
    dots(){p.save();p.translate(x-s*2.5,y-.6-tl*.2);p.rotate(s*(-.62+tl*.055));p.fillStyle=ink;p.beginPath();p.ellipse(0,0,6.7,5.0,0,0,TAU);p.fill();p.restore()},
    short(){swash(p,[[x-s*5.6,y-1.4-tl*.34],[x+s*5.6,y-1.4+tl*.34]],()=>3.1,ink)}})[k]()};
/* her cheeks. k: how red they are right now, 1 is when nothing's going on, fr: does she get a few freckles with the first ones */
const CHEEKS=(p,kind,S,k,fr)=>{const ink=mixc(S.b,0xff8c3e,.34),spot_=mixc(S.d,0x4a1e18,.45),soft=(x,y,a,b,c,al)=>{p.save();p.translate(x,y);p.scale(1,b/a);const g=p.createRadialGradient(0,0,0,0,0,a);al=Math.min(1,al*k);g.addColorStop(0,css(c,al));g.addColorStop(.45,css(c,al*.78));g.addColorStop(1,css(c,0));p.fillStyle=g;p.fillRect(-a,-a,a*2,a*2);p.restore()},dot=(x,y,r,c,al=1,q=1)=>{p.fillStyle=css(c,al);p.beginPath();p.ellipse(x,y,r,r*q,0,0,TAU);p.fill()},both=f=>{for(const s of SD)f(s)};
  ({none(){},
    light(){both(s=>{p.fillStyle=css(S.b,.42*k);p.beginPath();p.ellipse(s*58,-33,12,6,s*-.10,0,TAU);p.fill();if(fr)for(const[u,v]of[[52,-36],[58,-32.5],[63.5,-36.5]])dot(s*u,v,1.05,S.d,.55)})},
    wide(){both(s=>soft(s*55,-33,27,16,S.b,.80))},
    freckles(){both(s=>{soft(s*52,-33,21,13,S.b,.50);for(const[u,v]of[[40.5,-34.5],[47,-30],[49.5,-36],[56,-31.5],[61.5,-36.5],[53.5,-26.5]])dot(s*u,v,1.55,spot_,.92)})},
    round(){both(s=>dot(s*50,-30.5,9.4,ink,Math.min(.95,.78*k),.94))},
    dabs(){both(s=>swash(p,[[s*39,-30.5],[s*50,-31.5],[s*62,-36]],t=>4.3*Math.pow(Math.sin(.35+t*2.5),.6),css(ink,Math.min(.95,.80*k))))},
    swirl(){both(s=>{const l=[];for(let i=0;i<=26;i++){const t=i/26,a=t*TAU*1.95+.6,r=1.2+8.6*t;l.push([s*(50+Math.cos(a)*r),-30.5+Math.sin(a)*r*.95])}for(let i=0;i<24;i+=8)swash(p,l.slice(i,i+11),()=>1.45,css(ink));soft(s*50,-30.5,14,13,S.b,.28)})},
    under(){both(s=>{soft(s*39,-36.5,25,9.5,mixc(S.b,0x7a1e36,.30),.95)})},
    nose(){both(s=>soft(s*50,-34,29,17,S.b,.78));soft(0,-40.5,10,8,mixc(S.b,0xe02a2a,.35),1)},
    mark(){both(s=>soft(s*46,-36.5,26,9,S.b,.66));soft(0,-38.5,26,7,S.b,.50);dot(-52,-25.5,2.1,spot_)}})[kind]()};
/* how far her head leans back, so her face and not her hat looks into the camera. Turned away from it she holds her head straight, so her hat stands up (pose) */
const LEAN=.17;
function witch(){
  const w={tris:0},K=300,FACES=5,W=.64,TOP=.470,LOW=-.055,RG=Math.PI/180,E0=239.6/512,E1=255/512,EDGE_=237.5/512,IN_=205/512;
  const uv=(o,f)=>{for(let i=0;i<o.g.length;i++){const[a,b]=f(o.u[i*2],o.u[i*2+1]);o.u[i*2]=a;o.u[i*2+1]=b}return o},at_=(o,m)=>clay().add(o,m);
  /* ---- the sheet: five faces, the front of what she wears, a strip that is written on, a strip of edge and the folds of her scarf ---- */
  /* her face. m: which of the five, see NAMES. only: just her eyes, or her brows, or her cheeks, for the pictures in the wardrobe */
  const FX_=38.5,FY_=-59,FA_=20.5,FB_=20,inks=L=>{const E=OUTFIT.eyes[L.eyes],H=OUTFIT.tone[L.tone];return{...WITCH,iris:E.i,deep:E.d,pup:L.pup,brow:dark_(H.w!==undefined?H.w:mixc(H.m,H.d,L.tone===7?.35:.55),OUTFIT.skin[L.skin].s)}},
    /* dark brows on dark skin: a bit darker still, so you can see what she thinks */lum=c=>((c>>16)*.3+(c>>8&255)*.59+(c&255)*.11)/255,dark_=(c,s)=>lum(s)<.45&&Math.abs(lum(c)-lum(s))<.16?mixc(c,0x0c070b,.72):c;
  const face_=(p,l,m,L,S,F,only)=>{const Y=FY_,Q=CUT[L.eye],a=FA_*(Q.a||1),b=FB_*(Q.b||1),B=FB_;
    if(!only||only==='cheek')CHEEKS(p,L.cheek,S,m===4?1.43:1,L.skin<4||L.skin===6||L.skin===7);
    for(const s of SD){const x=s*FX_;
      if(!only||only==='eye'){const k=m===0?1:.5,lid=(i,o,c)=>({inn:Math.max(-.06,i+(Q.i||0)*k),out:Math.max(-.06,o+(Q.o||0)*k),arch:c+(Q.arch||0)*k}),more=(w,ry=.90)=>({wing:Math.max(.02,w+(Q.w||0)),line:.115*(Q.line||1),ry:ry*(Q.r||1),lash:Q.lash}),y=Y+(FB_-b)*.35;
        if(m===1||m===4){const up=m===4,v=Y+(up?3.5:2.5),h=b*(up?1.15:.86);shutP(p,x,v,a*.98,h,s,F.lash,up);
          if(Q.lash)for(const[t,k]of Q.lash){const u=t*2-1,X=x+s*a*.98*u,V=up?v-h*.25+u*u*h*.5:v+h*.28-u*u*h*.27,n=k*B*.62;swash(p,[[X,V],[X+s*n*.5,V+(up?-.28:.42)*n],[X+s*n*(up?.95:.62),V+(up?-.60:.86)*n]],q=>1.55*(1-q*.9),css(F.lash))}}
        else if(m===3){eyeW(p,l,x,y,a,b,s,F,{...lid(.02,.46,.08),pup:[.38,.42],look:[0,.05],...more(.12)});dropP(p,x+s*19,Y+22,3)}
        else if(m===2)eyeW(p,l,x,y,a,b,s,F,{...lid(.40,.18,.05),rx:.58,pup:[.36,.41],...more(.22)});
        else eyeW(p,l,x,y,a,b,s,F,{...lid(.09,.32,.205),...more(.20)});
        if(Q.dots)for(const[u,v]of Q.dots){p.fillStyle=css(F.lash);p.beginPath();p.arc(x+s*a*u,Y+B*v*.94,1.75,0,TAU);p.fill()}}
      /* her brows do half of the talking. From up there a straight one looks like a frown, so they fall off a little toward the outside */
      if(!only||only==='brow')BROWS(p,L.brow,x,Y-B-6.5-(m===4?3:0),s,m===2?-8:m===3?9:3.2,m===2?1.5:m===4?5.5:4.4,F.brow,mixc(S.s,S.d,.16))}};
  /* old pages, for the hat that has them wrapped around it: three lines of his handwriting */
  const script_=p=>{p.save();p.beginPath();p.rect(0,203,486,22);p.clip();const q=k=>{const v=Math.sin(k*91.7)*43758.55;return v-Math.floor(v)};for(let j=0;j<3;j++)for(let x=5+q(j)*7,c=j*50;x<470;){/* a word: loops, now and then a tall one */const k=2+Math.floor(q(x*1.3+j)*5),y=210.4+j*6.2,W_=[[x-.8,y-.3]];for(let e=0;e<k;e++){const h=q(++c)>.76?4.5:1.9+q(c*2.3)*.7;for(let i=0;i<6;i++){const u=i/6;W_.push([x+(e+u)*2.05+.75*Math.sin(u*TAU),y-h*(1-Math.cos(u*TAU))/2])}}W_.push([x+k*2.05+1,y-.5]);swash(p,W_,()=>.40,css(0x3f2c30,.88));x+=k*2.05+3+q(x*1.7)*3}p.restore()};
  const sheet=L=>{const S=OUTFIT.skin[L.skin],D=DYED.coat(L.coat,L.coatC),F=inks(L);
    return fineSheet((p,l)=>{
      const sx=128/(W*K),sy=96/((TOP-LOW)*K);
      for(let m=0;m<FACES;m++){const ox=m%4*128,oy=(m>>2)*101;for(const q of[p,l]){q.save();q.beginPath();q.rect(ox,oy,128,101);q.clip();q.translate(ox+64,oy+.5+TOP*K*sy);q.scale(sx,sy)}
        p.fillStyle=css(S.s);p.fillRect(-120,-170,240,190);
        /* the hat keeps the sun off her forehead */
        p.fillStyle=fade(p,0,-138,0,-88,[0,S.d,.72],[1,S.d,0]);p.fillRect(-120,-170,240,100);
        p.fillStyle=fade(p,0,-6,0,8,[0,S.d,0],[1,S.d,.55]);p.fillRect(-120,-6,240,30);
        face_(p,l,m,L,S,F);
        /* a hint of a nose, and what her mouth says about it all */
        p.fillStyle=css(S.d,.75);p.beginPath();p.ellipse(0,-41,2.4,1.6,0,0,TAU);p.fill();
        const ink=L.skin>7?0x9c3d48:0x7c2a34;
        if(m===2)lineP(p,[[-7,-24.4],[0,-26.2],[7.5,-24]],2.3,ink);
        else if(m===3)lineP(p,[[-9,-21.5],[-4.4,-26],[.5,-22.8],[5.4,-26.2],[10,-22]],2.1,ink);
        else if(m===4){p.fillStyle=css(ink);p.beginPath();p.moveTo(-11,-31);p.quadraticCurveTo(0,-27,11,-31);p.quadraticCurveTo(8.8,-16,0,-15.5);p.quadraticCurveTo(-8.8,-16,-11,-31);p.fill();p.fillStyle=css(0xf07f7a);p.beginPath();p.ellipse(0,-18.8,5.4,2.8,0,0,TAU);p.fill()}
        else lineP(p,[[-8.5,-27],[-3.8,-23.4],[3,-23.6],[9,-28.2]],2.3,ink);
        for(const q of[p,l])q.restore()}
      /* what she wears, unrolled. 0 is the middle of the front, 190 goes all the way to the back, 0 is her neck and 98 the hem */
      p.save();p.beginPath();p.rect(130,103,382,99);p.clip();p.translate(320,103);COATS[L.coat].paint(p,D,L);p.restore();
      if(L.hat==='pages')script_(p);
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
/* a part in the middle, and it falls to both sides */long:[[-49,.258,0],[-38,.256,0],[-27,.276,0],[-14,.322,0],[-1,.398,0],[12,.322,0],[26,.276,0],[38,.256,0],[49,.258,0]],
    tails:[[-49,.262,-1],[-37,.316,3],[-24,.286,5],[-13,.344,6],[-1,.298,7],[13,.350,6],[25,.300,5],[38,.326,2],[49,.262,1]],
    bun:[[-49,.208,1],[-39,.236,0],[-28,.288,-1],[-14,.344,-1],[-1,.400,0],[12,.344,1],[26,.288,1],[38,.236,0],[49,.208,-1]],
    locs:[[-49,.345,0],[-37,.360,0],[-25,.366,0],[-12,.370,0],[0,.372,0],[12,.370,0],[25,.366,0],[37,.360,0],[49,.345,0]],
    braids:[[-49,.226,0],[-39,.262,-1],[-28,.306,-1],[-14,.356,-1],[-1,.404,0],[12,.356,1],[26,.306,1],[38,.262,1],[49,.226,0]],
    bob:[[-49,.292,0],[-37,.300,0],[-25,.306,0],[-12,.309,0],[0,.310,0],[12,.309,0],[25,.306,0],[37,.300,0],[49,.292,0]],
    curls:[[-49,.310,-2],[-37,.345,2],[-24,.330,4],[-13,.352,4],[-1,.330,4],[13,.352,4],[25,.332,4],[38,.345,2],[49,.310,2]],
    short:[[-49,.330,-4],[-37,.300,4],[-24,.338,6],[-13,.290,8],[-1,.334,8],[13,.282,9],[25,.330,8],[38,.296,6],[49,.325,3]]};
  const SIDE={
    /* smooth, all the way down to her shoulders */long:[[58,[R0,R2,[.356,.215],[.357,.060],[.346,-.040]]],[69,[R0,R2,[.376,.180],[.388,.045],[.383,-.085],[.390,-.185]]],[84,[R0,R2,[.382,.180],[.402,.040],[.404,-.090],[.420,-.204]]],[102,[[.250,.395],[.340,.305],[.386,.170],[.410,.030],[.414,-.095],[.432,-.214]]],[120,[B0,B2,[.384,.170],[.410,.020],[.416,-.100],[.436,-.220]]],[139,[B0,B2,[.380,.170],[.410,.010],[.418,-.105],[.440,-.224]]],[159,[B0,B2,[.376,.170],[.408,.005],[.418,-.108],[.442,-.226]]],[180,[B0,B2,[.374,.170],[.408,.000],[.418,-.110],[.442,-.227]]]],
    /* tied low, so the back is smooth and only the front hangs loose */tails:[[58,[R0,R2,[.358,.215],[.360,.060],[.346,-.022]]],[70,[R0,R2,[.354,.215],[.354,.075]]],[85,[R0,[.342,.330],[.352,.190],[.344,.050]]],[104,[[.250,.395],[.338,.300],[.354,.170],[.340,.030]]],[122,[B0,B2,[.350,.165],[.334,.012]]],[141,[B0,B2,[.348,.160],[.322,-.006]]],[160,[B0,B2,[.346,.160],[.312,-.014]]],[180,[B0,B2,[.346,.160],[.310,-.016]]]],
    /* two thin strands in front of her ears, the rest is up */bun:[[58,[R0,R2,[.352,.215],[.352,.065],[.336,-.048]]],[68,[R0,[.342,.345],[.346,.268]]],[85,[R0,[.338,.330],[.338,.262]]],[104,[[.250,.395],[.334,.300],[.344,.185],[.336,.095]]],[122,[B0,B2,[.346,.165],[.330,.045]]],[141,[B0,B2,[.344,.160],[.318,.020]]],[160,[B0,B2,[.342,.160],[.310,.008]]],[180,[B0,B2,[.342,.160],[.308,.004]]]],
    locs:[[59,[R0,R2,[.346,.270]]],[71,[R0,R2,[.346,.210]]],[85,[R0,R2,[.346,.190]]],[104,[[.250,.395],[.334,.305],[.344,.150]]],[122,[B0,B2,[.344,.140]]],[141,[B0,B2,[.342,.120]]],[160,[B0,B2,[.340,.115]]],[180,[B0,B2,[.340,.115]]]],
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
    if(k==='tails'&&!hood)for(const s of SD){/* the band, and two pointed ends */o.add(clay().loft(6,[{y:-.030,r:.036,c:0x8f4038},{y:0,r:.050,c:0xd0705a},{y:.030,r:.036,c:0xa84e44}]),mat4(s*.338,-.016,-.060,0,[1,1,.9],.15,s*.62));
      for(const[x,y,z,l,r,t,e]of[[.362,-.044,-.052,.245,.074,.60,.12],[.350,-.050,-.022,.205,.060,.16,-.16]])o.add(clay().loft(5,[{y:-l,r:0,c:H.l},{y:-l*.60,r:r*.86,c:mixc(H.m,H.l,.55)},{y:-l*.24,r,c:H.m},{y:.012,r:.026,c:H.d}]),mat4(s*x,y,z,s*.5,[1,1,.72],e,s*t))}
    if(k==='bun'&&!hood){/* on top when there's no hat in the way, and low at the back under one */const[x,y,z,r]=bare?[.02,.598,-.150,.128]:[0,.070,-.352,.108];lump(o,x,y,z,r,H.m,H.d,8);o.add(clay().loft(8,[{y:-.030,r:r*.72,c:H.d},{y:0,r:r*.90,c:mixc(H.m,H.d,.4)},{y:.028,r:r*.70,c:H.d}]),bare?mat4(x,y-r*.62,z+.012,0,1,-.35):mat4(x,y,z+r*.62,0,1,1.35))}
    if(k==='locs')/* thick ropes, one next to the other. They all come from the top of her head, or from under her hat, and there they have to stay below the brim */for(const[a,e,w]of[[-44,.292,0],[-23,.322,1],[-3,.298,0],[17,.326,1],[38,.296,0],[61,.150,1],[-64,.156,1],[83,.096,0],[-86,.102,0],[106,.056,1],[-109,.062,1],[131,.024,0],[-134,.030,0],[157,.006,1],[-160,.012,1],[182,.000,0]]){if(hood&&Math.abs(a)>50)continue;
      const t=a*RG,f=Math.abs(a)<50,b=Math.abs(a)>100,P=(r,y,w)=>[Math.sin(t)*r,y,Math.cos(t)*r*.94-.012,w],c=w?H.m:mixc(H.m,H.d,.26),R=f?.366:bare?.382:.366,top=bare?[P(.085,.558,.048),P(.318,.432,.070)]:[b?P(.262,.300,.056):P(.290,.382,.056)];
      o.tube(4,[...top,P(R,lerp(bare?.34:b?.22:.32,e,.50),.070),P(R-.008,e,.056)],[...(bare?[H.d]:[]),c,c,H.l],{up:[Math.sin(t),0,Math.cos(t)]});
      /* cut straight */{const u=[Math.cos(t)*.056,Math.sin(t)*.056],v=[Math.sin(t)*.056,Math.cos(t)*.056],q=P(R-.008,e,0);o.face([[q[0]+u[0],e,q[2]-u[1]],[q[0]+v[0],e,q[2]+v[1]],[q[0]-u[0],e,q[2]+u[1]],[q[0]-v[0],e,q[2]-v[1]]].reverse(),mixc(c,H.d,.5))}}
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
    /* warm and thick, with fleece at the hem, around the neck and at the cuffs. Every one of them gave a little */
    wool:{make(D,L){const B=[{y:.215,r:.392,rz:.346},{y:.380,r:.338,rz:.294},{y:.600,r:.268,rz:.232},{y:.800,r:.204,rz:.184}],at=on_(B),puff=(q,u=0)=>(a,i)=>[1+q*Math.abs(Math.sin(a*4.5+u)),.010*Math.sin(a*9+u)];
        const coat=wrapped(clay().loft(11,[{...B[0],v:1,c:D.coatD},{...B[1],v:.66,c:D.coat},{...B[2],v:.30},{...B[3],v:0,c:D.coatL}],{wrap:true,turn:Math.PI}));
        /* the fleece */const f=clay();f.loft(18,[{y:.165,r:.392,rz:.350,k:puff(.05),c:D.trimD},{y:.205,r:.428,rz:.384,k:puff(.09,.6),c:D.trim},{y:.258,r:.404,rz:.360,k:puff(.07,1.2),c:D.trim},{y:.282,r:.366,rz:.324,c:D.trimD}]);f.loft(14,[{y:.776,r:.236,rz:.216,k:puff(.07),c:D.trimD},{y:.828,r:.300,rz:.280,k:puff(.10,.6),c:D.trim},{y:.886,r:.268,rz:.252,k:puff(.08,1.2),c:D.trim},{y:.912,r:.170,rz:.160,c:D.trimD}]);
        /* three wooden toggles */const bt=clay();for(const y of[.690,.555,.420]){const c=at(0,y,.026);bt.tube(5,[[-.064,c[1],c[2]-.006,.006],[-.034,c[1],c[2]+.004,.017],[.034,c[1],c[2]+.004,.017],[.064,c[1],c[2]-.006,.006]],[D.buttonD,D.button,D.button,D.buttonD],{up:[0,1,0]})}
        return{body:join(coat,blank(f),blank(bt),satchel(D,(a,y)=>at(a,y,.022))),arms:SD.map(s=>sleeve(s,D,{skin:L.skin,rings:dr=>[{y:-.440,r:.150,rz:.140,k:dr,c:D.trimD},{y:-.405,r:.176,rz:.164,k:dr,c:D.trim},{y:-.352,r:.164,rz:.152,k:dr,c:D.trim},{y:-.335,r:.132,rz:.124,c:D.coat},{y:-.180,r:.116,rz:.108,c:D.coat},{y:.035,r:.074,c:D.coatL}],droop:.030})),legs:SD.map(()=>boot(D))}},
      paint(p,D){swash(p,[[0,-2],[.8,46],[0,101]],()=>1.6,css(D.coatD));for(const y of[22,44,66])for(const s of SD)swash(p,[[s*3,y],[s*12,y+1.5],[s*20,y+.5]],()=>1.1,css(D.coatD))}},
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
  const FIRST={skin:1,eyes:0,tone:0,eye:'soft',pup:'round',brow:'soft',cheek:'light',hair:'long',hat:'witch',coat:'witch',neck:'scarf',hatC:'',coatC:'',neckC:''};let now=null;
  const skin=paint({...SOFT,velvet:1,fear:1,px:2.2,map:sheet(FIRST),light:0xfff2d8,lining:[0,0,0,0],lift:1.35}),M=o=>mesh(o,skin);w.skin=skin;
  w.faces=[...Array(FACES)].map((_,m)=>{const o=shell(16,HR.map(q=>({...q,v:(TOP-q.y)/(TOP-LOW),c:0xffffff})),4,12,[0,.5/512,1,96.5/512]);for(let i=0;i<o.g.length;i++){o.u[i*2]=(m%4*128+.7+clamp(.5+o.p[i*3]/W)*126.6)/512;o.u[i*2+1]+=(m>>2)*101/512}if(!m)w.face=o.tris;const q=M(o);q.visible=!m;return q});
  w.tip=group(0,0,0);w.hat=group(0,.345,-.02,w.tip);const nod=group(0,0,0,...w.faces,w.hat);nod.rotation.x=-LEAN;w.head=group(0,.98,0,nod);
  /* see: 1 when she looks at the camera, -1 when she looks away from it. keep: 1 holds the lean, for a hug */
  w.lean=(see,keep)=>{nod.rotation.x=-LEAN*Math.max(keep,smooth(-.25,.5,see))};
  w.arms=SD.map(s=>{const g=group(s*.135,.875,0);g.rotation.z=s*.56;return g});w.legs=SD.map(s=>group(s*.138,.30,0));w.up=group(0,0,0,...w.arms,w.head);w.root=group(0,0,0,w.up,...w.legs);
  /* put something in a joint, and throw away what was there */
  const put=(g,key,o)=>{const a=(w.on=w.on||{})[key];if(a){g.remove(a);a.geometry.dispose()}w.on[key]=null;if(!o)return;w.tris+=o.tris;const q=M(o);g.add(q);w.on[key]=q};
  w.dress=L=>{L={...FIRST,...L};for(const k of['hair','hat','coat','neck','eye','pup','brow','cheek'])if(!OUTFIT[k].includes(L[k]))L[k]=FIRST[k];for(const k of['skin','eyes','tone'])if(!OUTFIT[k][L[k]])L[k]=FIRST[k];for(const k of['hatC','coatC','neckC'])if(!OUTFIT.dye[L[k]])L[k]='';const k=JSON.stringify(L);if(k===now)return;now=k;w.look=L;w.tris=w.face;
    const old=skin.uniforms.tMap.value;skin.uniforms.tMap.value=sheet(L);old.dispose();
    const S=OUTFIT.skin[L.skin],H=OUTFIT.tone[L.tone],h=HAT[L.hat](DYED.hat(L.hat,L.hatC)),c=COATS[L.coat].make(DYED.coat(L.coat,L.coatC),L),N=DYED.neck(L.neck,L.neckC);
    put(nod,'hair',join(hair(L.hair,H,L.hat),L.hair==='braids'||L.hair==='short'||L.hair==='bun'?ear(S.s,mixc(S.s,S.d,.5)):clay(),throat(S)));
    put(w.hat,'hat',h.on);put(w.tip,'tip',h.top);w.tip.position.set(...h.at);w.hat.rotation.set(...h.sit);w.hat.position.y=.345;/* how it sits, and whether it's loose: a hood doesn't tip back in a hug, and it doesn't jump */w.sit=h.sit[0];w.loose=L.hat==='hood'?0:1;
    put(w.up,'body',c.body);put(w.up,'neck',N?NECK[L.neck](N):null);SD.forEach((s,i)=>{put(w.arms[i],'arm'+i,c.arms[i]);put(w.legs[i],'leg'+i,c.legs[i])})};
  w.dress(FIRST);
  /* one of her hats all by itself, to put somewhere. It has a sheet of its own with only the writing on it */
  w.hatOnly=k=>{const h=HAT[k](DYED.hat(k,'')),m=paint({...SOFT,velvet:1,px:1.5,map:fineSheet(p=>script_(p)),light:0xfff2d8,lining:[0,0,0,0],lift:1.35}),g=group(0,0,0,mesh(h.on,m));if(h.top){const t=mesh(h.top,m);t.position.set(...h.at);g.add(t)}g.drop=()=>{if(g.parent)g.parent.remove(g);g.traverse(o=>{if(o.geometry)o.geometry.dispose()});m.uniforms.tMap.value.dispose();m.dispose()};return g};
  /* a little picture of one of her features, in her own colors. k: eye, pup, brow or cheek */
  const PICS_={};let pics_=0;w.pic=(k,v,L)=>{L={...FIRST,...w.look,...L,[k]:v};const id=[k,v,L.skin,L.eyes,L.tone,k==='pup'?'':L.eye].join();if(PICS_[id])return PICS_[id];/* after a lot of dice they'd fill up the memory */if(++pics_>150){pics_=1;for(const q in PICS_)delete PICS_[q]}const wide=k!=='pup'&&k!=='cheek',c=document.createElement('canvas'),x=c.getContext('2d'),S=OUTFIT.skin[L.skin],F=inks(L);c.width=wide?168:120;c.height=wide?100:120;x.lineCap=x.lineJoin='round';
    if(k==='pup'){/* one eye, as if you were right in front of it */x.translate(60,60);const e={ellipse:0};x.scale(2.5,2.5);const a=18,b=20,el=(q,u,v,m,n,c)=>{q.fillStyle=c;q.beginPath();q.ellipse(u,v,m,n,0,0,TAU);q.fill()},U=a*.98,V=b*.98;el(x,0,0,U*1.08,V*1.07,css(F.lash));el(x,0,0,U,V,fade(x,0,-V,0,V,[0,F.deep,1],[.36,F.deep,1],[.86,F.iris,1],[1,F.iris,1]));PUPIL[v](x,el,0,0,U,V,[.40,.44],F);el(x,-U*.36,-V*.30,U*.25,V*.20,'#fff');el(x,U*.34,V*.46,U*.16,V*.11,css(0xffffff,.85))}
    else{const t=k==='brow'?1.48:wide?1.16:.80;x.translate(c.width/2,wide?(k==='brow'?50+84*t:50+58*t):62+46*t);x.scale(t,t);if(k==='cheek'){/* her face behind them, as far as it's needed */x.fillStyle=css(S.s);x.beginPath();x.ellipse(0,-50,72,62,0,0,TAU);x.fill();x.save();x.beginPath();x.ellipse(0,-50,72,62,0,0,TAU);x.clip();face_(x,x,0,L,S,F,'cheek');x.globalAlpha=.34;face_(x,x,0,{...L,eye:'soft'},S,F,'eye');x.restore()}else face_(x,x,0,k==='brow'?{...L,brow:v}:L,S,F,k)}
    return PICS_[id]=c.toDataURL()};
  /* the colors a piece comes in: cloth and trim */
  w.cloth=(k,v)=>{const C=k==='hat'?HATS[v]:k==='coat'?DRESS[v]:NECKS[v];return!C?[0xffffff]:k==='neck'?[C[0],C[1]]:C.band?[C.band,C.hat]:k==='hat'?[C.hat,C.trim||C.rope||C.paper||C.hatL]:[C.coat,C.trim||C.coatL]};
  /* ---- faces: calm, blink, set on something, hurt, happy ---- */
  const NAMES={calm:0,blink:1,focus:2,hurt:3,happy:4};let next=2,shut=0;w.mood='calm';w.show=m=>w.faces.forEach((f,i)=>f.visible=i===(NAMES[m]===undefined?0:NAMES[m]));
  w.blink=dt=>{next-=dt;if(next<0){shut=.13;next=1.6+Math.random()*3.4}shut-=dt;w.show(shut>0&&w.mood!=='happy'?'blink':w.mood)};
  return w}
/* ---- the devils: shared tools. Sizes match what the game expects, so reach, tapping and labels never depend on the look ---- */
const css=(q,a=1)=>`rgba(${hex(q).map(v=>Math.round(v*255)).join()},${a})`;
/* parts without paint point at an empty corner of the sheet */
const blank=o=>{for(let i=0;i<o.g.length;i++){o.u[i*2]=.984;o.u[i*2+1]=.488}return o},ID=new THREE.Matrix4(),join=(...a)=>a.reduce((o,q)=>o.add(q,ID),clay());
const line=(x,q,w,c)=>{x.lineWidth=w;x.strokeStyle=c;x.beginPath();q.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()};
const fill=(x,q,c)=>{x.fillStyle=c;x.beginPath();q.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.fill()};
const disc=(x,a,b,r,c,q=1,t=0)=>{x.fillStyle=c;x.beginPath();x.ellipse(a,b,r,r*q,t,0,TAU);x.fill()};
const DEMON={};

/* how they move. Poses only: where they stand, when they strike and what they hit is decided by the game */
const lean=(o,rx,rz,e,ry)=>{o.rotation.x+=(rx-o.rotation.x)*e;o.rotation.z+=(rz-o.rotation.z)*e;if(ry!==undefined)o.rotation.y+=(ry-o.rotation.y)*e};
const ACT={};
function act(o,dt,t,{wind=0,dash=false,stun=false,calm=false,dim=0,low=false,run=false}={}){
  const m=o.m||(o.m={ph:R()*6,go:0,seed:R()*6,hit:0,was:0,k:0}),p=o.g.position,v=m.x===undefined||dt<=0?0:Math.min(8,Math.hypot(p.x-m.x,p.z-m.z)/dt);m.x=p.x;m.z=p.z;m.go+=(v-m.go)*(1-Math.exp(-10*dt));
  const on=wind>.5?1:0;if(m.was&&!on&&!dash&&!run&&!stun)m.hit=.24;m.was=on;m.hit=Math.max(0,m.hit-dt);
  const k=dash||stun||run?0:clamp(m.go/2.4);m.ph+=dt*(k*4+m.go*(o.kind==='imp'?4.2:o.kind==='brute'?3.1:2.6));
  ACT[o.kind](o.w,{t,dt,k,ph:m.ph,wind:on,dash,hit:m.hit>0,stun,calm,low,run,seed:m.seed,e:1-Math.exp(-dt*(dash||m.hit>0?34:run?26:on?13:10))});if(FX[o.kind])FX[o.kind](o,on&&!stun,dt);
  /* the light inside: calm, flaring as it winds up, nearly out when beaten */
  const h=(stun?.60+.16*Math.sin(t*9):(calm?.86:1.05)*(1-dim*.45)+on*.95+(m.hit>0?.6:0)+Math.sin(t*7+m.seed)*.05)+(o.w.lit||0)+(o.fear&&!stun?.7:0)+(o.rage&&!stun?.9:0);o.heat.value+=(h-o.heat.value)*(1-Math.exp(-dt*14))}

function sculpt(kind){
  let skin=null,tris=0;const M=o=>{tris+=o.tris;return mesh(o,skin)},key='sheet-'+kind;
  const S=(light,lining,draw)=>{const map=DEMON[key]||(DEMON[key]=fineSheet(draw)),big={brute:1.6,boss:2.2,angel:2.6,fallen:2.6}[kind];skin=paint({...SOFT,velvet:1,fear:1,px:big?1.5:1.4,map,light,lining,lift:big||1.2});dye=()=>{const s=paint({...SOFT,velvet:1,fear:1,px:big?1.5:1.4,map,light,lining,lift:big||1.2});s.userData.e=0;return s}};
  let dye;const w=DEMON[kind](M,S),b=group(0,0,0,...w.all);return{g:group(0,0,0,b,spot(...w.spot)),b,skin,dye,tris,w}}
/* the first of a kind is sculpted once and kept as a pattern. Everybody you meet is a copy of it, with a paint of its own: ten times quicker, and they share their shapes */
const PATTERN={};
function demon(kind){const p=PATTERN[kind]||(PATTERN[kind]=sculpt(kind)),skin=p.dye(),g=p.g.clone(true),a=[],c=[],same=new Map();p.g.traverse(o=>a.push(o));g.traverse(o=>c.push(o));
  a.forEach((o,i)=>{same.set(o,c[i]);if(o.isMesh)c[i].material=o.material===p.skin?skin:o.material===p.skin.userData.edge?skin.userData.edge:o.material});
  const mine=v=>Array.isArray(v)?v.map(mine):v&&v.isObject3D?same.get(v)||v:v,w={};for(const k in p.w)w[k]=mine(p.w[k]);
  /* the Clown's face is in two halves */
  if(w.halves){w.halves.forEach((h,i)=>{h.f=mine(p.w.halves[i].f)});w.faces=[0,1,2,3].map(m=>({set visible(v){for(const h of w.halves)h.f[m].visible=v}}))}
  return{g,b:same.get(p.b),ms:[skin],tris:p.tris,w,kind,heat:skin.uniforms.uHeat,dark:skin.uniforms.uFear}}
/* ---- devils: each one is something people fear. Round and quiet when calm, all points when it attacks.
   Built to numbers measured on the style references: the head a quarter to half of the height, each eye about .3 of the face,
   a small chest, two solid colors and one accent ---- */
/* a painted sheet: P is the surface, L is what glows. Drawn at twice the detail, for faces you look at closely */
const fineSheet=draw=>{const n=1024,h=512,mk=()=>{const c=document.createElement('canvas');c.width=n;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.scale(2,2);x.lineCap=x.lineJoin='round';return x},P=mk(),L=mk();draw(P,L);
  const d=new Uint8Array(n*n*4);[P,L].forEach((x,k)=>{x.setTransform(1,0,0,1,0,0);x.clearRect(980,480,44,32);const im=x.getImageData(0,0,n,h).data,o=k*n*h*4;for(let i=0;i<im.length;i+=4){const a=im[i+3]/255;d[o+i]=im[i]*a;d[o+i+1]=im[i+1]*a;d[o+i+2]=im[i+2]*a;d[o+i+3]=im[i+3]}});return dataTex(d,n,{wrap:false,sharp:4})};
/* some columns of a ring-built shape, lit as if the whole were there. uv: where those columns land on the sheet; a ring's v runs 0 (top) to 1 */
const shell=(n,rings,a,b,uv)=>{const W=clay().loft(n,rings,{wrap:true,turn:Math.PI}),o=clay();let at=0,prev=null;
  for(const q of rings){const one=q.r<1e-5,row=[];for(let i=a;i<=b;i++){const s=at+(one?0:i%n);for(const[k,z]of[['p',3],['n',3],['t',3],['g',1],['s',1]])for(let j=0;j<z;j++)o[k].push(W[k][s*z+j]);
      uv?o.u.push(lerp(uv[0],uv[2],(i-a)/(b-a)),lerp(uv[1],uv[3],q.v)):o.u.push(.984,.488);row.push(o.g.length-1)}
    if(prev)for(let i=0;i<b-a;i++){const A=prev[i],B=prev[i+1],E=row[i],G=row[i+1];if(!prev.one)o.ix.push(A,B,E);if(!one)o.ix.push(B,G,E)}
    prev=row;prev.one=one;at+=one?1:n+1}
  return o};
/* parts that touch are lit as one surface */
const weld=(...a)=>{const m=new Map(),key=(o,i)=>[0,1,2].map(j=>o.p[i*3+j].toFixed(3)).join();for(const o of a)for(let i=0;i<o.g.length;i++){const k=key(o,i),v=m.get(k)||m.set(k,[0,0,0]).get(k);for(let j=0;j<3;j++)v[j]+=o.n[i*3+j]}
  for(const o of a)for(let i=0;i<o.g.length;i++){const v=m.get(key(o,i)),l=Math.hypot(...v)||1;for(let j=0;j<3;j++)o.n[i*3+j]=v[j]/l}};
/* brushes: a smooth line through points, and a soft stroke whose width changes along it */
const curve=(q,n=16)=>{const P=[q[0],...q,q[q.length-1]],o=[];for(let i=0;i<=n;i++){const u=i/n*(q.length-1),k=Math.min(q.length-2,Math.floor(u)),t=u-k,[a,b,c,d]=[P[k],P[k+1],P[k+2],P[k+3]],f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t);o.push([f(0),f(1)])}return o};
const swash=(x,q,w,c)=>{const L=curve(q),n=L.length-1,A=[],B=[];L.forEach(([a,b],i)=>{const f=L[Math.max(0,i-1)],g=L[Math.min(n,i+1)],dx=g[0]-f[0],dy=g[1]-f[1],m=Math.hypot(dx,dy)||1,r=w(i/n);A.push([a-dy/m*r,b+dx/m*r]);B.push([a+dy/m*r,b-dx/m*r])});x.fillStyle=c;x.beginPath();[...A,...B.reverse()].forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.fill();for(const[e,r]of[[L[0],w(0)],[L[n],w(1)]])if(r>.2){x.beginPath();x.arc(e[0],e[1],r,0,TAU);x.fill()}};
const fade=(x,x0,y0,x1,y1,...stops)=>{const g=x.createLinearGradient(x0,y0,x1,y1);for(const[k,c,a]of stops)g.addColorStop(k,css(c,a));return g};
/* a surface made of columns of points, each as long as it likes. Neighbours join as far as both reach, and where one runs on alone it closes to a soft tip,
   unless a column is marked open. A point is [x,y,z, u,v, sway], u and v in sheet pixels */
const quilt=(cols,c=0xffffff,round=1)=>{const o=clay(),C=hex(c),id=cols.map(q=>q.map(([x,y,z,u,v,sw])=>{o.p.push(x,y,z);o.n.push(0,0,0);o.t.push(C[0],C[1],C[2]);o.g.push(0);o.u.push(u/512,v/512);o.s.push(sw||0);return o.g.length-1}));
  const tri=(a,b,d)=>{const q=[a,b,d].map(i=>[o.p[i*3],o.p[i*3+1],o.p[i*3+2]]),U=q[1].map((v,i)=>v-q[0][i]),V=q[2].map((v,i)=>v-q[0][i]),N=[U[1]*V[2]-U[2]*V[1],U[2]*V[0]-U[0]*V[2],U[0]*V[1]-U[1]*V[0]];if(Math.hypot(...N)<1e-6)return;o.ix.push(a,b,d);for(const i of[a,b,d])for(let j=0;j<3;j++)o.n[i*3+j]+=N[j]};
  id.forEach((A,i)=>{const k=(i+1)%id.length,B=id[k];if(!k&&!round)return;const m=Math.min(A.length,B.length);for(let j=0;j<m-1;j++){tri(A[j+1],B[j+1],A[j]);tri(B[j+1],B[j],A[j])}
    if(cols[i].open||cols[k].open)return;for(let j=m;j<A.length;j++)tri(A[j],B[m-1],A[j-1]);for(let j=m;j<B.length;j++)tri(A[m-1],B[j],B[j-1])});
  weld(o);return o};

const SD=[-1,1],EMPTY=[503,249.8];
/* four faces on the sheet: calm, blink, attack, beaten. 300 units to the metre, up is minus */
const cells=(p,l,W,top,low,fn)=>{const K=300,sx=128/(W*K),sy=96/((top-low)*K);for(let m=0;m<4;m++){for(const q of[p,l]){q.save();q.beginPath();q.rect(m*128,0,128,101);q.clip();q.translate(m*128+64,.5+top*K*sy);q.scale(sx,sy)}fn(m);for(const q of[p,l])q.restore()}};
const headOf=(M,HR,n,a,b,top,low,W,c)=>{const H=HR.map(q=>({...q,v:(top-q.y)/(top-low),c:0xffffff})),faces=[0,1,2,3].map(m=>{const o=shell(n,H,a,b,[0,.5/512,1,96.5/512]);for(let i=0;i<o.g.length;i++)o.u[i*2]=(m*128+.7+clamp(.5+o.p[i*3]/W)*126.6)/512;return M(o)});return{faces,back:shell(n,HR.map(q=>({...q,v:0,c})),b,n+a,null)}};
/* a big flat-topped eye. inn/out: how far the lid is down at the nose and at the temple. low: how far the cheek pushes up */
const eyeP=(p,l,x,y,a,b,s,{iris,deep,ink,white=0xfffaf0,inn=.2,out=.12,arch=.10,rx=.60,ry=.82,look=[0,0],pup=[.22,.30],line=.10,wing=.18,low=0,glint=1,under=.05}={})=>{
  const yi=y-b+2*b*inn,yo=y-b+2*b*out,xi=x-s*a*1.14,xo=x+s*a*1.14,cy=(yi+yo)/2-b*arch*2;
  const lid=(q,d=0)=>{q.beginPath();q.moveTo(xi,yi+d);q.quadraticCurveTo(x,cy+d,xo,yo+d);q.lineTo(xo,y+b*1.5);q.lineTo(xi,y+b*1.5);q.closePath()},cheek=q=>{if(!low)return;q.beginPath();q.rect(x-a*3,y-b*3,a*6,b*4-2*b*low);q.clip()};
  const el=(q,u,v,m,n,c)=>{q.fillStyle=c;q.beginPath();q.ellipse(u,v,m,n,0,0,TAU);q.fill()};
  p.save();lid(p,-1);p.clip();el(p,x,y,a*1.07,b*(1+under*1.6),css(ink));cheek(p);el(p,x,y,a*.99,b*.985,css(white));p.restore();
  p.save();lid(p);p.clip();p.beginPath();p.ellipse(x,y,a*.99,b*.985,0,0,TAU);p.clip();p.lineWidth=b*.34;p.strokeStyle=css(ink,.20);p.beginPath();p.moveTo(xi,yi);p.quadraticCurveTo(x,cy,xo,yo);p.stroke();p.restore();
  l.save();lid(l);l.clip();cheek(l);l.beginPath();l.ellipse(x,y,a*.97,b*.965,0,0,TAU);l.clip();
  const X=x+look[0]*a,Y=y+look[1]*b,A=a*rx,Bb=b*ry;el(l,X,Y,A*1.08,Bb*1.06,css(ink));el(l,X,Y,A,Bb,fade(l,X,Y-Bb,X,Y+Bb,[0,deep,1],[.35,deep,1],[.85,iris,1],[1,iris,1]));
  el(l,X,Y-Bb*.05,A*pup[0]/.6,Bb*pup[1]/.6,css(ink));if(glint){el(l,X-A*.36,Y-Bb*.34,A*.24,Bb*.22,'#fff');el(l,X+A*.30,Y+Bb*.46,A*.20,Bb*.13,css(0xffffff,.75))}l.restore();
  swash(p,[[xi+s*a*.03,yi+b*.03],[x-s*a*.3,(yi+cy)/2+b*.02],[x+s*a*.45,(yo+cy)/2+b*.02],[xo+s*a*wing*.55,yo-b*wing*.35]],t=>b*(line*.6+line*.75*Math.sin(.35+t*2.1)),css(ink))};
const shutP=(p,x,y,a,b,s,ink,up=0)=>swash(p,up?[[x-s*a,y+b*.25],[x,y-b*.25],[x+s*a,y+b*.25]]:[[x-s*a,y-b*.02],[x,y+b*.28],[x+s*a*1.08,y+b*.02]],t=>b*(.07+.06*Math.sin(t*3.1)),css(ink));
const lineP=(p,q,w,c)=>swash(p,q,()=>w,css(c));
const fangP=(p,x,y,w,h,c=0xffffff)=>{p.fillStyle=css(c);p.beginPath();p.moveTo(x-w,y);p.lineTo(x+w,y);p.lineTo(x,y+h);p.fill()};
const dropP=(p,x,y,r)=>{p.fillStyle=css(0x9fdcff);p.beginPath();p.moveTo(x,y-r*2);p.quadraticCurveTo(x+r*1.3,y,x,y+r);p.quadraticCurveTo(x-r*1.3,y,x,y-r*2);p.fill()};
/* hair and hoods: columns that hang from one point on top, mirrored left and right, or just one side of them. Each: [angle, [[radius, height, extra angle]...]] */
const hood=(top,half,c,{sz=.94,cz=0,tint,side=0}={})=>{const col=(a,q)=>[[...top,...EMPTY,0],...q.map(([r,y,da=0])=>{const t=(a+da*Math.sign(a||1)*(a===0?0:1))*Math.PI/180;return[Math.sin(t)*r,y,Math.cos(t)*r*sz+cz,...EMPTY,0]})];
  const o=quilt([...(side>0?[]:side?half:half.slice(1).filter(e=>e[0]<179.9)).slice().reverse().map(e=>col(-e[0],e[1])),...(side<0?[]:half).map(e=>col(e[0],e[1]))],c,!side);if(tint)for(let i=0;i<o.g.length;i++){const C=tint(o.p[i*3],o.p[i*3+1],o.p[i*3+2]);o.t[i*3]=C[0];o.t[i*3+1]=C[1];o.t[i*3+2]=C[2]}return o};
const surf=(x,y,z,ry=0,up=0,bx=0,by=0)=>{const s=Math.sin(ry),c=Math.cos(ry),su=Math.sin(up),cu=Math.cos(up),N=[s*cu,su,c*cu],U=[c,0,-s],V=[N[1]*U[2],N[2]*U[0]-N[0]*U[2],-N[1]*U[0]];return(u,v,f=0)=>[0,1,2].map(i=>[x,y,z][i]+U[i]*u+V[i]*v+N[i]*(f-bx*u*u-by*v*v))};
const flat=(o,P,f,c,q,g=0)=>{const A=q.reduce((s,a,i)=>{const b=q[(i+1)%q.length];return s+a[0]*b[1]-b[0]*a[1]},0);return o.face((A<0?[...q].reverse():q).map(([u,v])=>P(u,v,f)),c,{g})};
const limbOf=(n,q,cols,o)=>blank(clay().tube(n,q,cols,o));
const swapFace=(w,m)=>w.faces.forEach((f,i)=>f.visible=i===m);
/* FIRE. Small, loud, and spreading. The more it is upset the taller it burns */
DEMON.fire=(M,S)=>{const SO=0x33222b,SOL=0x574049,E=0xd93a1e,O=0xff7d22,Y=0xffd257,W0=0xfff3c4,INK=0x1c0f14;
  const HR=[{y:0,r:.11,rz:.115,z:.075},{y:.060,r:.255,rz:.240,z:.055},{y:.165,r:.352,rz:.318,z:.030},{y:.290,r:.352,rz:.322,z:.008},{y:.405,r:.245,rz:.232,z:-.01},{y:.460,r:0,z:-.01}];
  S(0xffb366,[.95,.36,.08,.96],(p,l)=>{cells(p,l,.71,.46,0,m=>{p.fillStyle=css(SO);p.fillRect(-120,-170,240,190);
      const o={iris:0xffc23c,deep:0xe2491a,ink:INK,white:0xfff0cf,rx:.60,ry:.84,pup:[.17,.30],line:.13,wing:.22};
      for(const s of SD){const x=s*50,y=-51,a=30,b=27;if(m===1)shutP(p,x,y,a,b,s,0xff9a3c);else if(m===3){eyeP(p,l,x,y,a,b,s,{...o,inn:.08,out:.40,look:[0,.05]});dropP(p,x+s*22,y+32,3.6)}else eyeP(p,l,x,y,a,b,s,m===2?{...o,inn:.48,out:.06,arch:.02,rx:.42,ry:.64}:{...o,inn:.10,out:.08,arch:.10})}
      for(const q of[p,l]){q.save();q.translate(0,-4)}if(m===2){l.fillStyle=css(Y);l.beginPath();l.moveTo(-22,-20);l.quadraticCurveTo(0,-14,22,-20);l.quadraticCurveTo(13,2,0,2);l.quadraticCurveTo(-13,2,-22,-20);l.fill();l.fillStyle=css(0xe2491a);l.beginPath();l.ellipse(0,-2,9,5,0,0,TAU);l.fill();for(const s of SD)fangP(p,s*12,-18.5,3,7,0xfff6e0);l.save();l.globalCompositeOperation='destination-out';for(const s of SD){l.beginPath();l.moveTo(s*12-3,-18.5);l.lineTo(s*12+3,-18.5);l.lineTo(s*12,-11.5);l.fill()}l.restore()}
      else if(m===3)lineP(p,[[-7,-10],[0,-14],[7,-10]],1.8,O);else{lineP(p,[[-8,-13],[-3,-10.6],[0,-12.6],[3,-10.6],[8,-13]],1.8,O);fangP(p,5,-11.6,1.8,4.8,0xfff6e0)}for(const q of[p,l])q.restore()});
    /* burnt cloth: soot on top, embers eating it from below */
    p.fillStyle=css(E);p.fillRect(0,105,512,70);l.fillStyle=fade(l,0,128,0,175,[0,O,0],[.35,O,.75],[1,Y,.95]);l.fillRect(0,128,512,47);const zig=(q,y,d,n,c)=>{q.fillStyle=css(c);q.beginPath();q.moveTo(0,100);for(let i=0;i<=n;i++)q.lineTo(i/n*512,y+(i%2?d:-d*.7)+Math.sin(i*2.7)*d*.35);q.lineTo(512,100);q.fill()};zig(p,142,9,22,SO);l.save();l.globalCompositeOperation='destination-out';zig(l,142,9,22,0);l.restore()});
  const{faces,back}=headOf(M,HR,16,4,12,.46,0,.71,E);
  const hot=(y)=>mixc(mixc(E,O,smooth(.02,.30,y)),Y,smooth(.34,.62,y));
  const hair=hood([0,.520,-.03],[[0,[[.22,.480],[.368,.380],[.376,.290]]],[17,[[.22,.480],[.370,.380],[.384,.245]]],[34,[[.22,.480],[.374,.380],[.386,.312]]],[50,[[.22,.480],[.380,.370],[.402,.235]]],[62,[[.22,.480],[.386,.360],[.424,.240],[.418,.165]]],[76,[[.22,.480],[.388,.360],[.438,.200],[.520,-.010]]],[92,[[.22,.480],[.388,.360],[.430,.220],[.420,.095]]],[112,[[.22,.480],[.388,.360],[.432,.200],[.500,-.045]]],[136,[[.22,.480],[.386,.360],[.424,.220],[.412,.080]]],[158,[[.22,.480],[.384,.360],[.424,.190],[.480,-.060]]],[180,[[.22,.480],[.384,.360],[.418,.220],[.400,.070]]]],E,{cz:-.015,tint:(x,y)=>mixc(O,E,smooth(-.05,.30,y))});
  const lick=(q,n=5)=>clay().tube(n,q,q.map((_,i)=>[E,O,Y,W0][Math.min(3,Math.round(i/(q.length-1)*3))]),{gl:q.map((_,i)=>[0,.25,.55,.8][Math.min(3,Math.round(i/(q.length-1)*3))])});
  const fl=blank(join(lick([[0,.36,.02,.190],[.045,.56,.03,.215],[-.010,.76,.01,.135],[.075,.95,0,.060],[.160,1.030,0,0]],7),lick([[-.150,.34,.02,.130],[-.255,.50,.03,.130],[-.265,.66,.02,.070],[-.175,.80,.02,0]]),lick([[.160,.34,.00,.125],[.280,.47,.0,.115],[.320,.61,0,.060],[.260,.74,.0,0]]),lick([[-.02,.34,-.17,.150],[-.03,.52,-.22,.140],[.04,.68,-.20,.070],[-.02,.82,-.18,0]])));for(let i=0;i<fl.g.length;i++)fl.p[i*3+1]-=.34;
  const horn=clay();for(const s of SD)horn.tube(5,[[s*.235,.330,.150,.062],[s*.335,.420,.170,.054],[s*.395,.530,.150,.034],[s*.375,.625,.100,0]],[SO,SO,SOL,Y],{gl:[0,0,0,.9]});
  const bod=clay().loft(9,[{y:.130,r:.10,v:175/512,c:E},{y:.120,r:.240,v:172/512},{y:.240,r:.262,v:150/512},{y:.400,r:.225,v:126/512,c:SO},{y:.540,r:.150,v:106/512}],{wrap:true,turn:Math.PI});
  const ruff=clay().loft(12,[{y:.485,r:.262,k:(a,i)=>i%2?[1.14,-.060]:[.88,.030],c:Y,g:.35},{y:.565,r:.190,c:O,g:.1},{y:.600,r:.110,c:E,g:0}]);
  const paw=s=>limbOf(5,[[0,0,0,.055],[s*.125,-.055,.03,.058],[s*.205,-.130,.085,.100],[s*.225,-.200,.130,.092],[s*.215,-.250,.155,0]],[SO,SO,E,O,Y],{gl:[0,0,.1,.35,.6]});
  const foot=s=>blank(clay().loft(6,[{y:-.150,r:0,z:.03,c:Y,g:.6},{y:-.150,r:.098,rz:.125,z:.035,c:O,g:.4},{y:-.085,r:.100,rz:.115,z:.02,c:E,g:.1},{y:.040,r:.072,c:SO,g:0}]));
  const tail=limbOf(5,[[0,0,0,.055],[.02,.02,-.160,.085],[.05,.150,-.290,.090],[.02,.300,-.310,.050],[.07,.430,-.260,0]],[E,E,O,Y,W0],{gl:[0,.1,.35,.6,.8]});
  const w={};w.faces=faces;w.fl=group(0,.34,0,M(fl));w.head=group(0,.545,.01,...faces,M(blank(join(hair,horn))),w.fl);w.arms=SD.map(s=>group(s*.165,.455,.03,M(paw(s))));w.tail=group(0,.250,-.20,M(tail));w.up=group(0,0,0,M(bod),M(blank(ruff)),w.head,...w.arms,w.tail);w.legs=SD.map(s=>group(s*.125,.150,.02,M(foot(s))));w.all=[w.up,...w.legs];w.spot=[.42,.40];return w};

/* THE DARK. Wrapped up in its own night, half asleep. You do not want it to open the blanket */
DEMON.dark=(M,S)=>{const N=0x2a2578,NL=0x5751d6,NM=0x3b36a4,Z=0x100e30,MO=0xffeec2,MD=0xd9b46a,FA=0x120f34,INK=0x070512;
  const HR=[{y:0,r:.12,rz:.125,z:.080},{y:.060,r:.268,rz:.250,z:.060},{y:.170,r:.365,rz:.330,z:.030},{y:.300,r:.362,rz:.332,z:.008},{y:.420,r:.250,rz:.238,z:-.01},{y:.480,r:0,z:-.01}];
  S(0xaeb6ff,[.13,.11,.42,.97],(p,l)=>cells(p,l,.74,.48,0,m=>{p.fillStyle=css(FA);p.fillRect(-120,-170,240,190);p.fillStyle=fade(p,0,-60,0,10,[0,0x2a267c,0],[1,0x2a267c,.9]);p.fillRect(-120,-60,240,80);
      const o={iris:0xffe38a,deep:0xe0a23a,ink:INK,white:0xfff6d8,rx:.86,ry:1.02,pup:[.12,.40],line:.13,wing:.20};
      for(const s of SD){const x=s*52,y=-54,a=32,b=28;if(m===1)shutP(p,x,y,a,b,s,MD);else if(m===3){eyeP(p,l,x,y,a,b,s,{...o,pup:[.26,.40],inn:.12,out:.46,look:[0,.04]});dropP(p,x+s*24,y+33,3.8)}else eyeP(p,l,x,y,a,b,s,m===2?{...o,inn:.16,out:.02,arch:.10,pup:[.06,.44]}:{...o,inn:.33,out:.32,arch:.06})}
      if(m===2){l.save();l.translate(0,-5);l.fillStyle=css(MO);l.beginPath();l.moveTo(-36,-24);l.quadraticCurveTo(0,-8,36,-24);l.quadraticCurveTo(22,3,0,3);l.quadraticCurveTo(-22,3,-36,-24);l.fill();l.strokeStyle=css(INK);l.lineWidth=1.8;for(const x of[-22,-11,0,11,22]){l.beginPath();l.moveTo(x,-22);l.lineTo(x*.9,4);l.stroke()}l.restore()}
      else if(m===3)lineP(p,[[-7,-11],[0,-15],[7,-11]],1.8,MD);else lineP(p,[[-8,-13],[8,-13]],1.8,MD)}));
  const{faces,back}=headOf(M,HR,16,4,12,.48,0,.74,N);
  const hair=hood([0,.545,-.03],[[0,[[.23,.500],[.380,.400],[.392,.330]]],[18,[[.23,.500],[.383,.400],[.396,.345]]],[36,[[.23,.500],[.388,.400],[.406,.328]]],[52,[[.23,.500],[.394,.390],[.428,.265],[.428,.180]]],[66,[[.23,.500],[.400,.375],[.448,.230],[.462,.060],[.440,-.055]]],[84,[[.23,.500],[.402,.375],[.452,.230],[.478,.050],[.560,-.150]]],[104,[[.23,.500],[.402,.375],[.448,.220],[.465,.060],[.470,-.060]]],[128,[[.23,.500],[.400,.375],[.442,.220],[.460,.040],[.520,-.150]]],[154,[[.23,.500],[.398,.375],[.438,.220],[.450,.060],[.455,-.055]]],[180,[[.23,.500],[.396,.375],[.434,.220],[.448,.040],[.500,-.160]]]],N,{cz:-.015,tint:(x,y)=>mixc(mixc(NL,NM,smooth(-.16,.06,y)),N,smooth(.06,.40,y))});
  const orn=clay();for(const s of SD)orn.tube(5,[[s*.175,.400,.0,.100],[s*.300,.525,.0,.096],[s*.380,.680,.0,.076],[s*.365,.845,.0,.046],[s*.255,.970,.0,0]],[N,NM,NL,MD,MO],{gl:[0,0,0,.35,.8]});
  for(const[a,y,r]of[[-.35,.420,.016],[.62,.335,.013],[1.9,.30,.017],[2.7,.40,.014],[-2.2,.24,.015],[-1.5,.36,.012]]){const P=surf(Math.sin(a)*.425,y-.01,Math.cos(a)*.395-.01,a,.35);flat(orn,P,.018,MO,[[0,r*1.7],[r,0],[0,-r*1.7],[-r,0]],1)}
  /* the blanket: a back that never moves and two front halves that open */
  const col=(a,q)=>q.map(([r,y])=>{const t=a*Math.PI/180;return[Math.sin(t)*r,y,Math.cos(t)*r*.95,...EMPTY,0]}),T=(x,y)=>mixc(NL,N,smooth(.02,.34,y)),dye=o=>{for(let i=0;i<o.g.length;i++){const C=T(0,o.p[i*3+1]);for(let j=0;j<3;j++)o.t[i*3+j]=C[j]}return o};
  const drape=as=>{const c=as.map((a,i)=>col(a,[[.150,.590],[.265,.470],[.350,.260],[i%2?.455:.405,i%2?.0:.055]]));c[c.length-1].open=1;return c};
  const sheet3=(as,flip)=>{const cs=as.map((a,i)=>col(a,[[.150,.590],[.265,.470],[.350,.260],[i%2?.455:.400,i%2?.004:.055]])),o=clay();for(let i=0;i<cs.length-1;i++)for(let j=0;j<3;j++){const q=[cs[i][j+1],cs[i+1][j+1],cs[i+1][j],cs[i][j]].map(v=>v.slice(0,3));o.face(q,N)}weld(o);return dye(o)};
  const backC=sheet3([95,121,147,173,199,225,251,265]),flap=s=>{const o=sheet3(s>0?[-2,18,42,68,96]:[-96,-68,-42,-18,2]),px=s*.150,pz=-.02;for(let i=0;i<o.g.length;i++){o.p[i*3]-=px;o.p[i*3+1]-=.560;o.p[i*3+2]-=pz}return o};
  const inn=blank(clay().loft(8,[{y:.080,r:.17,c:Z},{y:.260,r:.225,c:Z},{y:.440,r:.180,c:Z},{y:.590,r:.110,c:Z}]));for(const[u,v,r]of[[-.09,.30,.026],[.10,.36,.020],[.02,.20,.030],[-.05,.42,.016],[.12,.22,.015]])flat(inn,surf(u,v,.205-Math.abs(u)*.35,u*2.4),.022,MO,[[0,r*1.5],[r*.8,0],[0,-r*1.5],[-r*.8,0]],1);blank(inn);
  /* one paw holds it shut under the chin */
  const PW=0x8f89ff,claws=(o,x,y,z,dx,dy,dz)=>{for(const k of[-1,0,1])o.tube(3,[[x+k*.034*(dy?1:0),y+k*.034*(dx?1:0),z,.022],[x+k*.040*(dy?1:0)+dx,y+k*.040*(dx?1:0)+dy,z+dz,0]],[MD,MO])};
  const clutch=clay().loft(7,[{y:.365,r:0,z:.300,c:PW},{y:.392,r:.066,rz:.050,z:.306,c:PW},{y:.450,r:.080,rz:.060,z:.292,c:PW},{y:.505,r:.055,rz:.045,z:.262,c:NL},{y:.530,r:0,z:.235,c:N}]);claws(clutch,0,.388,.336,0,-.052,.022);blank(clutch);
  /* open wide: one wide sheet from paw to paw, indigo outside, starry night inside */
  const CN=10,at=(u,v)=>{const q=Math.abs(u),zz=(Math.round((u+1)*CN/2)%2?.085:0)*v*v,x=u*(.72-.17*Math.sin(Math.PI*Math.min(1,v*1.05))*q*q+.14*v),y=lerp(.600+.360*Math.pow(q,1.5),.035+.17*q*q+zz,v),z=-.17+.27*Math.pow(q,1.5)-.05*Math.sin(Math.PI*v)*(1-q);return[x,y,z]};
  const cape=clay(),night=(u,v)=>mixc(hex(Z),hex(0x2a2670),smooth(.55,1,Math.max(Math.abs(u),v)));
  for(let a=0;a<CN;a++)for(let b=0;b<3;b++){const U=[a,a+1].map(k=>k/CN*2-1),V=[b,b+1].map(k=>k/3),q=[at(U[0],V[1]),at(U[1],V[1]),at(U[1],V[0]),at(U[0],V[0])],cc=[night(U[0],V[1]),night(U[1],V[1]),night(U[1],V[0]),night(U[0],V[0])];cape.face(q,cc)}
  weld(cape);
  const stars=clay();for(const[u,v,r]of[[-.80,.20,.030],[-.62,.52,.020],[-.88,.62,.018],[-.46,.24,.018],[-.40,.70,.026],[.52,.20,.020],[.84,.36,.026],[.60,.62,.032],[.40,.46,.016],[.90,.74,.018]]){const[x,y,z]=at(u,v),dz=(at(u+.04,v)[2]-at(u-.04,v)[2])/(at(u+.04,v)[0]-at(u-.04,v)[0]);flat(stars,surf(x,y,z,-Math.atan(dz)),.020,MO,[[0,r*1.6],[r*.85,0],[0,-r*1.6],[-r*.85,0]],1)}blank(stars);
  const arm=s=>{const[x,y,z]=at(s,0),o=clay().tube(5,[[s*.120,.480,.040,.044],[s*.400,.640,.050,.046],[x-s*.070,y-.060,z+.020,.072],[x+s*.005,y+.020,z+.025,.064],[x+s*.020,y+.062,z+.025,0]],[Z,0x1d1a52,PW,PW,PW]);claws(o,x+s*.040,y-.004,z+.060,s*.052,0,.030);return blank(o)};
  const w={};w.faces=faces;w.head=group(0,.560,.01,...faces,M(blank(join(hair,orn))));w.flaps=SD.map(s=>group(s*.150,.560,-.02,M(blank(flap(s)))));w.shut=[group(0,0,0,M(blank(backC)),M(clutch)),...w.flaps];w.open=group(0,.540,-.02,group(0,-.540,.02,M(blank(cape)),M(stars),...SD.map(s=>M(arm(s)))));w.open.visible=false;w.o=0;w.up=group(0,0,0,M(inn),w.head,w.open,...w.shut);
  w.pool=group(0,0,0,M(blank(clay().loft(13,[{y:.010,r:.60,k:(a,i)=>(i%2?1.08:.92)+Math.sin(a*2+.5)*.08,c:NM},{y:.016,r:0,c:Z}]))));w.legs=SD.map(s=>group(s*.105,.10,.10,M(blank(clay().loft(6,[{y:-.10,r:0,z:.05,c:N},{y:-.10,r:.080,rz:.115,z:.05,c:NL},{y:-.035,r:.082,rz:.105,z:.045,c:NL},{y:.05,r:.055,c:N}])))));w.all=[w.up,...w.legs,w.pool];w.spot=[.40,.40];return w};

/* which face shows, and eyes that stay bright when beaten */
const mood=(w,q)=>{swapFace(w,q.stun?3:q.wind||q.hit||q.dash||q.run?2:(q.t*.37+q.seed)%1<.035?1:0);w.lit=q.stun?.36:0};
ACT.fire=(w,q)=>{mood(w,q);const{t,k,ph,wind,dash,hit,stun,seed,e}=q,a=t*1.9+seed,s0=Math.sin(ph)*k;lean(w.up,hit||dash?.32:wind?-.16:stun?.10:.03*k,stun?.08:Math.sin(a)*.03,e);w.up.position.y+=((stun?-.10:wind?-.03:-Math.abs(Math.sin(a))*.012)-w.up.position.y)*e;lean(w.head,stun?-.46:wind?-.24:-.13+Math.sin(a*.8)*.03,stun?.12:Math.sin(a*.6)*.05,e);w.legs.forEach((l,i)=>lean(l,stun?-1.35:(i?1:-1)*s0*.8,0,e));
    const y=(stun?.60:(wind?1.34:hit?1.5:1)*(1+(w.rage||0)*.30))*(1+Math.sin(t*11)*.035+Math.sin(t*17)*.03),x=stun?.80:wind||hit?1.10:1;w.fl.scale.y+=(y-w.fl.scale.y)*e;w.fl.scale.x+=(x-w.fl.scale.x)*e;w.fl.scale.z=w.fl.scale.x;w.fl.rotation.z=Math.sin(t*3.1+seed)*.05;w.arms.forEach((r,i)=>{const s=i?1:-1;lean(r,hit?-1.2:wind?-.4:0,wind?s*(1.75+Math.sin(t*18+i)*.07):stun?-s*.15:s*(.05+Math.sin(a+i)*.08),e)});lean(w.tail,stun?-.5:Math.sin(a)*.10,Math.sin(a*1.3)*.22,e)};
ACT.dark=(w,q)=>{mood(w,q);const{t,k,ph,wind,dash,hit,stun,seed,e}=q,a=t*1.2+seed,s0=Math.sin(ph)*k,at=wind||hit;lean(w.up,hit||dash?.26:wind?-.10:stun?.08:.02*k,stun?.06:Math.sin(a)*.03,e);w.up.position.y+=((stun?-.07:0)-w.up.position.y)*e;lean(w.head,stun?-.44:wind||hit?-.38:-.13+Math.sin(a*.8)*.04,stun?.10:Math.sin(a*.6)*.07,e);w.legs.forEach((l,i)=>lean(l,stun?-1.2:(i?1:-1)*s0*.8,0,e));
    w.o+=((at?1:0)-w.o)*Math.min(1,e*1.3);const o=w.o,on=o>.22;w.open.visible=on;w.shut.forEach(r=>r.visible=!on);w.open.scale.set(.40+.60*o+Math.sin(t*13)*.012*o,.50+.50*o+Math.sin(t*13+1.2)*.015*o,1);lean(w.open,Math.sin(t*2.1)*.04,Math.sin(t*1.7)*.03,e);
    const p=at?1.30:stun?.86:1+Math.sin(a)*.03;w.pool.scale.x+=(p-w.pool.scale.x)*e;w.pool.scale.z=w.pool.scale.x};
/* BEARS. Woken up far too early, and it wants a word with whoever did it */
DEMON.brute=(M,S)=>{const RU=0xa8492c,RL=0xd17c46,RD=0x742c24,BR=0x3c2229,BL=0x5a3632,CR=0xf8e4bf,CD=0xdba577,FA=0x2d191e,MU=0xc08a66,INK=0x150a0f;
  const HR=[{y:0,r:.24,rz:.24,z:.22},{y:.10,r:.44,rz:.40,z:.15},{y:.28,r:.54,rz:.48,z:.07},{y:.50,r:.53,rz:.48,z:.01},{y:.64,r:.42,rz:.40,z:-.02}];
  S(0xffd09a,[.18,.09,.10,.96],(p,l)=>{cells(p,l,.94,.78,0,m=>{p.fillStyle=css(FA);p.fillRect(-160,-250,320,280);
      p.fillStyle=css(MU);p.beginPath();p.ellipse(0,m===2?-34:-36,m===2?56:52,m===2?46:38,0,0,TAU);p.fill();
      const o={iris:0xffc53f,deep:0xd8741c,ink:INK,white:0xfff4dc,rx:.56,ry:.88,pup:[.17,.30],line:.13,wing:.16};
      for(const s of SD){const x=s*58,y=-98,a=35,b=28;if(m===1)shutP(p,x,y,a,b,s,0xe0a45a);else if(m===3){eyeP(p,l,x,y,a,b,s,{...o,pup:[.24,.36],inn:.10,out:.44,look:[0,.05]});dropP(p,x+s*27,y+34,4.6)}else eyeP(p,l,x,y,a,b,s,m===2?{...o,inn:.54,out:.06,arch:.0,rx:.44,ry:.70}:{...o,inn:.46,out:.34,arch:.02,low:.05})}
      if(m===2){p.fillStyle=css(INK);p.beginPath();p.moveTo(-40,-42);p.quadraticCurveTo(0,-34,40,-42);p.quadraticCurveTo(34,4,0,5);p.quadraticCurveTo(-34,4,-40,-42);p.fill();p.fillStyle=css(0xc23a4e);p.beginPath();p.ellipse(0,-7,20,10,0,0,TAU);p.fill();for(const s of SD){fangP(p,s*27,-41,7,17,CR);fangP(p,s*17,1,5,-14,CR)}}
      else if(m===3)lineP(p,[[-13,-16],[0,-24],[13,-16]],3.2,INK);else{lineP(p,[[-26,-17],[0,-26],[26,-17]],3.4,INK);for(const s of SD)fangP(p,s*15,-20.5,4.6,-11,CR)}});
    /* the coat over its shoulders, with a pale moon on the chest */
    p.fillStyle=css(RU);p.fillRect(0,103,512,52);p.fillStyle=fade(p,0,124,0,154,[0,RD,0],[1,RD,.9]);p.fillRect(0,120,512,35);swash(p,[[206,113],[226,128],[256,135],[286,128],[306,113]],t=>1.5+7.5*Math.sin(t*Math.PI),css(CR))});
  const{faces}=headOf(M,HR,16,4,12,.78,0,.94,FA);
  const fur=(x,y)=>mixc(mixc(RD,RU,smooth(-.10,.26,y)),RL,smooth(.40,.80,y));
  const hair=hood([0,.865,-.05],[[0,[[.33,.800],[.560,.620],[.590,.485]]],[13,[[.33,.800],[.562,.615],[.600,.395]]],[27,[[.33,.800],[.565,.605],[.602,.470]]],[42,[[.33,.800],[.570,.595],[.622,.335]]],[56,[[.33,.800],[.575,.580],[.640,.330],[.610,.060]]],[73,[[.33,.800],[.580,.570],[.850,.360],[.640,.020]]],[94,[[.33,.800],[.580,.560],[.665,.300],[.660,-.02]]],[128,[[.33,.800],[.572,.550],[.655,.270],[.660,-.04]]],[180,[[.33,.800],[.565,.540],[.650,.250],[.660,-.05]]]],RU,{sz:.93,cz:-.02,tint:fur});
  const ear=clay();for(const s of SD)ear.loft(5,[{y:.640,r:.13,rz:.075,x:s*.400,z:-.05,c:RU},{y:.800,r:.175,rz:.080,x:s*.455,z:-.055,c:RU},{y:.930,r:.115,rz:.060,x:s*.480,z:-.06,c:RL},{y:.965,r:0,x:s*.485,z:-.06,c:RL}]).face([[s*.455-s*.105,.735,.032],[s*.455-s*.110,.830,.026],[s*.470,.905,.008],[s*.455+s*.115,.835,.026],[s*.455+s*.100,.740,.032]].slice()[s>0?'reverse':'slice'](),0x7c2f3a);
  const horn=clay();for(const s of SD)horn.tube(4,[[s*.185,.740,.24,.070],[s*.225,.870,.27,.052],[s*.205,.985,.24,0]],[CD,CR,CR]);
  const nose=clay().loft(5,[{y:.195,r:0,z:.600,c:INK},{y:.245,r:.088,rz:.050,z:.585,c:INK},{y:.300,r:.055,rz:.050,z:.545,c:0x3a2228}]);
  const collar=clay().loft(12,[{y:.640,r:.820,rz:.765,k:(a,i)=>i%2?[.97,.08]:[1.05,-.14],v:153/512},{y:.860,r:.720,rz:.680,v:128/512},{y:1.060,r:.470,rz:.450,z:.02,v:106/512}],{wrap:true,turn:Math.PI});
  const bod=blank(clay().loft(10,[{y:.060,r:.660,rz:.600,k:(a,i)=>i%2?[1.04,-.05]:[.88,.08],c:BR},{y:.380,r:.790,rz:.725,c:BR},{y:.760,r:.700,rz:.650,c:BL}]));
  const arm=s=>{const o=clay().tube(6,[[s*.02,-.02,0,.110],[s*.200,-.240,.020,.275],[s*.170,-.420,.200,.280],[s*.010,-.470,.470,.245],[-s*.070,-.460,.650,0]],[RU,BL,BR,BR,BR],{up:[0,0,1]});for(const k of[-1,0,1])o.tube(4,[[-s*.005+k*.125,-.450,.560,.074],[-s*.130+k*.130,-.520,.860+(k?0:.03),0]],[CD,CR]);return blank(o)};
  const cap=s=>blank(clay().loft(6,[{y:-.150,r:.375,rz:.365,x:s*.170,z:.02,k:(a,i)=>i%2?[1.05,-.13]:[.98,.05],c:RD},{y:.090,r:.260,rz:.270,x:s*.070,c:RU},{y:.180,r:0,x:s*.01,c:RU}]));
  const leg=s=>{const o=clay().loft(5,[{y:-.200,r:.225,rz:.270,z:.080,c:BR},{y:-.080,r:.235,rz:.270,z:.060,c:BL},{y:.080,r:.170,c:BR}]);for(const k of[-1,0,1])o.tube(3,[[k*.115,-.130,.300,.050],[k*.130,-.195,.430,0]],[CD,CR]);return blank(o)};
  const w={};w.faces=faces;w.head=group(0,.930,.05,...faces,M(blank(join(hair,ear,horn,nose))));w.arms=SD.map(s=>group(s*.660,1.060,.040,M(arm(s)),M(cap(s))));w.tail=group(0,.420,-.700,M(blank(clay().loft(5,[{y:-.13,r:0,z:-.02,c:RD},{y:0,r:.150,z:-.05,c:RU},{y:.130,r:0,z:-.03,c:RL}]))));
  w.up=group(0,0,0,M(bod),M(collar),w.head,...w.arms,w.tail);w.legs=SD.map(s=>group(s*.330,.200,.130,M(leg(s))));w.all=[w.up,...w.legs];w.spot=[1.0,.92];return w};
ACT.brute=(w,q)=>{mood(w,q);const{t,k,ph,wind,dash,hit,stun,seed,e}=q,a=t*1.05+seed,s0=Math.sin(ph)*k,c0=Math.cos(ph)*k;
  /* about to charge: down on its paws, eyes on you, one paw scraping. Charging: all four, front and back in turn */
  if(q.low||q.run){const g=t*17,s=Math.sin(g),scrape=Math.max(0,Math.sin(t*10));
    lean(w.up,q.run?.52+s*.15:.40,q.run?0:Math.sin(t*10)*.03,e);w.up.position.y+=((q.run?-.10-.05*Math.abs(s):-.16)-w.up.position.y)*e;lean(w.head,q.run?-.50-s*.13:-.46,0,e);
    w.arms.forEach((r,i)=>{const o=i?1:-1;lean(r,q.run?-.80+Math.sin(g+.9+i*.5)*.95:i?-.55:-.95+scrape*.85,q.run?o*.05:o*.10,e)});w.legs.forEach((l,i)=>lean(l,q.run?Math.sin(g+3.3+i*.5)*.85:(i?.25:-.15),0,e));lean(w.tail,0,s*.2,e);return}
  lean(w.up,stun?.10:hit?.30:dash?.42:wind?-.20:.03+Math.abs(s0)*.05,stun?.05:s0*.09+Math.sin(a)*.012,e);w.up.position.y+=((stun?-.10:hit?-.08:wind?-.02:-Math.abs(Math.sin(a))*.014)-w.up.position.y)*e;
  lean(w.head,stun?-.34:wind?-.30:hit?-.36:dash?-.40:-.12+Math.sin(a*.8)*.03,stun?.12:-s0*.06+Math.sin(a*.6)*.03,e);w.legs.forEach((l,i)=>lean(l,stun?-1.0:(i?1:-1)*s0*.55,stun?(i?.20:-.20):0,e));
  w.arms.forEach((r,i)=>{const o=i?1:-1;lean(r,stun?.20:hit?.15:dash?-1.15:wind?-2.35:-o*c0*.40+Math.sin(a+i)*.04,stun?o*.16:wind?-o*.18+Math.sin(t*20+i)*.03:hit?-o*.06:o*(.03+.03*Math.sin(a*1.1)),e)});lean(w.tail,0,Math.sin(t*(q.calm?1.6:5))*.18,e)};

/* the same sheet seen from behind: every triangle again, turned over and a finger's width back */
const flip=cols=>cols.slice().reverse().map(q=>q.map(([x,...r])=>[-x,...r]));
const bothSides=(o,d=.022)=>{const b=o.g.length;for(let i=0;i<b;i++){o.p.push(o.p[i*3],o.p[i*3+1],o.p[i*3+2]-d);o.n.push(-o.n[i*3],-o.n[i*3+1],-o.n[i*3+2]);for(const[k,z]of[['t',3],['g',1],['u',2],['s',1]])for(let j=0;j<z;j++)o[k].push(o[k][i*z+j])}const L=o.ix.length;for(let i=0;i<L;i+=3)o.ix.push(o.ix[i]+b,o.ix[i+2]+b,o.ix[i+1]+b);return o};
/* DEATH: the death's-head moth. It stands there wrapped in its own wings like a robe, in no hurry at all. When they open, there is a skull on them, front and back */
DEMON.boss=(M,S)=>{const PL=0x6d3260,PH=0x9a5485,PD=0x35173a,PK=0x220f2a,BO=0xf6ead4,BS=0xcdb0a2,NV=0x1a0d24,NL=0x46295a,LV=0xa56bff,LI=0xe3c8ff,LD=0x6a35c9,FUR=0xd3b8ee,FS=0x7d58ac,VE=0x431f4b,VH=0x8a4d84;
  const HR=[{y:0,r:.105,rz:.130,z:.140},{y:.085,r:.300,rz:.295,z:.100},{y:.240,r:.455,rz:.420,z:.048},{y:.440,r:.480,rz:.438,z:.010},{y:.625,r:.345,rz:.330,z:-.02},{y:.712,r:0,z:-.03}];
  const WX=2.15,WT=3.12,WH=3.10,wu=(x,y)=>[(WT-y)/WH*300+1,105+x/WX*143];
  S(0xe6c9ff,[.60,.40,.92,.95],(p,l)=>{cells(p,l,.98,.71,0,m=>{p.fillStyle=css(BO);p.fillRect(-180,-240,360,270);p.fillStyle=fade(p,0,-176,0,-120,[0,0xb78fa6,.9],[1,0xb78fa6,0]);p.fillRect(-180,-240,360,130);p.fillStyle=fade(p,0,-40,0,4,[0,BS,0],[1,BS,.7]);p.fillRect(-180,-40,360,60);
      const o={iris:0xc79dff,deep:LD,ink:NV,white:0x2a1238,rx:.64,ry:.92,pup:[.13,.40],line:.12,wing:.30};
      for(const s of SD){const x=s*68,y=-82,a=43,b=37;
        /* the hollows: a dark stain around each eye that runs to a point below */
        p.fillStyle=css(0x34163e);p.beginPath();p.moveTo(x-s*48,y-14);p.quadraticCurveTo(x-s*24,y-54,x+s*22,y-49);p.quadraticCurveTo(x+s*66,y-40,x+s*58,y+4);p.quadraticCurveTo(x+s*46,y+40,x+s*2,y+66);p.quadraticCurveTo(x-s*40,y+36,x-s*48,y-14);p.fill();
        if(m===1)shutP(p,x,y,a,b,s,LV);else if(m===3)eyeP(p,l,x,y,a,b,s,{...o,pup:[.24,.42],inn:.06,out:.46,look:[0,.05]});else eyeP(p,l,x,y,a,b,s,m===2?{...o,inn:.52,out:.04,rx:.50,pup:[.09,.50]}:{...o,inn:.36,out:.24})}
      p.fillStyle=css(0x34163e);for(const s of SD){p.beginPath();p.moveTo(s*2,-48);p.quadraticCurveTo(s*12,-39,s*9,-31);p.quadraticCurveTo(s*4,-29,s*2,-36);p.fill()}
      if(m===2){p.fillStyle=css(NV);p.beginPath();p.moveTo(-28,-21);p.quadraticCurveTo(0,-15,28,-21);p.quadraticCurveTo(16,5,0,5);p.quadraticCurveTo(-16,5,-28,-21);p.fill();for(const s of SD){fangP(p,s*18,-19,4.4,12);fangP(p,s*7,-17.5,3,6)}}
      else{lineP(p,m===3?[[-13,-11],[0,-16],[13,-11]]:[[-19,-17],[0,-12],[19,-19]],2.1,NV);if(m<3)for(const s of SD)fangP(p,s*10,-14.4,2.8,7.5,0xffffff)}});
    /* the open wing, right half: 100 units to the metre, from the middle outward and down from the top */
    for(const q of[p,l]){q.save();q.beginPath();q.rect(0,103,302,147);q.clip();q.transform(0,.6651,.9677,0,1,105)}
    p.fillStyle=css(PL);p.fillRect(-5,-5,230,325);p.fillStyle=fade(p,0,0,215,0,[0,PK,.0],[.62,PK,0],[1,PK,1]);p.fillRect(-5,-5,230,325);p.fillStyle=fade(p,0,215,0,310,[0,PK,0],[1,PK,.75]);p.fillRect(-5,-5,230,325);
    /* veins toward the edge */
    for(const[a,b,c,d]of[[150,40,214,18],[168,70,216,62],[160,108,212,104],[136,150,186,150],[118,214,150,236],[112,240,130,276]])swash(p,[[a,b],[(a+c)/2,(b+d)/2-3],[c,d]],t=>2.6-2*t,css(PH,.8));
    const bone=q=>{q.beginPath();q.moveTo(-4,146);q.bezierCurveTo(26,122,70,84,118,54);q.bezierCurveTo(150,34,184,34,190,64);q.bezierCurveTo(194,104,162,144,132,166);q.bezierCurveTo(116,178,124,196,118,214);q.quadraticCurveTo(113,232,103,234);for(let i=4;i>=0;i--){const x=i*21-4,h=[48,46,41,33,23][i];q.lineTo(x+17.5,236);q.lineTo(x+17,232+h);q.quadraticCurveTo(x+9,240+h,x+1.5,232+h);q.lineTo(x+1,236)}q.lineTo(-4,236);q.closePath()};
    p.fillStyle=css(BO);bone(p);p.fill();p.save();bone(p);p.clip();p.lineWidth=18;p.strokeStyle=css(BS,.72);bone(p);p.stroke();p.restore();
    p.fillStyle=css(NV);p.beginPath();p.ellipse(106,122,49,41,-.46,0,TAU);p.fill();
    p.beginPath();p.moveTo(44,196);p.quadraticCurveTo(80,203,114,190);p.quadraticCurveTo(106,214,80,219);p.quadraticCurveTo(56,217,44,196);p.fill();
    l.fillStyle=css(LD,.55);l.beginPath();l.ellipse(101,126,33,33,0,0,TAU);l.fill();l.fillStyle=fade(l,0,102,0,150,[0,LV,1],[.6,0xc79dff,1],[1,LI,1]);l.beginPath();l.ellipse(101,126,23.5,23.5,0,0,TAU);l.fill();l.fillStyle=css(NV);l.beginPath();l.ellipse(101,126,5.6,17,0,0,TAU);l.fill();l.fillStyle='#fff';l.beginPath();l.ellipse(92,115,4.6,4.6,0,0,TAU);l.fill();
    for(const q of[p,l])q.restore();
    /* the robe, one half: from the slit in front around to the back */
    p.save();p.beginPath();p.rect(303,103,111,147);p.clip();p.fillStyle=fade(p,0,103,0,250,[0,PH,1],[.14,PL,1],[.52,PD,1],[.80,PL,1],[1,PH,1]);p.fillRect(303,103,111,147);
    for(let i=0;i<6;i++)swash(p,[[316+i*17,214-(i%2)*8],[318+i*17.5,232],[317+i*18,250]],t=>.3+1.1*t,css(0xb5709d,.8));
    p.fillStyle=css(BO);p.beginPath();p.moveTo(303,103);p.lineTo(305.600,103);p.quadraticCurveTo(306.4,190,309.5,250);p.lineTo(303,250);p.fill();p.restore();
    /* the body: ribs, or the stripes of a moth */
    p.fillStyle=css(NV);p.fillRect(416,103,88,147);for(let i=0;i<6;i++){const y=128+i*19;p.fillStyle=css(BO);p.beginPath();p.moveTo(416,y-5);p.quadraticCurveTo(460,y+7-i*.6,504,y-5);p.lineTo(504,y+2-i*.5);p.quadraticCurveTo(460,y+17-i*1.4,416,y+2-i*.5);p.fill()}});
  const{faces}=headOf(M,HR,16,4,12,.71,0,.98,VE);
  /* a velvet hood that comes to a point over the brow */
  const hair=hood([0,.865,-.05],[[0,[[.31,.805],[.500,.640],[.524,.420]]],[20,[[.31,.805],[.507,.645],[.535,.510]]],[40,[[.31,.805],[.517,.640],[.555,.460]]],[56,[[.31,.805],[.527,.630],[.582,.400],[.572,.285]]],[70,[[.31,.805],[.537,.620],[.615,.380],[.660,.130],[.575,-.150,-12]]],[90,[[.31,.805],[.537,.620],[.612,.360],[.645,.120],[.630,-.030]]],[120,[[.31,.805],[.532,.620],[.600,.350],[.622,.090],[.590,-.130]]],[152,[[.31,.805],[.527,.620],[.588,.350],[.605,.090],[.575,-.020]]],[180,[[.31,.805],[.527,.620],[.583,.350],[.600,.080],[.570,-.120]]]],VE,{cz:-.02,tint:(x,y)=>mixc(mixc(VH,VE,smooth(-.16,.22,y)),VH,smooth(.52,.88,y)*.85)});
  /* two feathery feelers, swept back like horns: smooth in front, notched behind */
  const feel=s=>{const n=7,at=t=>[s*(.16+1.02*Math.pow(t,.80)),.680+1.08*t-.46*t*t*t,.13-.62*t*t],o=clay(),P=[...Array(n+1)].map((_,i)=>{const t=i/n,a=at(t),b=at(Math.min(1,t+.02)),c=at(Math.max(0,t-.02)),dx=b[0]-c[0],dy=b[1]-c[1],L=Math.hypot(dx,dy),nx=-dy/L*s,ny=dx/L*s,w=Math.sin(Math.PI*Math.pow(t,.70))*.125+.020;return{a,f:[a[0]+nx*w,a[1]+ny*w,a[2]+.01],b:[a[0]-nx*w*1.6+dx/L*.12,a[1]-ny*w*1.6+dy/L*.12,a[2]-.03],n:[a[0]-nx*w*.55,a[1]-ny*w*.55,a[2]-.01]}});
    const F=(q,c)=>{const g=s<0?q:[...q].reverse(),h=s<0?c:[...c].reverse();o.face(g,h).face([...g].reverse().map(([x,y,z])=>[x,y,z-.014]),[...h].reverse())};
    for(let i=0;i<n;i++){const A=P[i],B=P[i+1];F([A.a,A.f,B.f,B.a],[0x5a3aa0,LV,LV,0x5a3aa0].map(hex));F([A.n,A.a,B.a],[0x7a50c8,0x5a3aa0,0x5a3aa0].map(hex));F([A.n,B.a,A.b],[0x7a50c8,0x5a3aa0,LI].map(hex))}return o};
  const ruff=clay().loft(12,[{y:1.660,r:.690,rz:.620,k:(a,i)=>i%2?[1.12,-.13]:[.82,.06],c:FS},{y:1.900,r:.560,rz:.500,k:(a,i)=>i%2?[.94,.0]:[1.05,.03],c:FUR},{y:2.030,r:.210,c:BS}],{turn:Math.PI/12});
  /* wings shut: a robe with a slit down the front */
  const A=[9,24,44,68,96,124,152,180],R=(a,i)=>{const t=a*Math.PI/180,Sn=Math.sin(t),C=Math.cos(t);return[[.330,1.90],[.560,1.68],[.530,1.14],[.670,.54],[i<1?.940:i%2?.840:.990,i<1?.02:i%2?.26:.02]].map(([r,y],j)=>[Sn*r,y,C*r*.90-.02-(j===4&&a>90?.14:0),303.4+110*(a-9)/171,103+(1.90-y)/1.90*146,0])},half=A.map(R),robe=quilt([...half,...half.slice(0,7).reverse().map(c=>c.map(([x,...q])=>[-x,...q]))],0xffffff,0);
  const inner=clay().loft(9,[{y:.130,r:0,z:.05,v:249/512},{y:.330,r:.150,z:.03,v:234/512},{y:.720,r:.275,v:196/512},{y:1.140,r:.150,v:152/512},{y:1.420,r:.215,rz:.180,v:120/512},{y:1.980,r:.120,v:104/512}],{wrap:true,turn:Math.PI});for(let i=0;i<inner.g.length;i++)inner.u[i*2]=(417+inner.u[i*2]*86)/512;
  /* wings open: the front pair carries the skull, the back pair its teeth */
  const Wg=(s,q,z0,rows)=>{const cols=q.map(([x,t,b])=>[...Array(rows)].map((_,j)=>{const v=j/(rows-1),y=lerp(t,b,v);return[x,y,z0-.20*x+.08*Math.sin(Math.PI*v)*Math.min(1,x),...wu(x,y),0]}));return bothSides(quilt(s>0?cols:flip(cols),0xffffff,0))};
  const fore=[[.10,1.86,1.22],[.46,2.26,1.10],[.92,2.68,1.08],[1.40,2.98,1.22],[1.82,3.10,1.58],[2.13,2.90,2.24]],hind=[[.08,1.38,.82],[.42,1.36,.30],[.80,1.30,.10],[1.18,1.22,.20],[1.52,1.04,.56]];
  const w={};w.faces=faces;w.feel=SD.map(s=>group(0,0,0,M(blank(feel(s)))));w.head=group(0,1.960,.02,...faces,M(blank(hair)),...w.feel);w.shut=[M(robe)];
  w.wings=SD.map(s=>group(0,0,-.12,M(Wg(s,fore,0,4)),M(Wg(s,hind,-.05,3))));w.open=group(0,1.60,0,group(0,-1.60,0,...w.wings));w.open.visible=false;w.o=0;
  const arm=s=>{const o=limbOf(5,[[0,0,0,.080],[s*.270,-.170,.120,.058],[s*.520,-.060,.330,.064]],[NL,NV,NV]);for(const k of[-1,0,1])o.tube(3,[[s*.505,-.060+k*.040,.330,.048],[s*(.640+(k?0:.04)),.090+k*.085,.450,.034],[s*(.640+(k?0:.03)),.260+k*.090,.470,0]],[BO,BO,BS]);return o};
  w.arms=SD.map(s=>group(s*.200,1.640,.060,M(blank(arm(s)))));w.arms.forEach(r=>r.visible=false);
  w.up=group(0,0,0,M(inner),M(blank(ruff)),w.head,w.open,...w.shut,...w.arms);const size=group(0,0,0,w.up);size.scale.setScalar(.724);w.all=[size];w.spot=[.75,.71];return w};
ACT.boss=(w,q)=>{mood(w,q);const{t,k,ph,wind,dash,hit,stun,seed,e}=q,a=t*.9+seed,at=wind||hit||dash;lean(w.up,hit?.20:dash?.34:wind?-.10:stun?.12:k*.06,stun?.07:Math.sin(a)*.014,e);w.up.position.y+=((stun?-.20:at?.22+Math.sin(t*7)*.03:-Math.abs(Math.sin(a))*.016)-w.up.position.y)*Math.min(1,e*.8);lean(w.head,stun?-.36:at?-.28:-.22+Math.sin(a*.8)*.03,stun?.14:Math.sin(a*.6)*.05,e);
  w.feel.forEach((r,i)=>{const s=i?1:-1;lean(r,stun?-.35:wind?.12:-.05+Math.sin(a*1.3+i)*.03,stun?-s*.34:wind?s*.10:s*Math.sin(a*1.1)*.03,e)});
  w.o+=((at?1:0)-w.o)*Math.min(1,e*1.2);const o=w.o,on=o>.20;w.open.visible=on;w.shut.forEach(r=>r.visible=!on);w.arms.forEach((r,i)=>{r.visible=on;const s=i?1:-1;lean(r,hit?-.6:-.1,s*(.10+Math.sin(t*9+i)*.03),e)});w.open.scale.set(.30+.70*o,.72+.28*o,1);
  /* a slow beat, and one hard one as the blow lands */
  const beat=hit?.55:dash?-.55:-.08+Math.sin(t*(wind?6:4))*.10;w.beat=(w.beat||0)+(beat-(w.beat||0))*e;w.wings.forEach((r,i)=>{const s=i?1:-1;r.rotation.y=-s*(w.beat-(1-o)*1.0)})};

/* ---- the people of the village. Same head, eyes and paint as the witch, but round where she and the devils have points ---- */
