// Stałe: tabele XP i progów trudności DMG 2014/2024, typy potworów, motywy losowania, etykiety.
const XP={"0":10,"1/8":25,"1/4":50,"1/2":100,1:200,2:450,3:700,4:1100,5:1800,6:2300,7:2900,8:3900,9:5000,10:5900,11:7200,12:8400,13:10000,14:11500,15:13000,16:15000,17:18000,18:20000,19:22000,20:25000,21:33000,22:41000,23:50000,24:62000,25:75000,26:90000,27:105000,28:120000,29:135000,30:155000};
const crNum=c=>c.includes("/")?1/+c.split("/")[1]:+c;
const CRS=Object.keys(XP).sort((a,b)=>crNum(a)-crNum(b));
const T14=[null,[25,50,75,100],[50,100,150,200],[75,150,225,400],[125,250,375,500],[250,500,750,1100],[300,600,900,1400],[350,750,1100,1700],[450,900,1400,2100],[550,1100,1600,2400],[600,1200,1900,2800],[800,1600,2400,3600],[1000,2000,3000,4500],[1100,2200,3400,5100],[1250,2500,3800,5700],[1400,2800,4300,6400],[1600,3200,4800,7200],[2000,3900,5900,8800],[2100,4200,6300,9500],[2400,4900,7300,10900],[2800,5700,8500,12700]];
const T24=[null,[50,75,100],[100,150,200],[150,225,400],[250,375,500],[500,750,1100],[600,1000,1400],[750,1300,1700],[1000,1700,2100],[1300,2000,2600],[1600,2300,3100],[1900,2900,4100],[2200,3700,4700],[2600,4200,5400],[2900,4900,6200],[3300,5400,7800],[3800,6100,9800],[4500,7200,11700],[5000,8700,14200],[5500,10700,17200],[6400,13200,22000]];
const SRD_NAME={"2014":"SRD 5.1","2024":"SRD 5.2"};
const TYPES={aberration:"Aberration",beast:"Beast",celestial:"Celestial",construct:"Construct",dragon:"Dragon",elemental:"Elemental",fey:"Fey",fiend:"Fiend",giant:"Giant",humanoid:"Humanoid",monstrosity:"Monstrosity",ooze:"Ooze",plant:"Plant",undead:"Undead"};
const localizedType=k=>t("type."+k)||TYPES[k]||k;
const TYPE_ALIASES={aberracja:"aberration",bestia:"beast",zwierzę:"beast",niebianin:"celestial",konstrukt:"construct",smok:"dragon","żywiołak":"elemental",zywiolak:"elemental",czart:"fiend",demon:"fiend",diabeł:"fiend",olbrzym:"giant",potworność:"monstrosity",potwornosc:"monstrosity",szlam:"ooze","roślina":"plant",roslina:"plant","nieumarły":"undead",nieumarly:"undead",fairy:"fey"};
const THEMES=[
  {id:"any",name:"Dowolny motyw"},
  {id:"undead",name:"Nieumarli",types:["undead"]},
  {id:"fiend",name:"Diabły i demony",types:["fiend"]},
  {id:"cult",name:"Kult i jego patroni",names:["Cultist","Cult Fanatic","Cultist Fanatic","Acolyte","Priest Acolyte","Priest","Mage","Imp","Quasit","Dretch","Lemure","Bearded Devil","Hell Hound","Succubus/Incubus","Succubus","Incubus"],lead:m=>m.name==="Cult Fanatic"||m.name==="Cultist Fanatic"||m.name==="Priest"||m.name==="Mage"},
  {id:"dragon",name:"Smok i sługusi",types:["dragon"],names:["Kobold","Kobold Warrior","Cultist","Cult Fanatic","Cultist Fanatic","Lizardfolk","Guard","Veteran","Warrior Veteran"],lead:m=>m.type==="dragon",maxLead:1},
  {id:"bandits",name:"Bandyci i najemnicy",names:["Bandit","Bandit Captain","Thug","Tough","Tough Boss","Scout","Spy","Veteran","Warrior Veteran","Warrior Infantry","Berserker","Assassin","Gladiator","Mage","Knight","Guard","Guard Captain","Pirate","Pirate Captain"]},
  {id:"horde",name:"Goblinoidy i orki",names:["Goblin","Goblin Minion","Goblin Warrior","Goblin Boss","Hobgoblin","Hobgoblin Warrior","Hobgoblin Captain","Bugbear","Bugbear Warrior","Bugbear Stalker","Orc","Worg","Gnoll","Gnoll Warrior","Ogre","Wolf","Dire Wolf"]},
  {id:"beasts",name:"Dzikie bestie",types:["beast"]},
  {id:"sea",name:"Z głębin",names:["Sahuagin","Sahuagin Warrior","Merfolk Skirmisher","Piranha","Swarm of Piranhas","Reef Shark","Merrow","Sea Hag","Hunter Shark","Giant Shark","Killer Whale","Giant Octopus","Crocodile","Giant Crocodile","Kraken","Dragon Turtle","Chuul","Aboleth","Lizardfolk"]},
  {id:"giants",name:"Olbrzymy",types:["giant"]},
  {id:"aberr",name:"Aberracje",types:["aberration"]},
  {id:"fey",name:"Fey i leśne licho",types:["fey","plant"]},
  {id:"elem",name:"Żywiołaki i konstrukty",types:["elemental","construct"]},
  {id:"mons",name:"Potworności",types:["monstrosity"]},
];
const inTheme=(m,th)=>th.id==="any"||(th.types||[]).includes(m.type)||(th.names||[]).includes(m.name);
let M=[];

const LABELS=["Trywialne","Low","Moderate","High","Deadly"];
const COLORS=["var(--d0)","var(--d1)","var(--d2)","var(--d3)","var(--d4)"];
const HINTS=["Drużyna prawie tego nie zauważy.","Rozgrzewka. Może kosztować trochę HP.","Realne zagrożenie, ale bez większego ryzyka śmierci.","Trudne starcie. Ktoś może paść, zasoby pójdą w ruch.","Poważne ryzyko śmierci postaci. Zła passa rzutów i robi się TPK."];
const DIFFICULTY_KEYS=["ui.difficulty.trivial","ui.difficulty.low","ui.difficulty.moderate","ui.difficulty.high","ui.difficulty.deadly"];
