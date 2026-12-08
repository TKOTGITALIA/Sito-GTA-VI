import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCcdcsIWEZ1j6Vq0_ImyNRxna2bJyVYWL0",
  authDomain: "gt-database-fedcd.firebaseapp.com",
  projectId: "gt-database-fedcd",
  storageBucket: "gt-database-fedcd.firebasestorage.app",
  messagingSenderId: "542867018660",
  appId: "1:542867018660:web:dacf4c5243e37259d32731"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const db = getFirestore(app);

let currentUser = null;

function mergeProgress(localObj = {}, cloudObj = {}) {
  const merged = JSON.parse(JSON.stringify(localObj || {}));
  for (const [categoryId, itemsMap] of Object.entries(cloudObj || {})) {
    if (!merged[categoryId]) merged[categoryId] = {};
    for (const [itemId, value] of Object.entries(itemsMap || {})) {
      if (value) {
        merged[categoryId][itemId] = true;
      } else if (!(itemId in merged[categoryId])) {
        merged[categoryId][itemId] = false;
      }
    }
  }
  return merged;
}

export async function loginWithGoogle() {
  return signInWithPopup(auth, provider);
}

export async function logoutFromGoogle() {
  return signOut(auth);
}

export async function saveProgressToCloud(progressData) {
  if (!currentUser) return;
  const userRef = doc(db, "gta6_users", currentUser.uid);
  await setDoc(
    userRef,
    {
      progress: progressData,
      updatedAt: new Date().toISOString()
    },
    { merge: true }
  );
}

onAuthStateChanged(auth, async (user) => {
  currentUser = user;

  if (user && typeof window.onFirebaseUserReady === "function") {
    const userRef = doc(db, "gta6_users", user.uid);
    const snap = await getDoc(userRef);
    const cloudProgress = snap.exists() ? (snap.data().progress || {}) : {};
    const combined = mergeProgress(window.savedProgress, cloudProgress);

    window.savedProgress = combined;
    localStorage.setItem("gta6_progress", JSON.stringify(combined));
    await saveProgressToCloud(combined);
    window.onFirebaseUserReady(user);
  } else if (typeof window.onFirebaseUserReady === "function") {
    window.onFirebaseUserReady(null);
  }
});

window.firebaseSync = {
  loginWithGoogle,
  logoutFromGoogle,
  saveProgressToCloud
};