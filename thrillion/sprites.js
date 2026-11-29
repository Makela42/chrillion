/*
  Thrillion art registry: tier mapping, avatars and the hydrate helper.
  The illustrated icons themselves live in icons.js, which fills in svg() / inner() / has().
*/
(() => {
  "use strict";
  const TIER_SPRITE = { miracle: "miracle", t75: "prof", t50: "mirror", t25: "brush", trap: "cracked", t10: "floss", miss: "x", timeout: "clock" };
  const AVATARS = ["broker", "tooth", "chair", "brush", "mirror", "floss", "seal", "prof", "miracle", "trophy"];
  const PAL = { ink: "#14213d", paper: "#fbfaf5", green: "#2f7d4f", gold: "#e0a92b", red: "#ff6b3d" };

  const Spr = {
    TIER_SPRITE, AVATARS, PAL,
    svg: () => "",
    inner: () => "",
    has: () => false,
    hydrate(root) {
      (root || document).querySelectorAll("[data-sprite]").forEach((el) => {
        el.innerHTML = Spr.svg(el.dataset.sprite, Number(el.dataset.size) || 24);
      });
    },
  };
  window.Sprites = Spr;
})();
