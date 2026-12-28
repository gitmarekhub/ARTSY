"use strict";

// Mobilní menu
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger");
  const menu = document.getElementById("mobile-menu");
  if (!hamburger || !menu) return;

  const closeBtn = menu.querySelector(".nav-mobile__close");
  const page = document.querySelectorAll("#site-header, main, footer");

  const setOpen = (open) => {
    menu.classList.toggle("active", open);
    menu.setAttribute("aria-hidden", String(!open));
    hamburger.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    // Stránka pod menu není dostupná klávesnicí ani čtečkou
    page.forEach((el) => {
      el.inert = open;
    });
    (open ? closeBtn : hamburger).focus({ preventScroll: true });
  };

  hamburger.addEventListener("click", () => setOpen(true));
  closeBtn.addEventListener("click", () => setOpen(false));
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("active")) setOpen(false);
  });
  // Menu patří jen k úzkému oknu, při rozšíření se zavře
  window.matchMedia("(min-width: 991px)").addEventListener("change", (e) => {
    if (e.matches && menu.classList.contains("active")) setOpen(false);
  });
});
