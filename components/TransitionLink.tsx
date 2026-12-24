import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";
import { circleWipe } from "@/lib/transition";

type Props = Omit<ComponentProps<typeof Link>, "href" | "onClick" | "onNavigate"> & {
  href: string;
  onNavigate?: () => void;
};

export default function TransitionLink({ href, onNavigate, children, ...props }: Props) {
  const router = useRouter();
  const path = usePathname();
  const go = (event: MouseEvent<HTMLAnchorElement>) => {
    // Leave "open in new tab / window" to the browser.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (href === path) return onNavigate?.();
    // Keyboard clicks have no pointer position, so start from the link itself.
    const box = event.currentTarget.getBoundingClientRect();
    const x = event.clientX || box.left + box.width / 2;
    const y = event.clientY || box.top + box.height / 2;
    circleWipe(x, y, () => { onNavigate?.(); router.push(href); });
  };
  return <Link href={href} onClick={go} {...props}>{children}</Link>;
}
