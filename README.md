# Security+ SY0-701 Study Deck & Triage App

An interactive, zero-dependency study web app for **CompTIA Security+ (SY0-701) Practice Test A** (`90` items: `33` missed + `57` correct) that runs **either locally with two-way Markdown file sync** (`python3 server.py`) or **directly on GitHub Pages** via `localStorage` persistence and `.md` export.

Designed to separate **true mastery** from **lucky guesses / intuition**: flip through the questions you answered correctly as flashcards, test yourself again, and flag uncertain items with a single click into your Study List.

## Preview

| Dark Mode — Domain Mastery & Triage | Inline SVG Diagrams & Explanations |
| :---: | :---: |
| ![Study Deck Dark Mode](docs/assets/preview-dark.png) | ![Inline SVG Traffic Diagram](docs/assets/preview-diagram.png) |

| Light Mode — Native Data Tables |
| :---: |
| ![Study Deck Light Mode](docs/assets/preview-light.png) |

## Features

- **Dual Execution Modes (Local Sync + Static Hosting):**
  - **Local Python Mode (`server.py`):** Uses Python's standard library (`http.server`, `re`, `json`, `threading`) to dynamically parse and synchronize `correct-questions.md` and `missed-questions.md` on disk whenever you flag items, submit answers in a fresh run, or reset progress.
  - **Static GitHub Pages Mode (`docs/`):** When `/api/deck` is unavailable, the frontend seamlessly falls back to `docs/question_bank.json` + `localStorage` persistence and enables an **Export .md** download button for your curated Study List.
- **CompTIA Security+ SY0-701 Domain Mastery Strip:**
  - Live breakdown across all 5 exam domains with click-to-filter progress bars:
    1. General Security Concepts
    2. Threats, Vulnerabilities, and Mitigations
    3. Security Architecture
    4. Security Operations
    5. Security Program Management and Oversight
- **Flashcard, Assessment & Self-Test Modes:**
  - **Correct (`57`):** Flip through correct items (filterable by `All`, `Unflagged Only`, or `Flagged Only`) to triage guesses.
  - **Incorrect (`33`):** Review only the questions missed on the assessment.
  - **Study List:** Focused deck of missed items plus any flagged correct items.
  - **All Items (`90`):** Searchable, shuffleable full deck with **+ Add to Study List** available on every card.
  - **Reset Data / New User Mode:** Start a blank 90-question attempt (`0/90`)—wrong answers automatically populate **Study List** and right answers populate **Correct**—or restore the original pre-assessment baseline anytime.
  - **Inline Figures & Tables:** Network diagrams and data tables render natively inside cards using inline SVG and HTML tables.

## Quick Start

### Option 1: Run Locally with Live Markdown Sync
Requires **Python 3.10+** (no `pip install` or external packages needed):

```bash
python3 server.py
```

Opens `http://127.0.0.1:8765/` automatically. Optional flags: `--port 9000`, `--no-open`.

### Option 2: Host Live on GitHub Pages
1. Push this repository to GitHub.
2. Go to **Settings → Pages → Build and deployment**.
3. Set **Source** to **Deploy from a branch**, select your branch (`main`), and choose **`/docs`** as the folder.
4. Share the published GitHub Pages URL directly on LinkedIn—visitors can take all 90 questions, triage guesses, toggle themes, and export their `study-list.md` right in the browser.

## Keyboard Shortcuts

| Key | Action |
| --- | --- |
| `Space` | Reveal / hide answer and explanation |
| `←` / `→` | Previous / next flashcard |
| `1` – `4` | Select option `A` – `D` (records answer in New Attempt mode) |
| `S` | Add / remove current item in Study List |
| `/` | Focus search bar |
| `?` | Show keyboard shortcuts |
| `Esc` | Close active modal |

## Project Structure

```text
.
├── server.py               # Zero-dependency HTTP server, Markdown parser & two-way sync API
├── docs/                   # Static web app & GitHub Pages deploy folder
│   ├── index.html          # Flashcard & triage UI shell
│   ├── styles.css          # Dark/light responsive theme, tables & domain progress bars
│   ├── app.js              # Interactive deck, localStorage fallback & Markdown exporter
│   ├── question_bank.json  # Anonymized 90-question SY0-701 Practice Test A bank
│   └── assets/             # UI preview screenshots for README
├── missed-questions.md     # Synced Study List (missed + flagged items)
├── correct-questions.md    # Correct items grouped by SY0-701 domain with study checkboxes
└── README.md
```
