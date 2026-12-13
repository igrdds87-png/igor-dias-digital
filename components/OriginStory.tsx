"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const TIMELINE_STEPS = [
  {
    number: "01",
    title: "A rotina",
    description:
      "Sentir de perto o peso das tarefas repetitivas e da falta de organização no dia a dia do estágio.",
  },
  {
    number: "02",
    title: "A primeira solução",
    description:
      "Criar o CEJUSC Empresarial para resolver um problema real e acelerar o que antes tomava tempo demais.",
  },
  {
    number: "03",
    title: "A expansão",
    description:
      "Criar a Meridian para o meu uso pessoal e levar essa mesma forma prática de trabalhar para projetos de empresas e negócios.",
  },
  {
    number: "04",
    title: "O estúdio",
    description:
      "Reunir essa prática toda na IGOR DIAS DIGITAL, atendendo empresas e profissionais em todo o Brasil.",
  },
];

export function OriginStory() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStep = TIMELINE_STEPS[activeIndex] ?? TIMELINE_STEPS[0];

  return (
    <section
      id="origem"
      aria-labelledby="origin-title"
      className="bg-[#F5F4F0] text-[#141413] py-14 sm:py-24 lg:py-32 border-t border-[#DCD8CE]"
    >
      <div className="section-shell space-y-24">
        {/* Sobre / Origem — Clean Editorial Spread */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#0047FF]">
                Sobre / Origem
              </p>
              <h2
                id="origin-title"
                className="font-display font-semibold text-[#141413] tracking-[-0.035em] leading-[1.1] text-[clamp(1.9rem,3.4vw,2.9rem)]"
              >
                Antes de criar soluções para outras pessoas, precisei resolver
                os problemas da minha própria rotina
                <span className="text-[#0047FF]">.</span>
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-6 text-base leading-[1.85] text-[#5C5B56] max-w-2xl">
              <p>
                A tecnologia sempre esteve presente na minha vida, mas foi entre
                a faculdade de Direito e a rotina do estágio que ela passou a
                fazer sentido na prática.
              </p>
              <p>
                Cansado de repetir as mesmas tarefas manuais todos os dias,
                decidi construir minha própria ferramenta. Foi assim que nasceu
                o CEJUSC Empresarial.
              </p>
              <p className="text-[#141413] font-medium">
                Depois disso, um projeto puxou o outro. Veio a Meridian, vieram
                os primeiros trabalhos para empresas e profissionais, e hoje
                atendo clientes de todo o Brasil pela IGOR DIAS DIGITAL.
              </p>

              <div className="pt-2">
                <a
                  href="#projetos"
                  className="group inline-flex items-center gap-2.5 text-sm font-medium text-[#141413] hover:text-[#0047FF] transition-colors"
                >
                  <span className="border-b border-[#141413]/25 pb-1 group-hover:border-[#0047FF] transition-colors">
                    Ver essa trajetória nos projetos
                  </span>
                  <ArrowRight
                    className="h-4 w-4 text-[#0047FF] transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Trajetória — Interactive Narrative Rail (No repetitive boxes) */}
        <Reveal>
          <div
            id="trajetoria"
            className="pt-16 border-t border-[#DCD8CE] scroll-mt-20 space-y-10"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#0047FF]">
                  Trajetória
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#141413]">
                  Quatro marcos que moldaram o estúdio
                  <span className="text-[#0047FF]">.</span>
                </h3>
              </div>

              <span className="font-mono text-xs text-[#5C5B56]">
                {currentStep.number} / 04
              </span>
            </div>

            {/* Interactive Step Tabs */}
            <div
              role="tablist"
              aria-label="Etapas da trajetória"
              className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3"
            >
              {TIMELINE_STEPS.map((step, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={step.number}
                    type="button"
                    role="tab"
                    id={`traj-tab-${step.number}`}
                    aria-selected={isActive}
                    aria-controls={`traj-panel-${step.number}`}
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    className={`relative text-left pb-4 pt-3 px-1 border-b-2 transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "border-[#0047FF] text-[#141413]"
                        : "border-[#DCD8CE] text-[#5C5B56] hover:text-[#141413] hover:border-[#141413]/40"
                    }`}
                  >
                    <span
                      className={`block font-mono text-[11px] mb-1 ${
                        isActive ? "text-[#0047FF]" : "text-[#5C5B56]/70"
                      }`}
                    >
                      {step.number}
                    </span>
                    <span className="font-display text-sm sm:text-base font-semibold tracking-[-0.01em]">
                      {step.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Stage Spotlight */}
            <div
              role="tabpanel"
              id={`traj-panel-${currentStep.number}`}
              aria-labelledby={`traj-tab-${currentStep.number}`}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center py-6 sm:py-8"
            >
              <div className="lg:col-span-3">
                <span className="font-display text-6xl sm:text-7xl font-semibold tracking-[-0.05em] text-[#0047FF]/20 select-none">
                  {currentStep.number}
                </span>
              </div>
              <div className="lg:col-span-9 space-y-2">
                <h4 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#141413]">
                  {currentStep.title}
                </h4>
                <p className="text-base sm:text-lg leading-[1.75] text-[#5C5B56] max-w-2xl">
                  {currentStep.description}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
