"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const gallery = document.getElementById("renders-gallery");
  if (!gallery) return;

  const pswpEl = document.querySelector(".pswp");
  if (!pswpEl) return;

  function openLightbox(imgs, startIndex) {
    const items = imgs.map((img) => ({
      src: img.src,
      w: img.naturalWidth || 1200,
      h: img.naturalHeight || 1600,
      title: img.alt || "",
    }));

    const pswp = new PhotoSwipe(pswpEl, PhotoSwipeUI_Default, items, {
      index: startIndex,
      bgOpacity: 0.95,
      showHideOpacity: true,
      closeOnScroll: false,
      maxSpreadZoom: 4,
      showAnimationDuration: 200,
      hideAnimationDuration: 200,
    });
    pswp.init();
  }

  // All projects grid – klik na img
  const gridImgs = Array.from(gallery.querySelectorAll("img"));

  gridImgs.forEach((img, i) => {
    img.style.cursor = "zoom-in";
    img.addEventListener("click", () => {
      // Pokud rozměry ještě nejsou načtené, počkej
      if (img.naturalWidth === 0) {
        img.onload = () => openLightbox(gridImgs, i);
      } else {
        openLightbox(gridImgs, i);
      }
    });
  });

  // Selected projects – klik na render = zoom
  document.querySelectorAll(".project__zoom").forEach((btn) => {
    btn.addEventListener("click", () => {
      const img = btn.querySelector("img");
      const items = [
        {
          src: img.src,
          msrc: img.src,
          w: Number(img.getAttribute("width")),
          h: Number(img.getAttribute("height")),
        },
      ];
      const pswp = new PhotoSwipe(pswpEl, PhotoSwipeUI_Default, items, {
        index: 0,
        history: false,
        bgOpacity: 0.95,
        showHideOpacity: true,
        showAnimationDuration: 200,
        hideAnimationDuration: 200,
      });
      pswp.listen("destroy", () => btn.focus({ preventScroll: true }));
      pswp.init();
    });
  });

  // Selected projects – tlačítko Process, video se stáhne až po kliknutí
  document.querySelectorAll(".project__process").forEach((btn) => {
    const frame = btn.closest(".project").querySelector(".project__frame");
    let video = null;

    const setState = (on) => {
      btn.setAttribute("aria-pressed", String(on));
      btn.textContent = on ? "[Final render]" : "[Process]";
    };

    btn.addEventListener("click", () => {
      const on = btn.getAttribute("aria-pressed") !== "true";
      setState(on);

      if (!on) {
        frame.classList.remove("is-process");
        video.pause();
        return;
      }

      if (!video) {
        video = document.createElement("video");
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.setAttribute("aria-hidden", "true");
        // Render zůstane vidět, dokud video opravdu nehraje
        video.addEventListener("playing", () => {
          if (btn.getAttribute("aria-pressed") !== "true") return;
          btn.textContent = "[Final render]";
          frame.classList.add("is-process");
        });
        video.addEventListener("error", () => {
          frame.classList.remove("is-process");
          setState(false);
        });
        video.src = btn.dataset.video;
        frame.append(video);
      }

      if (video.readyState < 3) btn.textContent = "[Loading…]";
      video.currentTime = 0;
      video.play().catch(() => {});
    });
  });
});
