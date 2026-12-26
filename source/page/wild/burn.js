/* ================= burning up =================
   What the hunter kills doesn't stay. It turns black from the top down, the edge glows, and what's left drifts off as sparks and ash.
   d.ash: how far it is, 0 to 1. The skin does the rest: more than 1 on uFear is fire */
const pyre=[];
const outline=(d,v)=>d.g.traverse(o=>{if(o.isMesh&&o.material===d.ms[0].userData.edge)o.visible=v}),shade_=(d,v)=>d.g.traverse(o=>{if(o.isMesh&&o.material===d.ms[0])o.castShadow=v});
/* wait: how long until it catches fire */
function burnUp(d,then,wait=0){fogOff(d);d.ash=0;d.fear=0;d.dark.value=1;pyre.push({d,then,T:1.75,s:0,wait})}
function pyreStep(dt){for(let i=pyre.length;i--;){const q=pyre[i],d=q.d,p=d.g.position,h=d.k.h;if(q.wait>0){q.wait-=dt;continue}if(!d.ash)outline(d,false);d.ash=Math.min(1,d.ash+dt/q.T);d.dark.value=1+d.ash;if(d.ash>.5&&!q.dark){q.dark=true;shade_(d,false)}
    /* sparks where it's burning right now, and flakes that float away */
    q.s+=dt*62;while(q.s>1){q.s--;const a=dice()*6.283,r=d.r*(.3+dice()*.75),y=h*Math.max(.08,1.05-d.ash*1.15)*(.75+dice()*.4);art.spark(p.x+Math.sin(a)*r,p.y+y,p.z+Math.cos(a)*r,[0xffc24a,0xff8a30,0xffe9a0,0x3a2a30,0xff6a2a,0x2a1a22][dice()*6|0],1,1.3+dice()*1.1,.05+dice()*.045)}
    if(d.ash>=1){pyre.splice(i,1);unburn(d);d.g.visible=false;if(q.then)q.then()}}}
/* the next one that gets this body shouldn't be on fire */
function unburn(d){d.ash=undefined;d.dark.value=0;outline(d,true);shade_(d,true)}
