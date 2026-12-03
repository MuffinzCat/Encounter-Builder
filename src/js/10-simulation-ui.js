// Wyświetlanie wyników symulacji i uruchamianie jej w tle (paczki po 250 walk).
const pct=v=>Math.round(v*100)+"%";
let simKey="",simTimer=null,simJob=0;
function simSummary(r){
  const w=r.win;
  let s=w>=.97?t("sim.summary97"):w>=.85?t("sim.summary85"):w>=.6?t("sim.summary60"):w>=.35?t("sim.summary35"):w>=.1?t("sim.summary10"):t("sim.summary0");
  s+=r.down<.1?t("sim.noDrop"):r.down<.4?t("sim.someDrop",{pct:pct(r.down)}):t("sim.someDrop",{pct:pct(r.down)});
  if(r.death>=.05)s+=t("sim.deathRisk",{pct:pct(r.death)});
  s+=t("sim.duration",{rounds:r.med,roundWord:currentLanguage==="pl"?plural(r.med,"rundę","rundy","rund"):"round(s)",pct:pct(r.hpLost)});
  return s;
}
function drawSim(r){
  if(!r){$("simout").innerHTML=`<div class="empty">${t("sim.empty")}</div>`;$("simcount").textContent="";return}
  const col=v=>v>=.85?"var(--d1)":v>=.6?"var(--d2)":v>=.35?"var(--d3)":"var(--d4)";
  $("simcount").textContent=`${fmt(r.trials)} ${t("sim.trials")}`;
  $("simout").innerHTML=`
    <div class="tiles">
      <div class="tile" style="--tc:${col(r.win)}"><b>${pct(r.win)}</b><span>${t("sim.won")}</span></div>
      <div class="tile"><b>${pct(r.down)}</b><span>${t("sim.down")}</span></div>
      <div class="tile" style="--tc:${r.death>=.1?"var(--d4)":"var(--ink)"}"><b>${pct(r.death)}</b><span>${t("sim.death")}</span></div>
      <div class="tile" style="--tc:${r.tpk>=.1?"var(--d4)":"var(--ink)"}"><b>${pct(r.tpk)}</b><span>${t("sim.tpk")}</span></div>
      <div class="tile"><b>${r.med}</b><span>${t("sim.rounds")}</span></div>
      <div class="tile"><b>${pct(r.hpLost)}</b><span>${t("sim.hpUsed")}</span></div>
    </div>
    <p class="simsum">${simSummary(r)}${r.draw>=.02?t("sim.draw",{pct:pct(r.draw)}):""}</p>
    <div class="simnote">${t("sim.note")}${r.approx?t("sim.approx"):""}</div>`;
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
