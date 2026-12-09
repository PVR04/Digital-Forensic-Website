(function () {
  "use strict";

  const STORAGE_KEY = "df_cssf4021p_study_state_v1";
  const DATA = window.DF_DATA || { catalog: { units: [], pdfs: [], cheatSheet: [] }, questions: [] };
  const CATALOG = DATA.catalog;
  const ALL_QUESTIONS = DATA.questions || [];

  const state = {
    layout: "split", // "split" | "pdf" | "qa"
    pdfTab: "slides", // "slides" | "qbanks"
    selectedPdfId: "slide-u6",
    activeUnit: "all", // "all" | 1 | 2 | 6 | 7 | 8 | 9 | 10
    syncWithPdf: false,
    search: "",
    marks: "all",
    type: "all",
    source: "all",
    statusFilter: "all",
    quizMode: false,
    notesOpen: false,
    theme: "light",
    openCards: new Set(),
    mastery: {}, // id -> "review" | "mastered"
    bookmarks: {}, // id -> true
    localBlobUrl: null,
    localPdfName: null,
    activeCheatTab: (CATALOG.cheatSheet[0] && CATALOG.cheatSheet[0].id) || "formulas"
  };

  function loadSavedState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed.mastery) state.mastery = parsed.mastery;
      if (parsed.bookmarks) state.bookmarks = parsed.bookmarks;
      if (parsed.theme === "dark" || parsed.theme === "light") state.theme = parsed.theme;
      if (parsed.selectedPdfId) state.selectedPdfId = parsed.selectedPdfId;
      if (typeof parsed.syncWithPdf === "boolean") state.syncWithPdf = parsed.syncWithPdf;
    } catch (_) {
      // Ignore malformed storage
    }
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          mastery: state.mastery,
          bookmarks: state.bookmarks,
          theme: state.theme,
          selectedPdfId: state.selectedPdfId,
          syncWithPdf: state.syncWithPdf
        })
      );
    } catch (_) {
      // Ignore quota errors
    }
  }

  // DOM helpers
  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = $("themeBtn");
    if (btn) btn.textContent = state.theme === "dark" ? "Light Mode" : "Dark Mode";
  }

  function applyLayout() {
    const ws = $("workspace");
    ws.classList.remove("layout-split", "layout-pdf", "layout-qa");
    ws.classList.add(`layout-${state.layout}`);
    document.querySelectorAll("[data-layout]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.layout === state.layout);
    });
  }

  function renderUnitStrip() {
    const container = $("unitStrip");
    const counts = { all: ALL_QUESTIONS.length };
    ALL_QUESTIONS.forEach((q) => {
      counts[q.unit] = (counts[q.unit] || 0) + 1;
    });

    const pills = [
      `<button class="unit-pill ${state.activeUnit === "all" ? "active" : ""}" data-unit="all">All Units (${counts.all})</button>`
    ];
    CATALOG.units.forEach((u) => {
      const active = String(state.activeUnit) === String(u.unit);
      pills.push(
        `<button class="unit-pill ${active ? "active" : ""}" data-unit="${u.unit}" title="${escapeHtml(u.title)}">${escapeHtml(u.label)} · ${escapeHtml(u.title.split(" ")[0])} (${counts[u.unit] || 0})</button>`
      );
    });
    container.innerHTML = pills.join("");
  }

  function renderPdfControls() {
    const list = CATALOG.pdfs.filter((p) => p.category === state.pdfTab);
    const select = $("pdfSelect");
    select.innerHTML = list
      .map((p) => {
        const suffix = p.pages ? ` (${p.pages}p)` : "";
        return `<option value="${p.id}" ${p.id === state.selectedPdfId ? "selected" : ""}>${escapeHtml(p.title)}${suffix}</option>`;
      })
      .join("");

    if (!list.some((p) => p.id === state.selectedPdfId) && list.length) {
      state.selectedPdfId = list[0].id;
      select.value = state.selectedPdfId;
    }

    document.querySelectorAll("[data-pdftab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.pdftab === state.pdfTab);
    });

    const entry = CATALOG.pdfs.find((p) => p.id === state.selectedPdfId) || list[0];
    const frame = $("pdfFrame");
    const fallback = $("pdfFallback");
    const openLink = $("openPdfTab");
    const pageBadge = $("pdfPageBadge");

    if (entry && entry.file) {
      const encodedUrl = encodeURI("./" + entry.file);
      if (frame.getAttribute("data-src") !== encodedUrl) {
        frame.setAttribute("data-src", encodedUrl);
        frame.src = encodedUrl;
      }
      frame.style.display = "block";
      fallback.classList.remove("visible");
      openLink.href = encodedUrl;
      openLink.style.display = "inline-flex";
      pageBadge.textContent = `${entry.pages} pages`;
    } else if (state.localBlobUrl && entry && entry.unit === 2) {
      frame.src = state.localBlobUrl;
      frame.setAttribute("data-src", state.localBlobUrl);
      frame.style.display = "block";
      fallback.classList.remove("visible");
      openLink.href = state.localBlobUrl;
      openLink.style.display = "inline-flex";
      pageBadge.textContent = state.localPdfName || "Local PDF";
    } else {
      frame.style.display = "none";
      frame.removeAttribute("src");
      frame.removeAttribute("data-src");
      fallback.classList.add("visible");
      openLink.style.display = "none";
      pageBadge.textContent = "Notes + Local Loader";
      renderUnit2Fallback();
    }

    renderUnitNotes(entry ? entry.unit : 1);
  }

  function renderUnit2Fallback() {
    const u2 = CATALOG.units.find((u) => u.unit === 2);
    const box = $("pdfFallback");
    if (!u2) return;
    box.innerHTML = `
      <div class="pdf-fallback-card">
        <span class="badge badge-unit">Unit II · Computer &amp; File System Forensics</span>
        <h3 style="margin:10px 0 6px;">Unit II Lecture Slides PDF Not Present in Workspace</h3>
        <p style="color:var(--text-muted);margin-top:0;">
          Your folder includes the complete <strong>Unit II Question Bank with 50 Official Solutions</strong> (14 pages),
          but does not include a separate Unit II slide deck PDF. You can switch to the Unit II Question Bank PDF below or load your own Unit II slides PDF from disk.
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 16px;">
          <button class="btn btn-primary" id="switchToU2QbBtn">Open Unit II Q-Bank PDF (14p)</button>
          <label class="btn" style="cursor:pointer;">
            Load Local Unit II Slides PDF
            <input type="file" id="localPdfInput" accept="application/pdf" style="display:none;" />
          </label>
        </div>
        <h4 style="margin:8px 0 6px;color:var(--primary);">High-Yield Unit II Exam Summary</h4>
        <ul style="margin:0;padding-left:18px;">
          ${u2.notes.map((n) => `<li style="margin-bottom:5px;">${escapeHtml(n)}</li>`).join("")}
        </ul>
      </div>
    `;

    const swBtn = $("switchToU2QbBtn");
    if (swBtn) {
      swBtn.addEventListener("click", () => {
        state.pdfTab = "qbanks";
        state.selectedPdfId = "qb-u2";
        saveState();
        renderPdfControls();
      });
    }
    const localInput = $("localPdfInput");
    if (localInput) {
      localInput.addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        if (state.localBlobUrl) URL.revokeObjectURL(state.localBlobUrl);
        state.localBlobUrl = URL.createObjectURL(file);
        state.localPdfName = file.name;
        renderPdfControls();
      });
    }
  }

  function renderUnitNotes(unitNum) {
    const box = $("unitNotesBox");
    const btn = $("toggleNotesBtn");
    const u = CATALOG.units.find((item) => item.unit === unitNum);
    btn.classList.toggle("active-toggle", state.notesOpen);
    if (!state.notesOpen || !u) {
      box.classList.add("hidden");
      return;
    }
    box.classList.remove("hidden");
    box.innerHTML = `
      <h3>${escapeHtml(u.label)}: ${escapeHtml(u.title)} — High-Yield Revision Notes</h3>
      <ul>${u.notes.map((n) => `<li>${escapeHtml(n)}</li>`).join("")}</ul>
    `;
  }

  function getFilteredQuestions() {
    const q = state.search.trim().toLowerCase();
    return ALL_QUESTIONS.filter((item) => {
      if (state.activeUnit !== "all" && String(item.unit) !== String(state.activeUnit)) return false;
      if (state.marks !== "all" && String(item.marks) !== String(state.marks)) return false;
      if (state.type !== "all" && item.type.toLowerCase() !== state.type.toLowerCase()) return false;
      if (state.source !== "all" && item.source !== state.source) return false;

      const mStatus = state.mastery[item.id] || "unstudied";
      if (state.statusFilter === "bookmarked" && !state.bookmarks[item.id]) return false;
      if (
        state.statusFilter !== "all" &&
        state.statusFilter !== "bookmarked" &&
        mStatus !== state.statusFilter
      ) {
        return false;
      }

      if (q) {
        const haystack = (
          item.qNum +
          " " +
          item.unitLabel +
          " " +
          item.question +
          " " +
          item.solutionHtml +
          " " +
          item.examTip +
          " " +
          item.co
        ).toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }

  function updateMasteryMeter() {
    const total = ALL_QUESTIONS.length || 1;
    const masteredCount = ALL_QUESTIONS.filter((q) => state.mastery[q.id] === "mastered").length;
    const pct = Math.round((masteredCount / total) * 100);
    $("masteryText").textContent = `${masteredCount}/${ALL_QUESTIONS.length} Mastered (${pct}%)`;
    $("masteryBar").style.width = `${pct}%`;
  }

  function renderQuestions() {
    const list = getFilteredQuestions();
    const container = $("qaList");
    $("qaCountText").textContent = `Showing ${list.length} of ${ALL_QUESTIONS.length} questions`;

    if (!list.length) {
      container.innerHTML = `
        <div class="empty-state">
          <p style="font-weight:700;margin:0 0 6px;">No questions match your current filters.</p>
          <p style="margin:0 0 12px;">Try clearing the search query or switching unit/marks/status filters.</p>
          <button class="btn btn-primary" id="clearFiltersBtn">Reset Filters</button>
        </div>`;
      const rst = $("clearFiltersBtn");
      if (rst) rst.addEventListener("click", resetFilters);
      return;
    }

    container.innerHTML = list
      .map((item) => {
        const isOpen = state.openCards.has(item.id);
        const mStatus = state.mastery[item.id] || "unstudied";
        const isBookmarked = !!state.bookmarks[item.id];
        const sourceBadge =
          item.source === "official"
            ? `<span class="badge badge-official">Official PDF Solution</span>`
            : `<span class="badge badge-expert">90+ Expert Solution</span>`;

        const statusLabel =
          mStatus === "mastered" ? "Mastered" : mStatus === "review" ? "Needs Review" : "Mark Mastery";
        const statusCls =
          mStatus === "mastered" ? "state-mastered" : mStatus === "review" ? "state-review" : "";

        return `
          <article class="q-card ${isOpen ? "open" : ""} ${mStatus === "mastered" ? "status-mastered" : mStatus === "review" ? "status-review" : ""}" data-id="${item.id}">
            <div class="q-card-header">
              <div class="q-meta-row">
                <div class="q-badges">
                  <span class="badge badge-unit">${escapeHtml(item.unitLabel)}</span>
                  <span class="badge badge-qnum">${escapeHtml(item.qNum)}</span>
                  <span class="badge badge-marks">${item.marks} Marks</span>
                  <span class="badge badge-type">${escapeHtml(item.type)}</span>
                  <span class="badge badge-co">${escapeHtml(item.co)}</span>
                  ${sourceBadge}
                </div>
                <div class="q-actions">
                  <button class="icon-btn ${isBookmarked ? "bookmarked" : ""}" data-action="bookmark" title="Bookmark question">${isBookmarked ? "★ Saved" : "☆ Save"}</button>
                  <button class="icon-btn ${statusCls}" data-action="mastery" title="Cycle: Unstudied → Needs Review → Mastered">${statusLabel}</button>
                </div>
              </div>
              <div class="q-question-text" data-action="toggle">${escapeHtml(item.question)}</div>
            </div>
            <div class="q-toggle-row" data-action="toggle">
              <span>${isOpen ? "Hide Complete Solution" : state.quizMode ? "Reveal Answer (Self-Test)" : "View Complete Solution"}</span>
              <span>${isOpen ? "▲" : "▼"}</span>
            </div>
            <div class="q-solution">
              ${item.solutionHtml}
              <div class="exam-tip"><strong>90+ Examiner Tip:</strong> ${escapeHtml(item.examTip)}</div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function resetFilters() {
    state.activeUnit = "all";
    state.search = "";
    state.marks = "all";
    state.type = "all";
    state.source = "all";
    state.statusFilter = "all";
    $("searchInput").value = "";
    $("marksFilter").value = "all";
    $("typeFilter").value = "all";
    $("sourceFilter").value = "all";
    $("statusFilter").value = "all";
    renderUnitStrip();
    renderQuestions();
  }

  function syncPdfToUnit(unitNum) {
    if (unitNum === "all") return;
    const match = CATALOG.pdfs.find((p) => p.category === state.pdfTab && String(p.unit) === String(unitNum));
    if (match) {
      state.selectedPdfId = match.id;
    } else {
      const anySlide = CATALOG.pdfs.find((p) => p.category === "slides" && String(p.unit) === String(unitNum));
      if (anySlide) {
        state.pdfTab = "slides";
        state.selectedPdfId = anySlide.id;
      } else {
        state.pdfTab = "qbanks";
        state.selectedPdfId = "qb-u6-10";
      }
    }
    saveState();
    renderPdfControls();
  }

  function renderCheatSheetModal() {
    const tabsEl = $("cheatTabs");
    const bodyEl = $("cheatBody");
    tabsEl.innerHTML = CATALOG.cheatSheet
      .map(
        (t) =>
          `<button class="modal-tab ${t.id === state.activeCheatTab ? "active" : ""}" data-cheat="${t.id}">${escapeHtml(t.title)}</button>`
      )
      .join("");

    const active = CATALOG.cheatSheet.find((t) => t.id === state.activeCheatTab) || CATALOG.cheatSheet[0];
    bodyEl.innerHTML = active ? active.html : "";
  }

  function initResizer() {
    const resizer = $("resizer");
    const leftPane = $("paneLeft");
    const ws = $("workspace");
    if (!resizer || !leftPane) return;

    let dragging = false;
    resizer.addEventListener("mousedown", (e) => {
      dragging = true;
      resizer.classList.add("dragging");
      document.body.style.userSelect = "none";
      const frame = $("pdfFrame");
      if (frame) frame.style.pointerEvents = "none";
      e.preventDefault();
    });

    window.addEventListener("mousemove", (e) => {
      if (!dragging) return;
      const rect = ws.getBoundingClientRect();
      const pct = ((e.clientX - rect.left) / rect.width) * 100;
      const clamped = Math.max(25, Math.min(75, pct));
      leftPane.style.width = `${clamped}%`;
    });

    window.addEventListener("mouseup", () => {
      if (!dragging) return;
      dragging = false;
      resizer.classList.remove("dragging");
      document.body.style.userSelect = "";
      const frame = $("pdfFrame");
      if (frame) frame.style.pointerEvents = "";
    });
  }

  function bindEvents() {
    // Layout switcher
    document.querySelectorAll("[data-layout]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.layout = btn.dataset.layout;
        applyLayout();
      });
    });

    // Theme
    $("themeBtn").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
      saveState();
    });

    // Quiz Mode
    $("quizModeBtn").addEventListener("click", () => {
      state.quizMode = !state.quizMode;
      $("quizModeBtn").classList.toggle("active-toggle", state.quizMode);
      $("quizModeBtn").textContent = state.quizMode ? "Quiz Mode: ON" : "Quiz Mode";
      if (state.quizMode) {
        state.openCards.clear();
      }
      renderQuestions();
    });

    // Unit strip
    $("unitStrip").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-unit]");
      if (!btn) return;
      state.activeUnit = btn.dataset.unit;
      renderUnitStrip();
      if (state.syncWithPdf && state.activeUnit !== "all") {
        syncPdfToUnit(state.activeUnit);
      }
      renderQuestions();
    });

    // PDF tabs & select
    document.querySelectorAll("[data-pdftab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.pdfTab = btn.dataset.pdftab;
        const first = CATALOG.pdfs.find((p) => p.category === state.pdfTab);
        if (first) state.selectedPdfId = first.id;
        saveState();
        renderPdfControls();
      });
    });

    $("pdfSelect").addEventListener("change", (e) => {
      state.selectedPdfId = e.target.value;
      saveState();
      renderPdfControls();
      if (state.syncWithPdf) {
        const entry = CATALOG.pdfs.find((p) => p.id === state.selectedPdfId);
        if (entry && entry.unit) {
          state.activeUnit = String(entry.unit);
          renderUnitStrip();
          renderQuestions();
        }
      }
    });

    $("toggleNotesBtn").addEventListener("click", () => {
      state.notesOpen = !state.notesOpen;
      const entry = CATALOG.pdfs.find((p) => p.id === state.selectedPdfId);
      renderUnitNotes(entry ? entry.unit : 1);
    });

    // Sync checkbox
    const syncCb = $("syncPdfCheck");
    syncCb.checked = state.syncWithPdf;
    syncCb.addEventListener("change", () => {
      state.syncWithPdf = syncCb.checked;
      saveState();
      if (state.syncWithPdf && state.activeUnit !== "all") {
        syncPdfToUnit(state.activeUnit);
      }
    });

    // Search & Filters
    $("searchInput").addEventListener("input", (e) => {
      state.search = e.target.value;
      renderQuestions();
    });
    $("marksFilter").addEventListener("change", (e) => {
      state.marks = e.target.value;
      renderQuestions();
    });
    $("typeFilter").addEventListener("change", (e) => {
      state.type = e.target.value;
      renderQuestions();
    });
    $("sourceFilter").addEventListener("change", (e) => {
      state.source = e.target.value;
      renderQuestions();
    });
    $("statusFilter").addEventListener("change", (e) => {
      state.statusFilter = e.target.value;
      renderQuestions();
    });

    $("expandAllBtn").addEventListener("click", () => {
      getFilteredQuestions().forEach((q) => state.openCards.add(q.id));
      renderQuestions();
    });
    $("collapseAllBtn").addEventListener("click", () => {
      state.openCards.clear();
      renderQuestions();
    });

    // Card interactions (delegated)
    $("qaList").addEventListener("click", (e) => {
      const actionEl = e.target.closest("[data-action]");
      if (!actionEl) return;
      const card = actionEl.closest(".q-card");
      if (!card) return;
      const id = card.dataset.id;
      const action = actionEl.dataset.action;

      if (action === "toggle") {
        if (state.openCards.has(id)) state.openCards.delete(id);
        else state.openCards.add(id);
        renderQuestions();
      } else if (action === "bookmark") {
        if (state.bookmarks[id]) delete state.bookmarks[id];
        else state.bookmarks[id] = true;
        saveState();
        renderQuestions();
      } else if (action === "mastery") {
        const cur = state.mastery[id] || "unstudied";
        const next = cur === "unstudied" ? "review" : cur === "review" ? "mastered" : "unstudied";
        if (next === "unstudied") delete state.mastery[id];
        else state.mastery[id] = next;
        saveState();
        updateMasteryMeter();
        renderQuestions();
      }
    });

    // Cheat Sheet Modal
    const modal = $("cheatModal");
    $("cheatSheetBtn").addEventListener("click", () => {
      renderCheatSheetModal();
      modal.classList.add("open");
    });
    $("closeCheatModal").addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("open");
    });
    $("cheatTabs").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cheat]");
      if (!btn) return;
      state.activeCheatTab = btn.dataset.cheat;
      renderCheatSheetModal();
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") modal.classList.remove("open");
    });
  }

  function init() {
    loadSavedState();
    applyTheme();
    applyLayout();
    renderUnitStrip();
    renderPdfControls();
    updateMasteryMeter();
    // Default: expand first 2 filtered questions if not in quiz mode
    ALL_QUESTIONS.slice(0, 2).forEach((q) => state.openCards.add(q.id));
    renderQuestions();
    initResizer();
    bindEvents();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
