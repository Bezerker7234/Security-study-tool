#!/usr/bin/env python3
"""Local study deck server with two-way Markdown synchronization and reset support.

Serves the Security+ SY0-701 Practice Test A interactive flashcard UI,
supports starting a fresh 90-question attempt for new users (or restoring the
original pre-assessment results), and synchronizes study progress directly with
``correct-questions.md`` and ``missed-questions.md`` using only the Python
standard library.
"""

from __future__ import annotations

import argparse
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
import re
import threading
import urllib.parse
import webbrowser

ROOT_DIR = Path(__file__).resolve().parent
APP_DIR = ROOT_DIR / "docs"
DATA_DIR = ROOT_DIR / "data"
BANK_PATH = APP_DIR / "question_bank.json"
SESSION_PATH = DATA_DIR / "session.json"
CORRECT_MD = ROOT_DIR / "correct-questions.md"
MISSED_MD = ROOT_DIR / "missed-questions.md"

DOMAINS = [
    "1. General Security Concepts",
    "2. Threats, Vulnerabilities, and Mitigations",
    "3. Security Architecture",
    "4. Security Operations",
    "5. Security Program Management and Oversight",
]

FILE_LOCK = threading.Lock()


def resolve_domain(objectives: list[str]) -> str:
    """Return the primary CompTIA Security+ domain for an item's objectives."""
    if not objectives:
        return "5. Security Program Management and Oversight"
    first = objectives[0]
    for dom in DOMAINS:
        if first.startswith(dom):
            return dom
    return "5. Security Program Management and Oversight"


def slugify(text: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")


def parse_missed_questions(text: str) -> tuple[list[dict], set[int]]:
    """Parse ``missed-questions.md`` into structured items and flagged item IDs."""
    pattern = re.compile(r"^## Item (\d+) \(of 90\)(.*)$", re.M)
    matches = list(pattern.finditer(text))
    items: list[dict] = []
    flagged_nums: set[int] = set()

    for idx, match in enumerate(matches):
        num = int(match.group(1))
        suffix = match.group(2).strip()
        is_flagged_copy = "Flagged from Correct" in suffix
        if is_flagged_copy:
            flagged_nums.add(num)

        start = match.end()
        end = matches[idx + 1].start() if idx + 1 < len(matches) else len(text)
        block = text[start:end].strip()
        block = re.sub(r"\n+---\s*$", "", block).strip()

        screenshot = None
        shot_m = re.search(r"^- \*\*Screenshot:\*\* \[[^\]]+\]\(([^)]+)\)", block, re.M)
        if shot_m:
            screenshot = shot_m.group(1).strip()

        lesson = ""
        lesson_m = re.search(r"^- \*\*Lesson:\*\* (.+)$", block, re.M)
        if lesson_m:
            lesson = lesson_m.group(1).strip()

        objectives: list[str] = []
        obj_single = re.search(r"^- \*\*Exam Objective:\*\* (.+)$", block, re.M)
        if obj_single:
            objectives.append(obj_single.group(1).strip())
        else:
            obj_multi = re.search(
                r"^- \*\*Exam Objectives:\*\*\n((?:  - .+\n?)+)", block, re.M
            )
            if obj_multi:
                for line in obj_multi.group(1).splitlines():
                    cleaned = line.strip()
                    if cleaned.startswith("- "):
                        objectives.append(cleaned[2:].strip())

        if not objectives and num == 1:
            objectives.append(
                "5. Security Program Management and Oversight — 5.5. Explain types and purposes of audits and assessments."
            )

        q_m = re.search(
            r"^- \*\*Question:\*\*\n(.*?)\n(?=- \*\*Options:\*\*)",
            block,
            re.M | re.S,
        )
        question = ""
        if q_m:
            question = "\n".join(
                line[2:] if line.startswith("  ") else line
                for line in q_m.group(1).splitlines()
            ).strip()

        opts_m = re.search(
            r"^- \*\*Options:\*\*\n(.*?)\n(?=- \*\*(?:Your|Correct) Answer:\*\*)",
            block,
            re.M | re.S,
        )
        options: list[dict] = []
        if opts_m:
            for line in opts_m.group(1).splitlines():
                opt_m = re.match(r"^\s*- \*\*([A-Z])\.\*\* (.+)$", line)
                if opt_m:
                    options.append(
                        {"letter": opt_m.group(1), "text": opt_m.group(2).strip()}
                    )

        user_ans = ""
        ua_m = re.search(r"^- \*\*Your Answer:\*\* (.+)$", block, re.M)
        if ua_m:
            user_ans = ua_m.group(1).strip()

        corr_ans = ""
        ca_m = re.search(r"^- \*\*Correct Answer:\*\* (.+)$", block, re.M)
        if ca_m:
            corr_ans = ca_m.group(1).strip()

        exp_m = re.search(r"^- \*\*Explanation:\*\*\n(.*)$", block, re.M | re.S)
        explanation = ""
        if exp_m:
            explanation = "\n".join(
                line[2:] if line.startswith("  ") else line
                for line in exp_m.group(1).splitlines()
            ).strip()

        if is_flagged_copy:
            continue

        items.append(
            {
                "num": num,
                "original_status": "missed",
                "original_user_answer": user_ans,
                "domain": resolve_domain(objectives),
                "lesson": lesson,
                "objectives": objectives,
                "question": question,
                "options": options,
                "correct_answer": corr_ans,
                "explanation": explanation,
                "screenshot": screenshot,
            }
        )

    return items, flagged_nums


def parse_correct_questions(text: str) -> list[dict]:
    """Parse ``correct-questions.md`` into structured items with checkbox state."""
    pattern = re.compile(r"^### Item (\d+) \(of 90\) — (.+)$", re.M)
    matches = list(pattern.finditer(text))
    items: list[dict] = []

    for idx, match in enumerate(matches):
        num = int(match.group(1))
        lesson = match.group(2).strip()
        start = match.end()
        end = matches[idx + 1].start() if idx + 1 < len(matches) else len(text)
        block = text[start:end].strip()
        block = re.sub(r"\n+---\s*\n+## \d+\..*$", "", block, flags=re.S).strip()

        flag_m = re.search(
            r"^- \[([ xX])\] Flag for study \(`missed-questions\.md`\)$", block, re.M
        )
        flagged = bool(flag_m and flag_m.group(1).lower() == "x")

        objectives: list[str] = []
        obj_single = re.search(r"^- \*\*Exam Objective:\*\* (.+)$", block, re.M)
        if obj_single:
            objectives.append(obj_single.group(1).strip())
        else:
            obj_multi = re.search(
                r"^- \*\*Exam Objectives:\*\*\n((?:  - .+\n?)+)", block, re.M
            )
            if obj_multi:
                for line in obj_multi.group(1).splitlines():
                    cleaned = line.strip()
                    if cleaned.startswith("- "):
                        objectives.append(cleaned[2:].strip())

        body_m = re.search(
            r"^- \*\*Exam Objectives?:\*\*.*?\n\n(.*?)\n\n(?=- \*\*[A-Z]\.\*\* )",
            block,
            re.M | re.S,
        )
        if not body_m:
            body_m = re.search(
                r"(?:  - .+\n)+\n(.*?)\n\n(?=- \*\*[A-Z]\.\*\* )",
                block,
                re.M | re.S,
            )
        question = body_m.group(1).strip() if body_m else ""

        opts_section_m = re.search(
            r"((?:^- \*\*[A-Z]\.\*\* .+\n?)+)", block, re.M
        )
        options: list[dict] = []
        if opts_section_m:
            for line in opts_section_m.group(1).splitlines():
                opt_m = re.match(r"^- \*\*([A-Z])\.\*\* (.+)$", line)
                if opt_m:
                    options.append(
                        {"letter": opt_m.group(1), "text": opt_m.group(2).strip()}
                    )

        ca_m = re.search(r"^\*\*Correct Answer:\*\* (.+)$", block, re.M)
        corr_ans = ca_m.group(1).strip() if ca_m else ""

        exp_m = re.search(
            r"^\*\*Explanation:\*\* (.*?)\n+</details>", block, re.M | re.S
        )
        explanation = exp_m.group(1).strip() if exp_m else ""

        items.append(
            {
                "num": num,
                "original_status": "correct",
                "original_user_answer": corr_ans,
                "original_flagged": flagged,
                "domain": resolve_domain(objectives),
                "lesson": lesson,
                "objectives": objectives,
                "question": question,
                "options": options,
                "correct_answer": corr_ans,
                "explanation": explanation,
                "screenshot": None,
            }
        )

    return items


def build_preassessment_session(bank: list[dict], flagged_nums: set[int] | None = None) -> dict:
    """Create a session representing the original Practice Test A results."""
    flagged_set = flagged_nums or set()
    states = {}
    for item in bank:
        num_key = str(item["num"])
        is_missed = item["original_status"] == "missed"
        is_flagged = (not is_missed) and (item["num"] in flagged_set)
        states[num_key] = {
            "status": item["original_status"],
            "user_answer": item.get("original_user_answer", ""),
            "flagged": is_flagged,
            "study_included": is_missed or is_flagged,
        }
    return {"mode": "preassessment", "items": states}


def build_fresh_session(bank: list[dict]) -> dict:
    """Create a blank 90-question session for a new user."""
    states = {}
    for item in bank:
        states[str(item["num"])] = {
            "status": "unanswered",
            "user_answer": "",
            "flagged": False,
            "study_included": False,
        }
    return {"mode": "fresh", "items": states}


def ensure_initialized_unlocked() -> tuple[list[dict], dict]:
    """Initialize ``data/question_bank.json`` and ``data/session.json`` if absent."""
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    if not BANK_PATH.exists():
        missed_text = MISSED_MD.read_text(encoding="utf-8") if MISSED_MD.exists() else ""
        correct_text = CORRECT_MD.read_text(encoding="utf-8") if CORRECT_MD.exists() else ""
        missed_items, flagged_in_missed = parse_missed_questions(missed_text)
        correct_items = parse_correct_questions(correct_text)
        flagged_in_correct = {it["num"] for it in correct_items if it.get("original_flagged")}
        bank = sorted(missed_items + correct_items, key=lambda x: x["num"])
        for it in bank:
            it.pop("original_flagged", None)
        BANK_PATH.write_text(json.dumps(bank, indent=2), encoding="utf-8")

        if not SESSION_PATH.exists():
            session = build_preassessment_session(
                bank, flagged_in_missed | flagged_in_correct
            )
            SESSION_PATH.write_text(json.dumps(session, indent=2), encoding="utf-8")
    else:
        bank = json.loads(BANK_PATH.read_text(encoding="utf-8"))

    if not SESSION_PATH.exists():
        session = build_preassessment_session(bank)
        SESSION_PATH.write_text(json.dumps(session, indent=2), encoding="utf-8")
    else:
        session = json.loads(SESSION_PATH.read_text(encoding="utf-8"))

    return bank, session


def write_markdown_from_session_unlocked(bank: list[dict], session: dict) -> None:
    """Regenerate ``missed-questions.md`` and ``correct-questions.md`` from state."""
    item_states = session["items"]
    study_entries = []
    correct_entries = []

    for item in bank:
        st = item_states[str(item["num"])]
        if st["study_included"]:
            study_entries.append((item, st))
        if st["status"] == "correct":
            correct_entries.append((item, st))

    # Build missed-questions.md
    missed_count = sum(1 for st in item_states.values() if st["status"] == "missed")
    mode_label = (
        "Pre-Assessment" if session.get("mode") == "preassessment" else "New Attempt"
    )
    m_lines = [
        "# Security+ Practice Test A — Study List (Missed & Flagged Questions)",
        "",
        "- **Course:** Security+ Deep Dive: Labs, Forensics & Compliance",
        f"- **Session:** {mode_label} (`{missed_count}` Missed, `{len(study_entries)}` Total in Study List out of `{len(bank)}` items)",
    ]

    if not study_entries:
        m_lines.extend(
            [
                "",
                "---",
                "",
                "*No questions are currently in your study list. Answer questions in the app or click **+ Add to Study List** on any card to populate this file.*",
            ]
        )
    else:
        for item, st in study_entries:
            suffix = (
                " *(Flagged from Correct)*"
                if st["status"] == "correct"
                else (" *(Flagged for Study)*" if st["status"] == "unanswered" else "")
            )
            m_lines.extend(["", "---", "", f"## Item {item['num']} (of 90){suffix}", ""])
            m_lines.append(f"- **Lesson:** {item['lesson']}")
            if len(item["objectives"]) == 1:
                m_lines.append(f"- **Exam Objective:** {item['objectives'][0]}")
            else:
                m_lines.append("- **Exam Objectives:**")
                for obj in item["objectives"]:
                    m_lines.append(f"  - {obj}")
            m_lines.append("- **Question:**")
            for q_line in item["question"].splitlines():
                m_lines.append(f"  {q_line}" if q_line else "")
            m_lines.append("- **Options:**")
            for opt in item["options"]:
                m_lines.append(f"  - **{opt['letter']}.** {opt['text']}")
            if st["status"] == "missed" and st.get("user_answer"):
                m_lines.append(f"- **Your Answer:** {st['user_answer']}")
            m_lines.append(f"- **Correct Answer:** {item['correct_answer']}")
            m_lines.append("- **Explanation:**")
            for e_line in item["explanation"].splitlines():
                m_lines.append(f"  {e_line}" if e_line else "")

    MISSED_MD.write_text("\n".join(m_lines) + "\n", encoding="utf-8")

    # Build correct-questions.md
    grouped = {dom: [] for dom in DOMAINS}
    for item, st in correct_entries:
        grouped[item["domain"]].append((item, st))

    c_lines = [
        "# Security+ Practice Test A — Correct Questions (Review Deck)",
        "",
        "- **Course:** Security+ Deep Dive: Labs, Forensics & Compliance",
        f"- **Test:** Practice Test A (`{len(correct_entries)}` Correct out of `{len(bank)}` total items; study list items are in [missed-questions.md](missed-questions.md))",
        "- **How to use this file:** Questions are grouped by **CompTIA Exam Domain** with answers hidden inside collapsible toggles so you can quiz yourself and flag any lucky guesses (`[x]`) to add to `missed-questions.md`.",
        "",
        "## Contents by Exam Domain",
        "",
    ]

    for dom in DOMAINS:
        dom_items = grouped[dom]
        anchor = slugify(dom)
        item_list = ", ".join(str(it["num"]) for it, _ in dom_items) or "none"
        c_lines.append(f"- [{dom}](#{anchor}) (**{len(dom_items)} items**: {item_list})")

    c_lines.append("")

    for dom in DOMAINS:
        dom_items = grouped[dom]
        c_lines.extend(["---", "", f"## {dom}", ""])
        if not dom_items:
            c_lines.extend(["*No items answered correctly in this domain yet.*", ""])
            continue
        for item, st in dom_items:
            box = "x" if st["study_included"] else " "
            c_lines.extend(
                [
                    f"### Item {item['num']} (of 90) — {item['lesson']}",
                    "",
                    f"- [{box}] Flag for study (`missed-questions.md`)",
                ]
            )
            if len(item["objectives"]) == 1:
                c_lines.append(f"- **Exam Objective:** {item['objectives'][0]}")
            else:
                c_lines.append("- **Exam Objectives:**")
                for obj in item["objectives"]:
                    c_lines.append(f"  - {obj}")
            c_lines.extend(["", item["question"], ""])
            for opt in item["options"]:
                c_lines.append(f"- **{opt['letter']}.** {opt['text']}")
            c_lines.extend(
                [
                    "",
                    "<details>",
                    "<summary>Show Correct Answer & Explanation</summary>",
                    "",
                    f"**Correct Answer:** {item['correct_answer']}",
                    "",
                    f"**Explanation:** {item['explanation']}",
                    "",
                    "</details>",
                    "",
                ]
            )

    CORRECT_MD.write_text("\n".join(c_lines), encoding="utf-8")


def build_deck_response(bank: list[dict], session: dict) -> dict:
    """Combine static bank metadata with active session states."""
    items_out = []
    item_states = session["items"]
    for item in bank:
        st = item_states[str(item["num"])]
        items_out.append(
            {
                "num": item["num"],
                "source": st["status"],
                "status": st["status"],
                "flagged": st["flagged"],
                "study_included": st["study_included"],
                "domain": item["domain"],
                "lesson": item["lesson"],
                "objectives": item["objectives"],
                "question": item["question"],
                "options": item["options"],
                "user_answer": st.get("user_answer", ""),
                "correct_answer": item["correct_answer"],
                "explanation": item["explanation"],
            }
        )

    missed = sum(1 for i in items_out if i["status"] == "missed")
    correct = sum(1 for i in items_out if i["status"] == "correct")
    unanswered = sum(1 for i in items_out if i["status"] == "unanswered")
    flagged = sum(1 for i in items_out if i["status"] == "correct" and i["study_included"])
    study_total = sum(1 for i in items_out if i["study_included"])

    return {
        "session_mode": session.get("mode", "preassessment"),
        "items": items_out,
        "domains": DOMAINS,
        "stats": {
            "total": len(items_out),
            "answered": missed + correct,
            "unanswered": unanswered,
            "missed": missed,
            "correct": correct,
            "flagged": flagged,
            "study_total": study_total,
        },
    }


def load_deck() -> dict:
    with FILE_LOCK:
        bank, session = ensure_initialized_unlocked()
    return build_deck_response(bank, session)


def toggle_study_flag(num: int) -> dict:
    """Toggle Study List inclusion for any item (1..90) and sync Markdown files."""
    with FILE_LOCK:
        bank, session = ensure_initialized_unlocked()
        key = str(num)
        if key not in session["items"]:
            raise ValueError(f"Item {num} does not exist")

        st = session["items"][key]
        new_study = not st["study_included"]
        st["study_included"] = new_study
        st["flagged"] = new_study if st["status"] != "missed" else False

        SESSION_PATH.write_text(json.dumps(session, indent=2), encoding="utf-8")
        write_markdown_from_session_unlocked(bank, session)
        deck = build_deck_response(bank, session)

    return {
        "ok": True,
        "num": num,
        "study_included": new_study,
        "flagged": st["flagged"],
        "stats": deck["stats"],
    }


def record_answer(num: int, letter: str) -> dict:
    """Record a user's answer in fresh mode, updating Correct/Missed & Study List."""
    letter = letter.upper().strip()
    with FILE_LOCK:
        bank, session = ensure_initialized_unlocked()
        item_map = {it["num"]: it for it in bank}
        if num not in item_map:
            raise ValueError(f"Item {num} does not exist")
        item = item_map[num]
        opt_map = {opt["letter"]: opt["text"] for opt in item["options"]}
        if letter not in opt_map:
            raise ValueError(f"Invalid option '{letter}' for Item {num}")

        correct_letter = item["correct_answer"].split(".")[0].strip()
        is_correct = letter == correct_letter
        st = session["items"][str(num)]
        st["status"] = "correct" if is_correct else "missed"
        st["user_answer"] = f"{letter}. {opt_map[letter]}"
        if is_correct:
            st["study_included"] = st["flagged"]
        else:
            st["flagged"] = False
            st["study_included"] = True

        SESSION_PATH.write_text(json.dumps(session, indent=2), encoding="utf-8")
        write_markdown_from_session_unlocked(bank, session)
        deck = build_deck_response(bank, session)

    return {
        "ok": True,
        "num": num,
        "status": st["status"],
        "study_included": st["study_included"],
        "user_answer": st["user_answer"],
        "stats": deck["stats"],
    }


def reset_session(target: str) -> dict:
    """Reset session to either ``fresh`` (90 unanswered) or ``preassessment``."""
    if target not in ("fresh", "preassessment"):
        raise ValueError("target must be 'fresh' or 'preassessment'")

    with FILE_LOCK:
        bank, _ = ensure_initialized_unlocked()
        if target == "fresh":
            session = build_fresh_session(bank)
        else:
            session = build_preassessment_session(bank)
        SESSION_PATH.write_text(json.dumps(session, indent=2), encoding="utf-8")
        write_markdown_from_session_unlocked(bank, session)
        deck = build_deck_response(bank, session)

    return {"ok": True, **deck}


class StudyDeckHandler(SimpleHTTPRequestHandler):
    """HTTP request handler serving the study app and sync API."""

    def do_GET(self) -> None:
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/deck":
            payload = json.dumps(load_deck()).encode("utf-8")
            self._send_json(HTTPStatus.OK, payload)
            return

        if parsed.path in ("/", "/index.html"):
            self._serve_static(APP_DIR / "index.html", "text/html; charset=utf-8")
            return

        if parsed.path == "/styles.css":
            self._serve_static(APP_DIR / "styles.css", "text/css; charset=utf-8")
            return

        if parsed.path == "/app.js":
            self._serve_static(
                APP_DIR / "app.js", "application/javascript; charset=utf-8"
            )
            return

        if parsed.path == "/question_bank.json":
            self._serve_static(BANK_PATH, "application/json; charset=utf-8")
            return

        self.send_error(HTTPStatus.NOT_FOUND, "Not found")

    def do_POST(self) -> None:
        parsed = urllib.parse.urlparse(self.path)
        try:
            length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(length)
            body = json.loads(raw.decode("utf-8")) if raw else {}

            if parsed.path == "/api/toggle-study":
                result = toggle_study_flag(int(body["num"]))
            elif parsed.path == "/api/record-answer":
                result = record_answer(int(body["num"]), str(body["letter"]))
            elif parsed.path == "/api/reset":
                result = reset_session(str(body.get("target", "fresh")))
            else:
                self.send_error(HTTPStatus.NOT_FOUND, "Endpoint not found")
                return

            self._send_json(HTTPStatus.OK, json.dumps(result).encode("utf-8"))
        except (KeyError, ValueError, json.JSONDecodeError) as exc:
            err = json.dumps({"ok": False, "error": str(exc)}).encode("utf-8")
            self._send_json(HTTPStatus.BAD_REQUEST, err)
        except Exception as exc:  # noqa: BLE001
            err = json.dumps({"ok": False, "error": str(exc)}).encode("utf-8")
            self._send_json(HTTPStatus.INTERNAL_SERVER_ERROR, err)

    def _serve_static(self, path: Path, content_type: str) -> None:
        if not path.is_file():
            self.send_error(HTTPStatus.NOT_FOUND, "File not found")
            return
        data = path.read_bytes()
        self.send_response(HTTPStatus.OK)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(data)

    def _send_json(self, status: HTTPStatus, payload: bytes) -> None:
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(payload)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(payload)

    def log_message(self, format: str, *args: object) -> None:
        return


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Run the Security+ Practice Test A interactive study deck server."
    )
    parser.add_argument("--host", default="127.0.0.1", help="Bind host (default: 127.0.0.1)")
    parser.add_argument("--port", type=int, default=8765, help="Bind port (default: 8765)")
    parser.add_argument(
        "--no-open",
        action="store_true",
        help="Do not automatically open the browser tab on startup",
    )
    args = parser.parse_args()

    server = ThreadingHTTPServer((args.host, args.port), StudyDeckHandler)
    url = f"http://{args.host}:{args.port}/"
    print(f"Security+ Study Deck running at {url}")
    if not args.no_open:
        threading.Timer(0.5, lambda: webbrowser.open(url)).start()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down server.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
