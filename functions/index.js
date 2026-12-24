const { onCall, HttpsError } = require("firebase-functions/v2/https");
const { setGlobalOptions } = require("firebase-functions/v2");
const { initializeApp } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");

initializeApp();
setGlobalOptions({ region: "asia-east2", maxInstances: 10 });
const db = getFirestore();

// Marking happens here, never in the browser: answerKeys are unreadable
// by clients (see firestore.rules), so keys/explanations only ever reach
// a student through this function's response, after they submit.
exports.submitAnswers = onCall(async (request) => {
  const email = (request.auth?.token?.email || "").toLowerCase();
  if (!email.endsWith("@syss.edu.hk")) {
    throw new HttpsError("permission-denied", "Only signed-in SYSS students can submit answers.");
  }
  const picks = request.data?.picks;
  if (!Array.isArray(picks) || picks.length === 0 || picks.length > 100) {
    throw new HttpsError("invalid-argument", "picks must be an array of {id, picked}.");
  }
  const results = [];
  for (const p of picks) {
    const id = String(p?.id || "");
    const picked = p?.picked ?? null;
    if (!id || !(picked === null || (Number.isInteger(picked) && picked >= 0 && picked <= 3))) {
      throw new HttpsError("invalid-argument", "Each pick needs an id and picked in 0..3 or null.");
    }
    const key = await db.doc(`answerKeys/${id}`).get();
    if (!key.exists) throw new HttpsError("not-found", `Unknown question ${id}.`);
    const { answer, why } = key.data();
    results.push({ id, picked, correct: picked === answer, answer, why: why || "" });
  }
  return { results };
});
