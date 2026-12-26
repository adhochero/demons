/* ================= what people say =================
   Every talk is a list of lines: [what they say, how they look while they say it, what she can answer]. Short ones, they have to fit on a phone */
const LINES=(()=>{
  const SMALL={
    baker:[[['Morning, apothecary! Mind the oven. I always do. From over here.','happy']],
      [['That cream you made for my mustache works wonders.','happy'],['Well. For half of it.']]],
    seamstress:[[['I left a button at the mill. Just one. To be polite.']],[['Careful with the pins, dear.','happy']],[['Is there something on my back?','scared'],['No? Good. Good.']]],
    shepherd:[[['Is that a cloud?','scared'],['That is a cloud, isn’t it.','scared']],[['My sheep ran when the first bolt came down.'],['I was right behind them. In front of them, actually.']]],
    farmer:[[['Fresh carrots! Don’t ask for the ones from the far field.','happy'],['Something with a lot of teeth lives there now.','scared']],[['See this apron? It used to be a whole apron.']]],
    girl:[[['My lantern never goes out. I checked. All night.']],[['Something took my blanket.'],['I’m not even mad. I think it was cold.','happy']]],
    digger:[[['Forty years I’ve been digging these, and not one of them is mine.'],['I’d like to keep it that way.','scared']],[['I always bring them flowers. You never know who’s looking.']]],
    woodcutter:[[['Something lives in the berry woods. Huge. Hairy. Big beard.','scared'],['Why are you looking at me like that?']],[['People run when I come out of the trees. I don’t get it.']]],
    innkeeper:[[['Sit down, love! This one’s on the house.','happy'],['Just don’t bring up the travelling show.','scared']],[['Why does everybody laugh when I say I’m scared of clowns?']]],
    priest:[[['You must be the apothecary. People speak well of you.']],[['Do you feel it too?','scared'],['As if somebody was watching. All the time.','scared']],[['It’s their own fear that brings the devils.'],['They should fear God, and nothing else.']],[['God looks after us.','happy'],['He does. Doesn’t He?','scared']]]};
  /* these come first, as long as they are true */
  const NEWS={
    baker:()=>mill()<3?[['Two more days of flour, and then no bread. No bread, no baker.'],['The seamstress went up to the mill, and now she won’t talk about it.']]:[['The mill is running! Fresh flour!','happy'],['The oven and I are still not speaking.']],
    /* everybody knows she deals with the devils. He starts to ask what that means */
    priest:()=>mill()<3?null:[['You dealt with the devil at the mill, I hear.'],withIt()?['Then what is that behind you?','scared']:['So where is it now?'],['I’m only asking.']]};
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
      digger:['If you’re not back by tonight, I’ll pick you a nice spot.'],woodcutter:['Be nice to it. Maybe it just had a bad day.'],innkeeper:['There’ll be soup when you’re back.','happy']},
    /* a devil. The first ones let go of it, the others don't quite */
    back:{seamstress:[['Scared? Well, so was I.'],['Then we’re even.','happy']],girl:[['I knew it! Can I pet it?','happy']],digger:[['Not my time yet, then.','happy'],['I’ll put my hat back on.','happy']],woodcutter:[['Scared? Of me?'],['… Yes. That happens a lot.']],
      baker:[['So it’s still there?','scared'],['I’ll go and bake something. That helps.']],shepherd:[['So I could go back there.'],['Maybe tomorrow.','scared']],farmer:[['In my day we chased them off with a broom.'],['Scared, you say. Hm. Have a carrot.','happy']],innkeeper:[['You’re a treasure, love.','happy'],['I’m still locking the door tonight.','scared']]},
    /* not a devil */
    was:{goose:'It was a goose',crow:'It was a scarecrow',cat:'It was a cat',wash:'It was the washing'},
    oh:{goose:[['A goose.'],['Let’s keep that between us.']],crow:[['A scarecrow.'],['That’s what it wants you to think.','scared']],cat:[['A cat. Of course.'],['It still looked at me funny.','scared']],wash:[['The washing.'],['Well … there were five of them.','scared']]}};
  function fright(p){const q=WORRY.now(),k=p.kind,at=t=>t.replace('{at}',WORRY.at()),devil=!FRIGHT.was[q.what];
    if(q.st===0)return[...(q.door?[FRIGHT.door[(q.i+30)%3]]:[]),FRIGHT.open[k],[at(FRIGHT.what[q.what]),'scared'],['Could you have a look?',null,[[YES,()=>{WORRY.yes();return[FRIGHT.yes[k]]}],[NO,()=>[['I understand. I wouldn’t go either.','scared']]]]]];
    if(q.st===1){WORRY.show();return[['It was '+WORRY.at()+'.','scared'],['I’m not going back there.','scared']]}
    const l=devil?FRIGHT.back[k]:FRIGHT.oh[q.what];
    return[WORRY.here()?['Is it gone? Is it … behind you?','scared']:['And? Is it gone?','scared'],[WORRY.here()?'It looked bigger when I was running.':'What was it?',null,[[devil?'It was only scared':FRIGHT.was[q.what],()=>{WORRY.done();return l}]]]]}
  const said={},mill=()=>MILL.state(),withIt=()=>pet&&pet.kind==='spider'&&pet.g.visible&&dist2(pet.g.position,P.position)<9;
  const YES='I’ll have a look',NO='Not today';
  const show=()=>TRAIL.set(-43.6,80,'the mill');
  function dress(){MILL.set(4);sv.scarf='silk';keep();hero.wear('silk');const p=P.position;for(const[c,n]of[[0xe6dcff,9],[0xffd98a,5]])art.spark(p.x,p.y+.95,p.z,c,n,1.9,.055)}
  /* the seamstress and the mill, see MILL */
  const QUEST={
    0:()=>[['Oh, the apothecary! Good. You’re not afraid of spiders, are you?','scared'],['The mill has stopped. I went to get the flour sacks I mend, and there were webs all over it. Webs like bedsheets.'],['And something sat in the middle of them. It looked at me. With all of its eyes.','scared'],
      ['The baker has flour for two more days. Could you go and see?',null,[[YES,()=>{MILL.set(1);show();return[['Thank you. It’s up the road, over the bridge.','happy'],['And if one of them sits on you when you come back, please don’t tell me.','scared']]}],[NO,()=>[['I understand. I wouldn’t go either.']]]]]],
    1:()=>{show();return[['The mill is up the road, over the bridge. You can’t miss the webs.','scared']]},
    3:()=>[['The wheel is turning, I can hear it from here! Are you all right?','happy'],...(withIt()?[['Is that it? Behind you?','scared'],['It’s looking at my buttons.','scared']]:[]),
      ['Oh. This is silk. I’ve never seen any this fine. Who made it?',null,[[withIt()?'It did':'The one at the mill',()=>[...(withIt()?[]:[['The one with all the legs?','scared']]),['It sews better than I do.'],
        ['Give me your scarf. This is much too good for a drawer.','happy',[['Here you are',()=>{dress();return[['There. It suits you.','happy'],...(withIt()?[['And you. Thank you. Please stay over there.','scared']]:[]),['I touched spider silk. With my bare hands!','happy'],['Wait until I tell the others.','happy']]}]]]]]]]]};
  const fits={0:1,1:1,3:1},heard={};
  function of(p){if(WORRY.mine(p))return fright(p);if(p.kind==='seamstress'){if(fits[mill()])return QUEST[mill()]();if(withIt()&&dice()<.6){WILD.mark(pet,'heart');return[['It’s looking at my buttons.','scared'],['… It can have one.']]}}
    /* news once, then something else */
    const n=NEWS[p.kind],k=mill()<3?0:1,t=n&&heard[p.kind]!==k?n():null;if(t){heard[p.kind]=k;return t}
    const l=SMALL[p.kind],i=said[p.kind]=(said[p.kind]===undefined?-1:said[p.kind])+1;return l[i%l.length]}
  /* what the bubble over their head shows */
  const about=p=>WORRY.mine(p)?['smoke',null,'ask'][WORRY.now().st]:p.kind!=='seamstress'?null:mill()===0?'web':mill()===3?'silk':null;
  /* she has something on her mind: she stays around the square, where you'll find her. Once you have the silk she waits in one place */
  const waits=p=>WORRY.mine(p)&&!p.far&&WORRY.now().st!==1?WORRY.near(p):p.kind==='seamstress'?mill()<3?[0,2,3]:mill()===3?[0]:null:null;
  /* it took her a spider's silk to get used to spiders. A bit */
  const brave=p=>p.kind==='seamstress'&&mill()>=3&&!!pet&&pet.kind==='spider';
  return{of,about,waits,brave}})();
