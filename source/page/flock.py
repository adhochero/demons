# The shepherd's sheep. Whoever walks behind her comes along wherever she goes, and there are two storm devils by the last three sheep: she can keep one, there's always one left that trots along with them. Runs after dash.py
# one she has kept isn't out there any more. The quest used to wait for it to calm down
r("for(let i=mine.length;i--;){const h=mine[i];if(h.gone)away(h)}","for(let i=mine.length;i--;){const h=mine[i];/* gone home, or with her */if(h.gone||h.d&&h.d.dead>1e8){if(!h.gone)h.kept=true;away(h)}}")
r("const alive=h=>!!h&&!!h.d&&mine.includes(h),","const /* she has kept it, so it isn't out there any more */kept_=h=>!!h&&(!!h.kept||!!h.d&&h.d.dead>1e8),alive=h=>!!h&&!!h.d&&!kept_(h)&&mine.includes(h),")
r("CLOUD=[130.4,48.8];","CLOUD=[130.4,48.8],/* and its friend, behind the sheep */PAL_=[127.3,43.1];")
r("    const COUNT=n=>[...(n>9?[['… eight, nine, ten! All there.','happy',[['Didn’t you say nine?',()=>[['Nine, ten. They never stand still.','happy'],","    const COUNT=n=>[...(n>9?[[n>10?'… nine, ten, eleven! All there.':'… eight, nine, ten! All there.','happy',[['Didn’t you say nine?',()=>[[(n>10?'Nine, eleven.':'Nine, ten.')+' They never stand still.','happy'],")
# where she has walked: from one place to somewhere else entirely there's no path
r("if(!l||Math.hypot(l.x-you.x,l.z-you.z)>.3){steps_.unshift({x:you.x,z:you.z});if(steps_.length>90)steps_.pop()}},","const m=l?Math.hypot(l.x-you.x,l.z-you.z):9;if(m>5)steps_.length=0;if(m>.3){steps_.unshift({x:you.x,z:you.z});if(steps_.length>90)steps_.pop()}},/* somebody who walks d metres behind her. Whoever has fallen back goes to the closest spot of her path first and then along it, so nobody runs into a wall. l: how far it still is */follows=(p,d)=>{const n=Math.min(steps_.length-1,Math.round(d/.3));if(n<0)return{x:you.x,z:you.z,l:0};let b=n,m=1e9;for(let j=n;j<steps_.length;j++){const e=gap(steps_[j],p);if(e<m-.05){m=e;b=j}}const q=steps_[m>1.2?b:Math.max(n,b-5)];return{x:q.x,z:q.z,l:gap(q,p)+(b-n)*.3}},")
r("line=[];let cloud=null,said=0;while(!again_","line=[];let cloud=null,other=null,late_=0,wait_=0;while(!again_")
cut("      const join=b=>{b.lost=0;b.tame=true;line.push(b);","      for(;;){treads();const inside=room||me.down;","""      /* too far behind, or stuck on something: they come running, from where she can't see */
      const comes=p=>!room&&!me.down&&!trip&&!acts&&!unrest()&&unseen(p)?from(you,9,17,0,false,line):null;
      const join=b=>{b.lost=0;b.tame=true;line.push(b);const i=line.length-1;b.own=(function*(){let x=b.x,z=b.z,t=0;for(;;){const q=b.goal?{x:b.goal.x,z:b.goal.z,l:gap(b,b.goal)}:follows(b,1.25+i*.72);if(q.l>.35){b.nodT=b.lieT=b.lookT=0;b.to={x:q.x,z:q.z,v:lim(q.l*1.7,.7,7),near:.2}}
        if((t+=.12)>1.4){b.jam=q.l>2.5&&Math.hypot(b.x-x,b.z-z)<.5;x=b.x;z=b.z;t=0}yield .12}})();b.gen=b.own;b.wait=0};
      /* the storms like the sheep, and trot along at the very end of the line */
      const idle=h=>tamed(h)&&!h.d.offer&&!h.d.vow&&!h.d.bye&&!HUG.with(h.d)&&h.d.mind.busy<3;
      const trots=(h,n)=>{h.joined=true;const d=h.d;WILD.start(d,(function*(){const m=d.mind,p=d.g.position;yield 1+n*.4;WILD.mark(d,'heart');yield .3;for(;;){const q=h.goal?{x:h.goal.x,z:h.goal.z,l:gap(p,h.goal)}:follows(p,1.25+(line.length+n)*.72+.5);if(!h.goal&&gap(p,you)>18){const u=comes(p);if(u){p.x=u.x;p.z=u.z}}if(q.l>.5)WILD.do.send(d,q.x,q.z,lim(q.l*1.7,.7,7),.3);else{m.go=null;if(h.goal)m.aim=YAW-.25}yield 0}})(),4)};
""")
cut("          if(g===2){if(near(...CLOUD,46)&&!alive(cloud)","        if(!bell_&&(cur==='sheep'||!cur)){","""          if(g===2&&!did('cloud'))continue;
          if(!unrest()&&l.some(b=>b.lost&&gap(b,you)<3.4)){for(const b of l)join(b);const k=line.length;yield .1;if(quietly()||sayT>0)say(k<9?k+' of nine. They stay close to you.':'All nine! Back to the signpost.',3.4);if(k>8)goto_(...FOLD,'the shepherd')}}
        for(const b of line)if(b.gen!==b.own){b.gen=b.own;b.wait=Math.min(b.wait,.1)}
        if(inside)late_=.9;else if((late_-=D)<=0){late_=.3;for(const b of line)if(!b.goal&&(b.jam&&gap(b,you)>6||gap(b,you)>18)){const q=comes(b);if(q){b.x=q.x;b.z=q.z;b.to=null;b.jam=false}}}
        /* two storms by the last three sheep. One of them has gone berserk, the other one is hiding from it. She can keep one of them, and the other one is still there for the sheep. Also when the page has been closed in between */
        if(!inside&&near(...CLOUD,46)){const f=!did('cloud');if(!alive(cloud)&&!kept_(cloud)&&(f||kept_(other))){cloud=devil('storm',...CLOUD,f?{fear:1,hp:265,wakes:8.5}:{});cloud.friend=!f}if(!alive(other)&&!kept_(other)){other=devil('storm',...PAL_);other.friend=!f;other.keeps_=f}}
        if(!did('cloud')&&cloud){if(cloud.friend||kept_(cloud)){note('cloud');if(other){other.friend=true;other.keeps_=false;if(idle(other)&&alive(cloud)){const d=other.d,p=cloud.d.g.position;WILD.start(d,(function*(){yield 1;WILD.mark(d,'heart');yield*WILD.do.go(d,p.x,p.z,3.4,1.5,5)})(),3)}}}else hot(cloud)}
        for(const h of[cloud,other])if(h&&h.joined&&(!tamed(h)||h.d.mind.busy<3&&!h.d.offer&&!h.d.vow&&!HUG.with(h.d)))h.joined=false;
        if(line.includes(L[6]))for(const h of[cloud,other])if(h&&!h.joined&&idle(h))trots(h,[cloud,other].filter(o=>o&&o!==h&&o.joined).length);
""")
r("        if(line.length===9&&near(...FOLD,5.2)&&free_())break;yield 0}","        /* the last ones still have to catch up */if(line.length===9&&near(...FOLD,5.2)&&free_()){if(line.every(b=>gap(b,you)<13)||(wait_+=D)>5)break}yield 0}")
r("yield*staged(function*(){const c=tamed(cloud)&&gap(cloud.d.g.position,you)<26,SP=","const more=[cloud,other].filter(h=>tamed(h)&&h.joined&&gap(h.d.g.position,you)<26);yield*staged(function*(){const SP=")
r("if(c)cloud.goal=at(FOLD[0]+1.75,FOLD[1]+.15);","more.forEach((h,i)=>{h.goal=at(FOLD[0]+1.75+i*.95,FOLD[1]+.15)});")
r("if(c)WILD.mark(cloud.d,'note');SCENE.free();hold=false;TALK.forget(E);lines=COUNT(c?10:9);","for(const h of more)if(tamed(h))WILD.mark(h.d,'note');SCENE.free();hold=false;TALK.forget(E);lines=COUNT(9+more.length);")
r("E.idle=()=>[['Ten sheep and no storm. What a day!','happy']];if(alive(cloud)){cloud.d.home={x:cloud.d.g.position.x,z:cloud.d.g.position.z};fades(cloud)}fearT=0;","E.idle=()=>[[(more.length>1?'Eleven':'Ten')+' sheep and no storm. What a day!','happy']];for(const h of[cloud,other])if(alive(h)){h.d.home={x:h.d.g.position.x,z:h.d.g.position.z};fades(h)}fearT=0;")
# they don't go back by themselves while they follow her
r("else if((Math.abs(x)>45||Math.abs(z)>45)&&lost(b)){","else if(!b.tame&&(Math.abs(x)>45||Math.abs(z)>45)&&lost(b)){")
# whoever was only there for a part of the story goes with it
r("hide_god();path=null;want=null;enters=locked=revive=null;gone.clear();for(const o of[talks,signs,stay])","hide_god();for(const h of[...mine])away(h);path=null;want=null;enters=locked=revive=null;gone.clear();for(const o of[talks,signs,stay])")
