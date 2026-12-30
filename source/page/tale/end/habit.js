  /* THE ANGEL. For so long it only ever saw everything from far up */
  HABIT.cherub=[
    /* so that's what a mushroom looks like */
    [3,function*(d,m){const q=by(d,'shroom','pump','bush','low','rock');if(q){yield*go(d,q.x,q.z,1.0);yield*face_(d,way(q,q.s));peek(d,{x:q.s.x,z:q.s.z,tip:.2},4)}else yield*stroll(d,.9,1,2.6);yield*hold(d,POSE.cherub.look,rnd(1.9,3.6));if(dice()<.5){mark(d,'heart');yield*hold(d,POSE.cherub.cheer,1.1)}}],
    [2,function*(d,m){yield*hold(d,POSE.cherub.sit,rnd(4,8),.6)}],
    [2.2,function*(d,m){for(let i=0,n=2+(dice()*2|0);i<n;i++){yield*hold(d,POSE.cherub.peek,rnd(.9,1.7),.3);yield*hold(d,POSE.cherub.boo,rnd(.8,1.3),.12)}}],
    [1.3,function*(d,m){yield*sleep(d,POSE.cherub.nap,rnd(7,13),.8);yield*hold(d,POSE.cherub.shake,.8)}],
    /* round and round, just because it can */
    [1.3,function*(d,m){pose(d,POSE.cherub.cheer);for(let t=0;t<1.7;t+=.1){m.spin=7;if(dice()<.6){const p=at(d);art.spark(p.x,p.y+.9,p.z,any([0xffe6a0,0xfff8e0]),1,1.8,.05)}yield .1}m.spin=0;mark(d,'star');yield*hold(d,POSE.cherub.look,1.3)}],
    [1.2,function*(d,m){yield*hold(d,POSE.cherub.stars,rnd(3,5.5),.7)}],
    [1.6,function*(d,m){yield*stroll(d,1.1,1.4,3);yield rnd(.4,1.4)}]];
