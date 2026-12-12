import { Reveal } from "@/components/Reveal";
import { processSteps } from "@/data/process";

export function Process() {
  return (
    <section
      id="processo"
      aria-labelledby="process-title"
      className="bg-[#F5F4F0] text-[#141413] py-24 sm:py-32 border-t border-[#DCD8CE]"
    >
      <div className="section-shell">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#0047FF]">
                Processo
              </p>
              <h2
                id="process-title"
                className="font-display font-semibold text-[#141413] tracking-[-0.035em] leading-[1.08] text-[clamp(2rem,3.4vw,2.9rem)]"
              >
                Clareza antes do código
                <span className="text-[#0047FF]">.</span>
              </h2>
              <p className="text-sm sm:text-[15px] leading-[1.8] text-[#5C5B56] max-w-md">
                Nada de código jogado sem rumo. Cada projeto começa entendendo
                onde você perde tempo ou clientes hoje e vai até a entrega
                funcionando.
              </p>
            </div>

            {/* Vertical Progressive Timeline (No boxes) */}
            <ol className="lg:col-span-7 relative border-l border-[#DCD8CE] pl-7 sm:pl-9 space-y-10">
              {processSteps.map((step) => (
                <li key={step.number} className="relative space-y-2">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[34px] sm:-left-[42px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#F5F4F0] ring-2 ring-[#0047FF]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0047FF]" />
                  </span>

                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-[#0047FF]">
                      {step.number}
                    </span>
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-[#141413]">
                      {step.title}
                    </h3>
                  </div>

                  <p className="text-sm sm:text-[15px] leading-[1.75] text-[#5C5B56] max-w-xl">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
