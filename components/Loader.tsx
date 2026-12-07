"use client";

import { useEffect, useState } from "react";

/** Short intro screen: shown once per session, skipped for reduced-motion users. */
export function Loader() {
  const [phase, setPhase] = useState<"show" | "hide" | "gone">("show");

  useEffect(() => {
    let skip = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    try {
      if (sessionStorage.getItem("az-loaded")) skip = true;
      sessionStorage.setItem("az-loaded", "1");
    } catch {}
    const hold = skip ? 0 : 950;
    const t1 = window.setTimeout(() => setPhase("hide"), hold);
    const t2 = window.setTimeout(() => setPhase("gone"), hold + 500);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      id="loader"
      aria-hidden="true"
      className={`fixed inset-0 z-[100] grid place-items-center bg-bg transition-opacity duration-500 ${
        phase === "hide" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center">
        <p className="font-display text-5xl tracking-tight">
          AZ<span className="text-accent">.</span>
        </p>
        <div className="mt-5 h-px w-40 overflow-hidden bg-line">
          <div className="h-full origin-left animate-load bg-accent" />
        </div>
        <p className="eyebrow mt-3 text-muted">Loading portfolio</p>
      </div>
    </div>
  );
}
