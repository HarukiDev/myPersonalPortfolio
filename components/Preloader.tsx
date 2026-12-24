import { useEffect, useRef } from "react";
import { useGSAP, calm } from "@/lib/gsap";
import { fetchText } from "@/lib/fetchText";
import { playIntro } from "@/lib/intro";
import { useScrollLock } from "@/hooks/useScrollLock";

export default function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  useScrollLock();
  // Never trap the visitor behind the loader if the animation stalls.
  useEffect(() => {
    const timer = window.setTimeout(onDone, calm() ? 0 : 16000);
    return () => window.clearTimeout(timer);
  }, [onDone]);

  useGSAP((_, safe) => {
    if (calm()) return;
    let off = false;
    const holder = root.current!.querySelector<HTMLElement>(".draw")!;
    const play = safe!((svg: string) => {
      if (off) return;
      holder.innerHTML = svg + svg;
      playIntro(root.current!, holder, onDone);
    });
    fetchText("/logo.svg").then(play).catch((error) => { console.error(error); onDone(); });
    return () => {
      off = true;
      document.querySelector<HTMLElement>(".mark")?.style.removeProperty("visibility");
    };
  }, { scope: root });

  return (
    <div ref={root}>
      <div className="curtain">{[0, 1, 2, 3, 4, 5].map((i) => <i key={i} />)}</div>
      <div className="loader">
        <div className="lg">
          <span className="ring2" /><span className="ring2" /><span className="ring2" />
          <div className="draw" />
          <span className="seed" />
        </div>
        <div className="word" aria-label="Jimmy Maulana">{[..."Jimmy Maulana"].map((c, i) => <i key={i} aria-hidden>{c === " " ? "\u00a0" : c}</i>)}</div>
        <div className="role">Web developer and UI/UX designer</div>
        <b className="count">0</b><div className="bar" />
      </div>
    </div>
  );
}
