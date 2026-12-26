"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";

/** Types itself out the first time the footer is seen; each letter reacts to the pointer. */
export default function FooterName({ text }: { text: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [typed, setTyped] = useState(false);
  useEffect(() => {
    // Watch the wrapper, because the footer itself is fixed and revealed by clipping.
    const wrap = root.current?.closest(".fw");
    if (!wrap || !("IntersectionObserver" in window)) return setTyped(true);
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setTyped(true);
      seen.disconnect();
    }, { threshold: 0.6 });
    seen.observe(wrap);
    return () => seen.disconnect();
  }, []);
  return (
    <div className={`giant text-center whitespace-nowrap [font:700_14vw/1_Antonio,Impact,sans-serif] ${typed ? "typed" : ""}`} ref={root} aria-label={text}>
      {[...text].map((c, i) => <span key={i} className="gl" style={{ "--i": i } as CSSProperties} aria-hidden>{c === " " ? "\u00a0" : c}</span>)}
    </div>
  );
}
