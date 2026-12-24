# Deploying "English from Zero" 🚀

This is a **pure static site** (HTML + CSS + JavaScript). There is no build step, no server and no dependencies. That means **both Vercel and Render can host it for free** straight from a GitHub repository.

The project already contains the config files each platform needs:

- `vercel.json` — tells Vercel this is a static site (no framework) and adds security + cache headers.
- `render.yaml` — a Render Blueprint describing the static site, its publish directory and headers.

---

## Step 1 — GitHub repository (already done ✅)

The project is on GitHub: **https://github.com/tongang123/EnglishClimb** (branch `main`, remote `origin` already configured, first commit pushed).

For future changes, just run:

```powershell
cd C:\Users\ROG\english-academy
git add -A
git commit -m "describe your change"
git push
```

Both platforms will redeploy automatically on every push.

---

## Step 2 — Deploy on Vercel

### Option A — Dashboard (recommended, works with GitHub)

1. Go to https://vercel.com/signup and sign up / log in **with GitHub**.
2. Click **Add New… → Project** (or open https://vercel.com/new).
3. Find your `EnglishClimb` repo and click **Import**.
4. On the configuration screen, leave everything at the detected defaults:
   - **Framework Preset:** `Other` (detected automatically because `vercel.json` says `framework: null`)
   - **Root Directory:** `./`
   - **Build Command:** *(empty / none)*
   - **Output Directory:** *(empty / default)*
5. Click **Deploy**. It finishes in a few seconds.
6. Your site is live at `https://<project-name>.vercel.app` (for example `https://english-academy.vercel.app`).

### Option B — Vercel CLI (directly from the folder, no GitHub needed)

Run this **in your own terminal** (it opens a browser for login and asks a few questions):

```powershell
cd C:\Users\ROG\english-academy
npx vercel
```

Answer the prompts like this:

| Prompt | Answer |
|---|---|
| Log in to Vercel | `Y` → finish the browser login |
| Set up and deploy? | `Y` |
| Which scope? | your own account |
| Link to existing project? | `N` |
| Project name? | press Enter (accept default) or type `english-academy` |
| In which directory is your code located? | `./` |
| Want to modify these settings? | `N` |

This creates a **preview** deployment. To publish to the production URL:

```powershell
npx vercel --prod
```

Your live site will be at `https://english-academy.vercel.app` (Vercel shows the exact URL in the terminal).

### Vercel notes

- Hash routes like `https://…vercel.app/#/vocab/basics` work with **no extra rewrites** because the `#` part never reaches the server.
- No API routes, no serverless functions, no environment variables are needed.
- To use your own domain later: **Project → Settings → Domains → Add**.
- If you ever see a 404 on `index.html`, simply redeploy the latest commit — the config files are already correct.

---

## Step 3 — Deploy on Render

### Option A — Blueprint using `render.yaml` (recommended)

1. Go to https://dashboard.render.com/register and sign up / log in **with GitHub**.
2. Click **New +** → **Blueprint**.
3. Select your `EnglishClimb` repository. Render reads `render.yaml` automatically.
4. Review the service: **Name** `english-from-zero`, **Runtime** `Static Site`, **Publish Directory** `./`.
5. Click **Apply / Deploy**. First deploy takes about a minute.
6. Your site is live at `https://english-from-zero.onrender.com` (Render shows the exact URL; it may add a suffix if the name is already taken).

### Option B — Manual static site (without Blueprint)

Use this if you prefer not to use `render.yaml`, or if Blueprint says the service already exists:

1. **New +** → **Static Site** → connect the `EnglishClimb` repository.
2. Settings:
   - **Name:** `english-from-zero`
   - **Branch:** `main`
   - **Root Directory:** *(leave empty)*
   - **Build Command:** *(leave empty — there is nothing to build)*
   - **Publish Directory:** `.` (a single dot)
3. Leave all other settings at their defaults and click **Create Static Site**.
4. Your site is live at `https://english-from-zero.onrender.com`.

### Render notes

- Free static sites stay online with no sleep/spin-down (unlike Render's free web services).
- Auto-deploy is on by default: every push to `main` publishes a new version.
- To use your own domain: **Service → Settings → Custom Domains → Add**.
- You do not need any environment variables.
- If you rename the service in `render.yaml`, Render will create a new service with that name.

---

## Which platform should I use?

You can use **both at the same time** — they are independent and each gives you a free subdomain. Both are fine for this site:

| | Vercel | Render |
|---|---|---|
| Free URL | `https://<name>.vercel.app` | `https://<name>.onrender.com` |
| Deploy speed | ~5–15 seconds | ~30–60 seconds |
| Build step | None | None (static site) |
| HTTPS | Automatic | Automatic |
| Auto-deploy on push | Yes | Yes |
| Config file | `vercel.json` | `render.yaml` |

---

## Quick checklist after deploying

Open your live URL and test:

- [ ] Home page loads with the purple hero, seven CEFR level cards (A0 → C2) and six learning-path cards (Lessons, Phonics, Vocabulary, Grammar, Picture Reading, Book).
- [ ] `#/lessons` shows all 25 lessons; tapping a level chip (e.g. **C2 Proficient**) filters Lessons, Phonics, Vocabulary, Grammar, Picture Reading and the Book to that level.
- [ ] `#/phonics` shows 8 sound groups; opening one shows sound cards with IPA and 🔊 buttons.
- [ ] `#/grammar` shows 35 topics; opening one shows the rule, form table, “Go deeper”, common mistakes and 10 practice questions.
- [ ] `#/reading` shows picture-reading paragraphs with images; opening one shows the picture, paragraph audio and key words with meanings.
- [ ] `#/lessons/l01` opens the alphabet lesson and 🔊 buttons speak (Chrome/Edge).
- [ ] `#/vocab/basics` shows flashcards; marking a word known updates the top progress bar.
- [ ] Refresh the page — your progress is still saved (`localStorage` is per browser and per domain, so Vercel and Render each keep their own progress).
- [ ] On a phone, the ☰ menu opens the sidebar.
