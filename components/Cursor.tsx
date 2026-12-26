import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

const INTERACTIVE = "a, button, article, summary";

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    // quickTo reuses one tween instead of creating one per mouse move.
    const toX = gsap.quickTo(dot.current, "x", { duration: 0.3 });
    const toY = gsap.quickTo(dot.current, "y", { duration: 0.3 });
    let hovering = false;
    let shown = false;
    const move = (e: PointerEvent) => {
      // The first move places the dot right under the mouse instead of gliding in from the corner.
      toX(e.clientX, shown ? undefined : e.clientX);
      toY(e.clientY, shown ? undefined : e.clientY);
      if (!shown) {
        shown = true;
        gsap.set(dot.current, { visibility: "visible" });
      }
      const next = e.target instanceof Element && e.target.closest(INTERACTIVE) !== null;
      if (next === hovering) return;
      hovering = next;
      gsap.to(dot.current, { scale: next ? 3.5 : 1, duration: 0.3 });
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return <div ref={dot} className="cursor" />;
}
