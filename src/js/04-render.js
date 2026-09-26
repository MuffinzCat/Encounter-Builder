// Główne rysowanie interfejsu: werdykt, pasek trudności, drużyna, starcie.
function render(){
  document.querySelectorAll("#rules button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.r===S.rules));
  document.querySelectorAll("#sort button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.s===S.sort));
  document.querySelectorAll("#target button").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.d===S.target));
  $("types").value=S.types;$("crmin").value=S.crmin;$("crmax").value=S.crmax;
  const srcs=[...new Set(M.map(m=>m.src))];
  if(S.fsrc&&!srcs.includes(S.fsrc))S.fsrc="";
  $("fsrc").innerHTML=`<option value="">Wszystkie źródła</option>`+srcs.map(x=>`<option ${x===S.fsrc?"selected":""}>${esc(x)}</option>`).join("");
  $("fsrc").value=S.fsrc;$("ftype").value=S.ftype;$("theme").value=S.theme;
  $("srcList").innerHTML=srcs.filter(x=>x!=="SRD").map(x=>`<option value="${esc(x)}">`).join("");
  renderMine();

  const r=evaluate(S.mons),empty=r.count===0||r.players===0;
  $("lvl").textContent=empty?"—":LABELS[r.idx];
  $("lvl").style.setProperty("--c",empty?"var(--muted)":COLORS[r.idx]);
  $("xp").textContent=fmt(r.xp);
  $("xplabel").textContent=S.rules==="2014"&&r.mult!==1?`XP skorygowane (${fmt(r.raw)} × ${r.mult})`:"XP potworów";
  $("hint").textContent=r.players===0?"Dodaj przynajmniej jednego gracza.":r.count===0?"Przeciągnij potwory z bestiariusza albo wylosuj starcie.":HINTS[r.idx];

  const b=r.b,top=b[4],max=Math.max(top*1.35,r.xp*1.05,1);
  const segs=[b[1],b[2]-b[1],b[3]-b[2],b[4]-b[3],max-b[4]];
  $("meter").innerHTML=segs.map((w,i)=>`<span style="flex:0 0 ${w/max*100}%;background:${COLORS[i]};opacity:${i===r.idx&&!empty?1:.45}"></span>`).join("");
  $("marker").style.left=Math.min(100,r.xp/max*100)+"%";
  $("marker").style.display=empty?"none":"block";
  $("ticks").innerHTML=segs.slice(0,4).map((w,i)=>`<div style="flex:0 0 ${w/max*100}%" title="${LABELS[i+1]} od ${fmt(Math.round(b[i+1]))} XP">${w/max>0.09?fmt(Math.round(b[i+1])):""}</div>`).join("");

  $("party").innerHTML=S.party.map((g,i)=>`<div class="item" data-i="${i}">
    ${stepper(g.n,"pdec","pinc","Liczba graczy")}
    <select class="cls" data-cls="${i}" aria-label="Klasa">${Object.entries(CLASSES).map(([k,v])=>`<option value="${k}" ${k===g.cls?"selected":""}>${v}</option>`).join("")}</select>
    <span class="lvlpick">${stepper(g.lvl,"ldec","linc","Poziom")}</span>
    <button class="del" data-a="pdel" aria-label="Usuń grupę" ${S.party.length===1?"style='visibility:hidden'":""}>×</button></div>`).join("");
  $("partysum").textContent=`${r.players} ${plural(r.players,"postać","postacie","postaci")}`;

  $("mons").innerHTML=S.mons.length?S.mons.map((m,i)=>`<div class="item" data-i="${i}">
    ${stepper(m.n,"mdec","minc","Liczba")}
    <span class="name" title="${esc(m.name)}">${esc(m.name)}</span>
    <span class="meta">${lairXp(m)?`<button class="lair" data-a="mlair" aria-pressed="${!!m.lair}" title="${m.lair?"Walka w legowisku — kliknij, żeby wyłączyć":"Kliknij, jeśli walka toczy się w legowisku"}">🏰</button>`:""}CR ${m.cr} · ${fmt(xpOf(m)*m.n)} XP</span>
    <button class="del" data-a="mdel" aria-label="Usuń ${esc(m.name)}">×</button></div>`).join("")+
    `<button class="textbtn" id="clearmons" style="align-self:flex-end;margin-top:4px">Wyczyść starcie</button>`
    :`<div class="dropzone">Upuść tutaj potwora z bestiariusza</div>`;
  $("monsum").innerHTML=r.count?`${r.count} ${plural(r.count,"potwór","potwory","potworów")}`:"";

  $("foot").textContent=S.rules==="2014"
    ?"DMG 2014: XP potworów × mnożnik za ich liczbę (korygowany dla drużyn poniżej 3 i od 6 osób), porównane z progami Easy/Medium/Hard/Deadly — pokazuję je jako Low/Moderate/High/Deadly. Kropka przy potworze w bestiariuszu to trudność jednej sztuki dla twojej drużyny. Potwory: SRD 5.1 © Wizards of the Coast, CC-BY 4.0."
    :"DMG 2024: suma XP potworów bez mnożników, porównana z budżetami Low/Moderate/High. Wszystko ponad budżet High oznaczam jako Deadly — to już poza oficjalną skalą. Kropka przy potworze w bestiariuszu to trudność jednej sztuki dla twojej drużyny. Potwory: SRD 5.2 © Wizards of the Coast, CC-BY 4.0. 🏰 przy potworze w starciu przełącza XP za walkę w legowisku.";

  document.querySelectorAll("#opt button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===S.opt));
  document.querySelectorAll("#res button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===S.res));
  const emptyEnc=r.count===0||r.players===0;
  $("easier").disabled=emptyEnc||r.idx<=1;$("harder").disabled=emptyEnc||r.idx>=4;
  renderLib();
  if(typeof scheduleSim==="function")scheduleSim();
  save();
}

function addMonster(name,cr,n=1){const ex=S.mons.find(m=>m.name===name&&m.cr===cr);if(ex)ex.n+=n;else S.mons.push({name,cr,n});render()}
