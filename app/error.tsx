"use client";
import { SEC } from "@/lib/ui";
import { useEffect } from "react";

export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => console.error(error), [error]);
  return (
    <div className={SEC}>
      <h2>This page failed to load.</h2>
      <p>Check your connection, then try again.</p>
      <button className="btn" onClick={reset}>Try again</button>
    </div>
  );
}
