/* every building on its own piece of grass, to look at the shapes */
const KIT=['tavern','apothecary','bakery','store','tailor','towerhouse','barnhome','pair','porchhome','cornerhome','hathome','stairhome','tinyhome','foldhome','smithy','church','farmhome','barnK','millK'];
KIT.forEach((n,i)=>{const c=i%4,k=Math.floor(i/4);raise(n,-27+c*18+(k%2)*0,20-k*24,0)});
put('graveA',-6,-3,{});put('graveB',-5,-4,{});put('lantern',-9,-4,{});put('pumpkin',-10,-5,{});
const kind=()=>0;
