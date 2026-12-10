"use client";

import { useEffect, useRef, useState } from "react";
import { ensureGsapRegistered, prefersReducedMotion } from "@/animations/gsapConfig";
import { siteConfig } from "@/config/site";

const STORAGE_KEY = "idd_opening_seen_v1";

export function OpeningReveal() {
  const [visible, setVisible] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (prefersReducedMotion()) return;

    try {
      if (window.sessionStorage.getItem(STORAGE_KEY) === "1") {
        return;
      }
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage restrictions
    }

    const rafId = window.requestAnimationFrame(() => {
      setVisible(true);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    if (!visible || !overlayRef.current) return;

    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setVisible(false),
      });

      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.36, ease: "power3.out" }
      )
        .fromTo(
          lineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.42, ease: "power3.inOut" },
          "-=0.18"
        )
        .fromTo(
          subRef.current,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" },
          "-=0.22"
        )
        .to(
          overlayRef.current,
          {
            yPercent: -100,
            duration: 0.58,
            ease: "power4.inOut",
          },
          "+=0.14"
        );
    }, overlayRef);

    return () => ctx.revert();
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#131518] text-[#F4F2ED] pointer-events-none"
    >
      <div className="w-full max-w-md px-8 text-center">
        <div
          ref={titleRef}
          className="font-display text-lg sm:text-xl tracking-[0.26em] font-medium text-[#F4F2ED] opacity-0"
        >
          {siteConfig.brand.name}
        </div>
        <div
          ref={lineRef}
          className="mx-auto mt-4 h-[1px] w-32 origin-left bg-[#A58D68] scale-x-0"
        />
        <p
          ref={subRef}
          className="mt-4 text-xs tracking-[0.18em] uppercase text-[#9C9D98] opacity-0"
        >
          {siteConfig.brand.signature}
        </p>
      </div>
    </div>
  );
}
