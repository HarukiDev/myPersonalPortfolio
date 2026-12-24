import { useEffect, type RefObject } from "react";
import { gsap, useGSAP, ScrollTrigger, SplitText, calm } from "@/lib/gsap";

type Query = (selector: string) => HTMLElement[];

// Pins push the content below them down, so every other trigger must be measured after all pins.
const AFTER_PINS = -1;

const split = (el: Element, type: string, mask?: "lines") => SplitText.create(el, { type, mask, charsClass: "ch" });
const enter = (el: gsap.DOMTarget & (Element | Element[]), from: gsap.TweenVars, start = "top 92%") => gsap.from(el, { ...from, scrollTrigger: { trigger: Array.isArray(el) ? el[0] : el, start, refreshPriority: AFTER_PINS } });

function textEffects(q: Query) {
  q("h1").forEach((el) => gsap.from(split(el, "words,chars").chars, { y: 90, rotate: 20, opacity: 0, stagger: 0.05, ease: "back.out(2)" }));
  q(".big").forEach((el) => enter(split(el, "lines,words,chars", "lines").lines, { yPercent: 110, stagger: 0.12, ease: "power4.out" }, "top bottom"));
  q("h2:not(.big)").forEach((el) => split(el, "words,chars"));
  q(".fill").forEach((el) => gsap.from(split(el, "words").words, { opacity: 0.1, color: "#feaf60", stagger: 0.1, scrollTrigger: { trigger: el, start: "top 85%", end: "bottom 55%", scrub: true, refreshPriority: AFTER_PINS } }));
}
function blockEffects(q: Query) {
  q(".row").forEach((el) => enter(el, { x: -60, opacity: 0 }));
  q(".grid .card").forEach((el, i) => {
    gsap.fromTo(el, { y: 160 + (i % 3) * 60, rotationX: 45, rotationZ: i % 2 ? 6 : -6, scale: 0.75, opacity: 0, transformPerspective: 900 },
      { y: 0, rotationX: 0, rotationZ: 0, scale: 1, opacity: 1, ease: "none", scrollTrigger: { trigger: el.parentElement, start: () => `top+=${el.offsetTop} bottom`, end: () => `top+=${el.offsetTop} 55%`, scrub: 0.8, refreshPriority: AFTER_PINS } });
    const img = el.querySelector("img");
    if (img) gsap.fromTo(img, { yPercent: -10, scale: 1.25 }, { yPercent: 10, scale: 1.25, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true, refreshPriority: AFTER_PINS } });
  });
  q(".stack > div").forEach((el, i, all) => {
    if (i < all.length - 1) gsap.to(el, { scale: 0.88, rotationX: -12, opacity: 0.35, scrollTrigger: { trigger: all[i + 1], start: "top bottom", end: "top 20%", scrub: true, refreshPriority: AFTER_PINS } });
  });
  q(".track").forEach((el, i) => gsap.fromTo(el, { xPercent: i % 2 ? -50 : 0 }, { xPercent: i % 2 ? 0 : -50, duration: 14, ease: "none", repeat: -1 }));
}

export function usePageAnimations(ref: RefObject<HTMLElement | null>, path: string, ready: boolean) {
  // Pins measured while the menu still shifts the page are wrong, so measure again once it settles.
  useEffect(() => {
    const page = ref.current;
    const remeasure = (event: TransitionEvent) => {
      if (event.target === page && event.propertyName === "transform" && !document.body.classList.contains("open")) ScrollTrigger.refresh();
    };
    page?.addEventListener("transitionend", remeasure);
    return () => page?.removeEventListener("transitionend", remeasure);
  }, [ref]);
  useGSAP(() => {
    if (!ready || calm()) return;
    const q = gsap.utils.selector(ref) as Query;
    textEffects(q);
    blockEffects(q);
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
    // On client navigation some pins are created after this hook, so measure again on the next frame.
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, { scope: ref, dependencies: [path, ready], revertOnUpdate: true });
}
