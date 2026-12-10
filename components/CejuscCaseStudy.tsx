import Image from "next/image";
import { STUDIO_ASSETS } from "@/data/projects";

export function CejuscCaseStudy() {
  return (
    <div className="border border-[#DDDAD1] bg-[#FFFFFF]">
      {/* Subtle Browser/App Header */}
      <div className="flex items-center justify-between gap-4 border-b border-[#DDDAD1] bg-[#F4F2ED] px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#DDDAD1]" />
          <span className="h-2 w-2 rounded-full bg-[#DDDAD1]" />
          <span className="h-2 w-2 rounded-full bg-[#A58D68]/70" />
        </div>
        <span className="mono text-[10px] text-[#858580]">
          TELA INICIAL · REFERÊNCIA VISUAL ANONIMIZADA
        </span>
      </div>

      {/* Authentic Screenshot Showcase */}
      <div className="bg-[#FAF9F7] p-6 sm:p-10">
        <div className="relative mx-auto w-full max-w-3xl overflow-hidden border border-[#DDDAD1] bg-[#FFFFFF] shadow-[0_18px_50px_rgba(23,25,28,0.06)]">
          <div className="relative aspect-[16/9] w-full">
            <Image
              src={STUDIO_ASSETS.cejuscHome}
              alt="Captura da tela inicial do sistema CEJUSC Empresarial — Assistente de Termos de Audiência"
              fill
              sizes="(max-width: 1024px) 100vw, 760px"
              style={{ objectFit: "contain", backgroundColor: "#FFFFFF" }}
            />
          </div>
        </div>
      </div>

      {/* Editorial Caption */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DDDAD1] bg-[#FFFFFF] px-6 py-4">
        <div>
          <p className="font-display text-sm font-semibold tracking-[0.04em] text-[#17191C]">
            CEJUSC EMPRESARIAL
          </p>
          <p className="text-xs text-[#858580]">
            Sistema de organização e preparação de audiências.
          </p>
        </div>
        <span className="mono text-[10px] text-[#858580]">
          ESTUDO DE CASO · SEM DADOS PROCESSUAIS
        </span>
      </div>
    </div>
  );
}
