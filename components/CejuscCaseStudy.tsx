"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { STUDIO_ASSETS } from "@/data/projects";

const CEJUSC_SLIDES = [
  {
    src: STUDIO_ASSETS.cejuscSlide1,
    alt: "Tela inicial do CEJUSC Empresarial — Assistente de Termos de Audiência",
    label: "01 / 02 · Tela inicial do sistema",
    caption:
      "Abertura limpa voltada ao início rápido da sessão de preparação de audiências.",
  },
  {
    src: STUDIO_ASSETS.cejuscSlide2,
    alt: "Detalhe da interface do CEJUSC Empresarial — Assistente de Termos de Audiência",
    label: "02 / 02 · Identidade e acesso guiado",
    caption:
      "Visualização aproximada do módulo de preparação de termos de audiência, sem exposição de dados reais.",
  },
];

export function CejuscCaseStudy() {
  const [index, setIndex] = useState(0);
  const dragStartX = useRef<number | null>(null);

  const prev = () =>
    setIndex((i) => (i - 1 + CEJUSC_SLIDES.length) % CEJUSC_SLIDES.length);
  const next = () => setIndex((i) => (i + 1) % CEJUSC_SLIDES.length);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (delta < -40) next();
    else if (delta > 40) prev();
  };

  const active = CEJUSC_SLIDES[index];

  return (
    <div className="border border-[#DDDAD1] bg-[#FFFFFF] shadow-[0_18px_50px_rgba(23,25,28,0.05)]">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 border-b border-[#DDDAD1] bg-[#F4F2ED] px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#DDDAD1]" />
          <span className="h-2 w-2 rounded-full bg-[#DDDAD1]" />
          <span className="h-2 w-2 rounded-full bg-[#A58D68]" />
        </div>
        <span className="mono text-[10px] text-[#858580]">{active.label}</span>
      </div>

      {/* Wide Draggable Carousel Viewport */}
      <div
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          dragStartX.current = null;
        }}
        role="region"
        aria-roledescription="carrossel"
        aria-label="Capturas do CEJUSC Empresarial"
        className="relative overflow-hidden bg-[#FFFFFF] cursor-grab active:cursor-grabbing select-none"
      >
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {CEJUSC_SLIDES.map((slide) => (
            <div
              key={slide.src}
              className="w-full shrink-0 flex items-center justify-center p-5 sm:p-8 bg-[#FFFFFF]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={slide.src}
                alt={slide.alt}
                draggable={false}
                className="w-full max-h-[440px] object-contain"
              />
            </div>
          ))}
        </div>

        {/* Left / Right Navigation Arrows */}
        <button
          type="button"
          onClick={prev}
          aria-label="Captura anterior do CEJUSC"
          className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center border border-[#DDDAD1] bg-[#F4F2ED]/92 text-[#17191C] hover:border-[#A58D68] hover:text-[#A58D68] transition-colors cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={next}
          aria-label="Próxima captura do CEJUSC"
          className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center border border-[#DDDAD1] bg-[#F4F2ED]/92 text-[#17191C] hover:border-[#A58D68] hover:text-[#A58D68] transition-colors cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Footer Caption + Position Indicators */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#DDDAD1] bg-[#FAF9F6] px-6 py-4">
        <div>
          <p className="font-display text-sm font-semibold tracking-[0.04em] text-[#17191C]">
            CEJUSC EMPRESARIAL
          </p>
          <p className="text-xs text-[#858580] mt-0.5">{active.caption}</p>
        </div>

        <div className="flex items-center gap-2" aria-label="Indicadores do carrossel">
          {CEJUSC_SLIDES.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Ir para captura ${i + 1}`}
              aria-current={i === index ? "true" : undefined}
              className={`h-1.5 transition-all duration-300 cursor-pointer ${
                i === index
                  ? "w-7 bg-[#A58D68]"
                  : "w-2 bg-[#DDDAD1] hover:bg-[#858580]"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
