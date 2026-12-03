// Okno statblocka potwora.
const sbd=$("sbd");
const mod=v=>{const m=Math.floor((v-10)/2);return (m>=0?"+":"−")+Math.abs(m)};
function feats(list){return list.map(([n,d])=>`<p class="feat"><i><b>${esc(n)}.</b></i> ${esc(d)}</p>`).join("")}
function line(k,v){return v?`<p><span class="k">${k}</span> ${esc(String(v))}</p>`:""}
function sbBody(f){return `      <div class="rule"></div>
      ${line("Armor Class",f.ac)}${line("Hit Points",f.hp)}${line("Speed",f.sp)}
      <div class="rule"></div>
      <div class="abil">${["STR","DEX","CON","INT","WIS","CHA"].map((k,i)=>`<div><b>${k}</b>${f.ab[i]} (${mod(f.ab[i])})</div>`).join("")}</div>
      <div class="rule"></div>
      ${line("Saving Throws",f.sv)}${line("Skills",f.sk)}${line("Damage Vulnerabilities",f.vu)}${line("Damage Resistances",f.re)}
      ${line("Damage Immunities",f.im)}${line("Condition Immunities",f.ci)}${line("Gear",f.gr)}${line("Senses",f.se)}${line("Languages",f.lg)}
      <p><span class="k">Challenge</span> ${f.cr} (${fmt(XP[f.cr])} XP${f.xl?`, or ${fmt(f.xl)} in lair`:""}) &nbsp; <span class="k">Proficiency Bonus</span> +${f.pb}</p>
      <div class="rule"></div>
      ${f.sa?feats(f.sa):""}
      ${f.ac2?`<h4>Actions</h4>${feats(f.ac2)}`:""}
      ${f.ba?`<h4>Bonus Actions</h4>${feats(f.ba)}`:""}
      ${f.rx?`<h4>Reactions</h4>${feats(f.rx)}`:""}
      ${f.la?`<h4>Legendary Actions</h4>${feats(f.la)}`:""}`}
function openSB(name,cr,formIdx=0){
  const m=M.find(x=>x.name===name&&x.cr===cr)||M.find(x=>x.name===name);
  const inEnc=S.mons.find(x=>x.name===name&&x.cr===cr);
  let html;
  if(m&&m.sb){
    const forms=m.sb.forms||[m.sb],f=forms[formIdx]||forms[0];
    html=`<div class="top"><div><h3>${esc(m.name)}</h3><div class="sub">${esc(f.h)}</div></div><button class="icon" data-close aria-label="${t("ui.close")}">×</button></div>
      ${forms.length>1?`<div class="forms">${forms.map((x,i)=>`<button data-form="${i}" aria-pressed="${i===formIdx}">${esc(x.f)}</button>`).join("")}</div>`:""}
      ${sbBody(f)}
      ${m.custom?`${m.notes?`<h4>${t("statblock.gmNotes")}</h4><div class="notes">${esc(m.notes)}</div>`:""}<div class="lic">${t("statblock.custom")} · ${t("statblock.source")}: ${esc(m.src)}</div>`
        :`<div class="lic">${t("statblock.srdSource")} ${S.rules==="2014"?"5.1":"5.2"} ${t("statblock.license")}</div>`}`;
  }else{
    const src=m?m.src:"—",type=m?(TYPES[m.type]||m.type):"";
    html=`<div class="top"><div><h3>${esc(name)}</h3><div class="sub">${esc(type)}${m?`, ${t("statblock.source")}: ${esc(src)}`:""}</div></div><button class="icon" data-close aria-label="${t("ui.close")}">×</button></div>
      <div class="rule"></div>
      <p><span class="k">Challenge</span> ${cr} (${fmt(XP[cr])} XP)</p>
      ${m&&m.notes?`<div class="notes">${esc(m.notes)}</div>`:`<p style="color:var(--muted)">${t("statblock.noStatblock")} ${m&&m.custom?t("statblock.completeCustom"):t("statblock.noData")}</p>`}`;
  }
  html+=`<div class="acts"><button class="primary" data-addsb>${t("ui.add")}</button>
    ${m?(m.custom?`<button class="ghostbtn" data-editc>${t("statblock.editCreator")}</button>`:m.sb?`<button class="ghostbtn" data-copyc>${t("statblock.copyCreator")}</button>`:""):""}
    ${inEnc?`<span class="msg">${t("statblock.inEncounter")}: ${inEnc.n}</span>`:""}</div>`;
  $("sb").innerHTML=html;$("sb").dataset.n=name;$("sb").dataset.c=cr;$("sb").dataset.f=formIdx;
  if(!sbd.open)sbd.showModal();
}
sbd.addEventListener("click",e=>{
  if(e.target===sbd||e.target.closest("[data-close]")){sbd.close();return}
  const sb=$("sb"),fb=e.target.closest("[data-form]");
  if(fb){openSB(sb.dataset.n,sb.dataset.c,+fb.dataset.form);return}
  if(e.target.closest("[data-editc]")||e.target.closest("[data-copyc]")){
    const m=M.find(x=>x.name===sb.dataset.n&&x.cr===sb.dataset.c);if(!m)return;
    if(e.target.closest("[data-editc]")){const f=m.form||Object.assign(blankForm(),m.sb?sbFromSRDToForm(m.sb,m.name):{},{name:m.name,cr:m.cr,type:m.type,notes:m.notes||""});f.name=m.name;f.src=m.src;openCreator(f,m.name+"|"+m.src)}
    else openCreator(sbFromSRDToForm(m.sb,m.name));return}
  if(e.target.closest("[data-addsb]")){addMonster(sb.dataset.n,sb.dataset.c);openSB(sb.dataset.n,sb.dataset.c,+sb.dataset.f)}
});
$("lib").addEventListener("click",e=>{
  if(justDragged||e.target.closest("button"))return;
  const it=e.target.closest(".libitem");if(it)openSB(it.dataset.n,it.dataset.c);
});
$("mons").addEventListener("click",e=>{
  const nm=e.target.closest(".name");if(!nm)return;
  const m=S.mons[+nm.closest(".item").dataset.i];if(m)openSB(m.name,m.cr);
});
