// Shared helpers for the payment functions. Files starting with "_" are not routes on Vercel.
const crypto = require("crypto");

// Values pasted into the Vercel dashboard or piped from a shell can carry an invisible byte-order mark
// or stray whitespace, which breaks the Stripe Authorization header. Clean them once, before any use.
for (const k of ["STRIPE_SECRET_KEY", "STRIPE_PRICE_ID", "UNLOCK_SECRET", "SITE_URL", "TRI_PAYMENT_LINK_ID", "DRI_PAYMENT_LINK_ID", "THR_PAYMENT_LINK_ID", "MOG_PAYMENT_LINK_ID", "GIFT_PAYMENT_LINK_ID", "ALL_PAYMENT_LINK_ID", "OWNER_CODE"]) {
  if (typeof process.env[k] === "string") process.env[k] = process.env[k].replace(/^﻿+/, "").trim();
}

// Unlock tokens are "<stripe session id>.<HMAC signature>", so only this server can mint them.
function sign(sessionId) {
  const secret = process.env.UNLOCK_SECRET;
  if (!secret) throw new Error("UNLOCK_SECRET is not set");
  const sig = crypto.createHmac("sha256", secret).update("unlimited:" + sessionId).digest("base64url");
  return `${sessionId}.${sig}`;
}

function verify(token) {
  if (typeof token !== "string" || token.length > 500) return false;
  const i = token.lastIndexOf(".");
  if (i < 1) return false;
  let expected;
  try { expected = sign(token.slice(0, i)); } catch (e) { return false; }
  const a = Buffer.from(expected), b = Buffer.from(token);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

// Minimal Stripe REST client (no npm package needed).
async function stripe(path, { method = "GET", form } = {}) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set");
  const res = await fetch("https://api.stripe.com/v1/" + path, {
    method,
    headers: Object.assign(
      { Authorization: "Bearer " + key },
      form ? { "Content-Type": "application/x-www-form-urlencoded" } : {}
    ),
    body: form ? new URLSearchParams(form).toString() : undefined,
  });
  const data = await res.json();
  if (!res.ok) throw new Error((data.error && data.error.message) || "Stripe error");
  return data;
}

function siteUrl(req) {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/+$/, "");
  const proto = req.headers["x-forwarded-proto"] || "https";
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  return `${proto}://${host}`;
}

module.exports = { sign, verify, stripe, siteUrl };

// Each game has its own pass. Mogillion purchases come from the Payment Link whose id is MOG_PAYMENT_LINK_ID,
// and Mogillion tokens are signed with a "mog:" prefix so a Merrillion pass can't unlock Mogillion (or the reverse).
function gameOf(req) {
  const g = (req.query && req.query.game) || (req.body && req.body.game);
  return g === "mogillion" || g === "trillion" || g === "drillion" || g === "thrillion" ? g : "merrillion";
}
function scopeId(game, id) { return game === "all" ? "all:" + id : game === "mogillion" ? "mog:" + id : game === "trillion" ? "tri:" + id : game === "drillion" ? "dri:" + id : game === "thrillion" ? "thr:" + id : String(id); }
function tokenGame(token) { const t = String(token); return t.startsWith("all:") ? "all" : t.startsWith("mog:") ? "mogillion" : t.startsWith("tri:") ? "trillion" : t.startsWith("dri:") ? "drillion" : t.startsWith("thr:") ? "thrillion" : "merrillion"; }
// Thrillion pass link (shown on the site as the Stripe Payment Link below). THR_PAYMENT_LINK_ID wins when set;
// otherwise the id is resolved once by matching this URL in the payment_links list, like the gift / all links.
const THR_URL = "https://buy.stripe.com/5kQ7sN3HxazEdOTe5Jg7e07";
let thrLinkId = null;
async function thrLink() {
  if (process.env.THR_PAYMENT_LINK_ID) return process.env.THR_PAYMENT_LINK_ID;
  if (thrLinkId) return thrLinkId;
  const list = await stripe("payment_links?limit=100");
  for (const l of list.data || []) if (l.url === THR_URL) { thrLinkId = l.id; break; }
  return thrLinkId || "";
}
function sessionGame(s) {
  const mog = process.env.MOG_PAYMENT_LINK_ID, tri = process.env.TRI_PAYMENT_LINK_ID, dri = process.env.DRI_PAYMENT_LINK_ID;
  if (mog && s && s.payment_link === mog) return "mogillion";
  if (tri && s && s.payment_link === tri) return "trillion";
  if (dri && s && s.payment_link === dri) return "drillion";
  const thr = process.env.THR_PAYMENT_LINK_ID || thrLinkId;
  if (thr && s && s.payment_link === thr) return "thrillion";
  return "merrillion";
}
module.exports.gameOf = gameOf;
module.exports.scopeId = scopeId;
module.exports.tokenGame = tokenGame;
module.exports.sessionGame = sessionGame;
module.exports.thrLink = thrLink;

// Gift and All Games Pass links. Ids come from GIFT_PAYMENT_LINK_ID / ALL_PAYMENT_LINK_ID when set;
// otherwise they are resolved once by matching the public payment link URLs, then cached in module scope.
const GIFT_URL = "https://buy.stripe.com/14A28t3Hx0Z4bGL7Hlg7e05";
const ALL_URL = "https://buy.stripe.com/fZuaEZ3HxbDIaCH1iXg7e06";
let linkIds = null;
async function resolveLinks() {
  if (linkIds) return linkIds;
  let gift = process.env.GIFT_PAYMENT_LINK_ID || "", all = process.env.ALL_PAYMENT_LINK_ID || "";
  if (!gift || !all) {
    const list = await stripe("payment_links?limit=100");
    for (const l of list.data || []) {
      if (!gift && l.url === GIFT_URL) gift = l.id;
      if (!all && l.url === ALL_URL) all = l.id;
    }
  }
  if (gift && all) linkIds = { gift, all };   // only cache a complete answer
  return { gift, all };
}
// "gift" | "all" | "" for a checkout session
async function sessionKind(s) {
  const { gift, all } = await resolveLinks();
  if (s && s.payment_link) {
    if (gift && s.payment_link === gift) return "gift";
    if (all && s.payment_link === all) return "all";
  }
  return "";
}
module.exports.resolveLinks = resolveLinks;
module.exports.sessionKind = sessionKind;
