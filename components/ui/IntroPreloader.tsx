"use client";

import { useEffect, useState } from "react";

export function IntroPreloader() {
  const [phase, setPhase] = useState<"hidden" | "visible" | "leaving">("visible");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = requestAnimationFrame(() => setPhase("hidden"));
      return () => cancelAnimationFrame(frame);
    }
    try {
      if (window.sessionStorage.getItem("obsidian-intro-seen")) {
        const frame = requestAnimationFrame(() => setPhase("hidden"));
        return () => cancelAnimationFrame(frame);
      }
      window.sessionStorage.setItem("obsidian-intro-seen", "true");
    } catch {
      // Keep the intro available when browser storage is disabled.
    }

    const leaveTimer = window.setTimeout(() => setPhase("leaving"), 680);
    const removeTimer = window.setTimeout(() => setPhase("hidden"), 1280);
    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (phase === "hidden") return null;

  return (
    <div aria-hidden="true" className={`intro-preloader intro-preloader--${phase}`}>
      <div className="intro-preloader__row">
        <span className="intro-preloader__wordmark">SW.</span>
        <span>OBSIDIAN / PORTFOLIO</span>
        <span>2026</span>
      </div>
      <div className="intro-preloader__title">Building something<br /><em>worth exploring.</em></div>
      <div className="intro-preloader__progress"><span /></div>
      <div className="intro-preloader__footer"><span>SAKITH WIJESINGHE</span><span>EXPERIENCE / 001</span></div>
    </div>
  );
}
