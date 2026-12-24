"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { RevisoesPanel } from "@/app/admin/RevisoesPanel";

interface Cliente {
  id: string;
  nome: string;
  whatsapp: string;
  data_fatura: string;
  valor: number;
}

interface FormState {
  nome: string;
  whatsapp: string;
  data_fatura: string;
  valor: string;
}

const EMPTY_FORM: FormState = {
  nome: "",
  whatsapp: "",
  data_fatura: "",
  valor: "",
};

function formatDateBR(isoDate: string): string {
  const [y, m, d] = isoDate.split("-");
  if (!y || !m || !d) return isoDate;
  return `${d}/${m}/${y}`;
}

function formatCurrencyBR(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(Number(value) || 0);
}

function formatValuePlain(value: number): string {
  return (Number(value) || 0).toFixed(2).replace(".", ",");
}

function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function buildWhatsAppUrl(cliente: Cliente, pixKey: string): string {
  const digits = cliente.whatsapp.replace(/\D/g, "");
  const phone = digits.startsWith("55") ? digits : `55${digits}`;
  const primeiroNome = cliente.nome.trim().split(/\s+/)[0] || cliente.nome;
  const valorFmt = formatValuePlain(cliente.valor);
  const dataFmt = formatDateBR(cliente.data_fatura);

  let message = `Oi, ${primeiroNome}, tudo bem? Lembrete automático aqui do meu sistema avisando que a mensalidade de R$ ${valorFmt} vence no dia ${dataFmt}.`;
  if (pixKey.trim()) {
    message += `\n\nPara facilitar, minha chave Pix é: ${pixKey.trim()}`;
  }
  message +=
    "\n\nAssim que fizer, pode me mandar o comprovante por aqui. Qualquer ajuste que precisar no sistema, só chamar!";

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function AdminPanel() {
  const [checking, setChecking] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [pixKey, setPixKey] = useState("");
  const [loadingList, setLoadingList] = useState(false);
  const [listError, setListError] = useState<string | null>(null);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [todayISO, setTodayISO] = useState("");

  const handleUnauthorized = useCallback(() => setAuthenticated(false), []);

  const loadClientes = useCallback(async () => {
    setLoadingList(true);
    setListError(null);
    try {
      const res = await fetch("/api/admin/clientes", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setListError(data.error || "Não foi possível carregar os clientes.");
        return;
      }
      setClientes(data.clientes ?? []);
      setPixKey(data.pixKey ?? "");
    } catch {
      setListError("Erro de conexão ao carregar clientes.");
    } finally {
      setLoadingList(false);
    }
  }, []);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setTodayISO(getTodayISO());
    });
    (async () => {
      try {
        const res = await fetch("/api/admin/auth", { cache: "no-store" });
        const data = await res.json();
        if (data.authenticated) {
          setAuthenticated(true);
          await loadClientes();
        }
      } finally {
        setChecking(false);
      }
    })();
    return () => window.cancelAnimationFrame(raf);
  }, [loadClientes]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "Senha incorreta.");
        return;
      }
      setPassword("");
      setAuthenticated(true);
      await loadClientes();
    } catch {
      setAuthError("Erro ao conectar com o servidor.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setClientes([]);
    setShowForm(false);
    setEditingId(null);
  };

  const openAddForm = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setShowForm(true);
  };

  const openEditForm = (cliente: Cliente) => {
    setEditingId(cliente.id);
    setForm({
      nome: cliente.nome,
      whatsapp: cliente.whatsapp,
      data_fatura: cliente.data_fatura,
      valor: String(cliente.valor),
    });
    setShowForm(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setListError(null);
    try {
      const endpoint = editingId
        ? `/api/admin/clientes/${editingId}`
        : "/api/admin/clientes";
      const method = editingId ? "PATCH" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setListError(data.error || "Não foi possível salvar.");
        return;
      }
      setShowForm(false);
      setEditingId(null);
      setForm(EMPTY_FORM);
      await loadClientes();
    } catch {
      setListError("Erro de conexão ao salvar.");
    } finally {
      setSaving(false);
    }
  };

  const handleAvancarMes = async (cliente: Cliente) => {
    setBusyId(cliente.id);
    setListError(null);
    try {
      const res = await fetch(`/api/admin/clientes/${cliente.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ avancarMes: true }),
      });
      if (!res.ok) {
        const data = await res.json();
        setListError(data.error || "Erro ao avançar fatura.");
        return;
      }
      await loadClientes();
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (cliente: Cliente) => {
    if (!window.confirm(`Excluir ${cliente.nome} da lista de ativos?`)) return;
    setBusyId(cliente.id);
    setListError(null);
    try {
      const res = await fetch(`/api/admin/clientes/${cliente.id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const data = await res.json();
        setListError(data.error || "Erro ao excluir.");
        return;
      }
      await loadClientes();
    } finally {
      setBusyId(null);
    }
  };

  const totalMensal = useMemo(
    () => clientes.reduce((acc, item) => acc + (Number(item.valor) || 0), 0),
    [clientes]
  );

  if (checking) {
    return (
      <main className="min-h-screen bg-[#F5F4F0] text-[#141413] flex items-center justify-center px-6">
        <p className="text-xs tracking-[0.2em] uppercase text-[#5C5B56]">
          Carregando
        </p>
      </main>
    );
  }

  if (!authenticated) {
    return (
      <main className="min-h-screen bg-[#F5F4F0] text-[#141413] flex items-center justify-center px-6">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-xs space-y-6"
          aria-label="Acesso administrativo"
        >
          <div className="space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#5C5B56]">
              IGOR DIAS DIGITAL
            </p>
            <h1 className="font-display text-3xl font-semibold tracking-tight text-[#141413]">
              Ativos
              <span
                aria-hidden="true"
                className="inline-block w-[0.16em] h-[0.16em] bg-[#0047FF] ml-[0.06em]"
              />
            </h1>
          </div>

          <div className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Senha"
              autoFocus
              required
              className="w-full bg-transparent border-b border-[#141413]/25 py-3 text-sm text-[#141413] placeholder:text-[#5C5B56]/70 focus:border-[#0047FF] focus:outline-none"
            />

            {authError && (
              <p className="text-xs text-[#B91C1C]" role="alert">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="btn-primary-pill w-full !py-3 disabled:opacity-60"
            >
              {authLoading ? "Entrando..." : "Entrar"}
            </button>
          </div>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F5F4F0] text-[#141413] pt-28 pb-20">
      <div className="max-w-5xl mx-auto px-6 md:px-12 space-y-10">
        {/* Top Editorial Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 pb-6 border-b border-[#141413]/12">
          <div className="space-y-2">
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight leading-none text-[#141413]">
              Ativos
              <span
                aria-hidden="true"
                className="inline-block w-[0.14em] h-[0.14em] bg-[#0047FF] ml-[0.06em]"
              />
            </h1>
            <p className="text-sm text-[#5C5B56]">
              Total mensal:{" "}
              <span className="font-medium text-[#141413]">
                {formatCurrencyBR(totalMensal)}
              </span>
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={openAddForm}
              className="btn-primary-pill !py-2.5 !px-5 !text-xs"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Adicionar</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="text-xs font-medium text-[#5C5B56] hover:text-[#141413] transition-colors cursor-pointer"
            >
              Sair
            </button>
          </div>
        </div>

        {listError && (
          <p className="text-sm text-[#B91C1C]" role="alert">
            {listError}
          </p>
        )}

        {/* Simple 4-Field Form (Borderless Editorial Style) */}
        {showForm && (
          <form
            onSubmit={handleSave}
            className="pb-8 border-b border-[#141413]/12 space-y-6"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#0047FF]">
              {editingId ? "Editar cliente" : "Novo cliente"}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <label className="space-y-1.5 block">
                <span className="text-[11px] uppercase tracking-[0.14em] text-[#5C5B56]">
                  Nome
                </span>
                <input
                  type="text"
                  required
                  value={form.nome}
                  onChange={(e) => setForm({ ...form, nome: e.target.value })}
                  placeholder="Ex.: Maria Silva"
                  className="w-full bg-transparent border-b border-[#141413]/25 py-2 text-sm text-[#141413] focus:border-[#0047FF] focus:outline-none"
                />
              </label>

              <label className="space-y-1.5 block">
                <span className="text-[11px] uppercase tracking-[0.14em] text-[#5C5B56]">
                  WhatsApp
                </span>
                <input
                  type="tel"
                  required
                  value={form.whatsapp}
                  onChange={(e) =>
                    setForm({ ...form, whatsapp: e.target.value })
                  }
                  placeholder="96991062431"
                  className="w-full bg-transparent border-b border-[#141413]/25 py-2 text-sm text-[#141413] focus:border-[#0047FF] focus:outline-none"
                />
              </label>

              <label className="space-y-1.5 block">
                <span className="text-[11px] uppercase tracking-[0.14em] text-[#5C5B56]">
                  Data da fatura
                </span>
                <input
                  type="date"
                  required
                  value={form.data_fatura}
                  onChange={(e) =>
                    setForm({ ...form, data_fatura: e.target.value })
                  }
                  className="w-full bg-transparent border-b border-[#141413]/25 py-2 text-sm text-[#141413] focus:border-[#0047FF] focus:outline-none"
                />
              </label>

              <label className="space-y-1.5 block">
                <span className="text-[11px] uppercase tracking-[0.14em] text-[#5C5B56]">
                  Valor (R$)
                </span>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  required
                  value={form.valor}
                  onChange={(e) => setForm({ ...form, valor: e.target.value })}
                  placeholder="50.00"
                  className="w-full bg-transparent border-b border-[#141413]/25 py-2 text-sm text-[#141413] focus:border-[#0047FF] focus:outline-none"
                />
              </label>
            </div>

            <div className="flex items-center gap-4">
              <button
                type="submit"
                disabled={saving}
                className="btn-primary-pill !py-2.5 !px-5 !text-xs disabled:opacity-60"
              >
                {saving ? "Salvando..." : "Salvar"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                  setForm(EMPTY_FORM);
                }}
                className="text-xs font-medium text-[#5C5B56] hover:text-[#141413] transition-colors cursor-pointer"
              >
                Cancelar
              </button>
            </div>
          </form>
        )}

        {/* Alphabetical Borderless List */}
        {loadingList ? (
          <p className="text-sm text-[#5C5B56] py-8">Carregando clientes...</p>
        ) : clientes.length === 0 ? (
          <p className="text-sm text-[#5C5B56] py-8">
            Nenhum cliente ativo cadastrado ainda.
          </p>
        ) : (
          <ul className="divide-y divide-[#141413]/12 border-b border-[#141413]/12">
            {clientes.map((cliente) => {
              const isOverdue = Boolean(todayISO) && cliente.data_fatura < todayISO;
              const isDueToday = Boolean(todayISO) && cliente.data_fatura === todayISO;
              const isBusy = busyId === cliente.id;

              return (
                <li
                  key={cliente.id}
                  className="py-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-1 flex-1 items-baseline">
                    <span className="col-span-2 sm:col-span-1 font-display text-base font-semibold text-[#141413]">
                      {cliente.nome}
                    </span>

                    <span
                      className={`font-mono text-xs ${
                        isOverdue
                          ? "text-[#B91C1C] font-medium"
                          : isDueToday
                            ? "text-[#0047FF] font-medium"
                            : "text-[#5C5B56]"
                      }`}
                    >
                      {formatDateBR(cliente.data_fatura)}
                      {isOverdue ? " · atrasada" : isDueToday ? " · hoje" : ""}
                    </span>

                    <span className="font-mono text-sm text-[#141413] sm:text-right md:text-left">
                      {formatCurrencyBR(cliente.valor)}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium">
                    <a
                      href={buildWhatsAppUrl(cliente, pixKey)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#0047FF] hover:underline"
                    >
                      <span>WhatsApp</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleAvancarMes(cliente)}
                      className="inline-flex items-center gap-1 text-[#141413] hover:text-[#0047FF] transition-colors cursor-pointer disabled:opacity-50"
                    >
                      <span>Pago</span>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => openEditForm(cliente)}
                      className="text-[#5C5B56] hover:text-[#141413] transition-colors cursor-pointer disabled:opacity-50"
                    >
                      Editar
                    </button>

                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleDelete(cliente)}
                      className="text-[#5C5B56] hover:text-[#B91C1C] transition-colors cursor-pointer disabled:opacity-50"
                    >
                      Excluir
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        <RevisoesPanel
          clientes={clientes}
          todayISO={todayISO}
          onUnauthorized={handleUnauthorized}
        />
      </div>
    </main>
  );
}
