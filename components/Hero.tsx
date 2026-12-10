import { ArrowDown } from "lucide-react";
import { HeroIconCascade } from "@/components/HeroIconCascade";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="bg-[#F4F2ED] text-[#17191C] min-h-[calc(100svh-78px)] flex flex-col justify-between pt-12 pb-8 sm:pt-16 sm:pb-10"
    >
      <div className="section-shell my-auto py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Hierarchy */}
          <div className="lg:col-span-7">
            <h1
              id="hero-title"
              className="font-display font-medium text-[#17191C] tracking-[-0.03em] leading-[1.12] text-[clamp(2.2rem,4.3vw,3.6rem)]"
            >
              Eu construo soluções para problemas reais
              <span className="text-[#A58D68]">.</span>
            </h1>

            <div className="mt-5 inline-flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#A58D68]" aria-hidden="true" />
              <p className="mono text-[#17191C] font-medium">
                ESTÚDIO DIGITAL INDEPENDENTE
              </p>
            </div>

            <p className="mt-7 max-w-xl text-base sm:text-lg leading-relaxed text-[#858580]">
              Sistemas, automação e experiências digitais que nascem de
              necessidades concretas.
            </p>

            <div className="mt-10">
              <a
                href="#origem"
                className="group inline-flex items-center gap-4 text-sm font-medium text-[#17191C] hover:text-[#A58D68] transition-colors"
              >
                <span className="border-b border-[#17191C]/35 pb-1 group-hover:border-[#A58D68] transition-colors">
                  Conhecer a história
                </span>
                <span className="led-arrow-badge" aria-hidden="true">
                  <ArrowDown className="h-3.5 w-3.5 led-arrow-icon" />
                </span>
              </a>
            </div>
          </div>

          {/* Right Organic Vertical Icon Cascade */}
          <div className="lg:col-span-5">
            <HeroIconCascade />
          </div>
        </div>
      </div>

      {/* Discreet Bottom 3-Pillar Strip */}
      <div className="section-shell pt-6">
        <div className="border-t border-[#DDDAD1] pt-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 mono text-[10px] sm:text-[11px] text-[#858580]">
          <span>SISTEMAS SOB MEDIDA</span>
          <span>AUTOMAÇÃO DE PROCESSOS</span>
          <span>EXPERIÊNCIAS DIGITAIS</span>
        </div>
      </div>
    </section>
  );
}
