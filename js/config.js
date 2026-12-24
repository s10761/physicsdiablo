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

export const isConfigured = () =>
  firebaseConfig.apiKey !== "REPLACE_WITH_YOURS" && firebaseConfig.projectId !== "REPLACE_WITH_YOURS";
