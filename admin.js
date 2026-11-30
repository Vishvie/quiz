// Admin Dashboard Script
// Standalone module with Cloud Firestore integration & local fallback

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { 
  getFirestore, 
  collection, 
  doc, 
  deleteDoc, 
  getDocs, 
  query, 
  orderBy, 
  onSnapshot 
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAc2dNWEAwn0FVMwKw-sX3lX4myJm9RkL4",
  authDomain: "quiz-28585.firebaseapp.com",
  projectId: "quiz-28585",
  storageBucket: "quiz-28585.firebasestorage.app",
  messagingSenderId: "1061981298953",
  appId: "1:1061981298953:web:080981b3a67a67ca6933d8"
};

let db = null;
try {
  const app = initializeApp(firebaseConfig);
  db = getFirestore(app);
} catch (e) {
  console.warn("Firebase init error in admin dashboard:", e);
}

// State
const AdminState = {
  allAttempts: [],
  filteredAttempts: [],
  selectedAttempt: null,
  searchQuery: "",
  statusFilter: "all",
  subjectFilter: "all",
  dayFilter: "all"
};

// DOM References
const DOM = {
  metricTotal: null,
  metricCandidates: null,
  metricCompleted: null,
  metricTerminated: null,

  searchInput: null,
  filterStatus: null,
  filterSubject: null,
  filterDay: null,
  btnRefresh: null,
  btnExportCsv: null,

  logsList: null,
  logsCountText: null,
  emptyState: null,

  // Details Modal
  modalDetails: null,
  btnCloseModal: null,
  modalCandName: null,
  modalDetailsBody: null
};

function initDOM() {
  DOM.metricTotal = document.getElementById("metricTotal");
  DOM.metricCandidates = document.getElementById("metricCandidates");
  DOM.metricCompleted = document.getElementById("metricCompleted");
  DOM.metricTerminated = document.getElementById("metricTerminated");

  DOM.searchInput = document.getElementById("searchInput");
  DOM.filterStatus = document.getElementById("filterStatus");
  DOM.filterSubject = document.getElementById("filterSubject");
  DOM.filterDay = document.getElementById("filterDay");
  DOM.btnRefresh = document.getElementById("btnRefresh");
  DOM.btnExportCsv = document.getElementById("btnExportCsv");

  DOM.logsList = document.getElementById("logsList");
  DOM.logsCountText = document.getElementById("logsCountText");
  DOM.emptyState = document.getElementById("emptyState");

  // Details Modal
  DOM.modalDetails = document.getElementById("modalDetails");
  DOM.btnCloseModal = document.getElementById("btnCloseModal");
  DOM.modalCandName = document.getElementById("modalCandName");
  DOM.modalDetailsBody = document.getElementById("modalDetailsBody");
}

function getApiUrl(endpoint) {
  if (window.location.port !== "8000") {
    const host = (window.location.hostname && window.location.hostname !== "localhost") ? window.location.hostname : "127.0.0.1";
    return `http://${host}:8000${endpoint}`;
  }
  return endpoint;
}

// Data Fetching
async function fetchAttempts() {
  let attempts = [];

  // 1. Try Cloud Firestore
  if (db) {
    try {
      const q = query(collection(db, "attempts"), orderBy("timestamp", "desc"));
      const snap = await getDocs(q);
      snap.forEach(d => attempts.push(d.data()));
      if (attempts.length) {
        AdminState.allAttempts = attempts;
        applyFilters();
        return;
      }
    } catch (e) {
      console.warn("Firestore fetch error:", e);
    }
  }

  // 2. Try Local Python Server
  try {
    const res = await fetch(getApiUrl("/api/attempts"));
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data)) {
        AdminState.allAttempts = data;
        applyFilters();
        return;
      }
    }
  } catch (e) {}

  // 3. Fallback to localStorage
  try {
    const local = JSON.parse(localStorage.getItem("minimal_quiz_attempts")) || [];
    AdminState.allAttempts = local;
  } catch (e) {
    AdminState.allAttempts = [];
  }

  applyFilters();
}

function setupRealtimeListener() {
  if (!db) return;
  try {
    const q = query(collection(db, "attempts"), orderBy("timestamp", "desc"));
    onSnapshot(q, (snapshot) => {
      const attempts = [];
      snapshot.forEach(docSnap => {
        attempts.push(docSnap.data());
      });
      AdminState.allAttempts = attempts;
      applyFilters();
    }, (err) => {
      console.warn("Admin onSnapshot listener warning:", err);
    });
  } catch (e) {}
}

// Delete Specific Attempt
async function deleteAttempt(attemptId, candName) {
  if (!confirm(`Are you sure you want to permanently delete the test record for "${candName || attemptId}"?`)) {
    return;
  }

  // 1. Delete from Firestore
  if (db && attemptId) {
    try {
      await deleteDoc(doc(db, "attempts", attemptId));
    } catch (e) {
      console.warn("Firestore deleteDoc error:", e);
    }
  }

  // 2. Delete from Python server
  try {
    await fetch(getApiUrl("/api/attempts/delete"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: attemptId })
    });
  } catch (e) {}

  // 3. Delete from localStorage & local state
  AdminState.allAttempts = AdminState.allAttempts.filter(a => a.id !== attemptId);
  try {
    localStorage.setItem("minimal_quiz_attempts", JSON.stringify(AdminState.allAttempts));
  } catch (e) {}

  applyFilters();
}

// Filter and Metrics Computation
function applyFilters() {
  const queryText = AdminState.searchQuery.toLowerCase().trim();
  const status = AdminState.statusFilter;
  const subject = AdminState.subjectFilter;
  const day = AdminState.dayFilter;

  AdminState.filteredAttempts = AdminState.allAttempts.filter(att => {
    // Search
    if (queryText) {
      const matchName = (att.candidateName || "").toLowerCase().includes(queryText);
      const matchId = (att.id || "").toLowerCase().includes(queryText);
      const matchSub = (att.subjectTitle || "").toLowerCase().includes(queryText);
      if (!matchName && !matchId && !matchSub) return false;
    }

    // Status
    const isTerminated = isAttemptTerminated(att);
    if (status === "completed" && isTerminated) return false;
    if (status === "terminated" && !isTerminated) return false;

    // Subject
    if (subject !== "all" && att.subjectId !== subject) return false;

    // Day
    if (day !== "all" && String(att.day) !== String(day)) return false;

    return true;
  });

  if (DOM.logsCountText) {
    const count = AdminState.filteredAttempts.length;
    DOM.logsCountText.textContent = `${count} record${count === 1 ? '' : 's'}`;
  }

  updateMetrics();
  renderLogsList();
}

function isAttemptTerminated(att) {
  if (att.forcedReason && att.forcedReason.trim().length > 0) return true;
  if (att.violations >= 3) return true;
  return false;
}

function updateMetrics() {
  const all = AdminState.allAttempts;
  const total = all.length;
  const candidates = new Set(all.map(a => (a.candidateName || "").trim().toLowerCase()).filter(Boolean)).size;
  const terminated = all.filter(isAttemptTerminated).length;
  const completed = total - terminated;

  if (DOM.metricTotal) DOM.metricTotal.textContent = total;
  if (DOM.metricCandidates) DOM.metricCandidates.textContent = candidates;
  if (DOM.metricCompleted) DOM.metricCompleted.textContent = completed;
  if (DOM.metricTerminated) DOM.metricTerminated.textContent = terminated;
}

// Mobile Log Cards Rendering
function renderLogsList() {
  if (!DOM.logsList) {
    DOM.logsList = document.getElementById("logsList");
  }
  if (!DOM.logsList) return;

  DOM.logsList.innerHTML = "";

  if (!AdminState.filteredAttempts.length) {
    if (DOM.emptyState) DOM.emptyState.style.display = "block";
    return;
  }

  if (DOM.emptyState) DOM.emptyState.style.display = "none";

  AdminState.filteredAttempts.forEach(att => {
    const isTerminated = isAttemptTerminated(att);
    const d = new Date(att.timestamp);
    const dateFormatted = isNaN(d) ? (att.date || "N/A") : d.toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });

    const statusPill = isTerminated
      ? `<span class="status-pill terminated" title="${escapeHtml(att.forcedReason || 'Focus violations')}"><ion-icon name="alert-circle-outline"></ion-icon> Terminated</span>`
      : `<span class="status-pill completed"><ion-icon name="checkmark-circle-outline"></ion-icon> Completed</span>`;

    const warningsClass = (att.violations >= 3) ? "high" : "";
    const warningsText = `${att.violations || 0} strike${(att.violations === 1) ? '' : 's'}`;

    const card = document.createElement("div");
    card.className = "log-card";
    card.innerHTML = `
      <div class="log-card-top">
        <div class="log-cand-info">
          <div class="log-cand-name">${escapeHtml(att.candidateName || 'Anonymous')}</div>
          <div class="log-cand-meta">${escapeHtml(att.subjectTitle || att.subjectId || 'General')} &bull; Day ${att.day || '-'} &bull; ${dateFormatted}</div>
        </div>
        <div class="log-score-info">
          <div class="log-score-num">${att.score} / ${att.totalQuestions}</div>
          <div class="log-score-pct">${att.scorePercent}%</div>
        </div>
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
    if (delBtn) delBtn.addEventListener("click", () => deleteAttempt(att.id, att.candidateName));

    DOM.logsList.appendChild(card);
  });
}

// Backward-compatible fallback for renderTable
function renderTable() {
  renderLogsList();
}

// Log Details Modal
function openDetailsModal(att) {
  AdminState.selectedAttempt = att;
  DOM.modalCandName.textContent = `${att.candidateName} - ${att.subjectTitle} (Day ${att.day || '-'})`;

  const isTerminated = isAttemptTerminated(att);
  const d = new Date(att.timestamp);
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

  DOM.modalDetails.classList.add("open");
}

function closeModal() {
  DOM.modalDetails.classList.remove("open");
}

// CSV Export
function exportFilteredCsv() {
  const data = AdminState.filteredAttempts;
  if (!data.length) {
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
  a.download = `quiz-logs-${new Date().toISOString().slice(0, 10)}.csv`;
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

// Event Listeners
function setupEvents() {
  if (DOM.searchInput) {
    DOM.searchInput.addEventListener("input", (e) => {
      AdminState.searchQuery = e.target.value;
      applyFilters();
    });
  }

  if (DOM.filterStatus) {
    DOM.filterStatus.addEventListener("change", (e) => {
      AdminState.statusFilter = e.target.value;
      applyFilters();
    });
  }

  if (DOM.filterSubject) {
    DOM.filterSubject.addEventListener("change", (e) => {
      AdminState.subjectFilter = e.target.value;
      applyFilters();
    });
  }

  if (DOM.filterDay) {
    DOM.filterDay.addEventListener("change", (e) => {
      AdminState.dayFilter = e.target.value;
      applyFilters();
    });
  }

  if (DOM.btnRefresh) {
    DOM.btnRefresh.addEventListener("click", () => {
      fetchAttempts();
    });
  }

  if (DOM.btnExportCsv) {
    DOM.btnExportCsv.addEventListener("click", exportFilteredCsv);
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
