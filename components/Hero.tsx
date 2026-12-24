"use client";
import { useRef, useState } from "react";
import { gsap, useGSAP, ScrollTrigger, calm } from "@/lib/gsap";
import IdCard from "./IdCard";
import { createLogoDust } from "@/lib/logoDust";

// Two separate sections that share one particle layer, so the pieces of the logo carry across the border.
export default function Hero({ images }: { images: string[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [card, setCard] = useState(false);
  useGSAP(() => {
    const el = root.current!;
    const hero = el.querySelector<HTMLElement>(".hero3d")!, names = el.querySelector<HTMLElement>(".names")!;
    const cv = el.querySelector("canvas")!;
    const mark = el.querySelector<HTMLImageElement>(".mark")!;
    const chars = [...el.querySelectorAll<HTMLElement>(".nm i")];
    const logo = new Image();
    let p = 0, q = 0, px = -999, py = -999;
    const dust = createLogoDust(cv, mark, logo);

    const tick = (time: number) => {
      for (const c of chars) {
        const line = c.parentElement!, r = line.getBoundingClientRect();
        const cx = r.left + ((c.offsetLeft + c.offsetWidth / 2) / line.offsetWidth) * r.width;
        const near = q < 0.25 ? Math.max(0, 1 - Math.hypot(px - cx, py - r.top - r.height / 2) / 220) : 0;
        c.style.transform = `scale(${1 + near * (0.22 + 0.12 * Math.sin(time * 9))})`;
        c.style.color = near > 0.45 ? "var(--blue)" : "";
      }
      dust.draw(p, q, px, py, time);
    };

    logo.onload = dust.build;
    logo.src = "/logo.svg";
    gsap.ticker.add(tick);
    const rx = gsap.quickTo(mark, "rotationX", { duration: 0.6 }), ry = gsap.quickTo(mark, "rotationY", { duration: 0.6 });
    const move = (e: PointerEvent) => {
      px = e.clientX; py = e.clientY;
      if (!calm()) { rx((0.5 - py / window.innerHeight) * 22); ry((px / window.innerWidth - 0.5) * 28); }
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("resize", dust.build);
    gsap.set(mark, { xPercent: -50, transformPerspective: 900 });

    if (calm()) setCard(true);
    else {
      // Section 1 scrolls away normally while the logo stays in view and breaks apart.
      ScrollTrigger.create({ trigger: hero, start: "top top", end: "bottom top", onUpdate: (s) => {
        p = s.progress;
        gsap.set(mark, { y: p * hero.offsetHeight, opacity: Math.max(0, 1 - p * 8) });
        gsap.set(".wall", { opacity: 0.55 * (1 - p), xPercent: -8 * p });
      } });
      gsap.timeline({ scrollTrigger: { trigger: names, start: "top top", end: "+=220%", pin: true, scrub: 0.6,
        onUpdate: (s) => { q = s.progress; setCard(s.progress > 0.66); } } })
        .to(".nm > span", { scaleY: 2.6, ease: "power2.inOut", duration: 0.2 }, 0.28)
        .to(".nm > span", { scaleX: 0.04, y: (i) => (i ? "-.55em" : ".55em"), ease: "power3.in", duration: 0.16 }, 0.48)
        .to(".nm", { autoAlpha: 0, duration: 0.04 }, 0.64)
        .to({}, { duration: 0.32 }, 0.68);
    }
    return () => { logo.onload = null; gsap.ticker.remove(tick); window.removeEventListener("pointermove", move); window.removeEventListener("resize", dust.build); };
  }, { scope: root });

  return (
    <div className="scene" ref={root}>
      <div className="dust" aria-hidden><canvas /></div>
      <div className="hero3d">
        <div className="wall" aria-hidden>
          {[0, 1, 2].map((r) => <div key={r}>{[...images, ...images].map((_, i) => <img key={i} src={images[(i + r * 2) % images.length]} alt="" />)}</div>)}
        </div>
        <img className="mark" src="/logo.svg" alt="Logo" />
      </div>
      <div className="names">
        <div className="nm" aria-label="Jimmy Maulana">
          {["Jimmy", "Maulana"].map((w) => <span key={w} aria-hidden>{[...w].map((c, i) => <i key={i}>{c}</i>)}</span>)}
        </div>
        <IdCard show={card} />
      </div>
    </div>
  );
}
