// Symulacja walki: profile klas postaci, profile potworów, 2000 uproszczonych walk.
const CLASSES={mix:"Mieszana",artificer:"Wynalazca",barbarian:"Barbarzyńca",bard:"Bard",cleric:"Kleryk",druid:"Druid",fighter:"Wojownik",monk:"Mnich",paladin:"Paladyn",ranger:"Łowca",rogue:"Łotrzyk",sorcerer:"Zaklinacz",warlock:"Czarnoksiężnik",wizard:"Czarodziej"};
const MIX_ORDER=["fighter","cleric","rogue","wizard","paladin","ranger","bard","barbarian","druid","warlock","monk","sorcerer","artificer"];
const HD={artificer:8,barbarian:12,fighter:10,paladin:10,ranger:10,bard:8,cleric:8,druid:8,monk:8,rogue:8,warlock:8,sorcerer:6,wizard:6};
const BASE_AC={artificer:18,barbarian:15,bard:14,cleric:18,druid:16,fighter:18,monk:16,paladin:18,ranger:16,rogue:15,sorcerer:14,warlock:14,wizard:14};
const FRONT={artificer:2,barbarian:3,fighter:3,paladin:3,monk:2,cleric:2,ranger:1.5,druid:1.2,rogue:1.2,bard:1,warlock:1,sorcerer:.8,wizard:.8};
const OPT={casual:{dmg:.85,ac:-1,hit:0},typical:{dmg:1,ac:0,hit:0},optimized:{dmg:1.2,ac:1,hit:1}};
const RES={fresh:{hp:1,res:1},used:{hp:.75,res:.5},low:{hp:.5,res:.15}};

// Caster "big spell" per fight: [damage, targets]
function casterBurst(lvl){
  return lvl<3?[10.5,2]:lvl<5?[13.5,2]:lvl<9?[28,3]:lvl<11?[36,3]:lvl<13?[40,3]:lvl<17?[45,4]:[70,4];
}
function burstUses(lvl){return lvl<3?1:lvl<9?2:lvl<13?3:4}

function charProfile(cls,lvl,ed,o,r){
  const P=2+Math.floor((lvl-1)/4),M=lvl<4?3:lvl<8?4:5,T=lvl<5?1:lvl<11?2:lvl<17?3:4;
  const con=lvl>=8&&["barbarian","fighter","paladin","monk"].includes(cls)?3:2;
  const hd=HD[cls],hp=hd+con+(lvl-1)*(hd/2+1+con);
  const ac=BASE_AC[cls]+(lvl>=9?1:0)+(lvl>=15?1:0)+o.ac;
  const hit=P+M+(lvl>=10?1:0)+o.hit, dc=8+P+M;
  const x=lvl<5?1:lvl<11?2:lvl<20?3:4; // fighter attacks
  const c={cls,maxhp:hp,ac,hit,dc,atk:[],adv:false,burst:null,bursts:0,aoeRound:null,heal:0,pickups:0,
    layOnHands:0,surge:0,secondWind:0,dr:1,saveDr:1,smite:0,smiteDmg:0,front:FRONT[cls],save:1+Math.floor(P/2)};
  const D=o.dmg,uses=n=>Math.round(n*r.res);
  switch(cls){
    case"fighter":c.atk=[[x,(7+M)*D]];c.surge=lvl>=17?2:lvl>=2?1:0;c.secondWind=5.5+lvl;break;
    case"barbarian":{const rage=lvl<9?2:lvl<16?3:4;c.atk=[[lvl<5?1:2,(6.5+M+rage)*D]];c.adv=lvl>=2;c.dr=.6;break}
    case"paladin":c.atk=[[lvl<5?1:2,(7+M+(lvl>=11?4.5:0))*D]];c.smite=lvl>=2?uses(2+Math.floor(lvl/5)):0;c.smiteDmg=(lvl>=9?13.5:9)*D;c.layOnHands=uses(5*lvl);break;
    case"ranger":c.atk=[[lvl<5?1:2,(4.5+M+((ed==="2024"||lvl>=2)?3.5:0))*D]];break;
    case"rogue":c.atk=[[1,(4.5+M+Math.ceil(lvl/2)*3.5*.9)*D]];if(lvl>=5)c.dr=.8;if(lvl>=7)c.saveDr=.5;break;
    case"monk":{const die=ed==="2024"?[3.5,4.5,5.5,6.5]:[2.5,3.5,4.5,5.5];const d=die[lvl<5?0:lvl<11?1:lvl<17?2:3];
      c.atk=[[(lvl<5?2:3)+(lvl>=2?1:0),(d+M)*D]];if(lvl>=7)c.saveDr=.5;break}
    case"warlock":c.atk=[[T,(5.5+(lvl>=2?M:0)+3.5)*D]];break;
    case"cleric":c.atk=[[1,T*4.5*D,"save"]];if(lvl>=3)c.atk.push([1,(4.5+M)*D]);
      if(lvl>=5&&r.res>.3)c.aoeRound=[(lvl<7?13.5:18)*D,2];c.pickups=uses(1+Math.floor(lvl/4));c.heal=4.5+M+Math.floor(lvl/5)*2.5;break;
    case"druid":c.atk=[[1,T*4.5*D]];c.burst=[casterBurst(lvl)[0]*.7*D,2];c.bursts=uses(burstUses(lvl));c.pickups=uses(1+Math.floor(lvl/6));c.heal=4.5+M;break;
    case"bard":c.atk=[[1,T*(ed==="2024"?3.5:2.5)*D,"save"]];c.burst=[casterBurst(lvl)[0]*.6*D,2];c.bursts=uses(burstUses(lvl));c.pickups=uses(1+Math.floor(lvl/5));c.heal=2.5+M;break;
    case"artificer":{const half=Math.ceil(lvl/2),b=casterBurst(half);
      c.atk=[[lvl<5?1:2,(4.5+M+(lvl>=9?1:0))*D]];if(lvl>=3)c.atk.push([1,(4.5+P)*D]);
      if(lvl>=9){c.burst=[b[0]*.8*D,b[1]];c.bursts=uses(burstUses(half)-1)}c.pickups=uses(1+Math.floor(lvl/5));c.heal=4.5+M;break}
    case"sorcerer":case"wizard":{const b=casterBurst(lvl);c.atk=[[1,T*5.5*D]];c.burst=[b[0]*D,b[1]];c.bursts=uses(burstUses(lvl));break}
  }
  c.hp0=Math.round(hp*r.hp);
  return c;
}

// Monster guideline values (DMG "Creating a Monster")
function guideDpr(c){c=crNum(c);if(c<1)return[1,2.5,4.5,7][[0,.125,.25,.5].indexOf(c)]??1;return c<20?11.5+6*(c-1):131.5+18*(c-20)}
function guideHp(c){c=crNum(c);if(c<1)return{0:4,0.125:21,0.25:42,0.5:60}[c]??4;return c<20?78+15*(c-1):378+45*(c-20)}
function guideAc(c){c=crNum(c);return c<4?13:c<5?14:c<8?15:c<10?16:c<13?17:c<17?18:19}
function guideAtk(c){c=crNum(c);return c<4?3:c<5?4:c<8?5:c<11?6:c<16?7:c<17?8:c<21?9:c<24?10:c<27?11:c<30?12:13}

function monsterProfile(m){
  const d=mdata(m);let p=d&&d.sb&&d.sb.sim;let approx=false;
  if(!p){approx=true;const dpr=guideDpr(m.cr);p={hp:guideHp(m.cr),ac:guideAc(m.cr),dx:1,r:[[guideAtk(m.cr),Math.round(dpr/1.3)]]}}
  else{
    // spellcasters whose attacks don't reflect their power: top up toward the DMG guideline
    const ev=p.r.reduce((a,[b,dm])=>a+Math.max(.05,Math.min(.95,(21-(15-b))/20))*dm,0);
    const sv=p.s?p.s[1]*p.s[2]*.55/(p.s[3]===7?4:p.s[3]?7/(7-p.s[3]):1):0;
    const g=guideDpr(m.cr);
    if(ev+sv<.35*g){approx=true;p={...p,r:[...p.r,[guideAtk(m.cr),Math.round(Math.max(0,.45*g-ev))]]};
      if(!p.s)p.s=[guideAtk(m.cr)+10,Math.round(.7*g),3,7,1]}
  }
  return{...p,approx};
}

function rollHit(bonus,ac,adv){let d=1+Math.floor(Math.random()*20);if(adv)d=Math.max(d,1+Math.floor(Math.random()*20));
  if(d===1)return 0;if(d===20)return 1.5;return d+bonus>=ac?1:0}

function simSetup(){
  const ed=S.rules,o=OPT[S.opt||"typical"],r=RES[S.res||"fresh"];
  const chars=[];
  for(const g of S.party){for(let i=0;i<g.n;i++){
    const cls=g.cls&&g.cls!=="mix"?g.cls:MIX_ORDER[(chars.length)%MIX_ORDER.length];
    chars.push(charProfile(cls,g.lvl,ed,o,r))}}
  const mons=[];let approx=false;
  for(const m of S.mons){const p=monsterProfile(m);approx=approx||p.approx;for(let i=0;i<m.n;i++)mons.push(p)}
  if(!chars.length||!mons.length)return null;
  return{chars,mons,approx,acc:{n:0,wins:0,downs:0,deaths:0,tpk:0,hpLost:0,rounds:[]}};
}
function simRun(st,trials){
  const{chars,mons,acc}=st;
  const P=chars.map(c=>({...c})),Mn=mons.map(p=>({p,hp:0,rech:true}));
  for(let t=0;t<trials;t++){
    for(let i=0;i<P.length;i++){const c=chars[i],q=P[i];q.hp=c.hp0;q.down=false;q.dead=false;q.fails=0;q.succ=0;q.stable=false;
      q.bursts=c.bursts;q.pickups=c.pickups;q.lay=c.layOnHands;q.surge=c.surge;q.sw=c.secondWind;q.smite=c.smite}
    for(const m of Mn){m.hp=m.p.hp;m.rech=true;m.used=false}
    let anyDown=false,round=0,partyFirst=Math.random()<.5;
    const aliveM=()=>{let n=0;for(const m of Mn)if(m.hp>0)n++;return n};
    const up=()=>P.filter(q=>!q.down&&!q.dead);
    const target=()=>{let lo=null;for(const m of Mn)if(m.hp>0&&(!lo||m.hp<lo.hp))lo=m;return lo};
    const partyTurn=()=>{
      for(const q of P){
        if(q.dead)continue;
        if(q.down){ // death save
          if(q.stable)continue;
          const d=1+Math.floor(Math.random()*20);
          if(d===20){q.down=false;q.hp=1;q.fails=q.succ=0}else if(d===1)q.fails+=2;else if(d<10)q.fails++;else q.succ++;
          if(q.fails>=3)q.dead=true;else if(q.succ>=3)q.stable=true;
          continue;
        }
        if(!aliveM())return;
        // bonus-action healing: pick up a downed ally
        const downed=P.find(x=>x.down&&!x.dead);
        if(downed&&q.pickups>0){q.pickups--;downed.down=false;downed.stable=false;downed.fails=downed.succ=0;downed.hp=Math.min(downed.maxhp,Math.round(q.heal))}
        else if(q.sw>0&&q.hp<q.maxhp/2){q.hp=Math.min(q.maxhp,q.hp+q.sw);q.sw=0}
        // paladin: lay on hands instead of attacking if someone is down
        const d2=P.find(x=>x.down&&!x.dead);
        if(d2&&q.lay>0){const h=Math.min(q.lay,10+q.maxhp/6);q.lay-=h;d2.down=false;d2.stable=false;d2.fails=d2.succ=0;d2.hp=Math.round(h);continue}
        // big spell
        if(q.burst&&q.bursts>0&&aliveM()>=Math.min(2,q.burst[1])){
          q.bursts--;let n=q.burst[1];
          for(const m of [...Mn].filter(m=>m.hp>0).sort((a,b)=>b.hp-a.hp)){
            if(n--<=0)break;const fail=1+Math.floor(Math.random()*20)+m.p.dx<q.dc;m.hp-=q.burst[0]*(fail?1:.5)}
        }else{
          const reps=q.surge>0&&round===1?(q.surge--,2):1;
          for(let rep=0;rep<reps;rep++)for(const[n,dmg,kind]of q.atk)for(let k=0;k<n;k++){
            const m=target();if(!m)break;
            if(kind==="save"){const fail=1+Math.floor(Math.random()*20)+m.p.dx<q.dc;if(fail)m.hp-=dmg}
            else{const h=rollHit(q.hit,m.p.ac,q.adv);if(h){let dd=dmg*h;if(q.smite>0&&(h>1||m.hp>dd)){q.smite--;dd+=q.smiteDmg*h}m.hp-=dd}}
          }
        }
        if(q.aoeRound){let n=q.aoeRound[1];for(const m of Mn){if(m.hp<=0)continue;if(n--<=0)break;m.hp-=q.aoeRound[0]*.75}}
      }
    };
    const pick=()=>{const u=up();if(!u.length)return null;let s=0;for(const q of u)s+=q.front;let x=Math.random()*s;for(const q of u){x-=q.front;if(x<=0)return q}return u[u.length-1]};
    const hurt=(q,dmg)=>{q.hp-=dmg*q.dr;if(q.hp<=0){
      if(-q.hp>=q.maxhp)q.dead=true; // massive damage
      q.hp=0;q.down=true;q.fails=q.succ=0;q.stable=false;anyDown=true}};
    const monTurn=()=>{
      for(const m of Mn){
        if(m.hp<=0)continue;
        if(!up().length)return;
        const p=m.p;
        if(p.s&&!m.rech&&p.s[3]>0&&p.s[3]<7&&1+Math.floor(Math.random()*6)>=p.s[3])m.rech=true;
        if(p.s&&m.rech&&!(p.s[3]===7&&m.used)){
          m.rech=p.s[3]===0;m.used=true;
          const tg=[...up()].sort(()=>Math.random()-.5).slice(0,p.s[2]);
          for(const q of tg){const fail=1+Math.floor(Math.random()*20)+q.save<p.s[0];
            const dd=q.saveDr<1&&p.s[4]?(fail?p.s[1]/2:0):(fail?p.s[1]:(p.s[4]?p.s[1]/2:0));if(dd)hurt(q,dd)}
        }else for(const[b,dmg]of p.r){const q=pick();if(!q)break;const h=rollHit(b,q.ac,q.adv);if(h)hurt(q,dmg*h)}
        if(p.l){const q=pick();if(q){const h=rollHit(p.l[0],q.ac,q.adv);if(h)hurt(q,p.l[1]*h)}}
      }
    };
    let result=null;
    while(round<30){
      round++;
      if(partyFirst){partyTurn();if(!aliveM()){result="win";break}monTurn();if(!up().length){result="lose";break}}
      else{monTurn();if(!up().length){result="lose";break}partyTurn();if(!aliveM()){result="win";break}}
    }
    acc.n++;if(result==="win")acc.wins++;else if(result==="lose")acc.tpk++;
    if(anyDown)acc.downs++;if(P.some(q=>q.dead))acc.deaths++;
    acc.rounds.push(round);
    let lost=0,tot=0;for(const q of P){tot+=q.maxhp;lost+=q.maxhp-Math.max(0,q.hp)}acc.hpLost+=lost/tot;
  }
}
function simResult(st){
  const a=st.acc,n=a.n,rounds=[...a.rounds].sort((x,y)=>x-y);
  return{trials:n,win:a.wins/n,down:a.downs/n,death:a.deaths/n,tpk:a.tpk/n,draw:(n-a.wins-a.tpk)/n,
    med:rounds[n>>1],p10:rounds[Math.floor(n*.1)],p90:rounds[Math.floor(n*.9)],hpLost:a.hpLost/n,approx:st.approx};
}
function simulate(trials=2000){const st=simSetup();if(!st)return null;simRun(st,trials);return simResult(st)}
