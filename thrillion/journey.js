/* Journey: progress through the 7 prompts (0-700 pts) as a ball rolling along 7 track markers that light up (sparkle). */
(() => {
  "use strict";
  const MAX = 700, N = 7, CELL = 40, VW = N * CELL, VH = 58;
  const INK = "#14213d", ENAMEL = "url(#jtx-coral)", PLAQUE = "url(#jtx-navy)", SLIME = "#9aa6b5", TEAL = "#2f7d4f", BLUE = "#2b6fb0", GOLD = "#e0a92b";
  const MILESTONES = [
    { points: 50, name: "Rookie of the Day", label: "Rookie of the Day", sprite: "tooth" },
    { points: 150, name: "Starter", label: "Starter", sprite: "tooth" },
    { points: 280, name: "All-Star", label: "All-Star", sprite: "tooth" },
    { points: 420, name: "MVP", label: "MVP", sprite: "tooth" },
    { points: 560, name: "Hall of Famer", label: "Hall of Famer", sprite: "tooth" },
  ];

  const CSS = `
.journey{position:relative;width:100%;max-width:640px;margin:0 auto;padding:0 14px;box-sizing:border-box;font-family:var(--font-body,system-ui,sans-serif);user-select:none}
.journey .j-svg{display:block;width:100%;height:auto;overflow:visible}
.journey .j-spark{opacity:0;transform-box:fill-box;transform-origin:center}
.journey .j-t.on .j-spark{opacity:0}
.journey .j-t:not(.on) .j-shape{opacity:.5}
.journey .j-t.pop .j-spark{animation:j-spark .9s ease-out}
.journey .j-t.pop .j-body{transform-box:fill-box;transform-origin:50% 100%;animation:j-bounce .6s cubic-bezier(.3,1.6,.5,1)}
.journey .j-row{display:flex;justify-content:space-between;margin-top:2px;font:600 12px/14px var(--font-mono,ui-monospace,monospace);letter-spacing:.02em}
.journey .j-pts{font-variant-numeric:tabular-nums}
.journey .j-next{opacity:.85}
@keyframes j-spark{0%{opacity:1;transform:scale(.2) rotate(0)}50%{opacity:1;transform:scale(1.3) rotate(45deg)}100%{opacity:0;transform:scale(.6) rotate(90deg)}}
@keyframes j-bounce{0%{transform:scale(.8)}50%{transform:scale(1.15)}100%{transform:scale(1)}}
@media (min-width:600px){.journey .j-row{font-size:13px}}
@media (prefers-reduced-motion:reduce){.journey .j-t.pop .j-spark,.journey .j-t.pop .j-body{animation:none}}
`;

  const reduced = () => !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  const ease = (t) => 1 - Math.pow(1 - t, 3);
  const reachedAt = (p) => { let m = null; for (const x of MILESTONES) if (p >= x.points) m = x; return m; };

  let el = null, brushEl, ptsEl, nextEl, teeth = [], shown = 0, target = 0, raf = 0, lit = [];

  function injectCss() {
    if (document.getElementById("journey-css")) return;
    const s = document.createElement("style");
    s.id = "journey-css";
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  const TOOTH = "M-12 40 L-6 14 H6 L12 40 Z";
  function toothSvg(i) {
    const cx = (i + 0.5) * CELL;
    return `<g class="j-t" data-i="${i}" transform="translate(${cx} 0)"><g class="j-body">` +
      `<path class="j-shape" d="${TOOTH}" fill="${PLAQUE}" stroke="rgba(20,33,61,.55)" stroke-width="1.4" stroke-linejoin="round"/>` +
      `<path d="M-5 17 L-9 38" stroke="rgba(255,255,255,.6)" stroke-width="2.4" stroke-linecap="round" fill="none"/>` +
      `<g class="j-plaque"><path d="M-8 26H8M-10 33H10" stroke="rgba(20,33,61,.35)" stroke-width="2" stroke-linecap="round" fill="none"/></g></g>` +
      `<path class="j-spark" d="M0 12 Q0 22 10 22 Q0 22 0 32 Q0 22 -10 22 Q0 22 0 12Z" fill="${GOLD}" stroke="${INK}" stroke-width="1" transform="translate(0 -4)"/></g>`;
  }

  function render(v, announce) {
    const frac = Math.max(0, Math.min(1, v / MAX));
    brushEl.setAttribute("transform", `translate(${(frac * VW).toFixed(1)} 0)`);
    ptsEl.textContent = Math.round(v) + " pts";
    el.setAttribute("aria-valuenow", String(Math.round(v)));
    teeth.forEach((t, i) => {
      const on = frac >= (i + 0.5) / N - 1e-9 && v > 0;
      if (on && !lit[i]) {
        lit[i] = true;
        t.el.classList.add("on");
        t.shape.setAttribute("fill", ENAMEL);
        t.plaque.setAttribute("display", "none");
        if (announce && !reduced()) { t.el.classList.remove("pop"); void t.el.getBoundingClientRect(); t.el.classList.add("pop"); }
      } else if (!on && lit[i]) {
        lit[i] = false;
        t.el.classList.remove("on", "pop");
        t.shape.setAttribute("fill", PLAQUE);
        t.plaque.removeAttribute("display");
      }
    });
    const nxt = MILESTONES.find((m) => v < m.points);
    nextEl.textContent = nxt ? Math.max(0, Math.ceil(nxt.points - v)) + " to " + nxt.label : MILESTONES[MILESTONES.length - 1].label + " reached!";
  }

  function set(points, animate) {
    if (!el) return;
    target = Math.max(0, Math.min(MAX, Number(points) || 0));
    cancelAnimationFrame(raf);
    if (animate === false || reduced()) { shown = target; render(shown, animate !== false); return; }
    const from = shown, dist = target - from;
    if (!dist) return;
    const dur = Math.min(1400, 500 + Math.abs(dist) * 5), t0 = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - t0) / dur);
      shown = from + dist * ease(t);
      render(shown, true);
      if (t < 1) { brushEl.setAttribute("transform", brushEl.getAttribute("transform").replace(/ 0\)$/, ` ${(Math.sin(now / 35) * 1.6).toFixed(1)})`)); raf = requestAnimationFrame(step); }
      else { shown = target; render(shown, true); }
    };
    raf = requestAnimationFrame(step);
  }

  function mount(container) {
    injectCss();
    if (el) el.remove();
    el = document.createElement("div");
    el.className = "journey";
    el.setAttribute("role", "progressbar");
    el.setAttribute("aria-label", "Match progress");
    el.setAttribute("aria-valuemin", "0");
    el.setAttribute("aria-valuemax", String(MAX));
    let svg = `<svg class="j-svg" viewBox="-22 0 ${VW + 54} ${VH}" aria-hidden="true"><defs><pattern id="jtx-coral" patternUnits="userSpaceOnUse" width="90" height="90"><image href="tx-coral.jpg" width="90" height="90" preserveAspectRatio="xMidYMid slice"/></pattern><pattern id="jtx-chalk" patternUnits="userSpaceOnUse" width="90" height="90"><image href="tx-chalk.jpg" width="90" height="90" preserveAspectRatio="xMidYMid slice"/></pattern><pattern id="jtx-navy" patternUnits="userSpaceOnUse" width="90" height="90"><image href="tx-navy.jpg" width="90" height="90" preserveAspectRatio="xMidYMid slice"/></pattern><pattern id="jtx-green" patternUnits="userSpaceOnUse" width="90" height="90"><image href="tx-green.jpg" width="90" height="90" preserveAspectRatio="xMidYMid slice"/></pattern></defs>` +
      `<path d="M-2 54 H${VW + 2}" stroke="rgba(20,33,61,.25)" stroke-width="9" stroke-linecap="round"/><path d="M-2 52 Q${VW * .3} 50 ${VW * .55} 52.5 T${VW + 2} 52" stroke="url(#jtx-green)" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M4 49.5 Q${VW * .4} 48.5 ${VW - 4} 50" stroke="rgba(255,255,255,.45)" stroke-width="2" stroke-linecap="round" fill="none"/>`;
    for (let i = 0; i < N; i++) svg += toothSvg(i);
    svg += `<g class="j-brush" transform="translate(0 0)"><g transform="translate(0 2)"><circle cx="0" cy="-2" r="11" fill="${ENAMEL}" stroke="${INK}" stroke-width="2"/>` +
      `<path d="M0 -8 L5 -4 L3 2 L-3 2 L-5 -4Z" fill="${INK}"/><path d="M-9 8 Q0 12 9 8" fill="none" stroke="${GOLD}" stroke-width="2" stroke-linecap="round"/></g></g></svg>`;
    el.innerHTML = svg + `<div class="j-row"><span class="j-pts"></span><span class="j-next"></span></div>`;
    brushEl = el.querySelector(".j-brush");
    ptsEl = el.querySelector(".j-pts");
    nextEl = el.querySelector(".j-next");
    teeth = Array.from(el.querySelectorAll(".j-t")).map((g) => ({ el: g, shape: g.querySelector(".j-shape"), plaque: g.querySelector(".j-plaque") }));
    (container || document.body).appendChild(el);
    shown = target = 0; lit = [];
    render(0, false);
    return el;
  }

  function reset() { cancelAnimationFrame(raf); shown = target = 0; if (el) render(0, false); }

  window.Journey = { MILESTONES, mount, set, reset, reached: reachedAt };
})();
