"use client";

import { useEffect, useRef } from "react";
import { ensureGsapRegistered, prefersReducedMotion } from "@/animations/gsapConfig";
import { processSteps } from "@/data/process";

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;

    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.from(".process-card", {
        opacity: 0,
        y: 30,
        duration: 0.75,
        stagger: 0.09,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".process-grid",
          start: "top 82%",
          once: true,
        },
      });

      if (progressRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              end: "bottom 75%",
              scrub: 0.6,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="processo"
      aria-labelledby="processo-heading"
      className="py-24 sm:py-32 bg-[#131518] text-[#F4F2ED] border-t border-[#262A31]"
    >
      <div className="editorial-container">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10">
          <div className="lg:col-span-7">
            <p className="eyebrow-label text-[#A58D68] mb-3">
              Método de Trabalho
            </p>
            <h2
              id="processo-heading"
              className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#F4F2ED] leading-[1.08]"
            >
              Do entendimento do problema à aplicação em produção.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm leading-relaxed text-[#9C9D98] max-w-md lg:ml-auto">
              Um fluxo direto, transparente e organizado em seis etapas para
              reduzir incertezas e garantir coerência técnica e visual.
            </p>
          </div>
        </div>

        {/* Scroll-Synced Bronze Progress Rule */}
        <div className="relative h-[1px] w-full bg-[#262A31] mb-12 overflow-hidden">
          <div
            ref={progressRef}
            className="absolute inset-0 origin-left bg-[#A58D68]"
          />
        </div>

        {/* 6 Steps Editorial Grid */}
        <div className="process-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#262A31] border border-[#262A31]">
          {processSteps.map((step) => (
            <article
              key={step.number}
              className="process-card group bg-[#131518] p-7 sm:p-8 flex flex-col justify-between min-h-[230px] transition-colors duration-300 hover:bg-[#181B20]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs tracking-[0.18em] text-[#A58D68]">
                  {step.number}
                </span>
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#777873] group-hover:text-[#9C9D98] transition-colors">
                  {step.focus}
                </span>
              </div>

              <div className="mt-8 space-y-2.5">
                <h3 className="font-display text-xl font-medium text-[#F4F2ED]">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#9C9D98]">
                  {step.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
