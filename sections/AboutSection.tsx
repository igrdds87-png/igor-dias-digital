"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ensureGsapRegistered, prefersReducedMotion } from "@/animations/gsapConfig";

const PRACTICAL_AREAS = [
  "Aplicações administrativas",
  "Automação de rotinas",
  "Sistemas jurídicos",
  "Gestão de informações",
  "Experiências comerciais",
  "Desenvolvimento de interfaces",
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;

    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.from(".about-reveal", {
        opacity: 0,
        y: 28,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      gsap.fromTo(
        ".about-image-parallax",
        { yPercent: -4, scale: 1.06 },
        {
          yPercent: 4,
          scale: 1.06,
          ease: "none",
          scrollTrigger: {
            trigger: ".about-image-frame",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="sobre"
      aria-labelledby="sobre-heading"
      className="py-24 sm:py-32 bg-[#F4F2ED] border-t border-[#DFDBD2]"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Cropped Image */}
          <div className="lg:col-span-5 about-reveal">
            <div className="about-image-frame relative aspect-[3/4] w-full max-w-md mx-auto lg:mx-0 overflow-hidden border border-[#DFDBD2] bg-[#ECE9E2]">
              <Image
                src="/images/studio-about.jpg"
                alt="Mesa minimalista de estúdio com caderno grafite, caneta em bronze e notebook sob luz natural"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="about-image-parallax object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#131518]/75 via-[#131518]/20 to-transparent p-6">
                <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#C4AE8B]">
                  Igor Dias · Estúdio Independente
                </p>
              </div>
            </div>
          </div>

          {/* Editorial Copy */}
          <div className="lg:col-span-7 space-y-7">
            <div className="about-reveal space-y-4">
              <p className="eyebrow-label text-[#A58D68]">Sobre Igor</p>
              <h2
                id="sobre-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-[-0.03em] text-[#17191C] leading-[1.1]"
              >
                Por trás de cada solução, existe um problema que merece ser
                resolvido.
              </h2>
            </div>

            <div className="about-reveal space-y-4 text-base leading-relaxed text-[#777873] max-w-2xl">
              <p>
                <strong className="font-medium text-[#17191C]">Igor Dias</strong>{" "}
                é desenvolvedor independente de soluções digitais, dedicado à
                construção de sistemas, automações e interfaces que unem
                funcionalidade real, organização da informação e cuidado estético.
              </p>
              <p>
                A proposta da{" "}
                <strong className="font-medium text-[#17191C]">
                  IGOR DIAS DIGITAL
                </strong>{" "}
                parte de uma premissa objetiva: tecnologia só cumpre seu papel
                quando simplifica o trabalho de quem a utiliza e comunica com
                clareza o valor de quem a apresenta.
              </p>
            </div>

            <div className="about-reveal pt-4 border-t border-[#DFDBD2]">
              <p className="eyebrow-label text-[#777873] mb-4">
                Experiência prática em
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PRACTICAL_AREAS.map((area, idx) => (
                  <div
                    key={area}
                    className="flex items-center gap-3 border border-[#DFDBD2] bg-[#FFFFFF] px-4 py-3"
                  >
                    <span className="font-mono text-[11px] text-[#A58D68]">
                      0{idx + 1}
                    </span>
                    <span className="text-sm font-medium text-[#17191C]">
                      {area}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
