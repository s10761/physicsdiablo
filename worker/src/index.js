// PhysicsDiablo marking worker (Cloudflare, free tier).
// Holds answer keys in KV (server-side only), verifies the student's
// Firebase ID token, and returns verdicts for submitted picks only.
const PROJECT_ID = "physicsdiablo";
const ALLOWED_DOMAIN = "@syss.edu.hk";
// Firebase ID tokens are signed by securetoken@system.gserviceaccount.com,
// NOT by the generic OAuth2 certs endpoint.
const CERTS_URL = "https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com";

let certCache = null;
async function getCerts(bust = false) {
  if (!bust && certCache && certCache.expires > Date.now()) return certCache.keys;
  const url = bust ? `${CERTS_URL}?t=${Date.now()}` : CERTS_URL;
  const res = await fetch(url);
  if (!res.ok) throw new Error("cert fetch failed");
  const keys = (await res.json()).keys || [];
  // Short TTL: Google rotates keys without waiting for old cache-control.
  certCache = { keys, expires: Date.now() + 60 * 1000 };
  return keys;
}

const b64url = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(s.length / 4) * 4, "=")), (c) => c.charCodeAt(0));
const decodePart = (s) => JSON.parse(new TextDecoder().decode(b64url(s)));

async function verifyFirebaseToken(token, retry = true) {
  const parts = token.split(".");
  if (parts.length !== 3) throw new Error("bad token");
  const header = decodePart(parts[0]), payload = decodePart(parts[1]);
  let key = (await getCerts()).find((k) => k.kid === header.kid);
  if (!key && retry) {
    // Google rotates signing keys: bypass cache and refetch once.
    certCache = null;
    key = (await getCerts(true)).find((k) => k.kid === header.kid);
  }
  if (!key) throw new Error("unknown kid");
  const cryptoKey = await crypto.subtle.importKey("JWK", key, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
  const ok = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", cryptoKey, b64url(parts[2]), new TextEncoder().encode(parts[0] + "." + parts[1]));
  if (!ok) throw new Error("bad signature");
  const now = Math.floor(Date.now() / 1000);
  if (payload.aud !== PROJECT_ID) throw new Error("bad audience");
  if (payload.iss !== `https://securetoken.google.com/${PROJECT_ID}`) throw new Error("bad issuer");
  if (!payload.exp || payload.exp < now) throw new Error("expired");
  if (!payload.email_verified || !(payload.email || "").toLowerCase().endsWith(ALLOWED_DOMAIN)) throw new Error("not a verified SYSS student");
  return payload;
}

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Max-Age": "86400",
};
const json = (data, status = 200) => Response.json(data, { status, headers: CORS });

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
    if (request.method === "GET" && url.pathname === "/") {
      return json({ ok: true, service: "physicsdiablo-marking" });
    }
    if (request.method !== "POST" || url.pathname !== "/submit") {
      return json({ error: "not found" }, 404);
    }
    const auth = request.headers.get("Authorization") || "";
    if (!auth.startsWith("Bearer ")) return json({ error: "sign in required" }, 401);
    let user;
    try { user = await verifyFirebaseToken(auth.slice(7)); }
    catch (e) { return json({ error: "invalid token: " + e.message }, 401); }

    let body;
    try { body = await request.json(); } catch { return json({ error: "bad json" }, 400); }
    const picks = body?.picks;
    if (!Array.isArray(picks) || !picks.length || picks.length > 100) {
      return json({ error: "picks must be a non-empty array" }, 400);
    }
    const results = [];
    for (const p of picks) {
      const id = String(p?.id || "");
      const picked = p?.picked ?? null;
      if (!id || !(picked === null || (Number.isInteger(picked) && picked >= 0 && picked <= 9))) {
        return json({ error: "bad pick" }, 400);
      }
      const raw = await env.ANSWERKEYS.get(id);
      if (!raw) return json({ error: `unknown question ${id}` }, 404);
      const { answer, why } = JSON.parse(raw);
      results.push({ id, picked, correct: picked === answer, answer, why: why || "" });
    }
    return json({ results, email: user.email });
  },
};
