/*
  Thrillion "Your Trophy Cabinet": 32 medal slots on four shelves. Each finished daily run wins the next medal,
  with a metal chosen by score (out of 700).
  window.AdventTree.render(el, [{day, kind}], {newDay, compact}) ; .kindFor(points)
  (The old "advent tree" API name is kept so game.js can stay generic.)
  Kinds: bronze (<250), silver (250-399), gold (400-499), platinum (500-599), diamond (600+).
*/
(() => {
  "use strict";

  const KINDS = ["bronze", "silver", "gold", "platinum", "diamond"];
  const NAMES = { bronze: "Bronze", silver: "Silver", gold: "Gold", platinum: "Platinum", diamond: "Diamond" };
  const COLORS = { bronze: "#c98a4b", silver: "#b8c0cc", gold: "#e0a92b", platinum: "#dfe8ef", diamond: "#8fd8ef" };
  const LEGACY = { amalgam: "bronze", composite: "silver", porcelain: "gold", common: "bronze", bluechip: "silver", growth: "gold", unicorn: "platinum", trillion: "diamond" };
  const RARE_FROM = 3; // platinum and diamond count as "rare"
  const INK = "#14213d", WOOD = "#8a5a2b", WOODD = "#5e3b1b";

  function kindFor(points) {
    const p = Number(points) || 0;
    if (p >= 600) return "diamond";
    if (p >= 500) return "platinum";
    if (p >= 400) return "gold";
    if (p >= 250) return "silver";
    return "bronze";
  }
  const norm = (k) => (KINDS.indexOf(k) >= 0 ? k : LEGACY[k] || "bronze");

  const CSS = `
.tr-wrap{width:100%}
.tr-svg{display:block;width:100%;height:auto;overflow:visible}
.tr-cap{margin-top:6px;font:500 13px var(--font-mono,ui-monospace,monospace);letter-spacing:.02em;color:var(--muted,#4d5b73);text-align:center}
.tr-cap b{color:var(--ink,#14213d)}
.tr-legend{display:flex;flex-wrap:wrap;gap:4px 12px;justify-content:center;margin-top:8px;font:600 12px var(--font-body,sans-serif);color:var(--muted,#4d5b73)}
.tr-legend span{display:inline-flex;align-items:center;gap:5px}
.tr-legend i{width:10px;height:10px;border-radius:50%;display:inline-block;border:2px solid #14213d;box-sizing:content-box}
.tr-new{transform-box:fill-box;transform-origin:center;animation:tr-pop .8s cubic-bezier(.2,1.4,.4,1) both}
.tr-spark{transform-box:fill-box;transform-origin:center;animation:tr-twinkle 1.6s ease-in-out infinite}
.tr-spark.b{animation-delay:.5s}
@keyframes tr-pop{0%{transform:scale(.3);opacity:0}60%{transform:scale(1.25);opacity:1}100%{transform:scale(1);opacity:1}}
@keyframes tr-twinkle{0%,100%{transform:scale(.2) rotate(0);opacity:0}50%{transform:scale(1) rotate(45deg);opacity:1}}
@media (prefers-reduced-motion:reduce){.tr-new,.tr-spark{animation:none}.tr-spark{opacity:1;transform:none}}
`;
  function injectCss() {
    if (document.getElementById("tree-css")) return;
    const s = document.createElement("style");
    s.id = "tree-css";
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  const f1 = (n) => n.toFixed(1);
  // 8 columns x 4 shelves, in a 340 x 216 box
  const COLW = 40, X0 = 20, SH = [50, 100, 150, 200];

  function slot(i, filled, isNew) {
    const col = i % 8, row = Math.floor(i / 8);
    const cx = X0 + COLW * col + COLW / 2 - 2, base = SH[row];
    const cy = base - 17;
    let g = `<g transform="translate(${f1(cx)} ${f1(cy)})"><g${isNew ? ' class="tr-new"' : ""}>`;
    if (!filled) {
      g += `<circle r="11" fill="rgba(20,33,61,.12)" stroke="${INK}" stroke-opacity=".35" stroke-width="1.4" stroke-dasharray="3 3"/>`;
    } else {
      const col2 = COLORS[filled.kind];
      g += `<path d="M-7 -19 H-1 L1 -8 H-5Z" fill="#ff6b3d" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/><path d="M7 -19 H1 L-1 -8 H5Z" fill="#2f7d4f" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/>`;
      g += `<circle r="11.5" fill="${col2}" stroke="${INK}" stroke-width="1.8"/><circle r="7.4" fill="none" stroke="${INK}" stroke-opacity=".45" stroke-width="1.2"/>`;
      if (filled.kind === "diamond") g += `<path d="M0 -6 L5 0 L0 6 L-5 0Z" fill="#e8fbff" stroke="#2b6fb0" stroke-width="1.2" stroke-linejoin="round"/>`;
      else g += `<path d="M-4 -2 Q-3 -6 0 -6" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><path d="M0 -4 L1.4 -0.8 L4.6 -0.5 L2.2 1.6 L3 4.8 L0 3 L-3 4.8 L-2.2 1.6 L-4.6 -0.5 L-1.4 -0.8Z" fill="${INK}" fill-opacity=".55"/>`;
    }
    g += `</g></g>`;
    if (isNew) {
      g += `<g fill="#e0a92b" stroke="${INK}" stroke-width=".8" transform="translate(${f1(cx)} ${f1(cy)})"><path class="tr-spark" d="M-14 -14 l1.6 3.4 3.4 1.6 -3.4 1.6 -1.6 3.4 -1.6 -3.4 -3.4 -1.6 3.4 -1.6z"/><path class="tr-spark b" d="M14 8 l1.2 2.6 2.6 1.2 -2.6 1.2 -1.2 2.6 -1.2 -2.6 -2.6 -1.2 2.6 -1.2z"/></g>`;
    }
    return g;
  }

  function render(el, list, opts) {
    opts = opts || {};
    injectCss();
    list = Array.isArray(list) ? list : [];
    const compact = !!opts.compact;
    const shown = list.slice(-32);
    let body = `<rect x="6" y="2" width="328" height="212" rx="8" fill="#1d2f52" stroke="${INK}" stroke-width="2.4"/><rect x="12" y="8" width="316" height="200" rx="5" fill="#243a63"/>`;
    SH.forEach((y) => { body += `<rect x="10" y="${y}" width="320" height="6" rx="2" fill="${WOOD}" stroke="${WOODD}" stroke-width="1.2"/>`; });
    for (let i = 0; i < 32; i++) {
      const o = shown[i];
      body += slot(i, o ? { kind: norm(o.kind), day: o.day } : null, !!(o && opts.newDay && o.day === opts.newDay));
    }
    const count = list.length;
    const rare = shown.filter((o) => KINDS.indexOf(norm(o.kind)) >= RARE_FROM).length;
    const cap = count === 0
      ? "Finish a run to win your first medal"
      : `<b>${Math.min(count, 32)}</b> of 32 medals won${rare ? ` · <b>${rare}</b> rare` : ""}`;
    const tally = {};
    shown.forEach((o) => { const k = norm(o.kind); tally[k] = (tally[k] || 0) + 1; });
    const legend = KINDS.filter((k) => tally[k]).map((k) => `<span><i style="background:${COLORS[k]}"></i>${NAMES[k]} ${tally[k]}</span>`).join("");
    el.innerHTML = `<div class="tr-wrap${compact ? " tr-compact" : ""}"><svg class="tr-svg" viewBox="0 0 340 216" role="img" aria-label="Trophy cabinet: ${Math.min(count, 32)} of 32 medals won">${body}</svg><div class="tr-cap">${cap}</div>` +
      (legend && !compact ? `<div class="tr-legend">${legend}</div>` : "") + `</div>`;
  }

  window.AdventTree = { render, kindFor, KINDS, NAMES };
})();
