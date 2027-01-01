const coven=(()=>{
  const Q=JSON.parse($('coven-list').textContent),B=PACK('coven-data');$('coven-list').remove();
  const col=n=>{const[o,l,t]=Q.at[n],a=new Int32Array(l);if(t==='b')for(let i=0;i<l;i++)a[i]=B[o+i];else for(let i=0;i<l;i++)a[i]=B[o+i]|B[o+l+i]<<8;return a},home=new THREE.Group();home.visible=false;home.matrixAutoUpdate=false;scene.add(home);
  const LOW=-1.2,CEL=-2.05,MID=1.5,BAL=4.35,TOP=4.7;
  const X=col('x'),Y=col('y'),Z=col('z'),n=X.length,P=new Float32Array(n*3);{let a=0,b=0,c=0;const un=v=>v&1?-(v+1)/2:v/2;for(let i=0;i<n;i++){a+=un(X[i]);b+=un(Y[i]);c+=un(Z[i]);P[i*3]=a/1000-7;P[i*3+1]=b/1000-4;P[i*3+2]=c/1000-7}}
  const tones=(k,g)=>{const r=col(k+'r'),e=col(k+'g'),b=col(k+'b'),o=new Uint8Array(e.length*4);let R=0,G=0,H=0;for(let i=0;i<e.length;i++){G=G+e[i]&255;R=R+r[i]&255;H=H+b[i]&255;o[i*4]=G+R&255;o[i*4+1]=G;o[i*4+2]=G+H&255;o[i*4+3]=g?g[i]:0}return o};
  const C=tones('c',col('gl')),E=tones('e'),code=col('ix'),I=new Uint32Array(code.length);for(const[i,v]of Q.far)code[i]=v;for(let i=0,top=0;i<code.length;i++){I[i]=top-code[i];if(!code[i])top++}
  /* the brew boils, the flames flicker, and the cat is alive. So they come out of the room and are put back as pieces of their own: here the flames, below the brew, and the cat is in HERD.
     MOVE: the first triangle and how many, worked out in roomparts.py */
  const MOVE={"brew":[[100394,382]],"spoon":[[11132,56]],"fire":[[100776,84]],"candle":[[15159,8],[15185,11],[26778,15],[34655,15],[34696,15],[34737,15],[37528,15],[37579,15],[37630,15],[37681,15],[37731,15],[37782,15],[48225,14],[48263,13],[48584,15],[48625,15]],"cat":[[35913,98]]},flame={p:[],c:[],k:[]};
  for(const[list,much]of[[MOVE.fire,.036],[MOVE.candle,.013]])for(const[a,n]of list){let lo=1e9,hi=-1e9;for(let i=a*3;i<(a+n)*3;i++){const y=P[I[i]*3+1];if(y<lo)lo=y;if(y>hi)hi=y}
    /* the fire is one piece here, but its flames stand apart, so each corner gets its rhythm from where it is */
    for(let i=a*3;i<(a+n)*3;i++){const v=I[i],x=P[v*3],y=P[v*3+1],z=P[v*3+2];flame.p.push(x,y,z);flame.c.push(C[v*4]/255,C[v*4+1]/255,C[v*4+2]/255);flame.k.push((y-lo)/(hi-lo),much>.02?Math.round(x*5)*1.7+Math.round(z*5)*2.9:x*7.1+z*3.3,much)}}
  for(const l of Object.values(MOVE))for(const[a,n]of l)I.fill(0,a*3,(a+n)*3);
  const at=new THREE.BufferAttribute(P,3),V={uMoon:{value:0},uDusk:{value:0},tNoise:U.tNoise,uRes:EDGE.uRes,uGone:{value:new THREE.Vector2(0,0)}};
  const VS=`attribute vec4 tint;varying vec4 c;varying vec3 p;uniform vec2 uRes;uniform float uMoon,uDusk;
/* in the evening the sun is low and red behind the big window. At night it's the moon that comes in there, and the candles have to do the rest */
vec3 lit(vec3 k,vec3 q){vec3 W=vec3(3.4,7.4,-5.2),B=vec3(-.334,-.558,.760);float t=max(0.,dot(q-W,B)),o=length(q-W-B*t),l=length(q-W),s=max(exp(-o*o/4.5)*smoothstep(13.,3.,t),exp(-l*l/12.)),g=step(q.z,-5.04)*step(5.0,q.y)*step(2.1,q.x)*step(q.x,4.75);
  vec3 e=mix(k*mix(vec3(.93,.83,.84),vec3(1.06,.68,.44),s),vec3(.96,.55,.30)*(.55+.45*k.r),g);
  return mix(mix(k,e,uDusk),mix(k*mix(vec3(.90,.86,.97),vec3(.30,.38,.74),s),vec3(.085,.105,.27)+k*.10,g),uMoon);}
void main(){c=tint;p=position;if(uMoon+uDusk>0.)c.rgb=lit(c.rgb,p);vec4 v=viewMatrix*vec4(position,1.);
#ifdef EDGE
  v.z-=.03;gl_Position=projectionMatrix*v;gl_Position.xy+=vec2(-.75,.62)*3.2/uRes*gl_Position.w;
#else
  gl_Position=projectionMatrix*v;
#endif
}`,FS=`varying vec4 c;varying vec3 p;uniform sampler2D tNoise;uniform vec2 uGone;
void main(){
  if(uGone.y>0.&&p.x>-3.10&&p.z>.452&&p.z<3.&&p.y>uGone.x+mix(1.3,.035,uGone.y)&&p.y<uGone.x+1.3)discard;
#ifdef EDGE
  gl_FragColor=vec4(c.rgb,1.);
#else
  /* the same brushwork as outside, laid on whichever way the surface faces */
  vec3 a=abs(normalize(cross(dFdx(p),dFdy(p))));vec2 q=a.y>.5?p.xz:a.x>a.z?p.zy:p.xy;float n=((texture2D(tNoise,q*.23).b-.5)*.26+(texture2D(tNoise,q*.11+.3).g-.5)*.16)*(1.-c.a);
  gl_FragColor=vec4(c.rgb*(1.+n*(SLOPE)),1.);
#endif
}`.replace('SLOPE','.60+c.rgb*(1.14-c.rgb*(3.12-c.rgb*1.42))');
  const G=new THREE.BufferGeometry();G.setAttribute('position',at);G.setAttribute('tint',new THREE.BufferAttribute(C,4,true));G.setIndex(new THREE.BufferAttribute(I,1));
  const L=new THREE.BufferGeometry();L.setAttribute('position',at);L.setAttribute('tint',new THREE.BufferAttribute(E,4,true));L.setIndex(new THREE.BufferAttribute(I.slice(0,Q.nte*3),1));
  const put=(g,m,o)=>{const q=new THREE.Mesh(g,m);q.frustumCulled=q.matrixAutoUpdate=false;q.renderOrder=o;home.add(q);return q};
  put(G,new THREE.ShaderMaterial({uniforms:V,vertexShader:VS,fragmentShader:FS,side:THREE.DoubleSide,extensions:{derivatives:true}}),0);put(L,new THREE.ShaderMaterial({uniforms:V,vertexShader:VS,fragmentShader:FS,side:THREE.DoubleSide,defines:{EDGE:1}}),2);
  /* leaves of the ivy and the potted plants */
  {const K=Q.cards,p=[],o=[],u=[],h=[],l=[],ix=[];K.forEach(([x,y,z,s,k,hr,hg,hb,lr,lg,lb,rot,rr],i)=>{const c=Math.cos(rot)*s*.5,d=Math.sin(rot)*s*.5,a=(k%2)*.5+.004,v=(k>>1)*.5+.004,w=clamp(.5+(rr-.5)*.55);for(const[e,f]of[[-1,-1],[1,-1],[1,1],[-1,1]]){p.push(x,y,z);o.push(e*c-f*d,e*d+f*c);u.push(a+(e+1)*.246,v+(f+1)*.246);h.push(hr/255,hg/255,hb/255,w);l.push(lr/255,lg/255,lb/255)}ix.push(i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3)});
    const g=new THREE.BufferGeometry(),A=(a,c)=>new THREE.BufferAttribute(new Float32Array(a),c);g.setAttribute('position',A(p,3));g.setAttribute('off',A(o,2));g.setAttribute('uv',A(u,2));g.setAttribute('hi',A(h,4));g.setAttribute('lo',A(l,3));g.setIndex(ix);
    put(g,new THREE.ShaderMaterial({uniforms:{tLeaf:U.tLeaf,uTime:U.uTime},side:THREE.DoubleSide,alphaToCoverage:true,extensions:{derivatives:true},vertexShader:'uniform float uTime;attribute vec2 off;attribute vec4 hi;attribute vec3 lo;varying vec2 q;varying vec4 h;varying vec3 l;void main(){q=uv;h=hi;l=lo;vec4 v=viewMatrix*vec4(position,1.);v.xy+=off+vec2(sin(uTime*.9+position.x*2.+position.y),0.)*.012;gl_Position=projectionMatrix*v;}',
      fragmentShader:'varying vec2 q;varying vec4 h;varying vec3 l;uniform sampler2D tLeaf;void main(){vec4 t=texture2D(tLeaf,q);float c=clamp((t.a-.5)/max(fwidth(t.a),.001)+.5,0.,1.);if(c<.05)discard;gl_FragColor=vec4(mix(l,h.rgb,clamp(h.a+(t.r-.86)*2.2,0.,1.)),c);}'}),0)}
  /* soft lights that hang in the air. live: how much one flickers or drifts about */
  const sunny=[],SUN={value:new THREE.Vector3(.060,.042,.022)};const lights=(list,order)=>{const p=[],o=[],k=[],w=[],ix=[];list.forEach(([x,y,z,s,r,g,b,fl=0,dr=0],i)=>{const h=(x*7.3+z*3.1+y)%1;for(const[a,c]of[[-1,-1],[1,-1],[1,1],[-1,1]]){p.push(x,y,z);o.push(a*s,c*s);k.push(r,g,b);w.push(fl,dr,h)}ix.push(i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3)});const g=new THREE.BufferGeometry(),A=(a,c)=>new THREE.BufferAttribute(new Float32Array(a),c);g.setAttribute('position',A(p,3));g.setAttribute('off',A(o,2));g.setAttribute('k',A(k,3));g.setAttribute('live',A(w,3));g.setIndex(ix);
    return put(g,new THREE.ShaderMaterial({uniforms:{uTime:U.uTime},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vertexShader:`uniform float uTime;attribute vec2 off;attribute vec3 k,live;varying vec3 c;varying vec2 q;void main(){float t=uTime+live.z*40.;c=k*(1.+live.x*(sin(t*7.)*.6+sin(t*13.3)*.4));vec3 p=position+live.y*vec3(sin(t*.31),sin(t*.23+2.)*1.3,cos(t*.27));c*=1.-step(.001,live.y)*.55*(.5+.5*sin(t*1.1));
q=off/max(length(off),.0001)*1.41421;vec4 v=viewMatrix*vec4(p,1.);v.xy+=off;v.z+=length(off)*.62;gl_Position=projectionMatrix*v;}`,fragmentShader:'varying vec3 c;varying vec2 q;void main(){float d=length(q),a=pow(max(0.,1.-d),2.2);gl_FragColor=vec4(c*a,1.);}'}),order)};
  const GC={w:[1.,.60,.24,.34,.05],s:[1.,.70,.38,.31,0],v:[.56,.18,.86,.30,.07],p:[.95,.55,1.,.22,.07],f:[1.,.42,.12,.42,.13],b:[.32,.46,1.,.26,.03]};
  lights(Q.glow.map(([x,y,z,s,k,c])=>{const q=GC[c];return[x,y,z,s,q[0]*q[3]*k,q[1]*q[3]*k,q[2]*q[3]*k,q[4]]}),8);
  Q.brew[1]=MID+1.6;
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
  /* dust in the sunbeam, sparks over the brew */
  {let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647,l=[],[bx,by,bz]=Q.brew;for(let i=0;i<46;i++){const t=r()*7,x=3.05-.44*t+(r()-.5)*1.2,y=7-.735*t+(r()-.5)*1.4,z=-5+t,q=.035+r()*.035,m=[0,0,0].map(()=>.35+r()*.45);l.push([x,Math.max(1.8,y),z,q,m[0],.74*m[1],.40*m[2],0,.28])}for(let i=0;i<20;i++){const t=r(),q=.03+r()*.035,m=[0,0,0].map(()=>(.4+r()*.5)*(1-t*.6));l.push([bx+(r()-.5)*1.7+t*.9,by+t*3.2,bz+(r()-.5)*1.4-t*.4,q,.8*m[0],.46*m[1],m[2],0,.35])}sunny.push(lights(l.splice(0,46),8));lights(l,8)}
  {const p=[],k=[],ix=[];Q.beam.forEach((q,i)=>{for(const[v,a]of q){p.push(...v);k.push(a)}ix.push(i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3)});const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(p),3));g.setAttribute('a',new THREE.BufferAttribute(new Float32Array(k),1));g.setIndex(ix);
    sunny.push(put(g,new THREE.ShaderMaterial({uniforms:{uTime:U.uTime,uSun:SUN},transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,vertexShader:'attribute float a;varying float k;void main(){k=a;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',fragmentShader:'uniform float uTime;uniform vec3 uSun;varying float k;void main(){gl_FragColor=vec4(uSun*k*(.92+.08*sin(uTime*.7)),1.);}'}),7))}
  /* steam: soft puffs, torn by noise, that lean to one side as they rise */
  for(const[[bx,by,bz],w,h,sd]of[[Q.brew,1,1,7],[Q.top,1.05,.62,23]]){const p=[],o=[],k=[],ix=[],N=15;let s=sd;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<N;i++){const t=i/(N-1),z=(.34+t*.62)*w*(sd>9?.72:1),x=bx+.05+t*t*1.15+(r()-.5)*.34,y=by-.05+t*3.1*h,q=bz-t*t*.55+(r()-.5)*.34;for(const[a,c]of[[-1,-1],[1,-1],[1,1],[-1,1]]){p.push(x,y,q);o.push(a*z,c*z);k.push(i*.37,(1-t)*(1-t)*.9+.10*(1-t),t)}ix.push(i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3)}
    const g=new THREE.BufferGeometry(),A=(a,c)=>new THREE.BufferAttribute(new Float32Array(a),c);g.setAttribute('position',A(p,3));g.setAttribute('off',A(o,2));g.setAttribute('k',A(k,3));g.setIndex(ix);
    put(g,new THREE.ShaderMaterial({uniforms:{tNoise:U.tNoise,uTime:U.uTime},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vertexShader:'attribute vec2 off;attribute vec3 k;varying vec2 q,w;varying vec3 h;void main(){q=off/max(abs(off.x),.0001);h=k;vec4 v=viewMatrix*vec4(position,1.);w=position.xy*vec2(.7,1.)+off;v.xy+=off;v.z+=.7;gl_Position=projectionMatrix*v;}',fragmentShader:'varying vec2 q,w;varying vec3 h;uniform sampler2D tNoise;uniform float uTime;void main(){float d=length(q),t=uTime*.05,n=texture2D(tNoise,w*vec2(.115,.060)+vec2(h.x+t*.2,-t)).r*.65+texture2D(tNoise,w*vec2(.27,.15)-vec2(h.x,t*2.2)).g*.35,a=pow(max(0.,1.-d),1.5)*smoothstep(.36,.72,n+.10*(1.-h.z));gl_FragColor=vec4(mix(vec3(.62,.30,.80),vec3(.36,.24,.52),h.z)*a*h.y*.42,1.);}'}),7)}

  /* how high the floor is here. up: on the balcony or the gallery */
  const floor=(x,z,up)=>{if(up)return z>-1.3?BAL:TOP;const r=Math.hypot(x-.4,z),a=Math.atan2(x-.4,z)*180/Math.PI;
    if(r<=5&&r>3.72&&a>8&&a<80)return LOW+(MID-LOW)*clamp((a-10)/69);
    if(x>-4.4&&z>-4.4&&(x<=-.55&&z<=3.42||r<=3.77||x>0&&x<=5.2&&z<=.75&&z>=-1.7||x<=5&&z<=-1.2))return MID;
    if(x>4.75&&z<1.9||a>65)return CEL;if(a>54.4)return LOW+(CEL-LOW)*(a-54.4)/10.6;return LOW};
  /* distance to the nearest thing that stops you, every five centimetres */
  const NX=270,NZ=260,walk=col('walk');for(let j=0;j<NZ*2;j++)for(let i=1,o=j*NX+1;i<NX;i++,o++)walk[o]=walk[o]+walk[o-1]&255;
  const room=(x,z,up)=>{const u=clamp((x+5)/.05-.5,0,NX-1.01),v=clamp((z+5.5)/.05-.5,0,NZ-1.01),i=u|0,j=v|0,p=u-i,q=v-j,o=(j+(up?NZ:0))*NX+i;return((walk[o]*(1-p)+walk[o+1]*p)*(1-q)+(walk[o+NX]*(1-p)+walk[o+NX+1]*p)*q)/100};
  const bump=(p,r,up)=>{for(let k=0;k<3;k++){const d=room(p.x,p.z,up);if(d>=r)return;const e=.08,gx=room(p.x+e,p.z,up)-room(p.x-e,p.z,up),gz=room(p.x,p.z+e,up)-room(p.x,p.z-e,up),g=Math.hypot(gx,gz);if(g<1e-3)return;p.x+=gx/g*(r-d);p.z+=gz/g*(r-d)}};

  const airs=[];/* the light in the air, for whoever walks around in here: six directions at two heights on both storeys, and how high the floor is */
  {const a=B.subarray(Q.at.pr[0],Q.at.pr[0]+Q.at.pr[1]),W=156,H=96,d=new Uint8Array(W*H*4),M=2*2*24*26;/* color, direction, storey, height, z, x */
    for(let c=0;c<3;c++)for(let q=0;q<6;q++)for(let s=0;s<2;s++)for(let h=0;h<2;h++)for(let j=0;j<24;j++)for(let i=0;i<26;i++)d[(((s*2+h)*24+j)*W+q*26+i)*4+c]=a[(c*6+q)*M+((s*2+h)*24+j)*26+i];
    for(let s=0;s<2;s++)for(let h=0;h<2;h++)for(let q=0;q<6;q++)for(let j=0;j<24;j++)for(let i=0;i<26;i++)d[(((s*2+h)*24+j)*W+q*26+i)*4+3]=(floor(-4.2+i*.48,-4.2+j*.48,s===1)+2.2)/7*255;
    const t=new THREE.DataTexture(d,W,H,THREE.RGBAFormat);t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;U.tAir.value=t;airs.push(t);
    /* and the same by night, see lit above */const e=d.slice(),W0=[3.4,7.4,-5.2],B0=[-.334,-.558,.760];for(let s=0;s<2;s++)for(let h=0;h<2;h++)for(let j=0;j<24;j++)for(let i=0;i<26;i++){const q=[-4.2+i*.48-W0[0],floor(-4.2+i*.48,-4.2+j*.48,s===1)+.2+h*.9-W0[1],-4.2+j*.48-W0[2]],u=Math.max(0,q[0]*B0[0]+q[1]*B0[1]+q[2]*B0[2]),o=Math.hypot(q[0]-B0[0]*u,q[1]-B0[1]*u,q[2]-B0[2]*u),l=Math.hypot(...q),k=Math.max(Math.exp(-o*o/4.5)*clamp((13-u)/10),Math.exp(-l*l/12));for(let c=0;c<3;c++){const m=Math.sqrt([.92,.88,.98][c]*(1-k)+[.34,.42,.80][c]*k);for(let b=0;b<6;b++){const n=(((s*2+h)*24+j)*W+b*26+i)*4+c;e[n]=d[n]*m}}}
    const t2=new THREE.DataTexture(e,W,H,THREE.RGBAFormat);t2.magFilter=t2.minFilter=THREE.LinearFilter;t2.needsUpdate=true;airs.push(t2);
    /* and everything in between, mixed when it's needed */const f=new Uint8Array(d.length),t3=new THREE.DataTexture(f,W,H,THREE.RGBAFormat);t3.magFilter=t3.minFilter=THREE.LinearFilter;airs.push(t3);airs.day=d;airs.night=e}
  /* t: 0 day, 1 evening, 2 night, and everything in between. The light in the air is mixed anew only when it has changed enough for anybody to see */
  let now_=0,mixed=-9,air_=airs[0];const s_=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)};
  function light(t){if(t===now_)return;now_=t;const e=s_(0,1,t),n=s_(1.15,2,t),sun=1-s_(1.05,1.55,t);V.uDusk.value=e;V.uMoon.value=n;SUN.value.set(.060,.042,.022).lerp(TMP_.set(.092,.040,.012),e).multiplyScalar(sun);for(const m of sunny)m.visible=sun>.02;if(sunny[0])sunny[0].visible=sun>.5;
    let a=t<=0?airs[0]:t>=2?airs[1]:airs[2];if(a===airs[2]&&Math.abs(t-mixed)>.045){mixed=t;const{day:d,night:q}=airs,f=a.image.data,c=[1,lerp_(1,.86,e),lerp_(1,.76,e)];for(let i=0;i<f.length;i+=4){for(let b=0;b<3;b++)f[i+b]=d[i+b]*c[b]*(1-n)+q[i+b]*n;f[i+3]=d[i+3]}a.needsUpdate=true}
    if(airs.includes(U.tAir.value))U.tAir.value=a;air_=a}
  const TMP_=new THREE.Vector3(),lerp_=(a,b,k)=>a+(b-a)*k;
  return{light,get hour(){return now_},air:()=>air_,home,floor,bump,room,LOW,CEL,MID,BAL,TOP,gone:V.uGone.value,tris:I.length/3}})();
/* outside or inside: only one of the two is there */
const HAZY=scene.background,NIGHT=new THREE.Color(0x1d1838);
function goIn(v){country.visible=!v;coven.home.visible=v;U.uIn.value=v?1:0;scene.background=v?NIGHT:HAZY}

seed=2019408991; /* so everybody looks the way they always did */
/* ---------- characters ---------- */
const mesh=(o,mat)=>{const q=new THREE.Mesh(o.geo?o.geo():o,mat);q.castShadow=q.receiveShadow=true;if(mat.userData.edge){const h=new THREE.Mesh(q.geometry,mat.userData.edge);h.receiveShadow=true;h.renderOrder=2;q.add(h)}return q};
/* characters stay warm and flat like the reference: soft, neutral shade and a slightly thicker sunny edge */
const SOFT={side:THREE.DoubleSide,grain:.05,lift:1.35,turned:[.78,.74,.82],shaded:[.62,.74,.86],px:2.6};
const group=(x=0,y=0,z=0,...kids)=>{const g=new THREE.Group();g.position.set(x,y,z);if(kids.length)g.add(...kids);return g};
/* a soft dark spot where feet meet the ground */
const spotMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{},vertexShader:'varying vec2 q;void main(){q=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 q;void main(){float d=length(q);gl_FragColor=vec4(.13,.17,.20,.50*pow(max(0.,1.-d),1.35));}'});
const spotGeo=new THREE.CircleGeometry(1,20).rotateX(-Math.PI/2);
const spot=(rx,rz=rx)=>{const q=new THREE.Mesh(spotGeo,spotMat);q.scale.set(rx,1,rz);q.position.y=.024;q.renderOrder=1;return q};

/* ---- the witch ---- */
/* the witch. Whoever plays her decides how she looks: skin, eyes, hair, hat, clothes and what she has around her neck. She is made like the people in town, only with a hat and with points where cloth ends.
   dress(look) can be called at any time. The joints stay the same, so everything she does still fits, no matter what she wears */
