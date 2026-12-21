# English Proofreading Trainer (Forms 3–5)

An interactive web app to train Hong Kong early-secondary students (Forms 3–5) in English
proofreading — in the style of the proofreading items found in **HKCEE (Paper 1B)**,
**HKDSE** and **HKAL (Use of English)** papers.

## How to run

Just open `index.html` in a browser (double-click the file). No build step, no server needed.

## Three difficulty levels

| Level | Task |
|---|---|
| **1** | Click the **wrong word** in each line — the app reveals the correct word. |
| **2** | Find the **wrong word**, **extra word** or **missing word** in each line. |
| **3** | Same as Level 2, plus tick **“No mistake”** when a line is correct. |

Exercises are full **passages** (not isolated sentences), so every error is practised in context.

## Content

- **60 passages** (20 per level), each with **15 questions** (lines) — 900 proofreading questions total.
- A **“Today’s exercise”** is featured on the home screen and **rotates automatically every day**
  (one different exercise per level each day).
- All passages are **original teaching materials** written in the style and at the difficulty of
  HKCEE/HKDSE/HKAL proofreading items, to avoid reproducing copyrighted past-paper text.

## Hints (never the answer)

Stuck on a line? Click **💡 Hint**. Hints guide you step by step without giving the answer away:

1. **Where to look** — “The mistake is in the middle part of the line.”
2. **What kind** — “This line has a wrong word.”
3. **Which grammar area** — “Think about: subject–verb agreement.”

## Files

| File | Purpose |
|---|---|
| `index.html` | App shell |
| `style.css` | Styling |
| `parser.js` | Converts compact line strings into `{ words, errors }` |
| `content-l1.js` / `-l2.js` / `-l3.js` | Exercise content (20 passages × 15 lines each) |
| `app.js` | All interactive logic (levels, hints, daily rotation, scoring) |
| `validate.js` | Content integrity checks — run `node validate.js` |

## Adding your own exercises

Edit the relevant `content-*.js` file. Each line is a sentence with a marker:

| Marker | Meaning |
|---|---|
| `{wrong|correct|tag}` | the wrong word is shown; `correct` is the answer |
| `{extra|tag}` | the word should be removed |
| `{+word|tag}` | `word` is missing and should be inserted |

`tag` is a short grammar area (e.g. `subject–verb agreement`, `article`, `preposition`,
`verb tense`) used for the hint system. A plain line (no marker) is a **“no mistake”** line
(Level 3 only).

After editing, run `node validate.js` to check indices, level rules and counts.
