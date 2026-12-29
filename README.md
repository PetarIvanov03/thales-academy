<div align="center">

<img src="img/icon.png" width="88" alt="" />

# Thales Academy: design ideas

**One school of mathematics in Sofia, seven ways to begin.**<br />
The first screen differs. Under it is one clear order: groups, prices, terms, teachers, questions.

[![Open the designs](https://img.shields.io/badge/▶_open_the_designs-3f51b5?style=for-the-badge)](https://petarivanov03.github.io/thales-academy/)
&nbsp;
[![Checks](https://github.com/PetarIvanov03/thales-academy/actions/workflows/pages.yml/badge.svg?branch=develop)](https://github.com/PetarIvanov03/thales-academy/actions/workflows/pages.yml)

HTML &nbsp;·&nbsp; CSS &nbsp;·&nbsp; JavaScript &nbsp;·&nbsp; GitHub Pages

</div>

<br />

> [!NOTE]
> These are proposals, not the official site, which is **[thalesacademy.bg](https://thalesacademy.bg/)**. The forms send nothing.

<p align="center">
  <img src="img/shots/5-figuri-m.webp" width="250" alt="Фигури: three friendly figures over a card where the class gives the day, the hour and the price" />
  &nbsp;&nbsp;
  <img src="img/shots/7-syankata-m.webp" width="250" alt="Сянката: a pyramid and its shadow, with a slider for the sun" />
  &nbsp;&nbsp;
  <img src="img/shots/10-daskata-m.webp" width="250" alt="Дъската: a whiteboard that asks one question at a time" />
</p>

<p align="center"><img src="img/shots/5-figuri-d.webp" width="780" alt="Фигури on a computer" /></p>

## ✨ Highlights

| Design | Idea | Best for |
| :-- | :-- | :-- |
| **[Фигури](5-figuri/)**, the leading one | One card for two: the parent finds a group, the child solves a problem for its class | Mother and child together |
| [Спокойно](1-spokoyno/) | Class in, day, hour and price out | A parent with one minute |
| [Калкулатор](6-kalkulator/) | Press the class, add a child, read the month | More than one child |
| [Сянката](7-syankata/) | Thales, the pyramid and its shadow | Who asks "why Thales" |
| [До изпита](8-do-izpita/) | Days and weekends left until the exam | Exam years |
| [Теорема](9-teorema/) | A theorem you can drag, after Byrne's Euclid of 1847 | People who like mathematics |
| [Дъската](10-daskata/) | One question per screen, answered as a solved problem | Who does not know which group |

**In all of them**
- 🎯 **An answer first:** class → day, hour and price for a month.
- 👨‍👩‍👧 **The family sum:** two or three children with the discount already in it.
- 📅 **Exam dates** with the days left.
- 🌊 **Soft movement** everywhere, and none for people who turned it off on their device.

## 🧱 How it is built

| Layer | Choice |
| :-- | :-- |
| Frontend | Plain HTML, CSS and JavaScript modules, no build and no packages |
| Backend | None |
| Hosting | GitHub Pages |

<details>
<summary><b>Design decisions</b></summary>
<br />

- **One source of facts.** Every hour, price and date is in `shared/data.js`, so the designs cannot disagree. A test stops a price written anywhere else.
- **Fonts from the same address,** not from a third party. It costs some space in the repo.
- **The form is a mock.** A real one needs somebody to receive it and a text about personal data.

</details>

## 🚀 Getting started

```bash
npm start
```

Then open http://localhost:8080. Node 22 or newer runs the tests:

```bash
npm test
npm run types
```

## 🔁 Workflow

- **Git flow:** `feature/*` → `develop` → `main`. `main` is what is published.
- **Checks:** the calculations and facts are tested on every push.

## 📚 Documentation

| File | For | What is in it |
| :-- | :-- | :-- |
| [README.md](README.md) | everyone | This page |
| [RELEASE_NOTES.md](RELEASE_NOTES.md) | the school, in Bulgarian | What is new |
| [docs/decisions.md](docs/decisions.md) | whoever asks "why" | What was decided and at what price |
| [CLAUDE.md](CLAUDE.md) | AI-assisted development | Architecture and rules |

## 📁 Project structure

```
index.html   the list of all designs, with today's site for comparison
1-…/ 10-…/   one folder per design, the numbers 2 to 4 are gone
shared/      facts, calculations and the blocks used by all
fonts/       nine open fonts with their licences
img/         logo, photos and pictures of the designs
test/        tests of the facts and the calculations
```

## ⚠️ Known limits

1. The forms send nothing.
2. The facts were copied from the school's site on 29 December 2026. The exam dates are approximate, and the page says so.
   After June 2027 new ones have to be written in `shared/data.js`.
3. The problems in `PROBLEMS` were written for the mock. A teacher has to read them before a real site.
4. The name, logo and photos belong to Thales Academy. The fonts have their own licences in `fonts/`.

<br />

<p align="center"><sub>Built with AI assistance (Claude Code). <a href="CLAUDE.md">CLAUDE.md</a> documents the conventions it follows.</sub></p>
