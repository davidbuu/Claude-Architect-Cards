# Claude Architect Cards

A small study app for the [*Claude Certified Architect – Professional*](https://anthropic-partners.skilljar.com/path/claude-certified-architect-professional) prep course.

> **Not an official Anthropic app.** This is an independent study aid. It isn't made, endorsed or reviewed by Anthropic, and the questions aren't real exam questions.

It also has mock exams for a second certification, *Claude Certified Developer – Foundations* (CCDV-F).

It has three screens:

- **Practice** – a switch at the top picks the certification:
  - **Architect – Professional:** 100 multiple-choice questions (easy / medium / hard) and a generated 70-question mock exam, weighted by module, that draws a new set on every attempt.
  - **Developer – Foundations:** two full-length mock exams (A and B, 70 scenario questions each, some select-two, 120 minutes). They're weighted to the exam guide effective December 7, 2026, and share no questions.

  For either certification you can take a **mock exam** or build a **custom quiz** (filter by module or domain, difficulty for Architect, number of questions, only the ones you last got wrong). Practice mode explains each answer straight away; exam mode is timed and shows results at the end. Results give a score per module or domain, a review of every question and a retry of the ones you missed. An attempt in progress is saved, so you can leave and continue later.
- **Concepts** – Architect only: 39 expandable cards with the frameworks, tables and decision rules from each module.
- **Terms** – Architect only: 98 glossary terms from all five modules, searchable and filterable.

Progress is saved in your browser (localStorage) on each device. There is no backend and no build step.

## Run locally
Open `docs/index.html` in a browser. It works directly from the file system.

## Publish on GitHub Pages
1. Push the repo to GitHub.
2. Go to **Settings → Pages → Build and deployment**, set **Source: Deploy from a branch**, **Branch: `main`**, **Folder: `/docs`**, and save.
3. After a minute the site is live at `https://<your-user>.github.io/<repo-name>/`.

To turn on "Report a problem" links under questions, set `repoUrl` in `docs/js/config.js`.

## Editing content
| File | Contains |
|---|---|
| `docs/data/questions.js` | Architect questions: `id`, `module`, `topic`, `difficulty`, `question`, 4 `options`, `answer` (index 0–3), `explanation`, `source` |
| `docs/data/concepts.js` | Concept cards: `title`, `summary`, `body` (HTML) |
| `docs/data/terms.js` | Glossary, generated from the module glossaries in the course notes |
| `docs/data/exams.js` | Mock exams: one object per exam (`id`, `code`, `title`, `sub`, `minutes`, `domains`) with `questions`: `id`, `d` (domain), `n` (number of correct options), `q`, `o` (options, the first `n` are correct; the app shuffles them), `why`, `ref` |

The raw course notes (`Claude Certified Architect RAW Data/`) are listed in `.gitignore`, so they stay on your machine and aren't published.
