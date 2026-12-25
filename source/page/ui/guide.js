/* ================= the way there: mark a spot on the map, and every few seconds lights drift off towards it ================= */
/* The country as squares of a metre: 0 nobody can stand there, 1 close to something, 2 open. From the spot, the steps to every other square are counted
   once, around water, houses and trees. After that the shortest way is always the way down, from wherever she happens to be */
const TRAIL=(()=>{
  const R1=-236,F1=-146,NR=472,NF=470,N=NR*NF,FAR=1e9;let land=null,steps=null,goal=null,indoors=null;
  const cellOf=(x,z)=>[Math.floor(RT.x*x+RT.z*z)-R1,Math.floor(F.x*x+F.z*z)-F1],spot=c=>{const r=c%NR+.5+R1,f=Math.floor(c/NR)+.5+F1;return[RT.x*r+F.x*f,RT.z*r+F.z*f]};
  const ways=NRow=>[[1,5],[-1,5],[NRow,5],[-NRow,5],[NRow+1,7],[NRow-1,7],[1-NRow,7],[-NRow-1,7]];
  /* count the steps out from one square. Buckets instead of sorting: a step costs 14 at most */
  function count(g,w,from){const D=new Int32Array(g.length).fill(FAR),B=Array.from({length:16},()=>[]),S=ways(w);let left=1;D[from]=0;B[0].push(from);
    for(let d=0;left>0;d++){const b=B[d&15];while(b.length){const c=b.pop();left--;if(D[c]!==d)continue;
      for(let k=0;k<8;k++){const[s,q]=S[k],n=c+s;if(!g[n])continue;if(k>3){const v=k<6?w:-w;if(!g[c+v]||!g[n-v])continue}const e=d+q+(g[n]<2?q:0);if(e<D[n]){D[n]=e;B[e&15].push(n);left++}}}}
    return D}
  function look(){if(land)return;land=art.survey(R1,F1,NR,NF);for(let i=0;i<NR;i++)land[i]=land[N-NR+i]=0;for(let j=0;j<NF;j++)land[j*NR]=land[j*NR+NR-1]=0;
    /* whatever can't be reached from the front door doesn't count */
    const D=count(land,NR,near(land,NR,NF,...cellOf(PORCH.x+1.2,PORCH.z)));for(let c=0;c<N;c++)if(D[c]>=FAR)land[c]=0}
  /* the closest square somebody can stand on */
  function near(g,w,h,i,j,max=999){i=Math.max(1,Math.min(w-2,i));j=Math.max(1,Math.min(h-2,j));let best=-1,bd=FAR;for(let r=0;r<=Math.min(max,bd+1);r++)for(let a=-r;a<=r;a++)for(const[u,v]of r?[[a,-r],[a,r],[-r,a],[r,a]]:[[0,0]]){const x=i+u,y=j+v,d=Math.hypot(u,v);if(d<bd&&x>0&&y>0&&x<w-1&&y<h-1&&g[y*w+x]){bd=d;best=y*w+x}}return best}
  /* inside the coven the way leads to the front door: squares of 15 cm, from the map of what you can walk on */
  const Q=.15,IW=88,IH=84,IX=-4.9,IZ=-5.4;
  function rooms(){if(indoors)return;const g=new Uint8Array(IW*IH);for(let j=1;j<IH-1;j++)for(let i=1;i<IW-1;i++){const d=coven.room(IX+(i+.5)*Q,IZ+(j+.5)*Q,0);g[j*IW+i]=d>.36?2:d>.19?1:0}
    indoors={g,D:count(g,IW,near(g,IW,IH,Math.floor((HALL.x-IX)/Q),Math.floor((HALL.z+.35-IZ)/Q)))}}
  /* the next metres of the way as a few straight pieces: follow the squares down, then pull the string tight */
  function pieces(g,D,w,h,cell,at,x,z,max,end){const c0=near(g,w,h,...cell(x,z),5);if(c0<0||D[c0]>=FAR)return null;const S=ways(w),C=[c0];let c=c0;
    while(D[c]>0&&C.length<max){let b=-1,bd=FAR;for(let k=0;k<8;k++){const n=c+S[k][0];if(!g[n]||D[n]>=D[c])continue;if(k>3){const v=k<6?w:-w;if(!g[c+v]||!g[n-v])continue}const d=D[n]+S[k][1]*(g[n]<2?2:1);if(d<bd){bd=d;b=n}}if(b<0)break;C.push(c=b)}
    const clear=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),m=Math.ceil(l/(w===NR?.4:.06));for(let i=1;i<m;i++){const t=i/m,[u,v]=cell(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t);if(g[v*w+u]<1)return false}return true};
    const out=[[x,z]];let k=0;while(k<C.length-1){let m=C.length-1;while(m>k+1&&!clear(out[out.length-1],at(C[m])))m--;out.push(at(C[m]));k=m}
    if(D[C[C.length-1]]===0&&end){if(out.length>1)out.pop();out.push(end)}return out}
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
  function breathe(){const p=P.position;let q,len,gap,more;const fast=Math.min(1,Math.hypot(vel.x,vel.z)/6);
    if(room){rooms();const L=up?LADDERS[p.z<-1.3?0:1].top:null;gap=.16;len=5;more=9;q=L?[[p.x,p.z],L]:pieces(indoors.g,indoors.D,IW,IH,(x,z)=>[Math.floor((x-IX)/Q),Math.floor((z-IZ)/Q)],c=>[IX+(c%IW+.5)*Q,IZ+(Math.floor(c/IW)+.5)*Q],p.x,p.z,90,[HALL.x,HALL.z])}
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
  function step(dt){
    if(mark){const p=P.position,fight=demons.some(d=>d.mad&&!d.dead&&!d.stun);due-=dt;
      if(!room){const[i,j]=cellOf(p.x,p.z),c=near(land,NR,NF,i,j,4),far=c<0?FAR:steps[c]/5;
        if(Math.hypot(p.x-goal[0],p.z-goal[1])<2.4||far<1.6)arrived();
        else{if(far<18&&(had-=dt)<0){had=.2;glimmer()}if(due<=0&&!fight&&!trip&&!me.down){due=3.9-Math.min(1.1,Math.hypot(vel.x,vel.z)*.18);breathe()}}}
      else if(due<=0&&!trip&&!climb){due=3.9;breathe()}}
    for(let n=ways_.length;n--;){const w=ways_[n];if(w.in!==room||!leads.some(o=>o.way===w)&&!lights.some(o=>o.way===w))ways_.splice(n,1);else keepUp(w,dt)}
    for(let n=leads.length;n--;){const o=leads[n];o.t+=dt;const u=Math.max(0,o.t/o.T);if(u>=1||o.in!==room){o.m.userData.fade=.001;leads.splice(n,1);continue}const[x,y,z]=along(o,u);o.m.position.set(x,y,z)}
    if(!lights.length){if(dust.visible)dust.visible=false;return}
    dust.visible=true;let live=0;
    for(let n=lights.length;n--;){const o=lights[n];o.t+=dt;const u=o.t/o.T;if(u>=1){inf.fill(0,o.i*16,o.i*16+16);free_.push(o.i);lights.splice(n,1);continue}
      let x=0,y=0,z=0,al=0,s=o.s;if(u>0){const flick=.78+.22*Math.sin(o.t*13+o.w);
        if(o.at){const r=.75*(1-u*.7),a=o.a+o.t*2.2;x=o.at[0]+Math.cos(a)*r;z=o.at[1]+Math.sin(a)*r;y=ground(x,z)+.15+u*1.9;al=Math.min(1,u*5)*Math.min(1,(1-u)*3)*flick*.8}
        else if(o.out){x=o.x+o.vx*u*(2-u);z=o.z+o.vz*u*(2-u);y=o.y+u*1.5;al=Math.min(1,(1-u)*2.4)*flick}
        else{[x,y,z]=along(o,u);al=Math.min(1,u*7)*Math.min(1,(1-u)*2.6)*flick*FAINT;s*=.7+.5*Math.sin(Math.min(1,u*1.2)*3.1416)}}
      const b=o.i*12,c=o.i*16;for(let v=0;v<4;v++){pos[b+v*3]=x;pos[b+v*3+1]=y;pos[b+v*3+2]=z;inf[c+v*4]=s*1.9;inf[c+v*4+1]=al;inf[c+v*4+2]=o.hue;inf[c+v*4+3]=o.star}live++}
    B1.needsUpdate=B2.needsUpdate=true}
  const smooth3=t=>{t=t<0?0:t>1?1:t;return t*t*(3-2*t)};
  function arrived(){const p=P.position;for(let i=0;i<14;i++){const a=i/14*6.283,v=.8+Math.random()*.9;light({out:1,x:goal[0],y:ground(...goal)+.3+Math.random()*.5,z:goal[1],vx:Math.cos(a)*v,vz:Math.sin(a)*v,T:.9+Math.random()*.5,w:a,s:.07+Math.random()*.09,hue:i%3?0:1,star:i%3===0?1:0})}
    say(mark.n?'You’ve reached '+mark.n+'.':'You’re there.');clear()}
  function clear(){mark=goal=steps=null;sv.mark=null;keep();cross()}
  return{step,clear,get mark(){return mark},get goal(){return goal},
    /* r right, f up from the village square. It lands on the closest place you can walk to */
    set(r,f,n){look();const c=near(land,NR,NF,Math.floor(r-R1),Math.floor(f-F1));goal=spot(c);steps=count(land,NR,c);mark={r:c%NR+.5+R1,f:Math.floor(c/NR)+.5+F1,n:n||''};sv.mark=[mark.r,mark.f,mark.n];keep();due=.4;cross()},
    /* for testing */
    dbg:()=>({leads,ways_,land,steps,NR,NF,R1,F1,lights,pieces,cellOf,spot,FAR})}})();
