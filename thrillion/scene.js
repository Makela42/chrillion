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

  function panel() {
    ctx.fillStyle = PANEL; ctx.fillRect(0, 0, W, H);
    paintBg();
    ctx.fillStyle = "rgba(47,125,79,.16)";
    for (let x = 12; x < W; x += 24) for (let y = 10; y < H; y += 24) { ctx.beginPath(); ctx.arc(x + ((y / 24) & 1) * 12, y, 1.6, 0, TAU); ctx.fill(); }
  }

  function star(x, y, r, col) {
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.moveTo(x, y - r);
    ctx.quadraticCurveTo(x, y, x + r, y); ctx.quadraticCurveTo(x, y, x, y + r);
    ctx.quadraticCurveTo(x, y, x - r, y); ctx.quadraticCurveTo(x, y, x, y - r);
    ctx.fill();
  }

  function ground() {   // a strip of pitch with a chalk line
    ctx.fillStyle = DEEP; ctx.fillRect(0, H - 18, W, 18);
    ctx.fillStyle = "rgba(255,255,255,.12)";
    for (let x = 0; x < W; x += 60) ctx.fillRect(x, H - 18, 30, 18);
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, H - 18); ctx.lineTo(W, H - 18); ctx.stroke();
    ctx.strokeStyle = ENAMEL; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, H - 9); ctx.lineTo(W, H - 9); ctx.stroke();
  }
  function ball(x, y, r, rot) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0);
    ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fillStyle = ENAMEL; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath();
    for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * TAU / 5; ctx.lineTo(Math.cos(a) * r * 0.42, Math.sin(a) * r * 0.42); }
    ctx.closePath(); ctx.fillStyle = INK; ctx.fill();
    for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * TAU / 5; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * 0.42, Math.sin(a) * r * 0.42); ctx.lineTo(Math.cos(a) * r * 0.95, Math.sin(a) * r * 0.95); ctx.stroke(); }
    ctx.restore();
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
    ctx.strokeStyle = ENAMEL; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, H - 18); ctx.lineTo(x, H - 62); ctx.lineTo(x + dir * 22, H - 62); ctx.lineTo(x + dir * 22, H - 18); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,.4)"; ctx.lineWidth = 1;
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
    ctx.fillStyle = "#c4533a"; ctx.fillRect(0, 3, W, H - 6);
    ctx.strokeStyle = ENAMEL; ctx.lineWidth = 2;
    for (let i = 0; i <= n; i++) { ctx.beginPath(); ctx.moveTo(0, 3 + i * lh); ctx.lineTo(W, 3 + i * lh); ctx.stroke(); }
    ctx.strokeStyle = ENAMEL; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(W - 24, 3); ctx.lineTo(W - 24, H - 3); ctx.stroke();
    S.lanes.forEach((l, i) => {
      const x = 12 + ((T * l.sp * 0.35 + l.o) % 1) * (W - 48), y = 3 + i * lh + lh / 2;
      ctx.beginPath(); ctx.arc(x, y, Math.min(9, lh / 2 - 2), 0, TAU); ctx.fillStyle = l.col; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
    });
  }
  // ---- scene 3: a ball arcing into a hoop ----
  function initHoop() { S = {}; }
  function drawHoop() {
    ground();
    const hx = W * 0.78, hy = H * 0.38;
    ctx.fillStyle = ENAMEL; ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.fillRect(hx + 14, hy - 22, 5, 34); ctx.strokeRect(hx + 14, hy - 22, 5, 34);
    ctx.strokeStyle = CORAL; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(hx - 16, hy); ctx.lineTo(hx + 14, hy); ctx.stroke();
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
