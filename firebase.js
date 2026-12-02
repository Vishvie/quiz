// Firebase Integration for Cloud Firestore
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getFirestore,
  collection,
  collectionGroup,
  doc,
  setDoc,
  getDoc,
  getDocs,
  deleteDoc,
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

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Recursively remove undefined values because Firestore rejects undefined fields
function sanitizeForFirestore(val) {
  if (val === undefined) return null;
  if (val === null || typeof val !== "object") return val;
  if (Array.isArray(val)) {
    return val.map((item) => sanitizeForFirestore(item));
  }
  const clean = {};
  Object.keys(val).forEach((k) => {
    if (val[k] !== undefined) {
      clean[k] = sanitizeForFirestore(val[k]);
    }
  });
  return clean;
}

function getTimestampMs(att) {
  if (!att) return 0;
  const ts = att.timestamp;
  if (ts && typeof ts.toDate === "function") {
    return ts.toDate().getTime();
  }
  const ms = new Date(ts || att.date || 0).getTime();
  return Number.isFinite(ms) ? ms : 0;
}

function sortAttemptsNewestFirst(attempts) {
  return attempts.sort((a, b) => getTimestampMs(b) - getTimestampMs(a));
}

function buildNormalizedAttempt(attempt) {
  const clean = sanitizeForFirestore({ ...attempt });
  clean.candidateName = String(clean.candidateName || "Anonymous").trim().slice(0, 100) || "Anonymous";
  clean.subjectId = String(clean.subjectId || "general").trim().slice(0, 50) || "general";
  if (clean.subjectTitle !== undefined && clean.subjectTitle !== null) {
    clean.subjectTitle = String(clean.subjectTitle).trim().slice(0, 100) || "General";
  }
  clean.score = Math.min(1000, Math.max(0, Number(clean.score) || 0));
  clean.totalQuestions = Math.min(1000, Math.max(1, Number(clean.totalQuestions) || 1));
  if (!clean.timestamp) clean.timestamp = new Date().toISOString();
  if (!clean.date || String(clean.date).length < 8) {
    clean.date = String(clean.timestamp).slice(0, 10);
  }
  if (clean.timeTakenFormatted !== undefined && clean.timeTakenFormatted !== null) {
    clean.timeTakenFormatted = String(clean.timeTakenFormatted).slice(0, 20) || "00:00";
  }
  if (clean.forcedReason !== undefined && clean.forcedReason !== null) {
    clean.forcedReason = String(clean.forcedReason).slice(0, 200);
  }
  if (clean.day === null || clean.day === undefined) {
    delete clean.day;
  } else {
    clean.day = Math.min(365, Math.max(1, Number(clean.day) || 1));
  }
  return clean;
}

// Build a minimal schema-compatible payload in case deployed rules reject newer optional fields (e.g., day)
function buildLegacyCompatiblePayload(clean) {
  const allowed = [
    "id", "candidateName", "subjectId", "subjectTitle",
    "score", "totalQuestions", "scorePercent", "correctCount", "wrongCount",
    "timestamp", "date", "timeTakenFormatted", "timeTakenSeconds",
    "violations", "forcedReason", "answers"
  ];
  const fallback = {};
  allowed.forEach((key) => {
    if (clean[key] !== undefined && clean[key] !== null) {
      fallback[key] = clean[key];
    }
  });
  return fallback;
}

function toLegacyCandidateDocId(name) {
  let clean = String(name || "Anonymous").trim().replace(/\//g, "-");
  if (!clean || clean === "." || clean === "..") clean = "Anonymous";
  if (/^__.*__$/.test(clean)) clean = "cand_" + clean;
  return clean.slice(0, 100);
}

function toCandidateDocId(name) {
  if (window.CandidateUtils && window.CandidateUtils.getCanonicalCandidateDocId) {
    return window.CandidateUtils.getCanonicalCandidateDocId(name);
  }
  return toLegacyCandidateDocId(name);
}

function hydrateAttempt(docId, data) {
  if (!data) return null;
  if (!data.id) data.id = docId;
  if (String(data.id).startsWith("test-diag-")) return null;
  if (!data.day && typeof data.date === "string" && data.date.startsWith("2026-12-")) {
    const parsedDay = parseInt(data.date.slice(8, 10), 10);
    if (parsedDay >= 1 && parsedDay <= 31) data.day = parsedDay;
  }
  return data;
}

function mergeDocsById(lists) {
  const byId = new Map();
  lists.forEach((list) => {
    (list || []).forEach((item) => {
      if (!item || !item.id) return;
      if (!byId.has(item.id)) {
        byId.set(item.id, item);
      } else {
        const existing = byId.get(item.id);
        byId.set(item.id, { ...item, ...existing, day: existing.day ?? item.day });
      }
    });
  });
  return sortAttemptsNewestFirst(Array.from(byId.values()));
}

async function saveAttemptToHierarchy(clean) {
  const candDocId = toCandidateDocId(clean.candidateName);
  const dayNum = Math.min(365, Math.max(1, Number(clean.day) || 1));
  const dayDocId = `day-${dayNum}`;
  const subjectDocId = String(clean.subjectId || "general").replace(/\//g, "-").slice(0, 50);

  const candRef = doc(db, "candidates", candDocId);
  const dayRef = doc(db, "candidates", candDocId, "days", dayDocId);
  const subjectRef = doc(db, "candidates", candDocId, "days", dayDocId, "subjects", subjectDocId);
  const logRef = doc(db, "candidates", candDocId, "days", dayDocId, "subjects", subjectDocId, "logs", clean.id);

  const displayName = (window.CandidateUtils && window.CandidateUtils.formatDisplayName)
    ? window.CandidateUtils.formatDisplayName(clean.candidateName)
    : clean.candidateName;

  await setDoc(candRef, {
    candidateName: displayName,
    updatedAt: clean.timestamp,
    lastDay: dayNum,
    lastSubject: clean.subjectTitle || clean.subjectId
  }, { merge: true });

  await setDoc(dayRef, {
    day: dayNum,
    date: clean.date,
    updatedAt: clean.timestamp
  }, { merge: true });

  await setDoc(subjectRef, {
    ...clean,
    day: dayNum,
    latestAttemptId: clean.id,
    updatedAt: clean.timestamp
  }, { merge: true });

  await setDoc(logRef, { ...clean, day: dayNum });
}

window.QuizFirebase = {
  db,
  isReady: true,

  async saveAttempt(attempt) {
    if (!attempt || !attempt.id) {
      return { ok: false, error: "Invalid attempt object" };
    }

    const clean = buildNormalizedAttempt(attempt);
    let hierarchySaved = false;
    let flatSaved = false;

    // 1. Save in structured hierarchy: candidates/{name}/days/day-{day}/subjects/{subject}/logs/{id}
    try {
      await saveAttemptToHierarchy(clean);
      hierarchySaved = true;
    } catch (hErr) {
      console.warn("Firestore hierarchical saveAttempt warning:", hErr);
    }

    // 2. Also save to top-level `attempts` collection (with legacy retry fallback if rules lag)
    const ref = doc(db, "attempts", clean.id);
    try {
      await setDoc(ref, clean);
      flatSaved = true;
    } catch (err) {
      console.warn("Firestore flat saveAttempt warning, attempting schema-compatible retry:", err);
      try {
        const legacyPayload = buildLegacyCompatiblePayload(clean);
        await setDoc(ref, legacyPayload);
        flatSaved = true;
      } catch (retryErr) {
        console.error("Firestore flat saveAttempt retry failed:", retryErr);
      }
    }

    if (hierarchySaved || flatSaved) {
      return { ok: true, hierarchySaved, flatSaved };
    }
    return { ok: false, error: "Failed to save to Firestore" };
  },

  async deleteAttempt(attemptOrId) {
    const attemptObj = (attemptOrId && typeof attemptOrId === "object") ? attemptOrId : null;
    const attemptId = attemptObj ? attemptObj.id : attemptOrId;
    if (!attemptId) return { ok: false, error: "Missing attemptId" };

    let okAny = false;
    let lastError = null;

    // 1. Delete from flat `attempts`
    try {
      await deleteDoc(doc(db, "attempts", attemptId));
      okAny = true;
    } catch (err) {
      lastError = err;
      console.warn("Firestore flat deleteAttempt warning:", err);
    }

    // 2. Delete from hierarchical `candidates/{name}/days/day-{day}/subjects/{subject}/logs/{id}`
    if (attemptObj && attemptObj.candidateName) {
      const candidateDocIds = Array.from(new Set([
        toCandidateDocId(attemptObj.candidateName),
        toLegacyCandidateDocId(attemptObj.candidateName)
      ]));
      const dayNum = Math.min(365, Math.max(1, Number(attemptObj.day) || 1));
      const dayDocId = `day-${dayNum}`;
      const subjectDocId = String(attemptObj.subjectId || "general").replace(/\//g, "-").slice(0, 50);

      for (const candDocId of candidateDocIds) {
        try {
          const logRef = doc(db, "candidates", candDocId, "days", dayDocId, "subjects", subjectDocId, "logs", attemptId);
          await deleteDoc(logRef);
          okAny = true;

          // Clean up subject summary doc if it referenced this attempt and no other logs remain
          const subjectRef = doc(db, "candidates", candDocId, "days", dayDocId, "subjects", subjectDocId);
          const logsSnap = await getDocs(collection(db, "candidates", candDocId, "days", dayDocId, "subjects", subjectDocId, "logs"));
          if (logsSnap.empty) {
            await deleteDoc(subjectRef);
          } else {
            const remaining = [];
            logsSnap.forEach(d => remaining.push(d.data()));
            sortAttemptsNewestFirst(remaining);
            await setDoc(subjectRef, {
              ...remaining[0],
              day: dayNum,
              latestAttemptId: remaining[0].id,
              updatedAt: new Date().toISOString()
            });
          }
        } catch (hErr) {
          lastError = lastError || hErr;
          console.warn("Firestore hierarchical deleteAttempt warning:", hErr);
        }
      }
    }

    return okAny ? { ok: true } : { ok: false, error: lastError };
  },

  async fetchAllAttempts() {
    const collectedLists = [];
    let anySuccess = false;

    // 1. Read from hierarchical `logs` collectionGroup
    try {
      const logsSnap = await getDocs(collectionGroup(db, "logs"));
      const logItems = [];
      logsSnap.forEach((docSnap) => {
        const item = hydrateAttempt(docSnap.id, docSnap.data());
        if (item) logItems.push(item);
      });
      collectedLists.push(logItems);
      anySuccess = true;
    } catch (err) {
      console.warn("Firestore collectionGroup(logs) fetch warning:", err);
    }

    // 2. Also read from flat `attempts` collection
    try {
      const snapshot = await getDocs(collection(db, "attempts"));
      const flatItems = [];
      snapshot.forEach((docSnap) => {
        const item = hydrateAttempt(docSnap.id, docSnap.data());
        if (item) flatItems.push(item);
      });
      collectedLists.push(flatItems);
      anySuccess = true;
    } catch (err) {
      console.warn("Firestore fetchAllAttempts warning:", err);
    }

    return anySuccess ? mergeDocsById(collectedLists) : null;
  },

  subscribeToAttempts(callback) {
    let latestFlat = [];
    let latestLogs = [];
    const emit = () => {
      if (typeof callback === "function") {
        callback(mergeDocsById([latestLogs, latestFlat]));
      }
    };

    const unsubs = [];
    try {
      unsubs.push(onSnapshot(collectionGroup(db, "logs"), (snapshot) => {
        const items = [];
        snapshot.forEach((docSnap) => {
          const item = hydrateAttempt(docSnap.id, docSnap.data());
          if (item) items.push(item);
        });
        latestLogs = items;
        emit();
      }, (err) => {
        console.warn("Firestore logs real-time listener warning:", err);
      }));
    } catch (e) {}

    try {
      unsubs.push(onSnapshot(collection(db, "attempts"), (snapshot) => {
        const items = [];
        snapshot.forEach((docSnap) => {
          const item = hydrateAttempt(docSnap.id, docSnap.data());
          if (item) items.push(item);
        });
        latestFlat = items;
        emit();
      }, (err) => {
        console.warn("Firestore attempts real-time listener warning:", err);
      }));
    } catch (err) {
      console.warn("Failed to subscribe to attempts:", err);
    }

    return () => unsubs.forEach(u => { try { u(); } catch(e) {} });
  },

  async getDailyQuestions(dateStr) {
    try {
      const dateKey = dateStr || new Date().toISOString().slice(0, 10);
      const ref = doc(db, "daily_questions", dateKey);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        const data = snap.data();
        if (data && data.tests && Array.isArray(data.tests)) {
          return data.tests;
        }
      }
    } catch (err) {
      console.warn("Firestore getDailyQuestions warning:", err);
    }
    return null;
  },

  async uploadDailyQuestions(dateStr, testsArray) {
    try {
      const dateKey = dateStr || new Date().toISOString().slice(0, 10);
      const ref = doc(db, "daily_questions", dateKey);
      await setDoc(ref, {
        date: dateKey,
        updatedAt: new Date().toISOString(),
        tests: sanitizeForFirestore(testsArray)
      });
      return true;
    } catch (err) {
      console.error("Firestore uploadDailyQuestions error:", err);
      return false;
    }
  }
};

export const QuizFirebase = window.QuizFirebase;
window.dispatchEvent(new CustomEvent("firebase-initialized"));
