import { ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="bg-[#F4F2ED] text-[#17191C] min-h-[calc(100svh-78px)] flex flex-col justify-between py-10 sm:py-14"
    >
      {/* Top Bar */}
      <div className="section-shell">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#DDDAD1]">
          <div className="inline-flex items-center gap-3">
            <span
              className="h-[1px] w-7 bg-[#A58D68]"
              aria-hidden="true"
            />
            <span className="mono text-[#17191C] font-medium">
              ESTÚDIO DIGITAL INDEPENDENTE
            </span>
          </div>
          <span className="mono text-[#858580]">
            MACAPÁ, AP · ATENDIMENTO EM TODO O BRASIL
          </span>
        </div>
      </div>

      {/* Main Editorial Opening */}
      <div className="section-shell my-auto py-16 sm:py-24">
        <div className="max-w-3xl">
          <h1
            id="hero-title"
            className="font-display font-medium text-[#17191C] tracking-[-0.03em] leading-[1.12] text-[clamp(2.25rem,4.5vw,3.75rem)]"
          >
            Eu construo soluções para problemas reais
            <span className="text-[#A58D68]">.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base sm:text-lg leading-relaxed text-[#858580]">
            Sistemas, automação e experiências digitais que nascem de
            necessidades concretas.
          </p>

          <div className="mt-12">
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
      </div>

      {/* Subtle Bottom Hairline */}
      <div className="section-shell">
        <div className="pt-5 border-t border-[#DDDAD1] flex items-center justify-between text-[11px] text-[#858580] mono">
          <span>IGOR DIAS DIGITAL</span>
          <span className="text-[#A58D68]">01 — 04</span>
        </div>
      </div>
    </section>
  );
}
