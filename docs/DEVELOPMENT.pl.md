# Encounter Builder — dokumentacja dla programisty

> Angielski opis projektu jest w [README.md](../README.md). Ten plik opisuje kod szczegółowo (po polsku).

Kalkulator starć do D&D 5e (zasady 2014 i 2024): ocena trudności wg DMG, bestiariusz SRD ze statblockami,
losowanie starć z motywami, przyciski „Trudniej / Łatwiej”, symulacja 2000 walk z klasami postaci
i kreator statblocków dla własnych potworów.

Aplikacja to zwykła strona HTML + CSS + JavaScript, bez frameworków i bez serwera. Wszystko działa
w przeglądarce, a dane użytkownika zapisują się w `localStorage`.

## Struktura

```
encounter-builder/
├── README.md
├── docs/                   ta dokumentacja i zrzuty ekranu
├── .github/workflows/      automatyczna publikacja na GitHub Pages
├── src/
│   ├── index.html          szkielet strony; wczytuje style i moduły JS
│   ├── styles.css          wygląd (kolory w zmiennych CSS, tryb jasny i ciemny)
│   ├── data/srd-data.js    bazy potworów SRD 2014 i 2024 (generowane, nie edytuj ręcznie)
│   └── js/                 logika, ładowana w kolejności numerów
├── assets/icon.png         ikona aplikacji
├── tools/
│   ├── build.py            składa wszystko w jeden plik encounter-builder.html (+ paczkę dla Windowsa)
│   └── fetch_srd.py        pobiera i przetwarza bazy potworów SRD
└── windows/                pliki .bat dołączane do paczki
```

## Praca z kodem

**Podgląd na żywo:** otwórz `src/index.html` w przeglądarce. Strona wczytuje moduły z osobnych plików,
więc po każdej zmianie wystarczy odświeżyć (F5). Uwaga: dane zapisane w tej wersji są osobne od danych
w zbudowanej aplikacji, bo przeglądarka traktuje każdy plik jako inną stronę.

**Budowanie aplikacji:** potrzebny jest Python 3 (i opcjonalnie Pillow do ikon: `pip install pillow`).

```
python tools/build.py              # -> dist/encounter-builder.html
python tools/build.py --package    # -> dodatkowo dist/Encounter Builder/ i dist/Encounter-Builder.zip
```

Po zbudowaniu podmień `encounter-builder.html` w folderze zainstalowanej aplikacji. Skróty i zapisane
dane zostają, bo ścieżka pliku się nie zmienia.

**Aktualizacja baz SRD:** `python tools/fetch_srd.py` pobiera najnowsze dane z projektu
[5e-bits/5e-database](https://github.com/5e-bits/5e-database), zapisuje `src/data/srd-data.js`
oraz listy potworów w CSV do `dist/`. Potem zbuduj aplikację ponownie.

## Moduły JavaScript

Wszystkie pliki działają we wspólnym zakresie globalnym (zwykłe `<script>`, bez importów), więc kolejność
ma znaczenie tylko dla kodu wykonywanego od razu przy wczytaniu. Funkcje wywoływane dopiero po kliknięciu
mogą korzystać z rzeczy zdefiniowanych w dalszych plikach.

| Plik | Zawartość |
|---|---|
| `00-config.js` | Tabele XP, progi trudności DMG 2014 (`T14`) i budżety DMG 2024 (`T24`), typy potworów, motywy losowania |
| `01-state.js` | Stan `S` (osobny dla każdej wersji zasad), zapis w `localStorage`, lista potworów `M`, pomocniki |
| `02-rules.js` | `evaluate()` — ocena starcia: XP, mnożniki 2014, poziom trudności |
| `03-library.js` | Bestiariusz: filtry, sortowanie, kropki trudności |
| `04-render.js` | `render()` — rysuje cały interfejs na podstawie `S` |
| `05-random.js` | `roll()` — losowanie starcia o zadanej trudności i motywie |
| `06-events.js` | Obsługa przełączników, filtrów, drużyny |
| `07-custom-monsters.js` | Własne potwory (szybkie dodawanie, import/eksport), kliknięcia w starciu, przeciąganie |
| `08-simulation.js` | Symulacja walki: `charProfile()` (klasy), `monsterProfile()`, `simRun()` |
| `09-adjust.js` | „Trudniej / Łatwiej”: rodziny potworów, wyszukiwanie najmniejszej zmiany |
| `10-simulation-ui.js` | Kafelki z wynikami symulacji, uruchamianie w tle paczkami po 250 walk |
| `11-statblocks.js` | Okno statblocka (`sbBody()` rysuje statblock, używany też przez kreator) |
| `12-creator-pickers.js` | Kreator: klikane odporności, stany, rzuty, umiejętności, zmysły, języki |
| `13-creator.js` | Kreator: formularz, podgląd, sugerowane CR, multiatak, zapis potwora |
| `14-main.js` | Start: pierwsze wywołanie `render()` |

## Najważniejsze struktury danych

**Stan (`S`)** zapisywany jest pod kluczami `dnd-enc-2014` i `dnd-enc-2024`, a ostatnio wybrana wersja
pod `dnd-rules`. Zawiera m.in. `party` (grupy `{n, lvl, cls}`), `mons` (potwory w starciu
`{name, cr, n, lair}`), `custom` (własne potwory) i ustawienia filtrów, losowania i symulacji.

**Potwór w bazie (`SRD_DATA`)** ma skrócone pola statblocka: `n` nazwa, `cr`, `t` typ, `h` rozmiar/typ/charakter,
`ac`, `hp`, `sp` prędkość, `ab` atrybuty, `sv` rzuty, `sk` umiejętności, `vu/re/im/ci` podatności, odporności,
niewrażliwości i odporności na stany, `se` zmysły, `lg` języki, `pb` biegłość, `xl` XP w legowisku (2024),
listy `[nazwa, opis]` w `sa` (cechy), `ac2` (akcje), `ba`, `rx`, `la`. Potwory z formami (wilkołaki, wampir)
mają tablicę `forms`.

**Profil bojowy (`sim`)** używany w symulacji: `hp`, `ac`, `dx` (modyfikator Zręczności do rzutów),
`r` — ataki w jednej turze jako `[premia, średnie obrażenia]`, opcjonalnie `s` — akcja z rzutem obronnym
`[ST, obrażenia, liczba celów, ładowanie, połowa przy sukcesie]` (ładowanie: 0 = zawsze, 5/6 = Recharge,
7 = raz na walkę) i `l` — atak legendarny na rundę.

**Własny potwór** z kreatora: `{name, cr, type, src, sb, form, notes}`, gdzie `form` to pełny stan formularza
(do edycji), a `sb` — gotowy statblock w tym samym formacie co SRD, razem z `sim`.

## Jak dodać klasę postaci

W `08-simulation.js`: dopisz klasę do `CLASSES` (nazwa wyświetlana), `HD` (kość życia), `BASE_AC`,
`FRONT` (jak często potwory ją atakują) i opcjonalnie `MIX_ORDER`, a potem dodaj `case` w `charProfile()`
z jej atakami (`c.atk = [[liczba ataków, obrażenia za trafienie]]`), zaklęciami obszarowymi (`c.burst`,
`c.bursts`), leczeniem (`c.pickups`, `c.heal`) itp. Wzorem może być istniejący `case "artificer"`.

## Licencje i źródła

Dane potworów pochodzą z System Reference Document 5.1 i 5.2 © Wizards of the Coast LLC, udostępnionych
na licencji Creative Commons Attribution 4.0 (https://creativecommons.org/licenses/by/4.0/). Dane w formie
JSON przygotował projekt 5e-bits/5e-database (licencja MIT). Aplikacja wyświetla tę informację przy każdym
statblocku SRD. Jeśli będziesz udostępniać aplikację innym, zachowaj te informacje.

Dungeons & Dragons jest znakiem towarowym Wizards of the Coast; ten projekt nie jest z nimi powiązany.
