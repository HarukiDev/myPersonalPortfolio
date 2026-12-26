import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { nav } from "@/data/site";
import { holdFixed, releaseFixed, releaseFixedAfterSlide } from "@/lib/holdFixed";
import TransitionLink from "./TransitionLink";

const HIDE_WHEN_OPEN = "transition-[opacity,visibility] duration-[250ms] ease-[ease] [.open_&]:invisible [.open_&]:opacity-0";
const HEADER = "nav fixed right-0 left-0 z-20 m-auto flex items-center justify-between transition-all duration-400 ease-[ease] [.open_&]:!bg-transparent [.open_&]:![box-shadow:none] [.open_&]:![backdrop-filter:none]";
const AT_TOP = "top-[env(safe-area-inset-top,0px)] max-w-full px-[6vw] py-5";
const STUCK = "top-[calc(12px+env(safe-area-inset-top,0px))] max-w-[860px] rounded-[99px] bg-[#000d] px-5 py-2.5 [backdrop-filter:blur(12px)] [box-shadow:0_0_0_1px_#fff2]";
const HERE = `ml-auto mr-4 flex items-center gap-2 text-[15px] [animation:in_0.5s] before:size-2 before:rounded-[50%] before:bg-(--blue) before:content-[''] ${HIDE_WHEN_OPEN}`;
const LINK = "flex w-full items-start justify-between border-b border-[#fff3] px-0 py-3.5 text-[clamp(3rem,13vw,5rem)] leading-[1.1] font-medium tracking-[-0.04em] opacity-0 [transform:translateX(120px)_rotate(8deg)] [transition:0.5s_cubic-bezier(0.3,1.6,0.5,1)] first:border-t hover:text-(--blue) [.open_&]:opacity-100 [.open_&]:[transform:none] aria-[current=page]:rounded-2xl aria-[current=page]:bg-(--blue) aria-[current=page]:!px-5 aria-[current=page]:!text-black after:text-[12px] after:tracking-normal after:opacity-50 after:content-['0'_counter(m)] after:[counter-increment:m]";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const lenis = useLenis(({ scroll }) => setStuck(scroll > 80));
  const path = usePathname();
  const close = () => setOpen(false);
  // Also covers the browser back button.
  useEffect(() => {
    releaseFixed();
    setOpen(false);
  }, [path]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    if (open) holdFixed();
    else releaseFixedAfterSlide();
    document.body.classList.toggle("open", open);
    // Only undo our own stop, so the intro's scroll lock is left alone.
    if (open) lenis?.stop();
    return () => {
      document.body.classList.remove("open");
      if (open) lenis?.start();
    };
  }, [open, lenis]);
  const href = (name: string) => (name === "home" ? "/" : `/${name}`);
  const cap = (name: string) => name[0].toUpperCase() + name.slice(1);
  const current = nav.find((name) => href(name) === path) ?? "home";
  const links = nav.map((name) => (
    <TransitionLink key={name} href={href(name)} onNavigate={close} className={LINK} aria-current={current === name ? "page" : undefined}>{cap(name)}</TransitionLink>
  ));
  return (
    <>
      <header className={`${HEADER} ${stuck ? STUCK : AT_TOP}`}>
        <TransitionLink href="/" onNavigate={close} aria-label="Home" className={`block p-1.5 ${HIDE_WHEN_OPEN}`}><img src="/logo.svg" alt="" className="block h-[46px] w-auto min-w-[33px] [filter:brightness(0)_invert(1)]" /></TransitionLink>
        <span className={HERE} key={current}>{cap(current)}</span>
        <button className="burger [display:grid] size-[52px] place-content-center rounded-[50%] bg-white text-black" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}><span className="ic" /></button>
      </header>
      <aside className="drawer fixed top-0 right-0 bottom-0 flex w-full flex-col items-stretch justify-center gap-0 bg-black px-5 py-20 text-white [counter-reset:m]" inert={!open}>{links}</aside>
    </>
  );
}
