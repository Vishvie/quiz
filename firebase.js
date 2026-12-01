// Firebase Integration for Cloud Firestore
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getFirestore,
  collection,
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

window.QuizFirebase = {
  db,
  isReady: true,

  async saveAttempt(attempt) {
    if (!attempt || !attempt.id) {
      return { ok: false, error: "Invalid attempt object" };
    }

    const clean = buildNormalizedAttempt(attempt);
    const ref = doc(db, "attempts", clean.id);
    try {
      await setDoc(ref, clean);
      return { ok: true };
    } catch (err) {
      console.warn("Firestore primary saveAttempt error, attempting schema-compatible retry:", err);
      // Fallback: if deployed Firestore rules haven't added newer optional fields (like `day`), retry without them
      try {
        const legacyPayload = buildLegacyCompatiblePayload(clean);
        await setDoc(ref, legacyPayload);
        return { ok: true, usedFallbackSchema: true };
      } catch (retryErr) {
        console.error("Firestore saveAttempt failed completely:", retryErr);
        return { ok: false, error: retryErr };
      }
    }
  },

  async deleteAttempt(attemptId) {
    if (!attemptId) return { ok: false, error: "Missing attemptId" };
    try {
      await deleteDoc(doc(db, "attempts", attemptId));
      return { ok: true };
    } catch (err) {
      console.error("Firestore deleteAttempt error:", err);
      return { ok: false, error: err };
    }
  },

  async fetchAllAttempts() {
    try {
      const snapshot = await getDocs(collection(db, "attempts"));
      const attempts = [];
      snapshot.forEach((docSnap) => {
        const item = hydrateAttempt(docSnap.id, docSnap.data());
        if (item) attempts.push(item);
      });
      return sortAttemptsNewestFirst(attempts);
    } catch (err) {
      console.warn("Firestore fetchAllAttempts warning:", err);
      return null;
    }
  },

  subscribeToAttempts(callback) {
    try {
      return onSnapshot(collection(db, "attempts"), (snapshot) => {
        const attempts = [];
        snapshot.forEach((docSnap) => {
          const item = hydrateAttempt(docSnap.id, docSnap.data());
          if (item) attempts.push(item);
        });
        sortAttemptsNewestFirst(attempts);
        if (typeof callback === "function") {
          callback(attempts);
        }
      }, (err) => {
        console.warn("Firestore real-time listener warning:", err);
      });
    } catch (err) {
      console.warn("Failed to subscribe to attempts:", err);
      return () => {};
    }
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

window.dispatchEvent(new CustomEvent("firebase-initialized"));
