    /* the hunter's one burned up. This one doesn't, and what's on it stays there. She won't kill it. And then she looks at it a little longer */
    *odd(d){const p=d.g.position;still=deep=true;yield .5;look={o:d,k:lean_(p,.5)};hold=true;yield .5;say('I won’t kill it.',2.3);yield 2.3;give('odd');yield*L.smoke(d)},
    *smoke(d){let p=d.g.position;still=deep=true;if(!hold)yield .55;look={o:d,k:lean_(p,.5)};hold=true;yield .4;say('Whatever that is … it isn’t part of it.',2.9);yield 2.8;say('What if it comes off?',1.9);yield 1.7;hold=false;look={o:d,k:.35};still=false;goal=p;
