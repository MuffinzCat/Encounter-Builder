// Bestiariusz (lewy panel): filtrowanie, sortowanie, kropki trudności.
function filtered(){
  const t=$("q").value.trim().toLowerCase(),lo=crNum(S.crmin),hi=crNum(S.crmax);
  const list=M.filter(m=>{const c=crNum(m.cr);return c>=lo&&c<=hi&&(!t||m.name.toLowerCase().includes(t))&&(!S.ftype||m.type===S.ftype)&&(!S.fsrc||m.src===S.fsrc)});
  return S.sort==="az"?list.sort((a,b)=>a.name.localeCompare(b.name)):list.sort((a,b)=>crNum(a.cr)-crNum(b.cr)||a.name.localeCompare(b.name));
}
function dotColor(cr){
  // how scary is ONE of this monster for the current party
  const r=evaluate([{cr,n:1}]);return COLORS[r.idx];
}
function renderLib(){
  const list=filtered();
  $("libcount").textContent=`${list.length} ${t("ui.libCount")} ${M.length}`;
  $("edinfo").textContent=`${t("ui.monstersBy")} ${SRD_NAME[S.rules]} (${t("ui.rulesShort")} ${S.rules})${S.custom.length?` + ${S.custom.length} ${t("ui.yours")}`:""}`;
  const th=THEMES.find(t=>t.id===S.theme)||THEMES[0],pn=list.filter(m=>inTheme(m,th)).length;
  $("poolinfo").textContent=`${pn} ${currentLanguage==="pl"?plural(pn,"kandydat","kandydaci","kandydatów"):""+(pn===1?" candidate":" candidates")} ${currentLanguage==="pl"?"z":"from"} bestiary`;
  if(!list.length){$("lib").innerHTML=`<div class="libempty">${t("ui.noFilter")}</div>`;return}
  let html="",lastCr=null;
  for(const m of list){
    if(S.sort==="cr"&&m.cr!==lastCr){lastCr=m.cr;html+=`<div class="grp">CR ${m.cr}<span>${fmt(XP[m.cr])} XP</span></div>`}
    html+=`<div class="libitem" data-n="${esc(m.name)}" data-c="${m.cr}" title="${t("ui.libTitle")}">
      <span class="dot" style="background:${dotColor(m.cr)}" title="${t("ui.dotTitle")}"></span>
      <span class="nm" title="${esc(m.name)} — ${localizedType(m.type)}, ${esc(m.src)}">${esc(m.name)}</span>${m.custom?`<span class="src">${esc(m.src)}</span>`:""}${S.sort==="az"?`<span class="cr">CR ${m.cr}</span>`:""}
      <button aria-label="${t("ui.addName")} ${esc(m.name)}">+</button></div>`;
  }
  $("lib").innerHTML=html;
}
