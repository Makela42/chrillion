/*
  Thrillion icons: flat sports vector illustrations with 2px ink outlines (ball mascot, trophy, medals, pennant).
  Loads after sprites.js and fills in Sprites.svg / inner / has.
*/
(() => {
  "use strict";
  const Spr = window.Sprites;
  if (!Spr) return;
  let counter = 0;

  const INK = "#14213d", ENAMEL = "#fbfaf5", MINT = "#cfe6d6", DMINT = "#2f7d4f", PINK = "#ff8a65", CORAL = "#ff6b3d",
    GOLD = "#e0a92b", SILVER = "#9aa6ad", PURPLE = "#6b3fa0", BLUE = "#2b6fb0";
  const st = (w = 2) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const P = (d, fill, w = 2) => `<path d="${d}" fill="${fill}" ${st(w)}/>`;
  const L = (d, w = 2, c = INK) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const C = (x, y, r, fill, w = 2) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${w ? st(w) : ""}/>`;
  const R = (x, y, w, h, rx, fill, sw = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${st(sw)}/>`;
  const shine = (d) => L(d, 2.4, "#fff");

  function spark(cx, cy, r, fill = "#fff6c2") {
    const k = r * 0.28;
    return `<path d="M${cx} ${cy - r}Q${cx + k} ${cy - k} ${cx + r} ${cy}Q${cx + k} ${cy + k} ${cx} ${cy + r}Q${cx - k} ${cy + k} ${cx - r} ${cy}Q${cx - k} ${cy - k} ${cx} ${cy - r}Z" fill="${fill}" ${st(1.6)}/>`;
  }
  function starPath(cx, cy, Ro, ri) {
    let d = "";
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5, rad = i % 2 ? ri : Ro;
      d += (i ? "L" : "M") + (cx + rad * Math.cos(a)).toFixed(2) + " " + (cy + rad * Math.sin(a)).toFixed(2);
    }
    return d + "Z";
  }

  // Sports icons: flat vector shapes with 2px navy outlines on a 64 box.
  const PITCH = DMINT, NAVY = INK;
  const ball = (cx, cy, r, fill = ENAMEL) => C(cx, cy, r, fill) +
    P(`M${cx} ${cy - r * 0.42}L${cx + r * 0.4} ${cy - r * 0.13}L${cx + r * 0.25} ${cy + r * 0.34}L${cx - r * 0.25} ${cy + r * 0.34}L${cx - r * 0.4} ${cy - r * 0.13}Z`, NAVY, 1.2) +
    L(`M${cx} ${cy - r * 0.42}V${cy - r}M${cx + r * 0.4} ${cy - r * 0.13}L${cx + r * 0.95} ${cy - r * 0.3}M${cx + r * 0.25} ${cy + r * 0.34}L${cx + r * 0.6} ${cy + r * 0.78}M${cx - r * 0.25} ${cy + r * 0.34}L${cx - r * 0.6} ${cy + r * 0.78}M${cx - r * 0.4} ${cy - r * 0.13}L${cx - r * 0.95} ${cy - r * 0.3}`, 1.6);
  const face = (cx, cy, s = 1) =>
    C(cx - 6 * s, cy, 1.9 * s, INK, 0) + C(cx + 6 * s, cy, 1.9 * s, INK, 0) +
    `<ellipse cx="${cx - 10 * s}" cy="${cy + 4.5 * s}" rx="${3 * s}" ry="${2 * s}" fill="${PINK}"/><ellipse cx="${cx + 10 * s}" cy="${cy + 4.5 * s}" rx="${3 * s}" ry="${2 * s}" fill="${PINK}"/>` +
    L(`M${cx - 3.6 * s} ${cy + 3.5 * s}Q${cx} ${cy + 8 * s} ${cx + 3.6 * s} ${cy + 3.5 * s}`, 1.8);
  const trophy = (fill = GOLD) => `${P("M18 8H46V24C46 34 40 40 32 40C24 40 18 34 18 24Z", fill)}
      ${L("M18 13H10C10 24 14 28 20 29M46 13H54C54 24 50 28 44 29", 2.4)}${R(28, 40, 8, 9, 2, fill)}${R(19, 49, 26, 8, 3, NAVY)}${shine("M23 13Q22 22 25 28")}`;
  const medal = (fill, ribbon) => `${P("M20 4H30L34 24H26Z", ribbon)}${P("M44 4H34L30 24H38Z", CORAL)}${C(32, 40, 16, fill)}${C(32, 40, 10.5, "none", 1.6)}${P(starPath(32, 40, 7, 3), "#fff6c2", 1.2)}`;

  const I = {
    tooth: () => ball(32, 32, 25),
    broker: () => `${C(32, 33, 25, ENAMEL)}${P("M9 24C14 8 50 8 55 24C48 17 16 17 9 24Z", PITCH)}${L("M8 24H56", 2.4, NAVY)}
      ${face(32, 38, 0.95)}${spark(54, 10, 6)}`,
    miracle: () => `${trophy(GOLD)}${spark(52, 10, 8)}${spark(11, 44, 5)}${spark(55, 42, 4)}`,
    prof: () => `${P("M22 36L16 58L28 52L32 58L36 52L48 58L42 36Z", CORAL)}${C(32, 28, 20, GOLD)}${C(32, 28, 14, "none", 1.6)}${P(starPath(32, 28, 11, 4.6), "#fff6c2", 1.4)}`,
    mirror: () => `${R(12, 6, 5, 52, 2.5, SILVER)}${P("M17 8H54L46 19L54 30H17Z", PITCH)}${L("M23 14H40M23 24H36", 2, ENAMEL)}${spark(52, 46, 6)}`,
    brush: () => `${P("M22 8L10 18L16 28L22 25V56H42V25L48 28L54 18L42 8C40 14 36 17 32 17C28 17 24 14 22 8Z", BLUE)}${L("M22 8C24 14 28 17 32 17C36 17 40 14 42 8", 2)}${L("M32 27V44M27 36H37", 1.8, ENAMEL)}${spark(52, 46, 5)}`,
    cracked: () => `${L("M6 56V22C6 14 10 10 16 10H48C54 10 58 14 58 22V56", 3)}${L("M6 24H58M6 36H58M6 48H58M18 10V56M32 10V56M46 10V56", 1.2, SILVER)}${ball(32, 40, 13)}${L("M14 52L50 20", 4, "#fff")}${L("M14 52L50 20", 1.6, CORAL)}`,
    floss: () => `${P("M32 6L50 52H14Z", CORAL)}${P("M20 36H44L47 46H17Z", ENAMEL)}${R(8, 52, 48, 7, 2, NAVY)}`,
    chair: () => `${R(6, 34, 52, 8, 3, "#d9a05b")}${L("M12 42V56M52 42V56", 3)}${R(6, 18, 52, 8, 3, "#d9a05b")}${L("M12 26V34M52 26V34", 3)}${ball(32, 10, 5.5)}`,
    chart: () => `${R(4, 30, 17, 28, 2, SILVER)}${R(23, 16, 18, 42, 2, GOLD)}${R(43, 38, 17, 20, 2, "#c98a4b")}${L("M12 40V48M32 28V40M52 46V52", 2, ENAMEL)}${P(starPath(32, 8, 6, 2.6), GOLD, 1.4)}`,

    bar: () => I.brush(),
    medal: () => medal(GOLD, DMINT),
    trophy: () => trophy(GOLD),
    bag: () => I.cracked(),
    penny: () => I.floss(),
    coin: () => I.miracle(),
    bull: () => I.chair(),

    x: () => `${C(32, 32, 26, CORAL)}${L("M22 22L42 42M42 22L22 42", 6, "#fff")}${L("M22 22L42 42M42 22L22 42", 2.2)}`,

    clock: () => `${C(32, 33, 24, ENAMEL)}${C(32, 33, 18, MINT, 1.4)}
      ${L("M32 21V33L40 38", 3.2)}${R(27, 4, 10, 6, 2, SILVER)}${L("M50 13L55 8", 3)}`,

    bell: () => `${P("M32 8C21 8 17 17 17 28C17 37 13 41 11 45H53C51 41 47 37 47 28C47 17 43 8 32 8Z", GOLD)}
      ${C(32, 53, 5, CORAL)}${C(32, 7, 3, GOLD, 1.8)}${shine("M22 18Q20 24 21 30")}`,

    briefcase: () => `${R(8, 20, 48, 34, 6, BLUE)}${L("M24 20V14C24 11 26 10 29 10H35C38 10 40 11 40 14V20", 2.4)}
      ${L("M8 34H56", 2)}${R(28, 31, 8, 7, 2, GOLD, 1.6)}`,

    tophat: () => I.prof(),

    rocket: () => `${P("M32 5C42 12 44 28 40 44H24C20 28 22 12 32 5Z", ENAMEL)}${C(32, 24, 5, MINT)}
      ${P("M24 36L14 46L24 44Z", CORAL)}${P("M40 36L50 46L40 44Z", CORAL)}${P("M28 44H36L32 58Z", GOLD, 1.8)}`,

    star: () => `${P(starPath(32, 33, 27, 12), GOLD)}${shine("M22 22L28 17")}`,

    // gold medal badge
    seal: () => medal(GOLD, DMINT),
    crown: () => I.seal(),

    infinity: () => `${L("M32 32C26 22 12 22 12 32C12 42 26 42 32 32C38 22 52 22 52 32C52 42 38 42 32 32Z", 11, INK)}${L("M32 32C26 22 12 22 12 32C12 42 26 42 32 32C38 22 52 22 52 32C52 42 38 42 32 32Z", 6.5, MINT)}`,

    calendar: () => `${R(8, 12, 48, 44, 6, ENAMEL)}${P("M8 18C8 14 10 12 14 12H50C54 12 56 14 56 18V26H8Z", DMINT)}
      ${L("M20 6V16M44 6V16", 3.4)}${C(20, 38, 3, MINT, 1.4)}${C(32, 38, 3, MINT, 1.4)}${C(44, 38, 3, CORAL, 1.4)}${C(20, 48, 3, MINT, 1.4)}${C(32, 48, 3, MINT, 1.4)}`,

    question: () => `${C(32, 32, 26, PURPLE)}${L("M23 26C23 15 41 15 41 26C41 33 32 33 32 41", 5.2, "#fff")}${L("M23 26C23 15 41 15 41 26C41 33 32 33 32 41", 1.4, INK)}${C(32, 49, 3.4, "#fff", 1.4)}`,

    play: () => `${C(32, 32, 27, DMINT)}${P("M26 19L46 32L26 45Z", ENAMEL)}`,

    people: () => `${C(22, 22, 8, MINT)}${P("M7 52C7 40 13 35 22 35C31 35 37 40 37 52Z", BLUE)}
      ${C(43, 24, 7, ENAMEL)}${P("M32 52C32 41 37 37 43 37C51 37 57 41 57 52Z", DMINT)}`,

    flame: () => `${P("M32 4C34 16 50 22 50 40C50 52 42 58 32 58C22 58 14 52 14 40C14 31 20 28 22 20C27 24 28 30 29 32C33 24 30 14 32 4Z", CORAL)}
      ${P("M32 32C35 38 41 40 40 47C39 53 35 55 32 55C28 55 24 52 24 47C24 41 30 39 32 32Z", "#ffd36a", 1.8)}`,

    heart: () => `${P("M32 56C12 42 6 32 6 22C6 14 12 8 19 8C25 8 29 11 32 16C35 11 39 8 45 8C52 8 58 14 58 22C58 32 52 42 32 56Z", CORAL)}${shine("M14 19Q15 14 20 13")}`,

    bolt: () => `${P("M36 4L12 36H28L24 60L52 24H35Z", GOLD)}`,
  };

  function build(name, o) {
    const f = I[name];
    if (!f) return null;
    const id = ++counter;
    return f((k) => `ic${id}${k}`, o || {});
  }

  Spr.svg = function (name, px, opts) {
    const o = opts || {};
    const body = build(name in I ? name : "x", o);
    const s = px || 24;
    const cls = "spr" + (o.cls ? " " + o.cls : "") + (o.dim ? " spr-dim" : "");
    const style = (o.flip ? "transform:scaleX(-1);" : "") + (o.dim ? "opacity:.28;filter:grayscale(1);" : "");
    return `<svg class="${cls}" width="${s}" height="${s}" viewBox="0 0 64 64" aria-hidden="true"${style ? ` style="${style}"` : ""}>${body}</svg>`;
  };
  // A nested <svg> for use inside another SVG (e.g. the result charts).
  Spr.inner = function (name, x, y, size) {
    return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 64 64">${build(name in I ? name : "x")}</svg>`;
  };
  Spr.has = (n) => !!I[n];
  Spr.illustrated = Spr.has;
  Spr.hydrate = function (root) {
    (root || document).querySelectorAll("[data-sprite]").forEach((el) => {
      el.innerHTML = Spr.svg(el.dataset.sprite, Number(el.dataset.size) || 24);
    });
  };
})();
