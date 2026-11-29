/*
  Thrillion live scenes: a little flat sports animation that loops while you answer.
  Scene.play(n) starts scene n (bouncing ball, a pass between goals, a race on the track, a shot at the hoop);
  Scene.stop() pauses it. The speech bubble (#scene-say) is handled by game.js.
*/
(() => {
  "use strict";
  const INK = "#14213d", ENAMEL = "#fbfaf5", MINT = "#cfe6d6", DEEP = "#2f7d4f", GUM = "#ff8a65", CORAL = "#ff6b3d",
    GOLD = "#e0a92b", SILVER = "#9aa6ad", TEAL = "#2a6f6b", BLUE = "#2b6fb0", SLIME = "#7bbf4a", PANEL = "#dcebdd";
  const rnd = (a, b) => a + Math.random() * (b - a);
  const TAU = Math.PI * 2;

  let canvas = null, ctx = null, raf = 0, W = 0, H = 0, kind = 0, last = 0, T = 0, S = null;
  const reduce = () => !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);

  function resize() {
    const cssW = canvas.clientWidth || 360, cssH = canvas.clientHeight || 96;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    W = cssW; H = cssH;
  }

  const BGI = new Image(); BGI.src = "thrillion-strip.jpg";
  function paintBg() {
    if (!BGI.complete || !BGI.naturalWidth) return false;
    const k = Math.max(W / BGI.naturalWidth, H / BGI.naturalHeight), w = BGI.naturalWidth * k, h = BGI.naturalHeight * k;
    ctx.drawImage(BGI, (W - w) / 2, (H - h) / 2, w, h);
    ctx.fillStyle = "rgba(223,243,234,.1)"; ctx.fillRect(0, 0, W, H);
    return true;
  }

  // ---- impasto helpers: painted textures, knife swipes and paint dabs (no flat fills) ----
  const TX = {}; ["green", "coral", "chalk", "navy"].forEach((k) => { TX[k] = new Image(); TX[k].src = "tx-" + k + ".jpg"; });
  function tex(k, x, y, w, h, fallback) {
    const im = TX[k];
    if (im && im.complete && im.naturalWidth) {
      const z = Math.max(w / im.naturalWidth, h / im.naturalHeight);
      ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
      ctx.drawImage(im, x + (w - im.naturalWidth * z) / 2, y + (h - im.naturalHeight * z) / 2, im.naturalWidth * z, im.naturalHeight * z);
      ctx.restore();
    } else { ctx.fillStyle = fallback; ctx.fillRect(x, y, w, h); }
  }
  const jit = (i) => { const v = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return v - Math.floor(v); };
  function swipe(x1, y1, x2, y2, w, col, seed) {   // a thick palette-knife stroke with a lit ridge and a shadowed edge
    const len = Math.hypot(x2 - x1, y2 - y1), n = Math.max(2, Math.round(len / 26)), nx = -(y2 - y1) / (len || 1), ny = (x2 - x1) / (len || 1);
    const path = (off) => { ctx.beginPath(); for (let i = 0; i <= n; i++) { const t = i / n, wob = (jit(seed + i) - 0.5) * w * 0.5 + off; ctx.lineTo(x1 + (x2 - x1) * t + nx * wob, y1 + (y2 - y1) * t + ny * wob); } };
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    path(w * 0.28); ctx.strokeStyle = "rgba(20,33,61,.22)"; ctx.lineWidth = w * 0.5; ctx.stroke();
    path(0); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke();
    path(-w * 0.22); ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = Math.max(1, w * 0.28); ctx.stroke();
  }
  function blob(x, y, r, seed) { ctx.beginPath(); for (let i = 0; i <= 14; i++) { const a = i / 14 * TAU, k = 1 + (jit(seed + (i % 14)) - 0.5) * 0.22; ctx.lineTo(x + Math.cos(a) * r * k, y + Math.sin(a) * r * k); } ctx.closePath(); }
  function shade(hex) { const n = parseInt(hex.slice(1), 16), f = 0.62; return "rgb(" + [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => Math.round(c * f)).join(",") + ")"; }
  function dab(x, y, r, col, seed) {   // a raised blob of paint: lit top-left, shadow bottom-right, knife highlight
    ctx.fillStyle = "rgba(20,33,61,.28)"; blob(x + r * 0.22, y + r * 0.3, r, seed); ctx.fill();
    const g = ctx.createRadialGradient(x - r * 0.4, y - r * 0.45, r * 0.1, x, y, r * 1.1);
    g.addColorStop(0, "rgba(255,255,255,.85)"); g.addColorStop(0.28, col); g.addColorStop(1, shade(col));
    ctx.fillStyle = g; blob(x, y, r, seed); ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = Math.max(1.4, r * 0.22); ctx.lineCap = "round";
    ctx.beginPath(); ctx.arc(x, y, r * 0.62, Math.PI * 1.05, Math.PI * 1.45); ctx.stroke();
  }

  function panel() {
    ctx.fillStyle = PANEL; ctx.fillRect(0, 0, W, H);
    paintBg();
  }

  function star(x, y, r, col) {
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.moveTo(x, y - r);
    ctx.quadraticCurveTo(x, y, x + r, y); ctx.quadraticCurveTo(x, y, x, y + r);
    ctx.quadraticCurveTo(x, y, x - r, y); ctx.quadraticCurveTo(x, y, x, y - r);
    ctx.fill();
  }

  function ground() {   // a knife-painted strip of pitch with a chalk swipe
    tex("green", 0, H - 20, W, 20, DEEP);
    ctx.fillStyle = "rgba(20,33,61,.25)"; ctx.fillRect(0, H - 20, W, 2);
    swipe(-6, H - 9, W + 6, H - 9, 3.5, ENAMEL, 7);
  }
  function ball(x, y, r, rot) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0);
    dab(0, 0, r, ENAMEL, 3);
    ctx.globalAlpha = 0.85; ctx.beginPath();
    for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * TAU / 5; ctx.lineTo(Math.cos(a) * r * 0.4, Math.sin(a) * r * 0.4); }
    ctx.closePath(); ctx.fillStyle = "#2a3550"; ctx.fill();
    ctx.strokeStyle = "rgba(42,53,80,.55)"; ctx.lineWidth = 1.6; ctx.lineCap = "round";
    for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * TAU / 5; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * 0.4, Math.sin(a) * r * 0.4); ctx.lineTo(Math.cos(a) * r * 0.9, Math.sin(a) * r * 0.9); ctx.stroke(); }
    ctx.globalAlpha = 1; ctx.restore();
  }
  function shadow(x, w) { ctx.fillStyle = "rgba(20,33,61,.3)"; ctx.beginPath(); ctx.ellipse(x, H - 12, w, 3.5, 0, 0, TAU); ctx.fill(); }

  // ---- scene 0: a ball bouncing along the pitch ----
  function initBounce() { S = {}; }
  function drawBounce() {
    ground();
    const r = 15, x = ((T * 70) % (W + 60)) - 30, ph = Math.abs(Math.sin(T * 4.2)), y = H - 18 - r - ph * (H - 52);
    shadow(x, 14 - ph * 6); ball(x, y, r, T * 6);
    if (ph < 0.12) star(x, H - 24, 6, GOLD);
  }
  // ---- scene 1: ball passed between two goals ----
  function initPass() { S = {}; }
  function goal(x, dir) {
    swipe(x, H - 18, x, H - 62, 5, ENAMEL, 11 + dir); swipe(x, H - 62, x + dir * 22, H - 62, 5, ENAMEL, 15 + dir); swipe(x + dir * 22, H - 62, x + dir * 22, H - 18, 4, ENAMEL, 19 + dir);
    ctx.strokeStyle = "rgba(255,255,255,.45)"; ctx.lineWidth = 1.2;
    for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(x, H - 18 - k * 11); ctx.lineTo(x + dir * 22, H - 18 - k * 11); ctx.stroke(); }
  }
  function drawPass() {
    ground(); goal(10, 1); goal(W - 10, -1);
    const u = 0.5 - 0.5 * Math.cos(T * 1.6), x = 40 + (W - 80) * u, y = H - 40 - Math.sin(u * Math.PI) * (H - 70);
    shadow(x, 12); ball(x, y, 11, T * 7);
    if (u < 0.05 || u > 0.95) star(u < 0.5 ? 18 : W - 18, H - 44, 7, GOLD);
  }
  // ---- scene 2: runners on a track ----
  function initTrack() { S = { lanes: [0, 0.2, 0.4, 0.6].map((o, i) => ({ o, sp: 0.5 + i * 0.07, col: [CORAL, BLUE, GOLD, ENAMEL][i] })) }; }
  function drawTrack() {
    const n = S.lanes.length, lh = (H - 6) / n;
    tex("coral", 0, 3, W, H - 6, "#c4533a");
    for (let i = 0; i <= n; i++) swipe(-6, 3 + i * lh, W + 6, 3 + i * lh, 3, ENAMEL, 30 + i * 9);
    swipe(W - 24, 2, W - 24, H - 2, 4.5, ENAMEL, 77);
    S.lanes.forEach((l, i) => {
      const x = 12 + ((T * l.sp * 0.35 + l.o) % 1) * (W - 48), y = 3 + i * lh + lh / 2, r = Math.min(9, lh / 2 - 2);
      const g = ctx.createLinearGradient(x - 34, 0, x, 0); g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(1, l.col);
      ctx.globalAlpha = 0.6; ctx.strokeStyle = g; ctx.lineWidth = r * 1.3; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(x - 34, y + 1); ctx.quadraticCurveTo(x - 16, y - 2, x - 2, y); ctx.stroke(); ctx.globalAlpha = 1;
      dab(x, y, r, l.col, 50 + i * 7);
    });
  }
  // ---- scene 3: a ball arcing into a hoop ----
  function initHoop() { S = {}; }
  function drawHoop() {
    ground();
    const hx = W * 0.78, hy = H * 0.38;
    swipe(hx + 17, hy - 24, hx + 17, H - 18, 6, ENAMEL, 91);
    swipe(hx - 16, hy, hx + 14, hy, 5, CORAL, 95);
    ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 1.5;
    for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(hx - 15 + k * 9.5, hy + 1); ctx.lineTo(hx - 9 + k * 6, hy + 16); ctx.stroke(); }
    const u = (T * 0.55) % 1, sx = W * 0.14, sy = H - 36, ex = hx - 1, ey = hy + 4;
    const x = sx + (ex - sx) * u, y = sy + (ey - sy) * u - Math.sin(u * Math.PI) * (H * 0.55);
    if (u < 0.92) { shadow(sx + (ex - sx) * u * 0.6, 10); ball(x, y, 10, T * 8); } else star(hx, hy + 2, 8, GOLD);
  }

  const SCENES = [[initBounce, drawBounce], [initPass, drawPass], [initTrack, drawTrack], [initHoop, drawHoop]];

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now; T += dt;
    panel();
    SCENES[kind][1](dt);
    raf = requestAnimationFrame(frame);
  }

  function play(n) {
    canvas = document.getElementById("scene");
    if (!canvas) return;
    cancelAnimationFrame(raf);
    resize();
    kind = ((n || 0) % SCENES.length + SCENES.length) % SCENES.length;
    SCENES[kind][0]();
    last = performance.now();
    if (reduce()) { T = 1.2; panel(); SCENES[kind][1](0.3); raf = 0; return; }
    raf = requestAnimationFrame(frame);
  }
  function stop() { cancelAnimationFrame(raf); raf = 0; }

  window.addEventListener("resize", () => { if (raf && canvas) { resize(); SCENES[kind][0](); } });
  window.Scene = { play, stop };
})();
