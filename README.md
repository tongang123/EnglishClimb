# English from Zero 📘

A free, friendly website for students who want to learn English **from zero**: understand it, speak it, and know what words mean. No installation, no internet connection, and no account needed.

## How to open it

Double-click **`index.html`** (or right-click → Open with → Chrome / Edge).

Everything runs in the browser. For the 🔊 pronunciation buttons, use **Chrome or Edge** with the sound on — the site uses your browser's built-in English voice.

## What is inside

| Section | What you get |
|---|---|
| 🏠 **Home** | Your learning path, progress dashboard and study tips. |
| 🌱 **Easy Lessons** | 10 short lessons (A0 → A1): alphabet, greetings, numbers 1–100, *to be*, this/that, question words, family, present simple, food & shopping, and first conversations. |
| 🗂️ **Vocabulary** | 90 beginner words in 8 topics. Picture flashcards with a simple meaning, example sentence and pronunciation. Each topic has a 10-question quiz. |
| 🧩 **Grammar** | 8 topics (to be, pronouns, a/an/the, plurals, present simple, there is/are, prepositions of place, can/can't). Each has a plain-English rule, listen-and-repeat examples and 5 practice questions with explanations. |
| 📖 **Book** | 6 easy stories and dialogues (A0–A1). Click the yellow words to hear them, listen to the whole story, check the word list, answer 3 questions and mark the chapter as read. |

## Features

- 🔊 **Listen to every word and sentence** — click any speaker button (or a yellow word in the Book).
- 💾 **Progress is saved automatically** in your browser (`localStorage`) — lessons, known words, grammar scores, quiz best scores and read chapters.
- 📊 **Progress bar** in the top bar: lessons 30% · vocabulary 25% · grammar 25% · book 20%.
- 📱 **Works on phones and tablets** (responsive layout with a slide-out menu).
- ↺ **Reset** button in the top bar clears all saved progress.

## Hosting (Vercel / Render)

The site is ready to deploy to **Vercel** and **Render** as a free static site. Config files are included (`vercel.json`, `render.yaml`). The source lives at **https://github.com/tongang123/EnglishClimb** (branch `main`) — importing that repo into Vercel or Render is all that is left. See **[DEPLOY.md](DEPLOY.md)** for the step-by-step instructions.

## Project structure

```
english-academy/
├── index.html              app shell (sidebar, top bar, #app container)
├── css/style.css           all styles
├── vercel.json             Vercel static-site config (headers, clean URLs)
├── render.yaml             Render Blueprint (static site + headers)
├── DEPLOY.md               step-by-step hosting guide for Vercel & Render
├── js/
│   ├── data-lessons.js     lessons 1–5
│   ├── data-lessons2.js    lessons 6–10
│   ├── data-vocab.js       8 vocabulary topics, 90 words
│   ├── data-grammar.js     grammar topics 1–4
│   ├── data-grammar2.js    grammar topics 5–8
│   ├── data-book.js        6 book chapters
│   ├── core.js             progress storage, speech, router, helpers
│   ├── views-home.js       home + easy lessons views
│   ├── views-vocab.js      vocabulary categories, flashcards, quiz
│   ├── views-grammar.js    grammar list + topic view
│   └── views-book.js       book list + reader
└── README.md
```

## Adding your own content

All the learning material is plain JavaScript data, so you can add to it without touching the app logic:

- **New vocabulary word:** add `{ en, say, meaning, emoji, ex }` to a topic's `words` array in `js/data-vocab.js`.
- **New lesson:** add an object to `js/data-lessons2.js` with `id`, `title`, `level`, `icon`, `minutes`, `desc`, `intro` and `blocks` (`text`, `examples`, `phrases`, `letters`, `note`).
- **New grammar topic:** add an object to `js/data-grammar2.js` with `rules`, `examples` and `exercises` (`q`, `hint`, `options`, `answer`, `why`).
- **New book chapter:** add an object to `js/data-book.js` with `lines`, `vocab` and `quiz`. Words in `vocab` are automatically highlighted yellow in the story.

After adding a word, lesson, topic or chapter, it appears in the site and progress totals update automatically.
