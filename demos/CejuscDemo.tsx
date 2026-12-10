"use client";

import { useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  Code2,
  Copy,
  FileText,
} from "lucide-react";

type OutcomeType =
  | "acordo_integral"
  | "acordo_parcial"
  | "sem_acordo"
  | "redesignacao";

interface CejuscFormState {
  processo: string;
  unidade: string;
  dataHora: string;
  modalidade: "Videoconferência" | "Presencial";
  requerente: string;
  requerenteCompareceu: boolean;
  requerenteAdvogado: string;
  requerida: string;
  requeridaCompareceu: boolean;
  requeridaAdvogado: string;
  resultado: OutcomeType;
  valorAcordo: string;
  condicoes: string;
  novaData: string;
}

const DEFAULT_STATE: CejuscFormState = {
  processo: "0000000-00.2026.0.00.0000 (Fictício)",
  unidade: "CEJUSC Empresarial — Unidade Demonstrativa",
  dataHora: "18/05/2026 às 14:30",
  modalidade: "Videoconferência",
  requerente: "Horizonte Logística Ltda. (Empresa Fictícia)",
  requerenteCompareceu: true,
  requerenteAdvogado: "Representação jurídica presente (Fictício)",
  requerida: "Atlântico Suprimentos S.A. (Empresa Fictícia)",
  requeridaCompareceu: true,
  requeridaAdvogado: "Preposto e procurador presentes (Fictício)",
  resultado: "acordo_integral",
  valorAcordo: "R$ 18.500,00 (valor ilustrativo)",
  condicoes:
    "Pagamento em 3 parcelas mensais consecutivas via transferência bancária, com quitação integral após compensação.",
  novaData: "02/06/2026 às 15:00",
};

const STEPS = [
  { id: 1, label: "Dados do Processo" },
  { id: 2, label: "Partes e Representação" },
  { id: 3, label: "Resultado da Sessão" },
  { id: 4, label: "Termo Ilustrativo" },
];

const OUTCOME_LABEL: Record<OutcomeType, string> = {
  acordo_integral: "Acordo integral celebrado entre as partes",
  acordo_parcial: "Acordo parcial com pontos remanescentes",
  sem_acordo: "Audiência realizada sem composição amigável",
  redesignacao: "Sessão redesignada por solicitação consensual",
};

export function CejuscDemo() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<CejuscFormState>(DEFAULT_STATE);
  const [viewMode, setViewMode] = useState<"termo" | "json">("termo");
  const [copied, setCopied] = useState(false);

  const generatedTerm = useMemo(() => {
    const reqStatus = form.requerenteCompareceu
      ? `compareceu (${form.requerenteAdvogado})`
      : "não compareceu à sessão";
    const rdaStatus = form.requeridaCompareceu
      ? `compareceu (${form.requeridaAdvogado})`
      : "não compareceu à sessão";

    let desfechoTexto = "";
    if (form.resultado === "acordo_integral") {
      desfechoTexto = `As partes compuseram acordo integral no valor ilustrativo de ${form.valorAcordo}. Condições registradas: ${form.condicoes}`;
    } else if (form.resultado === "acordo_parcial") {
      desfechoTexto = `As partes firmaram acordo parcial (${form.valorAcordo}), permanecendo os demais pedidos para prosseguimento regular. Observações: ${form.condicoes}`;
    } else if (form.resultado === "redesignacao") {
      desfechoTexto = `Diante do interesse mútuo em continuidade das tratativas, deliberou-se pela redesignação da sessão para ${form.novaData}.`;
    } else {
      desfechoTexto = `Abertos os trabalhos e esclarecidos os objetivos da conciliação, não houve composição amigável nesta oportunidade, encerrando-se a tentativa conciliatória.`;
    }

    return [
      "=== TERMO ILUSTRATIVO DE AUDIÊNCIA (DEMONSTRAÇÃO — SEM VALOR OFICIAL) ===",
      "",
      `Unidade: ${form.unidade}`,
      `Processo (fictício): ${form.processo}`,
      `Data e horário: ${form.dataHora} | Modalidade: ${form.modalidade}`,
      "",
      "COMPARECIMENTO E REPRESENTAÇÃO:",
      `- Parte Requerente: ${form.requerente} — ${reqStatus}.`,
      `- Parte Requerida: ${form.requerida} — ${rdaStatus}.`,
      "",
      `DESFECHO: ${OUTCOME_LABEL[form.resultado].toUpperCase()}`,
      desfechoTexto,
      "",
      "Aviso: Conteúdo gerado em ambiente demonstrativo com dados fictícios. Não constitui documento oficial.",
    ].join("\n");
  }, [form]);

  const structuredExport = useMemo(
    () =>
      JSON.stringify(
        {
          aviso: "DADOS FICTÍCIOS — DEMONSTRAÇÃO ILUSTRATIVA",
          processo: form.processo,
          unidade: form.unidade,
          dataHora: form.dataHora,
          modalidade: form.modalidade,
          partes: {
            requerente: {
              nome: form.requerente,
              compareceu: form.requerenteCompareceu,
              representacao: form.requerenteAdvogado,
            },
            requerida: {
              nome: form.requerida,
              compareceu: form.requeridaCompareceu,
              representacao: form.requeridaAdvogado,
            },
          },
          resultado: {
            tipo: form.resultado,
            descricao: OUTCOME_LABEL[form.resultado],
            ...(form.resultado === "acordo_integral" ||
            form.resultado === "acordo_parcial"
              ? { valorIlustrativo: form.valorAcordo, condicoes: form.condicoes }
              : {}),
            ...(form.resultado === "redesignacao"
              ? { novaData: form.novaData }
              : {}),
          },
        },
        null,
        2
      ),
    [form]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        viewMode === "termo" ? generatedTerm : structuredExport
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  return (
    <div className="border border-[#DFDBD2] bg-[#FFFFFF] text-[#17191C]">
      {/* Mandatory Illustrative Banner */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DFDBD2] bg-[#F4F2ED] px-5 py-3">
        <div className="flex items-center gap-2 text-xs text-[#17191C]">
          <AlertCircle className="h-4 w-4 text-[#A58D68] shrink-0" />
          <span>
            <strong>Demonstração ilustrativa:</strong> utiliza somente dados
            fictícios e não gera documentos oficiais.
          </span>
        </div>
        <span className="font-mono text-[11px] text-[#777873]">
          Etapa 0{step} / 04
        </span>
      </div>

      {/* Step Indicator */}
      <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-[#DFDBD2]">
        {STEPS.map((item) => {
          const isCurrent = step === item.id;
          const isCompleted = step > item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setStep(item.id)}
              className={`flex items-center gap-2.5 px-4 py-3.5 text-left border-b-2 transition-colors ${
                isCurrent
                  ? "border-[#A58D68] bg-[#FAF9F6] text-[#17191C]"
                  : isCompleted
                    ? "border-transparent text-[#17191C]/80 hover:bg-[#FAF9F6]"
                    : "border-transparent text-[#777873] hover:text-[#17191C]"
              }`}
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center font-mono text-[10px] border ${
                  isCurrent
                    ? "border-[#A58D68] bg-[#A58D68] text-white"
                    : isCompleted
                      ? "border-[#17191C] bg-[#17191C] text-white"
                      : "border-[#CCC6BA] text-[#777873]"
                }`}
              >
                {isCompleted ? <Check className="h-3 w-3" /> : item.id}
              </span>
              <span className="text-xs font-medium truncate">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Step Content */}
      <div className="p-5 sm:p-7">
        {step === 1 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 animate-fade-up">
            <div>
              <label className="block text-xs font-medium uppercase tracking-[0.12em] text-[#777873] mb-2">
                Número do processo (fictício)
              </label>
              <input
                type="text"
                value={form.processo}
                onChange={(e) => setForm({ ...form, processo: e.target.value })}
                className="w-full border border-[#DFDBD2] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#17191C]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium uppercase tracking-[0.12em] text-[#777873] mb-2">
                Unidade / Câmara
              </label>
              <input
                type="text"
                value={form.unidade}
                onChange={(e) => setForm({ ...form, unidade: e.target.value })}
                className="w-full border border-[#DFDBD2] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#17191C]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium uppercase tracking-[0.12em] text-[#777873] mb-2">
                Data e horário
              </label>
              <input
                type="text"
                value={form.dataHora}
                onChange={(e) => setForm({ ...form, dataHora: e.target.value })}
                className="w-full border border-[#DFDBD2] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#17191C]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium uppercase tracking-[0.12em] text-[#777873] mb-2">
                Modalidade
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(["Videoconferência", "Presencial"] as const).map((mod) => (
                  <button
                    key={mod}
                    type="button"
                    onClick={() => setForm({ ...form, modalidade: mod })}
                    className={`border py-2.5 text-xs font-medium transition-colors ${
                      form.modalidade === mod
                        ? "border-[#17191C] bg-[#17191C] text-[#F4F2ED]"
                        : "border-[#DFDBD2] bg-[#FFFFFF] text-[#777873] hover:border-[#17191C]"
                    }`}
                  >
                    {mod}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-up">
            {/* Requerente */}
            <div className="border border-[#DFDBD2] bg-[#FAF9F6] p-4 space-y-3.5">
              <p className="eyebrow-label text-[#A58D68]">Parte Requerente</p>
              <input
                type="text"
                value={form.requerente}
                onChange={(e) =>
                  setForm({ ...form, requerente: e.target.value })
                }
                aria-label="Nome da parte requerente fictícia"
                className="w-full border border-[#DFDBD2] bg-[#FFFFFF] px-3 py-2 text-sm"
              />
              <label className="flex items-center gap-2.5 text-xs text-[#17191C] cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.requerenteCompareceu}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      requerenteCompareceu: e.target.checked,
                    })
                  }
                  className="accent-[#A58D68]"
                />
                <span>Compareceu à sessão</span>
              </label>
              <input
                type="text"
                value={form.requerenteAdvogado}
                onChange={(e) =>
                  setForm({ ...form, requerenteAdvogado: e.target.value })
                }
                disabled={!form.requerenteCompareceu}
                aria-label="Representação da parte requerente"
                className="w-full border border-[#DFDBD2] bg-[#FFFFFF] px-3 py-2 text-xs disabled:opacity-50"
              />
            </div>

            {/* Requerida */}
            <div className="border border-[#DFDBD2] bg-[#FAF9F6] p-4 space-y-3.5">
              <p className="eyebrow-label text-[#A58D68]">Parte Requerida</p>
              <input
                type="text"
                value={form.requerida}
                onChange={(e) =>
                  setForm({ ...form, requerida: e.target.value })
                }
                aria-label="Nome da parte requerida fictícia"
                className="w-full border border-[#DFDBD2] bg-[#FFFFFF] px-3 py-2 text-sm"
              />
              <label className="flex items-center gap-2.5 text-xs text-[#17191C] cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.requeridaCompareceu}
                  onChange={(e) =>
                    setForm({ ...form, requeridaCompareceu: e.target.checked })
                  }
                  className="accent-[#A58D68]"
                />
                <span>Compareceu à sessão</span>
              </label>
              <input
                type="text"
                value={form.requeridaAdvogado}
                onChange={(e) =>
                  setForm({ ...form, requeridaAdvogado: e.target.value })
                }
                disabled={!form.requeridaCompareceu}
                aria-label="Representação da parte requerida"
                className="w-full border border-[#DFDBD2] bg-[#FFFFFF] px-3 py-2 text-xs disabled:opacity-50"
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5 animate-fade-up">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#777873] mb-3">
                Selecione o desfecho da audiência
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(
                  [
                    { key: "acordo_integral", label: "Acordo integral" },
                    { key: "acordo_parcial", label: "Acordo parcial" },
                    { key: "sem_acordo", label: "Sem acordo" },
                    { key: "redesignacao", label: "Redesignação de sessão" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setForm({ ...form, resultado: opt.key })}
                    className={`border px-4 py-3 text-left text-xs font-medium transition-colors ${
                      form.resultado === opt.key
                        ? "border-[#17191C] bg-[#17191C] text-[#F4F2ED]"
                        : "border-[#DFDBD2] bg-[#FAF9F6] text-[#17191C] hover:border-[#A58D68]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {(form.resultado === "acordo_integral" ||
              form.resultado === "acordo_parcial") && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#777873] mb-1.5">
                    Valor ilustrativo
                  </label>
                  <input
                    type="text"
                    value={form.valorAcordo}
                    onChange={(e) =>
                      setForm({ ...form, valorAcordo: e.target.value })
                    }
                    className="w-full border border-[#DFDBD2] bg-[#FAF9F6] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#777873] mb-1.5">
                    Condições ilustrativas
                  </label>
                  <input
                    type="text"
                    value={form.condicoes}
                    onChange={(e) =>
                      setForm({ ...form, condicoes: e.target.value })
                    }
                    className="w-full border border-[#DFDBD2] bg-[#FAF9F6] px-3 py-2 text-sm"
                  />
                </div>
              </div>
            )}

            {form.resultado === "redesignacao" && (
              <div>
                <label className="block text-xs uppercase tracking-[0.12em] text-[#777873] mb-1.5">
                  Nova data sugerida (fictícia)
                </label>
                <input
                  type="text"
                  value={form.novaData}
                  onChange={(e) =>
                    setForm({ ...form, novaData: e.target.value })
                  }
                  className="w-full max-w-sm border border-[#DFDBD2] bg-[#FAF9F6] px-3 py-2 text-sm"
                />
              </div>
            )}
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4 animate-fade-up">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex border border-[#DFDBD2]">
                <button
                  type="button"
                  onClick={() => setViewMode("termo")}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium ${
                    viewMode === "termo"
                      ? "bg-[#17191C] text-[#F4F2ED]"
                      : "bg-[#FFFFFF] text-[#777873]"
                  }`}
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Prévia do Termo</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("json")}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium ${
                    viewMode === "json"
                      ? "bg-[#17191C] text-[#F4F2ED]"
                      : "bg-[#FFFFFF] text-[#777873]"
                  }`}
                >
                  <Code2 className="h-3.5 w-3.5" />
                  <span>Exportação Estruturada (JSON)</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 border border-[#17191C] bg-[#17191C] px-4 py-2 text-xs font-medium text-[#F4F2ED] hover:bg-[#A58D68] hover:border-[#A58D68] transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>
                      {viewMode === "termo"
                        ? "Copiar termo ilustrativo"
                        : "Copiar JSON estruturado"}
                    </span>
                  </>
                )}
              </button>
            </div>

            <pre className="whitespace-pre-wrap break-words border border-[#DFDBD2] bg-[#FAF9F6] p-4 sm:p-5 font-mono text-xs leading-relaxed text-[#17191C] max-h-72 overflow-y-auto demo-scroll">
              {viewMode === "termo" ? generatedTerm : structuredExport}
            </pre>
          </div>
        )}

        {/* Footer Navigation */}
        <div className="mt-6 pt-5 border-t border-[#DFDBD2] flex items-center justify-between">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(1, s - 1))}
            disabled={step === 1}
            className="inline-flex items-center gap-2 border border-[#DFDBD2] px-4 py-2 text-xs font-medium text-[#17191C] disabled:opacity-40 hover:border-[#17191C] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Anterior</span>
          </button>

          {step < 4 ? (
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(4, s + 1))}
              className="inline-flex items-center gap-2 border border-[#17191C] bg-[#17191C] px-5 py-2 text-xs font-medium text-[#F4F2ED] hover:bg-[#A58D68] hover:border-[#A58D68] transition-colors"
            >
              <span>Próxima etapa</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setStep(1)}
              className="text-xs font-medium text-[#A58D68] hover:text-[#17191C] transition-colors"
            >
              Reiniciar simulação
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
