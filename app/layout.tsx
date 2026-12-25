import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/bricolage-grotesque/opsz.css";
import "@fontsource/antonio/700.css";
import "@fontsource/schibsted-grotesk/400.css";
import "@fontsource/schibsted-grotesk/500.css";
import "./globals.css";
import "lenis/dist/lenis.css";
import Shell from "@/components/Shell";

export const metadata: Metadata = {
  title: { default: "Jimmy Maulana", template: "%s | Jimmy Maulana" },
  description: "Portfolio of Jimmy Maulana, web developer and UI/UX designer.",
};
export const viewport: Viewport = { viewportFit: "cover" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body><Shell>{children}</Shell></body>
    </html>
  );
}
