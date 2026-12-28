"use strict";

// Hlavička: linka po odrolování, na desktopu se při rolování dolů schová
document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("site-header");
  if (!header) return;

  const desktop = window.matchMedia("(min-width: 991px)");
  let lastY = window.scrollY;

  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      header.classList.toggle("scrolled", y > 10);
      header.classList.toggle("hidden", desktop.matches && y > lastY && y > 80);
      lastY = y;
    },
    { passive: true }
  );
});
