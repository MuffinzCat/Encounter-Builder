// Stan aplikacji: zapis w localStorage (osobno dla 2014 i 2024), bestiariusz M, drobne pomocniki.
const SRD={};for(const k in SRD_DATA)SRD[k]=SRD_DATA[k].map(e=>({name:e.n,cr:e.cr,type:e.t,src:"SRD",sb:e}));
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const DEFAULT={opt:"typical",res:"fresh",party:[{n:1,lvl:3,cls:"druid"}],mons:[],sort:"cr",crmin:"0",crmax:"30",target:2,types:"3",theme:"any",ftype:"",fsrc:"",custom:[]};
// migrate the old single-state save
(()=>{const old=store.get("dnd-enc");if(old&&!store.get("dnd-enc-"+(old.rules||"2024"))){const r=old.rules||"2024";delete old.rules;if(r==="2024")old.mons=[];store.set("dnd-enc-"+r,old);store.set("dnd-rules",r)}})();
function loadEdition(r){const st=Object.assign(structuredClone(DEFAULT),store.get("dnd-enc-"+r)||{},{rules:r});st.party.forEach(g=>{if(!g.cls)g.cls="mix"});return st}
let S=loadEdition(store.get("dnd-rules")||"2024");
const save=()=>{store.set("dnd-enc-"+S.rules,S);store.set("dnd-rules",S.rules)};
let undo=null;
function rebuild(){M=[...SRD[S.rules],...S.custom.map(c=>({...c,custom:true}))]}
function mdata(m){return M.find(x=>x.name===m.name&&x.cr===m.cr)}
function lairXp(m){const d=mdata(m);return d&&d.sb?(d.sb.xl||0):0}
function xpOf(m){return m.lair&&lairXp(m)?lairXp(m):XP[m.cr]}
rebuild();

const $=id=>document.getElementById(id);
const fmt=n=>n.toLocaleString(currentLanguage==="pl"?"pl-PL":"en-US");
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const stepper=(val,dec,inc,label)=>`<span class="step" aria-label="${label}"><button data-a="${dec}" aria-label="${t("ui.less")}">−</button><output>${val}</output><button data-a="${inc}" aria-label="${t("ui.more")}">+</button></span>`;
const plural=(n,a,b,c)=>n===1?a:(n%10>=2&&n%10<=4&&(n%100<10||n%100>=20))?b:c;
