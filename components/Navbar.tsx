import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { nav } from "@/data/site";
import TransitionLink from "./TransitionLink";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const lenis = useLenis(({ scroll }) => setStuck(scroll > 80));
  const path = usePathname();
  const close = () => setOpen(false);
  // Also covers the browser back button.
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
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
    <TransitionLink key={name} href={href(name)} onNavigate={close} aria-current={current === name ? "page" : undefined}>{cap(name)}</TransitionLink>
  ));
  return (
    <>
      <header className={stuck ? "nav stuck" : "nav"}>
        <TransitionLink href="/" onNavigate={close} aria-label="Home"><img src="/logo.svg" alt="" /></TransitionLink>
        <span className="here" key={current}>{cap(current)}</span>
        <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}><span className="ic" /></button>
      </header>
      <aside className="drawer" inert={!open}>{links}</aside>
    </>
  );
}
