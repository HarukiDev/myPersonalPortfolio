import { gsap } from "./gsap";

const NAME_HOLD = 2.2; // seconds the full name stays on screen

/** Dot drops and becomes the logo's dot, the outline is drawn, then filled. */
function drawLogo(root: HTMLElement, holder: HTMLElement) {
  const [line, fill] = holder.querySelectorAll("svg");
  const paths = line.querySelectorAll("path");
  paths.forEach((path) => path.setAttribute("pathLength", "1"));
  line.querySelector("circle")?.setAttribute("opacity", "0");
  const count = root.querySelector(".count")!;
  const n = { v: 0 };
  return gsap.timeline()
    .fromTo(".seed", { y: "-60vh", autoAlpha: 1 }, { y: 0, duration: 0.8, ease: "bounce.out" })
    .fromTo(".ring2", { scale: 0, opacity: 1 }, { scale: 9, opacity: 0, duration: 1, stagger: 0.14, ease: "power2.out" }, "-=.15")
    .fromTo(paths, { strokeDasharray: 1, strokeDashoffset: 1, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.1, stagger: 0.08, ease: "power2.inOut" }, "<")
    .fromTo(fill, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "power3.inOut" }, "-=.35")
    .set([line, ".seed"], { autoAlpha: 0 })
    .to(holder, { scaleX: 1.18, scaleY: 0.84, duration: 0.14, yoyo: true, repeat: 1 })
    .to(n, { v: 100, duration: 2.9, ease: "power1.inOut", onUpdate: () => { count.textContent = String(Math.round(n.v)); } }, 0)
    .fromTo(".bar", { scaleX: 0 }, { scaleX: 1, duration: 2.9, ease: "power1.inOut" }, 0);
}

/** The name rises letter by letter, waves once, and stays readable before leaving. */
function showName() {
  return gsap.timeline()
    .set([".word", ".role"], { autoAlpha: 1 })
    .fromTo(".word i", { yPercent: 110, rotate: 20 }, { yPercent: 0, rotate: 0, stagger: 0.05, duration: 0.7, ease: "back.out(1.8)" })
    .fromTo(".role", { opacity: 0, letterSpacing: ".5em" }, { opacity: 1, letterSpacing: ".08em", duration: 0.9, ease: "power3.out" }, "-=.4")
    .to(".word i", { color: "#feaf60", stagger: { each: 0.05, yoyo: true, repeat: 1 }, duration: 0.25 }, "-=.3")
    .to({}, { duration: NAME_HOLD })
    .to(".word i", { yPercent: -110, stagger: 0.025, duration: 0.4, ease: "power3.in" })
    .to([".role", ".count", ".bar"], { autoAlpha: 0, duration: 0.3 }, "<");
}

/** Curtains open from the middle while the logo flies onto the hero logo and hands over to it. */
function flyToHero(holder: HTMLElement, target: HTMLElement, onDone: () => void) {
  const from = holder.getBoundingClientRect(), to = target.getBoundingClientRect();
  target.style.visibility = "hidden";
  gsap.set(holder, { position: "fixed", margin: 0, left: from.left, top: from.top, width: from.width, height: from.height, transformOrigin: "0 0" });
  gsap.timeline({ onComplete: onDone })
    .to(".curtain i", { yPercent: -101, duration: 1, stagger: { each: 0.08, from: "center" }, ease: "expo.inOut" })
    .to(holder, { x: to.left - from.left, y: to.top - from.top, scaleX: to.width / from.width, scaleY: to.height / from.height, duration: 1.3, ease: "expo.inOut" }, 0)
    .set(target, { clearProps: "visibility" })
    .to(holder, { autoAlpha: 0, duration: 0.3 });
}

export function playIntro(root: HTMLElement, holder: HTMLElement, onDone: () => void): void {
  gsap.timeline()
    .add(drawLogo(root, holder))
    .add(showName(), "-=.5")
    .add(() => {
      const target = document.querySelector<HTMLElement>(".mark") ?? document.querySelector<HTMLElement>(".nav img");
      if (target) flyToHero(holder, target, onDone);
      else onDone();
    });
}
