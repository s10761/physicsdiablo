# PhysicsDiablo

Local-first MCQ physics practice site: real Chinese Physics Olympiad (CPhO)
long questions, every subpart turned into a 10-option MCQ, in order, with
nothing revealed until the whole question is submitted.

## Structure

```
index.html · css/style.css
js/app.js        home + random whole-question runs + marking UI
js/config.js     Firebase web config, ALLOWED_DOMAINS, MARKING_WORKER_URL
js/fb.js         Firebase Auth/Firestore + Cloudflare Worker call
js/questions.js  the bank (69 questions / 21 long questions, 2018-2020)
assets/          figures EXTRACTED from official PDFs
worker/          Cloudflare Worker (server-side marking, keys in KV)
functions/       Firebase Function alternative (needs Blaze; not deployed)
firestore.rules  Firestore security rules
tools/admin.mjs  local bulk-seed admin CLI
AGENTS.md        local agent handoff (gitignored)
```

## Auth & marking

- Google sign-in via Firebase Auth, restricted to `@syss.edu.hk`.
- Questions come from Firestore `questions` (no answers). The public
  `js/questions.js` ships question text/figures only — answer keys and
  explanations live solely in Firestore `answerKeys` + Cloudflare KV.
- On submit, picks + Firebase ID token go to
  `https://physicsdiablo-marking.s10761.workers.dev/submit`, which verifies
  the token, reads answer keys from Cloudflare KV, and returns verdicts +
  explanations.

## Admin CLI (local only)

Run in `~/physicsdiablo` with `gcloud` and `cf` logged in (reads local gitignored `diablo-all.json`):

```bash
node tools/admin.mjs status                  # bank overview
node tools/admin.mjs check                   # compare local vs Firestore vs KV
node tools/admin.mjs seed                    # seed everything to both backends
node tools/admin.mjs seed --kv --only=93,94  # only KV, only ids 93,94
node tools/admin.mjs delete 85               # remove an id from all backends
```

Never commit answer keys or credentials (`worker/keys.json`, `AGENTS.md`
and any token file are gitignored).
