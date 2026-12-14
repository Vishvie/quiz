/**
 * Quiz Engine — Pure Minimalist White Edition
 * 4 Subjects: Mathematics, Physics, Chemistry, Biology (25 Questions each)
 * Full-screen navigation for Subjects, Quiz, Results, History, Leaderboard & Review.
 */

// Sound synthesis for right/wrong feedback
class SoundFX {
  constructor() {
    this.ctx = null;
  }
  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }
  playCorrect() {
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(587.33, now);
      osc.frequency.exponentialRampToValueAtTime(880.00, now + 0.12);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.28);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.28);
    } catch(e) {}
  }
  playWrong() {
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.exponentialRampToValueAtTime(160, now + 0.2);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.22);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.22);
    } catch(e) {}
  }
  playAlarm() {
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(650, now);
      osc.frequency.setValueAtTime(450, now + 0.1);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    } catch(e) {}
  }
}

const sfx = new SoundFX();

// State
const AppState = {
  candidateName: "",
  currentSubject: null,
  questions: [],
  currentQIndex: 0,
  score: 0,
  violations: 0,
  maxViolations: 3,
  timerSeconds: 0,
  timerInterval: null,
  isExamActive: false,
  proctorLocked: false,
  userAnswers: [],
  currentAttemptData: null,
  currentScreen: "subjects",
  previousScreen: "subjects",
  reviewReturnScreen: "subjects",
  selectedDay: 1,
  isFinishing: false,
  hasFinished: false
};

function isPythonServerActive() {
  return window.location.port === "8000";
}

function getApiUrl(endpoint) {
  return endpoint;
}

// Reset previous test records as requested
try {
  if (localStorage.getItem("quiz_local_reset_v2") !== "done") {
    localStorage.removeItem("minimal_quiz_attempts");
    localStorage.removeItem("minimal_quiz_last_user");
    localStorage.setItem("quiz_local_reset_v2", "done");
  }
} catch(e) {}

// Storage with Cloud Firestore Synchronization & Offline Fallback
const Storage = {
  ATTEMPTS_KEY: "minimal_quiz_attempts",
  PENDING_SYNC_KEY: "quiz_pending_firestore_sync",
  LAST_USER_KEY: "minimal_quiz_last_user",
  cachedAttempts: [],
  serverAttempts: [],
  isSubscribed: false,
  hasCloudSnapshot: false,

  mergeAttempts(primaryList, secondaryList) {
    const byId = new Map();
    const add = (item) => {
      if (!item || !item.id) return;
      if (!byId.has(item.id)) {
        byId.set(item.id, item);
      } else {
        // Keep whichever object has more complete fields (e.g., preserves `day` if cloud used legacy fallback)
        const existing = byId.get(item.id);
        byId.set(item.id, { ...item, ...existing, day: existing.day ?? item.day });
      }
    };
    (primaryList || []).forEach(add);
    (secondaryList || []).forEach(add);

    return Array.from(byId.values()).sort((a, b) => {
      const tA = new Date(a.timestamp || a.date || 0).getTime() || 0;
      const tB = new Date(b.timestamp || b.date || 0).getTime() || 0;
      return tB - tA;
    });
  },

  getPendingSync() {
    try {
      return JSON.parse(localStorage.getItem(this.PENDING_SYNC_KEY)) || [];
    } catch(e) {
      return [];
    }
  },

  setPendingSync(list) {
    try {
      localStorage.setItem(this.PENDING_SYNC_KEY, JSON.stringify(list || []));
    } catch(e) {}
  },

  addPendingSync(attempt) {
    if (!attempt || !attempt.id) return;
    const pending = this.getPendingSync().filter(a => a && a.id !== attempt.id);
    pending.unshift(attempt);
    this.setPendingSync(pending);
  },

  removePendingSync(attemptId) {
    if (!attemptId) return;
    const pending = this.getPendingSync().filter(a => a && a.id !== attemptId);
    this.setPendingSync(pending);
  },

  async flushPendingSync() {
    if (!window.QuizFirebase || !window.QuizFirebase.isReady) return;
    const pending = this.getPendingSync();
    if (!pending.length) return;

    const remaining = [];
    for (const att of pending) {
      try {
        const res = await window.QuizFirebase.saveAttempt(att);
        if (!res || !res.ok) {
          remaining.push(att);
        }
      } catch(e) {
        remaining.push(att);
      }
    }
    this.setPendingSync(remaining);
  },

  async syncWithServer() {
    // Flush any queued attempts first if Firebase is ready
    await this.flushPendingSync();

    let cloudAttempts = null;
    // 1. Try Cloud Firestore first
    if (window.QuizFirebase && window.QuizFirebase.isReady) {
      try {
        cloudAttempts = await window.QuizFirebase.fetchAllAttempts();
      } catch(e) {
        cloudAttempts = null;
      }
    }

    // 2. Also check Local Python Server if served from port 8000
    let serverData = null;
    if (isPythonServerActive()) {
      try {
        const res = await fetch(getApiUrl("/api/attempts"));
        if (res.ok) {
          const parsed = await res.json();
          if (Array.isArray(parsed)) {
            serverData = parsed;
            this.serverAttempts = parsed;
          }
        }
      } catch(e) {}
    }

    const pending = this.getPendingSync();
    const localData = this.getLocalAttempts();

    if (Array.isArray(cloudAttempts)) {
      this.hasCloudSnapshot = true;
      // Merge cloud attempts with any unsynced pending attempts and local server attempts (zero data loss)
      let merged = this.mergeAttempts(cloudAttempts, pending);
      if (Array.isArray(serverData) && serverData.length) {
        merged = this.mergeAttempts(merged, serverData);
      }
      this.cachedAttempts = merged;
      localStorage.setItem(this.ATTEMPTS_KEY, JSON.stringify(merged));
      return merged;
    }

    if (Array.isArray(serverData)) {
      const merged = this.mergeAttempts(serverData, pending);
      this.cachedAttempts = merged;
      localStorage.setItem(this.ATTEMPTS_KEY, JSON.stringify(merged));
      return merged;
    }

    // 3. Fallback to LocalStorage
    const merged = this.mergeAttempts(localData, pending);
    this.cachedAttempts = merged;
    return merged;
  },

  getLocalAttempts() {
    try {
      return JSON.parse(localStorage.getItem(this.ATTEMPTS_KEY)) || [];
    } catch(e) {
      return [];
    }
  },

  getAttempts() {
    const base = (this.cachedAttempts && this.cachedAttempts.length) ? this.cachedAttempts : this.getLocalAttempts();
    const pending = this.getPendingSync();
    return pending.length ? this.mergeAttempts(base, pending) : base;
  },

  async saveAttempt(attempt) {
    if (!attempt.date) {
      attempt.date = (attempt.timestamp || new Date().toISOString()).slice(0, 10);
    }

    const list = this.mergeAttempts([attempt], this.getAttempts());
    this.cachedAttempts = list;
    localStorage.setItem(this.ATTEMPTS_KEY, JSON.stringify(list));

    // Queue for Firestore until confirmed saved
    this.addPendingSync(attempt);

    // Save to Cloud Firestore
    if (window.QuizFirebase && window.QuizFirebase.isReady) {
      try {
        const res = await window.QuizFirebase.saveAttempt(attempt);
        if (res && res.ok) {
          this.removePendingSync(attempt.id);
        }
      } catch(e) {
        console.warn("Firestore save error, kept in pending queue:", e);
      }
    }

    // Also send to local Python server if served from port 8000
    if (isPythonServerActive()) {
      try {
        await fetch(getApiUrl("/api/attempts"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(attempt)
        });
      } catch(e) {}
    }
  },

  initRealtimeSync() {
    if (this.isSubscribed || !window.QuizFirebase) return;
    this.isSubscribed = true;
    window.QuizFirebase.subscribeToAttempts((cloudAttempts) => {
      if (!Array.isArray(cloudAttempts)) return;

      const pending = this.getPendingSync();
      const localData = this.getLocalAttempts();

      // Do not overwrite local/server history with an empty snapshot if nothing was ever synced from cloud yet
      if (cloudAttempts.length === 0 && !this.hasCloudSnapshot && localData.length > 0) {
        this.flushPendingSync();
        return;
      }

      this.hasCloudSnapshot = true;
      let merged = this.mergeAttempts(cloudAttempts, pending);
      if (Array.isArray(this.serverAttempts) && this.serverAttempts.length) {
        merged = this.mergeAttempts(merged, this.serverAttempts);
      }
      this.cachedAttempts = merged;
      localStorage.setItem(this.ATTEMPTS_KEY, JSON.stringify(merged));

      if (AppState.currentScreen === "leaderboard") {
        renderLeaderboard();
      } else if (AppState.currentScreen === "history") {
        renderHistoryList();
      }
      updateSubjectStatuses();
    });
  },

  async clearAttempts() {
    this.cachedAttempts = [];
    localStorage.removeItem(this.ATTEMPTS_KEY);
    localStorage.removeItem(this.PENDING_SYNC_KEY);
    if (isPythonServerActive()) {
      try {
        await fetch(getApiUrl("/api/attempts/clear"), { method: "POST" });
      } catch(e) {}
    }
  },

  getLastUser() {
    return localStorage.getItem(this.LAST_USER_KEY) || "";
  },
  setLastUser(name) {
    localStorage.setItem(this.LAST_USER_KEY, name);
  }
};

// DOM References
const DOM = {
  // Screens
  screenSubjects: document.getElementById("screenSubjects"),
  screenQuiz: document.getElementById("screenQuiz"),
  screenResult: document.getElementById("screenResult"),
  screenHistory: document.getElementById("screenHistory"),
  screenLeaderboard: document.getElementById("screenLeaderboard"),
  screenReview: document.getElementById("screenReview"),

  // Header
  btnHeaderBack: document.getElementById("btnHeaderBack"),
  headerTitle: document.getElementById("headerTitle"),
  quizStatus: document.getElementById("quizStatus"),
  timerText: document.getElementById("timerText"),
  headerRightIcons: document.getElementById("headerRightIcons"),
  btnOpenHistory: document.getElementById("btnOpenHistory"),
  btnOpenLeaderboard: document.getElementById("btnOpenLeaderboard"),

  // Drawer
  btnOpenDrawer: document.getElementById("btnOpenDrawer"),
  btnCloseDrawer: document.getElementById("btnCloseDrawer"),
  appDrawer: document.getElementById("appDrawer"),
  drawerBackdrop: document.getElementById("drawerBackdrop"),
  drawerDaysList: document.getElementById("drawerDaysList"),

  // Screen 1: Subjects
  inputUserName: document.getElementById("inputUserName"),
  subjectButtons: document.querySelectorAll(".subject-item"),

  // Screen 2: Quiz
  qCounter: document.getElementById("qCounter"),
  qSubjectLabel: document.getElementById("qSubjectLabel"),
  progressFill: document.getElementById("progressFill"),
  qText: document.getElementById("qText"),
  optionsList: document.getElementById("optionsList"),
  feedbackPanel: document.getElementById("feedbackPanel"),
  feedbackVerdict: document.getElementById("feedbackVerdict"),
  qExplanation: document.getElementById("qExplanation"),
  hintWrap: document.querySelector(".hint-dropdown-wrap"),
  btnToggleHint: document.getElementById("btnToggleHint"),
  hintChevron: document.getElementById("hintChevron"),
  hintText: document.getElementById("hintText"),
  btnNext: document.getElementById("btnNext"),

  // Screen 3: Results
  resScore: document.getElementById("resScore"),
  resPercent: document.getElementById("resPercent"),
  resSubject: document.getElementById("resSubject"),
  resUser: document.getElementById("resUser"),
  resCorrect: document.getElementById("resCorrect"),
  resWrong: document.getElementById("resWrong"),
  resTime: document.getElementById("resTime"),
  resWarnings: document.getElementById("resWarnings"),
  guidanceCard: document.getElementById("guidanceCard"),
  guidanceDiagnostic: document.getElementById("guidanceDiagnostic"),
  guidanceChaptersList: document.getElementById("guidanceChaptersList"),
  btnReviewAnswers: document.getElementById("btnReviewAnswers"),
  btnExportResult: document.getElementById("btnExportResult"),
  btnShowLeaderboard: document.getElementById("btnShowLeaderboard"),
  btnHome: document.getElementById("btnHome"),

  // Screen 4: Attempted Tests
  historyList: document.getElementById("historyList"),

  // Screen 5: Leaderboard
  leaderboardUserList: document.getElementById("leaderboardUserList"),

  // Screen 6: Review Answers
  reviewTitle: document.getElementById("reviewTitle"),
  reviewMetaSub: document.getElementById("reviewMetaSub"),
  reviewList: document.getElementById("reviewList"),

  // Proctor Warning
  proctorOverlay: document.getElementById("proctorOverlay"),
  proctorReason: document.getElementById("proctorReason"),
  violationCount: document.getElementById("violationCount"),
  btnResumeExam: document.getElementById("btnResumeExam")
};

// Initialization
const MAX_DAYS = 10;

function formatDayLabel(day) {
  const d = Number(day) || 1;
  return d === MAX_DAYS ? `Day ${d} (Final)` : `Day ${d}`;
}

function getLatestUnlockedDay() {
  let latest = 1;
  for (let d = 1; d <= MAX_DAYS; d++) {
    if (isDayUnlocked(d)) latest = d;
  }
  return latest;
}

function init() {
  const savedUser = Storage.getLastUser();
  if (savedUser) {
    DOM.inputUserName.value = savedUser;
  }

  AppState.selectedDay = getLatestUnlockedDay();
  DOM.headerTitle.textContent = AppState.selectedDay ? formatDayLabel(AppState.selectedDay) : "";
  initDrawer();
  updateSubjectStatuses();

  Storage.syncWithServer().then(() => updateSubjectStatuses()).catch(() => {});

  function onFirebaseReady() {
    Storage.syncWithServer().then(() => updateSubjectStatuses()).catch(() => {});
    Storage.initRealtimeSync();

    // Check if new daily questions exist in Firestore
    if (window.QuizFirebase && window.QuizFirebase.getDailyQuestions) {
      window.QuizFirebase.getDailyQuestions().then(daily => {
        if (daily && Array.isArray(daily) && daily.length) {
          window.dailyTests = daily;
          updateSubjectStatuses();
        }
      }).catch(() => {});
    }
  }

  if (window.QuizFirebase && window.QuizFirebase.isReady) {
    onFirebaseReady();
  } else {
    window.addEventListener("firebase-initialized", onFirebaseReady);
  }

  setupEventListeners();
  setupProctoring();

  // Restore active result view if candidate was reviewing their result
  try {
    const savedResult = sessionStorage.getItem("active_result_view");
    if (savedResult) {
      const data = JSON.parse(savedResult);
      if (data && data.attempt) {
        restoreResultScreen(data);
      }
    }
  } catch(e) {}
}

// Navigation Router between Full Screens
function showScreen(screenId) {
  if (screenId === "result" && !AppState.currentAttemptData) {
    screenId = "subjects";
  }
  if (AppState.currentScreen !== screenId) {
    AppState.previousScreen = AppState.currentScreen;
    AppState.currentScreen = screenId;
  }

  const allScreens = [
    DOM.screenSubjects,
    DOM.screenQuiz,
    DOM.screenResult,
    DOM.screenHistory,
    DOM.screenLeaderboard,
    DOM.screenReview
  ];

  allScreens.forEach(s => s.classList.remove("active"));

  if (screenId === "subjects") {
    DOM.screenSubjects.classList.add("active");
    DOM.btnOpenDrawer.style.display = "flex";
    DOM.btnHeaderBack.style.display = "none";
    DOM.quizStatus.style.display = "none";
    DOM.headerRightIcons.style.display = "flex";
    DOM.headerTitle.textContent = AppState.selectedDay ? formatDayLabel(AppState.selectedDay) : "";
    updateSubjectStatuses();
  } else if (screenId === "quiz") {
    DOM.screenQuiz.classList.add("active");
    DOM.btnOpenDrawer.style.display = "none";
    DOM.btnHeaderBack.style.display = "flex";
    DOM.quizStatus.style.display = "block";
    DOM.headerRightIcons.style.display = "none";
    DOM.headerTitle.textContent = "";
  } else if (screenId === "result") {
    DOM.screenResult.classList.add("active");
    DOM.btnOpenDrawer.style.display = "none";
    DOM.btnHeaderBack.style.display = "none";
    DOM.quizStatus.style.display = "none";
    DOM.headerRightIcons.style.display = "flex";
    DOM.headerTitle.textContent = "";
  } else if (screenId === "history") {
    DOM.screenHistory.classList.add("active");
    DOM.btnOpenDrawer.style.display = "none";
    DOM.btnHeaderBack.style.display = "flex";
    DOM.quizStatus.style.display = "none";
    DOM.headerRightIcons.style.display = "none";
    DOM.headerTitle.textContent = "";
  } else if (screenId === "leaderboard") {
    DOM.screenLeaderboard.classList.add("active");
    DOM.btnOpenDrawer.style.display = "none";
    DOM.btnHeaderBack.style.display = "flex";
    DOM.quizStatus.style.display = "none";
    DOM.headerRightIcons.style.display = "none";
    DOM.headerTitle.textContent = "";
  } else if (screenId === "review") {
    DOM.screenReview.classList.add("active");
    DOM.btnOpenDrawer.style.display = "none";
    DOM.btnHeaderBack.style.display = "flex";
    DOM.quizStatus.style.display = "none";
    DOM.headerRightIcons.style.display = "none";
    DOM.headerTitle.textContent = "";
  }

  window.scrollTo(0, 0);
}

// Subject Completion & Termination Status Helpers
function isAttemptTerminated(att) {
  if (!att) return false;
  if (att.forcedReason && String(att.forcedReason).trim().length > 0) return true;
  if ((Number(att.violations) || 0) >= 3) return true;
  return false;
}

function getAttemptDay(att) {
  if (!att) return null;
  if (att.day !== undefined && att.day !== null && !isNaN(Number(att.day))) {
    return Number(att.day);
  }
  if (typeof att.date === "string" && att.date.startsWith("2026-12-")) {
    const parsedDay = parseInt(att.date.slice(8, 10), 10);
    if (parsedDay >= 1 && parsedDay <= 31) return parsedDay;
  }
  return null;
}

function getSubjectStatusForCandidate(rawName, dayNumber, subjectId) {
  const trimmed = String(rawName || "").trim();
  if (!trimmed) return "available";

  const targetKey = (window.CandidateUtils && window.CandidateUtils.getCandidateKey)
    ? window.CandidateUtils.getCandidateKey(trimmed)
    : trimmed.toLowerCase();
  const targetDay = Number(dayNumber) || 1;

  const attempts = Storage.getAttempts();
  let hasTerminated = false;

  for (const att of attempts) {
    if (!att || att.subjectId !== subjectId) continue;
    const attKey = (window.CandidateUtils && window.CandidateUtils.getCandidateKey)
      ? window.CandidateUtils.getCandidateKey(att.candidateName)
      : String(att.candidateName || "").trim().toLowerCase();
    if (attKey !== targetKey) continue;

    const attDay = getAttemptDay(att);
    if (attDay !== targetDay) continue;

    if (!isAttemptTerminated(att)) {
      return "done";
    }
    hasTerminated = true;
  }

  return hasTerminated ? "terminated" : "available";
}

function getSubjectTestForDay(dayNumber, subjectId) {
  let testData = null;
  const dayKey = String(dayNumber);
  if (typeof TESTS_BY_DAY !== "undefined" && TESTS_BY_DAY && Array.isArray(TESTS_BY_DAY[dayKey])) {
    testData = TESTS_BY_DAY[dayKey].find(t => t.id === subjectId);
  }
  if ((!testData || !testData.questions || !testData.questions.length) && Number(dayNumber) === getLatestUnlockedDay() && window.dailyTests && Array.isArray(window.dailyTests)) {
    testData = window.dailyTests.find(t => t.id === subjectId);
  }
  if ((!testData || !testData.questions || !testData.questions.length) && Number(dayNumber) <= 1 && typeof DEFAULT_TESTS !== "undefined") {
    testData = DEFAULT_TESTS.find(t => t.id === subjectId);
  }
  return testData;
}

function updateSubjectStatuses() {
  if (!DOM.subjectButtons || !DOM.subjectButtons.length) return;
  const rawName = DOM.inputUserName ? DOM.inputUserName.value.trim() : (AppState.candidateName || Storage.getLastUser());
  const dayNum = AppState.selectedDay || 1;

  DOM.subjectButtons.forEach(btn => {
    const subjectId = btn.dataset.subject;
    const metaEl = btn.querySelector(".subject-meta");
    if (metaEl) {
      const testData = getSubjectTestForDay(dayNum, subjectId);
      const count = (testData && Array.isArray(testData.questions) && testData.questions.length)
        ? testData.questions.length
        : (testData && Number(testData.questionCount)) || 25;
      metaEl.textContent = `${count} questions`;
    }

    const status = rawName ? getSubjectStatusForCandidate(rawName, dayNum, subjectId) : "available";
    const badge = btn.querySelector(".subject-status-badge");
    const chevron = btn.querySelector(".chevron");

    btn.classList.remove("is-inactive", "is-done", "is-terminated");

    if (status === "done") {
      btn.classList.add("is-inactive", "is-done");
      btn.disabled = true;
      btn.setAttribute("aria-disabled", "true");
      if (badge) {
        badge.textContent = "Done";
        badge.className = "subject-status-badge done";
        badge.style.display = "inline-block";
      }
      if (chevron) chevron.style.display = "none";
    } else if (status === "terminated") {
      btn.classList.add("is-inactive", "is-terminated");
      btn.disabled = true;
      btn.setAttribute("aria-disabled", "true");
      if (badge) {
        badge.textContent = "Terminated";
        badge.className = "subject-status-badge terminated";
        badge.style.display = "inline-block";
      }
      if (chevron) chevron.style.display = "none";
    } else {
      btn.disabled = false;
      btn.removeAttribute("aria-disabled");
      if (badge) {
        badge.textContent = "";
        badge.style.display = "none";
      }
      if (chevron) chevron.style.display = "";
    }
  });
}

// Start Subject Test
function selectSubject(subjectId) {
  const name = DOM.inputUserName.value.trim();
  if (!name) {
    alert("Please enter your name first.");
    DOM.inputUserName.focus();
    return;
  }

  AppState.candidateName = name;
  Storage.setLastUser(name);

  if (!AppState.selectedDay) {
    AppState.selectedDay = 1;
  }
  if (!isDayUnlocked(AppState.selectedDay)) {
    alert(`Day ${AppState.selectedDay} is locked.`);
    return;
  }

  const currentStatus = getSubjectStatusForCandidate(name, AppState.selectedDay, subjectId);
  if (currentStatus === "done") {
    alert(`You have already completed this test for Day ${AppState.selectedDay}.`);
    return;
  }
  if (currentStatus === "terminated") {
    alert(`This test was terminated for Day ${AppState.selectedDay}.`);
    return;
  }

  const testData = getSubjectTestForDay(AppState.selectedDay, subjectId);

  if (!testData || !testData.questions || !testData.questions.length) {
    alert(`Questions for Day ${AppState.selectedDay} have not been added yet.`);
    return;
  }

  AppState.currentSubject = testData;
  AppState.questions = testData.questions;
  AppState.currentQIndex = 0;
  AppState.score = 0;
  AppState.violations = 0;
  AppState.timerSeconds = 0;
  AppState.userAnswers = [];
  AppState.isExamActive = true;
  AppState.proctorLocked = false;
  AppState.isFinishing = false;
  AppState.hasFinished = false;

  requestFullscreen();
  startTimer();
  showScreen("quiz");
  renderQuestion(0);
}

function startTimer() {
  clearInterval(AppState.timerInterval);
  updateTimer();
  AppState.timerInterval = setInterval(() => {
    AppState.timerSeconds++;
    updateTimer();
  }, 1000);
}

function updateTimer() {
  const m = String(Math.floor(AppState.timerSeconds / 60)).padStart(2, "0");
  const s = String(AppState.timerSeconds % 60).padStart(2, "0");
  DOM.timerText.textContent = `${m}:${s}`;
}

function stopTimer() {
  clearInterval(AppState.timerInterval);
}

// Render Question with Ionicons ticks
function renderQuestion(idx) {
  const total = AppState.questions.length;
  const q = AppState.questions[idx];

  DOM.qCounter.textContent = `Question ${idx + 1} of ${total}`;
  DOM.qSubjectLabel.textContent = AppState.currentSubject.title;
  DOM.progressFill.style.width = `${((idx + 1) / total) * 100}%`;

  DOM.qText.textContent = q.question;

  // Reset panels and inline hint dropdown
  DOM.feedbackPanel.style.display = "none";
  DOM.hintText.style.display = "none";
  DOM.btnToggleHint.classList.remove("open");

  const hintContent = (q && typeof q.hint === "string") ? q.hint.trim() : "";
  const showHint = Boolean(hintContent) && !AppState.currentSubject?.noHints;
  if (DOM.hintWrap) {
    DOM.hintWrap.style.display = showHint ? "" : "none";
  }
  DOM.hintText.textContent = showHint ? hintContent : "";
  DOM.btnNext.disabled = true;
  DOM.btnNext.textContent = (idx === total - 1) ? "Finish test" : "Next";

  // Render 4 clean option rows with ionicons slots
  DOM.optionsList.innerHTML = "";
  q.options.forEach((optText, optIdx) => {
    const row = document.createElement("button");
    row.type = "button";
    row.className = "option-row";
    row.innerHTML = `
      <span class="opt-text">${escapeHtml(optText)}</span>
      <ion-icon name="checkmark-outline" class="opt-icon"></ion-icon>
    `;

    row.addEventListener("click", () => handleOptionClick(optIdx, q));
    DOM.optionsList.appendChild(row);
  });
}

function handleOptionClick(chosenIdx, question) {
  const rows = DOM.optionsList.querySelectorAll(".option-row");
  if (rows[0].classList.contains("locked")) return;

  const isCorrect = (chosenIdx === question.correctIndex);

  rows.forEach((row, idx) => {
    row.classList.add("locked");
    const icon = row.querySelector(".opt-icon");

    if (idx === chosenIdx) {
      if (isCorrect) {
        row.classList.add("state-correct");
        icon.setAttribute("name", "checkmark-outline");
      } else {
        row.classList.add("state-wrong");
        icon.setAttribute("name", "close-outline");
      }
    } else if (idx === question.correctIndex && !isCorrect) {
      row.classList.add("state-reveal");
      icon.setAttribute("name", "checkmark-outline");
    }
  });

  if (isCorrect) {
    sfx.playCorrect();
    AppState.score++;
  } else {
    sfx.playWrong();
  }

  AppState.userAnswers.push({
    questionId: question.id,
    questionText: question.question,
    options: question.options,
    chosenIndex: chosenIdx,
    correctIndex: question.correctIndex,
    isCorrect: isCorrect,
    chapter: question.chapter || "General",
    topic: question.topic || "General Concept",
    studyTip: question.studyTip || "",
    explanation: question.explanation || ""
  });

  // Plain Text Feedback & Explanation
  DOM.feedbackPanel.className = `feedback-plain ${isCorrect ? "correct" : "wrong"}`;
  DOM.feedbackVerdict.innerHTML = isCorrect 
    ? `<ion-icon name="checkmark-circle-outline"></ion-icon> <span>Correct</span>`
    : `<ion-icon name="close-circle-outline"></ion-icon> <span>Incorrect</span>`;
  DOM.qExplanation.textContent = question.explanation || "No explanation provided.";
  DOM.feedbackPanel.style.display = "block";

  DOM.btnNext.disabled = false;
}

function handleNext() {
  if (AppState.currentQIndex < AppState.questions.length - 1) {
    AppState.currentQIndex++;
    renderQuestion(AppState.currentQIndex);
  } else {
    finishExam();
  }
}

function finishExam(forcedReason = null) {
  if (AppState.hasFinished) return;
  AppState.hasFinished = true;
  AppState.isFinishing = true;
  AppState.isExamActive = false;
  stopTimer();
  exitFullscreen();

  const total = AppState.questions.length;
  const correct = AppState.score;
  const wrong = total - correct;
  const pct = Math.round((correct / total) * 100);
  const timeFormatted = DOM.timerText.textContent;

  const now = new Date();
  const attempt = {
    id: "att-" + Date.now(),
    candidateName: AppState.candidateName,
    subjectId: AppState.currentSubject.id,
    subjectTitle: AppState.currentSubject.title,
    day: Number(AppState.selectedDay) || 1,
    date: now.toISOString().slice(0, 10),
    timestamp: now.toISOString(),
    score: correct,
    totalQuestions: total,
    scorePercent: pct,
    correctCount: correct,
    wrongCount: wrong,
    timeTakenFormatted: timeFormatted,
    timeTakenSeconds: AppState.timerSeconds,
    violations: AppState.violations,
    forcedReason: forcedReason || "",
    answers: AppState.userAnswers
  };

  AppState.currentAttemptData = attempt;
  Storage.saveAttempt(attempt);

  DOM.resScore.textContent = `${correct} / ${total}`;
  DOM.resPercent.textContent = `${pct}%`;
  DOM.resSubject.textContent = AppState.currentSubject.title;
  DOM.resUser.textContent = AppState.candidateName;
  DOM.resCorrect.textContent = correct;
  DOM.resWrong.textContent = wrong;
  DOM.resTime.textContent = timeFormatted;
  DOM.resWarnings.textContent = AppState.violations;

  renderFocusGuidance(AppState.questions, AppState.userAnswers, AppState.score);

  // Persist result view in sessionStorage so it is never prematurely cleared or lost by reloads
  try {
    sessionStorage.setItem("active_result_view", JSON.stringify({
      attempt: attempt,
      questions: AppState.questions,
      userAnswers: AppState.userAnswers,
      score: correct,
      total: total,
      pct: pct,
      subjectTitle: AppState.currentSubject.title,
      candidateName: AppState.candidateName,
      timeFormatted: timeFormatted,
      violations: AppState.violations
    }));
  } catch(e) {}

  showScreen("result");
}

function restoreResultScreen(data) {
  if (!data || !data.attempt) return;
  AppState.currentAttemptData = data.attempt;
  AppState.candidateName = data.candidateName || "";
  AppState.score = data.score || 0;
  AppState.questions = data.questions || [];
  AppState.userAnswers = data.userAnswers || [];
  AppState.hasFinished = true;
  AppState.isFinishing = false;
  AppState.isExamActive = false;

  DOM.resScore.textContent = `${data.score} / ${data.total}`;
  DOM.resPercent.textContent = `${data.pct}%`;
  DOM.resSubject.textContent = data.subjectTitle || "";
  DOM.resUser.textContent = data.candidateName || "";
  DOM.resCorrect.textContent = data.score;
  DOM.resWrong.textContent = data.total - data.score;
  DOM.resTime.textContent = data.timeFormatted || "00:00";
  DOM.resWarnings.textContent = data.violations || 0;

  renderFocusGuidance(data.questions, data.userAnswers, data.score);
  showScreen("result");
}

// Personalized Chapter & Topic Study Guidance
function renderFocusGuidance(questions, userAnswers, score) {
  if (!DOM.guidanceCard || !DOM.guidanceDiagnostic || !DOM.guidanceChaptersList) return;

  const totalQuestions = (questions && questions.length) ? questions.length : 25;
  const answeredMap = new Map();
  (userAnswers || []).forEach(ans => {
    answeredMap.set(ans.questionId, ans);
  });

  // Group questions by chapter
  const chaptersMap = new Map();

  questions.forEach(q => {
    const chap = q.chapter || "General Revision";
    if (!chaptersMap.has(chap)) {
      chaptersMap.set(chap, {
        chapter: chap,
        total: 0,
        correct: 0,
        wrong: 0,
        weakTopics: [],
        masteredTopics: []
      });
    }

    const chapObj = chaptersMap.get(chap);
    chapObj.total++;

    const userAns = answeredMap.get(q.id);
    if (userAns && userAns.isCorrect) {
      chapObj.correct++;
      if (q.topic && !chapObj.masteredTopics.includes(q.topic)) {
        chapObj.masteredTopics.push(q.topic);
      }
    } else {
      chapObj.wrong++;
      chapObj.weakTopics.push({
        topic: q.topic || "Core Concept",
        tip: q.studyTip || q.hint || "Review NCERT chapter examples and practice question patterns.",
        questionText: q.question
      });
    }
  });

  const chapters = Array.from(chaptersMap.values()).map(c => {
    c.accuracy = Math.round((c.correct / c.total) * 100);
    return c;
  });

  // Sort: lowest accuracy (highest mistakes) first
  chapters.sort((a, b) => {
    if (a.accuracy !== b.accuracy) return a.accuracy - b.accuracy;
    return b.wrong - a.wrong;
  });

  const weakChapters = chapters.filter(c => c.accuracy < 80);
  const masteredChapters = chapters.filter(c => c.accuracy >= 80);

  // Overall Diagnostic Advice
  const overallPct = Math.round((score / totalQuestions) * 100);
  let diagnosticHtml = "";

  if (overallPct >= 90) {
    diagnosticHtml = `
      <strong>Outstanding conceptual mastery (${overallPct}%)!</strong> 
      ${weakChapters.length ? `You performed exceptionally well. Polish the targeted topic below to ensure a perfect 100%.` : `You demonstrated flawless performance across all tested chapters.`}
    `;
  } else if (overallPct >= 70) {
    diagnosticHtml = `
      <strong>Strong foundation (${overallPct}%).</strong> 
      To push your score to the next tier, focus your revision on the <strong>${weakChapters.length} chapter${weakChapters.length === 1 ? '' : 's'}</strong> and concepts highlighted below.
    `;
  } else {
    diagnosticHtml = `
      <strong>Targeted revision recommended (${overallPct}%).</strong> 
      Prioritize the chapters below where you lost marks. Carefully study the action tips provided before taking the next test.
    `;
  }

  DOM.guidanceDiagnostic.innerHTML = diagnosticHtml;
  DOM.guidanceChaptersList.innerHTML = "";

  // Render Chapters Requiring Focus (pure text & numbers, no cards/bg/icons)
  if (weakChapters.length) {
    weakChapters.forEach(chap => {
      const scoreClass = chap.accuracy < 50 ? "red" : "amber";
      const row = document.createElement("div");
      row.className = "guidance-chapter-row";

      const topicsHtml = chap.weakTopics.map(w => `
        <div class="chapter-topic-item">
          <div class="chapter-topic-title">${escapeHtml(w.topic)}</div>
          <div class="chapter-topic-tip">${escapeHtml(w.tip)}</div>
        </div>
      `).join("");

      row.innerHTML = `
        <div class="chapter-row-top">
          <span class="chapter-name">${escapeHtml(chap.chapter)}</span>
          <span class="chapter-score-num ${scoreClass}">${chap.correct}/${chap.total} (${chap.accuracy}%)</span>
        </div>
        <div class="chapter-topics-wrap">
          ${topicsHtml}
        </div>
      `;

      DOM.guidanceChaptersList.appendChild(row);
    });
  }

  // Render Mastered Chapters as plain text with numbers
  if (masteredChapters.length) {
    const masteredWrap = document.createElement("div");
    masteredWrap.className = "mastered-summary-line";

    const itemsText = masteredChapters
      .map(chap => `${escapeHtml(chap.chapter)} (${chap.correct}/${chap.total}, ${chap.accuracy}%)`)
      .join(" · ");

    masteredWrap.innerHTML = `<span class="mastered-summary-label">Strong chapters:</span> ${itemsText}`;
    DOM.guidanceChaptersList.appendChild(masteredWrap);
  }
}

// Anti-Cheat Focus Tracking
function setupProctoring() {
  document.addEventListener("visibilitychange", () => {
    if (AppState.isExamActive && document.hidden) {
      triggerViolation("Tab or screen minimized!");
    }
  });

  window.addEventListener("blur", () => {
    if (AppState.isExamActive && !AppState.proctorLocked) {
      triggerViolation("Navigated away from the exam!");
    }
  });

  document.addEventListener("fullscreenchange", () => {
    if (AppState.isExamActive && !document.fullscreenElement) {
      triggerViolation("Exited fullscreen mode!");
    }
  });

  document.addEventListener("contextmenu", (e) => {
    if (AppState.isExamActive) e.preventDefault();
  });
}

function triggerViolation(reason) {
  if (!AppState.isExamActive || AppState.isFinishing || AppState.hasFinished) return;

  AppState.violations++;
  AppState.proctorLocked = true;
  sfx.playAlarm();

  DOM.violationCount.textContent = AppState.violations;
  DOM.proctorReason.textContent = reason;
  DOM.proctorOverlay.style.display = "flex";

  if (AppState.violations >= AppState.maxViolations) {
    AppState.isExamActive = false;
    AppState.isFinishing = true;
    DOM.proctorReason.textContent = "3 warnings reached. Auto-submitting now.";
    setTimeout(() => {
      DOM.proctorOverlay.style.display = "none";
      finishExam("Auto-submitted: 3 focus violations");
    }, 1200);
  }
}

function resumeExam() {
  requestFullscreen();
  DOM.proctorOverlay.style.display = "none";
  setTimeout(() => {
    AppState.proctorLocked = false;
  }, 400);
}

function requestFullscreen() {
  const el = document.documentElement;
  if (el.requestFullscreen) {
    el.requestFullscreen().catch(() => {});
  }
}

function exitFullscreen() {
  if (document.fullscreenElement && document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  }
}

// Dedicated Screen: Leaderboard
async function openLeaderboard() {
  renderLeaderboard();
  showScreen("leaderboard");
  await Storage.syncWithServer();
  if (AppState.currentScreen === "leaderboard") {
    renderLeaderboard();
  }
}

function renderLeaderboard() {
  const attempts = Storage.getAttempts();
  DOM.leaderboardUserList.innerHTML = "";

  if (!attempts.length) {
    DOM.leaderboardUserList.innerHTML = `
      <div style="text-align: center; color: var(--text-muted); padding: 3rem 1rem; font-size: 0.9rem;">
        No test records yet. Complete a test to see rankings here.
      </div>
    `;
    return;
  }

  // Group attempts by normalized first-name candidate key (case-insensitive, zero data loss)
  const userMap = new Map();
  attempts.forEach(att => {
    const candKey = (window.CandidateUtils && window.CandidateUtils.getCandidateKey)
      ? window.CandidateUtils.getCandidateKey(att.candidateName)
      : (att.candidateName || "Anonymous").trim().toLowerCase();

    if (!userMap.has(candKey)) {
      userMap.set(candKey, {
        key: candKey,
        name: "Anonymous",
        attempts: [],
        bestScorePercent: 0,
        latestDate: att.timestamp
      });
    }
    const u = userMap.get(candKey);
    u.attempts.push(att);
    if (att.scorePercent > u.bestScorePercent) {
      u.bestScorePercent = att.scorePercent;
    }
    if (new Date(att.timestamp) > new Date(u.latestDate)) {
      u.latestDate = att.timestamp;
    }
  });

  userMap.forEach(u => {
    u.name = (window.CandidateUtils && window.CandidateUtils.pickCandidateDisplayName)
      ? window.CandidateUtils.pickCandidateDisplayName(u.attempts)
      : (u.attempts[0]?.candidateName || "Anonymous").trim();
  });

  // Sort users by best score percent descending, then latest date descending
  const users = Array.from(userMap.values()).sort((a, b) => {
    if (b.bestScorePercent !== a.bestScorePercent) return b.bestScorePercent - a.bestScorePercent;
    return new Date(b.latestDate) - new Date(a.latestDate);
  });

  users.forEach((user, idx) => {
    const userItem = document.createElement("div");
    userItem.className = "leaderboard-user-item";

    const d = new Date(user.latestDate);
    const dateFormatted = isNaN(d) ? "" : d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

    // Group user's attempts by subject
    const subjectMap = new Map();
    user.attempts.forEach(att => {
      const subj = att.subjectTitle || "General";
      if (!subjectMap.has(subj)) {
        subjectMap.set(subj, []);
      }
      subjectMap.get(subj).push(att);
    });

    // Build subject-wise breakdown HTML
    let subjectsHtml = "";
    subjectMap.forEach((subAttempts, subjTitle) => {
      subAttempts.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

      let attemptsListHtml = "";
      subAttempts.forEach(a => {
        const ad = new Date(a.timestamp);
        const aDateStr = isNaN(ad) 
          ? "" 
          : ad.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) + " " + ad.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

        attemptsListHtml += `
          <div class="attempt-date-row">
            <span class="attempt-date-text">${aDateStr}</span>
            <div class="attempt-marks-info">
              <span class="attempt-marks-val">${a.score} / ${a.totalQuestions} (${a.scorePercent}%)</span>
            </div>
          </div>
        `;
      });

      subjectsHtml += `
        <div class="subject-group">
          <div class="subject-group-title">${escapeHtml(subjTitle)}</div>
          ${attemptsListHtml}
        </div>
      `;
    });

    userItem.innerHTML = `
      <div class="user-row-header">
        <div class="user-left-info">
          <span class="user-rank-num">${idx + 1}</span>
          <div class="user-name-date">
            <span class="user-name-title">${escapeHtml(user.name)}</span>
            <span class="user-latest-date">${dateFormatted} - ${user.attempts.length} test${user.attempts.length > 1 ? 's' : ''}</span>
          </div>
        </div>
        <div class="user-right-score">
          <div class="user-best-val">${user.bestScorePercent}%</div>
          <ion-icon name="chevron-forward-outline" class="user-expand-icon"></ion-icon>
        </div>
      </div>
      <div class="user-subjects-breakdown">
        ${subjectsHtml}
      </div>
    `;

    userItem.querySelector(".user-row-header").addEventListener("click", () => {
      userItem.classList.toggle("open");
    });

    DOM.leaderboardUserList.appendChild(userItem);
  });
}

// Dedicated Screen: Attempted Tests History
async function openHistory() {
  renderHistoryList();
  showScreen("history");
  await Storage.syncWithServer();
  if (AppState.currentScreen === "history") {
    renderHistoryList();
  }
}

function renderHistoryList() {
  const attempts = Storage.getAttempts();
  DOM.historyList.innerHTML = "";

  if (!attempts.length) {
    DOM.historyList.innerHTML = `
      <div style="text-align: center; color: var(--text-muted); padding: 3rem 1rem; font-size: 0.9rem;">
        No attempted tests yet. Complete a test to see results here.
      </div>
    `;
    return;
  }

  attempts.forEach(att => {
    const item = document.createElement("div");
    item.className = "history-item";

    const d = new Date(att.timestamp);
    const dateStr = isNaN(d) ? "" : d.toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });

    item.innerHTML = `
      <div class="history-info">
        <div class="history-subject">${escapeHtml(att.subjectTitle)}</div>
        <div class="history-meta">${dateStr} - ${att.timeTakenFormatted}</div>
      </div>
      <div class="history-actions">
        <div class="history-score-col">
          <div class="history-score">${att.score} / ${att.totalQuestions}</div>
          <div class="history-percent">${att.scorePercent}%</div>
        </div>
        <button class="btn-small btn-view-hist" type="button">Review</button>
      </div>
    `;

    item.querySelector(".btn-view-hist").addEventListener("click", () => {
      openReview(att);
    });

    DOM.historyList.appendChild(item);
  });
}

// Dedicated Screen: Review Answers
function openReview(targetAttempt = null) {
  const att = targetAttempt || AppState.currentAttemptData;
  if (!att) return;

  // Remember exact origin screen so back button always returns to leaderboard, history, or result
  if (AppState.currentScreen === "leaderboard" || AppState.currentScreen === "history" || AppState.currentScreen === "result") {
    AppState.reviewReturnScreen = AppState.currentScreen;
  } else {
    AppState.reviewReturnScreen = "subjects";
  }

  DOM.reviewTitle.textContent = `${att.subjectTitle || "Quiz"} - Review`;
  DOM.reviewMetaSub.textContent = `Candidate: ${att.candidateName || "Anonymous"} - Score: ${att.score} / ${att.totalQuestions} (${att.scorePercent}%) - Time: ${att.timeTakenFormatted || "-"}`;
  DOM.reviewList.innerHTML = "";

  const answers = Array.isArray(att.answers) ? att.answers : [];
  if (!answers.length) {
    DOM.reviewList.innerHTML = `
      <div style="text-align: center; color: var(--text-muted); padding: 3rem 1rem; font-size: 0.9rem;">
        No question responses were recorded for this attempt.
      </div>
    `;
    showScreen("review");
    return;
  }

  answers.forEach((ans, i) => {
    const item = document.createElement("div");
    item.className = "review-item";

    let optsHtml = "";
    ans.options.forEach((optText, optIdx) => {
      let lineClass = "review-opt-line";
      let iconHtml = "";

      if (optIdx === ans.chosenIndex && !ans.isCorrect) {
        lineClass += " chosen-wrong";
        iconHtml = `<ion-icon name="close-outline"></ion-icon> <em>(Your choice)</em>`;
      } else if (optIdx === ans.correctIndex) {
        lineClass += " correct";
        iconHtml = optIdx === ans.chosenIndex 
          ? `<ion-icon name="checkmark-outline"></ion-icon> <em>(Your choice)</em>` 
          : `<ion-icon name="checkmark-outline"></ion-icon> <em>(Correct)</em>`;
      }

      optsHtml += `<div class="${lineClass}"><span>${escapeHtml(optText)}</span> ${iconHtml}</div>`;
    });

    item.innerHTML = `
      <div class="review-item-q">Q${i + 1} - ${escapeHtml(ans.questionText)}</div>
      <div class="review-item-opts">${optsHtml}</div>
      <div class="review-exp"><strong>Explanation:</strong> ${escapeHtml(ans.explanation)}</div>
    `;

    DOM.reviewList.appendChild(item);
  });

  showScreen("review");
}

// Export Results
function exportResultJSON() {
  const att = AppState.currentAttemptData;
  if (!att) return;
  const filename = `${att.subjectId}-result-${att.candidateName.replace(/\s+/g, "_")}.json`;
  downloadFile(JSON.stringify(att, null, 2), filename, "application/json");
}

function exportLeaderboardCSV() {
  const attempts = Storage.getAttempts();
  if (!attempts.length) {
    alert("No records to export.");
    return;
  }

  const headers = ["Candidate", "Subject", "Score", "Total Questions", "Score %", "Time", "Warnings", "Date"];
  const rows = attempts.map(a => [
    `"${a.candidateName.replace(/"/g, '""')}"`,
    `"${a.subjectTitle}"`,
    a.score,
    a.totalQuestions,
    `${a.scorePercent}%`,
    `"${a.timeTakenFormatted}"`,
    a.violations,
    a.timestamp
  ]);

  const csv = [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
  downloadFile(csv, `leaderboard-${new Date().toISOString().slice(0, 10)}.csv`, "text/csv");
}

function downloadFile(content, fileName, contentType) {
  const blob = new Blob([content], { type: contentType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Event Listeners
function setupEventListeners() {
  // Live update subject Done/Terminated states as candidate types their name
  if (DOM.inputUserName) {
    DOM.inputUserName.addEventListener("input", () => updateSubjectStatuses());
  }

  // Subject Selection
  DOM.subjectButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const subject = btn.dataset.subject;
      selectSubject(subject);
    });
  });

  // Drawer Toggles
  if (DOM.btnOpenDrawer) {
    DOM.btnOpenDrawer.addEventListener("click", openDrawer);
  }
  if (DOM.btnCloseDrawer) {
    DOM.btnCloseDrawer.addEventListener("click", closeDrawer);
  }
  if (DOM.drawerBackdrop) {
    DOM.drawerBackdrop.addEventListener("click", closeDrawer);
  }

  // Header Back Button Behavior
  DOM.btnHeaderBack.addEventListener("click", () => {
    if (AppState.currentScreen === "quiz") {
      if (confirm("Quit active exam and return to subjects?")) {
        stopTimer();
        AppState.isExamActive = false;
        exitFullscreen();
        showScreen("subjects");
      }
    } else if (AppState.currentScreen === "review") {
      const targetScreen = AppState.reviewReturnScreen || "subjects";
      if (targetScreen === "result" && !AppState.currentAttemptData) {
        showScreen("subjects");
      } else {
        showScreen(targetScreen);
      }
    } else {
      showScreen("subjects");
    }
  });

  // Header Icon Buttons
  DOM.btnOpenHistory.addEventListener("click", openHistory);
  DOM.btnOpenLeaderboard.addEventListener("click", openLeaderboard);

  // Inline Dropdown Hint Toggle
  DOM.btnToggleHint.addEventListener("click", () => {
    const isHidden = DOM.hintText.style.display === "none";
    DOM.hintText.style.display = isHidden ? "block" : "none";
    DOM.btnToggleHint.classList.toggle("open", isHidden);
  });

  DOM.btnNext.addEventListener("click", handleNext);

  // Result Screen Actions
  DOM.btnReviewAnswers.addEventListener("click", () => openReview());
  DOM.btnExportResult.addEventListener("click", exportResultJSON);
  DOM.btnShowLeaderboard.addEventListener("click", openLeaderboard);
  DOM.btnHome.addEventListener("click", () => {
    try {
      sessionStorage.removeItem("active_result_view");
    } catch(e) {}
    showScreen("subjects");
  });

  DOM.btnResumeExam.addEventListener("click", resumeExam);
}

// Side Drawer (Day 1 to Day 10)
function openDrawer() {
  DOM.appDrawer.classList.add("open");
  DOM.drawerBackdrop.classList.add("active");
}

function closeDrawer() {
  DOM.appDrawer.classList.remove("open");
  DOM.drawerBackdrop.classList.remove("active");
}

function isDayUnlocked(dayNumber) {
  if (dayNumber < 1 || dayNumber > MAX_DAYS) return false;

  // Day 1 is unlocked so the test can be started immediately
  if (dayNumber === 1) return true;

  // Developer override for testing: URL parameter ?unlock=all or window.unlockAllDays = true
  if (window.unlockAllDays === true) return true;
  try {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get("unlock") === "all") return true;
  } catch(e) {}

  const now = new Date();
  // Days 1-3 unlocked Dec 1-3, 2026; starting from Day 4, schedule moves +1 day:
  // Day 4 unlocks on Dec 5, 2026; ... Day 10 (Final) unlocks on Dec 11, 2026.
  // JS month is 0-indexed (11 = December)
  const unlockDayOfMonth = dayNumber >= 4 ? dayNumber + 1 : dayNumber;
  const targetDate = new Date(2026, 11, unlockDayOfMonth, 0, 0, 0);
  return now >= targetDate;
}

function initDrawer() {
  if (!DOM.drawerDaysList) return;
  DOM.drawerDaysList.innerHTML = "";

  for (let day = 1; day <= MAX_DAYS; day++) {
    const unlocked = isDayUnlocked(day);
    const isLocked = !unlocked;
    const isActive = (AppState.selectedDay === day);
    const dayLabel = formatDayLabel(day);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `drawer-day-item ${isLocked ? 'locked' : ''} ${isActive ? 'active' : ''}`;
    btn.setAttribute("data-day", day);

    btn.innerHTML = `
      <div class="drawer-day-left">
        <span class="drawer-day-num">${dayLabel}</span>
        <span class="drawer-day-status">${isLocked ? 'Locked' : (isActive ? 'Active' : 'Available')}</span>
      </div>
      <div class="drawer-day-right">
        <ion-icon name="${isLocked ? 'lock-closed-outline' : 'chevron-forward-outline'}"></ion-icon>
      </div>
    `;

    btn.addEventListener("click", () => {
      if (isLocked) {
        alert(`${dayLabel} is locked.`);
        return;
      }
      selectDay(day);
      closeDrawer();
    });

    DOM.drawerDaysList.appendChild(btn);
  }
}

function selectDay(day) {
  AppState.selectedDay = day;
  DOM.headerTitle.textContent = formatDayLabel(day);
  initDrawer();
  updateSubjectStatuses();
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

document.addEventListener("DOMContentLoaded", init);
