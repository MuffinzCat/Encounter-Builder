# Complete English localisation plan

## Goal

Make English the default interface while retaining Polish as a selectable language. This is a localisation-only change: encounter mathematics, simulation behaviour, SRD data and licensing must remain unchanged.

## Required scope

- Audit every user-visible string in `src/index.html` and `src/js/`.
- Introduce one maintainable translation catalogue and a small translation API instead of scattered replacements.
- Add a persistent English/Polish language selector.
- Default fresh installs to English and store explicit selection in `localStorage`.
- Localise static markup, generated controls, titles, tooltips, accessibility labels, dialogs, validation messages, empty states, random-encounter prose, difficulty explanations, simulation summaries, statblock creator fields and import/export messages.
- Set the document `lang` attribute when language changes.
- Keep SRD-provided English monster names and statblocks unchanged.
- Add an English developer guide while retaining `DEVELOPMENT.pl.md` for Polish readers.
- Update the README for the English-default fork and correct local/build/package instructions.
- Ensure `tools/build.py` produces a working English-default self-contained app.
- Preserve MIT and SRD attribution in `LICENSE` and `NOTICE.md`.

## Translation architecture

Suggested interface:

- `src/js/00-i18n.js` loaded before configuration and rendering modules.
- `TRANSLATIONS.en` and `TRANSLATIONS.pl` catalogues with matching keys.
- `t(key, params)` for strings and interpolation.
- `setLanguage(language)` to update static marked elements and rerender dynamic UI.
- `data-i18n`, `data-i18n-title`, `data-i18n-placeholder`, and `data-i18n-aria-label` attributes for static HTML.
- English fallback when a key is absent, with a development warning rather than a broken label.

Do not duplicate gameplay terms in several catalogues or translate internal IDs, storage keys, class IDs, creature type IDs, rules-edition values or simulation state identifiers.

## Validation

Add a deterministic localisation validation script that fails when:

- the English and Polish key sets differ;
- a marked HTML translation key is missing;
- a known Polish user-interface phrase remains in English mode;
- dynamic UI code introduces a new hard-coded user-facing phrase outside the translation catalogue.

Validate at least:

1. source-mode app load;
2. fresh profile defaults to English;
3. English to Polish and Polish to English switching;
4. selected language survives reload;
5. encounter and custom-monster data survive language switching;
6. 2014 and 2024 modes still work;
7. custom monster create/import/export still works;
8. simulation and adjustment results are localised;
9. `python tools/build.py` succeeds;
10. packaged/self-contained HTML opens without a server.

## Acceptance criteria

1. Fresh users see a complete, natural English interface.
2. No known user-facing Polish remains in English mode.
3. Polish remains complete and selectable.
4. Dynamic text, validation errors and accessibility labels switch language.
5. Language selection persists without affecting encounter state.
6. Existing functionality and simulation outputs remain behaviourally unchanged.
7. The self-contained build and Windows packaging remain functional.
8. English documentation explains local use and builds.

## Explicit non-goals

Do not include these in the localisation change:

- custom player-character statistics;
- The Shift-specific profiles;
- Copilot-oriented JSON/CSV result export;
- command-line simulation;
- changes to encounter difficulty or combat modelling;
- changes to 2014/2024 rules calculations.

These should be separate follow-up changes after the localisation baseline is reviewed and validated.
