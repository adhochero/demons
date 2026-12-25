/* fear itself: soft dark smoke, of the same stuff as the wisps. One mesh for all of it. It has its own dice, so nothing in a fight depends on it */
const SMK=170,smk={n:0,on:0,life:new Float32Array(SMK)},smkA=new THREE.InstancedBufferAttribute(new Float32Array(SMK*4).fill(-1),4),smkV=new THREE.InstancedBufferAttribute(new Float32Array(SMK*4),4),smkS=new THREE.InstancedBufferAttribute(new Float32Array(SMK*2),2);
let smkD=7;const haze=()=>(smkD=smkD*16807%2147483647)/2147483647;
const smokeM=(()=>{const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3));g.setIndex([0,1,2,1,3,2]);for(const[n,a]of[['at',smkA],['go',smkV],['big',smkS]]){a.setUsage(THREE.DynamicDrawUsage);g.setAttribute(n,a)}g.instanceCount=SMK;
  const m=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{uTime:U.uTime,tNoise:U.tNoise},
    vertexShader:`attribute vec4 at,go;attribute vec2 big;varying vec4 q;varying float al;void main(){float t=at.w;q=vec4(position.xy,go.w,t);al=big.y;if(t<0.||t>=1.){gl_Position=vec4(2.,2.,2.,1.);return;}
  vec4 v=viewMatrix*vec4(at.xyz,1.);vec2 D=(mat3(viewMatrix)*go.xyz).xy;float l=length(D),st=clamp(l*.34,0.,1.1),s=big.x*(.42+.80*sqrt(t));D=l>.02?D/l:vec2(0.,1.);
  v.xy+=vec2(-D.y,D.x)*position.x*s*(.74-.20*st)+D*position.y*s*(.92+.75*st);v.z+=.35;gl_Position=projectionMatrix*v;}`,
    fragmentShader:`varying vec4 q;varying float al;uniform float uTime;uniform sampler2D tNoise;void main(){float t=q.w;vec2 u=q.xy*vec2(.115,.095)+vec2(q.z*.137,q.z*.071-uTime*.05);float n=texture2D(tNoise,u).g,m=texture2D(tNoise,u*2.1+.37).r,
  b=1.-length(q.xy*vec2(1.12,1.))-(n-.44)*(1.0+.5*t)-(m-.5)*.46,a=smoothstep(.02,1.0,b)*al*smoothstep(0.,.14,t)*(1.-t)*(1.-t*.35);if(a<.012)discard;
  vec3 c=mix(vec3(.140,.075,.230),vec3(.285,.170,.480),smoothstep(.20,.80,b));c=mix(c,vec3(.500,.345,.830),smoothstep(.55,1.05,b)*.42*(1.-t));gl_FragColor=vec4(c,a);}`}));
  m.frustumCulled=false;m.renderOrder=7;m.visible=false;scene.add(m);return m})();
const smoke=(x,y,z,vx,vy,vz,size=.5,life=1.4,al=.8)=>{const i=smk.n=(smk.n+1)%SMK;smkA.setXYZW(i,x,y,z,0);smkV.setXYZW(i,vx,vy,vz,haze()*40);smkS.setXY(i,size,al);smk.life[i]=life;smk.on=Math.max(smk.on,life);smkS.needsUpdate=true};
const smokeStep=dt=>{if(smk.on<=0){smokeM.visible=false;return}smk.on-=dt;smokeM.visible=true;const a=smkA.array,v=smkV.array,k=Math.exp(-1.1*dt);for(let i=0;i<SMK;i++){const j=i*4;if(a[j+3]<0)continue;a[j+3]+=dt/smk.life[i];if(a[j+3]>=1){a[j+3]=-1;continue}
    const w=Math.sin(U.uTime.value*2.3+v[j+3])*.35*dt;a[j]+=v[j]*dt+w;a[j+1]+=v[j+1]*dt;a[j+2]+=v[j+2]*dt-w;v[j]*=k;v[j+2]*=k;v[j+1]+=(.55-v[j+1])*(1-k)}smkA.needsUpdate=smkV.needsUpdate=true};
