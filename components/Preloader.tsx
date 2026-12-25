import { useEffect, useRef } from "react";
import { useGSAP, calm } from "@/lib/gsap";
import { fetchText } from "@/lib/fetchText";
import { playIntro } from "@/lib/intro";
import { useScrollLock } from "@/hooks/useScrollLock";

const RING = "ring2 absolute top-[calc(50%-14px)] left-[calc(50%-14px)] size-7 rounded-[50%] border border-(--blue) opacity-0";
// The logo SVGs are injected at runtime, so they are styled from the wrapper.
const DRAW = "draw relative aspect-[50/62] w-[clamp(130px,22vh,200px)] [&_svg]:absolute [&_svg]:inset-0 [&_svg]:size-full [&_svg]:overflow-visible [&_path]:fill-(--blue) [&_path]:stroke-(--blue) [&_path]:[stroke-width:0.6] [&_svg+svg_path]:stroke-none";
const WORD_FONT = "[font:700_clamp(2.4rem,9vw,5rem)/1.2_Antonio,Impact,sans-serif]";
const COUNT_FONT = "[font:700_clamp(4rem,16vw,12rem)/1_Antonio,Impact,sans-serif]";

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
      <div className="curtain fixed inset-0 z-50 flex">{[0, 1, 2, 3, 4, 5].map((i) => <i key={i} className="-mr-px flex-1 bg-[#000] [border-bottom:6px_solid_var(--blue)]" />)}</div>
      {/* Class names without styles (curtain, draw, seed, ...) are hooks for the GSAP intro. */}
      <div className="pointer-events-none fixed inset-0 z-[51] [display:grid] place-content-center justify-items-center gap-3.5 overflow-hidden text-[1.2rem] text-(--ink)">
        <div className="relative justify-self-center">
          {[0, 1, 2].map((i) => <span key={i} className={RING} />)}
          <div className={DRAW} />
          <span className="seed invisible absolute top-[2.44%] left-[51.76%] aspect-square w-[27.97%] rounded-[50%] bg-(--blue)" />
        </div>
        <div className={`word invisible flex justify-center overflow-hidden uppercase ${WORD_FONT}`} aria-label="Jimmy Maulana">{[..."Jimmy Maulana"].map((c, i) => <i key={i} className="inline-block not-italic" aria-hidden>{c === " " ? "\u00a0" : c}</i>)}</div>
        <div className="role invisible px-4 text-center text-[clamp(0.8rem,2.6vw,1.1rem)]">Web developer and UI/UX designer</div>
        <b className={`count absolute right-[5vw] bottom-[3vh] text-(--blue) ${COUNT_FONT}`}>0</b>
        <div className="bar absolute bottom-0 left-0 h-1 w-full bg-(--blue) [transform-origin:left] [transform:scaleX(0)]" />
      </div>
    </div>
  );
}
