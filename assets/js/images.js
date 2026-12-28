"use strict";

// Telefon dostává zmenšené obrázky z Vercelu (<source> s /_vercel/image).
// Když nejsou k dispozici, třeba při otevření webu z disku, ukáže se originál.
(() => {
  const useOriginal = (img) => {
    const source = img.parentElement?.querySelector("source");
    if (source) source.remove();
  };

  document.addEventListener(
    "error",
    (e) => {
      if (e.target instanceof HTMLImageElement) useOriginal(e.target);
    },
    true
  );

  // Obrázky, které selhaly ještě před spuštěním skriptu
  document.querySelectorAll("picture img").forEach((img) => {
    if (img.complete && img.currentSrc && !img.naturalWidth) useOriginal(img);
  });
})();
