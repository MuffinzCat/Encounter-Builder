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
  $("libcount").textContent=`${list.length} z ${M.length}`;
  $("edinfo").textContent=`Potwory z ${SRD_NAME[S.rules]} (zasady ${S.rules})${S.custom.length?` + ${S.custom.length} twoich`:""}`;
  const th=THEMES.find(t=>t.id===S.theme)||THEMES[0],pn=list.filter(m=>inTheme(m,th)).length;
  $("poolinfo").textContent=`${pn} ${plural(pn,"kandydat","kandydaci","kandydatów")} z bestiariusza`;
  if(!list.length){$("lib").innerHTML=`<div class="libempty">Nic nie pasuje do filtrów. Zmień nazwę albo zakres CR.</div>`;return}
  let html="",lastCr=null;
  for(const m of list){
    if(S.sort==="cr"&&m.cr!==lastCr){lastCr=m.cr;html+=`<div class="grp">CR ${m.cr}<span>${fmt(XP[m.cr])} XP</span></div>`}
    html+=`<div class="libitem" data-n="${esc(m.name)}" data-c="${m.cr}" title="Kliknij nazwę, żeby zobaczyć statblock. Przeciągnij albo kliknij +, żeby dodać.">
      <span class="dot" style="background:${dotColor(m.cr)}" title="Trudność jednej sztuki dla tej drużyny"></span>
      <span class="nm" title="${esc(m.name)} — ${TYPES[m.type]||m.type}, ${esc(m.src)}">${esc(m.name)}</span>${m.custom?`<span class="src">${esc(m.src)}</span>`:""}${S.sort==="az"?`<span class="cr">CR ${m.cr}</span>`:""}
      <button aria-label="Dodaj ${esc(m.name)}">+</button></div>`;
  }
  $("lib").innerHTML=html;
}
