const STATIC_STORAGE_KEY = "secplus_static_session_v1";
const STATIC_DOMAINS = [
  "1. General Security Concepts",
  "2. Threats, Vulnerabilities, and Mitigations",
  "3. Security Architecture",
  "4. Security Operations",
  "5. Security Program Management and Oversight",
];

const state = {
  staticMode: false,
  bank: [],
  staticSession: null,
  sessionMode: "preassessment",
  items: [],
  domains: [],
  stats: {
    total: 90,
    answered: 90,
    unanswered: 0,
    missed: 33,
    correct: 57,
    flagged: 0,
    study_total: 33,
  },
  mode: "correct", // "correct" | "incorrect" | "study" | "all"
  triageFilter: "all", // "all" | "unflagged" | "flagged"
  allStatusFilter: "all", // "all" | "unanswered" | "missed" | "correct"
  domain: "all",
  search: "",
  shuffled: false,
  shuffleOrder: [],
  index: 0,
  revealed: false,
  selectedByNum: {}, // local retry choices keyed by item.num
  syncing: false,
};

function buildStaticSession(bank, targetMode) {
  const items = {};
  for (const item of bank) {
    if (targetMode === "fresh") {
      items[String(item.num)] = {
        status: "unanswered",
        user_answer: "",
        flagged: false,
        study_included: false,
      };
    } else {
      const isMissed = item.original_status === "missed";
      items[String(item.num)] = {
        status: item.original_status,
        user_answer: item.original_user_answer || "",
        flagged: false,
        study_included: isMissed,
      };
    }
  }
  return { mode: targetMode, items };
}

function saveStaticSession() {
  if (state.staticSession) {
    localStorage.setItem(STATIC_STORAGE_KEY, JSON.stringify(state.staticSession));
  }
}

function buildDeckFromStatic(bank, session) {
  const itemsOut = bank.map((item) => {
    const st = session.items[String(item.num)];
    return {
      num: item.num,
      source: st.status,
      status: st.status,
      flagged: st.flagged,
      study_included: st.study_included,
      domain: item.domain,
      lesson: item.lesson,
      objectives: item.objectives,
      question: item.question,
      options: item.options,
      user_answer: st.user_answer || "",
      correct_answer: item.correct_answer,
      explanation: item.explanation,
    };
  });

  const missed = itemsOut.filter((i) => i.status === "missed").length;
  const correct = itemsOut.filter((i) => i.status === "correct").length;
  const unanswered = itemsOut.filter((i) => i.status === "unanswered").length;
  const flagged = itemsOut.filter((i) => i.status === "correct" && i.study_included).length;
  const studyTotal = itemsOut.filter((i) => i.study_included).length;

  return {
    session_mode: session.mode || "preassessment",
    items: itemsOut,
    domains: STATIC_DOMAINS,
    stats: {
      total: itemsOut.length,
      answered: missed + correct,
      unanswered,
      missed,
      correct,
      flagged,
      study_total: studyTotal,
    },
  };
}

function exportStudyMarkdown() {
  const studyItems = state.items.filter((i) => i.study_included);
  const lines = [
    "# Security+ SY0-701 — Study List",
    "",
    `- **Items in Study List:** ${studyItems.length} of ${state.items.length}`,
  ];
  for (const it of studyItems) {
    lines.push("", "---", "", `## Item ${it.num} (of 90)`, "");
    lines.push(`- **Lesson:** ${it.lesson}`);
    lines.push(`- **Exam Objective:** ${it.objectives.join(" | ")}`);
    lines.push(`- **Question:** ${it.question}`);
    lines.push("- **Options:**");
    for (const opt of it.options) {
      lines.push(`  - **${opt.letter}.** ${opt.text}`);
    }
    lines.push(`- **Correct Answer:** ${it.correct_answer}`);
    lines.push(`- **Explanation:** ${it.explanation}`);
  }
  const blob = new Blob([lines.join("\n") + "\n"], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "study-list.md";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast(`Exported ${studyItems.length} study items to study-list.md`);
}

const el = (id) => document.getElementById(id);

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function renderOnPathDiagram() {
  return `
    <div class="diagram-wrap">
      <svg class="diagram-svg" viewBox="0 0 640 205" role="img" aria-label="On-path attack traffic redirection diagram">
        <defs>
          <marker id="arrow-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.65"></path>
          </marker>
          <marker id="arrow-alert" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#ef4444"></path>
          </marker>
        </defs>
        <rect x="20" y="130" width="164" height="48" rx="10" fill="var(--bg-elev)" stroke="var(--border)" stroke-width="1.5"/>
        <text x="102" y="159" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="600">Client Workstation</text>

        <rect x="238" y="18" width="164" height="48" rx="10" fill="var(--red-soft)" stroke="var(--red)" stroke-width="1.5"/>
        <text x="320" y="47" text-anchor="middle" fill="var(--red)" font-size="13" font-weight="700">Attacker System</text>

        <rect x="456" y="130" width="164" height="48" rx="10" fill="var(--bg-elev)" stroke="var(--border)" stroke-width="1.5"/>
        <text x="538" y="159" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="600">Legitimate Server</text>

        <line x1="184" y1="154" x2="452" y2="154" stroke="var(--text-muted)" stroke-width="1.75" stroke-dasharray="5 4" marker-end="url(#arrow-muted)"/>
        <text x="320" y="174" text-anchor="middle" fill="var(--text-muted)" font-size="12">Original connection</text>

        <line x1="138" y1="130" x2="250" y2="68" stroke="#ef4444" stroke-width="2" marker-end="url(#arrow-alert)"/>
        <text x="148" y="84" text-anchor="middle" fill="#ef4444" font-size="12" font-weight="600">Modified connection</text>

        <line x1="390" y1="68" x2="502" y2="130" stroke="#ef4444" stroke-width="2" marker-end="url(#arrow-alert)"/>
        <text x="492" y="84" text-anchor="middle" fill="#ef4444" font-size="12" font-weight="600">Intercepted / relayed</text>
      </svg>
    </div>
  `;
}

function renderFormattedQuestion(raw) {
  const lines = raw.split("\n");
  const mainParts = [];
  const tableLines = [];
  const quoteLines = [];

  for (const line of lines) {
    if (line.startsWith(">")) {
      quoteLines.push(line.replace(/^>\s?/, ""));
    } else if (line.trim().startsWith("|")) {
      tableLines.push(line.trim());
    } else if (line.trim()) {
      mainParts.push(line);
    }
  }

  const formatInline = (txt) =>
    escapeHtml(txt)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>");

  let html = mainParts.map((p) => `<p>${formatInline(p)}</p>`).join("");

  if (tableLines.length >= 2) {
    const parseRow = (row) =>
      row
        .replace(/^\|/, "")
        .replace(/\|$/, "")
        .split("|")
        .map((c) => c.trim());
    const headers = parseRow(tableLines[0]);
    const bodyRows = tableLines.slice(2).map(parseRow);
    html += `<div class="question-table-wrap"><table class="question-table"><thead><tr>${headers
      .map((h) => `<th>${formatInline(h)}</th>`)
      .join("")}</tr></thead><tbody>${bodyRows
      .map(
        (r) => `<tr>${r.map((c) => `<td>${formatInline(c)}</td>`).join("")}</tr>`
      )
      .join("")}</tbody></table></div>`;
  }

  if (quoteLines.length > 0) {
    const title = quoteLines[0];
    const rest = quoteLines.slice(1);
    const hasOnPath = rest.some((l) => l.includes("[DIAGRAM:on-path]"));
    if (hasOnPath) {
      html += `<div class="figure-box"><div>${formatInline(title)}</div>${renderOnPathDiagram()}</div>`;
    } else {
      const bullets = rest
        .map((b) => `<li>${formatInline(b.replace(/^- /, ""))}</li>`)
        .join("");
      html += `<div class="figure-box"><div>${formatInline(title)}</div>${
        bullets ? `<ul>${bullets}</ul>` : ""
      }</div>`;
    }
  }
  return html;
}

function showToast(msg) {
  const toast = el("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.add("hidden"), 2800);
}

function setActiveMode(mode) {
  state.mode = mode;
  state.index = 0;
  state.revealed = false;
  document.querySelectorAll(".tab").forEach((tab) => {
    const active = tab.dataset.mode === mode;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", active ? "true" : "false");
  });
}

function getFilteredItems() {
  let list = state.items.filter((item) => {
    if (state.mode === "correct") {
      if (item.status !== "correct") return false;
      if (state.triageFilter === "flagged" && !item.study_included) return false;
      if (state.triageFilter === "unflagged" && item.study_included) return false;
    } else if (state.mode === "incorrect") {
      if (item.status !== "missed") return false;
    } else if (state.mode === "study") {
      if (!item.study_included) return false;
    } else if (state.mode === "all") {
      if (state.allStatusFilter !== "all" && item.status !== state.allStatusFilter) {
        return false;
      }
    }

    if (state.domain !== "all" && item.domain !== state.domain) return false;

    if (state.search.trim()) {
      const q = state.search.trim().toLowerCase();
      const haystack = [
        `item ${item.num}`,
        item.lesson,
        item.domain,
        item.question,
        item.explanation,
        ...item.objectives,
        ...item.options.map((o) => o.text),
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  if (state.shuffled && state.shuffleOrder.length) {
    const pos = new Map(state.shuffleOrder.map((n, i) => [n, i]));
    list = [...list].sort((a, b) => (pos.get(a.num) ?? 0) - (pos.get(b.num) ?? 0));
  }
  return list;
}

function updateStatsUI() {
  const { missed, flagged, correct, unanswered, study_total, total } = state.stats;
  el("statMissed").textContent = missed;
  el("statFlagged").textContent = flagged;
  el("statCorrect").textContent = correct;
  el("statUnanswered").textContent = unanswered;
  el("pillUnanswered").classList.toggle("hidden", unanswered === 0);
  el("statStudy").textContent = study_total;
  el("countCorrect").textContent = correct;
  el("countIncorrect").textContent = missed;
  el("countStudy").textContent = study_total;
  el("countAll").textContent = total;

  const badge = el("sessionBadge");
  if (state.sessionMode === "fresh") {
    badge.textContent = "New Attempt";
    badge.classList.add("is-fresh");
  } else {
    badge.textContent = "Pre-Assessment";
    badge.classList.remove("is-fresh");
  }
}

function renderDomainStrip() {
  const container = el("domainStrip");
  container.innerHTML = "";
  for (const dom of state.domains) {
    const domItems = state.items.filter((i) => i.domain === dom);
    const missed = domItems.filter((i) => i.status === "missed").length;
    const flagged = domItems.filter((i) => i.status === "correct" && i.study_included).length;
    const unflagged = domItems.filter((i) => i.status === "correct" && !i.study_included).length;
    const unanswered = domItems.filter((i) => i.status === "unanswered").length;
    const total = domItems.length || 1;

    const btn = document.createElement("button");
    btn.className = `domain-card${state.domain === dom ? " active" : ""}`;
    const summaryText = unanswered > 0
      ? `${missed} missed · ${flagged > 0 ? `${flagged} flagged · ` : ""}${unflagged + flagged} correct · ${unanswered} left`
      : `${missed} missed · ${flagged} flagged · ${unflagged} correct`;

    btn.innerHTML = `
      <div class="domain-card-title">${escapeHtml(dom)}</div>
      <div class="domain-bar">
        <span class="seg-missed" style="width:${(missed / total) * 100}%"></span>
        <span class="seg-flagged" style="width:${(flagged / total) * 100}%"></span>
        <span class="seg-correct" style="width:${(unflagged / total) * 100}%"></span>
        <span class="seg-unanswered" style="width:${(unanswered / total) * 100}%"></span>
      </div>
      <div class="domain-counts">${summaryText}</div>
    `;
    btn.addEventListener("click", () => {
      state.domain = state.domain === dom ? "all" : dom;
      el("domainFilter").value = state.domain;
      state.index = 0;
      state.revealed = false;
      renderAll();
    });
    container.appendChild(btn);
  }
}

function renderCard() {
  const list = getFilteredItems();
  const card = el("card");
  const empty = el("emptyState");

  el("triageFilter").classList.toggle("hidden", state.mode !== "correct");
  el("allStatusFilter").classList.toggle("hidden", state.mode !== "all");

  if (list.length === 0) {
    card.classList.add("hidden");
    empty.classList.remove("hidden");
    if (state.mode !== "all" && state.stats.unanswered > 0) {
      if (state.mode === "correct") {
        el("emptyTitle").textContent = "No correct items recorded yet";
      } else if (state.mode === "incorrect") {
        el("emptyTitle").textContent = "No incorrect items recorded yet";
      } else {
        el("emptyTitle").textContent = "Your Study List is empty";
      }
      el("emptyDesc").textContent =
        "Switch to All Items to take the 90-question assessment—missed answers and flagged guesses will appear here automatically.";
      el("goAllItemsBtn").classList.remove("hidden");
    } else {
      el("emptyTitle").textContent = "No matching questions";
      el("emptyDesc").textContent =
        "Try clearing your search query or changing the active domain/filter.";
      el("goAllItemsBtn").classList.add("hidden");
    }
    return;
  }

  empty.classList.add("hidden");
  card.classList.remove("hidden");

  if (state.index >= list.length) state.index = list.length - 1;
  if (state.index < 0) state.index = 0;

  const item = list[state.index];
  const correctLetter = item.correct_answer.split(".")[0].trim();
  const selectedLetter =
    state.selectedByNum[item.num] ||
    (state.sessionMode === "fresh" && item.status !== "unanswered" && item.user_answer
      ? item.user_answer.split(".")[0].trim()
      : null);
  const showAnswer = state.revealed || Boolean(selectedLetter);

  el("itemBadge").textContent = `Item ${item.num} of 90`;
  el("domainChip").textContent = item.domain;
  el("lessonName").textContent = item.lesson;
  el("objectiveList").textContent = item.objectives.join(" · ");

  const statusBadge = el("statusBadge");
  if (item.status === "missed") {
    statusBadge.textContent = "Missed";
    statusBadge.className = "status-badge status-missed";
  } else if (item.status === "unanswered") {
    statusBadge.textContent = item.study_included ? "Flagged · Unanswered" : "Unanswered";
    statusBadge.className = item.study_included
      ? "status-badge status-flagged"
      : "status-badge status-unanswered";
  } else if (item.study_included) {
    statusBadge.textContent = "Flagged for Study";
    statusBadge.className = "status-badge status-flagged";
  } else {
    statusBadge.textContent = "Answered Correctly";
    statusBadge.className = "status-badge status-correct";
  }

  // Study List toggle is available on all tabs!
  const studyBtn = el("toggleStudyBtn");
  studyBtn.classList.remove("hidden");
  studyBtn.classList.toggle("flagged", item.study_included);
  el("toggleStudyIcon").textContent = item.study_included ? "✓" : "+";
  el("toggleStudyLabel").textContent = item.study_included
    ? "In Study List"
    : "Add to Study List";

  el("questionBody").innerHTML = renderFormattedQuestion(item.question);

  const optionsGrid = el("optionsGrid");
  optionsGrid.innerHTML = "";
  for (const opt of item.options) {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    if (showAnswer) {
      if (opt.letter === correctLetter) btn.classList.add("is-correct");
      else if (selectedLetter === opt.letter) btn.classList.add("is-wrong");
    }
    btn.innerHTML = `
      <span class="option-letter">${escapeHtml(opt.letter)}</span>
      <span>${escapeHtml(opt.text)}</span>
    `;
    btn.addEventListener("click", () => handleSelectOption(item, opt.letter));
    optionsGrid.appendChild(btn);
  }

  const feedback = el("retryFeedback");
  if (selectedLetter) {
    if (selectedLetter === correctLetter) {
      feedback.textContent = "Correct!";
      feedback.className = "retry-feedback good";
    } else {
      feedback.textContent = `You picked ${selectedLetter} — correct answer is ${correctLetter}.`;
      feedback.className = "retry-feedback bad";
    }
  } else {
    feedback.textContent = "";
    feedback.className = "retry-feedback";
  }

  el("revealBtn").innerHTML = showAnswer
    ? 'Hide Explanation <kbd>Space</kbd>'
    : 'Reveal Answer &amp; Explanation <kbd>Space</kbd>';

  const answerPanel = el("answerPanel");
  answerPanel.classList.toggle("hidden", !showAnswer);
  el("correctAnswerText").textContent = item.correct_answer;

  const prevWrap = el("prevAnswerWrap");
  if (item.status === "missed" && item.user_answer) {
    prevWrap.classList.remove("hidden");
    el("prevAnswerText").textContent = item.user_answer;
  } else {
    prevWrap.classList.add("hidden");
  }
  el("explanationText").textContent = item.explanation;

  el("cardCounter").textContent = `Card ${state.index + 1} of ${list.length}`;
  el("prevBtn").disabled = state.index === 0;
  el("nextBtn").disabled = state.index >= list.length - 1;

  const jump = el("jumpSelect");
  jump.innerHTML = list
    .map(
      (it, idx) =>
        `<option value="${idx}" ${idx === state.index ? "selected" : ""}>Item ${it.num}${
          it.study_included ? " ★" : ""
        }</option>`
    )
    .join("");
}

function renderAll() {
  updateStatsUI();
  renderDomainStrip();
  renderCard();
}

async function handleSelectOption(item, letter) {
  state.selectedByNum[item.num] = letter;
  state.revealed = true;

  if (state.sessionMode === "fresh" && item.status === "unanswered") {
    if (state.staticMode) {
      const optObj = item.options.find((o) => o.letter === letter);
      const correctLetter = item.correct_answer.split(".")[0].trim();
      const isCorrect = letter === correctLetter;
      const st = state.staticSession.items[String(item.num)];
      st.status = isCorrect ? "correct" : "missed";
      st.user_answer = optObj ? `${letter}. ${optObj.text}` : letter;
      if (isCorrect) {
        st.study_included = st.flagged;
      } else {
        st.flagged = false;
        st.study_included = true;
      }
      saveStaticSession();
      const deck = buildDeckFromStatic(state.bank, state.staticSession);
      state.items = deck.items;
      state.stats = deck.stats;
      renderAll();
      showToast(
        st.status === "missed"
          ? `Item ${item.num} marked Missed → added to Study List`
          : `Item ${item.num} recorded as Correct`
      );
      return;
    }

    try {
      const res = await fetch("./api/record-answer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ num: item.num, letter }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Save failed");

      item.status = data.status;
      item.source = data.status;
      item.study_included = data.study_included;
      item.user_answer = data.user_answer;
      state.stats = data.stats;
      renderAll();
      showToast(
        data.status === "missed"
          ? `Item ${item.num} marked Missed → added to Study List`
          : `Item ${item.num} recorded as Correct`
      );
      return;
    } catch (err) {
      showToast(`Save error: ${err.message}`);
    }
  }
  renderCard();
}

async function handleToggleStudy() {
  const list = getFilteredItems();
  const item = list[state.index];
  if (!item || state.syncing) return;

  if (state.staticMode) {
    const st = state.staticSession.items[String(item.num)];
    const newStudy = !st.study_included;
    st.study_included = newStudy;
    st.flagged = st.status !== "missed" ? newStudy : false;
    saveStaticSession();
    const deck = buildDeckFromStatic(state.bank, state.staticSession);
    state.items = deck.items;
    state.stats = deck.stats;
    renderAll();
    showToast(
      newStudy
        ? `Added Item ${item.num} to Study List`
        : `Removed Item ${item.num} from Study List`
    );
    return;
  }

  state.syncing = true;
  el("toggleStudyBtn").disabled = true;
  try {
    const res = await fetch("./api/toggle-study", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ num: item.num }),
    });
    const data = await res.json();
    if (!res.ok || !data.ok) throw new Error(data.error || "Sync failed");

    item.study_included = data.study_included;
    item.flagged = data.flagged;
    state.stats = data.stats;
    renderAll();
    showToast(
      data.study_included
        ? `Added Item ${item.num} to Study List`
        : `Removed Item ${item.num} from Study List`
    );
  } catch (err) {
    showToast(`Sync error: ${err.message}`);
  } finally {
    state.syncing = false;
    el("toggleStudyBtn").disabled = false;
  }
}

async function handleResetSession(target) {
  if (state.staticMode) {
    state.staticSession = buildStaticSession(state.bank, target);
    saveStaticSession();
    const deck = buildDeckFromStatic(state.bank, state.staticSession);
    state.sessionMode = deck.session_mode;
    state.items = deck.items;
    state.stats = deck.stats;
    state.selectedByNum = {};
    state.domain = "all";
    state.search = "";
    state.triageFilter = "all";
    state.allStatusFilter = "all";
    el("domainFilter").value = "all";
    el("searchInput").value = "";
    el("triageFilter").value = "all";
    el("allStatusFilter").value = "all";
    el("resetModal").classList.add("hidden");
    setActiveMode(target === "fresh" ? "all" : "correct");
    renderAll();
    showToast(
      target === "fresh"
        ? "Started fresh 90-question attempt!"
        : "Restored original pre-assessment results."
    );
    return;
  }

  try {
    const res = await fetch("./api/reset", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ target }),
    });
    const data = await res.json();
    if (!res.ok || !data.ok) throw new Error(data.error || "Reset failed");

    state.sessionMode = data.session_mode;
    state.items = data.items;
    state.stats = data.stats;
    state.selectedByNum = {};
    state.domain = "all";
    state.search = "";
    state.triageFilter = "all";
    state.allStatusFilter = "all";
    el("domainFilter").value = "all";
    el("searchInput").value = "";
    el("triageFilter").value = "all";
    el("allStatusFilter").value = "all";

    el("resetModal").classList.add("hidden");
    setActiveMode(target === "fresh" ? "all" : "correct");
    renderAll();
    showToast(
      target === "fresh"
        ? "Started fresh 90-question attempt!"
        : "Restored original pre-assessment results."
    );
  } catch (err) {
    showToast(`Reset error: ${err.message}`);
  }
}

function stepCard(delta) {
  const list = getFilteredItems();
  const next = state.index + delta;
  if (next >= 0 && next < list.length) {
    state.index = next;
    state.revealed = false;
    renderCard();
  }
}

function initTheme() {
  const saved = localStorage.getItem("secplus_theme") || "dark";
  document.documentElement.setAttribute("data-theme", saved);
  el("themeBtn").textContent = saved === "dark" ? "☀" : "☾";
}

function toggleTheme() {
  const cur = document.documentElement.getAttribute("data-theme");
  const next = cur === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("secplus_theme", next);
  el("themeBtn").textContent = next === "dark" ? "☀" : "☾";
}

async function loadInitialDeck() {
  try {
    const res = await fetch("./api/deck");
    const ctype = res.headers.get("content-type") || "";
    if (res.ok && ctype.includes("application/json")) {
      state.staticMode = false;
      return await res.json();
    }
  } catch (_) {
    // Fall back to static browser mode when no Python server is running
  }

  state.staticMode = true;
  const bankRes = await fetch("./question_bank.json");
  state.bank = await bankRes.json();

  let savedSession = null;
  try {
    const raw = localStorage.getItem(STATIC_STORAGE_KEY);
    if (raw) savedSession = JSON.parse(raw);
  } catch (_) {
    savedSession = null;
  }
  state.staticSession =
    savedSession && savedSession.items
      ? savedSession
      : buildStaticSession(state.bank, "preassessment");
  saveStaticSession();
  return buildDeckFromStatic(state.bank, state.staticSession);
}

async function bootstrap() {
  initTheme();
  const data = await loadInitialDeck();
  state.sessionMode = data.session_mode || "preassessment";
  state.items = data.items;
  state.domains = data.domains;
  state.stats = data.stats;

  if (state.staticMode) {
    el("exportBtn").classList.remove("hidden");
  }

  const domSelect = el("domainFilter");
  for (const dom of state.domains) {
    const opt = document.createElement("option");
    opt.value = dom;
    opt.textContent = dom;
    domSelect.appendChild(opt);
  }

  if (state.sessionMode === "fresh" && state.stats.correct === 0) {
    setActiveMode("all");
  }

  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      setActiveMode(tab.dataset.mode);
      renderAll();
    });
  });

  el("triageFilter").addEventListener("change", (e) => {
    state.triageFilter = e.target.value;
    state.index = 0;
    state.revealed = false;
    renderCard();
  });

  el("allStatusFilter").addEventListener("change", (e) => {
    state.allStatusFilter = e.target.value;
    state.index = 0;
    state.revealed = false;
    renderCard();
  });

  el("domainFilter").addEventListener("change", (e) => {
    state.domain = e.target.value;
    state.index = 0;
    state.revealed = false;
    renderAll();
  });

  el("searchInput").addEventListener("input", (e) => {
    state.search = e.target.value;
    state.index = 0;
    state.revealed = false;
    renderCard();
  });

  el("shuffleBtn").addEventListener("click", () => {
    state.shuffled = !state.shuffled;
    el("shuffleBtn").classList.toggle("active", state.shuffled);
    if (state.shuffled) {
      const nums = state.items.map((i) => i.num);
      for (let i = nums.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [nums[i], nums[j]] = [nums[j], nums[i]];
      }
      state.shuffleOrder = nums;
    }
    state.index = 0;
    state.revealed = false;
    renderCard();
  });

  el("resetQuizBtn").addEventListener("click", () => {
    state.selectedByNum = {};
    state.revealed = false;
    renderCard();
    showToast("Cleared local retry highlights");
  });

  el("clearFiltersBtn").addEventListener("click", () => {
    state.domain = "all";
    state.triageFilter = "all";
    state.allStatusFilter = "all";
    state.search = "";
    el("domainFilter").value = "all";
    el("triageFilter").value = "all";
    el("allStatusFilter").value = "all";
    el("searchInput").value = "";
    state.index = 0;
    renderAll();
  });

  el("goAllItemsBtn").addEventListener("click", () => {
    setActiveMode("all");
    renderAll();
  });

  el("revealBtn").addEventListener("click", () => {
    const list = getFilteredItems();
    const item = list[state.index];
    if (!item) return;
    if (state.selectedByNum[item.num] && state.revealed) {
      delete state.selectedByNum[item.num];
      state.revealed = false;
    } else {
      state.revealed = !state.revealed;
    }
    renderCard();
  });

  el("toggleStudyBtn").addEventListener("click", handleToggleStudy);
  el("prevBtn").addEventListener("click", () => stepCard(-1));
  el("nextBtn").addEventListener("click", () => stepCard(1));
  el("jumpSelect").addEventListener("change", (e) => {
    state.index = Number(e.target.value);
    state.revealed = false;
    renderCard();
  });

  el("exportBtn").addEventListener("click", exportStudyMarkdown);
  el("resetDataBtn").addEventListener("click", () => el("resetModal").classList.remove("hidden"));
  el("confirmFreshBtn").addEventListener("click", () => handleResetSession("fresh"));
  el("confirmRestoreBtn").addEventListener("click", () => handleResetSession("preassessment"));
  el("helpBtn").addEventListener("click", () => el("helpModal").classList.remove("hidden"));
  el("themeBtn").addEventListener("click", toggleTheme);

  document.querySelectorAll("[data-close]").forEach((node) => {
    node.addEventListener("click", () => el(node.dataset.close).classList.add("hidden"));
  });

  document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT") {
      if (e.key === "Escape") e.target.blur();
      return;
    }
    if (e.key === "Escape") {
      el("resetModal").classList.add("hidden");
      el("helpModal").classList.add("hidden");
      return;
    }
    if (e.key === "/") {
      e.preventDefault();
      el("searchInput").focus();
      return;
    }
    if (e.key === "?") {
      el("helpModal").classList.toggle("hidden");
      return;
    }
    if (e.key === "ArrowLeft") stepCard(-1);
    else if (e.key === "ArrowRight") stepCard(1);
    else if (e.key === " ") {
      e.preventDefault();
      el("revealBtn").click();
    } else if (e.key.toLowerCase() === "s") {
      handleToggleStudy();
    } else if (["1", "2", "3", "4"].includes(e.key)) {
      const idx = Number(e.key) - 1;
      const btns = el("optionsGrid").querySelectorAll(".option-btn");
      if (btns[idx]) btns[idx].click();
    }
  });

  renderAll();
}

bootstrap();
