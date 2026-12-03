// Losowanie starć o zadanej trudności i motywie.
function roll(){
  const target=S.target,maxTypes=+S.types,th=thresholds();
  const theme=THEMES.find(t=>t.id===S.theme)||THEMES[0];
  const pool=filtered().filter(m=>inTheme(m,theme));
  if(!pool.length){$("randnote").textContent=t("random.noTheme",{theme:t("theme."+theme.id)});return}
  if(!S.party.length)return;
  const b=bounds(th),lo=b[target],hi=b[target+1],center=(lo+hi)/2;
  const usable=pool.filter(m=>evaluate([{cr:m.cr,n:1}],th).xp<=hi);
  if(!usable.length){$("randnote").textContent=t("random.allTooStrong",{difficulty:t(DIFFICULTY_KEYS[target])});return}
  const cands=[];
  for(let t=0;t<2500;t++){
    const k=1+Math.floor(Math.random()*maxTypes);
    let types;
    if(theme.lead){
      const leads=usable.filter(theme.lead),rest=usable.filter(m=>!theme.lead(m));
      if(!leads.length)break;
      const L=leads[Math.floor(Math.random()*leads.length)];
      types=[L,...[...rest].sort(()=>Math.random()-.5).slice(0,k-1)];
    }else types=[...usable].sort(()=>Math.random()-.5).slice(0,k);
    const mons=types.map(m=>({name:m.name,cr:m.cr,n:0}));
    for(let step=0;step<14;step++){
      const pickI=Math.floor(Math.random()*mons.length);
      if(theme.maxLead&&pickI===0&&mons[0].n>=theme.maxLead&&mons.length>1)mons[1+Math.floor(Math.random()*(mons.length-1))].n++;
      else mons[pickI].n++;
      const used=mons.filter(m=>m.n>0);
      const r=evaluate(used,th);
      if(r.xp>hi)break;
      if(r.idx===target&&used.length===mons.length){
        const score=Math.abs(r.xp-center)/(hi-lo)+Math.max(0,r.count-8)*0.08;
        cands.push({mons:used.map(m=>({...m})),score});
      }
    }
  }
  if(!cands.length){$("randnote").textContent=t("random.failed",{difficulty:t(DIFFICULTY_KEYS[target]),theme:t("theme."+theme.id)});return}
  cands.sort((a,b)=>a.score-b.score);
  const best=cands[0].score,good=cands.filter(c=>c.score<=best+0.15);
  const pick=good[Math.floor(Math.random()*good.length)];
  undo=structuredClone(S.mons);
  S.mons=pick.mons;render();
  $("randnote").innerHTML=`${t("random.rolled",{difficulty:t(DIFFICULTY_KEYS[target])})}${theme.id!=="any"?` · ${t("theme."+theme.id)}`:""}. <button class="textbtn" id="undo">${t("ui.undo")}</button>`;
}
