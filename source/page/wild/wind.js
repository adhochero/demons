/* ---------- what the wind and the water move ---------- */
/* s says how far a corner goes, in metres. Below 0 it isn't the wind: a flame if it glows, otherwise foam, and -.25 is water that runs (see PACK in the paint) */
const moves=(o,f)=>{for(let i=0;i<o.s.length;i++){const c=o.t[i*3]*255+.5<<16|o.t[i*3+1]*255+.5<<8|o.t[i*3+2]*255+.5,w=f(o.p[i*3],o.p[i*3+1],o.p[i*3+2],c,o.g[i],i);if(w!==undefined)o.s[i]=w}return o};
const RUNS=-.25,WIND={
  fountain:B=>moves(B.o,(x,y,z,c,g)=>c===0xe8f8f6?(y>.6?-.05:-.02):g>.2&&g<.4||[0x8cc4cc,0xa9d8da,0xa3d4d8,0xc4e8e8].includes(c)?RUNS:undefined),
  tent:B=>moves(B.o,(x,y,z,c)=>c===0xffc566&&x>.1?.16:undefined),
  oldarch:B=>moves(B.o,(x,y,z,c)=>z>.46&&(c===0x7c9a9e||c===0xe0d2b0)?.07*clamp((3-y)/1.8):undefined),
  boat:B=>moves(B.o,(x,y)=>.025+Math.max(0,y)*.06),
  stallA:B=>moves(B.o,(x,y,z)=>z>.97&&y<1.75?.04:undefined)};
WIND.stallB=WIND.stallA;
moves(M_.lily,()=>.05);moves(M_.raft,(x,y)=>.03+y*.02);
moves(M_.scarecrow,(x,y,z,c)=>Math.abs(x)>.6?.05:y<.8&&c===0x7d4a5c?.035:undefined);
moves(M_.candle,(x,y,z,c,g)=>g>.9?(y>.25?-.022:y>.2?-.006:undefined):undefined);
moves(M_.fall,(x,y,z,c,g,i)=>i<108?RUNS:-.10);
/* a fire of its own for the travelling show. It used to be a very big candle */
M_.campfire=(()=>{const o=clay();for(let i=0;i<5;i++){const a=i/5*TAU+.3;pole(o,[Math.sin(a)*.50,.06,Math.cos(a)*.50],[Math.sin(a+2.6)*.15,.20,Math.cos(a+2.6)*.15],.075,.07,6,0x6b4636,0xe2b684)}
  for(let i=0;i<8;i++){const a=i*2.4,d=i?.10+.13*(i%3)/2:0,h=i?.34+.11*((i*5)%4):.86,r=i?.085:.13,x=Math.sin(a)*d,z=Math.cos(a)*d,n=o.s.length;o.loft(5,[{y:.06,r:r*.8,x,z,c:0xf2541a,g:1},{y:.10+h*.36,r:r*1.1,x,z,c:0xff7d22},{y:.10+h*.72,r:r*.55,x:x*.8+.02,z:z*.8,c:0xffa030},{y:.10+h,r:0,x:x*.7,z:z*.7,c:0xffc650}]);
    for(let j=n;j<o.s.length;j++){const y=o.p[j*3+1];o.s[j]=y>.09+h*.9?-.11:y>.09+h*.6?-.055:y>.2?-.018:0}}return o})();
