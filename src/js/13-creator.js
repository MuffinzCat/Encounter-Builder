// Kreator statblocków: formularz, podgląd na żywo, sugerowane CR, multiatak, zapis.
const SIZES=["Tiny","Small","Medium","Large","Huge","Gargantuan"];
const RECH={0:t("creator.rechargeNone"),5:t("creator.recharge56"),6:t("creator.recharge6"),7:t("creator.once")};
const cre=$("cre");
let CF=null,creEditKey=null;
const blankForm=()=>({name:"",src:"Homebrew",size:"Medium",type:"monstrosity",align:"unaligned",cr:"1",
  ac:13,acNote:"",hp:30,hd:"",speed:"30 ft.",ab:[10,10,10,10,10,10],

  traits:[],actions:[{n:"Claw",d:"",kind:"attack",bonus:4,dmg:"1d8+2",cnt:1,dc:12,sdmg:"",area:false,rech:0,half:true}],
  bonus:[],reactions:[],legendary:[],notes:"",maText:""});
const pbOf=cr=>{const c=crNum(cr);return c<5?2:c<9?3:c<13?4:c<17?5:c<21?6:c<25?7:c<29?8:9};
const diceAvg=s=>{s=String(s||"").replace(/\s/g,"").replace(/−/g,"-");if(!s)return 0;let t=0;
  for(const[,sg,part]of s.matchAll(/([+-]?)([^+-]+)/g)){const m=part.match(/^(\d*)d(\d+)$/i);
    const v=m?(+(m[1]||1))*(+m[2]+1)/2:(isNaN(+part)?0:+part);t+=sg==="-"?-v:v}return Math.max(0,t)};
const fmtDice=s=>String(s).replace(/\s/g,"").replace(/([+-])/g," $1 ").replace(/-/g,"−");

function actionDesc(a){
  if(a.d)return a.d;
  if(a.kind==="attack"){const avg=Math.floor(diceAvg(a.dmg));return `Attack Roll: +${a.bonus||0}. Hit: ${avg}${/d/i.test(a.dmg)?` (${fmtDice(a.dmg)})`:""} damage.`}
  if(a.kind==="save"){const avg=Math.floor(diceAvg(a.sdmg));
    return `Saving Throw: DC ${a.dc||10}${a.area?", each creature in the area":", one target"}. Failure: ${avg}${/d/i.test(a.sdmg)?` (${fmtDice(a.sdmg)})`:""} damage.${a.half?" Success: Half damage.":""}`}
  return "";
}
function actionName(a){return a.kind==="save"&&a.rech&&a.rech!==7&&!/\(/.test(a.n)?`${a.n} (Recharge ${a.rech===6?"6":a.rech+"–6"})`:a.kind==="save"&&a.rech===7&&!/\(/.test(a.n)?`${a.n} (1/Day)`:a.n}

function formToSim(F){
  const r=[];let s=null;
  for(const a of F.actions){
    if(a.kind==="attack"&&diceAvg(a.dmg)>0)for(let i=0;i<Math.max(0,+a.cnt||0);i++)r.push([+a.bonus||0,diceAvg(a.dmg)]);
    if(a.kind==="save"&&diceAvg(a.sdmg)>0){const c=[+a.dc||10,diceAvg(a.sdmg),a.area?3:1,+a.rech||0,a.half?1:0];if(!s||c[1]*c[2]>s[1]*s[2])s=c}
  }
  if(!r.length&&!s)return null;
  const sim={hp:+F.hp||1,ac:+F.ac||10,dx:Math.floor(((+F.ab[1]||10)-10)/2),r};
  if(!r.length){const g=guideDpr(F.cr);sim.r=[[guideAtk(F.cr),0]]}
  if(s)sim.s=s;
  if(F.legendary.length&&r.length)sim.l=r.reduce((a,b)=>b[1]<a[1]?b:a);
  return sim;
}
function maAuto(F){
  const W=["zero","one","two","three","four","five","six","seven","eight","nine","ten"],w=n=>W[n]||n;
  const who=`The ${(F.name||"creature").toLowerCase()}`;
  const multi=F.actions.filter(a=>a.kind==="attack"&&a.n&&(+a.cnt||0)>0),total=multi.reduce((t,a)=>t+(+a.cnt||0),0);
  const repl=F.actions.filter(a=>a.repl&&a.n&&!(a.kind==="attack"&&(+a.cnt||0)>0));
  if(total<2&&!(total>=1&&repl.length))return "";
  let t=multi.length===1?`${who} makes ${w(total)} ${multi[0].n} attack${total>1?"s":""}.`
    :`${who} makes ${w(total)} attacks: ${multi.map(a=>`${w(+a.cnt)} with ${a.n}`).join(" and ")}.`;
  if(repl.length){
    const orList=xs=>xs.length<3?xs.join(" or "):xs.slice(0,-1).join(", ")+", or "+xs[xs.length-1];
    const atk=repl.filter(a=>a.kind==="attack").map(a=>`a ${a.n} attack`),use=repl.filter(a=>a.kind!=="attack").map(a=>a.n);
    const parts=atk.length&&use.length?[...atk,...use.map(n=>`a use of ${n}`)]:[...atk,...(use.length?[`a use of ${orList(use)}`]:[])];
    t+=` It can replace one attack with ${orList(parts)}.`;
  }
  return t;
}
function formToSB(F){
  const list=a=>a.filter(x=>x.n||x.d).map(x=>[x.n||"—",x.d||""]);
  const sb={n:F.name||"Nowy potwór",cr:F.cr,t:F.type,h:`${F.size} ${F.type}, ${F.align||"unaligned"}`,
    ac:`${F.ac}${F.acNote?` (${F.acNote})`:""}`,hp:`${F.hp}${F.hd?` (${fmtDice(F.hd)})`:""}`,sp:F.speed,ab:F.ab.map(v=>+v||10),
    ...structToText(F),pb:pbOf(F.cr),
    sa:list(F.traits),ac2:F.actions.filter(a=>a.n).map(a=>[actionName(a),actionDesc(a)]),ba:list(F.bonus),rx:list(F.reactions),la:list(F.legendary)};
  const ma=(F.maText||"").trim()||maAuto(F);
  if(ma)sb.ac2.unshift(["Multiattack",ma]);
  for(const k of Object.keys(sb))if(sb[k]===""||(Array.isArray(sb[k])&&!sb[k].length&&k!=="ab"))delete sb[k];
  const sim=formToSim(F);if(sim)sb.sim=sim;
  return sb;
}

// DMG-style CR estimate from defence (HP, AC) and offence (damage/turn, attack bonus or DC)
function suggestCR(F){
  const idx=c=>CRS.indexOf(c),nearest=(fn,v)=>CRS.reduce((b,c)=>Math.abs(fn(c)-v)<Math.abs(fn(b)-v)?c:b,"0");
  const clampI=i=>Math.max(0,Math.min(CRS.length-1,Math.round(i)));
  let d=idx(nearest(guideHp,+F.hp||1));d=clampI(d+((+F.ac||10)-guideAc(CRS[d]))/2);
  const atk=F.actions.filter(a=>a.kind==="attack"),sv=F.actions.filter(a=>a.kind==="save"&&diceAvg(a.sdmg)>0);
  let dpr=atk.reduce((t,a)=>t+diceAvg(a.dmg)*(+a.cnt||0),0);
  for(const a of sv){const per=diceAvg(a.sdmg)*(a.area?2:1)*(a.rech===7?1/3:a.rech?1/(7-a.rech)*1.5:1);dpr=Math.max(dpr,per)}
  if(!dpr)return null;
  let o=idx(nearest(guideDpr,dpr));
  const bonus=atk.length?Math.max(...atk.map(a=>+a.bonus||0)):null,dc=sv.length?Math.max(...sv.map(a=>+a.dc||10)):null;
  if(bonus!==null)o=clampI(o+(bonus-guideAtk(CRS[o]))/2);else if(dc!==null)o=clampI(o+(dc-(guideAtk(CRS[o])+10))/2);
  return{cr:CRS[clampI((d+o)/2)],def:CRS[d],off:CRS[o],dpr:Math.round(dpr)};
}

function sbFromSRDToForm(sb,name){
  const f=(sb.forms||[sb])[0],F=blankForm();
  const [size,...rest]=f.h.split(" ");const typeAlign=rest.join(" ");
  Object.assign(F,{name:name+" (wariant)",src:"Homebrew",size:SIZES.includes(size)?size:"Medium",type:sb.t||"monstrosity",
    align:typeAlign.split(", ").slice(1).join(", ")||"unaligned",cr:f.cr,
    ac:parseInt(f.ac)||10,acNote:(f.ac.match(/\((.*?)\)/)||[])[1]||"",hp:parseInt(f.hp)||1,hd:((f.hp.match(/\((.*?)\)/)||[])[1]||"").replace(/\s/g,"").replace(/−/g,"-"),
    speed:f.sp||"",ab:[...f.ab],saves:f.sv||"",skills:f.sk||"",vul:f.vu||"",res:f.re||"",imm:f.im||"",cimm:f.ci||"",senses:f.se||"",langs:f.lg||"",
    traits:(f.sa||[]).map(([n,d])=>({n,d})),bonus:(f.ba||[]).map(([n,d])=>({n,d})),reactions:(f.rx||[]).map(([n,d])=>({n,d})),legendary:(f.la||[]).map(([n,d])=>({n,d}))});
  const sim=f.sim||sb.sim;
  const maSrc=(f.ac2||[]).find(([n])=>n==="Multiattack");F.maText=maSrc?maSrc[1]:"";
  F.actions=(f.ac2||[]).filter(([n])=>n!=="Multiattack").map(([n,d])=>{
    const a={n:n.replace(/\s*\((Recharge[^)]*|\d+\/Day)\)/i,""),d,kind:"other",bonus:0,dmg:"",cnt:0,dc:10,sdmg:"",area:false,rech:0,half:false};
    const hit=d.match(/(?:\+(\d+) to hit|Attack Roll: \+(\d+))/),dcm=d.match(/DC (\d+)/);
    const dmgs=[...(d.split(/Hit:|Failure:|failed save/i)[1]||"").matchAll(/(\d+) \(([^)]*d[^)]*)\)/g)];
    const dice=dmgs.map(x=>x[2].replace(/\s/g,"").replace(/−/g,"-")).join("+");
    if(hit&&dice){a.kind="attack";a.bonus=+(hit[1]||hit[2]);a.dmg=dice;
      a.cnt=sim?sim.r.filter(([b,dm])=>b===a.bonus&&Math.abs(dm-diceAvg(dice))<1.6).length:1}
    else if(dcm){const sd=[...d.matchAll(/(\d+) \((\d+d\d+[^)]*)\)/g)].map(x=>x[2].replace(/\s/g,""))[0];
      if(sd){a.kind="save";a.dc=+dcm[1];a.sdmg=sd;a.area=/cone|line|radius|sphere|cube|cylinder|emanation|each creature/i.test(d);a.half=/half/i.test(d);
        const rc=n.match(/Recharge (\d)/);a.rech=rc?+rc[1]:/\/Day/i.test(n)?7:0}}
    return a});
  if(F.actions.length&&!F.actions.some(a=>a.cnt>0&&a.kind==="attack")){const fa=F.actions.find(a=>a.kind==="attack");if(fa)fa.cnt=1}
  return F;
}

/* ----- form rendering ----- */
const fld=(label,html,cls="")=>`<label class="${cls}">${label}${html}</label>`;
const inp=(k,v,attrs="")=>`<input data-k="${k}" value="${esc(String(v??""))}" ${attrs}>`;
const sel=(k,opts,v)=>`<select data-k="${k}">${opts.map(([val,lab])=>`<option value="${val}" ${String(val)===String(v)?"selected":""}>${lab}</option>`).join("")}</select>`;
function listEditor(key,items,title,hint){
  return `<details class="grp" ${items.length?"open":""}><summary>${title} <small>${items.length||""}</small></summary>
    ${items.map((x,i)=>`<div class="entry"><div class="erow">${inp(`${key}.${i}.n`,x.n,`placeholder="${t("creator.name")}"`)}<button class="del" data-rmrow="${key}.${i}" aria-label="${t("creator.nameRemove")}">×</button></div>
      <textarea data-k="${key}.${i}.d" placeholder="${hint}">${esc(x.d||"")}</textarea></div>`).join("")}
    <button class="add" data-addrow="${key}">Dodaj</button></details>`;
}
function actionEditor(){
  return `<details class="grp" open><summary>${t("creator.actions")} <small>${CF.actions.length||""}</small></summary>
    <div class="mapanel"><div class="chiphint">${t("creator.multiHint")}</div>
      <div class="maprev" id="maprev">${esc(maAuto(CF))||"<i>Brak (potrzebne co najmniej 2 ataki w turze).</i>"}</div>
      <label>${t("creator.customMulti")} (${currentLanguage==="pl"?"opcjonalnie, zastępuje automatyczny":"optional, replaces automatic"})<textarea data-k="maText" placeholder="e.g. The dragon makes three Rend attacks. It can replace one attack with a use of Spellcasting.">${esc(CF.maText||"")}</textarea></label></div>
    ${CF.actions.map((a,i)=>`<div class="entry">
      <div class="erow">${inp(`actions.${i}.n`,a.n,`placeholder="${t("creator.namePlaceholder")}"`)}
        ${sel(`actions.${i}.kind`,[["attack",t("creator.attack")],["save",t("creator.save")],["other",t("creator.other")]],a.kind)}
        <button class="del" data-rmrow="actions.${i}" aria-label="Usuń">×</button></div>
      ${a.kind==="attack"?`<div class="mini">
        ${fld(t("creator.bonusDmg"),inp(`actions.${i}.bonus`,a.bonus,'type="number"'))}
        ${fld(t("creator.damageDice"),inp(`actions.${i}.dmg`,a.dmg,'placeholder="2d6+3"'))}
        ${fld(t("creator.turnCount"),inp(`actions.${i}.cnt`,a.cnt,'type="number" min="0" max="10"'))}
        <span class="avgdmg">śr. ${Math.floor(diceAvg(a.dmg))}</span></div>`:""}
      ${a.kind==="save"?`<div class="mini">
        ${fld(t("creator.dc"),inp(`actions.${i}.dc`,a.dc,'type="number"'))}
        ${fld(t("creator.damageDice"),inp(`actions.${i}.sdmg`,a.sdmg,'placeholder="8d6"'))}
        ${fld(t("creator.usage"),sel(`actions.${i}.rech`,Object.entries(RECH),a.rech))}
        <label class="chk"><input type="checkbox" data-k="actions.${i}.area" ${a.area?"checked":""}> ${t("creator.area")}</label>
        <label class="chk"><input type="checkbox" data-k="actions.${i}.half" ${a.half?"checked":""}> ${t("creator.half")}</label></div>`:""}
      ${a.kind!=="attack"||!(+a.cnt>0)?`<label class="chk repl"><input type="checkbox" data-k="actions.${i}.repl" ${a.repl?"checked":""}> może zastąpić jeden atak w multiataku</label>`:""}
      <textarea data-k="actions.${i}.d" placeholder="${a.kind==="other"?t("creator.descriptionHint"):t("creator.optionalDescriptionHint")}">${esc(a.d||"")}</textarea>
    </div>`).join("")}
    <button class="add" data-addrow="actions">Dodaj akcję</button></details>`;
}
const creOpen=new Set();
function renderCreForm(){
  const sc=$("creform").scrollTop;requestAnimationFrame(()=>{$("creform").scrollTop=sc});
  const F=CF,mod=v=>{const m=Math.floor(((+v||10)-10)/2);return(m>=0?"+":"−")+Math.abs(m)};
  const sug=suggestCR(F);
  $("creform").innerHTML=`
    <div class="form">
      ${fld(t("creator.name"),inp("name",F.name,'placeholder="e.g. Hobgoblin Captain" autocomplete="off"'),"wide")}
      ${fld(t("creator.source"),inp("src",F.src,'list="srcList"'))}
      ${fld("CR",sel("cr",CRS.map(c=>[c,`${c} (${fmt(XP[c])} XP)`]),F.cr))}
      ${fld(t("creator.size"),sel("size",SIZES.map(s=>[s,s]),F.size))}
      ${fld(t("creator.type"),sel("type",Object.entries(TYPES),F.type))}
      ${fld(t("creator.align"),inp("align",F.align),"wide")}
    </div>
    <div class="sugg" id="sugg">${sug?`${t("creator.suggest")}: <b>${sug.cr}</b> <span>(${t("creator.defence")} ${sug.def}, ${t("creator.offence")} ${sug.off} ${currentLanguage==="pl"?"przy ok.":"at approx."} ${sug.dpr} ${t("creator.avgDpr")})</span>${sug.cr!==F.cr?` <button class="textbtn" data-usecr="${sug.cr}">${t("creator.setCr")} ${sug.cr}</button>`:" ✓"}`:t("creator.addAttack")}</div>
    <div class="form f3">
      ${fld(t("creator.ac"),inp("ac",F.ac,'type="number"'))}
      ${fld(t("creator.acNote"),inp("acNote",F.acNote,'placeholder="natural armor"'),"span2")}
      ${fld(t("creator.hp"),inp("hp",F.hp,'type="number"'))}
      ${fld(t("creator.hitDice"),inp("hd",F.hd,'placeholder="6d10+12"'))}
      ${fld(t("creator.speed"),inp("speed",F.speed))}
    </div>
    <div class="abils">${["STR","DEX","CON","INT","WIS","CHA"].map((k,i)=>`<label>${k}${inp(`ab.${i}`,F.ab[i],'type="number" min="1" max="30"')}<span>${mod(F.ab[i])}</span></label>`).join("")}</div>
    ${pickerSections()}
    ${listEditor("traits",F.traits,t("creator.traits"),t("creator.description")+" e.g. Pack Tactics")}
    ${actionEditor()}
    ${listEditor("bonus",F.bonus,t("creator.bonus"),t("creator.description"))}
    ${listEditor("reactions",F.reactions,t("creator.reactions"),t("creator.description"))}
    ${listEditor("legendary",F.legendary,t("creator.legendary"),t("creator.description"))}
    <label class="notesf">Notatki MG<textarea data-k="notes" placeholder="Taktyka, fabuła, łup…">${esc(F.notes||"")}</textarea></label>`;
}
function renderCrePreview(){
  const sb=formToSB(CF);
  $("crepreview").innerHTML=`<h3>${esc(sb.n)}</h3><div class="sub">${esc(sb.h)}</div>${sbBody(sb)}
    <div class="lic">${sb.sim?"Symulacja użyje tych ataków.":"Bez ataków z obrażeniami symulacja użyje wytycznych DMG dla tego CR."}</div>`;
}
let creT=null;
function creRefresh(full){clearTimeout(creT);if(full){renderCreForm();renderCrePreview()}else creT=setTimeout(()=>{renderCrePreview();
  const sug=suggestCR(CF);$("sugg").innerHTML=sug?`${t("creator.suggest")}: <b>${sug.cr}</b> <span>(${t("creator.defence")} ${sug.def}, ${t("creator.offence")} ${sug.off} ${currentLanguage==="pl"?"przy ok.":"at approx."} ${sug.dpr} ${t("creator.avgDpr")})</span>${sug.cr!==CF.cr?` <button class="textbtn" data-usecr="${sug.cr}">${t("creator.setCr")} ${sug.cr}</button>`:" ✓"}`:t("creator.addAttack");
  document.querySelectorAll("#creform .avgdmg").forEach((el,i)=>{const a=CF.actions.filter(x=>x.kind==="attack")[i];if(a)el.textContent="śr. "+Math.floor(diceAvg(a.dmg))});
  updateComputed();
  const mp=$("maprev");if(mp)mp.innerHTML=esc(maAuto(CF))||"<i>Brak (potrzebne co najmniej 2 ataki w turze).</i>";
  if(CF.maText&&mp)mp.style.opacity=.45;else if(mp)mp.style.opacity=1;
  document.querySelectorAll("#creform .abils span").forEach((el,i)=>{const m=Math.floor(((+CF.ab[i]||10)-10)/2);el.textContent=(m>=0?"+":"−")+Math.abs(m)})},120)}

function setPath(obj,path,val){const ks=path.split(".");let o=obj;for(let i=0;i<ks.length-1;i++)o=o[ks[i]];o[ks[ks.length-1]]=val}
$("creform").addEventListener("input",e=>{
  const k=e.target.dataset.k;if(!k)return;
  const v=e.target.type==="checkbox"?e.target.checked:e.target.type==="number"||"num" in e.target.dataset||/\.(rech|cnt)$/.test(k)?(e.target.value===""?"":+e.target.value):e.target.value;
  setPath(CF,k,v);
  if(k==="hd"&&diceAvg(v)>0){CF.hp=Math.floor(diceAvg(v));const h=document.querySelector('#creform [data-k="hp"]');if(h)h.value=CF.hp}
  const structural=/\.kind$/.test(k)||(/\.cnt$/.test(k)&&(v===0||v===1||v===""));creRefresh(structural);
});
$("creform").addEventListener("change",e=>{if(e.target.tagName==="SELECT")e.target.dispatchEvent(new Event("input",{bubbles:true}))});
$("creform").addEventListener("toggle",e=>{const sec=e.target.dataset&&e.target.dataset.sec;if(sec){e.target.open?creOpen.add(sec):creOpen.delete(sec)}},true);
$("creform").addEventListener("click",e=>{
  const sv=e.target.closest("[data-sv]"),sk=e.target.closest("[data-sk]"),dm=e.target.closest("[data-dmg]"),cd=e.target.closest("[data-cond]"),lg=e.target.closest("[data-lang]");
  if(sv){const i=+sv.dataset.sv;CF.savesP=CF.savesP.includes(i)?CF.savesP.filter(x=>x!==i):[...CF.savesP,i];creRefresh(true);return}
  if(sk){const n=sk.dataset.sk,p=((CF.skillsP[n]||0)+1)%3;if(p)CF.skillsP[n]=p;else delete CF.skillsP[n];creRefresh(true);return}
  if(dm){const t=dm.dataset.dmg,st=DSTATE[(DSTATE.indexOf(CF.dmg[t]||"")+1)%4];if(st)CF.dmg[t]=st;else delete CF.dmg[t];creRefresh(true);return}
  if(cd){const c=cd.dataset.cond;CF.cond=CF.cond.includes(c)?CF.cond.filter(x=>x!==c):[...CF.cond,c];creRefresh(true);return}
  if(lg){const l=lg.dataset.lang;CF.langsL=CF.langsL.includes(l)?CF.langsL.filter(x=>x!==l):[...CF.langsL,l];creRefresh(true);return}
  const add=e.target.closest("[data-addrow]"),rm=e.target.closest("[data-rmrow]"),use=e.target.closest("[data-usecr]");
  if(add){const k=add.dataset.addrow;CF[k].push(k==="actions"?{n:"",d:"",kind:"attack",bonus:guideAtk(CF.cr),dmg:"1d6+2",cnt:1,dc:10+guideAtk(CF.cr),sdmg:"",area:false,rech:0,half:true}:{n:"",d:""});creRefresh(true);
    const last=[...document.querySelectorAll(`#creform [data-k^="${k}."][data-k$=".n"]`)].pop();if(last)last.focus()}
  if(rm){const[k,i]=rm.dataset.rmrow.split(".");CF[k].splice(+i,1);creRefresh(true)}
  if(use){CF.cr=use.dataset.usecr;creRefresh(true)}
});
function openCreator(form,editKey){
  CF=normForm(structuredClone(form||blankForm()));creEditKey=editKey||null;
  $("cretitle").textContent=editKey?t("creator.edit"):t("ui.statblockCreator");
  $("cremsg").textContent="";creRefresh(true);if(dlg.open)dlg.close();if(sbd.open)sbd.close();cre.showModal();
}
$("creclose").onclick=()=>cre.close();
$("cresave").onclick=()=>{
  const name=CF.name.trim();if(!name){$("cremsg").textContent=t("creator.noName");$("cremsg").className="msg err";document.querySelector('#creform [data-k="name"]').focus();return}
  const src=(CF.src||"").trim()||"Homebrew";if(src==="SRD"){$("cremsg").textContent=t("creator.srdReserved");$("cremsg").className="msg err";return}
  if(SRD[S.rules].some(x=>x.name.toLowerCase()===name.toLowerCase())){
    $("cremsg").textContent=t("creator.srdClash",{name,source:src});$("cremsg").className="msg err";
    document.querySelector('#creform [data-k="name"]').focus();return}
  CF.name=name;CF.src=src;
  const rec={name,cr:CF.cr,type:CF.type,src,sb:formToSB(CF),form:structuredClone(CF),...(CF.notes?{notes:CF.notes}:{})};
  if(creEditKey){const i=S.custom.findIndex(c=>c.name+"|"+c.src===creEditKey);
    if(i>=0){const old=S.custom[i];S.custom.splice(i,1);
      for(const m of S.mons)if(m.name===old.name&&m.cr===old.cr){m.name=name;m.cr=CF.cr}}}
  upsert([rec]);cre.close();
  openSB(name,CF.cr);
};

$("openCreator").onclick=()=>openCreator();
$("toCreator").onclick=()=>openCreator(Object.assign(blankForm(),{name:$("cName").value.trim(),cr:$("cCr").value,type:$("cType").value,src:$("cSrc").value.trim()||"Homebrew"}));
cre.addEventListener("cancel",e=>{e.preventDefault();cre.close()});
