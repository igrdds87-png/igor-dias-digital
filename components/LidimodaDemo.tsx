"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { STUDIO_LINKS } from "@/data/projects";

export function LidimodaDemo() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="border border-[#DDDAD1] bg-[#FFFFFF] shadow-[0_18px_50px_rgba(23,25,28,0.06)]">
      {/* Frame Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DDDAD1] bg-[#F4F2ED] px-5 py-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#DDDAD1]" />
            <span className="h-2 w-2 rounded-full bg-[#DDDAD1]" />
            <span className="h-2 w-2 rounded-full bg-[#A58D68]" />
          </div>
          <span className="mono text-[10px] text-[#555652]">
            LIDIMODA · PRÉVIA VISUAL DA PÁGINA INICIAL
          </span>
        </div>
        <span className="mono text-[10px] text-[#858580]">
          APRESENTAÇÃO VISUAL
        </span>
      </div>

      {/* Non-Interactive Visual Showcase of the True LidiModa Homepage */}
      <div className="relative h-[520px] sm:h-[620px] w-full overflow-hidden bg-[#F3EEE7]">
        {!loaded && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-[#F3EEE7] text-[#17191C]">
            <span className="mono text-[10px] text-[#A58D68]">LIDIMODA</span>
            <p className="text-xs text-[#858580]">
              Carregando prévia da página inicial...
            </p>
          </div>
        )}
        <iframe
          src={STUDIO_LINKS.lidimoda}
          title="Prévia visual da página inicial da LidiModa"
          loading="eager"
          tabIndex={-1}
          scrolling="no"
          onLoad={() => setLoaded(true)}
          referrerPolicy="strict-origin-when-cross-origin"
          className={`h-full w-full border-0 pointer-events-none select-none transition-opacity duration-500 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
        {/* Transparent protective shield ensuring strictly non-interactive visual showcase */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 bg-gradient-to-t from-[#111214]/15 via-transparent to-transparent"
        />
      </div>

      {/* External Original Store Footer */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#DDDAD1] bg-[#FFFFFF] px-6 py-4">
        <span className="text-xs text-[#858580]">Conheça a loja original.</span>
        <a
          href={STUDIO_LINKS.lidimoda}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary !py-2.5 !px-5 !text-xs"
        >
          <span>Explorar projeto</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
