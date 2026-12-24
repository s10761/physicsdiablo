#!/usr/bin/env node
// Local admin CLI for PhysicsDiablo — bulk seed from js/questions.js to
// Firestore + Cloudflare KV. Never prints tokens or answer keys.
// Usage:
//   node tools/admin.mjs status
//   node tools/admin.mjs seed [--firestore] [--kv] [--only 93,94]
//   node tools/admin.mjs delete <id...>
//   node tools/admin.mjs check
//
// Requires: gcloud auth (for Firestore admin REST) and cf auth
// (CLOUDFLARE_API_TOKEN from ~/.config/cloudflare/config/default.json).
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";
// Local full bank (gitignored) carries answers; public js/questions.js does not.
const QUESTIONS = JSON.parse(readFileSync(new URL("../diablo-all.json", import.meta.url), "utf8"));
import os from "node:os";

const PROJECT = "physicsdiablo";
const NS = "951551c7a9ba4fba9b3217089c8786cf";         // physicsdiablo-answerkeys
const ACCOUNT = "b5359362b9b1360353a3e7b42bb4de12";
const FS = `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents`;
const KV = `https://api.cloudflare.com/client/v4/accounts/${ACCOUNT}/storage/kv/namespaces/${NS}`;

const gcloudToken = () => execFileSync("gcloud", ["auth", "print-access-token"], { encoding: "utf8" }).trim();
const cfToken = () => JSON.parse(readFileSync(path.join(os.homedir(), ".config/cloudflare/config/default.json"), "utf8")).oauth_token;

async function api(url, { method = "GET", token, body } = {}) {
  const res = await fetch(url, {
    method,
    headers: { Authorization: `Bearer ${token}`, "x-goog-user-project": PROJECT, ...(body ? { "Content-Type": "application/json" } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let data; try { data = JSON.parse(text); } catch { data = text; }
  if (!res.ok) throw new Error(`${method} ${url.split("?")[0]} -> ${res.status}: ${typeof data === "object" ? (data.error?.message || JSON.stringify(data)) : data}`);
  return data;
}

const val = (v) => {
  if (typeof v === "string") return { stringValue: v };
  if (typeof v === "number") return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
  if (Array.isArray(v)) return { arrayValue: { values: v.map(val) } };
  throw new Error(`Unsupported field type: ${typeof v}`);
};

const fieldsOf = (q) => {
  const f = { topic: val(q.topic), q: val(q.q), options: val(q.options), numId: val(q.id) };
  for (const k of ["group", "part", "context", "image", "figureAlt", "figureCaption"]) if (q[k] !== undefined) f[k] = val(q[k]);
  return f;
};

const [cmd, ...args] = process.argv.slice(2);
const flag = (name) => args.includes(name);
const only = args.find(a => a.startsWith("--only="))?.slice(7)?.split(",").map(Number);
const targets = only ? QUESTIONS.filter(q => only.includes(q.id)) : QUESTIONS;

if (cmd === "status") {
  const groups = {};
  for (const q of QUESTIONS) (groups[q.group || q.topic] ??= []).push(q.id);
  console.log(`local bank: ${QUESTIONS.length} questions, ${Object.keys(groups).length} LQs`);
  console.log(`ids: ${QUESTIONS[0].id}..${QUESTIONS.at(-1).id}`);
  console.log(`context blocks: ${QUESTIONS.filter(q => q.context).length}, figures: ${QUESTIONS.filter(q => q.image).length}`);
} else if (cmd === "seed") {
  const doFS = flag("--firestore") || !flag("--kv");
  const doKV = flag("--kv") || !flag("--firestore");
  const gt = doFS ? gcloudToken() : null;
  const ct = doKV ? cfToken() : null;
  let n = 0;
  for (const q of targets) {
    if (doFS) {
      await api(`${FS}/questions/${q.id}`, { method: "PATCH", token: gt, body: { fields: fieldsOf(q) } });
      await api(`${FS}/answerKeys/${q.id}`, { method: "PATCH", token: gt, body: { fields: { answer: val(q.answer), why: val(q.why) } } });
    }
    if (doKV) {
      await api(`${KV}/values/${q.id}`, { method: "PUT", token: ct, body: { answer: q.answer, why: q.why } });
    }
    n++;
  }
  console.log(`seeded ${n} question(s): firestore=${doFS} kv=${doKV}`);
} else if (cmd === "delete") {
  const ids = args.filter(a => /^\d+$/.test(a)).map(Number);
  if (!ids.length) throw new Error("usage: node tools/admin.mjs delete <id...>");
  const gt = gcloudToken(), ct = cfToken();
  for (const id of ids) {
    for (const coll of ["questions", "answerKeys"]) {
      try { await api(`${FS}/${coll}/${id}`, { method: "DELETE", token: gt }); } catch {}
    }
    try { await api(`${KV}/values/${id}`, { method: "DELETE", token: ct }); } catch {}
  }
  console.log(`deleted ${ids.length} id(s) from Firestore + KV: ${ids.join(",")}`);
} else if (cmd === "check") {
  const gt = gcloudToken(), ct = cfToken();
  const fsDocs = await api(`${FS}/questions?pageSize=500`, { token: gt });
  const kvKeys = await api(`${KV}/keys?limit=1000`, { token: ct });
  const fsIds = new Set((fsDocs.documents || []).map(d => Number(d.name.split("/").pop())));
  const kvIds = new Set((kvKeys.result || kvKeys.keys || []).map(k => Number(k.name)));
  const localIds = new Set(QUESTIONS.map(q => q.id));
  const diff = (a, b) => [...a].filter(x => !b.has(x)).sort((x, y) => x - y);
  console.log(`local=${localIds.size} firestore=${fsIds.size} kv=${kvIds.size}`);
  console.log("missing in Firestore:", diff(localIds, fsIds));
  console.log("missing in KV:", diff(localIds, kvIds));
  console.log("extra in Firestore:", diff(fsIds, localIds));
  console.log("extra in KV:", diff(kvIds, localIds));
} else if (cmd === "users") {
  const gt = gcloudToken();
  const data = await api("https://identitytoolkit.googleapis.com/v1/projects/physicsdiablo/accounts:query",
    { method: "POST", token: gt, body: { limit: 1000 } });
  console.log(`Firebase Auth users: ${data.recordsCount || 0}`);
  for (const u of data.userInfo || []) {
    const last = u.lastLoginAt ? new Date(Number(u.lastLoginAt)).toISOString() : "-";
    console.log(`  ${u.email} | ${u.displayName || ""} | last login ${last}`);
  }
} else {
  console.log("usage: node tools/admin.mjs status | seed [--firestore] [--kv] [--only=ID,...] | delete ID... | check | users");
}
