# Claude Architect Cards – App Plan

A small static study app for the *Claude Certified Architect – Professional* prep course, hosted on **GitHub Pages**.
Source material: `Claude Certified Architect RAW Data/` (M1–M5 notes, ~240 KB Markdown).

## 1. Goals

- Practice exam-style multiple-choice questions, filterable by module and difficulty.
- Review the course's **concepts** (frameworks, tables, decision rules) as compact cards.
- Look up **terms** in one searchable glossary.
- No backend, no login, no build server. Push to GitHub and it's live.

## 2. Tech stack (recommendation)

| Choice | Why |
|---|---|
| Plain **HTML + CSS + vanilla JS** (ES modules), no build step | GitHub Pages serves it as-is; nothing to install; easy to maintain |
| Data as **JS files** (`window.QUESTIONS = [...]`) under `docs/data/` | Content is separate from code, and unlike `fetch()`ed JSON it also works when `index.html` is opened from disk |
| **Hash routing** (`#/quiz`, `#/concepts`, `#/terms`) | Works on GitHub Pages without 404 tricks |
| **localStorage** for progress | Per-device stats, a "wrong answers" pile and settings, with no backend |
| GitHub Action (optional) for deployment | Or simply Settings → Pages → "Deploy from branch: main / root" |

Alternative if you want components or TypeScript later: Vite + React, built to `dist/` by a GitHub Action. It's more setup for little gain at this size.

## 3. Folder structure

```
/
├─ docs/                  # the published site (GitHub Pages → /docs)
│  ├─ index.html          # shell: header, nav tabs, <main id="app">
│  ├─ css/style.css       # light/dark theme, mobile-first
│  ├─ js/
│  │  ├─ app.js           # router, tabs, theme toggle
│  │  ├─ quiz.js          # quiz screen (practice + exam)
│  │  ├─ concepts.js      # concepts screen
│  │  ├─ terms.js         # glossary screen
│  │  ├─ store.js         # localStorage (progress, settings, theme)
│  │  ├─ util.js          # helpers
│  │  └─ config.js        # repoUrl for report links, exam timing
│  └─ data/
│     ├─ questions.js     # 100 MCQs
│     ├─ concepts.js      # 39 concept cards
│     └─ terms.js         # 98 glossary terms (generated)
└─ Claude Certified Architect RAW Data/   # source notes – git-ignored, not published
```

## 4. Screens

### 4.1 Multiple choice (`#/quiz`)
- **Setup panel:** modules (M1–M5, multi-select), difficulty (easy / medium / hard / mixed), number of questions (10 / 20 / 50 / all), "only questions I got wrong".
- **Question card:** module and topic tag, difficulty badge, question, 4 options (**shuffled at runtime**), source reference.
- **After answering:** correct option highlighted green, chosen wrong option red, a 1–2 sentence explanation, and a link to the related concept or term.
- **Result screen:** score, breakdown per module and difficulty, "retry wrong ones".
- Keyboard: `1–4` / `A–D` to answer, `Enter` for next.

### 4.2 Concepts (`#/concepts`)
Cards grouped by module. Each card has a title, a one-line summary, and a compact body (bullets or a small table). Tapping a card expands it. Examples:
- M1: Four AI properties · Three platform layers · Seven primitives · Augmented LLM vs workflow vs agent · Four workflow sub-patterns · Five pattern factors · Reference architectures · Chunking and indexing · Context strategies · Model selection rule · Prompt caching mechanics · Claude Code shaping vs governing layers · Regulated-industry constraint matrix
- M2: Eval workflow (5 stages) · Grading ladder · Reliability controls and placement · Failure modes by architecture · Three feasibility verdicts · Five integration layers · A/B test components · Failure taxonomy
- M3: Four safety layers · Three control points and fail direction · Fairness injection points · Review-routing rule · Control register
- M4: Four discovery question categories · Translation table · Tradeoff frame (gain / give up / reversal cost) · Feedback loop · Documentation for three readers · Outcome document fields
- M5: Skills distribution mechanisms · Spend posture · Verification checklist · Symptom → cause runbook

About 35–40 cards, written by hand from the notes (not auto-extracted, because the tables need condensing).

### 4.3 Terms (`#/terms`)
- One alphabetical, searchable list merged from the 4 glossaries plus the "extra terms" sections (about 110 terms).
- Each entry: term, short definition, module tag(s), and "see also" links.
- Filters: module chips plus a search box (matches term and definition).
- Duplicate terms across modules (e.g. *Eval*, *Live state*, *BAA*) are merged into one entry with several module tags.
- Can be extracted semi-automatically: glossary lines follow `**Term** – definition`.

## 5. Data schemas

```jsonc
// questions.json
{ "id": "M1-01", "module": "M1", "topic": "Four properties",
  "difficulty": "easy|medium|hard", "question": "…",
  "options": ["…","…","…","…"], "answer": 1,       // index into options
  "explanation": "…", "source": "M1 / 02 How Claude Behaves" }

// concepts.json
{ "id": "m1-four-properties", "module": "M1", "title": "The four AI properties",
  "summary": "…", "body": "markdown-lite or HTML", "related": ["term-ids"] }

// terms.json
{ "id": "live-state", "term": "Live state", "modules": ["M1","M2"],
  "definition": "…", "seeAlso": ["retrieval","tool-use"] }
```

## 6. Question bank (done → `docs/data/questions.js`)

**100 questions**, 4 options each, one correct answer, an explanation, and a source note.

### How difficulty was rated (based on the course's own checkpoints)
The course checkpoints are mostly scenarios: "pick X **and** the deciding reason", "critique this diagram", "which is the load-bearing constraint". That sets the bar for *hard*.

| Level | Rule of thumb | Example |
|---|---|---|
| **Easy** | Recall of one fact or definition | "Which primitive has the job *Guarantee*?" |
| **Medium** | Apply one concept to a short scenario | "Receipts with varying layouts → which prompting technique?" |
| **Hard** | Multi-factor scenario with plausible distractors, often "right answer, wrong reason", or combining two concepts | "Law firm, privileged docs, GC wants own audit trail → which route and why?" |

### Distribution
| | Easy | Medium | Hard | Total |
|---|---|---|---|---|
| Count | 21 | 51 | 28 | **100** |

| Module | Questions | Share of source material |
|---|---|---|
| M1 Platform & Solution Design | 33 | largest module |
| M2 Enterprise Integration & Production | 26 | |
| M3 Responsible AI, Safety & Risk | 20 | |
| M4 Stakeholder Engagement & GTM | 13 | Partner Track content (not exam-tested) excluded |
| M5 Team Enablement | 8 | smallest module |

Correct answers are spread evenly (25 × A/B/C/D) so there's no position bias even without shuffling. The app shuffles anyway.

## 7. Milestones

**Version 1 (done)** – built with the default answers to the open questions:
1. Skeleton: router, three tabs, light/dark theme, mobile layout.
2. Quiz: module/difficulty/count filters, practice mode with instant feedback, timed exam mode (90 s per question), results with breakdown and review, retry missed.
3. Terms: 98 merged glossary terms, search, module filter, A–Z.
4. Concepts: 39 expandable cards, search, module filter.
5. Progress: localStorage stats per module, "only questions I last got wrong", reset.
6. Keyboard shortcuts (1–4 / A–D, Enter), optional "Report a problem" link (set `repoUrl`).

**Version 2 – one Practice tab for two certifications**
- The Quiz tab became **Practice** (`#/practice`; the old `#/quiz` link redirects). A switch picks the certification: *Architect – Professional* (existing 100 questions) or *Developer – Foundations* (CCDV-F, two full-length mock exams contributed as `docs/data/exams.js`, 70 questions each, no overlap).
- Each certification offers **mock exams** and a **custom quiz**. Architect gets a generated 70-question mock (a new draw each time, weighted by module: 23/18/14/9/6, 105 min). Developer has mock exams A and B (120 min, some select-two questions). The custom quiz keeps the old filters, with domains in place of modules for Developer.
- One engine (`docs/js/practice.js`) for both: timed exam or practice mode, select-n questions, question navigator with flags, score per module/domain (and difficulty), review of missed or all questions, "practise the missed" retry. Both banks are converted on load into one shape, so the data files keep their own formats.
- Progress per question is shared by the custom quiz and the mocks. Architect question IDs are unchanged, so saved progress and old settings carry over. One attempt is saved in localStorage (`Store.getAttempt/setAttempt`); "Save and exit" or a reload pauses the clock, switching tabs does not.
- Concepts and Terms still cover Architect only.

**Next candidates**
- Add the course's original checkpoint questions, tagged "from the course".
- Link terms inside question explanations to the glossary.
- Offline / installable (PWA).
- Spaced repetition instead of the simple wrong-answer pile.
- German translation, if wanted.
