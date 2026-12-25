/* ---- the mill: its wheel, which can turn, the Spider's webs all over it, the flour sacks that got caught in them, and a ball of silk ---- */
/* everything is placed as seen from the middle of the mill */
const MILLK=()=>{const q=LIST.raised.find(q=>LIST.builds[q[0]][0]==='millK'),g=group(q[1],q[2],q[3]),SILKY=paint({...SOFT,px:1.1,lift:1.15}),L=[0xe9dcf2,0xfff6e6],V=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)];
  g.rotation.y=q[4];const wheel=mesh(STAND.millK.wheel,paint(Object.assign({side:THREE.DoubleSide},LOOKS.trim)));wheel.position.set(-.4,1.75,2.75);g.add(wheel);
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
  g.visible=false;country.add(g);return{g,wheel,webs,sacks}};
/* a ball of its silk */
const SILK=()=>{const o=clay().loft(9,[{y:0,r:0,c:0x9a86cf},{y:.03,r:.10},{y:.13,r:.165,c:0xc9b8f5},{y:.23,r:.10},{y:.265,r:0,c:0xe9defc}]);for(let i=0;i<4;i++){const t=i*.8;o.tube(3,Array.from({length:9},(_,j)=>{const a=j/8*TAU,x=Math.cos(a)*.168,y=Math.sin(a)*.140;return[x*Math.cos(t),.133+y*Math.cos(.5)+x*Math.sin(t)*.3,Math.sin(t)*x*.9+y*.45*(i%2?1:-1),.013]}),[0xf4ecff,0xffffff])}o.tube(3,[[.12,.05,.08,.013],[.24,.012,.16,.012],[.36,.012,.10,.012],[.46,.012,.20,.008]],0xf4ecff);
  return group(0,0,0,mesh(o,paint({...SOFT,px:1.3,lift:1.25})))};
/* one thread, a metre long, from here straight ahead */
const STRAND=()=>group(0,0,0,mesh(clay().tube(3,[[0,0,0,.016],[0,-.02,.5,.013],[0,0,1,.016]],[0xe9dcf2,0xfff6e6]),paint({...SOFT,px:.9,lift:1.15})));
