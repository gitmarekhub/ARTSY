"use strict";

// Galerie: klik otevře fotku, šipky / tažení prstem listují v pořadí na stránce
document.addEventListener("DOMContentLoaded", () => {
  const pswpEl = document.querySelector(".pswp");
  const buttons = Array.from(document.querySelectorAll(".photos__zoom"));
  if (!pswpEl || !buttons.length) return;

  buttons.forEach((btn, i) => {
    btn.addEventListener("click", () => {
      const items = buttons.map((b) => {
        const img = b.querySelector("img");
        return {
          src: img.src,
          w: Number(img.getAttribute("width")),
          h: Number(img.getAttribute("height")),
        };
      });

      const pswp = new PhotoSwipe(pswpEl, PhotoSwipeUI_Default, items, {
        index: i,
        bgOpacity: 0.95,
        showHideOpacity: true,
        closeOnScroll: false,
        maxSpreadZoom: 4,
        showAnimationDuration: 200,
        hideAnimationDuration: 200,
      });
      pswp.listen("destroy", () => btn.focus({ preventScroll: true }));
      pswp.init();
    });
  });
});
