"use client";

import { useEffect, useRef, useState } from "react";
import { ensureGsapRegistered, prefersReducedMotion } from "@/animations/gsapConfig";

export function EditorialCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !ringRef.current) return;
    if (prefersReducedMotion()) return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    const { gsap } = ensureGsapRegistered();
    const ring = ringRef.current;

    const xTo = gsap.quickTo(ring, "x", { duration: 0.28, ease: "power3.out" });
    const yTo = gsap.quickTo(ring, "y", { duration: 0.28, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      setActive(true);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest<HTMLElement>("[data-cursor]");
      setLabel(cursorEl?.dataset.cursor || null);
    };

    const onLeave = () => {
      setActive(false);
      setLabel(null);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className={`hidden md:block fixed top-0 left-0 z-[90] pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 ${
        active ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        className={`flex items-center justify-center rounded-full border transition-all duration-300 ${
          label
            ? "h-16 w-16 border-[#A58D68] bg-[#131518]/90 text-[#F4F2ED] backdrop-blur-[2px]"
            : "h-7 w-7 border-[#A58D68]/55 bg-transparent"
        }`}
      >
        {label ? (
          <span className="text-[9px] font-medium tracking-[0.14em] uppercase text-center leading-tight px-1">
            {label}
          </span>
        ) : null}
      </div>
    </div>
  );
}
