  function*follow(E,to,tells,off_,quiet=0,other=null){E.to=E.eye=E.face=null;E.road=to;goal=E;let l=tells.slice(),out=0,idle=0,lost=false,gets=0,got=false;say('Follow the farmer.',3);for(;;){if(off_())break;
      /* about something right there, and she's past it already */while(l.length&&me_.s>(l[0][2]||l[0][0]+34))l.shift();if(l.length&&me_.s>l[0][0]&&!sh&&!lost){const q=l.shift();shout(q[3]&&crew[q[3]]||E,q[1])}if(crew.hunter&&on)tails(crew.hunter);
      /* it's a long way, nobody should have to walk all of it again */if(part===WAY&&ROAD===ROAD0&&me_.d<4&&me_.s>sv.road+20){sv.road=Math.round(me_.s);keep()}
      /* off the road, or back where you came from */
      const q=gap(you,E),w=q>4.4&&(me_.d>4.2||E.s-me_.s>9.5)||q>12,v=Math.hypot(vel.x,vel.z);E.waits=w||lost;quiet-=D;
      if(w||lost){out+=D;if(quiet<=0&&!sh){shout(E,CALLS[calls++%CALLS.length],2.2);quiet=4.6;if(out>5&&!tip_)hint('Back to the farmer',SHOW.drag)}
        /* she doesn't just stand there. She comes and gets you, and then she goes back to the road */
        if(out>1.8&&q>2.8){got=true;const a=way(you,E);E.to={x:you.x+S(a)*1.5,z:you.z+C(a)*1.5,v:lim(2+q*.9,2.8,7.8)};if(q>22&&unseen(E)){const u=from(you,8,17);put(E,u.x,u.z,way(u,you))}}
        lost=me_.d>3&&q>4||q>7;if(!lost){done();out=0;quiet=1;E.to=null;if(got){got=false;gets++;
          /* you really want to go this way. All right, from here on it's a different road */const n=other&&gets>1&&me_.d>7&&other();if(n){l=n.tells;to=n.to;E.road=to;E.to=null;gets=0;quiet=4}}}}
      else{out=0;if(v<.3&&!TALK.on()){if((idle+=D)>7&&!sh){idle=-5;shout(E,'Are you coming?')}}else idle=0}yield 0}done();E.waits=false;if(got)E.to=null}
  /* you've walked off without a word. She comes running after you, and when she has caught up with you she starts talking. Whoever still doesn't want to hear it gets it on the way */
  function*after(E,l){let t=0,n=0;E.idle=l;E.road=null;E.wave=0;shout(E,'Wait! Wait for me!',2);
    for(;;){t+=D;if(TALK.on()){done();const was=TALK.talks();yield 0;if(TALK.on())continue;if(TALK.heard(E))break;if(was){t=0;if(++n>1){shout(E,'All right, all right. I’ll tell you on the way!',2.4);break}shout(E,'I wasn’t finished!',2)}continue}
      const q=gap(you,E),a=way(you,E);E.to=q>1.8?{x:you.x+S(a)*1.3,z:you.z+C(a)*1.3,v:lim(2.4+q*1.2,3,9)}:null;if(q>20&&unseen(E)){const u=from(you,8,16);put(E,u.x,u.z,way(u,you))}
      if(q<3.1&&t>(n?2.6:.5)&&!dg)TALK.ask(E);yield 0}E.to=E.idle=null}
