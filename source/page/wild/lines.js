/* ================= what people say =================
   Every talk is a list of lines: [what they say, how they look while they say it, what she can answer]. Short ones, they have to fit on a phone.
   Nobody knows that she lets devils go, let alone that some of them live with her. So nobody ever mentions it, and she doesn't either */
const LINES=(()=>{
  const SMALL={
    baker:[[['Morning, apothecary! Mind the oven. I always do. From over here.','happy']],
      [['That cream you made for my mustache works wonders.','happy'],['Well. For half of it.']]],
    seamstress:[[['I left a button at the mill. Just one. To be polite.']],[['Careful with the pins, dear.','happy']],[['Is there something on my back?','scared'],['No? Good. Good.']]],
    shepherd:[[['Is that a cloud?','scared'],['That is a cloud, isn’t it.','scared']],[['My sheep ran when the first bolt came down.'],['I was right behind them. In front of them, actually.']]],
    farmer:[[['Fresh carrots! Don’t ask for the ones from the far field.','happy'],['Something with a lot of teeth lives there now.','scared']],[['See this apron? It used to be a whole apron.']],[['You’re faster than you look.','happy'],['So am I. That was a good run, for eighty-two.']]],
    girl:[[['My lantern never goes out. I checked. All night.']],[['Something took my blanket.'],['I’m not even mad. I think it was cold.','happy']],[['The hunter says they burn up, and then they’re gone.'],['I asked him if it hurts. He didn’t say.','scared']]],
    digger:[[['Forty years I’ve been digging these, and not one of them is mine.'],['I’d like to keep it that way.','scared']],[['I always bring them flowers. You never know who’s looking.']]],
    woodcutter:[[['Something lives in the berry woods. Huge. Hairy. Big beard.','scared'],['Why are you looking at me like that?']],[['People run when I come out of the trees. I don’t get it.']]],
    innkeeper:[[['Sit down, love! This one’s on the house.','happy'],['Just don’t bring up the travelling show.','scared']],[['Why does everybody laugh when I say I’m scared of clowns?']]],
    priest:[[['You must be the apothecary. People speak well of you.']],[['Do you feel it too?','scared'],['As if somebody was watching. All the time.','scared']],[['It’s their own fear that brings the devils.'],['They should fear God, and nothing else.']],[['God looks after us.','happy'],['He does. Doesn’t He?','scared']]],
    hunter:[[['Back in one piece? Good.','happy'],['The one at the mill was a big one, they say.']],[['They burn up. Every single time. There’s never anything left to look at.'],['I try not to think about that too much.']],[['Stay on the roads out there. They don’t like the roads.']],[['I’ve been everywhere that’s on that map. Except for the marsh.'],['No reason.','scared']]]};
  /* the first time you talk to them */
  const HELLO={baker:[['Welcome! If something smells burnt, that’s me.','happy'],['I don’t like to look into the oven.','scared']],seamstress:[['A new hat! I mean, a new apothecary. Welcome, dear.','happy'],['You don’t happen to have something for bad dreams?','scared']],shepherd:[['Welcome. It’s going to rain.','scared'],['No? That’s what they all say.']],
    farmer:[['I’ve locked the door. Twice.','scared'],['You did well out there. I’ll save you some carrots.','happy']],girl:[['Is it true that you fought one? A real one?','happy'],['Was it soft?']],digger:[['Welcome! I’ve got a spot for everybody.','happy'],['No hurry.']],
    woodcutter:[['You didn’t run away. That’s nice.','happy']],innkeeper:[['Welcome, love! The first soup is on the house.','happy'],['The second one, too, if you do the dishes.']]};
  /* these come first, as long as they are true */
  const NEWS={
    baker:()=>mill()<3?[['Two more days of flour, and then no bread. No bread, no baker.'],['The seamstress went up to the mill, and now she won’t talk about it.']]:[['The mill is running! Fresh flour!','happy'],['The oven and I are still not speaking.']],
    /* he's glad about every devil less. But he does ask */
    priest:()=>mill()<3?null:[['The wheel is turning again. Well done.','happy'],['The hunter says they burn up when they die. Did yours?',null,[['Yes',()=>[['Good. One less.','happy'],['There are more of them. There are always more.','scared']]],['I didn’t look',()=>[['You didn’t look.'],['No. Who would want to look.','scared']]]]]]};
  /* somebody had a fright, see WORRY. {at} is where it was. Whoever listens closely hears that it was only scared, but not everybody wants to hear that */
  const FRIGHT={
    open:{baker:['Apothecary! Do I look pale? I feel pale.','scared'],seamstress:['I ran so fast I lost a shoe. Don’t look.','scared'],shepherd:['I didn’t run away. I want that to be clear.','scared'],farmer:['Eighty-two years old, and today I climbed a tree.','scared'],
      girl:['I know, I know. I’m not supposed to go that far.','scared'],digger:['I thought my time had come. I’d already taken my hat off.','scared'],woodcutter:['For once it was me who ran.','scared'],innkeeper:['Sit down, love. No, wait. I’ll sit down.','scared']},
    /* they were waiting outside the coven */
    door:[['There you are. I didn’t want to knock.','scared'],['I’ve been standing here since it got light.'],['I came as fast as I could.','scared']],
    what:{imp:'There were teeth {at}. Just teeth, everywhere, and they were running.',fire:'Something was burning {at}. Then it turned around and looked at me.',hexer:'Somebody was laughing {at}. There was nobody there. And then there was.',
      brute:'A boulder stood up {at}. It had claws.',dark:'It got dark {at}. In the middle of the day.',snake:'A branch hissed at me {at}. It wasn’t a branch.',spider:'There were threads between the trees {at}. I touched one, and something pulled back.',
      knife:'Somebody bowed to me {at}. Very politely. Then came the knives.',storm:'A cloud came after me {at}. On the ground!',goose:'Something hissed at me {at}. All white, with a neck like this!',crow:'A man was standing {at}. He never moved. He just looked at me.',
      cat:'Something black sat {at}. It never blinked. Not once.',wash:'There were five of them {at}, all in a row. Then they waved.'},
    yes:{baker:['Thank you. I’ll stay right here, where it’s safe.','happy'],seamstress:['Thank you, dear. Be careful.','happy'],shepherd:['I’d come along, but somebody has to stay here.'],farmer:['You’re a good one. Take a stick with you.','happy'],girl:['You’re so brave.','happy'],
      digger:['If you’re not back by tonight, I’ll pick you a nice spot.'],woodcutter:['Be careful. They’re quicker than they look.'],innkeeper:['There’ll be soup when you’re back.','happy']},
    /* a devil, and you've told them it's gone */
    gone:{baker:[['Oh, thank God.','happy'],['I’ll bake you something. Nothing burnt.']],seamstress:[['You’re an angel, dear.','happy']],shepherd:[['So I could go back there.'],['Maybe tomorrow.','scared']],farmer:[['Good. Have a carrot.','happy']],girl:[['Gone where?']],digger:[['Not my time yet, then.','happy'],['I’ll put my hat back on.','happy']],woodcutter:[['Good. That’s … good.']],innkeeper:[['You’re a treasure, love.','happy'],['I’m still locking the door tonight.','scared']]},
    /* a devil, and you've told them what it was like. The first ones let go of it a little, the others don't want to hear it */
    back:{seamstress:[['Scared? Well, so was I.'],['Then we’re even.','happy']],girl:[['I knew it!','happy'],['Everybody’s scared here. Why not them?']],digger:[['Scared. Hm.'],['I never thought of asking them.']],woodcutter:[['Scared? Of me?'],['… Yes. That happens a lot.']],
      baker:[['Scared? With that many flames?','scared'],['I’ll go and bake something. That helps.']],shepherd:[['It was scared?'],['Then who’s going to protect me?','scared']],farmer:[['Those teeth didn’t look scared to me.'],['Scared, you say. Hm. Have a carrot.','happy']],innkeeper:[['Poor thing.'],['I’m still locking the door tonight.','scared']]},
    /* not a devil */
    was:{goose:'It was a goose',crow:'It was a scarecrow',cat:'It was a cat',wash:'It was the washing'},
    oh:{goose:[['A goose.'],['Let’s keep that between us.']],crow:[['A scarecrow.'],['That’s what it wants you to think.','scared']],cat:[['A cat. Of course.'],['It still looked at me funny.','scared']],wash:[['The washing.'],['Well … there were five of them.','scared']]}};
  function fright(p){const q=WORRY.now(),k=p.kind,at=t=>t.replace('{at}',WORRY.at()),devil=!FRIGHT.was[q.what];
    if(q.st===0)return[...(q.door?[FRIGHT.door[(q.i+30)%3]]:[]),FRIGHT.open[k],[at(FRIGHT.what[q.what]),'scared'],['Could you have a look?',null,[[YES,()=>{WORRY.yes();return[FRIGHT.yes[k]]}],[NO,()=>[['I understand. I wouldn’t go either.','scared']]]]]];
    if(q.st===1){WORRY.show();return[['It was '+WORRY.at()+'.','scared'],['I’m not going back there.','scared']]}
    const over_=l=>()=>{WORRY.done();return l};
    return[['And? Is it gone?','scared'],['What was it?',null,devil?[['It won’t bother you again',over_(FRIGHT.gone[k])],['It was only scared',over_(FRIGHT.back[k])]]:[[FRIGHT.was[q.what],over_(FRIGHT.oh[q.what])]]]]}
  const said={},met={},mill=()=>MILL.state();
  const YES='I’ll have a look',NO='Not today',JOB='I’ll do it';
  /* the lights lead there, and the smoke is on her map */
  const show=()=>{TRAIL.set(-43.6,80,'the mill');const b=berserk[MILL.home.i];if(b){b.told=true;chartFear()}};
  /* silk like that is much too good for a drawer */
  function dress(){MILL.set(4);sv.scarf='silk';keep();hero.wear('silk');const p=P.position;for(const[c,n]of[[0xe6dcff,9],[0xffd98a,5]])art.spark(p.x,p.y+.95,p.z,c,n,1.9,.055)}
  const silk=[['Is that silk? I’ve never seen any this fine.','happy',[['It was in the mill',()=>[['Give me your scarf. This is much too good for a drawer.','happy',[['Here you are',()=>{dress();return[['There. It suits you.','happy'],['I wonder who made it. Whoever it was, they sew better than I do.']]}]]]]]]]];
  /* the first job, see MILL. The priest gives it to her */
  const take=()=>{MILL.set(1);show();return[['God bless you. It’s up the road, over the bridge.','happy'],['The hunter is out by the far farm today, so you’ll be alone with it.','scared']]};
  const PRIEST={
    0:()=>[['The new apothecary! God bless you for coming.','happy'],['You’ve met one of them already, I hear. Devils. Somebody had to give them a name.','scared'],['One of them sits in the mill. There’s no more flour, and nobody dares to go near it. Would you get rid of it?','scared',
      [[JOB,take],['What did it do?',()=>[['It wrapped up the mill. All of it.','scared'],['And then it looked at the seamstress. With all of its eyes.','scared',[[JOB,take],[NO,()=>[['Then I’ll pray that somebody else comes.','scared']]]]]]]]]],
    1:()=>{show();return[['The mill is up the road, over the bridge. You can’t miss the webs.'],['Don’t look into its eyes.','scared']]}};
  /* the seamstress is the one who saw it */
  const SEAMS={
    0:()=>[['I went up to the mill to get the flour sacks I mend. There were webs all over it. Webs like bedsheets.','scared'],['And something sat in the middle of them and looked at me. Ask the priest, I can’t talk about it.','scared']],
    1:()=>[['You’re really going up there?','scared'],['If one of them sits on you when you come back, please don’t tell me.','scared']],
    3:()=>[['The wheel is turning, I can hear it from here! Are you all right?','happy'],...silk]};
  /* she couldn't wait, and has come up to the mill to see for herself */
  const visit=()=>[['The wheel is turning! I heard it all the way down the road.','happy'],['Did you get it?','scared',[['It won’t bother you again',()=>[['Oh, thank heavens.','happy'],...silk]],['It was only scared',()=>[['Scared? That big thing?'],['… Well. So was I.'],...silk]]]]];
  const heard={};
  function of(p){if(WORRY.mine(p))return fright(p);const j={priest:PRIEST,seamstress:SEAMS}[p.kind],J=j&&j[mill()];if(J)return J();
    if(!met[p.kind]&&mill()<3&&HELLO[p.kind]){met[p.kind]=1;return HELLO[p.kind]}
    /* news once, then something else */
    const n=NEWS[p.kind],k=mill()<3?0:1,t=n&&heard[p.kind]!==k?n():null;if(t){heard[p.kind]=k;return t}
    const l=SMALL[p.kind],i=said[p.kind]=(said[p.kind]===undefined?-1:said[p.kind])+1;return l[i%l.length]}
  /* what the bubble over their head shows */
  const about=p=>WORRY.mine(p)?['smoke',null,'ask'][WORRY.now().st]:p.kind==='priest'&&mill()===0?'web':p.kind==='seamstress'&&mill()===3?'silk':null;
  /* who has something on their mind stays around the square, where you'll find them */
  const waits=p=>WORRY.mine(p)&&!p.far&&WORRY.now().st!==1?WORRY.near(p):p.kind==='priest'?mill()<2?[3]:null:p.kind==='seamstress'?mill()<3?[0,2,3]:mill()===3?[0]:null:null;
  return{of,about,waits,visit,show}})();
