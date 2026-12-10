"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  Calendar,
  Check,
  CheckSquare,
  LayoutGrid,
  Plus,
  Send,
  Sparkles,
  Wallet,
} from "lucide-react";

type ModuleKey = "visao" | "financeiro" | "agenda" | "academico" | "tarefas";

interface DemoTask {
  id: string;
  title: string;
  category: string;
  due: string;
  done: boolean;
}

interface DemoFinance {
  id: string;
  label: string;
  type: "entrada" | "saida";
  amount: number;
  date: string;
}

interface DemoEvent {
  id: string;
  time: string;
  title: string;
  context: string;
}

interface DemoAcademic {
  id: string;
  discipline: string;
  milestone: string;
  progress: number;
  date: string;
}

const INITIAL_TASKS: DemoTask[] = [
  {
    id: "t1",
    title: "Revisar estrutura do módulo de relatórios",
    category: "Projeto",
    due: "Hoje, 16:00",
    done: false,
  },
  {
    id: "t2",
    title: "Consolidar leitura do capítulo 04",
    category: "Acadêmico",
    due: "Amanhã",
    done: true,
  },
  {
    id: "t3",
    title: "Organizar planejamento semanal de entregas",
    category: "Rotina",
    due: "Quinta-feira",
    done: false,
  },
  {
    id: "t4",
    title: "Atualizar checklist de despesas recorrentes",
    category: "Financeiro",
    due: "Sexta-feira",
    done: false,
  },
];

const INITIAL_FINANCES: DemoFinance[] = [
  {
    id: "f1",
    label: "Reserva mensal fictícia",
    type: "entrada",
    amount: 4200,
    date: "Dia 05",
  },
  {
    id: "f2",
    label: "Ferramentas e infraestrutura (exemplo)",
    type: "saida",
    amount: 340,
    date: "Dia 08",
  },
  {
    id: "f3",
    label: "Despesas operacionais fictícias",
    type: "saida",
    amount: 980,
    date: "Dia 10",
  },
];

const DEMO_EVENTS: DemoEvent[] = [
  {
    id: "e1",
    time: "09:30",
    title: "Alinhamento de arquitetura (Exemplo)",
    context: "Trabalho",
  },
  {
    id: "e2",
    time: "14:00",
    title: "Bloco de foco: revisão funcional",
    context: "Rotina",
  },
  {
    id: "e3",
    time: "19:00",
    title: "Seminário de Engenharia de Software (Fictício)",
    context: "Acadêmico",
  },
];

const DEMO_ACADEMIC: DemoAcademic[] = [
  {
    id: "a1",
    discipline: "Arquitetura de Sistemas (Exemplo)",
    milestone: "Entrega de estudo de caso",
    progress: 78,
    date: "Em 6 dias",
  },
  {
    id: "a2",
    discipline: "Banco de Dados Aplicado (Exemplo)",
    milestone: "Modelagem relacional",
    progress: 62,
    date: "Em 11 dias",
  },
  {
    id: "a3",
    discipline: "Gestão de Projetos Digitais (Exemplo)",
    milestone: "Apresentação de síntese",
    progress: 90,
    date: "Em 3 dias",
  },
];

const formatBRL = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export function MeridianDemo() {
  const [activeModule, setActiveModule] = useState<ModuleKey>("visao");
  const [tasks, setTasks] = useState<DemoTask[]>(INITIAL_TASKS);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [finances, setFinances] = useState<DemoFinance[]>(INITIAL_FINANCES);
  const [newFinanceLabel, setNewFinanceLabel] = useState("");
  const [newFinanceAmount, setNewFinanceAmount] = useState("");
  const [newFinanceType, setNewFinanceType] = useState<"entrada" | "saida">(
    "saida"
  );

  const [assistantInput, setAssistantInput] = useState("");
  const historyRef = useRef<HTMLDivElement>(null);
  const [assistantHistory, setAssistantHistory] = useState<
    { role: "meridian" | "user"; text: string }[]
  >([
    {
      role: "meridian",
      text: "Olá, eu sou a Meridian. Consulto apenas os dados internos deste Command Center demonstrativo (agenda, finanças, rotina acadêmica e tarefas fictícias). Como posso ajudar?",
    },
  ]);

  useEffect(() => {
    if (historyRef.current) {
      historyRef.current.scrollTop = historyRef.current.scrollHeight;
    }
  }, [assistantHistory.length]);

  const metrics = useMemo(() => {
    const completed = tasks.filter((t) => t.done).length;
    const pending = tasks.length - completed;
    const totalIn = finances
      .filter((f) => f.type === "entrada")
      .reduce((acc, item) => acc + item.amount, 0);
    const totalOut = finances
      .filter((f) => f.type === "saida")
      .reduce((acc, item) => acc + item.amount, 0);
    return {
      completed,
      pending,
      completionRate: tasks.length
        ? Math.round((completed / tasks.length) * 100)
        : 0,
      balance: totalIn - totalOut,
      totalIn,
      totalOut,
    };
  }, [tasks, finances]);

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newTaskTitle.trim();
    if (!trimmed) return;
    setTasks((prev) => [
      {
        id: `t-${Date.now()}`,
        title: trimmed,
        category: "Rotina",
        due: "Hoje",
        done: false,
      },
      ...prev,
    ]);
    setNewTaskTitle("");
  };

  const handleAddFinance = (e: React.FormEvent) => {
    e.preventDefault();
    const label = newFinanceLabel.trim();
    const amount = Number(newFinanceAmount.replace(",", "."));
    if (!label || Number.isNaN(amount) || amount <= 0) return;
    setFinances((prev) => [
      {
        id: `f-${Date.now()}`,
        label,
        type: newFinanceType,
        amount,
        date: "Agora",
      },
      ...prev,
    ]);
    setNewFinanceLabel("");
    setNewFinanceAmount("");
  };

  const buildMeridianReply = (question: string): string => {
    const q = question.toLowerCase();
    if (q.includes("agenda") || q.includes("hoje") || q.includes("horário")) {
      const list = DEMO_EVENTS.map((ev) => `${ev.time} — ${ev.title}`).join(
        "; "
      );
      return `Na agenda interna desta demonstração há ${DEMO_EVENTS.length} compromissos registrados para hoje: ${list}.`;
    }
    if (
      q.includes("financ") ||
      q.includes("saldo") ||
      q.includes("gasto") ||
      q.includes("dinheiro")
    ) {
      return `Nos lançamentos fictícios do módulo Financeiro: entradas somam ${formatBRL(
        metrics.totalIn
      )}, saídas somam ${formatBRL(
        metrics.totalOut
      )}, resultando em saldo demonstrativo de ${formatBRL(metrics.balance)}.`;
    }
    if (q.includes("tarefa") || q.includes("pendente") || q.includes("fazer")) {
      const pendingList = tasks
        .filter((t) => !t.done)
        .map((t) => t.title)
        .slice(0, 3);
      if (pendingList.length === 0) {
        return "Todas as tarefas cadastradas neste painel demonstrativo estão marcadas como concluídas.";
      }
      return `Você possui ${metrics.pending} tarefa(s) pendente(s) no painel (${metrics.completionRate}% concluído). Próximas: ${pendingList.join(
        "; "
      )}.`;
    }
    if (
      q.includes("acad") ||
      q.includes("estudo") ||
      q.includes("disciplina") ||
      q.includes("entrega")
    ) {
      const next = DEMO_ACADEMIC[2];
      return `No módulo Acadêmico fictício, o prazo mais próximo é "${next.milestone}" em ${next.discipline} (${next.date}, ${next.progress}% avançado).`;
    }
    return `Posso responder com base no contexto interno deste Command Center: hoje você tem ${DEMO_EVENTS.length} compromissos na agenda, ${metrics.pending} tarefa(s) pendente(s) e saldo demonstrativo de ${formatBRL(
      metrics.balance
    )}. Experimente perguntar sobre agenda, tarefas, finanças ou entregas acadêmicas.`;
  };

  const askMeridian = (promptText: string) => {
    const clean = promptText.trim();
    if (!clean) return;
    const reply = buildMeridianReply(clean);
    setAssistantHistory((prev) => [
      ...prev.slice(-4),
      { role: "user", text: clean },
      { role: "meridian", text: reply },
    ]);
    setAssistantInput("");
  };

  const modules: { key: ModuleKey; label: string; icon: typeof LayoutGrid }[] =
    [
      { key: "visao", label: "Visão Geral", icon: LayoutGrid },
      { key: "financeiro", label: "Financeiro", icon: Wallet },
      { key: "agenda", label: "Agenda", icon: Calendar },
      { key: "academico", label: "Acadêmico", icon: BookOpen },
      { key: "tarefas", label: "Tarefas", icon: CheckSquare },
    ];

  return (
    <div className="border border-[#262A31] bg-[#131518] text-[#F4F2ED] overflow-hidden">
      {/* Top Application Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#262A31] bg-[#181B20] px-5 py-3.5">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[#A58D68]" />
          <span className="font-display text-xs font-semibold tracking-[0.2em] uppercase text-[#F4F2ED]">
            MERIDIAN // COMMAND CENTER
          </span>
        </div>
        <span className="text-[11px] tracking-[0.08em] uppercase text-[#9C9D98]">
          Ambiente demonstrativo · Dados fictícios
        </span>
      </div>

      {/* Main Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Navigation Rail */}
        <div className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-[#262A31] p-4 flex lg:flex-col gap-1.5 overflow-x-auto">
          {modules.map((mod) => {
            const Icon = mod.icon;
            const isActive = activeModule === mod.key;
            return (
              <button
                key={mod.key}
                type="button"
                onClick={() => setActiveModule(mod.key)}
                className={`flex items-center gap-2.5 whitespace-nowrap px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                  isActive
                    ? "bg-[#232730] text-[#F4F2ED] border-l-2 border-[#A58D68]"
                    : "text-[#9C9D98] hover:text-[#F4F2ED] hover:bg-[#1B1E23] border-l-2 border-transparent"
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0 text-[#A58D68]" />
                <span>{mod.label}</span>
              </button>
            );
          })}

          <div className="hidden lg:block mt-auto pt-6 border-t border-[#262A31] px-2">
            <p className="text-[10px] uppercase tracking-[0.16em] text-[#9C9D98]">
              Sincronização local
            </p>
            <p className="mt-1 text-xs text-[#C4AE8B]">
              Estado ativo na sessão
            </p>
          </div>
        </div>

        {/* Center Active Module Workspace */}
        <div className="lg:col-span-5 p-5 sm:p-6 border-b lg:border-b-0 lg:border-r border-[#262A31] min-h-[380px]">
          {activeModule === "visao" && (
            <div className="space-y-5 animate-fade-up">
              <div>
                <p className="eyebrow-label text-[#A58D68]">Resumo do dia</p>
                <h4 className="mt-1 font-display text-lg font-medium text-[#F4F2ED]">
                  Painel Consolidado (Exemplo)
                </h4>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="border border-[#262A31] bg-[#1B1E23] p-3.5">
                  <p className="text-[10px] uppercase tracking-[0.12em] text-[#9C9D98]">
                    Saldo fictício
                  </p>
                  <p className="mt-1.5 font-display text-sm sm:text-base font-medium text-[#F4F2ED]">
                    {formatBRL(metrics.balance)}
                  </p>
                </div>
                <div className="border border-[#262A31] bg-[#1B1E23] p-3.5">
                  <p className="text-[10px] uppercase tracking-[0.12em] text-[#9C9D98]">
                    Tarefas
                  </p>
                  <p className="mt-1.5 font-display text-sm sm:text-base font-medium text-[#F4F2ED]">
                    {metrics.completed}/{tasks.length}
                  </p>
                </div>
                <div className="border border-[#262A31] bg-[#1B1E23] p-3.5">
                  <p className="text-[10px] uppercase tracking-[0.12em] text-[#9C9D98]">
                    Agenda hoje
                  </p>
                  <p className="mt-1.5 font-display text-sm sm:text-base font-medium text-[#F4F2ED]">
                    {DEMO_EVENTS.length} itens
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-medium text-[#9C9D98]">
                  Prioridades imediatas (marque para atualizar)
                </p>
                {tasks.slice(0, 3).map((task) => (
                  <button
                    key={task.id}
                    type="button"
                    onClick={() => toggleTask(task.id)}
                    className="w-full flex items-center justify-between gap-3 border border-[#262A31] bg-[#1B1E23]/70 px-3.5 py-2.5 text-left hover:border-[#A58D68]/60 transition-colors"
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center border ${
                          task.done
                            ? "border-[#A58D68] bg-[#A58D68] text-[#131518]"
                            : "border-[#555963]"
                        }`}
                      >
                        {task.done && <Check className="h-3 w-3" />}
                      </span>
                      <span
                        className={`text-xs truncate ${
                          task.done
                            ? "line-through text-[#777873]"
                            : "text-[#F4F2ED]"
                        }`}
                      >
                        {task.title}
                      </span>
                    </span>
                    <span className="text-[10px] text-[#9C9D98] shrink-0">
                      {task.due}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeModule === "financeiro" && (
            <div className="space-y-4 animate-fade-up">
              <div className="flex items-baseline justify-between">
                <div>
                  <p className="eyebrow-label text-[#A58D68]">
                    Módulo Financeiro
                  </p>
                  <h4 className="mt-1 font-display text-lg font-medium">
                    {formatBRL(metrics.balance)}
                  </h4>
                </div>
                <span className="text-[11px] text-[#9C9D98]">
                  Valores ilustrativos
                </span>
              </div>

              <form onSubmit={handleAddFinance} className="grid grid-cols-12 gap-2">
                <input
                  type="text"
                  value={newFinanceLabel}
                  onChange={(e) => setNewFinanceLabel(e.target.value)}
                  placeholder="Descrição fictícia"
                  aria-label="Descrição do lançamento fictício"
                  className="col-span-6 border border-[#262A31] bg-[#1B1E23] px-2.5 py-2 text-xs text-[#F4F2ED] placeholder:text-[#777873]"
                />
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={newFinanceAmount}
                  onChange={(e) => setNewFinanceAmount(e.target.value)}
                  placeholder="Valor"
                  aria-label="Valor fictício"
                  className="col-span-3 border border-[#262A31] bg-[#1B1E23] px-2.5 py-2 text-xs text-[#F4F2ED] placeholder:text-[#777873]"
                />
                <select
                  value={newFinanceType}
                  onChange={(e) =>
                    setNewFinanceType(e.target.value as "entrada" | "saida")
                  }
                  aria-label="Tipo de lançamento"
                  className="col-span-3 border border-[#262A31] bg-[#1B1E23] px-2 py-2 text-xs text-[#F4F2ED]"
                >
                  <option value="saida">Saída</option>
                  <option value="entrada">Entrada</option>
                </select>
                <button
                  type="submit"
                  className="col-span-12 inline-flex items-center justify-center gap-1.5 border border-[#A58D68]/70 bg-[#A58D68]/15 py-2 text-xs font-medium text-[#F4F2ED] hover:bg-[#A58D68] hover:text-[#131518] transition-colors"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Adicionar lançamento demonstrativo</span>
                </button>
              </form>

              <div className="space-y-2 max-h-48 overflow-y-auto demo-scroll pr-1">
                {finances.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between border border-[#262A31] bg-[#1B1E23]/60 px-3 py-2 text-xs"
                  >
                    <div>
                      <p className="text-[#F4F2ED]">{item.label}</p>
                      <p className="text-[10px] text-[#9C9D98]">{item.date}</p>
                    </div>
                    <span
                      className={
                        item.type === "entrada"
                          ? "text-[#C4AE8B] font-medium"
                          : "text-[#9C9D98]"
                      }
                    >
                      {item.type === "entrada" ? "+" : "-"}{" "}
                      {formatBRL(item.amount)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeModule === "agenda" && (
            <div className="space-y-4 animate-fade-up">
              <div>
                <p className="eyebrow-label text-[#A58D68]">Módulo Agenda</p>
                <h4 className="mt-1 font-display text-lg font-medium">
                  Compromissos do dia (Fictício)
                </h4>
              </div>
              <div className="space-y-2.5">
                {DEMO_EVENTS.map((ev) => (
                  <div
                    key={ev.id}
                    className="flex items-start gap-4 border border-[#262A31] bg-[#1B1E23]/70 p-3.5"
                  >
                    <span className="font-mono text-xs text-[#A58D68] pt-0.5">
                      {ev.time}
                    </span>
                    <div>
                      <p className="text-xs font-medium text-[#F4F2ED]">
                        {ev.title}
                      </p>
                      <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-[#9C9D98]">
                        {ev.context}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeModule === "academico" && (
            <div className="space-y-4 animate-fade-up">
              <div>
                <p className="eyebrow-label text-[#A58D68]">Módulo Acadêmico</p>
                <h4 className="mt-1 font-display text-lg font-medium">
                  Acompanhamento de entregas
                </h4>
              </div>
              <div className="space-y-3">
                {DEMO_ACADEMIC.map((item) => (
                  <div
                    key={item.id}
                    className="border border-[#262A31] bg-[#1B1E23]/70 p-3.5 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-medium text-[#F4F2ED]">
                        {item.discipline}
                      </p>
                      <span className="text-[10px] text-[#A58D68]">
                        {item.date}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#9C9D98]">
                      {item.milestone}
                    </p>
                    <div className="h-1 w-full bg-[#262A31]">
                      <div
                        className="h-full bg-[#A58D68]"
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeModule === "tarefas" && (
            <div className="space-y-4 animate-fade-up">
              <div className="flex items-baseline justify-between">
                <div>
                  <p className="eyebrow-label text-[#A58D68]">Módulo Tarefas</p>
                  <h4 className="mt-1 font-display text-lg font-medium">
                    {metrics.completionRate}% concluído
                  </h4>
                </div>
                <span className="text-xs text-[#9C9D98]">
                  {metrics.pending} pendente(s)
                </span>
              </div>

              <form onSubmit={handleAddTask} className="flex gap-2">
                <input
                  type="text"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  placeholder="Nova tarefa demonstrativa..."
                  aria-label="Nova tarefa demonstrativa"
                  className="flex-1 border border-[#262A31] bg-[#1B1E23] px-3 py-2 text-xs text-[#F4F2ED] placeholder:text-[#777873]"
                />
                <button
                  type="submit"
                  className="border border-[#A58D68] bg-[#A58D68] px-3 py-2 text-xs font-medium text-[#131518] hover:bg-[#C4AE8B] transition-colors"
                >
                  Adicionar
                </button>
              </form>

              <div className="space-y-2 max-h-52 overflow-y-auto demo-scroll pr-1">
                {tasks.map((task) => (
                  <button
                    key={task.id}
                    type="button"
                    onClick={() => toggleTask(task.id)}
                    className="w-full flex items-center justify-between gap-3 border border-[#262A31] bg-[#1B1E23]/70 px-3 py-2.5 text-left hover:border-[#A58D68]/60 transition-colors"
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center border ${
                          task.done
                            ? "border-[#A58D68] bg-[#A58D68] text-[#131518]"
                            : "border-[#555963]"
                        }`}
                      >
                        {task.done && <Check className="h-3 w-3" />}
                      </span>
                      <span
                        className={`text-xs truncate ${
                          task.done
                            ? "line-through text-[#777873]"
                            : "text-[#F4F2ED]"
                        }`}
                      >
                        {task.title}
                      </span>
                    </span>
                    <span className="text-[10px] text-[#9C9D98] shrink-0">
                      {task.category}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Panel — Assistente Meridian */}
        <div className="lg:col-span-4 p-5 bg-[#16191E] flex flex-col justify-between min-h-[380px]">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-[#262A31] pb-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center border border-[#A58D68]/70 bg-[#1F2329] text-[#A58D68]">
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
                <div>
                  <p className="font-display text-xs font-semibold tracking-[0.14em] uppercase text-[#F4F2ED]">
                    Meridian
                  </p>
                  <p className="text-[10px] text-[#9C9D98]">
                    Assistente contextual interna
                  </p>
                </div>
              </div>
            </div>

            {/* Conversation History */}
            <div
              ref={historyRef}
              className="space-y-2.5 max-h-52 overflow-y-auto demo-scroll pr-1"
            >
              {assistantHistory.map((msg, idx) => (
                <div
                  key={idx}
                  className={`p-3 text-xs leading-relaxed ${
                    msg.role === "meridian"
                      ? "border-l-2 border-[#A58D68] bg-[#1D2128] text-[#F4F2ED]/90"
                      : "bg-[#242830] text-[#C4AE8B] ml-4"
                  }`}
                >
                  {msg.text}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 space-y-2.5 pt-3 border-t border-[#262A31]">
            <div className="flex flex-wrap gap-1.5">
              {[
                "Agenda de hoje",
                "Tarefas pendentes",
                "Resumo financeiro",
                "Entregas acadêmicas",
              ].map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => askMeridian(chip)}
                  className="border border-[#2D323B] bg-[#1B1E23] px-2.5 py-1 text-[10px] text-[#C4AE8B] hover:border-[#A58D68] transition-colors"
                >
                  {chip}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                askMeridian(assistantInput);
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={assistantInput}
                onChange={(e) => setAssistantInput(e.target.value)}
                placeholder="Pergunte à Meridian sobre o painel..."
                aria-label="Perguntar à assistente Meridian"
                className="flex-1 border border-[#262A31] bg-[#131518] px-3 py-2 text-xs text-[#F4F2ED] placeholder:text-[#777873]"
              />
              <button
                type="submit"
                aria-label="Enviar pergunta para Meridian"
                className="flex h-8 w-8 items-center justify-center border border-[#A58D68] bg-[#A58D68] text-[#131518] hover:bg-[#C4AE8B] transition-colors"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
