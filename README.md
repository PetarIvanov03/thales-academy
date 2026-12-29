<div align="center">

<img src="img/icon.png" width="88" alt="" />

# Thales Academy: ten design ideas

**One school of mathematics in Sofia, ten ways to show it.**<br />
The same facts and functions everywhere. What differs is what comes first.

[![Open the designs](https://img.shields.io/badge/▶_open_the_designs-3f51b5?style=for-the-badge)](https://petarivanov03.github.io/thales-academy/)
&nbsp;
[![Checks](https://github.com/PetarIvanov03/thales-academy/actions/workflows/pages.yml/badge.svg?branch=develop)](https://github.com/PetarIvanov03/thales-academy/actions/workflows/pages.yml)

HTML &nbsp;·&nbsp; CSS &nbsp;·&nbsp; JavaScript &nbsp;·&nbsp; GitHub Pages

</div>

<br />

> [!NOTE]
> These are proposals, not the official site, which is **[thalesacademy.bg](https://thalesacademy.bg/)**. The forms send nothing.

<p align="center">
  <img src="img/shots/1-spokoyno-m.webp" width="250" alt="Design 1: the class is chosen, under it the day, the hour and the price" />
  &nbsp;&nbsp;
  <img src="img/shots/7-syankata-m.webp" width="250" alt="Design 7: a pyramid and its shadow, with a slider for the sun" />
  &nbsp;&nbsp;
  <img src="img/shots/10-daskata-m.webp" width="250" alt="Design 10: a whiteboard that asks one question at a time" />
</p>

<p align="center"><img src="img/shots/3-sedmitsa-d.webp" width="780" alt="Design 3 on a computer: the whole weekend as a timetable" /></p>

## ✨ Highlights

| | Design | Idea | Best for |
| :-- | :-- | :-- | :-- |
| 1 | [Спокойно](1-spokoyno/) | Class in, day, hour and price out | A parent with one minute |
| 2 | [Познато](2-poznato/) | Like the settings of a phone | Families that already attend |
| 3 | [Седмица](3-sedmitsa/) | The timetable is the page | Planning the weekend |
| 4 | [Черно на бяло](4-cherno-na-byalo/) | No colour, big type, an engraving | Parents and older pupils with taste |
| 5 | [Фигури](5-figuri/) | A problem for the child first | 1st to 7th class |
| 6 | [Калкулатор](6-kalkulator/) | Press the class, add a child, read the month | More than one child |
| 7 | [Сянката](7-syankata/) | Thales, the pyramid and its shadow | Who asks "why Thales" |
| 8 | [До изпита](8-do-izpita/) | Days and weekends left until the exam | Exam years |
| 9 | [Теорема](9-teorema/) | A theorem you can drag, after Byrne's Euclid of 1847 | People who like mathematics |
| 10 | [Дъската](10-daskata/) | One question per screen, answered as a solved problem | Who does not know which group |

**In all of them**
- 🎯 **An answer first:** class → day, hour and price for a month.
- 👨‍👩‍👧 **The family sum:** two or three children with the discount already in it.
- 📅 **Exam dates** with the days left.
- 🌗 **Light and dark,** following the device or chosen by hand.

## 🧱 How it is built

| Layer | Choice |
| :-- | :-- |
| Frontend | Plain HTML, CSS and JavaScript modules, no build and no packages |
| Backend | None |
| Hosting | GitHub Pages |

<details>
<summary><b>Design decisions</b></summary>
<br />

- **One source of facts.** Every hour, price and date is in `shared/data.js`, so ten designs cannot disagree.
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
```

## 🔁 Workflow

- **Git flow:** `feature/*` → `develop` → `main`. `main` is what is published.
- **Checks:** the calculations and facts are tested on every push.

## 📚 Documentation

| File | For | What is in it |
| :-- | :-- | :-- |
| [README.md](README.md) | everyone | This page |
| [RELEASE_NOTES.md](RELEASE_NOTES.md) | the school, in Bulgarian | What is new |
| [CLAUDE.md](CLAUDE.md) | AI-assisted development | Architecture and rules |

## 📁 Project structure

```
index.html   the list of all designs, with today's site for comparison
1-…/ 10-…/   one folder per design
shared/      facts, calculations and the blocks used by all
fonts/       twelve open fonts with their licences
img/         logo, photos and pictures of the designs
test/        tests of the facts and the calculations
```

## ⚠️ Known limits

1. The forms send nothing.
2. The facts were copied from the school's site on 29 December 2026. The exam dates have to be confirmed by the school.
3. The name, logo and photos belong to Thales Academy. The fonts have their own licences in `fonts/`.

<br />

<p align="center"><sub>Built with AI assistance (Claude Code). <a href="CLAUDE.md">CLAUDE.md</a> documents the conventions it follows.</sub></p>
