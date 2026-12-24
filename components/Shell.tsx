"use client";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { arrived } from "@/lib/transition";
import { ReactLenis } from "lenis/react";
import { usePageAnimations } from "@/hooks/usePageAnimations";
import Navbar from "./Navbar";
import Preloader from "./Preloader";
import Cursor from "./Cursor";
import Footer from "./Footer";

export default function Shell({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const main = useRef<HTMLElement>(null);
  const path = usePathname();
  const finish = useCallback(() => setReady(true), []);
  usePageAnimations(main, path, ready);
  useEffect(() => { window.scrollTo(0, 0); arrived(); }, [path]);
  return (
    <ReactLenis root>
      {!ready && <Preloader onDone={finish} />}
      <Navbar />
      <main className="page" ref={main}>
        <div key={path}>{children}</div>
        <Footer />
      </main>
      <Cursor />
    </ReactLenis>
  );
}
