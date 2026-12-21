# English Proofreading Trainer (Forms 3–5)

An interactive web app to train Hong Kong early-secondary students (Forms 3–5) in English
proofreading — in the style of the proofreading items found in **HKCEE (Paper 1B)**,
**HKDSE** and **HKAL (Use of English)** papers.

**Live:** <https://chunsiuwing.github.io/proofreading-tutor-1bec02/>

## How to run

Open `index.html` in a browser (double-click). No build step, no server needed.

## Three difficulty levels

| Level | Task |
|---|---|
| **1** | Click the **wrong word** in each line — the app reveals the correct word. |
| **2** | Find the **wrong word**, **extra word** or **missing word** in each line. |
| **3** | Same as Level 2, plus tick **“No mistake”** when a line is correct. |

Exercises are full **passages** (not isolated sentences), so every error is practised in context.

## Features

- **60 passages** (20 per level) × **15 questions** = 900 proofreading questions.
- **Daily rotation** — a “Today’s exercise” is featured per level and changes each day.
- **Hints that never reveal the answer** — a 3-step ladder: where to look → what kind → which grammar area.
- **Progress & gamification** — XP, daily streak, badges, and a per-exercise star rating.
- **Error analytics** — a “weak areas” breakdown shows which grammar areas you get wrong most.
- **Bilingual (English / 中文)** — toggle the interface, hints and rule cards.
- **Grammar rule cards** — a reference page for every error type.
- **Create your own exercises** — a built-in authoring form (marks `{wrong|correct|tag}` format).
- **Timer mode** — optional countdown-style timed practice with best-time tracking.
- **Keyboard navigation** — arrow keys + Enter/Space to answer without a mouse.
- **CSV export** — download your progress for a teacher or record.
- **Offline PWA** — installable and cached for offline use.
- **Automatic recommendations** — suggests passages targeting your weakest grammar areas.

All passages are **original teaching materials** written in the style and difficulty of
HKCEE/HKDSE/HKAL proofreading items, to avoid reproducing copyrighted past-paper text.

## Files

| File | Purpose |
|---|---|
| `index.html` | App shell |
| `style.css` | Styling |
| `app.js` | All interactive logic |
| `parser.js` | Converts compact line strings into `{ words, errors }` |
| `rules.js` | Grammar rule cards (bilingual) |
| `i18n.js` | UI translations (English / 中文) |
| `store.js` | localStorage progress, XP, streak, badges, custom exercises |
| `content-l1.js` / `-l2.js` / `-l3.js` | Exercise content (20 passages × 15 lines each) |
| `manifest.webmanifest`, `sw.js` | PWA (offline) support |
| `validate.js` | Content integrity checks — `node validate.js` |

## Adding your own exercises

Two ways:

1. **In the app** — use the “Create” screen; it saves to your browser.
2. **In the code** — edit `content-*.js`. Each line is a sentence with a marker:

| Marker | Meaning |
|---|---|
| `{wrong|correct|tag}` | the wrong word is shown; `correct` is the answer |
| `{extra|tag}` | the word should be removed |
| `{+word|tag}` | `word` is missing and should be inserted |

`tag` is a short grammar area (e.g. `subject–verb agreement`, `article`, `preposition`,
`verb tense`) used for hints, rule cards and analytics. A plain line (no marker) is a
**“no mistake”** line (Level 3 only). Run `node validate.js` after editing.
