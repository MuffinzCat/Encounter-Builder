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
$("ftype").innerHTML=`<option value="">Wszystkie typy</option>`+Object.entries(TYPES).map(([k,v])=>`<option value="${k}">${v}</option>`).join("");
$("ftype").onchange=e=>{S.ftype=e.target.value;render()};
$("fsrc").onchange=e=>{S.fsrc=e.target.value;render()};
$("theme").innerHTML=THEMES.map(t=>`<option value="${t.id}">${t.name}</option>`).join("");
$("theme").onchange=e=>{S.theme=e.target.value;render()};
