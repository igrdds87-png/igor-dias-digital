"use client";

import { useState } from "react";
import {
  AudioLines,
  Calendar,
  CheckSquare,
  GraduationCap,
  Plane,
  Plus,
  Settings,
  Wallet,
  Zap,
} from "lucide-react";
import { STUDIO_ASSETS } from "@/data/projects";

type MeridianModule =
  | "finance"
  | "faculty"
  | "tasks"
  | "agenda"
  | "travel";

interface ModuleContent {
  label: string;
  subtitle: string;
  metrics: { label: string; value: string }[];
  items: string[];
}

const MODULE_CONTENT: Record<MeridianModule, ModuleContent> = {
  finance: {
    label: "Finanças",
    subtitle: "Organização financeira demonstrativa (valores fictícios).",
    metrics: [
      { label: "Entradas (exemplo)", value: "R$ 4.200" },
      { label: "Despesas (exemplo)", value: "R$ 1.320" },
      { label: "Saldo (exemplo)", value: "R$ 2.880" },
    ],
    items: [
      "Moradia e infraestrutura · R$ 850 (fictício)",
      "Transporte · R$ 220 (fictício)",
      "Alimentação · R$ 250 (fictício)",
    ],
  },
  faculty: {
    label: "Faculdade",
    subtitle: "Acompanhamento de disciplinas, leituras e prazos fictícios.",
    metrics: [
      { label: "Disciplinas", value: "05" },
      { label: "Leituras pendentes", value: "03" },
      { label: "Entregas na semana", value: "02" },
    ],
    items: [
      "Revisar fichamento da semana",
      "Consolidar leitura de apoio",
      "Organizar cronograma de revisão",
    ],
  },
  tasks: {
    label: "Lembretes",
    subtitle: "Marque os itens para atualizar o estado local da demonstração.",
    metrics: [
      { label: "Pendentes", value: "03" },
      { label: "Concluídos", value: "01" },
      { label: "Prioridade alta", value: "01" },
    ],
    items: [
      "Revisar planejamento semanal",
      "Organizar atividades acadêmicas",
      "Conferir compromissos da agenda",
    ],
  },
  agenda: {
    label: "Agenda",
    subtitle: "Compromissos fictícios organizados por período.",
    metrics: [
      { label: "Hoje", value: "02" },
      { label: "Esta semana", value: "05" },
      { label: "Alertas", value: "01" },
    ],
    items: [
      "09:00 · Bloco de planejamento",
      "14:00 · Atividade acadêmica",
      "16:30 · Revisão de prioridades",
    ],
  },
  travel: {
    label: "Viagem",
    subtitle: "Planejamento de destinos, etapas e orçamento ilustrativo.",
    metrics: [
      { label: "Destino", value: "Exemplo" },
      { label: "Etapas", value: "04" },
      { label: "Orçamento", value: "R$ 1.800" },
    ],
    items: [
      "Definir deslocamento",
      "Conferir hospedagem",
      "Organizar roteiro diário",
    ],
  },
};

const NAV_ITEMS: {
  key: MeridianModule;
  label: string;
  icon: typeof Wallet;
  dot?: "bronze" | "alert";
}[] = [
  { key: "finance", label: "Finanças", icon: Wallet, dot: "bronze" },
  { key: "faculty", label: "Faculdade", icon: GraduationCap },
  { key: "tasks", label: "Lembretes", icon: CheckSquare, dot: "alert" },
  { key: "agenda", label: "Agenda", icon: Calendar, dot: "bronze" },
  { key: "travel", label: "Viagem", icon: Plane },
];

export function MeridianDemo() {
  const [activeModule, setActiveModule] = useState<MeridianModule>("finance");
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [question, setQuestion] = useState("");
  const [reply, setReply] = useState(
    "Sou a Meridian. Consulto somente os dados fictícios desta tela demonstrativa (finanças, faculdade, lembretes, agenda e viagem)."
  );

  const current = MODULE_CONTENT[activeModule];

  const toggleCheck = (key: string) => {
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleAsk = (e: React.FormEvent) => {
    e.preventDefault();
    const q = question.trim().toLowerCase();
    if (!q) return;

    let answer =
      "Posso responder sobre os módulos fictícios desta demonstração: finanças, faculdade, lembretes, agenda e viagem.";

    if (q.includes("financ") || q.includes("saldo") || q.includes("despesa")) {
      answer =
        "No módulo Finanças (fictício): entradas de R$ 4.200, despesas de R$ 1.320 e saldo demonstrativo de R$ 2.880.";
    } else if (q.includes("agenda") || q.includes("horário")) {
      answer =
        "Na agenda demonstrativa há dois compromissos de exemplo para hoje: bloco de planejamento às 09:00 e atividade acadêmica às 14:00.";
    } else if (
      q.includes("lembrete") ||
      q.includes("tarefa") ||
      q.includes("pend")
    ) {
      answer =
        "Há 3 lembretes demonstrativos na lista. Você pode marcá-los localmente no módulo Lembretes.";
    } else if (q.includes("facul") || q.includes("acad")) {
      answer =
        "O módulo Faculdade exibe 5 disciplinas e 2 entregas fictícias para a semana.";
    } else if (q.includes("viag")) {
      answer =
        "O módulo Viagem organiza um roteiro demonstrativo em 4 etapas com orçamento ilustrativo de R$ 1.800.";
    }

    setReply(`Meridian: ${answer}`);
    setQuestion("");
  };

  return (
    <div className="border border-[#DDDAD1] bg-[#FAF9F6] text-[#17191C] shadow-[0_18px_50px_rgba(23,25,28,0.05)]">
      {/* True Meridian Top Bar */}
      <div className="grid grid-cols-3 items-center px-5 sm:px-8 pt-6 pb-4">
        <div className="justify-self-start">
          <button
            type="button"
            onClick={() => setActiveModule("finance")}
            className="inline-flex items-center gap-2 rounded-full border border-[#DDDAD1] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-medium text-[#555652] hover:border-[#A58D68] transition-colors"
          >
            <Zap className="h-3.5 w-3.5 text-[#858580]" />
            <span>Atalhos</span>
          </button>
        </div>

        <div className="justify-self-center flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={STUDIO_ASSETS.meridianLogo}
            alt="Logo oficial da Meridian"
            className="h-7 w-7 rounded-md object-contain"
          />
          <span className="font-display text-sm sm:text-base font-medium tracking-[0.26em] text-[#17191C]">
            MERIDIAN
          </span>
        </div>

        <div className="justify-self-end flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setAssistantOpen((prev) => !prev)}
            aria-label="Abrir assistente contextual Meridian"
            title="Assistente Meridian"
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
              assistantOpen
                ? "border-[#A58D68] bg-[#A58D68]/15 text-[#8C7552]"
                : "border-[#DDDAD1] bg-[#FFFFFF] text-[#A58D68] hover:border-[#A58D68]"
            }`}
          >
            <AudioLines className="h-4 w-4" />
          </button>
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#A58D68] text-[#FFFFFF]"
          >
            <Plus className="h-4 w-4" />
          </span>
          <span
            aria-hidden="true"
            className="hidden sm:flex h-9 w-9 items-center justify-center text-[#858580]"
          >
            <Settings className="h-4 w-4" />
          </span>
        </div>
      </div>

      {/* Centered Welcome Block (Strictly Anonymized — No Personal Name) */}
      <div className="px-6 pt-3 pb-7 text-center">
        <p className="font-display text-lg sm:text-xl font-medium text-[#17191C]">
          Bem-vindo ao ambiente
        </p>
        <p className="mt-1.5 text-xs text-[#858580] flex items-center justify-center gap-2">
          <span>Ambiente demonstrativo</span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#A58D68]" />
          <span className="font-medium text-[#17191C]">Dados fictícios</span>
        </p>
        <div className="mt-4 inline-flex items-center gap-2 text-xs text-[#555652]">
          <span className="h-2 w-2 rounded-full bg-[#C9544D] shadow-[0_0_8px_rgba(201,84,77,0.45)]" />
          <span>1 lembrete de exemplo neste painel</span>
        </div>
      </div>

      {/* Horizontal 5-Module Navigation (Faithful to True Meridian Home) */}
      <nav
        aria-label="Módulos da Meridian"
        className="flex flex-wrap items-center justify-center gap-2 sm:gap-6 border-y border-[#E6E3DC] bg-[#FFFFFF]/70 px-4 py-3.5"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeModule === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setActiveModule(item.key)}
              className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs sm:text-[13px] transition-colors rounded-md ${
                active
                  ? "bg-[#F4F2ED] text-[#17191C] font-medium"
                  : "text-[#6D6E6A] hover:text-[#17191C]"
              }`}
            >
              <span className="relative inline-flex">
                <Icon className="h-4 w-4 stroke-[1.6]" />
                {item.dot && (
                  <span
                    className={`absolute -top-0.5 -right-1 h-1.5 w-1.5 rounded-full ${
                      item.dot === "alert" ? "bg-[#C9544D]" : "bg-[#A58D68]"
                    }`}
                  />
                )}
              </span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Active Module View */}
      <div className="mx-auto max-w-3xl px-5 sm:px-8 py-7 space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h4 className="font-display text-lg font-medium text-[#17191C]">
              {current.label}
            </h4>
            <p className="text-xs text-[#858580] mt-0.5">{current.subtitle}</p>
          </div>
          <span className="mono text-[10px] text-[#A58D68]">
            PRÉVIA INTERATIVA LOCAL
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {current.metrics.map((m) => (
            <div
              key={m.label}
              className="border border-[#E6E3DC] bg-[#FFFFFF] px-4 py-3.5"
            >
              <p className="text-[11px] text-[#858580]">{m.label}</p>
              <p className="mt-1 font-display text-lg font-medium text-[#17191C]">
                {m.value}
              </p>
            </div>
          ))}
        </div>

        <div className="border border-[#E6E3DC] bg-[#FFFFFF] p-4 space-y-2.5">
          {current.items.map((item) => {
            const key = `${activeModule}:${item}`;
            const isDone = Boolean(checked[key]);
            return (
              <label
                key={key}
                className="flex items-center gap-3 text-xs sm:text-[13px] text-[#4A4B47] cursor-pointer py-1 border-b last:border-b-0 border-[#F0EEE8]"
              >
                <input
                  type="checkbox"
                  checked={isDone}
                  onChange={() => toggleCheck(key)}
                  className="accent-[#A58D68]"
                />
                <span className={isDone ? "line-through text-[#858580]" : ""}>
                  {item}
                </span>
              </label>
            );
          })}
        </div>

        {/* Contextual Meridian Assistant */}
        <div className="border border-[#E6E3DC] bg-[#FFFFFF] p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-[#17191C]">
              <AudioLines className="h-3.5 w-3.5 text-[#A58D68]" />
              <span>Assistente Meridian (contexto interno)</span>
            </span>
            <span className="text-[10px] text-[#858580]">
              Dados fictícios locais
            </span>
          </div>

          <p className="text-xs leading-relaxed text-[#555652]" aria-live="polite">
            {reply}
          </p>

          <form onSubmit={handleAsk} className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Pergunte à Meridian sobre finanças, agenda ou lembretes..."
              aria-label="Perguntar à assistente Meridian"
              className="flex-1 border border-[#DDDAD1] bg-[#FAF9F6] px-3.5 py-2 text-xs text-[#17191C] placeholder:text-[#858580]"
            />
            <button
              type="submit"
              className="border border-[#A58D68] bg-[#A58D68] px-4 py-2 text-xs font-medium text-[#FFFFFF] hover:bg-[#8C7552] transition-colors cursor-pointer"
            >
              Consultar
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
