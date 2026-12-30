    /* 2: what she can use glimmers a little. And once she has the last of it, one of them comes at her. She already knows how to fight. What she finds out now is that she doesn't have to kill it, what's under there, and how to keep it */
    2:function*(){if(!sv.brew)sv.brew='salve';let h=null,told_=did('river');goto_(...RIVER,'the river');
      const got=()=>BAG.ready('salve')||BAG.has('salve'),comes_=()=>no('smoke')&&!room&&!near(...RF(PORCH),9);
      while(!got()||comes_()||alive(h)&&!tamed(h)||unrest()){keepUp();
        if(!told_&&near(...RIVER,12)&&free_()){told_=true;say('What you can use glimmers a little. Tap it to pick it.',5)}
        if(h&&(room||me.down)){drop_h(h);h=null}hot(h);
        if(comes_()&&got()&&!alive(h)&&!BAG.going&&free_()&&art.waterAt(you.x,you.z)>.2){note('river');yield .5;h=ambush('imp',{hp:165});h.d.easy=true;yield .4}
        yield .2}
      if(tamed(h))yield*friend(h);
      while(!free_())yield .1;unaim();yield .5;if(!BAG.has('salve'))say('That’s everything for the salve. Home, to the pot!',4.4)},
