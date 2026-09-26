// Kreator: klikane odporności, stany, rzuty, umiejętności, zmysły i języki.
const DMG_TYPES=["acid","bludgeoning","cold","fire","force","lightning","necrotic","piercing","poison","psychic","radiant","slashing","thunder"];
const CONDS=["blinded","charmed","deafened","exhaustion","frightened","grappled","incapacitated","invisible","paralyzed","petrified","poisoned","prone","restrained","stunned","unconscious"];
const SKILLS=[["Acrobatics",1],["Animal Handling",4],["Arcana",3],["Athletics",0],["Deception",5],["History",3],["Insight",4],["Intimidation",5],["Investigation",3],["Medicine",4],["Nature",3],["Perception",4],["Performance",5],["Persuasion",5],["Religion",3],["Sleight of Hand",1],["Stealth",1],["Survival",4]];
const ABBR=["Str","Dex","Con","Int","Wis","Cha"];
const SENSES=["darkvision","blindsight","tremorsense","truesight"],RANGES=[0,10,15,20,30,60,90,120,150,300];
const LANGS=["Common","Draconic","Abyssal","Infernal","Celestial","Giant","Elvish","Dwarvish","Gnomish","Goblin","Halfling","Orc","Sylvan","Undercommon","Deep Speech","Primordial","Aquan","Auran","Ignan","Terran","Thieves' Cant","Druidic"];
const DSTATE=["","res","imm","vul"],DLABEL={res:"odp.",imm:"niewr.",vul:"podat."};
const NONMAG=/bludgeoning, piercing, and slashing (?:damage )?from nonmagical (?:weapons|attacks)(?! that)/i;
const abMod=(F,i)=>Math.floor(((+F.ab[i]||10)-10)/2);
const sgn=v=>(v>=0?"+":"−")+Math.abs(v);
const skillBonus=(F,name)=>{const s=SKILLS.find(x=>x[0]===name),p=F.skillsP[name]||0;return abMod(F,s[1])+p*pbOf(F.cr)};
const passivePerc=F=>10+(F.skillsP.Perception?skillBonus(F,"Perception"):abMod(F,4));

function splitTop(t){const out=[];let depth=0,cur="";for(const ch of t){if(ch==="(")depth++;if(ch===")")depth--;
  if((ch===","||ch===";")&&depth===0){out.push(cur.trim());cur=""}else cur+=ch}if(cur.trim())out.push(cur.trim());return out}
function normForm(F){
  if(F.maText===undefined)F.maText="";
  const def={dmg:{},nonmag:"",resX:"",immX:"",vulX:"",cond:[],condX:"",savesP:[],skillsP:{},sensesS:{},blindB:false,sensesX:"",langsL:[],langsX:"",tele:0};
  for(const k in def)if(F[k]===undefined)F[k]=structuredClone(def[k]);
  if(!["saves","skills","res","imm","vul","cimm","senses","langs"].some(k=>typeof F[k]==="string"))return F;
  const QUAL=/(?:bludgeoning,? )?(?:piercing,? )?(?:and )?slashing(?: damage)? from [^;]*|(?:bludgeoning|piercing|slashing)(?: damage)? from [^;]*/gi;
  const dmgParse=(txt,state,xk)=>{txt=txt||"";if(NONMAG.test(txt)){F.nonmag=state;txt=txt.replace(NONMAG,"")}
    const quals=txt.match(QUAL)||[];txt=txt.replace(QUAL,"");if(quals.length)F[xk]=[F[xk],...quals.map(q=>q.trim())].filter(Boolean).join("; ");
    const rest=[];for(const t of splitTop(txt)){const w=t.toLowerCase().trim();if(!w)continue;if(DMG_TYPES.includes(w))F.dmg[w]=state;else rest.push(t)}
    F[xk]=[F[xk],...rest].filter(Boolean).join("; ")};
  dmgParse(F.res,"res","resX");dmgParse(F.imm,"imm","immX");dmgParse(F.vul,"vul","vulX");
  const cx=[];for(const t of splitTop(F.cimm||"")){const w=t.toLowerCase();if(CONDS.includes(w))F.cond.push(w);else if(w)cx.push(t)}F.condX=cx.join(", ");
  for(const t of splitTop(F.saves||"")){const i=ABBR.findIndex(a=>t.toLowerCase().startsWith(a.toLowerCase()));if(i>=0)F.savesP.push(i)}
  for(const t of splitTop(F.skills||"")){const m=t.match(/^(.+?)\s*[+−-](\d+)$/);if(!m)continue;
    const s=SKILLS.find(x=>x[0].toLowerCase()===m[1].trim().toLowerCase());if(!s)continue;
    const b=+m[2],pb=pbOf(F.cr),base=abMod(F,s[1]);F.skillsP[s[0]]=b>=base+2*pb?2:1}
  const sx=[];for(const t of splitTop(F.senses||"")){
    if(/^passive perception/i.test(t))continue;
    const m=t.match(/^(darkvision|blindsight|tremorsense|truesight) (\d+) ft\.?(?: \((blind beyond this radius)\))?$/i);
    if(m){F.sensesS[m[1].toLowerCase()]=+m[2];if(m[3])F.blindB=true}else sx.push(t)}F.sensesX=sx.join(", ");
  const lx=[];for(const t of splitTop(F.langs||"")){
    const tm=t.match(/^telepathy (\d+) ft\.?$/i);if(tm){F.tele=+tm[1];continue}
    if(!t||t==="—"||/^none$/i.test(t))continue;
    const k=LANGS.find(l=>l.toLowerCase()===t.toLowerCase().replace(/’/g,"'"));if(k)F.langsL.push(k);else lx.push(t)}F.langsX=lx.join(", ");
  for(const k of["saves","skills","res","imm","vul","cimm","senses","langs"])delete F[k];
  return F;
}
function structToText(F){
  const dm=st=>{const a=DMG_TYPES.filter(t=>F.dmg[t]===st).join(", "),n=F.nonmag===st?"bludgeoning, piercing, and slashing from nonmagical attacks":"",x=F[st+"X"];
    return[a,n,x].filter(Boolean).join("; ")};
  const sv=F.savesP.slice().sort().map(i=>`${ABBR[i]} ${sgn(abMod(F,i)+pbOf(F.cr))}`).join(", ");
  const sk=SKILLS.filter(([n])=>F.skillsP[n]).map(([n])=>`${n} ${sgn(skillBonus(F,n))}`).join(", ");
  const se=[...SENSES.filter(s=>F.sensesS[s]).map(s=>`${s} ${F.sensesS[s]} ft.${s==="blindsight"&&F.blindB?" (blind beyond this radius)":""}`),F.sensesX,`passive Perception ${passivePerc(F)}`].filter(Boolean).join(", ");
  const lg=[LANGS.filter(l=>F.langsL.includes(l)).join(", "),F.langsX,F.tele?`telepathy ${F.tele} ft.`:""].filter(Boolean).join("; ")||"—";
  const ci=[CONDS.filter(c=>F.cond.includes(c)).join(", "),F.condX].filter(Boolean).join(", ");
  return{sv,sk,re:dm("res"),im:dm("imm"),vu:dm("vul"),ci,se,lg};
}
function pickerSections(){
  const F=CF,pb=pbOf(F.cr);
  const chip=(attrs,cls,label,extra="")=>`<button type="button" class="chip ${cls}" ${attrs}>${label}${extra}</button>`;
  return `
  <details class="grp" data-sec="prof" ${creOpen.has("prof")?"open":""}><summary>Rzuty obronne i umiejętności <small>${F.savesP.length+Object.keys(F.skillsP).length||""}</small></summary>
    <div class="chiphint">Rzuty obronne (premia = modyfikator + biegłość ${sgn(pb)}):</div>
    <div class="chips">${ABBR.map((a,i)=>chip(`data-sv="${i}"`,F.savesP.includes(i)?"on":"",a.toUpperCase(),` <b data-svb="${i}">${sgn(abMod(F,i)+(F.savesP.includes(i)?pb:0))}</b>`)).join("")}</div>
    <div class="chiphint">Umiejętności — kliknij raz: biegłość, drugi raz: ekspertyza, trzeci: usuń.</div>
    <div class="chips">${SKILLS.map(([n])=>{const p=F.skillsP[n]||0;return chip(`data-sk="${n}"`,p===2?"on2":p?"on":"",n,p?` <b data-skb="${n}">${sgn(skillBonus(F,n))}</b>`:"")}).join("")}</div>
  </details>
  <details class="grp" data-sec="dmg" ${creOpen.has("dmg")?"open":""}><summary>Obrażenia i stany <small>${Object.keys(F.dmg).length+F.cond.length+(F.nonmag?1:0)||""}</small></summary>
    <div class="chiphint">Klikaj typ obrażeń: <span class="tag res">odporność</span> → <span class="tag imm">niewrażliwość</span> → <span class="tag vul">podatność</span> → brak.</div>
    <div class="chips">${DMG_TYPES.map(t=>{const st=F.dmg[t]||"";return chip(`data-dmg="${t}"`,st,t,st?` <span class="tag ${st}">${DLABEL[st]}</span>`:"")}).join("")}</div>
    <div class="form"><label class="wide">Fizyczne (bludgeoning, piercing, slashing) z niemagicznych ataków
      ${sel("nonmag",[["","—"],["res","odporność"],["imm","niewrażliwość"]],F.nonmag)}</label></div>
    <div class="chiphint">Odporność na stany:</div>
    <div class="chips">${CONDS.map(c=>chip(`data-cond="${c}"`,F.cond.includes(c)?"on":"",c)).join("")}</div>
    ${fld("Inne stany",inp("condX",F.condX))}
    <div class="form f3">${fld("Inne odporności",inp("resX",F.resX,'placeholder="np. damage from spells"'))}${fld("Inne niewrażliwości",inp("immX",F.immX))}${fld("Inne podatności",inp("vulX",F.vulX))}</div>
  </details>
  <details class="grp" data-sec="senses" ${creOpen.has("senses")?"open":""}><summary>Zmysły i języki <small>${Object.values(F.sensesS).filter(Boolean).length+F.langsL.length+(F.tele?1:0)||""}</small></summary>
    <div class="form f4">${SENSES.map(s=>fld(s,`<select data-k="sensesS.${s}" data-num>${RANGES.map(r=>`<option value="${r}" ${+F.sensesS[s]===r?"selected":""}>${r?r+" ft.":"—"}</option>`).join("")}</select>`)).join("")}</div>
    <div class="row" style="font-size:13px;color:var(--muted)"><label class="chk"><input type="checkbox" data-k="blindB" ${F.blindB?"checked":""}> ślepy poza zasięgiem blindsight</label>
      <span style="flex:1"></span><span>Pasywna percepcja: <b id="ppval" style="color:var(--ink)">${passivePerc(F)}</b> (liczona automatycznie)</span></div>
    ${fld("Inne zmysły",inp("sensesX",F.sensesX,'placeholder="np. darkvision 120 ft. (unimpeded by magical darkness)"'))}
    <div class="chiphint">Języki:</div>
    <div class="chips">${LANGS.map(l=>chip(`data-lang="${esc(l)}"`,F.langsL.includes(l)?"on":"",esc(l))).join("")}</div>
    <div class="form"><label>Telepatia<select data-k="tele" data-num>${[0,30,60,120,300].map(r=>`<option value="${r}" ${+F.tele===r?"selected":""}>${r?r+" ft.":"—"}</option>`).join("")}</select></label>
      ${fld("Inne języki",inp("langsX",F.langsX,'placeholder="np. understands Common but can\'t speak"'))}</div>
  </details>`;
}
function updateComputed(){
  const F=CF,pb=pbOf(F.cr);
  document.querySelectorAll("#creform [data-svb]").forEach(b=>{const i=+b.dataset.svb;b.textContent=sgn(abMod(F,i)+(F.savesP.includes(i)?pb:0))});
  document.querySelectorAll("#creform [data-skb]").forEach(b=>{b.textContent=sgn(skillBonus(F,b.dataset.skb))});
  const pp=$("ppval");if(pp)pp.textContent=passivePerc(F);
}
