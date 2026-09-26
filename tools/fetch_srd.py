#!/usr/bin/env python3
"""Pobiera bazy potworów SRD i zapisuje je w formacie używanym przez aplikację.

Użycie (z folderu kod-zrodlowy):  python tools/fetch_srd.py
Wynik:  src/data/srd-data.js         (dane wbudowane w aplikację)
        dist/srd-potwory-2014.csv    (lista potworów do arkusza)
        dist/srd-potwory-2024.csv

Źródło danych: https://github.com/5e-bits/5e-database (licencja MIT), zawierające
System Reference Document 5.1 i 5.2 © Wizards of the Coast LLC na licencji CC-BY 4.0.
Skrypt nie wymaga dodatkowych bibliotek.
"""
import csv, json, re, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
URL = "https://raw.githubusercontent.com/5e-bits/5e-database/main/src/{ed}/en/5e-SRD-Monsters.json"

# ---------- skrócony statblock do wyświetlania ----------
XPT={"0":10,"1/8":25,"1/4":50,"1/2":100,"1":200,"2":450,"3":700,"4":1100,"5":1800,"6":2300,"7":2900,"8":3900,"9":5000,"10":5900,"11":7200,"12":8400,"13":10000,"14":11500,"15":13000,"16":15000,"17":18000,"18":20000,"19":22000,"20":25000,"21":33000,"22":41000,"23":50000,"24":62000,"25":75000,"26":90000,"27":105000,"28":120000,"29":135000,"30":155000}
def crs(c): return {0.125:"1/8",0.25:"1/4",0.5:"1/2"}.get(c, str(int(c)))
def ac(m):
    out=[]
    for a in m['armor_class']:
        t=a.get('type');v=a['value'];det=''
        if t=='natural':det='natural armor'
        elif t=='armor':det=', '.join(x['name'].lower() for x in a.get('armor',[]))
        elif t=='spell':det='with '+a['spell']['name'].lower()
        elif t=='condition':det='while '+a['condition']['name'].lower()
        out.append(f"{v} ({det})" if det else str(v))
    return ', '.join(out)
def speed(s):
    p=[]
    for k,v in s.items():
        if k=='hover':continue
        p.append(v if k=='walk' else f"{k} {v}"+(" (hover)" if k=='fly' and s.get('hover') else ''))
    return ', '.join(p)
def usage(a):
    u=a.get('usage');n=a['name']
    if not u or '(' in n: return n
    if u['type']=='recharge on roll':return f"{n} (Recharge {u['min_value']}–6)" if u['min_value']<6 else f"{n} (Recharge 6)"
    if u['type']=='per day':return f"{n} ({u['times']}/Day)"
    if u['type']=='recharge after rest':return f"{n} (Recharges after a Short or Long Rest)" if 'short' in u.get('rest_types',[]) else f"{n} (Recharges after a Long Rest)"
    return n
def prof(m,kind):
    o=[]
    for p in m['proficiencies']:
        nm=p['proficiency']['name']
        if kind=='save' and nm.startswith('Saving Throw: '):o.append(f"{nm[14:].title()} +{p['value']}")
        if kind=='skill' and nm.startswith('Skill: '):o.append(f"{nm[7:]} +{p['value']}")
    return ', '.join(o)
def senses(s):
    o=[f"{k.replace('_',' ')} {v}" for k,v in s.items() if k!='passive_perception']
    o.append(f"passive Perception {s.get('passive_perception')}");return ', '.join(o)
def feats(m,k): return [[usage(a),a['desc']] for a in m.get(k,[]) or []]
def comp(m):
    t=m['type'].lower();sub=m.get('subtype')
    if t.startswith('swarm'):
        typ='undead' if 'undead' in t else 'beast';label=f"{m['size']} {m['type']}"
    else: typ=t;label=f"{m['size']} {m['type']}"+(f" ({sub})" if sub else '')
    hp=f"{m['hit_points']} ({m.get('hit_points_roll') or m['hit_dice']})".replace('+',' + ').replace('-',' − ')
    r={"n":m['name'],"cr":crs(m['challenge_rating']),"t":typ,"h":f"{label}, {m['alignment']}",
       "ac":ac(m),"hp":hp,"sp":speed(m['speed']),"ab":[m[k] for k in ['strength','dexterity','constitution','intelligence','wisdom','charisma']],
       "sv":prof(m,'save'),"sk":prof(m,'skill'),"vu":', '.join(m['damage_vulnerabilities']),"re":', '.join(m['damage_resistances']),
       "im":', '.join(m['damage_immunities']),"ci":', '.join((c['name'] if isinstance(c,dict) else c).lower() for c in m['condition_immunities']),
       "gr":m.get('gear') or '',"se":senses(m['senses']),"lg":m['languages'] or '—',"pb":m['proficiency_bonus'],
       "xl":m.get('xp_in_lair') or 0,
       "sa":feats(m,'special_abilities'),"ac2":feats(m,'actions'),"ba":feats(m,'bonus_actions'),
       "rx":feats(m,'reactions'),"la":feats(m,'legendary_actions')}
    return {k:v for k,v in r.items() if v not in ('',[],None,0)}
def build(raw_monsters,csvpath,pref):
    d=raw_monsters;groups={};order=[]
    for m in d:
        base=m['name'].split(', ')[0] if ', ' in m['name'] and 'Form' in m['name'] else m['name']
        if base not in groups:groups[base]=[];order.append(base)
        groups[base].append(m)
    res=[]
    for b in order:
        ms=groups[b]
        if len(ms)==1:e=comp(ms[0]);e['n']=b
        else:
            ms=sorted(ms,key=lambda m:0 if pref.get(b,'~') in m['name'] else 1)
            forms=[]
            for m in ms:c=comp(m);c['f']=m['name'].split(', ')[1];forms.append(c)
            e={"n":b,"cr":forms[0]['cr'],"t":forms[0]['t'],"forms":forms}
            if forms[0].get('xl'):e['xl']=forms[0]['xl']
        res.append(e)
    crn=lambda c:eval(c+'.0') if '/' in c else float(c)
    with open(csvpath,'w',newline='',encoding='utf-8-sig') as f:
        w=csv.writer(f,delimiter=';');w.writerow(['Nazwa','CR','XP','XP w legowisku','Typ','Rozmiar','Charakter','AC','HP'])
        for e in sorted(res,key=lambda e:(crn(e['cr']),e['n'])):
            s=e.get('forms',[e])[0]
            w.writerow([e['n'],e['cr'],XPT[e['cr']],s.get('xl',''),e['t'],s['h'].split(' ')[0],s['h'].split(', ')[-1],s['ac'].split(' ')[0],s['hp'].split(' ')[0]])
    return res

# ---------- profil bojowy do symulacji ----------
def cnt(x):
    c=x.get('count',1)
    try:return int(c or 1)
    except:return 5 if 'Head' in str(c) else 1
def avg(d):
    if d is None:return 0
    d=str(d).replace(' ','');t=0
    for sign,part in re.findall(r'([+-]?)([^+-]+)',d):
        m=re.match(r'(\d+)d(\d+)$',part)
        v=int(m[1])*(int(m[2])+1)/2 if m else (float(part) if re.match(r'^\d+(\.\d+)?$',part) else 0)
        t+= -v if sign=='-' else v
    return t
def dmg(a):
    t=0
    for x in a.get('damage',[]) or []:
        if 'damage_dice' in x:t+=avg(x['damage_dice'])
        elif 'from' in x:
            opts=x['from'].get('options',[])
            if opts:t+=max(avg(o.get('damage_dice')) for o in opts)
    return t
AREA=re.compile(r'cone|line|radius|sphere|cube|cylinder|emanation|each creature|each target',re.I)
def profile(m):
    acts={a['name']:a for a in m.get('actions',[])}
    def val(name):
        a=acts.get(name)
        if not a or 'attack_bonus' not in a:return None
        return [a['attack_bonus'],round(dmg(a),1)]
    def ev(r):  # expected vs AC15
        return sum(max(0.05,min(0.95,(21-(15-b))/20))*d for b,d in r)
    singles=[v for v in (val(n) for n in acts) if v and v[1]>0]
    routine=[]
    ma=acts.get('Multiattack')
    if ma:
        for x in ma.get('actions',[]) or []:
            v=val(x['action_name'])
            if v:routine+= [v]*cnt(x)
        ao=ma.get('action_options')
        if ao:
            ch=int(ao.get('choose',1) or 1);best=[]
            opts=ao.get('from',{}).get('options',[])
            anycombo=ch>1 and all(o.get('option_type')=='action' for o in opts)
            for o in opts:
                if o.get('option_type')=='multiple':
                    r=[]
                    for it in o['items']:
                        v=val(it['action_name'])
                        if v:r+=[v]*cnt(it)
                elif o.get('option_type')=='action':
                    v=val(o['action_name']);cn=cnt(o)
                    r=[v]*(ch if anycombo else cn) if v else []
                else:r=[]
                if ev(r)>ev(best):best=r
            routine+=best
    if not routine and singles:routine=[max(singles,key=lambda v:ev([v]))]
    if singles and ev(routine)<ev([max(singles,key=lambda v:ev([v]))]):routine=[max(singles,key=lambda v:ev([v]))]
    save=None
    for a in m.get('actions',[]):
        if 'dc' in a and dmg(a)>0:
            dc=a['dc'].get('dc_value');
            if not dc:continue
            u=a.get('usage') or {};rech=0
            if u.get('type')=='recharge on roll':rech=u.get('min_value',6)
            elif u.get('type') in('per day','recharge after rest'):rech=7
            half=1 if a['dc'].get('success_type')=='half' or re.search(r'half as much|Success: Half',a.get('desc',''),re.I) else 0
            tg=3 if AREA.search(a.get('desc','')) else 1
            s=[dc,round(dmg(a),1),tg,rech,half]
            if save is None or s[1]*s[2]>save[1]*save[2]:save=s
    leg=None
    if m.get('legendary_actions') and singles:
        leg=min(singles,key=lambda v:v[1])
    ac=m['armor_class'][0]['value']
    p={"hp":m['hit_points'],"ac":ac,"dx":(m['dexterity']-10)//2,"r":routine}
    if save:p["s"]=save
    if leg:p["l"]=leg
    return p


PREFERRED_FORM = {"Vampire": "Vampire Form", "Werebear": "Hybrid", "Wereboar": "Hybrid",
                  "Wererat": "Hybrid", "Weretiger": "Hybrid", "Werewolf": "Hybrid"}

if __name__ == "__main__":
    data = {}
    (ROOT / "dist").mkdir(exist_ok=True)
    for ed in ("2014", "2024"):
        print(f"Pobieram SRD {ed}...")
        raw = json.load(urllib.request.urlopen(URL.format(ed=ed)))
        res = build(raw, ROOT / "dist" / f"srd-potwory-{ed}.csv", PREFERRED_FORM)
        by_name = {m["name"]: m for m in raw}
        for e in res:
            forms = e.get("forms")
            e["sim"] = profile(by_name.get(forms[0]["n"] if forms else e["n"]) or by_name[e["n"]])
        data[ed] = res
        print(f"  {len(res)} potworów")
    js = ("// Bazy potworów SRD 5.1 (2014) i SRD 5.2 (2024) — plik generowany przez tools/fetch_srd.py.\n"
          "// System Reference Document © Wizards of the Coast LLC, CC-BY 4.0. Dane: projekt 5e-bits/5e-database (MIT).\n"
          "const SRD_DATA=" + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n")
    (ROOT / "src" / "data" / "srd-data.js").write_text(js, encoding="utf-8")
    print("Zapisano src/data/srd-data.js")
