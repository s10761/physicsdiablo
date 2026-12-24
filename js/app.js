import { auth, db, signInWithGoogle, signOut, onAuthStateChanged, doc, getDoc, collection, getDocs, callSubmitAnswers } from "./fb.js";
import { ALLOWED_DOMAINS, isConfigured } from "./config.js";
const app = document.getElementById("app"), statsEl = document.getElementById("stats");
let BANK = []; // loaded from Firestore after sign-in (no answers in client code)
const view = () => window.__pdMain || app;
const typeset = () => { if (window.MathJax?.typesetPromise) window.MathJax.typesetPromise([view()]).catch(() => {}); }; // quiz screens render here, below the sign-in bar
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem("pd_" + k)) ?? d; } catch { return d; } },
  set(k, v) { localStorage.setItem("pd_" + k, JSON.stringify(v)); },
};
// Cryptographically secure shuffle (Fisher-Yates with crypto randomness).
const shuffle = (a) => {
  const arr = [...a];
  const randBelow = (n) => {
    const buf = new Uint32Array(1);
    const limit = Math.floor(0x100000000 / n) * n;
    let x;
    do { crypto.getRandomValues(buf); x = buf[0]; } while (x >= limit);
    return x % n;
  };
  for (let i = arr.length - 1; i > 0; i--) {
    const j = randBelow(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };

function showStats() {
  const s = store.get("stats", { answered: 0, correct: 0, mistakes: [] });
  const pct = s.answered ? Math.round(100 * s.correct / s.answered) : 0;
  statsEl.textContent = `${s.answered} answered · ${s.correct} correct (${pct}%) · ${s.mistakes.length} to redo`;
}

const groupOfQ = (q) => q.group || ((q.topic.split("· ")[1] || q.topic).replace(/^CPhO /, "").replace(/\s+P(\d)/, "-P$1").replace(/\s*P\d+(\(\d+\))?$/, (m) => m.split("(")[0]));
const partOfQ = (q) => q.part || Number((q.topic.match(/\((\d+)\)/) || [])[1] || 1);

function home() {
  sessionStorage.removeItem("pd_session");
  showStats();
  const intro = el("div", "card intro");
  intro.append(
    el("h2", null, "🌸 Hello and welcome to PhysicsDiablo! 🌸"),
    el("p", null, "We're so happy you're here! This is a calm, cozy little corner of the internet made just for gently practising physics at your own pace, with no pressure at all. Below you'll find a few friendly questions that our teachers picked out especially for you — just little puzzles to stretch your legs and warm up your brain. Take your time, make yourself comfortable, and remember there's no such thing as a wrong try here: every attempt makes you a tiny bit cleverer, and that's the whole point!"),
    el("p", null, "Choose a topic whenever you feel ready, answer as many or as few as you like, and afterwards you can peek at friendly worked explanations that show you exactly how each answer was found. You can redo your mistakes as many times as you wish — practice is supposed to be safe to try things in, that's what makes it fun. We're rooting for you, always. Have a lovely session! 💐"));

  const wrap = el("div");
  wrap.append(intro);
  // THE ONE AND ONLY MODE: a full long question (LQ), turned entirely into
  // MCQs. Every subpart is its own 10-option MCQ, in order, on one scroll
  // page. Each part depends on the ones before it, but no answer is ever
  // revealed until the whole question is submitted.
  const groupOf = groupOfQ, partOf = partOfQ;
  const groups = {};
  for (const q of BANK) (groups[groupOf(q)] ??= []).push(q);
  const groupNames = Object.keys(groups);
  const list = el("div", "card");
  list.append(el("h2", null, "PhysicsDiablo questions"),
    el("p", "meta", "Complete questions with all their parts, in order."));
  const nSel = el("select");
  [1, 2, 3].forEach(n => { const o = el("option", null, n === 1 ? "1 question" : n + " questions"); o.value = n; nSel.append(o); });
  const go = el("button", "action", "Start");
  go.onclick = () => {
    sessionStorage.removeItem("pd_session");
    const pickedGroups = shuffle(groupNames).slice(0, Math.min(+nSel.value, groupNames.length));
    const parts = pickedGroups.flatMap(g => groups[g].sort((a, b) => partOf(a) - partOf(b) || (a.partLabel || "").localeCompare(b.partLabel || "") || a.id - b.id));
    runQuiz(parts, `PhysicsDiablo questions: ${pickedGroups.join(", ")}`);
  };
  const row = el("div", "row");
  row.append(go);
  const s = store.get("stats", { mistakes: [] });
  const missed = BANK.filter(q => s.mistakes.includes(q.id));
  if (missed.length) {
    const redo = el("button", "secondary", `Redo mistakes (${missed.length})`);
    redo.onclick = () => {
      sessionStorage.removeItem("pd_session");
      // Redo whole questions, not isolated subparts: full official context,
      // figures and the buildup parts are needed to actually solve them.
      const groupsWithMistakes = [...new Set(missed.map(q => q.group))].sort();
      const parts = groupsWithMistakes.flatMap(g =>
        groups[g].sort((a, b) => partOf(a) - partOf(b) || (a.partLabel || "").localeCompare(b.partLabel || "") || a.id - b.id));
      runQuiz(parts, `Redo mistakes — full questions (${groupsWithMistakes.join(", ")})`);
    };
    row.append(redo);
  }
  list.append(el("label", null, "How many questions?"), nSel, row,
    el("span", "meta", `${groupNames.length} questions available.`));
  wrap.append(list);
  view().replaceChildren(wrap);
  typeset();
}

function runQuiz(qs, title, restore = null) {
  // Scroll style: every question on one page, pick freely, submit once at the end.
  const picks = restore?.picks ? [...restore.picks] : new Array(qs.length).fill(null);
  let submitted = !!restore?.submitted;
  let keyMapNow = restore?.keyMap || null;
  const saveSession = (keyMap = keyMapNow) => {
    try { sessionStorage.setItem("pd_session", JSON.stringify({
      ids: qs.map(q => q.id), title, picks, submitted,
      orders: cardEls.map(c => c._order), keyMap,
    })); } catch {}
  };

  const wrap = el("div");
  const head = el("div", "card quiz-head");
  const answeredEl = el("p", "meta", `0 of ${qs.length} answered`);
  const bar = el("div", "progress"); const fill = el("div"); fill.style.width = "0%"; bar.append(fill);
  head.append(el("h2", null, title || "📝 Physics practice"), answeredEl, bar);
  wrap.append(head);

  const updateProgress = () => {
    const n = picks.filter(p => p !== null).length;
    answeredEl.textContent = `${n} of ${qs.length} answered`;
    fill.style.width = (100 * n / qs.length) + "%";
    submitBtn.textContent = n === qs.length ? `Submit all ${qs.length} answers` : `Submit (${n}/${qs.length} answered)`;
  };

  const cardEls = [];
  let lastGroup = null, sheet = null;
  qs.forEach((q, qi) => {
    const g = groupOfQ(q);
    if (g !== lastGroup) {
      lastGroup = g;
      // One exam sheet per whole question (the endless-scroll homage to
      // the original SYSS layout remains underneath: sheets stack in one page).
      sheet = el("section", "sheet");
      const head = el("div", "sheet-head");
      const edition = { 2018: "35th", 2019: "36th", 2020: "37th" }[Number(g.slice(0, 4))] || "";
      head.append(el("div", "sheet-mast", `The ${edition} Chinese Physics Olympiad — Final — Theoretical Examination`),
        el("div", "sheet-title", `Problem ${g.split("-")[1]} · ${g.slice(0, 4)}`));
      if (q.context) head.append(el("p", "lq-context", q.context));
      if (q.contextImages) {
        const figs = el("div", "sheet-figs");
        for (const src of q.contextImages) {
          const f = el("figure", "figure");
          const img = el("img"); img.src = src; img.alt = "Figure extracted from the official paper"; img.loading = "lazy";
          f.append(img); figs.append(f);
        }
        head.append(figs);
      }
      sheet.append(head);
      wrap.append(sheet);
    }
    const card = el("article", "part-section");
    cardEls.push(card);
    const label = el("p", "part-label", q.partLabel || `(${partOfQ(q)})`);
    card.append(label, el("h3", null, q.q));
    sheet.append(card);
    if (q.image) {
      const fig = el("figure", "figure");
      const img = el("img"); img.src = q.image; img.alt = q.figureAlt || "";
      img.loading = "lazy";
      img.onerror = () => fig.replaceChildren(el("p", "meta", "(Figure could not be loaded.)"));
      fig.append(img);
      if (q.figureCaption) fig.append(el("figcaption", "meta", q.figureCaption));
      card.append(fig);
    }
    const opts = el("div", "options");
    // Shuffle option order on every run (diploma-barrier: correct slot moves).
    // picks[] stores the ORIGINAL option index; display letters follow position.
    const order = restore?.orders?.[qi] || shuffle(q.options.map((_, i) => i));
    card._order = order;
    order.forEach((idx, pos) => {
      const opt = q.options[idx];
      const text = typeof opt === "string" ? opt : (opt.text || "");
      const b = el("button", "option");
      b.append(el("span", "key", String.fromCharCode(65 + pos)));
      if (text) b.append(document.createTextNode(text));
      if (opt && typeof opt === "object" && opt.image) {
        const oi = el("img", "opt-img"); oi.src = opt.image; oi.alt = opt.alt || text; oi.loading = "lazy";
        b.append(oi);
      }
      b.dataset.orig = idx;
      if (picks[qi] === idx) b.classList.add("selected");
      b.onclick = () => {
        if (submitted) return;
        picks[qi] = idx;
        opts.querySelectorAll(".option").forEach(x => x.classList.remove("selected"));
        b.classList.add("selected"); b.classList.remove("right", "wrong");
        updateProgress(); saveSession();
      };
      opts.append(b);
    });
    const verdict = el("div", "verdict");
    card.append(opts, verdict);
    card._opts = opts; card._verdict = verdict;
  });

  const foot = el("div", "card submit-bar");
  const submitBtn = el("button", "action", "Submit");
  const homeBtn = el("button", "secondary", "Back to topics");
  homeBtn.onclick = home;
  const applyMarking = (keyMap) => {
    let correct = 0;
    qs.forEach((q, qi) => {
      const card = cardEls[qi], picked = picks[qi];
      const answer = keyMap[q.id].answer;
      const why = keyMap[q.id].why;
      if (picked === answer) correct++;
      card._opts.querySelectorAll(".option").forEach((b) => {
        const idx = Number(b.dataset.orig);
        b.disabled = true;
        if (idx === answer) b.classList.add("right");
        else if (idx === picked) b.classList.add("wrong");
        else b.classList.remove("selected");
      });
      const letterOf = (orig) => orig === null || orig === undefined ? "–" : String.fromCharCode(65 + card._order.indexOf(orig));
      card._verdict.replaceChildren(
        el("p", picked === answer ? "ok" : "badline",
          picked === null ? `— No answer (correct: ${letterOf(answer)})`
          : picked === answer ? "✓ Correct" : `✗ You chose ${letterOf(picked)} — correct: ${letterOf(answer)}`),
        el("p", "explain", why));
      card.classList.add(picked === answer ? "q-right" : "q-wrong");
    });
    const results = qs.map((q, qi) => ({ q, picked: picks[qi] }));
    const stats = store.get("stats", { answered: 0, correct: 0, mistakes: [] });
    stats.answered += results.length; stats.correct += correct;
    stats.mistakes = [...new Set([...stats.mistakes.filter(id => !results.some(r => r.picked === keyMap[r.q.id]?.answer)),
      ...results.filter(r => r.picked !== keyMap[r.q.id]?.answer).map(r => r.q.id)])];
    store.set("stats", stats); showStats();
    const pct = Math.round(100 * correct / results.length);
    head.replaceChildren(
      el("h2", null, pct >= 80 ? "🏆" : pct >= 50 ? "🎯" : "💪"),
      el("h2", null, `You scored ${correct}/${results.length} (${pct}%)`),
      el("p", "explain result-line", pct === 100 ? "Perfect set — flawless!" : pct >= 80 ? "Excellent work — scroll to review." : pct >= 50 ? "Solid — scroll to review the misses." : "Keep going — mistakes saved for redo."));
    submitBtn.textContent = "Submitted ✓"; submitBtn.disabled = true;
    if (![...foot.children].some(b => b.textContent === "New set")) {
      const again = el("button", "secondary", "New set");
      again.onclick = home;
      foot.append(again);
    }
    typeset();
    wrap.scrollIntoView({ behavior: "smooth" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  submitBtn.onclick = async () => {
    if (submitted) return;
    const unanswered = picks.filter(p => p === null).length;
    if (unanswered && !confirm(`${unanswered} question(s) unanswered — submit anyway?`)) return;
    submitted = true;
    try {
      const { results } = await callSubmitAnswers(qs.map((q, i) => ({ id: q.id, picked: picks[i] })));
      keyMapNow = Object.fromEntries(results.map(r => [r.id, r]));
      applyMarking(keyMapNow);
      saveSession(keyMapNow);
    } catch (e) {
      submitted = false;
      alert("Marking failed — please try again: " + e.message);
    }
  };
  foot.append(submitBtn, homeBtn);
  wrap.append(foot);
  view().replaceChildren(wrap);
  typeset();
  updateProgress();
  saveSession();
  if (submitted && restore?.keyMap) {
    // Restored an already-submitted run: repaint verdicts without re-marking.
    submitted = false;
    applyMarking(restore.keyMap);
    submitted = true;
  }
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
  (async () => {
    try {
      const snap = await getDocs(collection(db, "questions"));
      const docs = snap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => a.id - b.id);
      BANK = docs;
    } catch (e) { console.warn("Firestore questions unavailable:", e.message); }
    try {
      const saved = JSON.parse(sessionStorage.getItem("pd_session") || "null");
      if (saved?.ids?.length) {
        const byId = Object.fromEntries(BANK.map(q => [String(q.id), q]));
        const qs = saved.ids.map(id => byId[id]);
        if (qs.every(Boolean)) { runQuiz(qs, saved.title, saved); return; }
      }
    } catch {}
    origHome();
  })();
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
