// Firebase Integration for Cloud Firestore
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { 
  getFirestore, 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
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

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

window.QuizFirebase = {
  db,
  isReady: true,

  async saveAttempt(attempt) {
    if (!attempt || !attempt.id) return;
    try {
      if (!attempt.date) {
        attempt.date = (attempt.timestamp || new Date().toISOString()).slice(0, 10);
      }
      const ref = doc(db, "attempts", attempt.id);
      await setDoc(ref, attempt);
    } catch (err) {
      console.warn("Firestore saveAttempt warning:", err);
    }
  },

  async fetchAllAttempts() {
    try {
      const q = query(collection(db, "attempts"), orderBy("timestamp", "desc"));
      const snapshot = await getDocs(q);
      const attempts = [];
      snapshot.forEach((docSnap) => {
        attempts.push(docSnap.data());
      });
      return attempts;
    } catch (err) {
      console.warn("Firestore fetchAllAttempts warning:", err);
      return [];
    }
  },

  subscribeToAttempts(callback) {
    try {
      const q = query(collection(db, "attempts"), orderBy("timestamp", "desc"));
      return onSnapshot(q, (snapshot) => {
        const attempts = [];
        snapshot.forEach((docSnap) => {
          attempts.push(docSnap.data());
        });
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
        tests: testsArray
      });
      return true;
    } catch (err) {
      console.error("Firestore uploadDailyQuestions error:", err);
      return false;
    }
  }
};

window.dispatchEvent(new CustomEvent("firebase-initialized"));
