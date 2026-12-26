import { ScrollTrigger } from "@/lib/gsap";

// The menu slides .page with a transform, and a transformed parent makes position:fixed children
// stick to the page instead of the screen. These helpers shift them back while the menu is used.
const fixedElements = () => document.querySelectorAll<HTMLElement>(".page .pin-spacer > *, .page .fw > footer");

export function releaseFixed() {
  fixedElements().forEach((el) => (el.style.translate = ""));
}

// GSAP must never measure a shifted element: drop the shift before any refresh, restore it after.
if (typeof window !== "undefined") {
  ScrollTrigger.addEventListener("refreshInit", releaseFixed);
  ScrollTrigger.addEventListener("refresh", () => document.body.classList.contains("open") && holdFixed());
}

/** Call right before the menu opens. */
export function holdFixed() {
  const page = document.querySelector(".page");
  if (!page) return;
  const { top, bottom } = page.getBoundingClientRect();
  fixedElements().forEach((el) => {
    if (getComputedStyle(el).position !== "fixed") return;
    // Pins are anchored to the top of the screen, the footer to the bottom.
    el.style.translate = `0 ${el.tagName === "FOOTER" ? window.innerHeight - bottom : -top}px`;
  });
}

/** Call when the menu closes: the shift is removed once the page has slid back. */
export function releaseFixedAfterSlide() {
  const page = document.querySelector(".page");
  const done = (event: Event) => {
    if (event.target !== page || document.body.classList.contains("open")) return;
    releaseFixed();
    page?.removeEventListener("transitionend", done, true);
  };
  // Capture phase: the shift must be gone before the ScrollTrigger refresh that listens for the same event.
  page?.addEventListener("transitionend", done, true);
}
