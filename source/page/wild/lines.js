/* ================= what people say =================
   Every talk is a list of lines: [what they say, how they look while they say it, what she can answer, what happens when they say it]. Short ones, they have to fit on a phone */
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
  const said={},mill=()=>MILL.state(),withIt=()=>pet&&pet.kind==='spider'&&pet.g.visible&&dist2(pet.g.position,P.position)<9;
  const YES='I’ll have a look',NO='Not today';
  const show=()=>TRAIL.set(-43.6,80,'the mill');
  function dress(){owed=[TOWN.folk.find(p=>p.kind==='seamstress'),6,'She isn’t scared of spiders any more. Her fear is in your jar now.'];MILL.set(4);sv.scarf='silk';keep();hero.wear('silk');const p=P.position;for(const[c,n]of[[0xe6dcff,9],[0xffd98a,5]])art.spark(p.x,p.y+.95,p.z,c,n,1.9,.055)}
  /* wisps are fear. When somebody isn't scared any more, theirs comes off them like the smoke off a devil: who, how much, and what it says afterwards.
     It happens at the right line. If the talk ends before that, it happens then */
  let owed=null,told=null;
  function settle(end){if(owed){const[p,n,t]=owed;owed=null;told=t;for(let i=0;i<n;i++){const o=art.wisp();o.position.set(p.x,p.o.tall*.62,p.z);wisps.push({o,t:-i*.24,a:i/n*6.283+now2,x:p.x,z:p.z,s:1})}float(p.x,p.z,p.o.tall+.15,'+'+n+' wisps','#d8c6ff')}
    if(end&&told){say(told,6);told=null}}
  /* the seamstress and the mill, see MILL */
  const QUEST={
    0:()=>[['Oh, the apothecary! Good. You’re not afraid of spiders, are you?','scared'],['The mill has stopped. I went to get the flour sacks I mend, and there were webs all over it. Webs like bedsheets.'],['And something sat in the middle of them. It looked at me. With all of its eyes.','scared'],
      ['The baker has flour for two more days. Could you go and see?',null,[[YES,()=>{MILL.set(1);show();return[['Thank you. It’s up the road, over the bridge.','happy'],['And if one of them sits on you when you come back, please don’t tell me.','scared']]}],[NO,()=>[['I understand. I wouldn’t go either.']]]]]],
    1:()=>{show();return[['The mill is up the road, over the bridge. You can’t miss the webs.','scared']]},
    3:()=>[['The wheel is turning, I can hear it from here! Are you all right?','happy'],...(withIt()?[['Is that it? Behind you?','scared'],['It’s looking at my buttons.','scared']]:[]),
      ['Oh. This is silk. I’ve never seen any this fine. Who made it?',null,[[withIt()?'It did':'The one at the mill',()=>[...(withIt()?[]:[['The one with all the legs?','scared']]),['It sews better than I do.'],
        ['Give me your scarf. This is much too good for a drawer.','happy',[['Here you are',()=>{dress();return[['There. It suits you.','happy'],...(withIt()?[['And you. Thank you. Please stay over there.','scared']]:[]),['I touched spider silk. With my bare hands!','happy',null,settle],['Wait until I tell the others.','happy']]}]]]]]]]]};
  const fits={0:1,1:1,3:1},heard={};
  function of(p){if(p.kind==='seamstress'){if(fits[mill()])return QUEST[mill()]();if(withIt()&&dice()<.6){WILD.mark(pet,'heart');return[['It’s looking at my buttons.','scared'],['… It can have one.']]}}
    /* news once, then something else */
    const n=NEWS[p.kind],k=mill()<3?0:1,t=n&&heard[p.kind]!==k?n():null;if(t){heard[p.kind]=k;return t}
    const l=SMALL[p.kind],i=said[p.kind]=(said[p.kind]===undefined?-1:said[p.kind])+1;return l[i%l.length]}
  /* what the bubble over their head shows */
  const about=p=>p.kind!=='seamstress'?null:mill()===0?'web':mill()===3?'silk':null;
  /* she has something on her mind: she stays around the square, where you'll find her. Once you have the silk she waits in one place */
  const waits=p=>p.kind==='seamstress'?mill()<3?[0,2,3]:mill()===3?[0]:null:null;
  /* it took her a spider's silk to get used to spiders. A bit */
  const brave=p=>p.kind==='seamstress'&&mill()>=3&&!!pet&&pet.kind==='spider';
  return{of,about,waits,brave,settle}})();
