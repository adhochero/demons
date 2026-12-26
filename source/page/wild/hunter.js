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
