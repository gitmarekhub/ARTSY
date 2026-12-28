"use strict";

// Selected projects: tlačítko Process, video se stáhne až po kliknutí
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".project__process").forEach((btn) => {
    const project = btn.closest(".project");
    const frame = project.querySelector(".project__frame");
    const name = project.querySelector("h2").textContent.trim();
    let video = null;
    let isOn = false;

    const setLabel = (text) => {
      btn.textContent = `[${text}]`;
      btn.setAttribute("aria-label", `${text} of ${name}`);
    };

    const stop = () => {
      isOn = false;
      frame.classList.remove("is-process");
      video.pause();
      setLabel("Process");
    };

    btn.addEventListener("click", () => {
      if (isOn) {
        stop();
        return;
      }
      isOn = true;

      if (!video) {
        video = document.createElement("video");
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.setAttribute("aria-hidden", "true");
        // Render zůstane vidět, dokud video opravdu nehraje
        video.addEventListener("playing", () => {
          if (!isOn) return;
          setLabel("Final render");
          frame.classList.add("is-process");
        });
        video.addEventListener("error", stop);
        video.src = btn.dataset.video;
        frame.append(video);
      }

      setLabel(video.readyState < 3 ? "Loading…" : "Final render");
      video.currentTime = 0;
      video.play().catch(() => {});
    });
  });
});
