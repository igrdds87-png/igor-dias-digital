"use client";

import { useEffect, useState } from "react";

const GREETINGS = ["Olá", "Hello", "Hola", "Bonjour", "Olá."];
const STORAGE_KEY = "igrdds-intro-v3-seen";

export function GreetingIntro() {
  const [phase, setPhase] = useState<"idle" | "playing" | "exiting" | "done">(
    "idle"
  );
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const alreadySeen = window.sessionStorage.getItem(STORAGE_KEY) === "1";

    if (reducedMotion || alreadySeen) {
      const raf = window.requestAnimationFrame(() => setPhase("done"));
      return () => window.cancelAnimationFrame(raf);
    }

    const startRaf = window.requestAnimationFrame(() => setPhase("playing"));

    const timers: number[] = [];
    const stepDurations = [420, 170, 170, 170, 360];
    let elapsed = 0;

    stepDurations.forEach((duration, i) => {
      if (i > 0) {
        timers.push(
          window.setTimeout(() => {
            setIndex(i);
          }, elapsed)
        );
      }
      elapsed += duration;
    });

    timers.push(
      window.setTimeout(() => {
        setPhase("exiting");
        window.sessionStorage.setItem(STORAGE_KEY, "1");
      }, elapsed)
    );

    timers.push(
      window.setTimeout(() => {
        setPhase("done");
      }, elapsed + 520)
    );

    return () => {
      window.cancelAnimationFrame(startRaf);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const dismiss = () => {
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    }
    setPhase("done");
  };

  if (phase === "idle" || phase === "done") return null;

  return (
    <div
      role="presentation"
      onClick={dismiss}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F5F4F0] text-[#141413] cursor-pointer select-none transition-all duration-500 ease-out ${
        phase === "exiting"
          ? "-translate-y-full opacity-0 pointer-events-none"
          : "translate-y-0 opacity-100"
      }`}
    >
      <div className="flex items-center gap-3.5">
        <span
          className="h-2.5 w-2.5 bg-[#0047FF]"
          aria-hidden="true"
        />
        <span
          aria-live="polite"
          className="font-display text-4xl sm:text-6xl font-semibold tracking-[-0.04em] text-[#141413]"
        >
          {GREETINGS[index]}
        </span>
      </div>
    </div>
  );
}
