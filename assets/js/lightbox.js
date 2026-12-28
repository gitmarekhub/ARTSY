"use strict";

// Prohlížeč obrázků pro celý web (PhotoSwipe 4).
// [data-lightbox] = skupina, ve které se listuje. Položka je <button class="zoom">
// s obrázkem, který má vyplněné width a height.
document.addEventListener("DOMContentLoaded", () => {
  const groups = document.querySelectorAll("[data-lightbox]");
  if (!groups.length) return;

  const CDN = "https://cdnjs.cloudflare.com/ajax/libs/photoswipe/4.1.3/";

  document.body.insertAdjacentHTML(
    "beforeend",
    `<div class="pswp" tabindex="-1" role="dialog" aria-label="Image viewer" aria-hidden="true" hidden>
      <div class="pswp__bg"></div>
      <div class="pswp__scroll-wrap">
        <div class="pswp__container">
          <div class="pswp__item"></div>
          <div class="pswp__item"></div>
          <div class="pswp__item"></div>
        </div>
        <div class="pswp__ui pswp__ui--hidden">
          <div class="pswp__top-bar">
            <div class="pswp__counter"></div>
            <button class="pswp__button pswp__button--close" type="button" title="Close (Esc)" aria-label="Close"></button>
            <button class="pswp__button pswp__button--zoom" type="button" title="Zoom in/out" aria-label="Zoom in or out"></button>
            <div class="pswp__preloader"><div class="pswp__preloader__icn"><div class="pswp__preloader__cut"><div class="pswp__preloader__donut"></div></div></div></div>
          </div>
          <div class="pswp__share-modal pswp__share-modal--hidden pswp__single-tap"><div class="pswp__share-tooltip"></div></div>
          <button class="pswp__button pswp__button--arrow--left" type="button" title="Previous" aria-label="Previous image"></button>
          <button class="pswp__button pswp__button--arrow--right" type="button" title="Next" aria-label="Next image"></button>
          <div class="pswp__caption"><div class="pswp__caption__center"></div></div>
        </div>
      </div>
    </div>`
  );
  const pswpEl = document.querySelector(".pswp");

  const add = (tag, props) =>
    new Promise((resolve, reject) => {
      const el = Object.assign(document.createElement(tag), props);
      el.onload = resolve;
      el.onerror = reject;
      document.head.append(el);
    });

  // Knihovna se stahuje až po načtení stránky, aby nebrzdila první vykreslení
  let library = null;
  const loadLibrary = () => {
    library ??= Promise.all([
      add("link", { rel: "stylesheet", href: CDN + "photoswipe.min.css" }),
      add("link", { rel: "stylesheet", href: CDN + "default-skin/default-skin.min.css" }),
      add("script", { src: CDN + "photoswipe.min.js" }),
      add("script", { src: CDN + "photoswipe-ui-default.min.js" }),
    ]).then(
      () => {
        pswpEl.hidden = false;
      },
      (error) => {
        library = null; // další klik to zkusí znovu
        throw error;
      }
    );
    return library;
  };
  window.addEventListener("load", () => loadLibrary().catch(() => {}));

  // Na telefonu a tabletu se obří rendery otevírají v šířce 2560 px, ať nezahltí paměť.
  // Rozměr se počítá podle hustoty displeje, takže je přiblížení ostré a neskáče.
  const TOUCH_WIDTH = 2560;
  const toItem = (img, isTouch, isResized) => {
    let src = img.src;
    let w = Number(img.getAttribute("width"));
    let h = Number(img.getAttribute("height"));
    if (!isTouch) return { src, w, h };

    if (isResized && w > TOUCH_WIDTH) {
      const path = encodeURIComponent(new URL(src).pathname);
      src = `/_vercel/image?url=${path}&w=${TOUCH_WIDTH}&q=90`;
      h = Math.round((h * TOUCH_WIDTH) / w);
      w = TOUCH_WIDTH;
    }
    const fit = Math.max(w / window.innerWidth, h / window.innerHeight);
    const density = Math.max(1, Math.min(window.devicePixelRatio, 2, fit));
    return { src, w: Math.round(w / density), h: Math.round(h / density) };
  };

  let isOpen = false;
  const open = async (buttons, index) => {
    if (isOpen) return;
    isOpen = true;
    try {
      await loadLibrary();
    } catch {
      isOpen = false;
      return;
    }

    const isTouch = window.matchMedia("(max-width: 768px), (pointer: coarse)").matches;
    // Zmenšování běží jen na Vercelu, jinde se otevře originál
    const isResized =
      /(^|\.)(kubazmedlova\.com|vercel\.app)$/.test(location.hostname) ||
      buttons[index].querySelector("img").currentSrc.includes("/_vercel/image");
    const items = buttons.map((btn) => toItem(btn.querySelector("img"), isTouch, isResized));

    const pswp = new PhotoSwipe(pswpEl, PhotoSwipeUI_Default, items, {
      index,
      bgOpacity: 0.95,
      showHideOpacity: true,
      closeOnScroll: false,
      maxSpreadZoom: isTouch ? 2 : 4,
      showAnimationDuration: 200,
      hideAnimationDuration: 200,
    });
    pswp.listen("destroy", () => {
      isOpen = false;
      buttons[index].focus({ preventScroll: true });
    });
    pswp.init();
  };

  groups.forEach((group) => {
    const buttons = Array.from(group.querySelectorAll(".zoom"));
    buttons.forEach((btn, i) => btn.addEventListener("click", () => open(buttons, i)));
  });
});
