# English from Zero 📘

A free, friendly website for learning English **from zero all the way to C2**: understand it, speak it, and know what words mean. No installation, no build step and no account needed — it is a pure static site (HTML + CSS + JavaScript).

## Curriculum at a glance (CEFR A0 → C2)

| Level | Name | Lessons | Vocabulary | Grammar | Phonics | Picture Reading | Book |
|---|---|---|---|---|---|---|---|
| **A0** | Starter | 3 | 3 topics · 32 words | 2 topics | 2 groups · 31 cards | 7 paragraphs | 2 chapters |
| **A1** | Beginner | 7 | 5 topics · 58 words | 10 topics | 3 groups · 32 cards | 7 paragraphs | 4 chapters |
| **A2** | Elementary | 3 | 2 topics · 20 words | 5 topics | 2 groups · 18 cards | 7 paragraphs | 2 chapters |
| **B1** | Intermediate | 3 | 2 topics · 20 words | 5 topics | 1 group · 14 cards | 7 paragraphs | 2 chapters |
| **B2** | Upper-Intermediate | 3 | 2 topics · 20 words | 5 topics | — | 7 paragraphs | 2 chapters |
| **C1** | Advanced | 3 | 2 topics · 20 words | 4 topics | — | 7 paragraphs | 2 chapters |
| **C2** | Proficient | 3 | 2 topics · 20 words | 4 topics | — | 7 paragraphs | 2 chapters |
| **Total** | | **25** | **18 topics · 190 words** | **35 topics · 350 exercises** | **8 groups · 95 cards** | **49 paragraphs · 196 key words** | **16 chapters** |

## How to open it

Double-click **`index.html`** (or right-click → Open with → Chrome / Edge).

Everything runs in the browser. For the 🔊 pronunciation buttons, use **Chrome or Edge** with the sound on — the site uses your browser's built-in English voice.

## What is inside

| Section | What you get |
|---|---|
| 🏠 **Home** | Seven CEFR level cards (A0 Starter → C2 Proficient) with per-level progress, your learning path, progress dashboard and study tips. |
| 🌱 **Lessons** | 25 lessons across A0 → C2, filterable by level. A0–A1 covers the alphabet, greetings, numbers, *to be*, questions, family, present simple, food & shopping and first conversations. A2 adds past simple, future forms and comparisons. B1 adds present perfect, past continuous & *used to*, and modals. B2 adds the passive, second conditional & *I wish*, and reported speech. C1 adds third & mixed conditionals, inversion, and nominalisation/hedging/academic style. C2 adds precision & connotation, rhetoric & persuasion, and editing/culture/keeping growing. |
| 🔊 **Phonics** | 8 sound groups and 95 sound cards across A0 → B1: the 26 letter sounds, short vowels, magic-e long vowels, consonant digraphs, blends, vowel teams, r-controlled vowels, silent letters, soft c/g, -tion/-sion/-ture, the sounds of -ough and the schwa. Every card has IPA, a slow “hear the sound” button and tappable example words. |
| 🗂️ **Vocabulary** | 190 words in 18 topics across A0 → C2 (basics, numbers, colours, family, food, verbs, time, describing, travel, health, work, feelings, environment, technology, academic words, idioms, nuance & precision, rhetoric). Picture flashcards with meaning, example and pronunciation; 10-question quiz per topic. |
| 🧩 **Grammar** | 35 topics from *to be* to the subjunctive, the causative and advanced passives, filterable by level. Each topic has a plain-English rule, a form & structure table, a “Go deeper” explanation, listen-and-repeat examples, common mistakes with corrections, and **10 practice questions** with explanations. Pass = 60% or more. |
| 🖼️ **Picture Reading** | 49 short paragraphs (7 per level, A0 → C2), each with its own local SVG picture card, whole-paragraph audio (normal and slow), and key words with a picture, a simple meaning and a sound button. Great for understanding new words easily. |
| 📖 **Book** | 16 stories, dialogues and articles from A0 to C2. Click the yellow words to hear them, listen to the whole text, check the word list, answer the comprehension questions and mark the chapter as read. |

## Features

- 🎚️ **CEFR level filter** — choose *All levels* or a single level (A0, A1, A2, B1, B2, C1, C2). Lessons, Phonics, Vocabulary, Grammar, Picture Reading and the Book all filter to that level, and clicking a level card on the Home page jumps straight into it.
- 🔊 **Listen to every word and sentence** — click any speaker button (or a yellow word in the Book).
- 💾 **Progress is saved automatically** in your browser (`localStorage`) — lessons, known words, grammar scores, quiz best scores, read chapters and your selected level.
- 📊 **Progress bar** in the top bar: lessons 30% · vocabulary 25% · grammar 25% · book 20%. Each level card shows progress for that level.
- 📱 **Works on phones and tablets** (responsive layout with a slide-out menu).
- ↺ **Reset** button in the top bar clears all saved progress.

## Hosting (Vercel / Render)

The site is ready to deploy to **Vercel** and **Render** as a free static site. Config files are included (`vercel.json`, `render.yaml`). The source lives at **https://github.com/tongang123/EnglishClimb** (branch `main`) — importing that repo into Vercel or Render is all that is left. After the first connection, every `git push` to `main` redeploys automatically. See **[DEPLOY.md](DEPLOY.md)** for step-by-step instructions.

## Project structure

```
english-academy/
├── index.html                 app shell (sidebar, top bar, #app container)
├── css/style.css              all styles (incl. level cards & level chips)
├── vercel.json                Vercel static-site config (headers, clean URLs)
├── render.yaml                Render Blueprint (static site + headers)
├── DEPLOY.md                  step-by-step hosting guide for Vercel & Render
├── js/
│   ├── data-levels.js         CEFR levels A0 → C2 (name, colour, description)
│   ├── data-lessons.js        lessons l01–l05 (A0–A1)
│   ├── data-lessons2.js       lessons l06–l10 (A1)
│   ├── data-lessons-a2.js     lessons l11–l13 (A2)
│   ├── data-lessons-b1.js     lessons l14–l16 (B1)
│   ├── data-lessons-b2.js     lessons l17–l19 (B2)
│   ├── data-lessons-c1.js     lessons l20–l22 (C1)
│   ├── data-lessons-c2.js     lessons l23–l25 (C2)
│   ├── data-vocab.js          8 A0/A1 vocabulary topics (90 words)
│   ├── data-vocab2.js         10 A2–C2 vocabulary topics (100 words)
│   ├── data-grammar.js        grammar topics g01–g04
│   ├── data-grammar2.js       grammar topics g05–g08 (A1)
│   ├── data-grammar-a2.js     grammar topics g09–g11 (A2)
│   ├── data-grammar-b1.js     grammar topics g12–g14 (B1)
│   ├── data-grammar-b2.js     grammar topics g15–g17 (B2)
│   ├── data-grammar-c1.js     grammar topics g18–g20 (C1)
│   ├── data-grammar-c2.js     grammar topics g21–g23 (C2)
│   ├── data-grammar-new-a.js  new grammar topics g24–g28 (A1–A2: present continuous, possessives, countable/uncountable, prepositions of time, first conditional)
│   ├── data-grammar-new-b.js  new grammar topics g29–g32 (B1–B2: relative clauses, gerunds & infinitives, causatives, modals of deduction)
│   ├── data-grammar-new-c.js  new grammar topics g33–g35 (C1–C2 + A0: cleft sentences, advanced passive, imperatives)
│   ├── data-grammar-detail-a.js  extra tables, deep explanations, mistakes & exercises for g01–g08
│   ├── data-grammar-detail-b.js  same for g09–g16
│   ├── data-grammar-detail-c.js  same for g17–g23
│   ├── data-book.js           book chapters c1–c6 (A0–A1)
│   ├── data-book2.js          book chapters c7–c16 (A2–C2)
│   ├── data-phonics.js        phonics sound groups and example words
│   ├── data-reading.js        picture-reading paragraphs A0–C2 with key words
│   ├── core.js                progress storage, speech, router, level helpers
│   ├── views-home.js          home + lessons views
│   ├── views-vocab.js         vocabulary categories, flashcards, quiz
│   ├── views-grammar.js       grammar list + topic view (tables, detail, mistakes, practice)
│   ├── views-phonics.js       phonics groups + sound cards with audio
│   ├── views-reading.js       picture-reading list + paragraph view
│   └── views-book.js          book list + reader
├── assets/reading/            49 SVG picture cards (one per reading paragraph)
└── README.md
```

## Adding your own content

All the learning material is plain JavaScript data, so you can add to it without touching the app logic. Give every new item a `level` (`"A0"`, `"A1"`, `"A2"`, `"B1"`, `"B2"`, `"C1"` or `"C2"`).

- **New vocabulary word:** add `{ en, say, meaning, emoji, ex }` to a topic's `words` array in `js/data-vocab.js` or `js/data-vocab2.js`. New topics take `id`, `name`, `icon`, `level`, `color`, `colorDark` and `words`.
- **New lesson:** add an object to any `js/data-lessons-*.js` file with `id`, `title`, `level`, `icon`, `minutes`, `desc`, `intro` and `blocks` (`text`, `examples`, `phrases`, `letters`, `note`). New lesson files must load in `index.html` before `core.js` and use `window.LESSONS = (window.LESSONS || []).concat([...])`.
- **New grammar topic:** add an object to any `js/data-grammar-*.js` file with `id`, `title`, `icon`, `level`, `tag`, `color`, `summary`, `rules` (HTML), optional `table` (`{ form, rule, example }`), optional `detail` (HTML), optional `mistakes` (`{ wrong, right, why }`), `examples` and `exercises` (`q`, `hint`, `options`, `answer`, `why`).
- **New phonics group:** add an object to `js/data-phonics.js` with `id`, `title`, `icon`, `level`, `desc`, `tip` and `items` (`{ main, ipa, say, words }`). `say` is read aloud by the browser voice; `words` become tappable audio chips.
- **New picture-reading paragraph:** add an object to `js/data-reading.js` with `id`, `level`, `title`, `bg`, `art` (emoji list for the picture card), `text` and `words` (`{ emoji, en, meaning }`). Put its SVG (or image) at `assets/reading/<id>.svg` and set `image` accordingly.
- **New book chapter:** add an object to `js/data-book.js` or `js/data-book2.js` with `id`, `title`, `icon`, `level`, `pages`, `summary`, `lines` (string or `{ who, text }`), `vocab` (`{ w, m }`) and `quiz` (`{ q, options, answer, why }`). Words in `vocab` are automatically highlighted yellow in the story if they appear in the text.

After adding a word, lesson, topic or chapter, it appears in the site and progress totals update automatically (no IDs or numbering to change).
