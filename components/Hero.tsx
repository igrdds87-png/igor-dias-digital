import { ArrowDown } from "lucide-react";
import { HeroIconCascade } from "@/components/HeroIconCascade";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="bg-[#F4F2ED] text-[#17191C] min-h-[calc(100svh-78px)] flex flex-col justify-between pt-8 pb-6 sm:pt-14 sm:pb-10 lg:pt-16"
    >
      <div className="section-shell my-auto py-6 sm:py-10 lg:py-12">
        <div className="grid grid-cols-[minmax(0,1fr)_92px] sm:grid-cols-[minmax(0,1fr)_160px] lg:grid-cols-12 gap-3 sm:gap-6 lg:gap-12 items-center">
          {/* Left Editorial Hierarchy */}
          <div className="min-w-0 lg:col-span-7">
            <h1
              id="hero-title"
              className="font-display font-medium text-[#17191C] tracking-[-0.03em] leading-[1.12] text-[clamp(1.65rem,6.5vw,2.2rem)] sm:text-[clamp(2.2rem,4.3vw,3.6rem)]"
            >
              Sistemas e sites feitos para quem não pode perder tempo
              <span className="text-[#A58D68]">.</span>
            </h1>

            <div className="mt-4 sm:mt-5 inline-flex items-center gap-2 sm:gap-3">
              <span className="h-[1px] w-4 sm:w-7 shrink-0 bg-[#A58D68]" aria-hidden="true" />
              <p className="mono !text-[9.5px] sm:!text-[11px] text-[#17191C] font-medium">
                ESTÚDIO DIGITAL INDEPENDENTE
              </p>
            </div>

            <p className="mt-4 sm:mt-7 max-w-xl text-[13.5px] sm:text-base lg:text-lg leading-relaxed text-[#858580]">
              Da automação de audiências à loja aberta 24h: tecnologia sob
              medida construída a partir de necessidades reais.
            </p>

            <div className="mt-7 sm:mt-10">
              <a
                href="#origem"
                className="group inline-flex items-center gap-2.5 sm:gap-4 text-xs sm:text-sm font-medium text-[#17191C] hover:text-[#A58D68] transition-colors whitespace-nowrap"
              >
                <span className="border-b border-[#17191C]/35 pb-1 group-hover:border-[#A58D68] transition-colors">
                  Conhecer a história
                </span>
                <span className="led-arrow-badge shrink-0" aria-hidden="true">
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
          <span>SITES E LOJAS VIRTUAIS</span>
        </div>
      </div>
    </section>
  );
}
