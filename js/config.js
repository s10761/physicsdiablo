// ⚠️ REPLACE these placeholder values with your own Firebase project's
// web config: Firebase console → Project settings → Your apps → SDK setup.
// Until you do, the site shows a setup notice instead of crashing.
export const firebaseConfig = {
  apiKey: "REPLACE_WITH_YOURS",
  authDomain: "REPLACE_WITH_YOURS.firebaseapp.com",
  projectId: "REPLACE_WITH_YOURS",
  storageBucket: "REPLACE_WITH_YOURS.firebasestorage.app",
  messagingSenderId: "REPLACE_WITH_YOURS",
  appId: "REPLACE_WITH_YOURS",
};

// Optional: restrict who may use the site, e.g. ["syss.edu.hk"].
// Leave empty [] to allow any signed-in Google account.
export const ALLOWED_DOMAINS = [];

export const isConfigured = () =>
  firebaseConfig.apiKey !== "REPLACE_WITH_YOURS" && firebaseConfig.projectId !== "REPLACE_WITH_YOURS";
