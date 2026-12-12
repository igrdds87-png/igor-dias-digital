


import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const TIMELINE_STEPS = [
  {
    number: "01",
    title: "A ROTINA",
    description:
      "Sentir na pele o peso de tarefas repetitivas e falhas de organização no dia a dia do estágio.",
  },
  {
    number: "02",
    title: "A PRIMEIRA SOLUÇÃO",
    description:
      "Transformar uma dor real em código: criar o CEJUSC Empresarial e acelerar o que antes era lento.",
  },
  {
    number: "03",
    title: "A EXPANSÃO",
    description:
      "Dar vida à Meridian e levar essa mesma visão prática para empresas e negócios digitais.",
  },
  {
    number: "04",
    title: "O ESTÚDIO",
    description:
      "Reunir experiência prática, visão de produto e desenvolvimento sob a IGOR DIAS DIGITAL.",
  },
];

export function OriginStory() {
  return (
    <section
      id="sobre"
      aria-labelledby="origin-title"
      className="bg-[#FFFFFF] text-[#17191C] py-24 sm:py-32 border-t border-[#DDDAD1]"
    >
      <div className="section-shell">
        <span id="origem" className="anchor-alias" />
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#DDDAD1] mono text-[#858580]">
          <span className="text-[#A58D68]">01 / A ORIGEM</span>
          <span>COMO O ESTÚDIO NASCEU</span>
        </div>

        {/* Two-Column Editorial Composition */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 py-14 sm:py-20 items-start">
            <div className="lg:col-span-6">
              <h2
                id="origin-title"
                className="font-display font-medium text-[#17191C] tracking-[-0.03em] leading-[1.14] text-[clamp(1.75rem,3.1vw,2.65rem)]"
              >
                Antes de criar soluções para outras pessoas, precisei resolver
                os problemas da minha própria rotina
                <span className="text-[#A58D68]">.</span>
              </h2>
            </div>

            <div className="lg:col-span-6 space-y-5 text-[15px] leading-[1.8] text-[#555652] max-w-xl">
              <p>
                A tecnologia sempre fez parte do meu caminho, mas foi entre a
                faculdade de Direito e a prática do estágio que ela ganhou
                propósito de verdade.
              </p>
              <p>
                Ao lidar todos os dias com tarefas repetitivas que tomavam tempo
                demais, decidi parar de fazer no braço e construir minha própria
                saída — assim nasceu o <a className="story-link" href="/projetos/cejusc-empresarial">CEJUSC Empresarial</a>.
              </p>
              <p className="text-[#17191C] font-medium">
                Daí em diante, uma ideia puxou a outra: veio a <a className="story-link" href="/projetos/meridian">Meridian</a>, vieram
                <a className="story-link" href="#projetos">novos projetos para negócios reais</a> e todo esse repertório ganhou
                casa própria na IGOR DIAS DIGITAL.
              </p>

              <div className="pt-3">
                <a
                  href="#projetos"
                  className="inline-flex items-center gap-2.5 text-sm font-medium text-[#17191C] border-b border-[#DDDAD1] pb-1.5 hover:border-[#A58D68] hover:text-[#A58D68] transition-colors"
                >
                  <span>Ver essa trajetória nos projetos</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#A58D68]" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Horizontal Draggable Timeline (Native Touch Scroll + Desktop Mouse Drag) */}
        <Reveal>
          <div className="pt-8 border-t border-[#DDDAD1]">
            <div className="flex items-center justify-between gap-4 mb-6">
              <span className="mono text-[#858580]">LINHA DO TEMPO</span>
              <span className="mono text-[#A58D68] text-[10px]">
                DA ROTINA AO ESTÚDIO
              </span>
            </div>

            <div
              
              
              
              
              
              role="region"
              aria-label="Quatro etapas da trajetória"
              tabIndex={0}
              className="timeline-track"
            >
              {TIMELINE_STEPS.map((step) => (
                <article key={step.number} className="timeline-card">
                  <div className="flex items-center justify-between border-b border-[#DDDAD1] pb-4">
                    <span className="mono text-[#A58D68] font-medium">
                      {step.number}
                    </span>
                    <span className="mono text-[#858580] text-[10px]">
                      {step.title}
                    </span>
                  </div>
                  <p className="mt-6 text-sm leading-relaxed text-[#555652]">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
