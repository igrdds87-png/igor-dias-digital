"use client";

import { useState } from "react";

const CEJUSC_STEPS = [
  {
    tab: "01 · INÍCIO",
    fieldLabel: "REFERÊNCIA INTERNA",
    fieldValue: "DEMO-0001 · Registro ilustrativo",
    secondLabel: "HORÁRIO DA AUDIÊNCIA",
    secondValue: "08:30 · Exemplo",
    thirdLabel: "TIPO DE FLUXO",
    thirdValue: "Conciliação empresarial",
    nextAction: "Conferir informações básicas",
  },
  {
    tab: "02 · POLO ATIVO",
    fieldLabel: "POLO ATIVO",
    fieldValue: "Parte requerente · Identificação fictícia",
    secondLabel: "REPRESENTAÇÃO",
    secondValue: "Comparecimento e procuração · Modelo demonstrativo",
    thirdLabel: "PRÓXIMA AÇÃO",
    thirdValue: "Organizar o polo ativo",
    nextAction: "Organizar o polo ativo",
  },
  {
    tab: "03 · POLO PASSIVO",
    fieldLabel: "POLO PASSIVO",
    fieldValue: "Parte requerida · Identificação fictícia",
    secondLabel: "REPRESENTAÇÃO",
    secondValue: "Preposto e advogado · Registro ilustrativo",
    thirdLabel: "PRÓXIMA AÇÃO",
    thirdValue: "Organizar o polo passivo",
    nextAction: "Organizar o polo passivo",
  },
  {
    tab: "04 · RESULTADO",
    fieldLabel: "RESULTADO",
    fieldValue: "Etapa demonstrativa · Sem registro real",
    secondLabel: "OPÇÕES DO FLUXO",
    secondValue: "Acordo, acordo parcial, sem acordo ou redesignação",
    thirdLabel: "PRÓXIMA AÇÃO",
    thirdValue: "Selecionar um resultado",
    nextAction: "Selecionar um resultado",
  },
  {
    tab: "05 · TERMO",
    fieldLabel: "TERMO",
    fieldValue: "Prévia conceitual · Não é documento oficial",
    secondLabel: "EXPORTAÇÃO",
    secondValue: "Estrutura organizada para conferência interna",
    thirdLabel: "PRÓXIMA AÇÃO",
    thirdValue: "Revisar a estrutura do termo",
    nextAction: "Revisar a estrutura do termo",
  },
];

export function CejuscCaseStudy() {
  const [stepIndex, setStepIndex] = useState(0);
  const current = CEJUSC_STEPS[stepIndex];

  const handleNext = () => {
    setStepIndex((prev) => (prev + 1) % CEJUSC_STEPS.length);
  };

  return (
    <div className="demo-container">
      <p className="demo-note">
        ESTUDO DE CASO VISUAL / AMBIENTE FICTÍCIO · SEM PROCESSOS, NOMES OU
        DOCUMENTOS REAIS
      </p>

      <div className="cejust-demo">
        <div className="cejust-head">
          <strong>
            CEJUSC EMPRESARIAL <span style={{ color: "#8e9d4a" }}>/</span> FLUXO
            DE APOIO
          </strong>
          <span>DEMONSTRAÇÃO INDEPENDENTE</span>
        </div>

        <div className="cejust-progress" role="tablist" aria-label="Etapas do fluxo CEJUSC">
          {CEJUSC_STEPS.map((step, index) => (
            <button
              key={step.tab}
              type="button"
              role="tab"
              aria-selected={index === stepIndex}
              className={index === stepIndex ? "active" : ""}
              onClick={() => setStepIndex(index)}
            >
              {step.tab}
            </button>
          ))}
        </div>

        <div className="cejust-body">
          <div className="cejust-info">
            <small>ORIGEM DO PROJETO</small>
            <h4>Automatizar uma rotina real.</h4>
            <p>
              O primeiro desenvolvimento foi pensado para organizar as
              informações necessárias à preparação das audiências, em uma
              sequência guiada e mais previsível.
            </p>
          </div>

          <div className="cejust-fields">
            <div className="cejust-field">
              <small>{current.fieldLabel}</small>
              <b>{current.fieldValue}</b>
            </div>
            <div className="cejust-field">
              <small>{current.secondLabel}</small>
              <b>{current.secondValue}</b>
            </div>
            <div className="cejust-field">
              <small>{current.thirdLabel}</small>
              <b>{current.thirdValue}</b>
            </div>
            <button
              type="button"
              className="cejust-next"
              onClick={handleNext}
            >
              {stepIndex === CEJUSC_STEPS.length - 1
                ? "RECOMEÇAR ↺"
                : "PRÓXIMA ETAPA →"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
