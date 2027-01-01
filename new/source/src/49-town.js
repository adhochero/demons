/* ================= the village goes about its day =================
   Everybody has a few places they go to and something to do at each of them. They walk there along the streets, look up when the witch comes by,
   and make way for her. The devil at her side scares them, the one made of their own fear most of all. But whoever has it around for a while gets used to it */
const TOWN=(()=>{
  const S=Math.sin,C=Math.cos,A=Math.abs,wrap=a=>Math.atan2(S(a),C(a)),lim=(v,a,b)=>v<a?a:v>b?b:v,soft=u=>{u=lim(u,0,1);return u*u*(3-2*u)};
  /* their own dice, so nothing they do changes a fight or what the devils in the wild are up to */
  let luck_=1+Math.floor(performance.now()*631)%2147483645;const die=()=>(luck_=luck_*16807%2147483647)/2147483647,rnd=(a,b)=>a+die()*(b-a);
  const xz=(r,f)=>[RT.x*r+F.x*f,RT.z*r+F.z*f],T={x:0,z:0},free=(x,z,r)=>{T.x=x;T.z=z;solid(T,r);return Math.hypot(T.x-x,T.z-z)<.03};
  const sight=(x,z,X,Z,r)=>{const l=Math.hypot(X-x,Z-z),n=Math.ceil(l/.3);for(let i=1;i<=n;i++)if(!free(x+(X-x)*i/n,z+(Z-z)*i/n,r))return false;return true};

  /* ---- the streets: corners, right and up from the square, and which ones you can walk between. tests/ways.py checks that nothing stands in the way ---- */
  const NODES={
    /* around the fountain */ q1:[-5.0,1.0],q2:[-4.2,4.0],q3:[0,4.8],q4:[4.4,0.6],q5:[5.6,-1.8],q6:[2.0,-6.6],q7:[-1.6,-5.6],q8:[-3.9,-2.4],
    /* south */ s1:[-0.6,-11.4],s2:[-0.4,-17.0],
    /* south-east */ e1:[8.6,-4.6],e2:[14.5,-9.2],e3:[20.5,-14.3],e4:[27,-19.5],/* around the back to the hunter's door */ e5:[14.5,-19.5],e6:[9.3,-20.5],
    /* south-west and around the bakery */ w1:[-8.8,-5.8],w2:[-12.4,-8.0],w3:[-16.2,-13.2],l1:[-20.8,-9.6],l2:[-24.2,-4],l3:[-23,1.6],l6:[-19.9,3.2],l4:[-17.2,5.4],l5:[-14.2,9.4],
    /* north-west */ n1:[-7.2,3.0],n2:[-11.6,5.6],n3:[-20.5,13.2],n4:[-28,16.4],
    /* north, behind the inn */ m1:[-10.8,13.2],m2:[-6.6,16.3],m3:[-2.6,13.2],m4:[0,10.2],/* the inn's door */ m5:[2.5,12.5],k1:[4.4,15.2],k2:[8.4,17.3],k3:[13.4,13.0],k4:[16.4,9.4],k5:[20.4,6.2],
    /* between the inn and the shop */ v1:[8.3,0.2],v2:[10.4,3.0],v3:[13.6,7.8],
    /* east, behind the shop */ t1:[19.6,-3.6],t2:[22.6,0.4],h1:[23.6,2.2],h2:[23.9,6.4],h3:[24.6,9.4],
    /* the lane: out of the village, past the gravedigger's hut and the church */ /* the farmer's door */ f1:[-9.64,-20.0],a1:[-22.6,-15.6],a2:[-26.9,-19.6],a3:[-29.4,-30],a4:[-29.8,-42],a5:[-28.9,-53],a6:[-30.2,-63.4],c1:[-26.6,-69.4],d1:[-34.6,-58.6],/* his herb bed, and his door */ d2:[-39.5,-62.5],d3:[-38.5,-57.5],
    /* to the gate of the churchyard, and in */ b1:[-25.6,-74.2],b2:[-18.6,-77.3],g2:[-14.1,-75.3],g3:[-10.7,-71.9],y1:[-8.5,-69.5]};
  const LINKS='q1-q2 q2-q3 q3-q4 q4-q5 q6-q7 q7-q8 q8-q1 q7-s1 s1-s2 q5-e1 e1-e2 e2-e3 e3-e4 e3-e5 e5-e6 q8-w1 q1-w1 w1-w2 w2-w3 w3-l1 l1-l2 l2-l3 l3-l6 l6-l4 l4-l5 l4-n2 q1-n1 n1-n2 n2-l5 l5-n3 n3-n4 l5-m1 m1-m2 m2-m3 m3-m4 m4-q3 m4-k1 m4-m5 k1-k2 k2-k3 k3-k4 k4-k5 k5-h1 h1-h2 h2-h3 w3-a1 s2-f1 a1-a2 a2-a3 a3-a4 a4-a5 a5-a6 a6-c1 a5-d1 d1-a6 d1-d2 d1-d3 c1-b1 a6-b1 b1-b2 b2-g2 g2-g3 g3-y1 e2-t1 t1-t2 t2-h1 q5-v1 e1-v1 v1-v2 v2-v3 v3-k4 q4-v1';
  const N={};for(const k in NODES){const[x,z]=xz(...NODES[k]);N[k]={x,z,to:[]}}
  for(const l of LINKS.split(' ')){const[a,b]=l.split('-'),d=Math.hypot(N[a].x-N[b].x,N[a].z-N[b].z);N[a].to.push([b,d]);N[b].to.push([a,d])}
  /* the shortest way from one corner to another */
  function route(a,b){const D={[a]:0},from={},open=new Set([a]);while(open.size){let k=null;for(const o of open)if(k===null||D[o]<D[k])k=o;if(k===b)break;open.delete(k);for(const[n,d]of N[k].to){const e=D[k]+d;if(D[n]===undefined||e<D[n]){D[n]=e;from[n]=k;open.add(n)}}}
    const l=[b];while(l[0]!==a&&from[l[0]])l.unshift(from[l[0]]);return l}

  /* ---- who lives here. gait: how much they bob, how much they waddle, how quick their steps are. The priest glides. A place: where they stand, where they look, what they do there, for how many seconds, and the corner next to it ---- */
  const WHO=/*SPOTS*/{
    baker:{walk:1.05,gait:[.040,.078,4.0],fear:'fire',day:[[-19.0,-7.2,-19.7,-5.2,'bake',23,36,'l1'],[-14.3,-4.4,-12.6,-8,'sell',23,38,'w2'],[0.8,-6.9,2.6,-7.2,'chat',15,23,'q6'],[1.0,7.7,2.6,6.9,'serve',10,17,'m4'],/* only as long as the mill stands still, see LINES.waits: next to the priest, and around the corner, where the priest doesn't hear it */[7.75,-0.75,6.4,-0.4,'chat',20,30,'v1',1],[9.1,1.5,8.0,0.2,'look',20,30,'v1',1]]},
    seamstress:{walk:1.0,gait:[.032,.034,5.2],fear:'spider',day:[[-1.75,-11.7,-0.6,-14.2,'sew',27,44,'q7'],[-2.3,-15.2,-2.4,-13.8,'hang',19,29,'s2'],[-3.0,-7.4,-5.0,-5.8,'look',13,21,'q7'],[2.6,4.9,4.1,4.4,'chat',15,25,'q3'],[9.2,-2.0,11.0,-0.5,'look',13,19,'e1']]},
    shepherd:{walk:1.15,gait:[.046,.046,4.0],fear:'storm',day:[[-26.6,17.0,-25,10,'sky',19,32,'n4'],[-3.8,-0.4,-1,0,'look',13,21,'q8'],[7.0,-2.0,5.2,-3.4,'look',13,19,'e1'],[25.4,-17.0,28,-24,'sky',17,27,'e4'],[-13.0,11.0,-12,5,'sky',15,23,'l5']]},
    farmer:{walk:.85,gait:[.036,.085,4.6],fear:'imp',day:[[3.2,-6.1,2.4,-10,'sell',32,52,'q6'],[3.2,-20.0,5.0,-21.8,'pick',23,36,'s2'],[1.5,-5.9,0.4,-4.6,'pick',15,23,'q6'],[10.4,-2.6,12.0,-1.0,'look',13,19,'e1']]},
    girl:{walk:2.3,gait:[.078,.050,3.7],fear:'dark',day:[[1.9,-3.3,0.2,-2.2,'cat',17,27,'q6'],[-12.2,-4.8,-13.4,-2.6,'look',10,17,'w2'],[9.4,-0.9,10.4,1.0,'look',10,17,'v1'],[2.0,-7.6,3.2,-8.6,'cat',15,23,'q6'],[1.6,9.3,2.7,7.7,'hop',8,15,'m4'],[-4.6,5.0,-5.2,6.4,'look',8,15,'q2']]},
    digger:{walk:.8,gait:[.030,.055,4.2],fear:'boss',day:[[-7.4,-68.6,-8.7,-68.1,'dig',29,46,'y1'],[-10.1,-69.1,-11.4,-68.9,'dig',25,38,'y1'],[-39.5,-61.2,-42.2,-58.9,'flower',25,38,'d2'],[-6.4,-66.3,-5.8,-65.1,'flower',19,29,'y1'],[-37.2,-57.6,-24,-66,'look',17,27,'d1']]},
    woodcutter:{walk:1.0,gait:[.052,.066,3.6],fear:'brute',day:[[26.9,6.6,28.1,7.4,'stack',21,34,'h2'],[-17.4,-7.2,-19.6,-5.6,'stack',15,23,'l1'],[7.6,2.0,8.4,3.4,'stack',15,23,'v1'],[21.0,4.0,22,-2,'look',15,23,'k5']]},
    innkeeper:{walk:1.05,gait:[.040,.062,4.4],fear:'hexer',day:[[1.7,8.3,2.6,6.9,'serve',15,23,'m4'],[4.2,5.8,4.1,4.4,'serve',15,23,'q3'],[6.3,3.7,5.0,5.0,'serve',13,21,'q4'],[1.0,11.3,1.6,5,'sell',19,32,'m4']]},
    priest:{walk:.8,gait:[.010,.010,4.0],fear:null,day:[[-23.0,-64.9,-31,-74,'pray',34,55,'c1'],[-25.9,-67.6,-32,-80,'sky',19,29,'c1'],[-12.5,-73.9,-8.1,-69.5,'pray',21,32,'g2'],[6.4,-0.4,-1,-3,'preach',25,38,'q5']]},
    hunter:{walk:1.2,gait:[.034,.040,3.9],fear:'snake',day:[[13.2,-10.6,20,-16,'watch',22,36,'e2'],[-11.0,-9.4,-14,-15,'watch',22,36,'w2'],[3.8,3.2,4.1,4.4,'chat',18,30,'q3'],[21.8,-1.6,28,-6,'watch',20,32,'t1']]}}/*END*/;
  /* where they live: right in front of the door, which way the door is, the corner next to it */
  const HOME={innkeeper:[4.32,10.34,3.11,'m5'],girl:[4.32,10.34,3.11,'m5'],baker:[-15.9,-4.84,-1.52,'w2'],seamstress:[-16.7,17.95,3.09,'n3'],shepherd:[-24.84,3.92,3.14,'l3'],farmer:[-11.08,-16.84,-3.04,'f1'],hunter:[8.36,-17.97,3.07,'e6'],woodcutter:[23.44,9.92,-1.53,'h3'],digger:[-38.7,-55.08,3.14,'d3'],priest:[-21.75,-65.85,3.14,'c1']};
  const folk=Object.keys(WHO).map((kind,i)=>{const w=WHO[kind];
    const day=w.day.map(([r,f,a,b,act,t0,t1,node,only])=>{const[x,z]=xz(r,f),[u,v]=xz(a,b);return{x,z,at:Math.atan2(u-x,v-z),act,t0,t1,node,only}}).concat((([r,f,a,node])=>{const[x,z]=xz(r,f);return[{x,z,at:a,act:'stand',t0:1e9,t1:1e9,node,only:1,home:true}]})(HOME[kind])),n=Math.floor(die()*day.filter(s=>!s.only).length),s=day[n];
    return{kind,w,i,day,n,o:null,x:s.x,z:s.z,yaw:s.at,v:0,t:rnd(1,s.t1),path:null,k:0,side:rnd(-.32,.32),act:s.act,since:rnd(0,6),phase:0,look:0,mood:'calm',hi:rnd(0,4),wave:0,stuck:0,scare:0,used:0,near:0,run:null,dodge:0,start:0,sx:0,sz:0,sv:0,shut:0,next:rnd(1,4),a:{ux:0,hx:0,hy:0,rx:0,lx:0,lz:0,y:0}}});

  /* ---- their bodies. They are made all at once while the screen is dark on her way out of the door, so nothing stutters later ---- */
  const body=p=>{p.o=art.folk(p.kind);p.o.k={h:p.o.tall};const g=p.o.g;g.position.set(p.x,art.lift(p.x,p.z),p.z);g.rotation.y=p.yaw;g.visible=false;art.country.add(g)};

  /* ---- setting off for the next place ---- */
  const nearest=p=>{let b=null,d=1e9;for(const k in N){const q=Math.hypot(N[k].x-p.x,N[k].z-p.z);if(q<d&&q<14&&sight(p.x,p.z,N[k].x,N[k].z,.24)){d=q;b=k}}return b};
  function setOff(p,n,from=p.day[p.n].node){const s=p.day[n],l=route(from,s.node),q=[];
    l.forEach((k,i)=>{const o=N[k],a=N[l[Math.max(0,i-1)]],b=i<l.length-1?N[l[i+1]]:s,h=Math.hypot(b.x-a.x,b.z-a.z)||1,x=o.x-(b.z-a.z)/h*p.side,z=o.z+(b.x-a.x)/h*p.side;q.push(free(x,z,.34)?{x,z}:{x:o.x,z:o.z})});
    q.push({x:s.x,z:s.z,end:true});
    /* they cut a corner when it only takes them back the way they came */
    while(q.length>1&&sight(p.x,p.z,q[1].x,q[1].z,.32))q.shift();p.path=q;p.k=0;p.n=n;p.stuck=0;p.since=0}
  /* mostly somewhere close by */
  function next_(p){const stay=LINES.waits(p);if(stay&&stay.length<2)return stay[0];const l=p.day.map((s,i)=>i===p.n||(stay?!stay.includes(i):s.only||sv.ch>11&&TOWNED.taken(p,s))?0:1/(6+Math.hypot(s.x-p.x,s.z-p.z)));let u=die()*l.reduce((a,b)=>a+b,0);for(let i=0;i<l.length;i++)if((u-=l[i])<0)return i;return(p.n+1)%l.length}
  const others=(p,f)=>{for(const o of folk)if(o!==p)f(o)};

  /* ---- what scares them: any devil that has gone berserk. The one that goes along with her they never get to see ---- */
  function threat(p){let b=null,bd=1e9;const see=(d,mad)=>{const x=d.g.position.x-p.x,z=d.g.position.z-p.z,q=Math.hypot(x,z),own=sv.ch<12&&d.kind===p.w.fear,big=(BESIDE.WIDE[d.kind]||.6)-.5,r=mad?8:big+(own?lerp(5.0,2.2,p.used):lerp(2.3,1.1,p.used));if(q-r<bd){bd=q-r;b={x,z,q,own,mad,r}}};
    for(const d of demons)if(d.mad&&!d.dead&&!d.stun)see(d,true);return b&&b.q<b.r+(p.run?1.3:0)?b:null}
  /* the best way to get away from it */
  function away(p,d){const a=Math.atan2(-d.x,-d.z);let best=null,bl=0;for(const o of[0,.5,-.5,1,-1,1.6,-1.6]){let l=0;while(l<2.4&&free(p.x+S(a+o)*(l+.4),p.z+C(a+o)*(l+.4),.3))l+=.4;const v=l*(1-A(o)*.2);if(v>bl){bl=v;best=a+o}}return bl>.5?best:null}

  /* ---- making way. She and the one at her side come along: they step to the side they are closest to, past both of them if there is no room in between, and to the other side if there is a wall ---- */
  const at={x:0,z:0,vx:0,vz:0,kind:null};
  function track(dt){const g=pet&&pet.g.visible?pet.g.position:null,k=g?pet.kind:null;if(g&&at.kind===k&&dt>0){const e=1-Math.exp(-14*dt),x=(g.x-at.x)/dt,z=(g.z-at.z)/dt,v=Math.hypot(x,z),c=v>12?0:1;at.vx+=(x*c-at.vx)*e;at.vz+=(z*c-at.vz)*e}else at.vx=at.vz=0;at.kind=k;if(g){at.x=g.x;at.z=g.z}}
  function aside(p){const l=[],h=P.position,add=(x,z,vx,vz,c)=>{const v=Math.hypot(vx,vz);if(v>.6)l.push({dx:p.x-x,dz:p.z-z,ux:vx/v,uz:vz/v,v,c,q:Math.hypot(p.x-x,p.z-z)-c})};
    add(h.x,h.z,vel.x,vel.z,p.kind==='baker'?.95:.84);if(at.kind)add(at.x,at.z,at.vx,at.vz,BESIDE.WIDE[at.kind]+.42);if(!l.length){p.dodge=0;return null}
    l.sort((a,b)=>a.q-b.q);const{ux,uz}=l[0],w=[];
    for(const m of l){if(m.ux*ux+m.uz*uz<.6)continue;const along=m.dx*ux+m.dz*uz;if(along>-(m.c-.4)&&along<m.c-.1+m.v*.42){const y=-(m.dx*uz-m.dz*ux);w.push([y-m.c,y+m.c])}}
    if(!w.length){p.dodge=0;return null}
    w.sort((a,b)=>a[0]-b[0]);let[lo,hi]=w[0];if(w[1]){if(w[1][0]<hi+.5)hi=Math.max(hi,w[1][1]);else if(w[1][0]<0&&w[1][1]>0)[lo,hi]=w[1]}
    if(lo>=0||hi<=0){p.dodge=0;return null}
    if(!p.dodge){p.dodge=-lo<hi?-1:1;const d=o=>o<0?lo-.1:hi+.1,ok=o=>sight(p.x,p.z,p.x+uz*d(o),p.z-ux*d(o),.26);if(!ok(p.dodge)&&ok(-p.dodge))p.dodge=-p.dodge}
    const k=Math.min(3.4,((p.dodge<0?-lo:hi)+.05)*9)*p.dodge;return[uz*k,-ux*k]}

  const move=(p,a,v,dt)=>{T.x=p.x+S(a)*v*dt;T.z=p.z+C(a)*v*dt;solid(T,.26);p.x=T.x;p.z=T.z};
  const turnTo=(p,a,k,dt)=>{p.yaw=wrap(p.yaw+wrap(a-p.yaw)*(1-Math.exp(-k*dt)))};
  function think(p,dt){if(p.led){p.led(p,dt);return}const h=P.position,hx=h.x-p.x,hz=h.z-p.z,q=Math.hypot(hx,hz),toHer=Math.atan2(hx,hz),hv=Math.hypot(vel.x,vel.z);let want=0,go=null;
    p.since+=dt;p.hi-=dt;p.wave=Math.max(0,p.wave-dt);
    const d=threat(p),out_=p.talk?null:SHUN.person(p,dt),eye_=SHUN.on&&(out_||p.run&&!d)?SHUN.near(p.x,p.z):null,to_=eye_?Math.atan2(eye_.x-p.x,eye_.z-p.z):0,watch=()=>{p.look+=(lim(wrap(to_-p.yaw),-1.1,1.1)-p.look)*(1-Math.exp(-9*dt))};
    /* it gets easier: after a while around it they only keep an eye on it */
    if(pet&&pet.g.visible){const g=Math.hypot(pet.g.position.x-p.x,pet.g.position.z-p.z);if(g<7)p.used=Math.min(1,p.used+dt/(pet.kind===p.w.fear?26:11));else if(g>30)p.used=Math.max(0,p.used-dt/60)}
    if(out_){if(!p.run){p.run={t:0,a:null};p.path=null;p.wave=0}p.run.own=true;p.scare=Math.min(1,p.scare+dt*6);if(out_.a!==null){go=out_.a;want=out_.v}turnTo(p,want?go:to_,14,dt);watch()}
    else if(d){if(!p.run){p.run={t:0,a:null};p.path=null;p.wave=0}const r=p.run;r.t-=dt;r.own=d.own||d.mad;p.scare=Math.min(1,p.scare+dt*5);if(r.t<=0){r.t=.25;r.a=away(p,d)}
      const face=Math.atan2(d.x,d.z);if(d.q<d.r&&r.a!==null){go=r.a;want=r.own?2.7:1.5}
      /* from their own fear they run. From the others they back off, with their eyes on it */
      turnTo(p,r.own&&want?go:face,8,dt);p.look+=(lim(wrap(face-p.yaw),-1.1,1.1)*(r.own&&want?.9:1)-p.look)*(1-Math.exp(-9*dt))}
    else if(p.run&&eye_&&eye_.q<15){/* far enough, but it isn't over. They stay there and don't take their eyes off it */p.scare=Math.max(.3,p.scare-dt*.3);turnTo(p,to_,5,dt);watch()}
    else if(p.run){/* gone. A moment to catch their breath, then back to what they were doing */p.scare=Math.max(0,p.scare-dt*.8);p.run.t=Math.min(0,p.run.t)-dt;p.look*=Math.exp(-3*dt);if(p.scare<=0){p.run=null;const k=nearest(p);if(k)setOff(p,p.n,k);else p.path=[{x:p.day[p.n].x,z:p.day[p.n].z,end:true}],p.k=0}}
    else if(p.talk){const a=toHer+lim(wrap(YAW-toHer),-.80,.80);turnTo(p,a,7,dt);p.look+=(lim(wrap(toHer-p.yaw),-.5,.5)*.6-p.look)*(1-Math.exp(-6*dt))}
    else if(p.path){const e=p.path[p.k],x=e.x-p.x,z=e.z-p.z,l=Math.hypot(x,z);go=Math.atan2(x,z);want=p.w.walk;
      if(e.end){if(l<.5)want*=.35+l;if(l<.09||p.since>120){p.path=null;const s=p.day[p.n];p.t=rnd(s.t0,s.t1);p.act=s.act;p.since=0;want=0;if(s.home)p.inside=1}}
      else if(l<.55)p.k++;
      if(want){/* she is in the way: they wait a moment, then walk around her */
        const u=wrap(toHer-go);if(q<1.35&&A(u)<1.0){p.stuck+=dt;if(p.stuck<1.1&&hv<1||q<.85)want=0;else go+=(u>0?-1:1)*1.05}else p.stuck=Math.max(0,p.stuck-dt*.5);
        for(const g of TOWNED.all){const d=g.on&&!g.pal.own?g.who[0].d:null;if(!d)continue;const a=d.g.position.x-p.x,b=d.g.position.z-p.z,m=Math.hypot(a,b),u=wrap(Math.atan2(a,b)-go);if(m<d.r+.95&&A(u)<1.05)go+=(u>0?-1:1)*1.15*lim((d.r+.95-m)/.4,0,1)}
        if(at.kind){const a=at.x-p.x,b=at.z-p.z,m=Math.hypot(a,b),w=BESIDE.WIDE[at.kind],d=wrap(Math.atan2(a,b)-go);if(m<w+.95&&A(d)<1.05)go+=(d>0?-1:1)*1.15*lim((w+.95-m)/.4,0,1)}
        /* two of them who meet keep to the right */
        others(p,o=>{const a=o.x-p.x,b=o.z-p.z,m=Math.hypot(a,b);if(m<1.0&&A(wrap(Math.atan2(a,b)-go))<1.1)go-=.75*(1-m)*2})}
      turnTo(p,p.path?go:p.yaw,7,dt);
      const n=q<3.4&&A(wrap(toHer-p.yaw))<1.7;p.look+=((n?lim(wrap(toHer-p.yaw),-1,1):0)-p.look)*(1-Math.exp(-5*dt))}
    else{const s=p.day[p.n],close=q<2.7&&!me.down;
      /* somebody else stopped by: they turn to each other */
      let mate=null;others(p,o=>{if(!o.path&&!o.run&&Math.hypot(o.x-p.x,o.z-p.z)<2.6)mate=o});p.mate=mate;
      const e=p.pal&&p.pal.t>now2?p.pal.eyes:null,ea=e?Math.atan2(e.x-p.x,e.z-p.z):0;let a=s.at;if(e)a=ea;else if(mate&&!close&&p.act!=='bake'&&p.act!=='dig')a=s.at+lim(wrap(Math.atan2(mate.x-p.x,mate.z-p.z)-s.at),-.45,.45);if(close&&q<1.9&&hv<1.5&&A(wrap(toHer-p.yaw))>.7)a=toHer;turnTo(p,a,4,dt);
      p.look+=(lim(e?wrap(ea-p.yaw):close?wrap(toHer-p.yaw):mate?wrap(Math.atan2(mate.x-p.x,mate.z-p.z)-p.yaw):0,-1.1,1.1)-p.look)*(1-Math.exp(-6*dt));
      /* they had to step aside: back to their place */
      const bx=s.x-p.x,bz=s.z-p.z,bl=Math.hypot(bx,bz);if(bl>(p.v>.05?.05:.18)&&!p.dodge&&p.start<=0&&q>1.05){go=Math.atan2(bx,bz);want=Math.min(p.w.walk*.7,bl*2.4)}
      /* they were taught manners: nobody walks off while she stands in front of them */
      if(!(close&&p.t<1.5&&p.since<60))p.t-=dt;
      if(p.t<=0){const n=next_(p);if(n===p.n)p.t=9;else setOff(p,n)}}
    /* a hello, once in a while. The priest doesn't wave */
    if(!d&&q<2.5&&p.hi<=0&&hv<3.4&&!p.run&&!me.down){p.hi=rnd(24,36);p.wave=p.kind==='priest'?0:1.5}
    p.v+=(want-p.v)*(1-Math.exp(-8*dt));if(p.v>.02&&go!==null)move(p,go,p.v,dt);
    /* somebody comes through: they step aside in time */
    const k=p.talk?null:aside(p),sx=k?k[0]:0,sz=k?k[1]:0;if(k&&hv>4.4&&!p.run)p.start=.5;
    p.start=Math.max(0,p.start-dt);const e=1-Math.exp(-16*dt);p.sx+=(sx-p.sx)*e;p.sz+=(sz-p.sz)*e;p.sv=Math.hypot(p.sx,p.sz);
    if(p.sv>.02){T.x=p.x+p.sx*dt;T.z=p.z+p.sz*dt;solid(T,.26);p.x=T.x;p.z=T.z}
    else if(q<.7&&q>.001&&!p.run){const k=Math.min(.7-q,1.6*dt);T.x=p.x-hx/q*k;T.z=p.z-hz/q*k;solid(T,.24);p.x=T.x;p.z=T.z}
    if(at.kind&&!p.run){const a=p.x-at.x,b=p.z-at.z,m=Math.hypot(a,b),R=BESIDE.WIDE[at.kind]*.8+.30;if(m<R&&m>.001){const k=Math.min(R-m,1.9*dt);T.x=p.x+a/m*k;T.z=p.z+b/m*k;solid(T,.24);p.x=T.x;p.z=T.z}}
    /* and around the ones that hang out in town */
    if(!p.run)for(const g of TOWNED.all){const d=g.on&&!g.pal.own?g.who[0].d:null;if(!d)continue;const a=p.x-d.g.position.x,b=p.z-d.g.position.z,m=Math.hypot(a,b),R=d.r*.85+.30;if(m<R&&m>.001){const k=Math.min(R-m,1.9*dt);T.x=p.x+a/m*k;T.z=p.z+b/m*k;solid(T,.24);p.x=T.x;p.z=T.z}}
    others(p,o=>{const a=p.x-o.x,b=p.z-o.z,m=Math.hypot(a,b);if(m<.72&&m>.001){const k=Math.min(.72-m,1.2*dt);T.x=p.x+a/m*k;T.z=p.z+b/m*k;solid(T,.24);p.x=T.x;p.z=T.z}})}

  /* ---- what it looks like. t: seconds since they started. ux: bends forward, hx: head down, hy: head to the side, rx, lx: arms, lower than 0 is up ---- */
  const beat=(t,a,b)=>soft((t-a)/.28)*(1-soft((t-b)/.28)),ACT={
    /* he pushes the bread in, but he can't look */
    bake(t,o){const u=t%6.4,k=beat(u,.6,2.6);o.ux=.16*k;o.rx=-.30*k;o.hy=-.95*k;o.hx=-.05*k;o.mood=k>.4?'blink':u>4.2&&u<5?'scared':'calm'},
    sell(t,o){const u=t%7;o.rx=-.42*beat(u,1,2.1);o.hx=.10*beat(u,1.2,1.7)+.10*beat(u,2.3,2.7);o.hy=.28*S(t*.55);if(u>1&&u<3.2)o.mood='happy'},
    /* ---- together with one of the devils, after the end ---- */
    looks(t,o){o.hx=.10+.04*S(t*1.4);o.hy=.08*S(t*.8);o.ux=.03;o.mood='happy'},
    throws(t,o){const a=beat(t,-.2,.34),b=beat(t,.40,1.0);o.rx=.50*a-1.75*b;o.ux=-.07*a+.12*b;o.hx=-.12*b;o.mood='happy'},
    /* with the other hand, for those who are holding on to something */
    throwsL(t,o){const a=beat(t,-.2,.34),b=beat(t,.40,1.0);o.lx=.50*a-1.85*b;o.lz=-.16*b;o.ux=-.07*a+.12*b;o.hx=-.12*b;o.mood='happy'},
    petsL(t,o){const k=soft(t/.5);o.ux=.28*k;o.lx=(-1.20+.22*S(t*5.2))*k;o.hx=.12*k;o.mood='happy'},
    claps(t,o){const u=A(S(t*8.5));o.rx=-1.05-.30*u;o.lx=-1.05-.30*u;o.lz=.12;o.hx=.04+.05*S(t*4.2);o.y=.022*u;o.mood='happy'},
    pets(t,o){const k=soft(t/.5);o.ux=.26*k;o.rx=(-1.15+.20*S(t*5.2))*k;o.hx=.12*k;o.mood='happy'},
    jumps(t,o){o.y=.20*A(S(t*6.2));o.lx=-2.3;o.lz=-.30;o.rx=-2.3;o.hx=-.10;o.mood='happy'},
    hides(t,o){const k=soft(t/.3);o.rx=-2.15*k;o.lx=-2.15*k;o.lz=.42*k;o.hx=.22*k;o.mood='blink'},
    sorry(t,o){const k=beat(t,.4,2.3);o.ux=.44*k;o.hx=.24*k;o.mood=k>.3?'blink':'calm'},
    zapped(t,o){const k=t<.7?1:0;o.y=.03*A(S(t*40))*k;o.lx=-2.3*k;o.lz=-.45*k;o.rx=-1.1*k;o.hx=t>.8?-.10+.07*A(S(t*9)):0;o.mood=k?'scared':'happy'},
    laughs(t,o){o.hx=-.14+.10*A(S(t*8));o.ux=-.05+.05*A(S(t*8));o.y=.02*A(S(t*8));o.mood='happy'},
    oops(t,o){const k=soft(t/.2);o.lx=-2.2*k;o.lz=-.30*k;o.rx=-1.6*k;o.hx=.12;o.mood='scared'},
    /* he can look now */
    oven(t,o){const u=t%6.4,k=beat(u,.6,2.6);o.ux=.16*k;o.rx=-.30*k;o.hx=.08+.04*S(t);o.mood=u>2.9?'happy':'calm'},
    sky2(t,o){const u=t%8,k=beat(u,.6,4.8);o.hx=-.34*k;o.hy=.5*S(t*.9)*k;o.ux=-.05*k;o.mood=u>2?'happy':'calm'},
    stack2(t,o){const u=t%6.4,k=beat(u,.5,2.6);o.ux=.34*k;o.hx=.06*k;if(u>4)o.mood='happy'},
    /* at her door */
    knock(t,o){const u=t%8,k=beat(u,.3,1.5);o.rx=-(1.5+.32*A(S(u*10)))*k;o.ux=.05*k;o.hy=u>2.3?.55*S((u-2.3)*1.1):0;o.hx=.04;o.y=u>5.4&&u<7?.03*A(S(t*4.2)):0},
    /* outside her door: from one foot to the other, and is that a noise? */
    wait(t,o){const u=t%7.4;o.y=.035*A(S(t*2.1))*(u<3?1:0);o.hy=.55*S(t*.8);o.hx=.05;if(u>4&&u<6){o.mood='scared';o.ux=-.07;o.rx=-.35*beat(u,4,5.6)}},
    /* somebody who waits for you */
    stand(t,o){const u=t%9;o.hy=.12*S(t*.7);o.hx=.02+.03*S(t*1.3);o.y=.008*A(S(t*2.1));if(u>5&&u<7.6)o.mood='happy'},
    chat(t,o){const u=t%4.6;o.hx=.13*A(S(t*3.2))*beat(u,.2,2.0);o.rx=-.35*beat(u,.4,1.7);o.hy=.12*S(t*.8);if(u>3.2&&u<4.3)o.mood='happy'},
    sew(t,o){const u=t%9;o.hx=u<7?.24:-.02;o.rx=u<7?-.30*Math.max(0,S(t*3.3)):0;o.ux=u<7?.05:0;if(u>7.4&&u<8.6)o.mood='happy'},
    hang(t,o){const u=t%5.2,k=beat(u,.3,3.2);o.rx=-1.35*k+.10*k*S(t*6);o.hx=-.20*k;o.ux=-.03*k+.16*beat(u,3.7,4.7)},
    pick(t,o){const u=t%6,k=beat(u,.5,3.8);o.ux=.46*k+.05*k*S(t*3);o.hx=.10*k;o.rx=-.35*k*(.6+.4*S(t*3));if(u>4.3&&u<5.6)o.mood='happy'},
    look(t,o){o.hy=.42*S(t*.7);o.hx=.08+.07*S(t*1.1)},
    /* is that a cloud? */
    /* anything moving out there? */
    watch(t,o){const u=t%9,k=beat(u,1,5.2);o.lx=-2.0*k;o.lz=.35*k;o.hy=.65*S(t*.6);o.hx=-.04*k},
    sky(t,o){const u=t%8,k=beat(u,.6,4.8);o.hx=-.38*k;o.hy=.6*S(t*.9)*k;o.ux=-.05*k;if(k>.5&&u>2)o.mood='scared'},
    cat(t,o){const u=t%6.5,k=beat(u,.3,4.9);o.ux=.24*k;o.hx=.06*k+.05*S(t*2.2);o.y=u>5.2?.10*A(S((u-5.2)*7.2)):0;o.mood=u>2?'happy':'calm'},
    hop(t,o){const u=t%3.4;o.y=u<1.8?.13*A(S(u*5.2)):0;o.hy=.3*S(t*1.3);if(u<2.2)o.mood='happy'},
    dig(t,o){const u=t%9.6;if(u<7.2){const k=u%2.4,b=beat(k,.35,1.2);o.ux=.10+.36*b;o.hx=.08;o.rx=.24*b-.20*beat(k,1.5,2.0)}else{o.hx=-.12;o.hy=.4*S((u-7.2)*2.4);o.mood=u>8.3?'scared':'calm'}},
    flower(t,o){const u=t%7,k=beat(u,.4,5);o.ux=.40*k;o.hx=.16*k},
    stack(t,o){const u=t%6.4,k=beat(u,.5,2.2);o.ux=.34*k;o.hx=.06*k;o.hy=u>3.2?.7*S((u-3.2)*1.9):0;if(u>4.4&&u<5.4)o.mood='scared'},
    serve(t,o){const u=t%6.2;o.ux=.13*beat(u,.6,2);o.rx=.16*beat(u,.6,2);o.hx=.14*beat(u,2.4,2.8)+.14*beat(u,3.1,3.5);if(u>1.6&&u<4.4)o.mood='happy'},
    /* every now and then he feels it looking at him */
    pray(t,o){const u=t%8.6,k=beat(u,6.2,7.7);o.hx=.30*(1-k)-.42*k;o.hy=.35*k*S(t*2.1);if(k>.4)o.mood='scared';else if(u<5.8)o.mood='blink'},
    preach(t,o){o.hy=.6*S(t*.8);o.hx=-.06+.09*A(S(t*2.6));o.y=.02*A(S(t*2.6));o.ux=.07*S(t*1.3);if(t%9>7.6){o.hx=-.4;o.mood='scared'}}};
  function pose(p,dt){const o=p.o,W={ux:0,hx:0,hy:0,rx:0,lx:0,lz:0,y:0,mood:'calm'},v=Math.max(p.v,p.sv),k=Math.min(v/p.w.walk,1.5),g=o.g,q=Math.hypot(P.position.x-p.x,P.position.z-p.z);
    if(p.talk){const t=TALK.s,w=TALK.talks()?t.speaks:0;W.mood=TALK.talks()?t.mood:'calm';W.hx=(.02+.07*A(S(now2*4.6)))*w;W.hy=.10*S(now2*1.7)*w;W.rx=-.34*A(S(now2*1.9))*w;W.ux=t.mood==='scared'?-.05*w:.03*w}
    else if(p.run){/* shaking all over */W.mood='scared';W.ux=-.10;W.y=p.v<.3?.012*A(S(now2*38)):0;W.rx=-.30*p.scare;W.lx=-.45*p.scare}
    else if(p.start>0){/* she nearly ran into them */W.mood='scared';W.ux=-.12;W.lx=o.arms[0]?-.7:0}
    else if(p.wave>0&&p.kind==='priest'){/* a slow nod is all he has for a witch */W.hx=.26*beat(1.5-p.wave,.1,.7)}
    else if(p.wave>0){W.mood='happy';const u=1.5-p.wave;W.lx=o.arms[0]?-2.3*beat(u,0,1.15):0;W.lz=o.arms[0]?-(.42+.32*S(u*13))*beat(u,.05,1.1):0;W.hx=-.06+.14*A(S(u*4.2));W.y=p.kind==='girl'||!o.arms[0]?.10*A(S(u*7)):0}
    else if(!p.path&&p.v<.25&&!p.talk){const u_=p.pal&&p.pal.t>now2?p.pal:null;ACT[u_?u_.act:p.act](u_?now2-u_.at:p.since,W);/* when she's right there they stop and look at her, and only now and then go on */if(q<2.5&&p.act!=='bake'&&!u_){const c=.35;W.ux*=c;W.hy*=c*.4;W.hx*=c;W.rx*=c;if(W.mood==='blink')W.mood='calm'}}
    /* two of them side by side: they talk, one after the other */
    if(!p.run&&!p.path&&p.mate&&!(p.pal&&p.pal.t>now2)&&p.wave<=0&&p.v<.25&&q>2.5&&!/bake|dig|hang|pick/.test(p.act)){const T=3.2,n=Math.floor(now2/T),u=now2-n*T;W.hy*=.3;W.ux*=.4;if((n+(p.i<p.mate.i?1:0))%2){W.hx=.04+.10*A(S(u*4.5));W.rx=-.32*beat(u,.3,2.2);W.mood=u>2.2?'happy':'calm'}else{W.hx=.13*beat(u,1.2,1.6);W.rx=0;W.mood='calm'}}
    if(!p.run&&!p.talk&&!p.led&&!p.actor&&p.wave<=0&&!TUTOR.on&&sv.ch>0&&sv.ch<12&&p.kind!=='hunter'){const T_=TUTOR.tale.uneasy?9:16,u=(now2+p.i*T_*.37)%T_,w=p.worry>now2;if(w||u<1.7&&p.v<.3){const k=w?1:soft(u/.18)*(1-soft((u-1.4)/.3));if(k>.4)W.mood='scared';W.ux-=.05*k;W.hx=W.hx*(1-k)-.04*k;W.hy=W.hy*(1-k)+(w?.30:.62)*k*S(w?now2*3.1:u*5.2);W.rx*=1-k*.7;if(p.kind!=='baker'||!w)W.y*=1-k}}
    if(pet&&!p.run&&p.used>.05&&p.used<1&&W.mood==='happy'&&Math.hypot(pet.g.position.x-p.x,pet.g.position.z-p.z)<4)W.mood='calm';
    if(p.wear)p.wear(W);const e=1-Math.exp(-11*dt),a=p.a;for(const n of['ux','hx','hy','rx','lx','lz','y'])a[n]+=(W[n]-a[n])*(n==='y'?1-Math.exp(-30*dt):e);
    const[bob,sway,step]=p.w.gait;p.phase+=v*dt*step;const s=S(p.phase),c=C(p.phase),b=S(now2*2.1+p.i*1.7);
    if(o.legs)o.legs.forEach((l,i)=>{const m=i?1:-1;l.rotation.x=m*c*.52*Math.min(k,1.2);l.position.y=l.userData.y+Math.max(0,-m*s)*.06*Math.min(k,1.2)});
    o.up.position.y=A(s)*bob*k+b*.005+a.y;o.up.rotation.set(a.ux+.04*k,0,s*sway*k);
    if(o.arms[0]){o.arms[0].rotation.x=a.lx+c*.34*k;o.arms[0].rotation.z=a.lz-b*.012}
    if(o.arms[1])o.arms[1].rotation.x=a.rx-c*.10*k;
    const near=p.look;o.head.rotation.set(a.hx-a.ux*.5+(q<2.6&&!p.path?-.04:0),lim(near+a.hy*(1-Math.min(1,A(near))),-1.25,1.25),-s*sway*.8*k);
    o.lean(C(p.yaw+o.head.rotation.y-YAW));
    /* faces: what they feel, and a blink every few seconds */
    p.next-=dt;if(p.next<0){p.shut=.13;p.next=1.8+die()*3.6}p.shut-=dt;o.show(p.shut>0&&W.mood!=='happy'?'blink':W.mood);
    g.position.set(p.x,typeof p.y==='number'?p.y:art.lift(p.x,p.z),p.z);g.rotation.y=p.yaw;if(p.after)p.after()}

  /* the hunter is out there somewhere until the mill turns again. late: somebody who still has to walk all the way back here, and for how long */
  const absent=p=>!p.led&&(TUTOR.tale.hides(p)||!!p.inside||p.late>0);
  /* and then they come up the road, as soon as nobody is looking at that spot */
  function comes(p){const s=N.s2,[a,b]=onScreen(s.x,.8,s.z);if(a>-50&&a<cw+50&&b>-70&&b<ch+90)return false;p.late=0;T_.back(p);p.x=s.x;p.z=s.z;p.t=0;setOff(p,0,'s2');return true}
  /* the places for the two of them */
  for(const g of TOWNED.all){const q=g.pal,p=q.w&&folk.find(o=>o.kind===q.w);if(!p)continue;if(q.me){const[r,f,a,b,node]=q.me,[x,z]=xz(r,f),[u,v]=xz(a,b);q.n=p.day.length;p.day.push({x,z,at:Math.atan2(u-x,v-z),act:'looks',t0:20,t1:35,node,only:1})}q.spot=p.day[q.n]}
  /* ---- home, when it gets dark, and out again in the morning ---- */
  const homeOf=p=>(p.far||p.day).findIndex(s=>s.home),goesIn=p=>{p.inside=2;p.path=null;if(p.x<9e3&&p.o&&p.o.g.visible&&!room&&Math.hypot(p.x-P.position.x,p.z-P.position.z)<30)SND.play('door',{x:p.x,z:p.z,v:.5,r:1.12})};
  function home(now){for(const p of folk){if(p.inside)continue;if(now||room&&!p.led){p.inside=2;continue}if(p.led||p.far)continue;const i=homeOf(p);/* the closest corner, and off they go, not all at once */p.goes=rnd(1,14);p.going=i}}
  function morning(){for(const p of folk){p.inside=0;p.goes=0;p.going=undefined;if(p.led)continue;if(p.far){p.day=p.far;p.far=null}const l=p.day.map((s,i)=>i).filter(i=>!p.day[i].only),n=l[Math.floor(die()*l.length)],s=p.day[n];Object.assign(p,{n,x:s.x,z:s.z,yaw:s.at,path:null,run:null,scare:0,act:s.act,t:rnd(3,s.t1),since:0,stuck:0,v:0});if(p.o)p.o.g.visible=false}}
  /* on their way home. Somebody she's talking to, or who has something to tell her, stays until that's done */
  function homeward(p,dt){if(p.inside===1){p.w_=(p.w_||0)+dt;if(p.w_>.35){p.w_=0;goesIn(p)}return}if(DAY.day||p.inside||p.led||p.talk||p.run||TUTOR.tale.stays(p))return;if(p.goes>0){p.goes-=dt;return}const i=homeOf(p);if(i<0||p.n===i&&p.path)return;/* far away, and she doesn't see it: they're home already */if(room||Math.hypot(p.x-P.position.x,p.z-P.position.z)>46){p.inside=2;return}const k=nearest(p)||p.day[p.n].node;if(k)setOff(p,i,k);else p.inside=2}
  const T_={folk,ACT,home,morning,HOME,NODES,N,route,setOff,absent,pose,tools:{move,turnTo,sight,nearest},late(p,t){p.late=t},
    step(dt){track(dt);for(const p of folk){if(p.late>0&&(p.led||(p.late-=dt)<=0&&!comes(p)))p.late=p.led?0:1;homeward(p,dt);if(p.inside!==1&&absent(p)){if(p.x<9e3){if(!p.far)p.far=p.day;p.x=p.z=1e4;p.path=null;if(p.o)p.o.g.visible=false}continue}if(p.x>9e3&&!p.led)this.back(p);/* shown: a scene somewhere else, with the camera there and her at home */const q=p.shown?0:Math.hypot(p.x-P.position.x,p.z-P.position.z);if(q>90)continue;if(!(told&8)&&q<6.5&&LINES.about(p)&&!TALK.on()){told|=8;say((/seamstress|farmer|girl|innkeeper/.test(p.kind)?'She has something on her mind. Tap her':'He has something on his mind. Tap him')+' to talk.',4.5)}think(p,dt);if(p.o){const v=q<34&&!p.hid;if(p.o.g.visible!==v)p.o.g.visible=v;if(v)pose(p,dt)}}},
    /* somebody goes to see her and waits outside her door. Nobody sees them walk there or back */
    send(p,x,z,at){if(!p.far){p.far=p.day}p.day=[{x,z,at,act:'wait',t0:1e9,t1:1e9,node:null}];Object.assign(p,{n:0,x,z,yaw:at,path:null,run:null,scare:0,act:'wait',t:1e9,since:0,stuck:0,v:0,hi:0})},
    back(p){if(!p.far)return;p.day=p.far;p.far=null;const w=JOBS.stop(p),n=w>=0?w:Math.floor(die()*p.day.filter(s=>!s.only).length),s=p.day[n];if(w>=0&&p.x<9e3&&p.o&&p.o.g.visible){Object.assign(p,{run:null,scare:0,stuck:0,k:0});const k=nearest(p);if(k)setOff(p,w,k);else Object.assign(p,{n:w,since:0,path:[{x:s.x,z:s.z,end:true}]});return}Object.assign(p,{n,x:s.x,z:s.z,yaw:s.at,path:null,run:null,scare:0,act:s.act,t:rnd(3,s.t1),since:0,stuck:0,v:0});if(p.o)p.o.g.visible=false},
    /* she goes outside */
    arrive(){for(const p of folk){if(!p.o)body(p);const stay=LINES.waits(p);if(!stay&&!p.run&&!p.far&&sv.ch>11&&TOWNED.taken(p,p.day[p.n])){const n=next_(p),s=p.day[n];Object.assign(p,{n,x:s.x,z:s.z,yaw:s.at,path:null,act:s.act,t:rnd(s.t0,s.t1),since:0,stuck:0})}if(stay&&!stay.includes(p.n)&&!p.run){const n=stay[0],s=p.day[n];Object.assign(p,{n,x:s.x,z:s.z,yaw:s.at,path:null,act:s.act,t:rnd(s.t0,s.t1),since:0,stuck:0})}}},
    /* a tap on somebody: they say hello */
    tap(x,y){let b=null,bd=1e9;for(const p of folk){if(!p.o||!p.o.g.visible)continue;const q=tapOn(p.o,x,y);if(q<bd&&Math.hypot(p.x-P.position.x,p.z-P.position.z)<9){bd=q;b=p}}if(!b||b.run&&unrest())return false;/* she meant the devil next to them */if(TOWNED.all.some(g=>{const d=g.on&&g.who[0].d;return d&&!d.vow&&tapOn(d,x,y)<bd}))return false;if(b.run){b.run=null;b.scare=0}if(pet&&pet.mode==='follow'&&tapOn(pet,x,y)<bd)return false;if(TALK.ask(b))return true;b.hi=rnd(24,36);b.wave=1.5;return true}};return T_})();

