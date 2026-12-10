"use client";

import { useMemo, useState } from "react";
import { Building2, Check, Copy, Layers } from "lucide-react";

const ESTABLISHMENT_TYPES = [
  "Condomínio Corporativo",
  "Indústria",
  "Centro Logístico",
  "Clínica ou Hospital",
  "Instituição de Ensino",
  "Escritório Comercial",
] as const;

const FACILITY_SERVICES = [
  {
    id: "portaria",
    name: "Portaria e Controle de Acesso",
    detail: "Recepção de visitantes, monitoramento e registro de fluxo.",
  },
  {
    id: "limpeza",
    name: "Limpeza Corporativa",
    detail: "Conservação contínua de áreas comuns, salas e ambientes técnicos.",
  },
  {
    id: "manutencao",
    name: "Manutenção Predial",
    detail: "Rotinas preventivas e corretivas de infraestrutura.",
  },
  {
    id: "recepcao",
    name: "Recepção Executiva",
    detail: "Atendimento presencial alinhado ao padrão corporativo.",
  },
  {
    id: "jardinagem",
    name: "Jardinagem e Paisagismo",
    detail: "Cuidado periódico de áreas externas e jardins internos.",
  },
  {
    id: "gestao",
    name: "Gestão Integrada de Facilities",
    detail: "Coordenação unificada de múltiplas frentes operacionais.",
  },
] as const;

const COVERAGE_MODES = [
  "Horário comercial (segunda a sexta)",
  "Turno estendido (segunda a sábado)",
  "Operação contínua 24h (escala 12x36)",
] as const;

export function PaesDemo() {
  const [establishment, setEstablishment] = useState<string>(
    ESTABLISHMENT_TYPES[0]
  );
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "Portaria e Controle de Acesso",
    "Limpeza Corporativa",
  ]);
  const [coverage, setCoverage] = useState<string>(COVERAGE_MODES[0]);
  const [cityLabel, setCityLabel] = useState("Unidade Sede (Exemplo)");
  const [copied, setCopied] = useState(false);

  const toggleService = (name: string) => {
    setSelectedServices((prev) =>
      prev.includes(name)
        ? prev.length > 1
          ? prev.filter((item) => item !== name)
          : prev
        : [...prev, name]
    );
  };

  const commercialMessage = useMemo(() => {
    const servicesList = selectedServices.map((s) => `• ${s}`).join("\n");
    return [
      "Olá, equipe comercial da Paes Serviços!",
      "",
      "Gostaria de solicitar uma proposta personalizada de gestão de facilities com o seguinte escopo inicial:",
      "",
      `Tipo de estabelecimento: ${establishment}`,
      `Localidade / unidade: ${cityLabel.trim() || "A informar"}`,
      `Regime operacional desejado: ${coverage}`,
      "",
      "Serviços de interesse:",
      servicesList,
      "",
      "Podemos agendar uma conversa breve para alinhar dimensionamento e visita técnica?",
    ].join("\n");
  }, [establishment, selectedServices, coverage, cityLabel]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(commercialMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div className="border border-[#DFDBD2] bg-[#FFFFFF] text-[#17191C]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DFDBD2] bg-[#F4F2ED] px-5 py-3">
        <div className="flex items-center gap-2 text-xs font-medium text-[#17191C]">
          <Layers className="h-4 w-4 text-[#A58D68]" />
          <span>Qualificação Interativa de Solicitação Comercial</span>
        </div>
        <span className="text-[11px] text-[#777873]">
          {selectedServices.length} serviço(s) selecionado(s)
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Interactive Selector */}
        <div className="lg:col-span-7 p-5 sm:p-6 space-y-6 border-b lg:border-b-0 lg:border-r border-[#DFDBD2]">
          {/* Step 1: Establishment */}
          <div>
            <p className="eyebrow-label text-[#A58D68] mb-3 flex items-center gap-2">
              <Building2 className="h-3.5 w-3.5" />
              <span>01. Tipo de estabelecimento</span>
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {ESTABLISHMENT_TYPES.map((type) => {
                const active = establishment === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setEstablishment(type)}
                    className={`border px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                      active
                        ? "border-[#17191C] bg-[#17191C] text-[#F4F2ED]"
                        : "border-[#DFDBD2] bg-[#FAF9F6] text-[#17191C] hover:border-[#A58D68]"
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Services */}
          <div>
            <p className="eyebrow-label text-[#A58D68] mb-3">
              02. Serviços desejados
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {FACILITY_SERVICES.map((service) => {
                const selected = selectedServices.includes(service.name);
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => toggleService(service.name)}
                    aria-pressed={selected}
                    className={`flex items-start gap-3 border p-3.5 text-left transition-colors ${
                      selected
                        ? "border-[#A58D68] bg-[#FAF7F2]"
                        : "border-[#DFDBD2] bg-[#FFFFFF] hover:border-[#CCC6BA]"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border ${
                        selected
                          ? "border-[#A58D68] bg-[#A58D68] text-white"
                          : "border-[#CCC6BA]"
                      }`}
                    >
                      {selected && <Check className="h-3 w-3" />}
                    </span>
                    <span>
                      <span className="block text-xs font-semibold text-[#17191C]">
                        {service.name}
                      </span>
                      <span className="mt-0.5 block text-[11px] leading-snug text-[#777873]">
                        {service.detail}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Coverage + Unit */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block eyebrow-label text-[#A58D68] mb-2">
                03. Regime operacional
              </label>
              <select
                value={coverage}
                onChange={(e) => setCoverage(e.target.value)}
                aria-label="Regime operacional desejado"
                className="w-full border border-[#DFDBD2] bg-[#FAF9F6] px-3 py-2.5 text-xs text-[#17191C]"
              >
                {COVERAGE_MODES.map((mode) => (
                  <option key={mode} value={mode}>
                    {mode}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block eyebrow-label text-[#A58D68] mb-2">
                04. Unidade / cidade (opcional)
              </label>
              <input
                type="text"
                value={cityLabel}
                onChange={(e) => setCityLabel(e.target.value)}
                placeholder="Ex.: Unidade Centro"
                className="w-full border border-[#DFDBD2] bg-[#FAF9F6] px-3 py-2.5 text-xs text-[#17191C]"
              />
            </div>
          </div>
        </div>

        {/* Right Live Commercial Message */}
        <div className="lg:col-span-5 bg-[#131518] text-[#F4F2ED] p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <p className="eyebrow-label text-[#A58D68]">
              Solicitação gerada em tempo real
            </p>
            <p className="mt-1.5 text-xs text-[#9C9D98]">
              Estrutura pronta para encaminhamento ao time comercial com escopo
              já qualificado.
            </p>

            <pre className="mt-4 whitespace-pre-wrap break-words border border-[#262A31] bg-[#1B1E23] p-4 font-sans text-xs leading-relaxed text-[#F4F2ED]/90 max-h-72 overflow-y-auto demo-scroll">
              {commercialMessage}
            </pre>
          </div>

          <div className="mt-5 pt-4 border-t border-[#262A31] flex items-center justify-between gap-3">
            <span className="text-[11px] text-[#9C9D98]">
              Simulação independente
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 border border-[#A58D68] bg-[#A58D68] px-4 py-2.5 text-xs font-medium text-[#131518] hover:bg-[#C4AE8B] transition-colors"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Mensagem copiada</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copiar solicitação</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
