"use client";
import { useRef } from "react";
import { gsap, useGSAP, calm } from "@/lib/gsap";

export default function IdCard({ show = true }: { show?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const shown = useRef(false);
  const exit = useRef<gsap.core.Timeline | null>(null);
  // Pendulum: the rig rotates about the top of the lanyard, and the ribbon bends behind the motion.
  useGSAP(() => {
    if (calm()) return;
    const el = root.current!, rig = el.querySelector<HTMLElement>(".rig")!, card = el.querySelector<HTMLElement>(".idc")!;
    const bands = el.querySelectorAll<SVGPathElement>(".band");
    let angle = 0, speed = 0, bend = 0, last = 0;
    const swing = () => {
      speed = (speed - angle * 0.008) * 0.982;
      angle += speed;
      bend += (-speed * 45 - bend) * 0.1;
      gsap.set(rig, { rotation: angle });
      bands.forEach((b, i) => {
        const from = i % 2 ? 250 : 50, pull = i % 2 ? 198 : 102;
        b.setAttribute("d", `M${from} -900 L${from} -40 C ${from + bend} 90, ${pull + bend * 1.6} 170, 150 262`);
      });
    };
    const push = (e: PointerEvent) => {
      speed += gsap.utils.clamp(-0.4, 0.4, (e.clientX - (last || e.clientX)) * 0.01);
      last = e.clientX;
      const r = card.getBoundingClientRect();
      gsap.to(card, { rotationY: ((e.clientX - r.left) / r.width - 0.5) * 30, rotationX: (0.5 - (e.clientY - r.top) / r.height) * 18 });
    };
    const out = () => { last = 0; gsap.to(card, { rotationX: 0, rotationY: 0 }); };
    const kick = () => { angle = 7; speed = 0; };
    el.addEventListener("drop", kick);
    gsap.set(rig, { autoAlpha: 0 });
    gsap.ticker.add(swing);
    card.addEventListener("pointermove", push);
    card.addEventListener("pointerleave", out);
    return () => { gsap.ticker.remove(swing); el.removeEventListener("drop", kick); card.removeEventListener("pointermove", push); card.removeEventListener("pointerleave", out); };
  }, { scope: root });

  useGSAP(() => {
    if (calm()) return;
    const el = root.current!;
    const rig = el.querySelector<HTMLElement>(".rig")!;
    if (show) {
      shown.current = true;
      exit.current?.kill();
      // Caught halfway through leaving: come back from where it is, without jumping.
      if (Number(gsap.getProperty(rig, "opacity")) > 0.05) {
        gsap.to(rig, { y: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out", overwrite: true });
        return;
      }
      el.dispatchEvent(new Event("drop"));
      gsap.fromTo(rig, { y: () => -window.innerHeight, autoAlpha: 1 }, { y: 0, duration: 1.4, ease: "elastic.out(1,.75)", overwrite: true });
      gsap.fromTo(".idc", { scaleX: 0.05, scaleY: 0.5, transformOrigin: "50% 17px" }, { scaleX: 1, scaleY: 1, duration: 0.8, ease: "back.out(1.6)" });
    } else if (shown.current) {
      shown.current = false;
      // A small dip, then the lanyard reels it back up and it fades on the way.
      exit.current = gsap.timeline()
        .to(rig, { y: 30, duration: 0.35, ease: "sine.inOut", overwrite: true })
        .to(rig, { y: () => -window.innerHeight, duration: 1.2, ease: "power2.inOut" })
        .to(rig, { autoAlpha: 0, duration: 0.7, ease: "none" }, "-=.7");
    }
  }, { scope: root, dependencies: [show] });

  return (
    <div className="idw" ref={root}>
      <div className="rig">
        <svg className="lanyard" viewBox="0 0 300 300" aria-hidden>
          {[0, 1].map((i) => <path key={"e" + i} className="band edge" d={`M${i ? 250 : 50} -40 L150 262`} />)}
          {[0, 1].map((i) => <path key={"c" + i} className="band cloth" d={`M${i ? 250 : 50} -40 L150 262`} />)}
          {[0, 1].map((i) => <path key={"s" + i} className="band stitch" d={`M${i ? 250 : 50} -40 L150 262`} />)}
          <rect x="136" y="252" width="28" height="22" rx="5" className="metal" />
          <circle cx="150" cy="288" r="15" className="clip-ring" />
        </svg>
        <div className="idc">
          <i className="hole" />
          <div className="face"><img src="/me.webp" alt="Jimmy Maulana" draggable={false} /></div>
          <strong>Jimmy Maulana</strong><span>Web developer and UI/UX designer</span>
          <span>Business Support Staff at BNI</span>
          <div className="dl mt-3.5 flex gap-2">
            <a href="/resume-jimmy-maulana.pdf" download>Resume</a>
            <a href="/cv-jimmy-maulana.pdf" download>CV</a>
          </div>
          <i className="rivet" /><i className="rivet r" />
        </div>
      </div>
    </div>
  );
}
