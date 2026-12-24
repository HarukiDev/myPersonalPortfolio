import { useEffect } from "react";
import { useLenis } from "lenis/react";
import { ScrollTrigger } from "@/lib/gsap";

const KEYS = new Set([" ", "ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"]);

/** Holds the page at the very top for as long as the calling component is mounted. */
export function useScrollLock(): void {
  const lenis = useLenis();
  useEffect(() => {
    // Stops the browser from restoring the old scroll position after a reload.
    ScrollTrigger.clearScrollMemory("manual");
    const block = (event: Event) => {
      if (event instanceof KeyboardEvent && !KEYS.has(event.key)) return;
      event.preventDefault();
      event.stopPropagation();
    };
    const options = { capture: true, passive: false };
    const events = ["wheel", "touchmove", "keydown"];
    events.forEach((name) => window.addEventListener(name, block, options));
    document.documentElement.classList.add("locked");
    window.scrollTo(0, 0);
    return () => {
      events.forEach((name) => window.removeEventListener(name, block, options));
      document.documentElement.classList.remove("locked");
      window.scrollTo(0, 0);
    };
  }, []);
  useEffect(() => {
    lenis?.stop();
    lenis?.scrollTo(0, { immediate: true, force: true });
    return () => lenis?.start();
  }, [lenis]);
}
