"use client";

import { useState } from "react";
import { STUDIO_LINKS } from "@/data/projects";

type MeridianTab =
  | "overview"
  | "finance"
  | "faculty"
  | "tasks"
  | "agenda"
  | "travel";

interface TabViewData {
  kicker: string;
  badge: string;
  title: string;
  subtitle: string;
  metrics: [string, string][];
  listHeading: string;
  items: string[];
}

const TAB_VIEWS: Record<MeridianTab, TabViewData> = {
  overview: {
    kicker: "VISÃO GERAL / AMBIENTE LOCAL",
    badge: "DEMONSTRAÇÃO",
    title: "Seu espaço, em contexto.",
    subtitle: "Um resumo dos módulos reunidos em um só ambiente.",
    metrics: [
      ["Saldo fictício", "R$ 2.880"],
      ["Tarefas pendentes", "03"],
      ["Agenda", "02"],
    ],
    listHeading: "Prioridades do ambiente",
    items: [
      "Revisar planejamento semanal",
      "Organizar atividades acadêmicas",
      "Conferir compromissos da agenda",
    ],
  },
  finance: {
    kicker: "MÓDULO / FINANÇAS",
    badge: "AMBIENTE LOCAL",
    title: "Panorama financeiro",
    subtitle: "Valores ilustrativos, sem vínculo com qualquer conta real.",
    metrics: [
      ["Entradas", "R$ 4.200"],
      ["Despesas", "R$ 1.320"],
      ["Saldo", "R$ 2.880"],
    ],
    listHeading: "Itens deste módulo",
    items: ["Moradia · R$ 850", "Transporte · R$ 220", "Alimentação · R$ 250"],
  },
  faculty: {
    kicker: "MÓDULO / FACULDADE",
    badge: "AMBIENTE LOCAL",
    title: "Rotina acadêmica",
    subtitle: "Organização de atividades e entregas fictícias.",
    metrics: [
      ["Disciplinas", "05"],
      ["Leituras", "03"],
      ["Entregas", "02"],
    ],
    listHeading: "Itens deste módulo",
    items: [
      "Revisar material da semana",
      "Consolidar leitura pendente",
      "Organizar cronograma de estudo",
    ],
  },
  tasks: {
    kicker: "MÓDULO / LEMBRETES",
    badge: "AMBIENTE LOCAL",
    title: "O que precisa acontecer",
    subtitle:
      "Marque as tarefas para atualizar o estado local da demonstração.",
    metrics: [
      ["Pendentes", "03"],
      ["Concluídas", "01"],
      ["Total", "04"],
    ],
    listHeading: "Atualize suas tarefas",
    items: [
      "Revisar planejamento semanal",
      "Organizar atividades acadêmicas",
      "Conferir compromissos da agenda",
    ],
  },
  agenda: {
    kicker: "MÓDULO / AGENDA",
    badge: "AMBIENTE LOCAL",
    title: "Compromissos organizados",
    subtitle: "Eventos demonstrativos, sem datas pessoais ou integração externa.",
    metrics: [
      ["Hoje", "02"],
      ["Semana", "05"],
      ["Alertas", "01"],
    ],
    listHeading: "Itens deste módulo",
    items: [
      "09:00 · Bloco de planejamento",
      "14:00 · Atividade acadêmica",
      "16:30 · Revisão de tarefas",
    ],
  },
  travel: {
    kicker: "MÓDULO / VIAGENS",
    badge: "AMBIENTE LOCAL",
    title: "Planejamento de viagem",
    subtitle: "Um espaço para organizar destinos, orçamento e etapas.",
    metrics: [
      ["Destino", "Exemplo"],
      ["Etapas", "04"],
      ["Orçamento", "R$ 1.800"],
    ],
    listHeading: "Itens deste módulo",
    items: [
      "Definir deslocamento",
      "Conferir hospedagem",
      "Organizar roteiro",
    ],
  },
};

const NAV_TABS: { key: MeridianTab; icon: string; label: string }[] = [
  { key: "finance", icon: "▱", label: "Finanças" },
  { key: "faculty", icon: "⌂", label: "Faculdade" },
  { key: "tasks", icon: "☑", label: "Lembretes" },
  { key: "agenda", icon: "▦", label: "Agenda" },
  { key: "travel", icon: "↗", label: "Viagem" },
];

export function MeridianDemo() {
  const [activeTab, setActiveTab] = useState<MeridianTab>("overview");
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [query, setQuery] = useState("");
  const [reply, setReply] = useState(
    "Meridian consulta somente os dados fictícios disponíveis neste ambiente demonstrativo."
  );

  const view = TAB_VIEWS[activeTab];

  const toggleItem = (key: string) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleAssistantSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim().toLowerCase();
    if (!q) return;

    let answer =
      "Posso consultar os módulos desta demonstração: agenda, tarefas, finanças, faculdade e viagens. Os dados são fictícios e permanecem somente nesta tela.";

    if (q.includes("agenda") || q.includes("compromisso")) {
      answer =
        "Na agenda demonstrativa há dois compromissos de exemplo: um bloco de planejamento e uma atividade acadêmica. Não existe conexão com calendários reais.";
    } else if (q.includes("tarefa") || q.includes("pend") || q.includes("lembrete")) {
      const doneCount = TAB_VIEWS.tasks.items.filter(
        (item) => checkedItems[`tasks:${item}`] || checkedItems[`overview:${item}`]
      ).length;
      const openCount = Math.max(0, 3 - doneCount);
      answer = `O painel demonstrativo apresenta ${openCount} tarefa(s) em aberto neste momento. Você pode marcar ou desmarcar cada item localmente nesta tela.`;
    } else if (
      q.includes("finance") ||
      q.includes("saldo") ||
      q.includes("dinheiro")
    ) {
      answer =
        "O saldo ilustrativo deste ambiente é de R$ 2.880 (R$ 4.200 de entradas fictícias e R$ 1.320 de despesas fictícias). Nenhum dado bancário ou pessoal está conectado.";
    } else if (q.includes("faculdade") || q.includes("acad")) {
      answer =
        "O módulo acadêmico reúne disciplinas, leituras e entregas fictícias para ilustrar a organização da rotina.";
    } else if (q.includes("viagem")) {
      answer =
        "O módulo de viagens permite estruturar destino, etapas e orçamento. Nesta demonstração, as informações são exemplos.";
    }

    setReply(`Meridian: ${answer}`);
    setQuery("");
  };

  return (
    <div className="demo-container">
      <p className="demo-note">
        MERIDIAN ORIGINAL / AMBIENTE LOCAL DE DEMONSTRAÇÃO · DADOS FICTÍCIOS ·
        SEM SINCRONIZAÇÃO EXTERNA
      </p>

      <div className="meridian-demo">
        <header className="meridian-demo-topbar">
          <button
            className="meridian-shortcuts"
            type="button"
            onClick={() => setActiveTab("overview")}
          >
            ⌁ &nbsp; Atalhos
          </button>

          <div className="meridian-demo-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={STUDIO_LINKS.meridianIcon} alt="" />
            <span>MERIDIAN</span>
          </div>

          <div className="meridian-demo-actions" aria-hidden="true">
            <span>◉</span>
            <span>＋</span>
            <span>⚙</span>
          </div>
        </header>

        <div className="meridian-demo-welcome">
          <h3>Bem-vindo ao ambiente</h3>
          <p>Ambiente demonstrativo &nbsp;·&nbsp; Dados fictícios</p>
          <small>● &nbsp; 1 lembrete de exemplo</small>
        </div>

        <nav className="meridian-demo-nav" aria-label="Módulos da Meridian">
          {NAV_TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`meridian-demo-tab ${
                activeTab === tab.key ? "active" : ""
              }`}
            >
              {tab.icon} &nbsp; {tab.label}
            </button>
          ))}
        </nav>

        <section className="meridian-demo-main">
          <div className="meridian-demo-top">
            <span>{view.kicker}</span>
            <b>{view.badge}</b>
          </div>

          <h3>{view.title}</h3>
          <p>{view.subtitle}</p>

          <div className="meridian-cards">
            {view.metrics.map(([label, value]) => (
              <div key={label} className="meridian-card">
                <small>{label}</small>
                <strong>{value}</strong>
              </div>
            ))}
          </div>

          <div className="meridian-demo-list">
            <h4>{view.listHeading}</h4>
            {view.items.map((item) => {
              const key = `${activeTab}:${item}`;
              const checked = Boolean(checkedItems[key]);
              return (
                <label key={key} className="meridian-demo-task">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleItem(key)}
                  />
                  <span
                    style={{
                      textDecoration: checked ? "line-through" : "none",
                      opacity: checked ? 0.55 : 1,
                    }}
                  >
                    {item}
                  </span>
                </label>
              );
            })}
          </div>

          <div className="assistant-response" aria-live="polite">
            {reply}
          </div>

          <form className="assistant-demo" onSubmit={handleAssistantSubmit}>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Pergunte à Meridian sobre este painel..."
              aria-label="Pergunte à Meridian sobre este painel"
              autoComplete="off"
            />
            <button type="submit">CONSULTAR</button>
          </form>
        </section>
      </div>
    </div>
  );
}
