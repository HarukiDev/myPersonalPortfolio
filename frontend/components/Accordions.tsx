"use client";
import { useRef } from "react";
import { useGSAP, ScrollTrigger, calm } from "@/lib/gsap";
import type { Group } from "@/types/content";

export default function Accordions({ groups, pinned = true }: { groups: Group[]; pinned?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  // Each group is pinned and scrolling opens one item at a time, starting from the top one.
  useGSAP(() => {
    // Unpinned: every item is simply open, so the page scrolls normally with no held or blank screens.
    if (!pinned || calm()) return;
    root.current!.querySelectorAll<HTMLElement>(".acc").forEach((group) => {
      const items = group.querySelectorAll("details");
      const open = (n: number) => items.forEach((d, i) => (d.open = i === n));
      open(0);
      if (items.length < 2) return;
      const fits = group.offsetHeight + 120 < window.innerHeight;
      ScrollTrigger.create({
        trigger: group,
        start: fits ? "top 100px" : "top 50%",
        end: fits ? `+=${items.length * 260}` : "bottom 50%",
        pin: fits,
        onUpdate: (s) => open(Math.min(items.length - 1, Math.floor(s.progress * items.length))),
      });
    });
  }, { scope: root });
  return (
    <div ref={root}>
      {groups.map((group) => (
        <div className="acc" key={group.heading}>
          {group.heading && <h2>{group.heading}</h2>}
          {group.items.map((item, i) => (
            <details key={item.title} open={!pinned || i === 0}>
              <summary><span>{item.title}</span><b>{item.meta}</b></summary>
              {item.points.map((point) => <p key={point}>{point}</p>)}
            </details>
          ))}
        </div>
      ))}
    </div>
  );
}
