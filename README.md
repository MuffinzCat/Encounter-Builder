# Encounter Builder

A combat encounter planner for Dungeons & Dragons 5e. It rates how dangerous a fight will be for your party, rolls themed encounters at a chosen difficulty, and runs a quick Monte Carlo simulation of 2,000 fights to show what is likely to happen at the table.

It supports both rule sets side by side: the 2014 *Dungeon Master's Guide* (XP thresholds with group multipliers) and the 2024 revision (XP budgets), each with its own SRD bestiary.

**[Open the live app](https://<scrubbed-url-domain>/Encounter-Builder/)** — no install, runs entirely in the browser.

> This fork is preparing a complete English localisation. Until that work is merged, the application interface remains Polish while monster names and statblocks remain English, as in the SRD.

![Encounter Builder: bestiary, difficulty meter, fight simulation and a rolled encounter](docs/screenshots/main-light.png)

## Features

- **Difficulty rating** following the DMG rules for 2014 or 2024, with a meter showing where the encounter sits between Low and Deadly for your exact party.
- **SRD bestiary** of 322 (SRD 5.1) and 329 (SRD 5.2) monsters, with full statblocks, filters by type, source and challenge rating.
- **Random encounters** at a target difficulty, optionally built around a theme (cultists, undead, a dragon and its minions, bandits, sea creatures and more), with a sensible "leader" picked where it fits.
- **Harder / Easier buttons** that find the smallest change to the current encounter that moves it one step in difficulty, preferring monsters from the same family.
- **Fight simulation**: 2,000 simplified fights using average class profiles for 13 classes, reporting win rate, how often someone drops, character deaths, TPK risk, fight length and HP spent. Party state can be fresh, after earlier fights, or nearly spent.
- **Statblock creator** for homebrew monsters, with a suggested challenge rating from the DMG guidelines and a live preview. Your own monsters can be exported as JSON and imported back, or added in bulk from a simple `name; CR; type; source` list.
- Light and dark theme, works offline, and keeps everything in your browser's `localStorage`; nothing is sent anywhere.

| Statblock | Statblock creator | Dark theme |
|---|---|---|
| ![Mage statblock](docs/screenshots/statblock.png) | ![Statblock creator](docs/screenshots/creator.png) | ![Dark theme](docs/screenshots/main-dark.png) |

## How it's built

Plain HTML, CSS and JavaScript — no framework, no bundler, no server. The source is split into small numbered modules in `src/js/`, and a short Python script inlines everything into one self-contained HTML file that can be opened straight from disk or hosted as a static page.

The monster data is generated from the [5e-bits/5e-database](https://<scrubbed-url-domain>/5e-bits/5e-database) project by `tools/fetch_srd.py`, which normalises both SRD editions into a compact statblock format and derives a combat profile for each monster used by the simulation.

A detailed walkthrough of the modules and data structures (in Polish) is in [docs/DEVELOPMENT.pl.md](docs/DEVELOPMENT.pl.md). An English developer guide is planned as part of the localisation work in issue #2.

```
src/
  index.html          page skeleton; loads the stylesheet and modules
  styles.css          styles, colours as CSS variables (light and dark)
  data/srd-data.js    generated SRD 5.1 and 5.2 bestiaries
  js/                 app logic, loaded in numeric order
tools/
  build.py            builds dist/encounter-builder.html (and the Windows package)
  fetch_srd.py        downloads and converts the SRD monster data
windows/              launcher and shortcut scripts for the Windows package
```

## Running it

**Online:** use the live link above after GitHub Pages has been enabled for this fork.

**Locally from source:** open `src/index.html` in a browser. After editing a file, refresh the page.

**Building the single-file app** (Python 3; Pillow is optional and only needed for the icon and the Windows package):

```
pip install pillow
python tools/build.py              # -> dist/encounter-builder.html
python tools/build.py --package    # also dist/Encounter-Builder.zip for Windows
```

The Windows package opens the app in its own window (Edge or Chrome app mode) and can create desktop and Start menu shortcuts. Ready-made packages may be attached to repository releases.

**Refreshing the SRD data:** `python tools/fetch_srd.py`, then build again.

## GitHub Pages deployment

The repository workflow builds the same self-contained HTML file on every pull request. Pull-request runs attach the prepared `_site` directory as a downloadable workflow artifact for manual testing, but do not deploy it.

Pushes to `main` and manually dispatched runs build, validate and deploy the app to GitHub Pages. To enable deployment for a new fork:

1. Open **Settings → Pages** in the GitHub repository.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Merge a validated change into `main`, or manually run **Build and deploy GitHub Pages** from the Actions tab.

The deployment job uses the protected `github-pages` environment and reports the resulting site URL in the workflow summary.

## Licence

The code is released under the [MIT Licence](LICENSE).

Monster data comes from the System Reference Document 5.1 and 5.2 by Wizards of the Coast, licensed under Creative Commons Attribution 4.0. See [NOTICE.md](NOTICE.md) for the full attribution.

This is an unofficial fan project. It is not affiliated with, endorsed, sponsored, or specifically approved by Wizards of the Coast. Dungeons & Dragons is a trademark of Wizards of the Coast LLC.
