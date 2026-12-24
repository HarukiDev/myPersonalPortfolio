import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, Flip);
export const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export { gsap, useGSAP, ScrollTrigger, SplitText, Flip };
