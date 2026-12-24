import { QUESTIONS } from "./questions.js";
import { auth, db, signInWithGoogle, signOut, onAuthStateChanged, doc, getDoc } from "./fb.js";
import { ALLOWED_DOMAINS, isConfigured } from "./config.js";
const app = document.getElementById("app"), statsEl = document.getElementById("stats");
const view = () => window.__pdMain || app; // quiz screens render here, below the sign-in bar
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem("pd_" + k)) ?? d; } catch { return d; } },
  set(k, v) { localStorage.setItem("pd_" + k, JSON.stringify(v)); },
};
const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };

function showStats() {
  const s = store.get("stats", { answered: 0, correct: 0, mistakes: [] });
  const pct = s.answered ? Math.round(100 * s.correct / s.answered) : 0;
  statsEl.textContent = `${s.answered} answered · ${s.correct} correct (${pct}%) · ${s.mistakes.length} to redo`;
}

function home() {
  showStats();
  const topics = ["All", ...new Set(QUESTIONS.map(q => q.topic))];
  const card = el("div", "card");
  card.append(el("h2", null, "Start a practice set"));
  const tSel = el("select"); tSel.id = "topic";
  topics.forEach(t => { const o = el("option", null, t); o.value = t; tSel.append(o); });
  const cSel = el("select"); cSel.id = "count";
  [5, 10, 15, 20].forEach(n => { const o = el("option", null, n + " questions"); o.value = n; cSel.append(o); });
  card.append(el("label", null, "Topic"), tSel, el("label", null, "Number"), cSel);
  const row = el("div", "row");
  const go = el("button", null, "Start"); go.onclick = () => {
    const pool = tSel.value === "All" ? QUESTIONS : QUESTIONS.filter(q => q.topic === tSel.value);
    runQuiz(shuffle(pool).slice(0, Math.min(+cSel.value, pool.length)));
  };
  const redo = el("button", "secondary", "Redo my mistakes");
  redo.onclick = () => {
    const s = store.get("stats", { mistakes: [] });
    const qs = QUESTIONS.filter(q => s.mistakes.includes(q.id));
    qs.length ? runQuiz(shuffle(qs)) : alert("No mistakes waiting — nice!");
  };
  row.append(go, redo); card.append(row);
  view().replaceChildren(card);
}

function runQuiz(qs) {
  let i = 0, picked = null, correct = 0; const results = [];
  function show() {
    const q = qs[i], card = el("div", "card");
    const bar = el("div", "progress"); const fill = el("div"); fill.style.width = (100 * i / qs.length) + "%"; bar.append(fill);
    card.append(bar, el("p", "meta", `Question ${i + 1} of ${qs.length} · ${q.topic}`), el("h2", null, q.q));
    const opts = el("div");
    q.options.forEach((text, idx) => {
      const b = el("button", "option", "ABCD"[idx] + ". " + text);
      b.onclick = () => { picked = idx; opts.querySelectorAll(".option").forEach(x => x.classList.remove("selected")); b.classList.add("selected"); next.disabled = false; };
      opts.append(b);
    });
    const next = el("button", null, i + 1 === qs.length ? "Finish" : "Next");
    next.disabled = true;
    next.onclick = () => {
      const right = picked === q.answer; if (right) correct++;
      results.push({ q, picked }); picked = null; next.disabled = true;
      i + 1 < qs.length ? (i++, show()) : finish();
    };
    card.append(opts, el("div", "row", null), next);
    view().replaceChildren(card);
  }
  function finish() {
    const s = store.get("stats", { answered: 0, correct: 0, mistakes: [] });
    s.answered += results.length; s.correct += correct;
    s.mistakes = [...new Set([...s.mistakes.filter(id => !results.some(r => r.q.id === id && r.picked === r.q.answer)),
      ...results.filter(r => r.picked !== r.q.answer).map(r => r.q.id)])];
    store.set("stats", s); showStats();
    const card = el("div", "card");
    card.append(el("h2", null, `You scored ${correct}/${results.length} (${Math.round(100 * correct / results.length)}%)`));
    results.forEach(({ q, picked }) => {
      const d = el("div");
      d.append(el("p", null, q.q),
        el("p", picked === q.answer ? null : null, picked === q.answer ? "✓ Correct" : `✗ You chose ${"ABCD"[picked]} — correct: ${"ABCD"[q.answer]}`),
        el("p", "explain", q.why));
      card.append(d);
    });
    const row = el("div", "row"); const homeBtn = el("button", null, "Back to topics"); homeBtn.onclick = home;
    row.append(homeBtn); card.append(row);
    view().replaceChildren(card);
  }
  show();
}
// ---- Login gate (same pattern as the reference site) ----
// The quiz UI only renders after Firebase Auth reports a signed-in user
// who is also on the Firestore `members` allowlist (or who passes the
// optional domain restriction). Server-side enforcement lives in
// firestore.rules — deploy it with your Firebase project.
function gatePage(title, body, buttonLabel, onClick) {
  const card = el("div", "card");
  card.append(el("h2", null, title), el("p", null, body));
  if (buttonLabel) { const b = el("button", null, buttonLabel); b.onclick = onClick; card.append(b); }
  app.replaceChildren(card); statsEl.textContent = "";
}

function startApp(user) {
  const bar = el("div", "card");
  const out = el("button", "secondary", "Sign out");
  out.onclick = () => signOut(auth);
  bar.append(el("p", null, `Signed in as ${user.displayName || user.email} (${user.email})`), out);
  const origHome = home;
  app.replaceChildren(bar);
  const main = el("div"); main.id = "quiz-main"; app.append(main);
  window.__pdMain = main;
  origHome();
}

if (!isConfigured()) {
  gatePage("Firebase not set up yet",
    "This site now requires Google sign-in via Firebase Auth. Create a free project at console.firebase.google.com, register a web app, paste its config into js/config.js, enable Google sign-in, and deploy firestore.rules. See README.md.",
    null, null);
} else {
  onAuthStateChanged(auth, async (u) => {
    if (!u) {
      gatePage("Sign in required", "Sign in with Google to practise physics MCQs.",
        "Sign in with Google", () => signInWithGoogle().catch(e => alert(e.message)));
      return;
    }
    const email = (u.email || "").toLowerCase();
    const domain = email.split("@")[1] || "";
    if (ALLOWED_DOMAINS.length && !ALLOWED_DOMAINS.includes(domain)) {
      await signOut(auth);
      gatePage("Not allowed", `${email} is not on an allowed domain.`, "Sign in again",
        () => signInWithGoogle().catch(e => alert(e.message)));
      return;
    }
    // With ALLOWED_DOMAINS set (e.g. ["syss.edu.hk"]) every student on that
    // domain passes here. With no domain restriction, fall back to requiring
    // an explicit members/{email} doc in Firestore.
    if (!ALLOWED_DOMAINS.length) {
      try {
        const member = await getDoc(doc(db, "members", email));
        if (!member.exists()) {
          gatePage("Not on the access list",
            `${email} is signed in but not yet added. Ask the maintainer to add members/${email} in Firestore.`,
            "Sign out", () => signOut(auth));
          return;
        }
      } catch (e) { console.warn(e); }
    }
    startApp(u);
  });
}
