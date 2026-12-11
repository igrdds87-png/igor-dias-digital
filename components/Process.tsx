import { Reveal } from "@/components/Reveal";
import { processSteps } from "@/data/process";

export function Process() {
  return (
    <section
      id="processo"
      aria-labelledby="process-title"
      className="bg-[#17191C] text-[#F4F2ED] py-24 sm:py-32 border-t border-[#26282C]"
    >
      <div className="section-shell">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/10 mono text-[#9A9994]">
          <span className="text-[#A58D68]">04 / COMO EU TRABALHO</span>
          <span>DO PROBLEMA À APLICAÇÃO.</span>
        </div>

        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-14">
            <div className="lg:col-span-5 space-y-5">
              <h2
                id="process-title"
                className="font-display font-medium text-[#F4F2ED] tracking-[-0.03em] leading-[1.12] text-[clamp(1.85rem,3.2vw,2.65rem)]"
              >
                Clareza antes do código
                <span className="text-[#A58D68]">.</span>
              </h2>
              <p className="text-sm leading-[1.8] text-[#9A9994] max-w-md">
                Nada de código jogado sem rumo. Cada projeto começa entendendo
                onde você perde tempo ou clientes hoje e vai até a entrega
                funcionando.
              </p>
            </div>

            <div className="lg:col-span-7 border-t border-white/10">
              {processSteps.map((step) => (
                <article
                  key={step.number}
                  className="grid grid-cols-12 gap-4 border-b border-white/10 py-6"
                >
                  <span className="col-span-2 sm:col-span-1 mono text-[#A58D68] pt-1">
                    {step.number}
                  </span>
                  <div className="col-span-10 sm:col-span-11 space-y-1.5">
                    <h3 className="font-display text-base sm:text-lg font-medium text-[#F4F2ED]">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#9A9994]">
                      {step.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
