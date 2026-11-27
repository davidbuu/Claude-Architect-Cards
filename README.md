# Claude Architect Cards

A small study app for the [*Claude Certified Architect – Professional*](https://anthropic-partners.skilljar.com/path/claude-certified-architect-professional) prep course.

> **Not an official Anthropic app.** This is an independent study aid. It isn't made, endorsed or reviewed by Anthropic, and the questions aren't real exam questions.

It has three screens:

- **Quiz** – 100 multiple-choice questions (easy / medium / hard) with explanations. You can filter by module and difficulty. Practice mode shows feedback after each answer; exam mode is timed and shows results at the end. You can retry the questions you missed.
- **Concepts** – 39 expandable cards with the frameworks, tables and decision rules from each module.
- **Terms** – 98 glossary terms from all five modules, searchable and filterable.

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
| `docs/data/questions.js` | Questions: `id`, `module`, `topic`, `difficulty`, `question`, 4 `options`, `answer` (index 0–3), `explanation`, `source` |
| `docs/data/concepts.js` | Concept cards: `title`, `summary`, `body` (HTML) |
| `docs/data/terms.js` | Glossary, generated from the module glossaries in the course notes |

The raw course notes (`Claude Certified Architect RAW Data/`) are listed in `.gitignore`, so they stay on your machine and aren't published.
