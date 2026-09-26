// Wyświetlanie wyników symulacji i uruchamianie jej w tle (paczki po 250 walk).
const pct=v=>Math.round(v*100)+"%";
let simKey="",simTimer=null,simJob=0;
function simSummary(r){
  const w=r.win;
  let s=w>=.97?"Drużyna wygrywa praktycznie zawsze":w>=.85?"Drużyna zwykle wygrywa":w>=.6?"Drużyna częściej wygrywa, ale porażka jest realna":w>=.35?"To rzut monetą":w>=.1?"Drużyna zwykle przegrywa":"Drużyna prawie nie ma szans";
  s+=r.down<.1?", raczej bez padania.":r.down<.4?`, choć w ${pct(r.down)} walk ktoś trafia na 0 HP.`:`, a w ${pct(r.down)} walk ktoś trafia na 0 HP.`;
  if(r.death>=.05)s+=` Ryzyko śmierci postaci: ${pct(r.death)}.`;
  s+=` Walka trwa zwykle ${r.med} ${plural(r.med,"rundę","rundy","rund")} i zjada ok. ${pct(r.hpLost)} HP drużyny.`;
  return s;
}
function drawSim(r){
  if(!r){$("simout").innerHTML=`<div class="empty">Dodaj drużynę i potwory, a zasymuluję walkę.</div>`;$("simcount").textContent="";return}
  const col=v=>v>=.85?"var(--d1)":v>=.6?"var(--d2)":v>=.35?"var(--d3)":"var(--d4)";
  $("simcount").textContent=`${fmt(r.trials)} walk`;
  $("simout").innerHTML=`
    <div class="tiles">
      <div class="tile" style="--tc:${col(r.win)}"><b>${pct(r.win)}</b><span>wygranych drużyny</span></div>
      <div class="tile"><b>${pct(r.down)}</b><span>walk, w których ktoś pada</span></div>
      <div class="tile" style="--tc:${r.death>=.1?"var(--d4)":"var(--ink)"}"><b>${pct(r.death)}</b><span>walk ze śmiercią postaci</span></div>
      <div class="tile" style="--tc:${r.tpk>=.1?"var(--d4)":"var(--ink)"}"><b>${pct(r.tpk)}</b><span>TPK (cała drużyna pada)</span></div>
      <div class="tile"><b>${r.med}</b><span>rund zwykle (${r.p10===r.p90?`zawsze ${r.p10}`:`${r.p10}–${r.p90}`})</span></div>
      <div class="tile"><b>${pct(r.hpLost)}</b><span>HP drużyny zużyte</span></div>
    </div>
    <p class="simsum">${simSummary(r)}${r.draw>=.02?` W ${pct(r.draw)} walk nikt nie wygrał w 30 rund.`:""}</p>
    <div class="simnote">Szacunek z uproszczonych walk: średnie statystyki klas, bez kontroli tłumu, terenu i specjalnych zdolności potworów.${r.approx?" Część potworów (rzucający czary albo twoje własne) ma obrażenia uzupełnione wg wytycznych DMG dla ich CR.":""}</div>`;
}
function scheduleSim(){
  const key=JSON.stringify([S.rules,S.opt,S.res,S.party,S.mons.map(m=>[m.name,m.cr,m.n,!!m.lair]),S.custom.length]);
  if(key===simKey)return;simKey=key;
  clearTimeout(simTimer);const job=++simJob;
  simTimer=setTimeout(()=>{
    const st=simSetup();if(!st){drawSim(null);return}
    $("sim").classList.add("busy");
    const TOTAL=2000,CHUNK=250;
    const step=()=>{if(job!==simJob)return;simRun(st,CHUNK);
      if(st.acc.n<TOTAL)setTimeout(step,0);else{$("sim").classList.remove("busy");drawSim(simResult(st))}};
    step();
  },250);
}
$("easier").onclick=()=>adjust(-1);$("harder").onclick=()=>adjust(1);
$("opt").onclick=e=>{const b=e.target.closest("button");if(b){S.opt=b.dataset.v;render()}};
$("res").onclick=e=>{const b=e.target.closest("button");if(b){S.res=b.dataset.v;render()}};
