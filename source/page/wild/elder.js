    /* THE OLD WITCH. Forty years in the coven, and now she wants to see something else than fog. She wears its colors too, but hers have been out in the rain a lot longer */
    elder(S){const C={d:0x7a6590,dD:0x4e3f66,dL:0x9784a6,sh:0xa24f64,shD:0x6c304b,shL:0xbb6d7b,hat:0x75628f,hatD:0x4c3d66,hatL:0x9280aa,tip:0xc4b3da,trim:0xdca557,trimD:0xa36c36,hair:0xf3eff0,hairD:0xb3a6bd,sk:0xe6ab82,belt:0x5c3a30,beltL:0x8a5a42,wood:0x8a5f48,woodD:0x54382f},
      H=skull({w:1.05,h:.93,jaw:1.02,cheek:1.12,top:1});
      S({H,W:.72,face:{...E0,skin:C.sk,dark:0xb9684a,blush:0xe2604a,red:.50,cheek:[20,35,14.5],shade:[124,90,.62],iris:0xd3c2f7,deep:0x5b4694,eye:{x:39,y:63,a:20.5,b:19.5,lid:{inn:.09,out:.40,arch:.24,wing:.18,line:.13}},brow:{y:7.5,len:27,w:4.2,tilt:4.0,bow:5.8,c:0xf3eff0},nose:0,mouth:{y:19.5,w:11.5,draw:(p,y,w,ink)=>lineP(p,[[-12,y-2.5],[-5.5,y+3.4],[3.5,y+3.4],[12.5,y-4.5]],2.4,ink)},
        under:p=>{/* forty years of laughing about things */for(const s of SD){lineP(p,[[s*62,-71],[s*70,-75.5]],1.3,0xb9684a);lineP(p,[[s*63.5,-65],[s*72,-66]],1.3,0xb9684a);lineP(p,[[s*62.5,-59],[s*70,-57]],1.2,0xb9684a);lineP(p,[[s*19,-36],[s*22.5,-28],[s*20.5,-20]],1.3,0xc4785a)}}}});
      const hem=(a,i)=>i%2?[1.045,-.034]:[.975,.024],rag=(a,i)=>i%2?[1.07,-.066]:[.93,.036];
      const body=blank(clay().loft(10,[{y:.118,r:.398,rz:.378,k:hem,c:C.trimD},{y:.160,r:.394,rz:.374,k:hem,c:C.trim},{y:.160,r:.394,rz:.374,k:hem,cut:1,c:C.dD},{y:.30,r:.366,rz:.346,c:C.d},{y:.64,r:.272,rz:.252,z:.012,c:C.dL}]));
      /* the shawl comes together in front, under a moon */
      const shw=blank(clay().loft(10,[{y:.535,r:.408,rz:.388,z:.006,k:rag,c:C.trimD},{y:.566,r:.396,rz:.376,z:.006,k:rag,c:C.trim},{y:.566,r:.396,rz:.376,z:.006,k:rag,cut:1,c:C.shD},{y:.690,r:.326,rz:.300,z:.006,c:C.sh},{y:.800,r:.222,rz:.202,c:C.shL},{y:.872,r:.130,rz:.124,c:C.shD}]));
      const moon=clay();{const N=6,R=.062,P=surf(0,.742,.262,0,.72),o=[],n=[];for(let i=0;i<=N;i++){const a=-2.25+i/N*4.5;o.push([Math.cos(a+Math.PI)*R,Math.sin(a+Math.PI)*R]);n.push([Math.cos(a+Math.PI)*R*.80+.026,Math.sin(a+Math.PI)*R*.80])}for(let i=0;i<N;i++)moon.face([P(...o[i],.012),P(...o[i+1],.012),P(...n[i+1],.018),P(...n[i],.018)],i<N/2?0xffdf8e:0xf5b850)}
      /* everything an apothecary needs within reach */
      const bl=clay().loft(10,[{y:.414,r:.362,rz:.344,z:.010,c:0x3f2822},{y:.478,r:.350,rz:.332,z:.010,c:C.beltL}]);
      for(const[a,c,l,s]of[[.42,0xf2a53a,0xffe0a0,1],[.80,0x79c48c,0xc9f0cc,.88]]){const x=Math.sin(a)*.382,z=Math.cos(a)*.364+.010,y=.430;bl.loft(5,[{y:y-.178*s,r:.046*s,x,z,c:mixc(c,0x2a1830,.35)},{y:y-.128*s,r:.062*s,x,z,c,g:.18},{y:y-.074*s,r:.024*s,x,z,c:l},{y:y-.034*s,r:.030*s,x,z,c:0xc99a68},{y:y+.018*s,r:0,x,z,c:0xe2ba86}])}
      /* a bunch of herbs, upside down */
      for(let i=0;i<3;i++){const x=-.170,z=.334,u=(i-1)*.046;bl.tube(3,[[x+u*.25,.440,z,.014],[x+u*.8,.350,z+.014,.040],[x+u*1.5,.250-(i%2)*.030,z+.020,0]],[0x6f7741,0x8f9d55,0xb6c274])}
      /* her hair is parted in the middle and ends in one long braid over her shoulder, two strands that take turns */
      const hair=blank(comb(H,[[-108,.07,.022],[-84,.165,.032],[-52,.296,.038],[-18,.350,.030],[0,.392,.018],[18,.350,.030],[52,.296,.038],[84,.165,.032],[108,.07,.022]],C.hair,{top:.50,tint:y=>mixc(C.hair,C.hairD,smooth(.28,.42,y)*.75)}));
      const br=clay(),Q=[[-.262,.110,-.070],[-.312,.020,.010],[-.326,-.080,.110],[-.302,-.180,.205],[-.270,-.285,.275],[-.246,-.390,.316],[-.230,-.500,.338]],on=t=>{const k=Math.min(5.999,t*6),n=k|0,f=k-n;return Q[n].map((q,c)=>lerp(q,Q[n+1][c],f))};
      for(let i=0;i<8;i++){const[x,y,z]=on(i/7),q=i%2?1:-1,w=lerp(.084,.060,i/7);br.loft(5,[{y:y-w*1.05,r:0,x:x-q*.020,z,c:C.hairD},{y:y-w*.30,r:w*1.02,x:x+q*.006,z,c:mixc(C.hairD,C.hair,.55)},{y:y+w*.50,r:w*.84,x:x+q*.026,z,c:C.hair},{y:y+w*1.10,r:0,x:x+q*.028,z:z-.006,c:0xffffff}],{turn:i*.6})}
      br.loft(5,[{y:-.695,r:0,x:-.214,z:.352,c:C.hairD},{y:-.622,r:.046,x:-.222,z:.352,c:C.hair},{y:-.572,r:.034,x:-.226,z:.348,c:C.shD},{y:-.526,r:.042,x:-.228,z:.346,c:C.sh}]);
      /* a nose with character */
      const ns=blank(clay().loft(5,[{y:.104,r:0,z:.360,c:0xd9805e},{y:.132,r:.043,rz:.038,z:.350,c:0xe08a68},{y:.186,r:.036,rz:.036,z:.326,c:0xe89a76},{y:.262,r:0,z:.286,c:C.sk}]));
      /* the hat. It stood up straight once */
      const brim=a=>{const c=Math.cos(a),s=Math.sin(a),f=Math.max(0,c),b=Math.max(0,-c);return[lerp(1,.76,f)*(1+.04*b)+.018*Math.sin(a*5+.6),.150*Math.pow(f,1.3)-.150*s*s-.060*b+.026*Math.sin(a*3+1.4)]},half=a=>{const q=brim(a);return[lerp(1,q[0],.45),q[1]*.40]};
      const h0=clay().loft(14,[{y:-.066,r:.688,k:brim,c:C.trimD},{y:-.050,r:.672,k:brim,c:C.trim},{y:-.050,r:.672,k:brim,cut:1,c:C.hat},{y:.012,r:.490,k:half,c:C.hatL},{y:.075,r:.338,c:C.hatD}])
        .loft(8,[{y:.060,r:.356,c:C.hatD},{y:.215,r:.322,x:.008,c:C.hat},{y:.280,r:.274,x:.026,z:-.010,tz:.06,c:C.hatD},{y:.330,r:.300,x:.056,z:-.018,tz:.18,c:C.hatL},{y:.440,r:.190,x:.126,z:-.028,tz:.38,c:C.hatD},{y:.488,r:.198,x:.180,z:-.034,tz:.62,c:C.hatL},{y:.540,r:.124,x:.300,z:-.040,tz:1.06,c:C.hat},{y:.480,r:.074,x:.430,z:-.044,tz:1.95,c:C.hatL},{y:.268,r:0,x:.470,z:-.046,c:C.tip}])
        .loft(8,[{y:.050,r:.392,c:C.trimD},{y:.160,r:.362,c:C.trim}]);
      /* what grew on it, or was put there: a feather and three lantern flowers */
      {const a=-.62,R=.372,x=Math.sin(a)*R,z=Math.cos(a)*R;h0.tube(3,[[0,0,.012],[.02,.10,.046],[-.015,.24,.052],[-.075,.37,.036],[-.135,.455,0]].map(([u,v,w])=>[x-.030+u*1.1,.070+v,z-.060-v*.32,w]),[0xf6ead2,0xe9d3ac,0xa8765a,0xf1e0bd,0x7a4f40],{up:[0,.3,1]});
        for(const[u,v,r]of[[.055,.030,.054],[-.075,-.010,.050],[.000,-.055,.058]]){const X=x+u*Math.cos(a),Z=z-u*Math.sin(a)+.030,Y=.100+v;h0.loft(5,[{y:Y-r*1.25,r:0,x:X,z:Z,c:0xd9541e},{y:Y-r*.10,r:r*1.02,x:X,z:Z,c:0xf58a30},{y:Y+r*1.10,r:0,x:X,z:Z,c:0xffc566}],{turn:u*20})}}
      const hat=clay();hat.add(blank(h0),mat4(0,.345,-.018,0,1,-.22,-.03));
      const sk={skin:C.sk,c:C.d,cl:C.dL,r:.062,cuff:.104,hand:.054,end:C.trim};
      /* a stick that was a root before */
      const cane=clay().tube(4,[[.506,.015,.300,.020],[.492,.260,.296,.024],[.506,.460,.290,.021],[.490,.690,.280,.032],[.486,.800,.276,.054],[.462,.890,.270,0]],[C.woodD,C.wood,0xa87a5c,C.wood,C.wood,0xb98a68]);bead(cane,.486,.800,.322,.030,0xd3c2f7);
      const L=arm([[-.205,.775,0],[-.385,.560,.02],[-.330,.470,.215],[-.285,.460,.285]],sk),R=join(arm([[.205,.775,0],[.395,.640,.05],[.440,.660,.230],[.488,.700,.285]],sk),blank(cane));
      return{H,headY:.895,neck:0xb9795a,body:join(body,shw,blank(moon),blank(bl)),hat:join(hair,blank(br),hat,ns),back:C.hairD,arms:[L,R],sh:[.205,.775],sk,legs:feet(.140,.24,0x3b2a35,0x6b4a56,{s:1.02})}},
