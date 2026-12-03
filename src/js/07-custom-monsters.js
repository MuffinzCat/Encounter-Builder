// Własne potwory (szybkie dodawanie, import/eksport, lista „Twoje”), kliknięcia w drużynie i starciu, przeciąganie z bestiariusza.
const dlg=$("dlg");
$("cCr").innerHTML=CRS.map(c=>`<option value="${c}" ${c==="1"?"selected":""}>${c} (${fmt(XP[c])} XP)</option>`).join("");
$("cType").innerHTML=Object.entries(TYPES).map(([k,v])=>`<option value="${k}" ${k==="humanoid"?"selected":""}>${localizedType(k)}</option>`).join("");
function refreshCustomLocalization(){
  const currentType=$("cType").value;
  $("cType").innerHTML=Object.entries(TYPES).map(([k,v])=>`<option value="${k}" ${k===currentType?"selected":""}>${localizedType(k)}</option>`).join("");
}
$("openCustom").onclick=()=>{$("dlged").textContent=`(${t("ui.rulesShort")} ${S.rules})`;dlg.showModal();$("cName").focus()};
$("closeDlg").onclick=()=>dlg.close();
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
document.querySelector(".dlg .tabs").onclick=e=>{const b=e.target.closest("button");if(!b)return;
  document.querySelectorAll(".dlg .tabs button").forEach(x=>x.setAttribute("aria-selected",x===b));
  document.querySelectorAll(".dlg .pane").forEach(p=>p.classList.toggle("on",p.dataset.p===b.dataset.p))};
function normCr(v){v=String(v).trim().replace(",",".");const map={"0.125":"1/8","0.25":"1/4","0.5":"1/2",".125":"1/8",".25":"1/4",".5":"1/2"};v=map[v]||v;return XP[v]!==undefined?v:null}
function normType(v){v=String(v||"").trim().toLowerCase();if(!v)return"monstrosity";if(TYPES[v])return v;if(TYPE_ALIASES[v])return TYPE_ALIASES[v];
  const hit=Object.entries(TYPES).find(([k,l])=>l.toLowerCase()===v||k.startsWith(v));return hit?hit[0]:null}
function upsert(list){let added=0,updated=0;
  for(const m of list){const i=S.custom.findIndex(c=>c.name.toLowerCase()===m.name.toLowerCase()&&c.src===m.src);
    if(i>=0){S.custom[i]=m;updated++}else{S.custom.push(m);added++}}
  rebuild();render();return{added,updated}}
function flash(id,text,cls){const el=$(id);el.textContent=text;el.className="msg "+(cls||"")}
$("cAdd").onclick=()=>{
  const name=$("cName").value.trim();if(!name){flash("cMsg",t("custom.needName"),"err");$("cName").focus();return}
  const src=$("cSrc").value.trim()||"Homebrew";
  if(SRD[S.rules].some(x=>x.name.toLowerCase()===name.toLowerCase())){flash("cMsg",t("custom.srdClash",{name,source:src}),"err");return}
  if(src==="SRD"){flash("cMsg",t("custom.srdReserved"),"err");return}
  const notes=$("cNotes").value.trim();
  const r=upsert([{name,cr:$("cCr").value,type:$("cType").value,src,...(notes?{notes}:{})}]);$("cNotes").value="";
  flash("cMsg",r.updated?t("custom.updated",{name}):t("custom.added",{name}),"ok");$("cName").value="";$("cName").focus();
};
$("cName").onkeydown=e=>{if(e.key==="Enter")$("cAdd").click()};
$("bImport").onclick=()=>{
  const txt=$("bulk").value.trim();if(!txt){flash("bMsg",t("custom.paste"),"err");return}
  const out=[],errs=[];
  let rows=null;try{const j=JSON.parse(txt);if(Array.isArray(j))rows=j}catch(_){}
  if(rows){rows.forEach((r,i)=>{const cr=normCr(r.cr),type=normType(r.type);
    if(!r.name||!cr||!type)errs.push(i+1);else out.push({name:String(r.name).trim(),cr,type,src:String(r.src||r.source||"Homebrew").trim(),...(r.notes?{notes:String(r.notes)}:{}),...(r.sb&&typeof r.sb==="object"?{sb:r.sb}:{}),...(r.form&&typeof r.form==="object"?{form:r.form}:{})})})}
  else txt.split(/\n/).forEach((line,i)=>{if(!line.trim())return;
    const p=line.split(/[;\t|]/).map(x=>x.trim());const cr=normCr(p[1]??""),type=normType(p[2]);
    if(!p[0]||!cr||!type)errs.push(i+1);else out.push({name:p[0],cr,type,src:(p[3]||"Homebrew").replace(/^SRD$/i,"Homebrew")})});
  const clash=out.filter(m=>SRD[S.rules].some(x=>x.name.toLowerCase()===m.name.toLowerCase()));
  for(const m of clash)m.name=`${m.name} (${m.src})`;
  if(!out.length){flash("bMsg",t("custom.noRecognized"),"err");return}
  const r=upsert(out);
  flash("bMsg",t("custom.importSummary",{added:r.added,updated:r.updated})+(clash.length?t("custom.clash",{count:clash.length}):"")+(errs.length?t("custom.skipped",{lines:errs.slice(0,8).join(", "),more:errs.length>8?"…":""}):""),errs.length?"err":"ok");
  if(!errs.length)$("bulk").value="";
};
$("bExport").onclick=async()=>{
  if(!S.custom.length){flash("bMsg",t("custom.noCustom"),"err");return}
  const j=JSON.stringify(S.custom,null,1);
  try{await navigator.clipboard.writeText(j);flash("bMsg",t("custom.copied",{count:S.custom.length}),"ok")}
  catch(_){$("bulk").value=j;$("bulk").select();flash("bMsg",t("custom.clipboardFallback"),"ok")}
};
function renderMine(){
  $("minecount").textContent=S.custom.length;
  $("mine").innerHTML=S.custom.length?S.custom.map((c,i)=>`<div><span>${esc(c.name)}</span><span class="meta">CR ${c.cr} · ${localizedType(c.type)}</span><span class="src">${esc(c.src)}</span><button class="del" data-ed="${i}" aria-label="${t("ui.edit")} ${esc(c.name)}" title="${t("ui.edit")}">✎</button><button class="del" data-rm="${i}" aria-label="${t("ui.remove")} ${esc(c.name)}">×</button></div>`).join("")
    :`<div class="msg" style="background:none">${t("custom.empty")}</div>`;
}
$("mine").onclick=e=>{const ed=e.target.closest("[data-ed]");
  if(ed){const c=S.custom[+ed.dataset.ed];const f=c.form||Object.assign(blankForm(),c.sb?sbFromSRDToForm(c.sb,c.name):{},{name:c.name,cr:c.cr,type:c.type,notes:c.notes||""});f.name=c.name;f.src=c.src;openCreator(f,c.name+"|"+c.src);return}
  const b=e.target.closest("[data-rm]");if(!b)return;S.custom.splice(+b.dataset.rm,1);rebuild();render()};
["crmin","crmax"].forEach(id=>{
  $(id).innerHTML=CRS.map(c=>`<option value="${c}">${c}</option>`).join("");
  $(id).onchange=e=>{S[id]=e.target.value;
    if(crNum(S.crmin)>crNum(S.crmax)){if(id==="crmin")S.crmax=S.crmin;else S.crmin=S.crmax}render()};
});
document.addEventListener("click",e=>{
  if(e.target.id==="adjundo"&&undo){S.mons=undo;undo=null;render();adjMsg(t("ui.restored"));return}
  if(e.target.id==="undo"&&undo){S.mons=undo;undo=null;$("randnote").textContent=t("ui.restored");render();return}
  if(e.target.id==="clearmons"){undo=structuredClone(S.mons);S.mons=[];render();$("randnote").innerHTML=`${t("ui.cleared")} <button class="textbtn" id="undo">${t("ui.undo")}</button>`;return}
  const lb=e.target.closest(".libitem button");
  if(lb){const it=lb.closest(".libitem");addMonster(it.dataset.n,it.dataset.c);return}
  const b=e.target.closest("[data-a]");if(!b)return;const it=b.closest(".item");if(!it)return;
  const i=+it.dataset.i,a=b.dataset.a;
  if(a[0]==="p"||a[0]==="l"){const g=S.party[i];
    if(a==="pinc")g.n=Math.min(12,g.n+1);if(a==="pdec")g.n=Math.max(1,g.n-1);
    if(a==="linc")g.lvl=Math.min(20,g.lvl+1);if(a==="ldec")g.lvl=Math.max(1,g.lvl-1);
    if(a==="pdel"&&S.party.length>1)S.party.splice(i,1);}
  if(a[0]==="m"){const m=S.mons[i];
    if(a==="minc")m.n=Math.min(99,m.n+1);if(a==="mdec"){m.n--;if(m.n<1)S.mons.splice(i,1)}
    if(a==="mdel")S.mons.splice(i,1);if(a==="mlair")m.lair=!m.lair;}
  render();
});


/* Drag & drop (mouse / pen; on touch use the + button) */
let drag=null,justDragged=false;
$("lib").addEventListener("pointerdown",e=>{
  const it=e.target.closest(".libitem");
  if(!it||e.target.closest("button")||e.pointerType==="touch"||e.button!==0)return;
  drag={it,x:e.clientX,y:e.clientY,ghost:null};
});
window.addEventListener("pointermove",e=>{
  if(!drag)return;
  if(!drag.ghost){
    if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<5)return;
    drag.ghost=Object.assign(document.createElement("div"),{className:"ghost",textContent:`${drag.it.dataset.n} · CR ${drag.it.dataset.c}`});
    document.body.appendChild(drag.ghost);document.body.classList.add("dragging");
  }
  drag.ghost.style.left=e.clientX+"px";drag.ghost.style.top=e.clientY+"px";
  const over=document.elementFromPoint(e.clientX,e.clientY)?.closest(".calc");
  $("drop").classList.toggle("over",!!over);
});
window.addEventListener("pointerup",e=>{
  if(!drag)return;
  if(drag.ghost){
    const over=document.elementFromPoint(e.clientX,e.clientY)?.closest(".calc");
    drag.ghost.remove();document.body.classList.remove("dragging");$("drop").classList.remove("over");
    if(over)addMonster(drag.it.dataset.n,drag.it.dataset.c);
    justDragged=true;setTimeout(()=>justDragged=false,50);
  }
  drag=null;
});
