import { STUDIO_ASSETS } from "@/data/projects";

export function MeridianDemo() {
  return (
    <div className="border border-[#DDDAD1] bg-[#FFFFFF] shadow-[0_18px_50px_rgba(23,25,28,0.05)]">
      {/* Subtle Frame Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DDDAD1] bg-[#F4F2ED] px-5 py-3">
        <div className="flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={STUDIO_ASSETS.meridianLogo}
            alt="Logo oficial da Meridian"
            width={20}
            height={20}
            className="h-5 w-5 rounded-[4px] object-contain"
          />
          <span className="mono text-[10px] text-[#555652]">
            MERIDIAN · TELA INICIAL ORIGINAL (ANONIMIZADA)
          </span>
        </div>
        <span className="mono text-[10px] text-[#858580]">
          PERSONAL COMMAND CENTER · SEM DADOS PESSOAIS
        </span>
      </div>

      {/* True Meridian Home Screen Capture (Anonymized — Zero Personal Info, Zero Invented Dashboard) */}
      <div className="bg-[#FAF9F6] p-4 sm:p-8">
        <div className="overflow-hidden border border-[#E6E3DC] bg-[#FAF9F6]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={STUDIO_ASSETS.meridianHome}
            alt="Tela inicial original da Meridian exibindo barra de atalhos, logomarca centralizada, controles de assistente e navegação horizontal dos módulos Finanças, Faculdade, Lembretes, Agenda e Viagem"
            width={1024}
            height={290}
            className="w-full h-auto block object-contain"
          />
        </div>
      </div>

      {/* Discreet Footer Note */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DDDAD1] bg-[#FFFFFF] px-6 py-3.5 text-xs text-[#858580]">
        <span>
          Composição real da tela inicial preservada — apenas o nome e avisos
          pessoais foram ocultados por privacidade.
        </span>
        <span className="mono text-[10px] text-[#A58D68]">USO PESSOAL</span>
      </div>
    </div>
  );
}
