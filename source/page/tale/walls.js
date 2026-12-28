/* ---------- is somebody behind a house? ----------
   Walls and roofs open up around somebody who is behind them, but not next to somebody who stands in front of them.
   In front of a wall it stays closed, unless a house really is in the way of one of seven lines from them to the camera */
const BEHIND=(()=>{
  const FLAT=.07,LOW=.8,PTS=[[0,.9],[0,1.2],[-.3,1.05],[.3,1.05],[-.3,.45],[.3,.45],[0,.6]],WIDE=[[-1.1,.8],[1.1,.8]],s={a:0,b:0,A:0,B:0,ax:0,az:0,foe:null,bx:0,bz:0,n:0};
  /* the big faces of every house that look toward the camera, where they stand in the world: a corner and two edges each. The camera never turns, so they never change */
  const all=[];
  function take({p,ix},c,n,x,y,z,k,o){const area=FLAT*2;for(let i=0;i<ix.length;i+=3){const a=ix[i]*3,b=ix[i+1]*3,d=ix[i+2]*3,ax=p[b]-p[a],ay=p[b+1]-p[a+1],az=p[b+2]-p[a+2],bx=p[d]-p[a],by=p[d+1]-p[a+1],bz=p[d+2]-p[a+2],nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx,A=nx*nx+ny*ny+nz*nz;
      if(A<area*area||(nx*c+nz*n)*CD.x+ny*CD.y+(nz*c-nx*n)*CD.z<-.15*Math.sqrt(A)||Math.max(p[a+1],p[b+1],p[d+1])*k+y<LOW)continue;const u=p[a],w=p[a+2];o.push((u*c+w*n)*k+x,p[a+1]*k+y,(w*c-u*n)*k+z,(ax*c+az*n)*k,ay*k,(az*c-ax*n)*k,(bx*c+bz*n)*k,by*k,(bz*c-bx*n)*k)}}
  function add(o){if(!o.length)return;let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9,h=0;for(let i=0;i<o.length;i+=9)for(const k of[0,3,6]){const x=o[i]+(k?o[i+k]:0),y=o[i+1]+(k?o[i+k+1]:0),z=o[i+2]+(k?o[i+k+2]:0);x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z);h=Math.max(h,y)}
    const x=(x0+x1)/2,z=(z0+z1)/2;let r=0;for(let i=0;i<o.length;i+=9)for(const k of[0,3,6])r=Math.max(r,Math.hypot(o[i]+(k?o[i+k]:0)-x,o[i+2]+(k?o[i+k+2]:0)-z));all.push({x,z,r,h,f:new Float32Array(o)})}
  for(const l of homesOn.values())for(const[i,x,y,z,a,k]of l){const B=stand(i),c=Math.cos(a),n=Math.sin(a),o=[];take(B.skin.q,c,n,x,y,z,k,o);take(B.o.q,c,n,x,y,z,k,o);add(o)}
  /* does a house stand between here and the camera? What's lower than her chest doesn't count, that never opens, and neither does the wall right beside her */
  function hit(x,y,z,low){const e=cam.position;let dx=e.x-x,dy=e.y-y,dz=e.z-z;const L=Math.hypot(dx,dy,dz),g=Math.hypot(dx,dz)/L;dx/=L;dy/=L;dz/=L;
    for(const H of all){const mx=H.x-x,mz=H.z-z,l=(mx*dx+mz*dz)/g;if(l<-H.r)continue;const w=(mx*dz-mz*dx)/g;if(w>H.r||w<-H.r||y+(l-H.r)*dy/g>H.h)continue;const f=H.f;
      for(let j=0;j<f.length;j+=9){const ax=f[j+3],ay=f[j+4],az=f[j+5],bx=f[j+6],by=f[j+7],bz=f[j+8],px=dy*bz-dz*by,py=dz*bx-dx*bz,pz=dx*by-dy*bx,d=ax*px+ay*py+az*pz;if(d<1e-7&&d>-1e-7)continue;
        const sx=x-f[j],sy=y-f[j+1],sz=z-f[j+2],u=(sx*px+sy*py+sz*pz)/d;if(u<0||u>1)continue;const qx=sy*az-sz*ay,qy=sz*ax-sx*az,qz=sx*ay-sy*ax,v=(dx*qx+dy*qy+dz*qz)/d;if(v<0||u+v>1)continue;
        const t=(bx*qx+by*qy+bz*qz)/d;if(t>.4&&y+dy*t>low)return true}}return false}
  /* is there a wall right beside or behind them that they stand in front of? The opening would reach into it. R: how far that can be */
  function beside(p,y,R){const x=p.x,z=p.z,h=y+.8;for(const H of all){const a=H.x-x,b=H.z-z,q=H.r+R;if(a*a+b*b>q*q)continue;const f=H.f;
      for(let j=0;j<f.length;j+=9){const ax=f[j+3],ay=f[j+4],az=f[j+5],bx=f[j+6],by=f[j+7],bz=f[j+8],nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx,L=Math.sqrt(nx*nx+ny*ny+nz*nz),X=x-f[j],Y=h-f[j+1],Z=z-f[j+2],d=(X*nx+Y*ny+Z*nz)/L;if(d<.05||d>R)continue;
        const cx=(ax+bx)/3,cy=(ay+by)/3,cz=(az+bz)/3,r=R+Math.sqrt(Math.max(cx*cx+cy*cy+cz*cz,(ax-cx)*(ax-cx)+(ay-cy)*(ay-cy)+(az-cz)*(az-cz),(bx-cx)*(bx-cx)+(by-cy)*(by-cy)+(bz-cz)*(bz-cz)));if((X-cx)*(X-cx)+(Y-cy)*(Y-cy)+(Z-cz)*(Z-cz)<r*r)return true}}return false}
  const behind=(p,y,wide)=>{if(!beside(p,y,wide?3:2.1))return 1;for(const[a,h]of PTS)if(hit(p.x+RT.x*a,y+h,p.z+RT.z*a,y+LOW))return 1;if(wide)for(const[a,h]of WIDE)if(hit(p.x+RT.x*a,y+h,p.z+RT.z*a,y+LOW))return 1;return 0};
  const ease=(k,to,dt)=>{k+=(to-k)*(1-Math.exp(-dt*(to?16:8)));return Math.abs(to-k)<.012?to:k};
  /* one of the two at a time. After a jump to somewhere else it's right at once */
  function step(dt,hero,foe,fight){const far=(x,z,p)=>Math.abs(p.x-x)+Math.abs(p.z-z)>2.5,wide=fight>1,j=far(s.ax,s.az,hero),n=s.n^=1;s.ax=hero.x;s.az=hero.z;
    if(j||n)s.A=behind(hero,hero.y||0,wide);s.a=j?s.A:ease(s.a,s.A,dt);
    if(!foe)s.b=s.B=0;else{const i=!s.foe||far(s.bx,s.bz,foe);s.bx=foe.x;s.bz=foe.z;if(i||!n)s.B=behind(foe,foe.y||0,wide);s.b=i?s.B:ease(s.b,s.B,dt)}s.foe=foe;
    U.uHid.value.set(s.a,s.b)}
  return{step,all,s,hit,behind,beside}})();

