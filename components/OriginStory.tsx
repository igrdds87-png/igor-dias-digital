"use client";

import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const TIMELINE_STEPS = [
  {
    number: "01",
    title: "A ROTINA",
    description:
      "Identificar tarefas repetitivas e problemas de organização na rotina do estágio.",
  },
  {
    number: "02",
    title: "A PRIMEIRA SOLUÇÃO",
    description:
      "Transformar uma necessidade real em uma ferramenta: CEJUSC Empresarial.",
  },
  {
    number: "03",
    title: "A EXPANSÃO",
    description:
      "Desenvolver a Meridian e ampliar a atuação para soluções comerciais e digitais.",
  },
  {
    number: "04",
    title: "O ESTÚDIO",
    description:
      "Reunir esse repertório de desenvolvimento sob a identidade IGOR DIAS DIGITAL.",
  },
];

export function OriginStory() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0 });

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !trackRef.current) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: trackRef.current.scrollLeft,
    };
    setIsDragging(true);
    trackRef.current.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active || !trackRef.current) return;
    const dx = e.clientX - dragState.current.startX;
    trackRef.current.scrollLeft = dragState.current.scrollLeft - dx;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active || !trackRef.current) return;
    dragState.current.active = false;
    setIsDragging(false);
    if (trackRef.current.hasPointerCapture(e.pointerId)) {
      trackRef.current.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <section
      id="origem"
      aria-labelledby="origin-title"
      className="bg-[#FFFFFF] text-[#17191C] py-24 sm:py-32 border-t border-[#DDDAD1]"
    >
      <div className="section-shell">
        {/* Section Header */}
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
                Sempre tive interesse por informática e tecnologia. Durante
                minha trajetória como estudante de Direito e estagiário, percebi
                tarefas repetitivas que poderiam ser organizadas de maneira mais
                eficiente.
              </p>
              <p>
                Comecei resolvendo um problema da minha própria rotina. O
                primeiro resultado foi o CEJUSC Empresarial. Depois vieram a
                Meridian e outras soluções para necessidades reais.
              </p>
              <p className="text-[#17191C] font-medium">
                O IGOR DIAS DIGITAL nasceu dessa evolução.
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
                ARRASTE PARA PERCORRER →
              </span>
            </div>

            <div
              ref={trackRef}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              role="region"
              aria-label="Linha do tempo da trajetória — arraste horizontalmente para ver as 4 etapas"
              tabIndex={0}
              className={`timeline-track ${isDragging ? "is-dragging" : ""}`}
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
