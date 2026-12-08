// Admin Dashboard Script
// Mobile-first Candidates List, Daily Improvement Tracker & Week Graph

import { QuizFirebase } from "./firebase.js?v=2.4";

// State
const AdminState = {
  allAttempts: [],
  serverAttempts: [],
  candidatesMap: new Map(), // candKey -> { key, name, attempts: [] }
  selectedCandidateKey: null,
  selectedAttempt: null,
  hasCloudData: false,
  deletedIds: new Set()
};

// DOM References
const DOM = {
  // Views
  viewCandidates: null,
  viewCandidateLogs: null,

  // Overview Metrics
  metricCandidates: null,
  metricTotal: null,
  metricCompleted: null,
  metricTerminated: null,

  // Candidates View
  candidatesCountText: null,
  candidatesList: null,
  emptyCandidatesState: null,
  btnRefresh: null,
  btnExportCsv: null,

  // Candidate Logs View
  btnBackToCandidates: null,
  logsHeaderCandName: null,
  btnOpenGraph: null,
  btnExportCandCsv: null,
  btnSummaryGraph: null,

  candSummaryName: null,
  candSummarySub: null,
  candStatTests: null,
  candStatAvg: null,
  candStatBest: null,
  candStatStrikes: null,

  candLogsCountText: null,
  candLogsList: null,
  emptyCandLogsState: null,

  // Graph Modal
  modalGraph: null,
  modalGraphTitle: null,
  modalGraphSub: null,
  modalGraphBody: null,
  btnCloseGraph: null,

  // Details Modal
  modalDetails: null,
  modalCandName: null,
  modalDetailsBody: null,
  btnCloseModal: null
};

function initDOM() {
  DOM.viewCandidates = document.getElementById("viewCandidates");
  DOM.viewCandidateLogs = document.getElementById("viewCandidateLogs");

  DOM.metricCandidates = document.getElementById("metricCandidates");
  DOM.metricTotal = document.getElementById("metricTotal");
  DOM.metricCompleted = document.getElementById("metricCompleted");
  DOM.metricTerminated = document.getElementById("metricTerminated");

  DOM.candidatesCountText = document.getElementById("candidatesCountText");
  DOM.candidatesList = document.getElementById("candidatesList");
  DOM.emptyCandidatesState = document.getElementById("emptyCandidatesState");
  DOM.btnRefresh = document.getElementById("btnRefresh");
  DOM.btnExportCsv = document.getElementById("btnExportCsv");

  DOM.btnBackToCandidates = document.getElementById("btnBackToCandidates");
  DOM.logsHeaderCandName = document.getElementById("logsHeaderCandName");
  DOM.btnOpenGraph = document.getElementById("btnOpenGraph");
  DOM.btnExportCandCsv = document.getElementById("btnExportCandCsv");
  DOM.btnSummaryGraph = document.getElementById("btnSummaryGraph");

  DOM.candSummaryName = document.getElementById("candSummaryName");
  DOM.candSummarySub = document.getElementById("candSummarySub");
  DOM.candStatTests = document.getElementById("candStatTests");
  DOM.candStatAvg = document.getElementById("candStatAvg");
  DOM.candStatBest = document.getElementById("candStatBest");
  DOM.candStatStrikes = document.getElementById("candStatStrikes");

  DOM.candLogsCountText = document.getElementById("candLogsCountText");
  DOM.candLogsList = document.getElementById("candLogsList");
  DOM.emptyCandLogsState = document.getElementById("emptyCandLogsState");

  DOM.modalGraph = document.getElementById("modalGraph");
  DOM.modalGraphTitle = document.getElementById("modalGraphTitle");
  DOM.modalGraphSub = document.getElementById("modalGraphSub");
  DOM.modalGraphBody = document.getElementById("modalGraphBody");
  DOM.btnCloseGraph = document.getElementById("btnCloseGraph");

  DOM.modalDetails = document.getElementById("modalDetails");
  DOM.modalCandName = document.getElementById("modalCandName");
  DOM.modalDetailsBody = document.getElementById("modalDetailsBody");
  DOM.btnCloseModal = document.getElementById("btnCloseModal");
}

function isPythonServerActive() {
  return window.location.port === "8000";
}

function getApiUrl(endpoint) {
  return endpoint;
}

function getTimestampMs(att) {
  if (!att) return 0;
  const ts = att.timestamp;
  if (ts && typeof ts.toDate === "function") return ts.toDate().getTime();
  const ms = new Date(ts || att.date || 0).getTime();
  return Number.isFinite(ms) ? ms : 0;
}

function mergeAttemptsList(primary, secondary) {
  const byId = new Map();
  const add = (att) => {
    if (!att || !att.id || String(att.id).startsWith("test-diag-") || AdminState.deletedIds.has(att.id)) return;
    if (!att.day && typeof att.date === "string" && att.date.startsWith("2026-12-")) {
      const parsedDay = parseInt(att.date.slice(8, 10), 10);
      if (parsedDay >= 1 && parsedDay <= 31) att.day = parsedDay;
    }
    if (!byId.has(att.id)) {
      byId.set(att.id, att);
    } else {
      const existing = byId.get(att.id);
      byId.set(att.id, { ...att, ...existing, day: existing.day ?? att.day });
    }
  };
  (primary || []).forEach(add);
  (secondary || []).forEach(add);
  return Array.from(byId.values()).sort((a, b) => getTimestampMs(b) - getTimestampMs(a));
}

// Data Fetching
async function fetchAttempts() {
  let cloudAttempts = null;

  // 1. Try Cloud Firestore (reads both hierarchical candidate logs and flat attempts)
  if (QuizFirebase && QuizFirebase.isReady) {
    try {
      cloudAttempts = await QuizFirebase.fetchAllAttempts();
    } catch (e) {
      console.warn("Firestore fetch error:", e);
      cloudAttempts = null;
    }
  }

  // 2. Try Local Python Server (only when served from port 8000)
  let serverAttempts = [];
  if (isPythonServerActive()) {
    try {
      const res = await fetch(getApiUrl("/api/attempts"));
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) serverAttempts = data;
      }
    } catch (e) {}
  }
  AdminState.serverAttempts = serverAttempts;

  // 3. Read localStorage fallback
  let localAttempts = [];
  try {
    const parsed = JSON.parse(localStorage.getItem("minimal_quiz_attempts")) || [];
    if (Array.isArray(parsed)) localAttempts = parsed;
  } catch (e) {}

  if (Array.isArray(cloudAttempts) && cloudAttempts.length > 0) {
    AdminState.hasCloudData = true;
    AdminState.allAttempts = mergeAttemptsList(cloudAttempts, serverAttempts);
  } else {
    AdminState.allAttempts = mergeAttemptsList(serverAttempts, localAttempts);
  }

  processData();
}

function setupRealtimeListener() {
  if (!QuizFirebase || !QuizFirebase.subscribeToAttempts) return;
  try {
    QuizFirebase.subscribeToAttempts((cloudAttempts) => {
      if (!Array.isArray(cloudAttempts)) return;

      if (cloudAttempts.length === 0 && !AdminState.hasCloudData && AdminState.allAttempts.length > 0) {
        return;
      }

      if (cloudAttempts.length > 0) {
        AdminState.hasCloudData = true;
      }

      AdminState.allAttempts = mergeAttemptsList(cloudAttempts, AdminState.serverAttempts);
      try {
        localStorage.setItem("minimal_quiz_attempts", JSON.stringify(AdminState.allAttempts));
      } catch (e) {}
      processData();
    });
  } catch (e) {}
}

function isAttemptTerminated(att) {
  if (att.forcedReason && String(att.forcedReason).trim().length > 0) return true;
  if (att.violations >= 3) return true;
  return false;
}

// Data Processing & Grouping
function processData() {
  const map = new Map();
  const getKey = (rawName) => (window.CandidateUtils && window.CandidateUtils.getCandidateKey)
    ? window.CandidateUtils.getCandidateKey(rawName)
    : (rawName || "Anonymous").trim().toLowerCase();

  AdminState.allAttempts.forEach(att => {
    const candKey = getKey(att.candidateName);
    if (!map.has(candKey)) {
      map.set(candKey, {
        key: candKey,
        name: "Anonymous",
        attempts: []
      });
    }
    map.get(candKey).attempts.push(att);
  });

  // Sort each candidate's attempts chronologically (earliest to newest) & pick clean display name
  map.forEach(cand => {
    cand.attempts.sort((a, b) => getTimestampMs(a) - getTimestampMs(b));
    cand.name = (window.CandidateUtils && window.CandidateUtils.pickCandidateDisplayName)
      ? window.CandidateUtils.pickCandidateDisplayName(cand.attempts)
      : (cand.attempts[0]?.candidateName || "Anonymous").trim();
  });

  AdminState.candidatesMap = map;

  updateGlobalMetrics();

  // If currently viewing a candidate, re-render their logs; otherwise render candidates list
  if (AdminState.selectedCandidateKey && map.has(AdminState.selectedCandidateKey)) {
    renderCandidateLogs(AdminState.selectedCandidateKey);
  } else {
    showCandidatesView();
  }
}

function updateGlobalMetrics() {
  const all = AdminState.allAttempts;
  const total = all.length;
  const candidatesCount = AdminState.candidatesMap.size;
  const terminated = all.filter(isAttemptTerminated).length;
  const completed = total - terminated;

  if (DOM.metricCandidates) DOM.metricCandidates.textContent = candidatesCount;
  if (DOM.metricTotal) DOM.metricTotal.textContent = total;
  if (DOM.metricCompleted) DOM.metricCompleted.textContent = completed;
  if (DOM.metricTerminated) DOM.metricTerminated.textContent = terminated;
}

// View Switching
function showCandidatesView() {
  AdminState.selectedCandidateKey = null;
  if (DOM.viewCandidates) DOM.viewCandidates.style.display = "flex";
  if (DOM.viewCandidateLogs) DOM.viewCandidateLogs.style.display = "none";
  renderCandidatesList();
}

function showCandidateLogsView(candKey) {
  AdminState.selectedCandidateKey = candKey;
  if (DOM.viewCandidates) DOM.viewCandidates.style.display = "none";
  if (DOM.viewCandidateLogs) DOM.viewCandidateLogs.style.display = "flex";
  renderCandidateLogs(candKey);
}

// View 1: Render Candidates List
function renderCandidatesList() {
  if (!DOM.candidatesList) return;
  DOM.candidatesList.innerHTML = "";

  const candidates = Array.from(AdminState.candidatesMap.values());

  if (DOM.candidatesCountText) {
    DOM.candidatesCountText.textContent = `${candidates.length} candidate${candidates.length === 1 ? '' : 's'}`;
  }

  if (!candidates.length) {
    if (DOM.emptyCandidatesState) DOM.emptyCandidatesState.style.display = "block";
    return;
  }

  if (DOM.emptyCandidatesState) DOM.emptyCandidatesState.style.display = "none";

  // Sort candidates by most recent test activity
  candidates.sort((a, b) => {
    const lastA = a.attempts[a.attempts.length - 1];
    const lastB = b.attempts[b.attempts.length - 1];
    const tA = new Date(lastA?.timestamp || lastA?.date).getTime() || 0;
    const tB = new Date(lastB?.timestamp || lastB?.date).getTime() || 0;
    return tB - tA;
  });

  candidates.forEach(cand => {
    const attempts = cand.attempts;
    const lastAttempt = attempts[attempts.length - 1];
    const testCount = attempts.length;
    const avgScore = Math.round(attempts.reduce((sum, att) => sum + (att.scorePercent || 0), 0) / testCount);

    const d = new Date(lastAttempt.timestamp || lastAttempt.date);
    const dateFormatted = isNaN(d) ? (lastAttempt.date || "") : d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    const latestDayStr = lastAttempt.day ? `Day ${lastAttempt.day}` : "Day -";

    const card = document.createElement("div");
    card.className = "candidate-card";
    card.innerHTML = `
      <div class="cand-card-left">
        <span class="cand-name-title">${escapeHtml(cand.name)}</span>
        <span class="cand-meta-sub">${testCount} test${testCount === 1 ? '' : 's'} &bull; Latest: ${latestDayStr} (${dateFormatted})</span>
      </div>
      <div class="cand-card-right">
        <span class="cand-badge-score">${avgScore}% avg</span>
        <ion-icon name="chevron-forward-outline" class="cand-chevron"></ion-icon>
      </div>
    `;

    card.addEventListener("click", () => {
      showCandidateLogsView(cand.key);
    });

    DOM.candidatesList.appendChild(card);
  });
}

// View 2: Render Candidate Logs with Improvement Tracking
function renderCandidateLogs(candKey) {
  const cand = AdminState.candidatesMap.get(candKey);
  if (!cand || !cand.attempts.length) {
    showCandidatesView();
    return;
  }

  const chronologicalAttempts = cand.attempts; // sorted earliest to latest
  const totalTests = chronologicalAttempts.length;

  // Header and Overview Banner
  if (DOM.logsHeaderCandName) DOM.logsHeaderCandName.textContent = cand.name;
  if (DOM.candSummaryName) DOM.candSummaryName.textContent = cand.name;
  if (DOM.candSummarySub) DOM.candSummarySub.textContent = `${totalTests} total test attempt${totalTests === 1 ? '' : 's'} recorded`;

  const avgPct = Math.round(chronologicalAttempts.reduce((s, a) => s + (a.scorePercent || 0), 0) / totalTests);
  const bestPct = Math.max(...chronologicalAttempts.map(a => a.scorePercent || 0));
  const totalStrikes = chronologicalAttempts.reduce((s, a) => s + (a.violations || 0), 0);

  if (DOM.candStatTests) DOM.candStatTests.textContent = totalTests;
  if (DOM.candStatAvg) DOM.candStatAvg.textContent = `${avgPct}%`;
  if (DOM.candStatBest) DOM.candStatBest.textContent = `${bestPct}%`;
  if (DOM.candStatStrikes) DOM.candStatStrikes.textContent = totalStrikes;

  if (DOM.candLogsCountText) {
    DOM.candLogsCountText.textContent = `${totalTests} record${totalTests === 1 ? '' : 's'}`;
  }

  if (!DOM.candLogsList) return;
  DOM.candLogsList.innerHTML = "";

  // Compute Improvement from previous non-terminated test in the same subject
  const improvementMap = new Map();
  const lastCompletedBySubject = new Map();

  for (let i = 0; i < totalTests; i++) {
    const current = chronologicalAttempts[i];
    if (isAttemptTerminated(current)) {
      improvementMap.set(current.id, {
        type: "down",
        text: "Terminated (excluded from graph)",
        icon: "ban-outline"
      });
      continue;
    }

    const subjKey = current.subjectId || current.subjectTitle || "general";
    const prev = lastCompletedBySubject.get(subjKey);

    if (!prev) {
      improvementMap.set(current.id, {
        type: "first",
        text: `First ${current.subjectTitle || subjKey} baseline`,
        icon: "radio-button-on-outline"
      });
    } else {
      const diff = (current.scorePercent || 0) - (prev.scorePercent || 0);
      const prevRef = prev.day ? `Day ${prev.day}` : "previous test";

      if (diff > 0) {
        improvementMap.set(current.id, {
          type: "up",
          text: `+${diff}% improvement from ${prevRef}`,
          icon: "trending-up-outline"
        });
      } else if (diff < 0) {
        improvementMap.set(current.id, {
          type: "down",
          text: `${diff}% drop from ${prevRef}`,
          icon: "trending-down-outline"
        });
      } else {
        improvementMap.set(current.id, {
          type: "same",
          text: `Same score (0%) as ${prevRef}`,
          icon: "remove-outline"
        });
      }
    }

    lastCompletedBySubject.set(subjKey, current);
  }

  // Display logs latest first (reverse of chronological)
  const displayAttempts = [...chronologicalAttempts].reverse();

  displayAttempts.forEach(att => {
    const isTerminated = isAttemptTerminated(att);
    const d = new Date(att.timestamp || att.date);
    const dateFormatted = isNaN(d) ? (att.date || "N/A") : d.toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });

    const statusPill = isTerminated
      ? `<span class="status-pill terminated" title="${escapeHtml(att.forcedReason || 'Focus violations')}"><ion-icon name="alert-circle-outline"></ion-icon> Terminated</span>`
      : `<span class="status-pill completed"><ion-icon name="checkmark-circle-outline"></ion-icon> Completed</span>`;

    const warningsClass = (att.violations >= 3) ? "high" : "";
    const warningsText = `${att.violations || 0} strike${(att.violations === 1) ? '' : 's'}`;

    const imp = improvementMap.get(att.id) || { type: "same", text: "Test recorded", icon: "remove-outline" };
    const improvementHtml = `<span class="log-improvement-tag ${imp.type}"><ion-icon name="${imp.icon}"></ion-icon> ${imp.text}</span>`;

    const card = document.createElement("div");
    card.className = "log-card";
    card.innerHTML = `
      <div class="log-card-top">
        <div class="log-cand-info">
          <div class="log-cand-name">${escapeHtml(att.subjectTitle || att.subjectId || 'General')}</div>
          <div class="log-cand-meta">Day ${att.day || '-'} &bull; ${dateFormatted}</div>
        </div>
        <div class="log-score-info">
          <div class="log-score-num">${att.score} / ${att.totalQuestions}</div>
          <div class="log-score-pct">${att.scorePercent}%</div>
        </div>
      </div>

      <div>
        ${improvementHtml}
      </div>

      <div class="log-card-bottom">
        <div class="log-status-pills">
          ${statusPill}
          <span class="warnings-pill ${warningsClass}">${warningsText}</span>
        </div>
        <div class="log-actions">
          <button class="btn-small-view btn-view-log" type="button" data-id="${att.id}">
            View
          </button>
          <button class="btn-small-del btn-delete-log" type="button" data-id="${att.id}" data-name="${escapeHtml(att.candidateName || '')}" aria-label="Delete log" title="Delete record">
            <ion-icon name="trash-outline"></ion-icon>
          </button>
        </div>
      </div>
    `;

    const viewBtn = card.querySelector(".btn-view-log");
    if (viewBtn) viewBtn.addEventListener("click", () => openDetailsModal(att));

    const delBtn = card.querySelector(".btn-delete-log");
    if (delBtn) delBtn.addEventListener("click", () => deleteAttempt(att));

    DOM.candLogsList.appendChild(card);
  });
}

// Render an individual subject's Week SVG Graph & Session List (completed tests only)
function buildSubjectGraphBlock(subjectTitle, completedAttempts) {
  const weekAttempts = completedAttempts.slice(-7);
  const avgWeek = Math.round(weekAttempts.reduce((s, a) => s + (a.scorePercent || 0), 0) / weekAttempts.length);
  const bestWeek = Math.max(...weekAttempts.map(a => a.scorePercent || 0));

  let trendText = "Baseline";
  if (weekAttempts.length >= 2) {
    const firstScore = weekAttempts[0].scorePercent || 0;
    const lastScore = weekAttempts[weekAttempts.length - 1].scorePercent || 0;
    const diff = lastScore - firstScore;
    if (diff > 0) trendText = `+${diff}%`;
    else if (diff < 0) trendText = `${diff}%`;
    else trendText = "0%";
  }

  // Generate SVG Line Chart
  const svgWidth = 340;
  const svgHeight = 170;
  const padLeft = 36;
  const padRight = 20;
  const padTop = 24;
  const padBottom = 30;

  const chartW = svgWidth - padLeft - padRight;
  const chartH = svgHeight - padTop - padBottom;

  const y100 = padTop;
  const y50 = padTop + chartH / 2;
  const y0 = padTop + chartH;

  const points = [];
  const count = weekAttempts.length;

  for (let i = 0; i < count; i++) {
    const att = weekAttempts[i];
    const pct = Math.min(100, Math.max(0, att.scorePercent || 0));
    const x = count === 1 ? (padLeft + chartW / 2) : (padLeft + (i / (count - 1)) * chartW);
    const y = y0 - (pct / 100) * chartH;
    const dayLabel = att.day ? `D${att.day}` : `T${i + 1}`;
    points.push({ x, y, pct, dayLabel });
  }

  let pathD = "";
  let areaD = "";
  if (points.length === 1) {
    pathD = `M ${points[0].x - 10} ${points[0].y} L ${points[0].x + 10} ${points[0].y}`;
  } else if (points.length > 1) {
    pathD = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      pathD += ` L ${points[i].x} ${points[i].y}`;
    }
    areaD = `${pathD} L ${points[points.length - 1].x} ${y0} L ${points[0].x} ${y0} Z`;
  }

  const circlesHtml = points.map(p => `
    <circle cx="${p.x}" cy="${p.y}" class="chart-point" />
    <text x="${p.x}" y="${Math.max(12, p.y - 8)}" class="chart-point-text">${p.pct}%</text>
    <text x="${p.x}" y="${y0 + 18}" class="chart-axis-label" text-anchor="middle">${p.dayLabel}</text>
  `).join("");

  const svgHtml = `
    <svg class="svg-chart" viewBox="0 0 ${svgWidth} ${svgHeight}">
      <line x1="${padLeft}" y1="${y100}" x2="${svgWidth - padRight}" y2="${y100}" class="chart-grid-line" />
      <text x="${padLeft - 6}" y="${y100 + 3}" class="chart-axis-label" text-anchor="end">100%</text>

      <line x1="${padLeft}" y1="${y50}" x2="${svgWidth - padRight}" y2="${y50}" class="chart-grid-line" />
      <text x="${padLeft - 6}" y="${y50 + 3}" class="chart-axis-label" text-anchor="end">50%</text>

      <line x1="${padLeft}" y1="${y0}" x2="${svgWidth - padRight}" y2="${y0}" class="chart-grid-line" />
      <text x="${padLeft - 6}" y="${y0 + 3}" class="chart-axis-label" text-anchor="end">0%</text>

      ${areaD ? `<path d="${areaD}" class="chart-area" />` : ''}
      ${pathD ? `<path d="${pathD}" class="chart-line" />` : ''}
      ${circlesHtml}
    </svg>
  `;

  const tableRowsHtml = [...weekAttempts].reverse().map(att => {
    const d = new Date(att.timestamp || att.date);
    const dateFormatted = isNaN(d) ? (att.date || "") : d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    return `
      <div class="graph-table-row">
        <div class="graph-table-left">
          <span class="graph-table-day">Day ${att.day || '-'}</span>
          <span class="graph-table-date">${dateFormatted} &bull; <span style="color: var(--green); font-weight: 500;">Completed</span></span>
        </div>
        <div class="graph-table-right">
          <span class="graph-table-score">${att.scorePercent}%</span>
          <span style="font-size: 0.7rem; color: var(--text-muted);">${att.score}/${att.totalQuestions}</span>
        </div>
      </div>
    `;
  }).join("");

  return `
    <div class="graph-subject-block">
      <div class="graph-subject-title-row">
        <span class="graph-subject-title">${escapeHtml(subjectTitle)}</span>
        <span class="graph-subject-count">${weekAttempts.length} completed test${weekAttempts.length === 1 ? '' : 's'}</span>
      </div>

      <div class="graph-stats-summary">
        <div class="graph-stat-box">
          <div class="val">${avgWeek}%</div>
          <div class="lbl">Avg</div>
        </div>
        <div class="graph-stat-box">
          <div class="val">${bestWeek}%</div>
          <div class="lbl">Best</div>
        </div>
        <div class="graph-stat-box">
          <div class="val" style="color: var(--blue);">${trendText}</div>
          <div class="lbl">Trend</div>
        </div>
      </div>

      <div class="svg-chart-container">
        ${svgHtml}
      </div>

      <div class="graph-table-list">
        ${tableRowsHtml}
      </div>
    </div>
  `;
}

// Week Performance Graph Modal (Per Subject, Excluding Terminated Tests)
function openWeekGraphModal(selectedSubject = "all") {
  const candKey = AdminState.selectedCandidateKey;
  if (!candKey) return;

  const cand = AdminState.candidatesMap.get(candKey);
  if (!cand || !cand.attempts.length) return;

  if (DOM.modalGraphTitle) DOM.modalGraphTitle.textContent = `${cand.name}'s subject graphs`;
  if (DOM.modalGraphSub) DOM.modalGraphSub.textContent = `Completed tests only (terminated excluded)`;

  // Filter out all terminated attempts
  const completedAttempts = cand.attempts.filter(att => !isAttemptTerminated(att));
  const excludedCount = cand.attempts.length - completedAttempts.length;

  if (!completedAttempts.length) {
    DOM.modalGraphBody.innerHTML = `
      <div class="empty-state" style="padding: 2.5rem 1rem;">
        No completed tests available to plot.${excludedCount ? ` (${excludedCount} terminated test${excludedCount === 1 ? '' : 's'} excluded.)` : ''}
      </div>
    `;
    if (DOM.modalGraph) DOM.modalGraph.classList.add("open");
    return;
  }

  // Group completed attempts by subject in canonical order
  const subjectOrder = ["math", "physics", "chemistry", "biology"];
  const subjectMap = new Map();

  completedAttempts.forEach(att => {
    const sid = att.subjectId || "general";
    const stitle = att.subjectTitle || sid;
    if (!subjectMap.has(sid)) {
      subjectMap.set(sid, { id: sid, title: stitle, attempts: [] });
    }
    subjectMap.get(sid).attempts.push(att);
  });

  const subjects = Array.from(subjectMap.values()).sort((a, b) => {
    const ia = subjectOrder.indexOf(a.id);
    const ib = subjectOrder.indexOf(b.id);
    if (ia !== -1 && ib !== -1) return ia - ib;
    if (ia !== -1) return -1;
    if (ib !== -1) return 1;
    return a.title.localeCompare(b.title);
  });

  const activeSubject = (selectedSubject !== "all" && subjectMap.has(selectedSubject)) ? selectedSubject : "all";

  const tabsHtml = `
    <div class="graph-subject-tabs">
      <button type="button" class="graph-subject-tab ${activeSubject === 'all' ? 'active' : ''}" data-subj="all">All subjects</button>
      ${subjects.map(s => `
        <button type="button" class="graph-subject-tab ${activeSubject === s.id ? 'active' : ''}" data-subj="${escapeHtml(s.id)}">${escapeHtml(s.title)}</button>
      `).join("")}
    </div>
  `;

  const noteHtml = excludedCount > 0
    ? `<div class="graph-excluded-note">${excludedCount} terminated test${excludedCount === 1 ? '' : 's'} excluded from subject graphs and averages.</div>`
    : "";

  const visibleSubjects = activeSubject === "all" ? subjects : subjects.filter(s => s.id === activeSubject);
  const blocksHtml = visibleSubjects.map(s => buildSubjectGraphBlock(s.title, s.attempts)).join("");

  DOM.modalGraphBody.innerHTML = `
    ${tabsHtml}
    ${noteHtml}
    ${blocksHtml}
  `;

  DOM.modalGraphBody.querySelectorAll(".graph-subject-tab").forEach(btn => {
    btn.addEventListener("click", () => openWeekGraphModal(btn.dataset.subj));
  });

  if (DOM.modalGraph) DOM.modalGraph.classList.add("open");
}

function closeWeekGraphModal() {
  if (DOM.modalGraph) DOM.modalGraph.classList.remove("open");
}

// Delete Attempt
async function deleteAttempt(attemptOrId, candName) {
  const attemptObj = (attemptOrId && typeof attemptOrId === "object") ? attemptOrId : null;
  const attemptId = attemptObj ? attemptObj.id : attemptOrId;

  if (!confirm(`Are you sure you want to delete this test attempt?`)) {
    return;
  }

  if (attemptId) {
    AdminState.deletedIds.add(attemptId);
  }

  // 1. Delete from Firestore (both hierarchical logs & flat attempts)
  if (QuizFirebase && attemptId) {
    try {
      const res = await QuizFirebase.deleteAttempt(attemptObj || attemptId);
      if (res && !res.ok && res.error) {
        const err = res.error;
        if (err && (err.code === "permission-denied" || String(err.message || err).includes("permission"))) {
          alert("Removed locally, but Firestore denied delete permission. Deploy the updated firestore.rules in Firebase Console to allow cloud deletion.");
        }
      }
    } catch (e) {
      console.warn("Firestore deleteAttempt error:", e);
    }
  }

  // 2. Delete from Python server (only when served from port 8000)
  if (isPythonServerActive()) {
    try {
      await fetch(getApiUrl("/api/attempts/delete"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: attemptId })
      });
    } catch (e) {}
  }

  // 3. Delete from localStorage & local state
  AdminState.serverAttempts = AdminState.serverAttempts.filter(a => a.id !== attemptId);
  AdminState.allAttempts = AdminState.allAttempts.filter(a => a.id !== attemptId);
  try {
    localStorage.setItem("minimal_quiz_attempts", JSON.stringify(AdminState.allAttempts));
  } catch (e) {}

  processData();
}

// Question Details Modal
function openDetailsModal(att) {
  AdminState.selectedAttempt = att;
  if (DOM.modalCandName) {
    DOM.modalCandName.textContent = `${att.candidateName} - ${att.subjectTitle} (Day ${att.day || '-'})`;
  }

  const isTerminated = isAttemptTerminated(att);
  const d = new Date(att.timestamp || att.date);
  const dateStr = isNaN(d) ? (att.date || "") : d.toLocaleString("en-US");

  let violationBoxHtml = "";
  if (isTerminated) {
    violationBoxHtml = `
      <div class="modal-alert-box">
        <ion-icon name="alert-circle-outline"></ion-icon>
        <div>
          <strong>Test Terminated:</strong> ${escapeHtml(att.forcedReason || "Exceeded maximum allowed focus warnings (3 strikes).")}
        </div>
      </div>
    `;
  }

  let questionsHtml = "";
  if (Array.isArray(att.answers) && att.answers.length) {
    questionsHtml = att.answers.map((ans, idx) => {
      let optsHtml = "";
      if (Array.isArray(ans.options)) {
        optsHtml = ans.options.map((opt, optIdx) => {
          let optClass = "modal-opt-line";
          let tag = "";
          if (optIdx === ans.chosenIndex && !ans.isCorrect) {
            optClass += " wrong";
            tag = " [Chosen]";
          } else if (optIdx === ans.correctIndex) {
            optClass += " correct";
            tag = optIdx === ans.chosenIndex ? " [Chosen - Correct]" : " [Correct]";
          }
          return `<div class="${optClass}"><span>${escapeHtml(opt)}</span> <em>${tag}</em></div>`;
        }).join("");
      }

      return `
        <div class="modal-q-card">
          <div class="modal-q-title">Q${idx + 1} - ${escapeHtml(ans.questionText || '')}</div>
          <div class="modal-opts">${optsHtml}</div>
          ${ans.explanation ? `<div class="modal-q-exp"><strong>Explanation:</strong> ${escapeHtml(ans.explanation)}</div>` : ''}
        </div>
      `;
    }).join("");
  } else {
    questionsHtml = `<p style="color: var(--text-muted); font-size: 0.85rem;">No question-level answer breakdown recorded for this attempt.</p>`;
  }

  if (!DOM.modalDetailsBody) return;
  DOM.modalDetailsBody.innerHTML = `
    ${violationBoxHtml}
    <div class="modal-detail-meta">
      <div class="meta-item">
        <label>Candidate</label>
        <span>${escapeHtml(att.candidateName || 'Anonymous')}</span>
      </div>
      <div class="meta-item">
        <label>Subject</label>
        <span>${escapeHtml(att.subjectTitle || att.subjectId)}</span>
      </div>
      <div class="meta-item">
        <label>Score</label>
        <span>${att.score} / ${att.totalQuestions} (${att.scorePercent}%)</span>
      </div>
      <div class="meta-item">
        <label>Time Taken</label>
        <span>${escapeHtml(att.timeTakenFormatted || '-')}</span>
      </div>
      <div class="meta-item">
        <label>Focus Warnings</label>
        <span>${att.violations || 0} of 3</span>
      </div>
      <div class="meta-item">
        <label>Date & Time</label>
        <span>${dateStr}</span>
      </div>
    </div>

    <div style="font-size: 0.85rem; font-weight: 600; margin-bottom: 0.65rem; color: var(--text-sub);">Question Breakdown</div>
    <div class="modal-q-list">
      ${questionsHtml}
    </div>
  `;

  if (DOM.modalDetails) DOM.modalDetails.classList.add("open");
}

function closeModal() {
  if (DOM.modalDetails) DOM.modalDetails.classList.remove("open");
}

// CSV Export
function exportAllCsv() {
  exportCsvData(AdminState.allAttempts, "quiz-all-logs");
}

function exportCandidateCsv() {
  const candKey = AdminState.selectedCandidateKey;
  if (!candKey) return;
  const cand = AdminState.candidatesMap.get(candKey);
  if (!cand || !cand.attempts.length) {
    alert("No records to export.");
    return;
  }
  exportCsvData(cand.attempts, `quiz-${cand.name.replace(/\s+/g, "_")}-logs`);
}

function exportCsvData(data, baseFilename) {
  if (!data || !data.length) {
    alert("No records to export.");
    return;
  }

  const headers = ["ID", "Candidate", "Subject", "Day", "Date", "Score", "Total", "Percent", "Duration", "Warnings", "Terminated", "Termination Reason"];
  const rows = data.map(a => [
    `"${a.id || ''}"`,
    `"${(a.candidateName || '').replace(/"/g, '""')}"`,
    `"${(a.subjectTitle || a.subjectId || '').replace(/"/g, '""')}"`,
    a.day || "",
    `"${a.timestamp || a.date || ''}"`,
    a.score,
    a.totalQuestions,
    `${a.scorePercent}%`,
    `"${a.timeTakenFormatted || ''}"`,
    a.violations || 0,
    isAttemptTerminated(a) ? "YES" : "NO",
    `"${(a.forcedReason || '').replace(/"/g, '""')}"`
  ]);

  const csv = [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${baseFilename}-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Backward-compat stubs
export function applyFilters() {}
export function renderTable() {}

// Event Listeners
function setupEvents() {
  if (DOM.btnRefresh) {
    DOM.btnRefresh.addEventListener("click", () => fetchAttempts());
  }

  if (DOM.btnExportCsv) {
    DOM.btnExportCsv.addEventListener("click", exportAllCsv);
  }

  if (DOM.btnBackToCandidates) {
    DOM.btnBackToCandidates.addEventListener("click", () => showCandidatesView());
  }

  if (DOM.btnOpenGraph) {
    DOM.btnOpenGraph.addEventListener("click", () => openWeekGraphModal("all"));
  }

  if (DOM.btnSummaryGraph) {
    DOM.btnSummaryGraph.addEventListener("click", () => openWeekGraphModal("all"));
  }

  if (DOM.btnExportCandCsv) {
    DOM.btnExportCandCsv.addEventListener("click", exportCandidateCsv);
  }

  if (DOM.btnCloseGraph) {
    DOM.btnCloseGraph.addEventListener("click", closeWeekGraphModal);
  }

  if (DOM.modalGraph) {
    DOM.modalGraph.addEventListener("click", (e) => {
      if (e.target === DOM.modalGraph) closeWeekGraphModal();
    });
  }

  if (DOM.btnCloseModal) {
    DOM.btnCloseModal.addEventListener("click", closeModal);
  }

  if (DOM.modalDetails) {
    DOM.modalDetails.addEventListener("click", (e) => {
      if (e.target === DOM.modalDetails) closeModal();
    });
  }
}

// Init
function initAdmin() {
  initDOM();
  setupEvents();
  fetchAttempts();
  setupRealtimeListener();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initAdmin);
} else {
  initAdmin();
}
