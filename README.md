# PhysicsDiablo — MCQ practice with Google sign-in

Static site (`index.html`, `css/`, `js/`) + Firebase Authentication.
Questions live in `js/questions.js` (edit freely). The login gate stops
casual visitors; note questions are still in client JS, so this is
access control for the UI, not secrecy for the answers. For real
answer protection, move questions/keys to Firestore behind rules +
Cloud Functions (as the reference SYSS site does).

## One-time setup (free Firebase project)

1. console.firebase.google.com → create project (any name).
2. Build → Authentication → Get started → enable **Google** sign-in.
   Add your site domain under Authentication → Settings → Authorized domains
   (e.g. `localhost`, and your hosting domain).
3. Project settings → Your apps → `</>` Web → register app → copy the
   config values into `js/config.js` (`apiKey`, `authDomain`, `projectId`,
   `storageBucket`, `messagingSenderId`, `appId`).
4. Build → Firestore → create database → paste `firestore.rules` into
   Rules and Publish (or `firebase deploy --only firestore:rules`).
5. Firestore → Start collection `members` → add one document per allowed
   student, document ID = their email in lower case (no fields needed).
6. Optional: restrict domains in `js/config.js` (`ALLOWED_DOMAINS`).
7. Serve: `python3 -m http.server 8080` (popup sign-in works on localhost).

## How the gate works

`js/app.js` listens to Firebase `onAuthStateChanged`: no user → sign-in
screen only; signed-in user not in `members/{email}` → access-denied
screen; member → quiz UI + sign-out. `firestore.rules` re-enforces
membership server-side for any future Firestore data.
