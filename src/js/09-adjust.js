// Przyciski „Trudniej / Łatwiej”: rodziny potworów i wyszukiwanie najmniejszej zmiany.
const ROLE_WORDS=new Set(["minion","warrior","boss","captain","chief","chieftain","leader","young","adult","ancient","wyrmling","elder","lesser","greater","fanatic","acolyte","veteran","infantry","stalker","skirmisher","lord","spawn","giant","swarm","of","sentinel","trooper","champion","war"]);
const MANUAL_FAMILIES=[["Acolyte","Priest"],["Priest Acolyte","Priest"],["Cultist","Cult Fanatic"],["Guard","Veteran","Knight"],["Guard","Guard Captain"],
  ["Warrior Infantry","Warrior Veteran"],["Goblin","Hobgoblin","Bugbear"],["Zombie","Ogre Zombie"],["Skeleton","Minotaur Skeleton"],["Ghoul","Ghast"],
  ["Wolf","Dire Wolf"],["Bandit","Thug","Bandit Captain"],["Tough","Tough Boss"],["Lemure","Imp","Bearded Devil"],["Dretch","Quasit","Vrock"],["Kobold","Kobold Warrior"]];
const famKey=n=>n.toLowerCase().replace(/[(),'/-]/g," ").split(/\s+/).filter(w=>w&&!ROLE_WORDS.has(w)).map(w=>w.replace(/s$/,"")).sort().join(" ");
function familyOf(m){
  const key=famKey(m.name),out=new Map();
  if(key)for(const x of M)if(famKey(x.name)===key)out.set(x.name+"|"+x.cr,x);
  for(const fam of MANUAL_FAMILIES)if(fam.includes(m.name))for(const n of fam){const x=M.find(y=>y.name===n);if(x)out.set(x.name+"|"+x.cr,x)}
  out.delete(m.name+"|"+m.cr);
  return[...out.values()].filter(x=>x.cr!==m.cr||x.name!==m.name);
}
const encKey=st=>st.filter(m=>m.n>0).map(m=>`${m.name}|${m.cr}|${m.n}|${m.lair?1:0}`).sort().join(";");
function withMonster(st,x,n){const o=st.map(m=>({...m}));const e=o.find(m=>m.name===x.name&&m.cr===x.cr);if(e)e.n+=n;else o.push({name:x.name,cr:x.cr,n});return o}
function adjust(dir){
  const cur=evaluate(S.mons);if(!cur.count||!cur.players)return;
  const target=Math.max(1,Math.min(4,cur.idx+dir));
  if(target===cur.idx){adjMsg(dir>0?"To już Deadly — trudniej się nie da w tej skali.":"To już Low — łatwiej się nie da w tej skali.");return}
  const b=cur.b,lo=b[target],hi=b[target+1],center=(lo+hi)/2;
  const fams=new Map(S.mons.map(m=>[m.name+"|"+m.cr,familyOf(m)]));
  // companions: same creature types as the encounter, not stronger than its strongest monster
  const types=new Set(S.mons.map(m=>mdata(m)?.type).filter(Boolean)),maxCr=Math.max(...S.mons.map(m=>crNum(m.cr)));
  const companions=dir>0?M.filter(x=>types.has(x.type)&&crNum(x.cr)<=maxCr&&!S.mons.some(m=>m.name===x.name)).sort(()=>Math.random()-.5).slice(0,10):[];
  const orig=new Map();for(const m of S.mons)orig.set(m.name+"|"+m.cr,m.n);
  const changed=st=>{const now=new Map();for(const m of st)now.set(m.name+"|"+m.cr,m.n);let d=0;
    for(const[k,v]of now)d+=Math.abs(v-(orig.get(k)||0));for(const[k,v]of orig)if(!now.has(k))d+=v;return d};
  const score=(st,ch)=>{const r=evaluate(st);if(!r.count)return 1e9;
    return Math.abs(r.idx-target)*10+Math.abs(r.xp-center)/(hi-lo)+changed(st)*.3+ch*.05+Math.max(0,r.count-12)*.6};
  const moves=st=>{const out=[];
    st.forEach((m,i)=>{
      const inc=st.map(x=>({...x}));inc[i].n++;out.push(inc);
      if(st.reduce((a,x)=>a+x.n,0)>1){const dec=st.map(x=>({...x}));dec[i].n--;out.push(dec.filter(x=>x.n>0))}
      for(const v of fams.get(m.name+"|"+m.cr)||[]){
        if(dir>0?crNum(v.cr)<=crNum(m.cr):crNum(v.cr)>=crNum(m.cr))continue;
        const one=st.map(x=>({...x}));one[i].n--;out.push(withMonster(one.filter(x=>x.n>0),v,1)); // promote/demote one
        if(m.n>1){const all=st.filter((_,j)=>j!==i);out.push(withMonster(all,v,m.n))}            // all of them
      }
    });
    for(const c of companions)out.push(withMonster(st,c,1));
    return out};
  const search=moves=>{
  const seen=new Set([encKey(S.mons)]);let beam=[{st:S.mons.map(m=>({...m})),ch:0}],best=null;
  for(let depth=1;depth<=5;depth++){
    const next=[];
    for(const s of beam)for(const st of moves(s.st)){
      const k=encKey(st);if(seen.has(k))continue;seen.add(k);
      const sc=score(st,depth),r=evaluate(st);const node={st,ch:depth,sc};next.push(node);
      if(r.idx===target&&(!best||sc<best.sc))best=node;
    }
    if(best&&best.sc<1)break;
    beam=next.sort((a,b)=>a.sc-b.sc).slice(0,40);if(!beam.length)break;
  }
  return best};
  let best=search(moves);
  if(!best){
    // last resort: swap a monster for a different one of the same creature type
    const subs=new Map(S.mons.map(m=>{const t=mdata(m)?.type;
      return[m.name+"|"+m.cr,M.filter(x=>x.type===t&&x.name!==m.name&&(dir>0?crNum(x.cr)>crNum(m.cr):crNum(x.cr)<crNum(m.cr))).sort(()=>Math.random()-.5).slice(0,15)]}));
    best=search(st=>{const out=moves(st);st.forEach((m,i)=>{for(const v of subs.get(m.name+"|"+m.cr)||[]){
      const rest=st.filter((_,j)=>j!==i);out.push(withMonster(rest,v,m.n));
      if(m.n>1){const one=st.map(x=>({...x}));one[i].n--;out.push(withMonster(one,v,1))}}});return out});
  }
  if(!best){adjMsg(dir<0
    ?`Nie da się zejść do ${LABELS[target]} bez usuwania ostatniego potwora. Podmień go ręcznie na słabszego albo powiększ drużynę.`
    :`Nie znalazłem sensownej zmiany do ${LABELS[target]}. Spróbuj dodać potwory ręcznie.`);return}
  const before=S.mons;undo=structuredClone(S.mons);
  S.mons=best.st;render();
  adjMsg(`${dir>0?"Trudniej":"Łatwiej"} → ${LABELS[target]}: ${diffText(before,S.mons)}.`,true);
}
function diffText(a,b){
  const cnt=st=>{const o=new Map();for(const m of st)o.set(m.name,(o.get(m.name)||0)+m.n);return o};
  const A=cnt(a),B=cnt(b),parts=[];
  for(const[n,v]of B){const d=v-(A.get(n)||0);if(d>0)parts.push(`+${d} ${n}`)}
  for(const[n,v]of A){const d=(B.get(n)||0)-v;if(d<0)parts.push(`−${-d} ${n}`)}
  return parts.join(", ")||"bez zmian";
}
function adjMsg(t,canUndo){$("adjnote").innerHTML=esc(t)+(canUndo?` <button class="textbtn" id="adjundo">Cofnij</button>`:"")}
