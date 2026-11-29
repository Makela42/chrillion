// One-off: set the Thrillion payment link's after-payment redirect. Deleted right after use.
const NONCE = "49e5e1e98be65f8a8b1f806dbc87ec26";
const LINKS = { "https://buy.stripe.com/5kQ7sN3HxazEdOTe5Jg7e07": "https://www.merrillion.site/thrillion/?session_id={CHECKOUT_SESSION_ID}" };
async function s(path, body) {
  const r = await fetch("https://api.stripe.com/v1/" + path, { method: body ? "POST" : "GET",
    headers: { Authorization: "Bearer " + process.env.STRIPE_SECRET_KEY, "Content-Type": "application/x-www-form-urlencoded" },
    body: body ? new URLSearchParams(body).toString() : undefined });
  return r.json();
}
module.exports = async (req, res) => {
  if ((req.query || {}).n !== NONCE) return res.status(404).end();
  const out = {}; const list = await s("payment_links?limit=100");
  for (const pl of (list.data || [])) {
    if (!LINKS[pl.url]) continue;
    const u = await s("payment_links/" + pl.id, { "after_completion[type]": "redirect", "after_completion[redirect][url]": LINKS[pl.url] });
    out[pl.url] = { ok: !u.error, redirect: u.after_completion && u.after_completion.redirect && u.after_completion.redirect.url, err: u.error && u.error.message };
  }
  out.found = Object.keys(out).length; res.json(out);
};
