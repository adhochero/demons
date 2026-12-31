/* ================= a throat =================
   For the devils and the animals (beings.js): a buzz from the throat goes through a mouth that keeps changing its shape.
   How people talk isn't in here: those are recordings, see vox/ */
/* the shapes of a man's mouth: where the three strongest tones are. voice, breath, through the nose */
const MOUTH={a:[740,1180,2520,1,.0,0],A:[620,1160,2480,1,.0,0],o:[500,870,2440,1,0,0],u:[340,900,2300,.95,0,0],e:[520,1720,2520,1,0,0],i:[310,2150,2900,.92,0,0],E:[500,1380,2480,.9,0,0],
  m:[270,980,2300,.42,0,1],n:[275,1480,2520,.40,0,1],b:[230,820,2250,.10,0,0],d:[230,1640,2600,.09,0,0],g:[240,1420,2050,.09,0,0],l:[350,1080,2650,.58,0,0],w:[310,690,2200,.60,0,0],y:[290,2080,2900,.60,0,0],r:[350,1120,1620,.58,0,0],h:[0,0,0,.10,1,0],'.':[500,1400,2480,0,0,0]};
/* two poles: one tone of the mouth */
const pole=()=>{let a=1,b=0,c=0,p=0,q=0;return{set(f,w){f=min(f,SR*.46);const r=exp(-Math.PI*w/SR);c=-r*r;b=2*r*cos(TAU*f/SR);a=1-b-c},run(x){const y=a*x+b*p+c*q;q=p;p=y;return y}}};
/* o: T how long, f(t) how high, shape(t) the mouth. oq: how open the throat is, tilt: how bright, jit/shim: how uneven, breath, growl: every other push of the throat is weaker */
function throat(o){const n=ceil(o.T*SR),x=new Float32Array(n),sc=o.sc||1,F=[pole(),pole(),pole(),pole(),pole()],oq=o.oq||.62,ta=1-exp(-TAU*(o.tilt||2200)/SR);let ph=0,f0=100,j=1,sh=1,odd=0,ty=0,S=null,nh=0,nz=0;
  F[3].set(3450*sc,420);F[4].set(4350*sc,520);
  for(let i=0;i<n;i++){if(!(i%48)){const t=i/SR;f0=o.f(t);S=o.shape(t);const w=S[5];F[0].set(S[0]*sc*.94,(118+50*w)*(o.wide||1));F[1].set(S[1]*sc*.96,(165+170*w)*(o.wide||1));F[2].set(S[2]*sc,(270+200*w)*(o.wide||1))}
    const d=f0*j/SR;ph+=d;if(ph>=1){ph-=1;odd^=1;j=1+(o.jit||.008)*N()*1.2;sh=(1+(o.shim||.05)*N()*1.1)*(odd?1-(o.growl||0)*.7:1)}
    /* one push of the throat: it opens slowly and closes at once */
    const u=ph/oq;let g=u<1?2*u-3*u*u:0,c=(ph-oq)/d;if(c>=0&&c<1)g+=.5*(c+c-c*c-1);else if(c<0&&c>-1)g+=.5*(c*c+c+c+1);
    ty+=ta*(g*sh-ty);const r=N();nh+=.12*(r-nh);const air=(r-nh)*(u<1?1:.4)*(S[4]*.34+(o.breath||.02)*S[3]);
    let v=ty*S[3]+air;for(let k=0;k<5;k++)v=F[k].run(v);x[i]=v}
  return x}
/* ---- breath: a sigh and a gasp. Nobody hears them unless it's quiet ---- */
const puff_=(T,f0,f1,g)=>{const x=noise(T);sv(x,'bp',t=>mix(f0,f1,t/T),1.5);const y=noise(T);bp(y,2100,1.2);add(x,y,0,.28);return amp(x,t=>g*pow(sin(min(1,t/T)*Math.PI),1.3))};
S('sigh',2,-31,()=>{const x=buf(1.2);add(x,puff_(.42,500,950,.5));add(x,puff_(.72,1000,420,1),.44);return lp(x,2800)});
S('gasp',3,-30,()=>{const k=rr(.94,1.1),x=puff_(.30,700*k,1500*k,1);return lp(x,3400)});
