import { gsap, calm } from "./gsap";

// Green closes into a dot at the tap point, the route changes, then the dot opens.
let busy = false;
let resume: (() => void) | null = null;

/** Call once the new route is on screen. */
export function arrived(): void {
  const go = resume;
  resume = null;
  // Two frames so the new page has painted before it is revealed.
  if (go) requestAnimationFrame(() => requestAnimationFrame(go));
}

export function circleWipe(x: number, y: number, navigate: () => void): void {
  if (calm()) return navigate();
  if (busy) return; // ignore double clicks while a wipe is running
  busy = true;
  const size = Math.hypot(window.innerWidth, window.innerHeight) * 2;
  const hole = document.createElement("div");
  hole.style.cssText = `position:fixed;z-index:45;left:${x}px;top:${y}px;border-radius:50%;box-shadow:0 0 0 300vmax #feaf60`;
  document.body.append(hole);
  gsap.set(hole, { xPercent: -50, yPercent: -50 });
  const tl = gsap.timeline({ onComplete: () => { hole.remove(); busy = false; } })
    .fromTo(hole, { width: size, height: size }, { width: 56, height: 56, duration: 0.7, ease: "power3.inOut" })
    .set(hole, { backgroundColor: "#000" })
    .call(() => {
      tl.pause();
      const pulse = gsap.to(hole, { scale: 1.3, duration: 0.35, yoyo: true, repeat: -1 });
      // Reveal when the route has changed; the timer only covers a failed navigation.
      const timer = window.setTimeout(() => resume?.(), 8000);
      resume = () => { resume = null; window.clearTimeout(timer); pulse.kill(); gsap.set(hole, { scale: 1 }); tl.play(); };
      navigate();
    })
    .set(hole, { backgroundColor: "transparent" })
    .to(hole, { width: size, height: size, duration: 0.7, ease: "power3.inOut" });
}
