#!/usr/bin/env python3
"""Small, deterministic checks for the Encounter Builder localisation catalogue."""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"
I18N = SRC / "js" / "00-i18n.js"

errors = []
text = I18N.read_text(encoding="utf-8")
match = re.search(r"const TRANSLATIONS=\{\s*en:\{(.*?)\n\s*\},\s*pl:\{(.*?)\n\s*\}\s*\};", text, re.S)
if not match:
    errors.append("Could not locate TRANSLATIONS.en and TRANSLATIONS.pl")
else:
    def keys(section):
        return set(re.findall(r'"([^"]+)"\s*:', section))
    en_keys = keys(match.group(1))
    pl_keys = keys(match.group(2))
    if en_keys != pl_keys:
        missing_pl = sorted(en_keys - pl_keys)
        missing_en = sorted(pl_keys - en_keys)
        if missing_pl:
            errors.append("Missing Polish keys: " + ", ".join(missing_pl))
        if missing_en:
            errors.append("Missing English keys: " + ", ".join(missing_en))

html = (SRC / "index.html").read_text(encoding="utf-8")
js_files = list((SRC / "js").glob("*.js"))
referenced=set()
# Explicit HTML attrs and JS t() calls
referenced.update(re.findall(r'data-i18n(?:-html|-title|-placeholder|-aria)?="([^"]+)"', html))
referenced.update(re.findall(r't\("([^"]+)"', "\n".join(p.read_text(encoding="utf-8") for p in js_files)))

catalogue_keys = set(re.findall(r'"([^"]+)"\s*:', text))
missing_refs = sorted(k for k in referenced if k and k not in catalogue_keys and k not in {"theme.","type.","class.","ui.hint"}
    and k.startswith(("ui.","custom.","random.","sim.","adjust.","creator.","picker.","statblock.","common.")))
if missing_refs:
    errors.append("Missing referenced translation keys: " + ", ".join(missing_refs))

known_polish = [
    "Wyczyszczono starcie", "Przywrócono poprzednie", "Dodaj drużynę i potwory",
    "Własne potwory", "Wylosowano starcie", "Nie udało się złożyć",
    "Nic nie pasuje do filtrów", "Podaj nazwę potwora", "Brak statblocku",
    "Symulacja walki", "Losuj starcie", "Zoptymalizowana",
]
for path in [SRC / "index.html", *js_files]:
    if path == I18N:
        continue
    source = path.read_text(encoding="utf-8")
    source_without_comments = re.sub(r"//.*?$", "", source, flags=re.M)
    for phrase in known_polish:
        if phrase in source_without_comments:
            errors.append(f"Known Polish UI phrase leaks in English source: {phrase} ({path.relative_to(ROOT)})")

if errors:
    print("Localisation validation failed:")
    for error in errors:
        print(" - " + error)
    sys.exit(1)
print(f"Localisation validation passed: {len(catalogue_keys)} catalogue keys; English/Polish sets match.")
