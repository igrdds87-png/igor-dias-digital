"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { ensureGsapRegistered, prefersReducedMotion } from "@/animations/gsapConfig";
import { siteConfig } from "@/config/site";

const HEADLINE_LINES = [
  "Transformo problemas",
  "reais em experiências",
  "digitais.",
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const accentLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;

    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-eyebrow", {
        opacity: 0,
        y: 16,
        duration: 0.65,
        delay: 0.15,
      })
        .from(
          ".hero-line-inner",
          {
            yPercent: 110,
            opacity: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: "power4.out",
          },
          "-=0.35"
        )
        .from(
          ".hero-fade",
          {
            opacity: 0,
            y: 18,
            duration: 0.7,
            stagger: 0.08,
          },
          "-=0.45"
        )
        .from(
          ".hero-arch-line",
          {
            scaleY: 0,
            transformOrigin: "top",
            duration: 1,
            ease: "power3.inOut",
          },
          "-=0.8"
        );
    }, sectionRef);

    // Subtle desktop mouse parallax on architectural geometry
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer || !frameRef.current || !accentLineRef.current) {
      return () => ctx.revert();
    }

    const xTo = gsap.quickTo(frameRef.current, "x", {
      duration: 0.8,
      ease: "power3.out",
    });
    const yTo = gsap.quickTo(frameRef.current, "y", {
      duration: 0.8,
      ease: "power3.out",
    });
    const lineYTo = gsap.quickTo(accentLineRef.current, "y", {
      duration: 0.9,
      ease: "power3.out",
    });

    const onMouseMove = (e: MouseEvent) => {
      const rx = (e.clientX / window.innerWidth - 0.5) * 18;
      const ry = (e.clientY / window.innerHeight - 0.5) * 14;
      xTo(rx);
      yTo(ry);
      lineYTo(-ry * 1.4);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Apresentação"
      className="relative min-h-[92vh] flex flex-col justify-between pt-28 pb-10 sm:pt-36 sm:pb-12 overflow-hidden bg-[#F4F2ED]"
    >
      {/* Architectural Decorative Geometry (Subtle & Mouse-Reactive on Desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="editorial-container relative h-full">
          <div className="hero-arch-line hidden xl:block absolute top-0 bottom-0 right-[25%] w-[1px] bg-[#DFDBD2]" />
          <div
            ref={frameRef}
            className="hidden xl:block absolute top-28 right-8 w-[270px] h-[340px] border border-[#DFDBD2]/90"
          >
            <div className="absolute -top-px left-8 right-8 h-[2px] bg-[#A58D68]" />
            <div className="absolute bottom-6 left-6 right-6 space-y-2">
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#777873]">
                Estúdio Independente
              </p>
              <div className="h-[1px] w-full bg-[#DFDBD2]" />
              <div className="flex justify-between font-mono text-[10px] text-[#777873]">
                <span>SISTEMAS</span>
                <span className="text-[#A58D68]">01 — 04</span>
              </div>
            </div>
          </div>
          <div
            ref={accentLineRef}
            className="hidden xl:block absolute top-52 right-[calc(25%-24px)] w-12 h-[1px] bg-[#A58D68]"
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="editorial-container relative z-10 my-auto">
        <div className="max-w-3xl xl:max-w-[68%]">
          {/* Brand Signature + Availability */}
          <div className="hero-eyebrow flex flex-wrap items-center gap-x-6 gap-y-2 mb-8 sm:mb-10">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#A58D68]" aria-hidden="true" />
              <span className="font-display text-xs sm:text-[13px] font-semibold tracking-[0.24em] text-[#17191C]">
                {siteConfig.brand.lineOne}{" "}
                <span className="text-[#A58D68]">{siteConfig.brand.lineTwo}</span>
              </span>
            </div>
            {siteConfig.brand.availability.active && (
              <span className="inline-flex items-center gap-2 text-xs text-[#777873]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[#A58D68]"
                  aria-hidden="true"
                />
                {siteConfig.brand.availability.label}
              </span>
            )}
          </div>

          {/* Expressive Editorial H1 */}
          <h1 className="font-display text-[clamp(2.25rem,5.3vw,4.75rem)] font-medium leading-[1.05] tracking-[-0.035em] text-[#17191C]">
            {HEADLINE_LINES.map((line, idx) => (
              <span key={idx} className="block overflow-hidden pb-1">
                <span className="hero-line-inner block">
                  {idx === 2 ? (
                    <>
                      digitais<span className="text-[#A58D68]">.</span>
                    </>
                  ) : (
                    line
                  )}
                </span>
              </span>
            ))}
          </h1>

          {/* Subtitle */}
          <p className="hero-fade mt-7 sm:mt-9 max-w-xl text-base sm:text-lg leading-relaxed text-[#777873]">
            Desenvolvimento de sistemas, automações e experiências digitais sob
            medida.
          </p>

          {/* CTAs */}
          <div className="hero-fade mt-9 sm:mt-11 flex flex-wrap items-center gap-4">
            <Link
              href="#projetos"
              data-cursor="EXPLORAR"
              className="btn-editorial-primary group"
            >
              <span>Conhecer projetos</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="#contato"
              className="btn-editorial-secondary group"
            >
              <span>Vamos conversar</span>
              <ArrowUpRight
                className="h-4 w-4 text-[#A58D68] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Editorial Strip */}
      <div className="editorial-container relative z-10 mt-16 sm:mt-20">
        <div className="border-t border-[#DFDBD2] pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="eyebrow-label text-[#777873]">
            {siteConfig.brand.signature}
          </p>
          <a
            href="#projetos"
            className="inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-[#777873] hover:text-[#17191C] transition-colors"
          >
            <span>Rolar para projetos</span>
            <ArrowDown className="h-3.5 w-3.5 text-[#A58D68]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
