  /* the brew boils, the flames flicker, and the cat is alive. So they come out of the room and are put back as pieces of their own: here the flames, below the brew, and the cat is in HERD.
     MOVE: the first triangle and how many, worked out in roomparts.py */
  const MOVE=/*MOVE*/null,flame={p:[],c:[],k:[]};
  for(const[list,much]of[[MOVE.fire,.036],[MOVE.candle,.013]])for(const[a,n]of list){let lo=1e9,hi=-1e9;for(let i=a*3;i<(a+n)*3;i++){const y=P[I[i]*3+1];if(y<lo)lo=y;if(y>hi)hi=y}
    /* the fire is one piece here, but its flames stand apart, so each corner gets its rhythm from where it is */
    for(let i=a*3;i<(a+n)*3;i++){const v=I[i],x=P[v*3],y=P[v*3+1],z=P[v*3+2];flame.p.push(x,y,z);flame.c.push(C[v*4]/255,C[v*4+1]/255,C[v*4+2]/255);flame.k.push((y-lo)/(hi-lo),much>.02?Math.round(x*5)*1.7+Math.round(z*5)*2.9:x*7.1+z*3.3,much)}}
  for(const l of Object.values(MOVE))for(const[a,n]of l)I.fill(0,a*3,(a+n)*3);
//== in
  const live=(attrs,ix,uniforms,vertexShader,fragmentShader,o)=>{const g=new THREE.BufferGeometry();for(const[k,a,n]of attrs)g.setAttribute(k,new THREE.BufferAttribute(Float32Array.from(a),n));if(ix)g.setIndex(ix);return put(g,new THREE.ShaderMaterial({uniforms:Object.assign({uTime:U.uTime},uniforms),side:THREE.DoubleSide,vertexShader:'uniform float uTime;'+vertexShader,fragmentShader}),o)};
  const PLAIN='varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}';
  live([['position',flame.p,3],['tint',flame.c,3],['k',flame.k,3]],null,{},`attribute vec3 tint,k;varying vec3 c;
/* k: how far up the flame, its rhythm, how far it leans */
void main(){float t=uTime*7.5+k.y,w=k.x*k.x*k.z;vec3 p=position;p.x+=(sin(t)+.6*sin(t*2.3+1.))*w;p.z+=(cos(t*1.2)+.5*sin(t*2.9))*w;p.y+=(sin(t*1.6)+.7*sin(t*3.3+2.))*w*1.9;c=tint*(1.+.05*sin(t*1.9));gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,PLAIN,1);
  /* the brew: three shades that turn slowly and well up in the middle. uBrew: how far it has been stirred round, how hard it's going round right now, how much of the new color (uBrewC) is in it, and the splash when something drops in */
  {const[HX,,HZ]=Q.brew,HY=2.965,AT=`const vec3 AT=vec3(${HX.toFixed(3)},${HY.toFixed(3)},${HZ.toFixed(3)});`,p=[],ix=[],R0=[0,.12,.24,.36,.48,.585],N=18;R0.forEach((r,j)=>{for(let i=0;i<N;i++){const a=i/N*Math.PI*2;p.push(Math.sin(a)*r,0,Math.cos(a)*r);if(j){const b=(i+1)%N,u=(j-1)*N,v=j*N;ix.push(u+i,v+i,v+b,u+i,v+b,u+b)}}});
    live([['position',p,3]],ix,{tNoise:U.tNoise,uBrew:U.uBrew,uBrewC:U.uBrewC},AT+`uniform vec4 uBrew;varying vec2 q;void main(){q=position.xz;float r=length(q);gl_Position=projectionMatrix*viewMatrix*vec4(AT+vec3(q.x,.016*(1.-smoothstep(.40,.58,r))*(sin(uTime*3.1+q.x*13.)+sin(uTime*2.6-q.y*15.+q.x*5.))+uBrew.y*(.13*smoothstep(.05,.58,r)-.10)+uBrew.w*.05*sin(r*24.-uTime*17.)*(1.-smoothstep(.45,.58,r)),q.y),1.);}`,
      `uniform float uTime;uniform sampler2D tNoise;uniform vec4 uBrew;uniform vec3 uBrewC;varying vec2 q;vec3 tone(vec3 a,float w){return mix(a,mix(uBrewC,vec3(1.),w),uBrew.z);}
void main(){float r=length(q),a=uTime*.42+uBrew.x-r*(2.6+uBrew.y*5.),s=sin(a),c=cos(a);vec2 m=mat2(c,s,-s,c)*q;
  float n=texture2D(tNoise,m*.42+uTime*vec2(.016,-.021)).r*.6+texture2D(tNoise,m*1.05-uTime*vec2(.038,.027)).g*.4-.5,k=r+n*.62;
  vec3 o=mix(tone(vec3(.984,.894,1.),.82),tone(vec3(.918,.706,1.),.42),smoothstep(.20,.225,k));o=mix(o,tone(vec3(.780,.478,.961),.04),smoothstep(.385,.41,k));
  /* while it's being stirred: foam in long curls */float f=sin(atan(m.y,m.x)*3.+r*9.+n*5.);o=mix(o,vec3(1.,.98,1.),smoothstep(.80,.88,f)*uBrew.y*.75*smoothstep(.05,.16,r));gl_FragColor=vec4(o,1.);}`,1);
    /* bubbles swell up, tremble and burst into a ring, each time somewhere else. A few small ones come loose and float up */
    const v=[],b=[],t=[],jx=[],add=(kind,id,rings)=>{let was=-1;const M=7;for(const[r,y,e,c]of rings){const at=v.length/3;for(let i=0;i<M;i++){const a=i/M*Math.PI*2;v.push(Math.sin(a)*r,y,Math.cos(a)*r);b.push(kind,id,e);t.push(...c)}if(was>=0)for(let i=0;i<M;i++){const j=(i+1)%M;jx.push(was+i,was+j,at+i,was+j,at+j,at+i)}was=at}},LO=[.95,.80,1.],HI=[1.,.95,1.];
    for(let i=0;i<17;i++){add(0,i,[[1,0,0,LO],[.82,.92,0,HI],[.42,1.32,0,HI],[0,1.46,0,HI]]);add(1,i,[[1,0,-1,HI],[1,0,1,HI]])}for(let i=0;i<7;i++)add(2,i,[[0,-1,0,LO],[.86,-.5,0,LO],[.86,.5,0,HI],[0,1,0,HI]]);
    live([['position',v,3],['b',b,3],['tint',t,3]],jx,{},AT+`attribute vec3 b,tint;varying vec3 c;float h(float n){return fract(sin(n*91.345+.7)*4753.5453);}
void main(){vec3 p=position,o=AT;float id=b.y+b.x*(b.x-1.)*20.,T=b.x>1.5?mix(2.2,3.6,h(id)):mix(.95,2.2,h(id)),u=uTime/T+h(id+.5)*9.,n=floor(u),t=u-n,k=id*7.13+mod(n,97.)*3.71,a=h(k)*6.2832,z=h(k+2.1);
  if(b.x<1.5){float s=mix(.034,.105,z*z),d=sqrt(h(k+1.3))*(.53-s);o.xz+=vec2(sin(a),cos(a))*d;
    if(b.x<.5){float g=smoothstep(0.,.70,t)*(1.+.045*sin(uTime*19.+id*2.)*smoothstep(.3,.7,t)),w=smoothstep(.79,.85,t);p*=t>.85?0.:s*g;p*=vec3(1.+w*.45,1.-w*.75,1.+w*.45);}
    else{float w=clamp((t-.82)/.18,0.,1.),r=s*(1.15+1.5*w)+b.z*.011*(1.-w)*step(.82,t);p=vec3(position.x*r,.014,position.z*r);}}
  else{float s=mix(.018,.040,z);o+=vec3(sin(a)*.30+sin(uTime*1.9+id)*.05*t,.05+t*mix(.55,.95,h(k+4.)),cos(a)*.30+cos(uTime*1.5+id*2.)*.05*t);p*=s*smoothstep(0.,.12,t)*(t>.93?0.:1.+.25*smoothstep(.86,.93,t));}
  c=tint;gl_Position=projectionMatrix*viewMatrix*vec4(o+p,1.);}`,PLAIN,1)}
