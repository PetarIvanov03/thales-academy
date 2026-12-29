# Thales Academy: design ideas

Seven clickable designs for the site of a school of mathematics in Sofia, shown to its owner so that they can choose one.
Priorities: true facts about the school, easy on a phone, easy to compare.

These are proposals. The official site is thalesacademy.bg and is not in this repo.

## Core rules

These hold even when the `nomos` skills are not loaded.

- Work on `feature/<name>` from `develop`: commit and push there without asking, once the checks pass. Ask before
  opening a pull request, only into `develop`. `main` is the user's only. Never force-push and never
  use `--no-verify`.
- The repo is public: no secret keys, data exports, private data of parents, pupils or teachers.
- Ask before changing anything people already have: URLs, saved keys, defaults.
- Reply in Bulgarian. Code, comments, commits and docs are in English, except `RELEASE_NOTES.md`.

The rest is in the `nomos` plugin. Its `rules` skill says which other one is for what.

## Architecture

- GitHub Pages, plain HTML, CSS and JS modules. No build, no packages, no third-party scripts, no backend.
- `shared/data.js` holds every fact about the school and the calculations. A price, hour or date is changed only there.
- `shared/core.js` fills the elements with `data-block="…"`. Only the first screen of a design is its own. Under it is the block
  `info`, the same parts in the same order everywhere.
- What changes inside an element goes through `morph()`, a question through `fold()`. Never `innerHTML` alone, it jumps.
- Only fields and the contacts can be selected and copied. Widths of the page in `%`, never `100vw`: it counts the scrollbar.
- Files get `?v=` with the number of the release in `pages.yml`. In the repo they stay without it.
- The policy of the pages (CSP) allows no `style="…"` in HTML. From a script use `el.style`.
- What the script draws has a kept place in CSS (`:empty`), so that the page does not jump while it opens.
- A design that keeps its own copy of the class listens with `onClass`: the class can be changed lower on the page too.
- Light only, white and pastel blue, by choice: `docs/decisions.md`.
- Each design is a folder with `index.html` and `style.css`, and `app.js` only when it has something of its own.
- `shared/base.css` is in CSS layers. The CSS of a design is outside them on purpose, so it always wins.
- The form sends nothing and says so. Every page has `noindex`, so that search engines do not mix it with the real site.
- Paths are relative, because the address has the name of the repo in it.

## Data

Only one key in `localStorage`, on the visitor's device: `thales.klass`. The prefix is needed, because all sites
under one `github.io` address share their storage.

## Checks

`npm test` and `npm run types`

Look at the pages with a visible scrollbar and with letters at 200% too. Open each one for the first time, and with a saved class
that it does not have (5 in „До изпита“). Look at movement frame by frame, not only at its end.

Main path to try by hand: choose a class, see day, hour and price for a month, open the course, press „Заяви място“.

## Breaking changes in this app

The folder names of the designs (links to them are sent around) and the key above.
