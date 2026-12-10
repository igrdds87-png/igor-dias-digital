"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { ensureGsapRegistered, prefersReducedMotion } from "@/animations/gsapConfig";
import { services } from "@/data/services";

interface ServicesSectionProps {
  onSelectService?: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;

    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.from(".service-row", {
        opacity: 0,
        y: 22,
        duration: 0.65,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".services-list",
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleRequestQuote = (serviceTitle: string) => {
    onSelectService?.(serviceTitle);
    const contactEl = document.getElementById("contato");
    if (contactEl) {
      contactEl.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="servicos"
      aria-labelledby="servicos-heading"
      className="py-24 sm:py-32 bg-[#FFFFFF] border-t border-[#DFDBD2]"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Sticky Editorial Left Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start space-y-6">
            <p className="eyebrow-label text-[#A58D68]">Serviços</p>
            <h2
              id="servicos-heading"
              className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#17191C] leading-[1.1]"
            >
              Soluções digitais projetadas para resolver, organizar e converter.
            </h2>
            <p className="text-sm leading-relaxed text-[#777873]">
              Cada entrega nasce da necessidade real do negócio — sem excesso de
              complexidade, sem modelos engessados e com atenção rigorosa ao
              acabamento.
            </p>
            <div className="pt-2">
              <a href="#contato" className="btn-editorial-primary">
                <span>Solicitar orçamento</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Hairline Numbered Services List */}
          <div className="lg:col-span-8 services-list border-t border-[#DFDBD2]">
            {services.map((service) => (
              <div
                key={service.id}
                className="service-row group border-b border-[#DFDBD2] py-6 sm:py-7 transition-colors hover:bg-[#FAF9F6] px-2 sm:px-4 -mx-2 sm:-mx-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start">
                  <span className="sm:col-span-1 font-mono text-xs text-[#A58D68] pt-1">
                    {service.number}
                  </span>

                  <div className="sm:col-span-8 space-y-1.5">
                    <h3 className="font-display text-lg sm:text-xl font-medium text-[#17191C] group-hover:text-[#A58D68] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#777873]">
                      {service.summary}
                    </p>
                  </div>

                  <div className="sm:col-span-3 sm:text-right pt-1">
                    <button
                      type="button"
                      onClick={() => handleRequestQuote(service.deliverableHint)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#17191C] hover:text-[#A58D68] transition-colors"
                    >
                      <span>Orçar este serviço</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#A58D68]" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
