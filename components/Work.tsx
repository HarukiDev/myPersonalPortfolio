"use client";
import { useRef } from "react";
import { gsap, useGSAP, calm } from "@/lib/gsap";
import type { Project } from "@/types/content";
import { ProjectCard } from "./Blocks";

// The list leaves completely before the cards arrive, so nothing ever crosses over anything else.
export default function Work({ items }: { items: Project[] }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (calm()) return;
    gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "+=200%", pin: true, scrub: 0.6 } })
      .to(".wl li", { xPercent: -12, autoAlpha: 0, stagger: 0.06, duration: 0.3, ease: "power2.in" }, 0.3)
      .fromTo(".work .card", { y: 90, autoAlpha: 0, clipPath: "inset(100% 0% 0% 0%)" },
        { y: 0, autoAlpha: 1, clipPath: "inset(0% 0% 0% 0%)", stagger: 0.09, duration: 0.5, ease: "power3.out" }, 0.74)
      .to({}, { duration: 0.4 });
  }, { scope: root });
  return (
    <div className="gallery" ref={root}>
      <h2>Selected work</h2>
      <div className="stage">
        <ul className="wl" aria-hidden>
          {items.map((p) => <li key={p.name}><img src={p.image!} alt="" /><b>{p.name}</b><span>{p.info}</span></li>)}
        </ul>
        <div className="work">{items.map((p) => <ProjectCard key={p.name} {...p} />)}</div>
      </div>
    </div>
  );
}
