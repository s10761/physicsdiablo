// ⚠️ REPLACE these placeholder values with your own Firebase project's
// web config: Firebase console → Project settings → Your apps → SDK setup.
// Until you do, the site shows a setup notice instead of crashing.
export const firebaseConfig = {
  apiKey: "AIzaSyB2Eyq8rom8jo5HritMefAda2W3gYnrMt8",
  authDomain: "physicsdiablo.firebaseapp.com",
  projectId: "physicsdiablo",
  storageBucket: "physicsdiablo.firebasestorage.app",
  messagingSenderId: "1044701652851",
  appId: "1:1044701652851:web:6622141bb4d199d59d8706",
};

// Optional: restrict who may use the site, e.g. ["syss.edu.hk"].
// Leave empty [] to allow any signed-in Google account.
export const ALLOWED_DOMAINS = ["syss.edu.hk"];

// Cloudflare marking worker (worker/). When set to the deployed
// workers.dev URL, marking happens server-side there; while empty,
// submitAnswers falls back to the bundled local bank (dev only).
export const MARKING_WORKER_URL = "https://physicsdiablo-marking.s10761.workers.dev/submit";

export const isConfigured = () =>
  firebaseConfig.apiKey !== "REPLACE_WITH_YOURS" && firebaseConfig.projectId !== "REPLACE_WITH_YOURS";
