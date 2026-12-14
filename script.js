const mobileNav = document.querySelector(".mobile-nav");

if (mobileNav) {
  mobileNav.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.open = false;
      document.getElementById(link.hash.slice(1))?.focus({ preventScroll: true });
    });
  });

  mobileNav.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileNav.open) {
      mobileNav.open = false;
      mobileNav.querySelector("summary").focus();
    }
  });
}

const realDogVideo = document.querySelector(".real-dog-video");
const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

function syncDogVideoMotion() {
  if (!realDogVideo) return;

  if (reduceMotionQuery.matches) {
    realDogVideo.pause();
  } else {
    realDogVideo.play().catch(() => {});
  }
}

syncDogVideoMotion();
reduceMotionQuery.addEventListener?.("change", syncDogVideoMotion);
