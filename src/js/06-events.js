// Obsługa kliknięć i zmian: przełącznik zasad, drużyna, filtry, przeciąganie potworów.
$("rules").onclick=e=>{const b=e.target.closest("button");if(!b||b.dataset.r===S.rules)return;
  save();S=loadEdition(b.dataset.r);undo=null;$("adjnote").textContent="";rebuild();$("q").value="";$("randnote").textContent="";
  if(dlg.open)dlg.close();if(sbd.open)sbd.close();render()};
$("sort").onclick=e=>{const b=e.target.closest("button");if(b){S.sort=b.dataset.s;render()}};
$("target").onclick=e=>{const b=e.target.closest("button");if(b){S.target=+b.dataset.d;render()}};
$("types").onchange=e=>{S.types=e.target.value;save()};
$("roll").onclick=roll;
$("reset").onclick=()=>{undo=null;$("adjnote").textContent="";S.party=structuredClone(DEFAULT.party);S.mons=[];S.opt="typical";S.res="fresh";S.theme="any";S.target=2;$("randnote").textContent="";render()};
$("addgroup").onclick=()=>{const last=S.party[S.party.length-1];const used=S.party.map(g=>g.cls);
  S.party.push({n:1,lvl:last?.lvl||1,cls:MIX_ORDER.find(c=>!used.includes(c))||"fighter"});render()};
$("party").addEventListener("change",e=>{const sel=e.target.closest("[data-cls]");if(sel){S.party[+sel.dataset.cls].cls=sel.value;render()}});
$("q").oninput=renderLib;
$("ftype").innerHTML=`<option value="">${t("ui.allTypes")}</option>`+Object.entries(TYPES).map(([k,v])=>`<option value="${k}">${localizedType(k)}</option>`).join("");
$("ftype").onchange=e=>{S.ftype=e.target.value;render()};
$("fsrc").onchange=e=>{S.fsrc=e.target.value;render()};
$("theme").innerHTML=THEMES.map(th=>`<option value="${th.id}">${t("theme."+th.id)}</option>`).join("");
$("theme").onchange=e=>{S.theme=e.target.value;render()};
document.querySelectorAll(".lang-btn").forEach(b=>b.onclick=()=>setLanguage(b.dataset.lang));
function refreshLocalization(){
  $("ftype").innerHTML=`<option value="">${t("ui.allTypes")}</option>`+Object.entries(TYPES).map(([k,v])=>`<option value="${k}" ${k===S.ftype?"selected":""}>${localizedType(k)}</option>`).join("");
  $("theme").innerHTML=THEMES.map(th=>`<option value="${th.id}" ${th.id===S.theme?"selected":""}>${t("theme."+th.id)}</option>`).join("");
}
