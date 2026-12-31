/* ================= the instruments =================
   A few notes of each, the game plays the ones in between a little faster or slower. All of them small and soft: a music box, a harp, an ocarina, a clarinet, a squeezebox, plucked strings, and a hand on a drum */
const mid=m=>440*pow(2,(m-69)/12);
/* a real string: a pluck that runs round and round and loses a little every time. t60: how long until it's gone, bright: how hard it's plucked, pos: where */
function string(f,T,t60,bright,pos=.21){const N_=SR/f-.5,n0=floor(N_-.3),fr=N_-n0,ap=(1-fr)/(1+fr),x=buf(T),d=new Float32Array(n0+1),g=pow(.001,1/(f*t60));
  let e=noise(d.length/SR+.01).subarray(0,d.length).slice();for(let p=0;p<2;p++){let y=0;const a=1-exp(-TAU*bright/SR);for(let i=0;i<e.length;i++)e[i]=y+=a*(e[i]-y)}const q=max(1,round_(pos*n0)),c=e.slice();let m=0;for(let i=0;i<e.length;i++){c[i]=e[i]-e[(i-q+e.length)%e.length];m+=c[i]}m/=e.length;for(let i=0;i<e.length;i++)d[i]=c[i]-m;
  let i=0,z=0,ax=0,ay=0;for(let k=0;k<x.length;k++){const v=d[i],l=.5*(v+z);z=v;const y=ap*l+ax-ap*ay;ax=l;ay=y;x[k]=v;d[i]=y*g;if(++i>=n0)i=0}return x}
/* held notes: made of whole waves, so they can go round for as long as they have to. h: how strong each overtone is, a: how long it takes to come up, L: how long once round is */
function held(m,h,{a=.05,L=1.2,vib=0,vr=5,two=0,air=0,bend=0,slow=0,db=0}={}){const k=max(1,round_(mid(m)*L)),f=k/L,k2=two?max(k+1,round_(f*pow(2,two/1200)*L)):0,A=a*3.2,n0=round_(A*SR),n=n0+round_(L*SR),x=new Float32Array(n),V=max(1,round_(vr*L))/L;
  const n_=air?bp(noise(L),f*2.1,1.1,true):null,ph=h.map(()=>R()*TAU);
  for(let i=0;i<n;i++){const t=(i-n0)/SR,u=i/SR,up=smooth(u/a),q=t*f*TAU+(vib?vib*f/V*sin(t*V*TAU)*smooth((u-.02)/A):0)-(bend?bend*exp(-u/.03):0);let v=0;for(let j=0;j<h.length;j++)if(h[j]&&f*(j+1)<SR*.42){/* the high ones come later */const w=pow(up,1+j*slow);v+=h[j]*w*sin(q*(j+1)+(two?ph[j]:0));if(two)v+=h[j]*.8*w*sin(t*k2/L*TAU*(j+1)+ph[h.length-1-j])}
    if(air)v+=n_[((i-n0)%n_.length+n_.length)%n_.length]*air*(1+2.2*exp(-u/.05))*up;x[i]=v}
  for(let i=0;i<60;i++)x[i]*=i/60;MORE={a:n0,f};return x}
const I=(name,notes,f,o={})=>S('i.'+name,notes.length,-20,i=>f(notes[i],i),{...o,notes});
/* a comb of steel in a small box */
I('box',[60,65,70,75,80,85,90],m=>{const f=mid(m),d=lim(1.0*pow(440/f,.55),.35,1.3),x=ring(min(2.6,d*4.2),[[f,.62,d],[f*2.003,.07,d*.42],[f*3.01,.05,d*.20],[f*6.27,.085,.035],[f*1.003,.10,d*.8]]);const n=noise(.03);bp(n,2400,1);amp(n,t=>.10*ad(t,.0008,.003));add(x,n);return lp(ends(x,.0012),5200)},{b:.05});
I('harp',[40,45,50,55,60,65,70,75,80,85],m=>{const f=mid(m),t=lim(3.4*pow(220/f,.5),1.2,4.2),x=string(f,min(3.2,t*.9),t,2100,.24);pk(x,240,3,1);pk(x,620,2,1);return lp(ends(x,.002),4600)},{b:.15});
I('pizz',[43,48,53,58,63,68,73,78],m=>{const f=mid(m),x=string(f,.75,lim(.62*pow(220/f,.45),.30,.8),1500,.30);pk(x,300,6,1.1);pk(x,560,4,1.2);const n=noise(.03);bp(n,700,1);amp(n,t=>.16*ad(t,.001,.004));add(x,n);return lp(ends(x,.0018),3200)},{b:.06});
I('bass',[28,33,38,43,48],m=>{const f=mid(m),x=string(f,1.5,1.5,700,.34);pk(x,105,3,1);pk(x,330,5,1);ls(x,90,-2);const n=noise(.03);bp(n,520,1);amp(n,t=>.12*ad(t,.0015,.005));add(x,n);return lp(ends(x,.003),1700)},{b:.1});
I('clar',[50,55,60,65,70,75,80],m=>held(m,[1,.04,.42,.05,.20,.05,.105,.035,.05,.02,.028],{a:.055,vib:.0035,vr:5,air:.05,slow:.55}),{held:1,loop:1});
I('oca',[62,67,72,77,82],m=>held(m,[1,.085,.055,.012],{a:.045,vib:.006,vr:5.4,air:.16,bend:.9}),{held:1,loop:1});
I('acc',[48,53,58,63,68,73],m=>held(m,[1,.62,.42,.34,.20,.14,.11,.07,.05,.035],{a:.07,two:9,L:1.7,slow:.35,air:.015}),{held:1,loop:1});
I('org',[43,48,53,58,63,68,73],m=>held(m,[1,.50,.13,.27,.03,.05,0,.09],{a:.09,L:1.3,air:.07}),{held:1,loop:1});
/* strings, a long way away */
I('pad',[43,48,53,58,63,68],m=>{const L=2.4,A=.8,f0=mid(m),n0=round_(A*SR),n=n0+round_(L*SR),x=new Float32Array(n);for(const c of[-9,-4,0,5,10]){const k=round_(f0*pow(2,c/1200)*L),q=drift(L,[1,2,3]);for(let j=1;j<=9;j++){const f=k*j/L;if(f>SR*.4)break;const g=pow(j,-1.15)/(1+pow(f/1500,2)),p=R()*TAU;for(let i=0;i<n;i++){const t=(i-n0)/SR;x[i]+=g*sin(t*f*TAU+p)}}/* each of them comes and goes a little */void q}const d=drift(L,[1,2]);for(let i=0;i<n;i++)x[i]*=smooth(i/n0)*(.82+.18*d((i-n0)/SR));MORE={a:n0,f:f0};return x},{held:1,loop:1});
/* four people who hum */
I('ooh',[45,50,55,60,65,70],m=>{const L=2.0,A=.6,f0=mid(m),n0=round_(A*SR),n=n0+round_(L*SR),x=new Float32Array(n),sc=f0>230?1.16:.98,F=[[340*sc,90,1],[820*sc,110,.5],[2350*sc,220,.10]];for(const c of[-7,0,6]){const k=round_(f0*pow(2,c/1200)*L),V=round_((5+c*.05)*L)/L,p0=R()*TAU;for(let j=1;j<=14;j++){const f=k*j/L;if(f>4200)break;let g=0;for(const[a,b,w]of F)g+=w/(1+pow((f-a)/b,2));g=(g+.03)*pow(j,-.7);const p=R()*TAU;for(let i=0;i<n;i++){const t=(i-n0)/SR;x[i]+=g*sin(t*f*TAU+p+.0045*f/V*sin(t*V*TAU+p0))}}}
  const h=bp(noise(L),900,.8,true);for(let i=0;i<n;i++)x[i]=(x[i]+.09*h[((i-n0)%h.length+h.length)%h.length])*smooth(i/n0);MORE={a:n0,f:f0};return x},{held:1,loop:1});
/* a hand on a drum: the middle, the edge, and with a fingertip. And something that rattles */
const D=(name,n,f)=>S('i.'+name,n,-20,f,{b:.03});
D('doum',3,i=>{const k=[1,.97,1.03][i],x=ring(.8,[[88*k,.8,.13],[140*k,.5,.08],[189*k,.42,.06],[262*k,.30,.045],[371*k,.22,.03],[540*k,.15,.022],[790*k,.09,.014]],1,1,1),n=noise(.1);lp(n,1500);amp(n,t=>ad(t,.002,.012));add(x,n,0,.8);return ends(add(x,thump(82*k,.05,1,.8),0,.4),.002)});
D('tek',4,i=>{const k=[1,1.06,.95,1.1][i],x=ring(.16,[[410*k,.4,.018],[655*k,.4,.013],[1040*k,.3,.009],[1650*k,.14,.006]],1,1,1),n=noise(.05);bp(n,1500*k,.8);amp(n,t=>ad(t,.001,.008));return lp(ends(add(x,n,0,.5),.0015),3600)});
D('shake',4,i=>{const x=noise(.16);bp(x,3000+150*i,1);amp(x,t=>pow(sin(min(1,t/.045)*Math.PI*.5),2)*exp(-max(0,t-.045)/.020));return lp(x,4600)});
D('wood',2,i=>{const k=[1,1.18][i];return ends(ring(.2,[[640*k,.6,.026],[985*k,.34,.018],[1580*k,.12,.010]],1,1,1),.0015)});
D('big',2,i=>{const x=thump(66,.15,1,1),n=noise(.3);lp(n,1100);amp(n,t=>ad(t,.004,.045));return add(x,n,0,1.3)});
D('low',1,()=>{const f=mid(38),x=ring(5,[[f,.5,1.4],[f*2,.5,1.1],[f*2.38,.30,.8],[f*3,.16,.6],[f*4,.30,.5],[f*5.02,.10,.3],[f*6.6,.05,.15]],1,1,1);return lp(ends(x,.006),2400)});
