import { initializeApp } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged }
  from "https://www.gstatic.com/firebasejs/13.0.0/firebase-auth.js";
import { getFirestore, doc, getDoc, collection, getDocs }
  from "https://www.gstatic.com/firebasejs/13.0.0/firebase-firestore.js";
import { getFunctions, httpsCallable }
  from "https://www.gstatic.com/firebasejs/13.0.0/firebase-functions.js";
import { firebaseConfig, isConfigured, MARKING_WORKER_URL } from "./config.js";

export const app = isConfigured() ? initializeApp(firebaseConfig) : null;
export const auth = app ? getAuth(app) : null;
export const db = app ? getFirestore(app) : null;

export async function signInWithGoogle() {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  return signInWithPopup(auth, provider);
}
export { signOut, onAuthStateChanged, doc, getDoc, collection, getDocs };
export const callSubmitAnswers = async (picks) => {
  if (MARKING_WORKER_URL) {
    const token = await auth.currentUser.getIdToken();
    const res = await fetch(MARKING_WORKER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ picks }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `marking worker HTTP ${res.status}`);
    return data;
  }
  return (await httpsCallable(getFunctions(app, "asia-east2"), "submitAnswers")({ picks })).data;
};
