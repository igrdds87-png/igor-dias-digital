"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  ANOTACAO_MAX,
  CHECKLIST_AUTOMATICO,
  CHECKLIST_MANUAL,
  DIAS_ATRASO,
  addDaysISO,
  daysBetween,
  type Revisao,
  type StatusRevisao,
} from "@/lib/revisoes";

interface ClienteBase {
  id: string;
  nome: string;
}

interface Props {
  clientes: ClienteBase[];
  todayISO: string;
  onUnauthorized: () => void;
}

interface ChecagemResultado {
  ok: boolean;
  statusHttp?: number;
  tempoMs?: number;
  erro?: string;
}

const STATUS_LABEL: Record<StatusRevisao, string> = {
  ok: "Tudo certo",
  com_problema: "Com problema",
  resolvido: "Resolvido",
};

const STATUS_CLASS: Record<StatusRevisao | "nunca", string> = {
  ok: "bg-[#15803D]/10 text-[#15803D]",
  com_problema: "bg-[#B91C1C]/10 text-[#B91C1C]",
  resolvido: "bg-[#0047FF]/10 text-[#0047FF]",
  nunca: "bg-[#141413]/8 text-[#5C5B56]",
};

function formatDateBR(iso: string): string {
  const [y, m, d] = iso.split("-");
  return y && m && d ? `${d}/${m}/${y}` : iso;
}

interface Linha {
  cliente: ClienteBase;
  ultima: Revisao | null;
  dias: number | null;
  atrasada: boolean;
  vencendo: boolean;
  problema: boolean;
}

export function RevisoesPanel({ clientes, todayISO, onUnauthorized }: Props) {
  const [revisoes, setRevisoes] = useState<Revisao[]>([]);
  const [sites, setSites] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [openForm, setOpenForm] = useState<string | null>(null);
  const [openHist, setOpenHist] = useState<string | null>(null);
  const [openMore, setOpenMore] = useState<string | null>(null);
  const [status, setStatus] = useState<StatusRevisao>("ok");
  const [anotacao, setAnotacao] = useState("");
  const [proxima, setProxima] = useState("");
  const [checks, setChecks] = useState<Record<string, boolean>>({});
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [siteEdit, setSiteEdit] = useState<Record<string, string>>({});
  const [checando, setChecando] = useState<string | null>(null);
  const [resultados, setResultados] = useState<Record<string, ChecagemResultado>>({});

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/revisoes", { cache: "no-store" });
      if (res.status === 401) {
        onUnauthorized();
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setError(
          `${data.error || "Não foi possível carregar as revisões."} (Se ainda não rodou o SQL revisoes_sites.sql no Supabase, rode primeiro.)`
        );
        return;
      }
      setError(null);
      setRevisoes(data.revisoes ?? []);
      const map: Record<string, string> = {};
      for (const s of (data.sites ?? []) as { id: string; site_url: string | null }[]) {
        if (s.site_url) map[s.id] = s.site_url;
      }
      setSites(map);
    } catch {
      setError("Erro de conexão ao carregar revisões.");
    } finally {
      setLoading(false);
    }
  }, [onUnauthorized]);

  useEffect(() => {
    (async () => {
      await Promise.resolve();
      await load();
    })();
  }, [load]);

  const linhas: Linha[] = useMemo(() => {
    const list = clientes.map((cliente) => {
      const ultima =
        revisoes.find((r) => r.cliente_id === cliente.id) ?? null; // já vem da mais recente
      const dias =
        ultima && todayISO ? daysBetween(ultima.data_revisao, todayISO) : null;
      const atrasada = !ultima || (dias !== null && dias > DIAS_ATRASO);
      const vencendo =
        !atrasada &&
        Boolean(ultima) &&
        Boolean(todayISO) &&
        daysBetween(todayISO, ultima!.proxima_revisao) <= 7;
      const problema = ultima?.status === "com_problema";
      return { cliente, ultima, dias, atrasada, vencendo, problema };
    });
    const peso = (l: Linha) => (l.problema ? 0 : l.atrasada ? 1 : l.vencendo ? 2 : 3);
    return list.sort(
      (a, b) => peso(a) - peso(b) || a.cliente.nome.localeCompare(b.cliente.nome)
    );
  }, [clientes, revisoes, todayISO]);

  const resumo = useMemo(
    () => ({
      emDia: linhas.filter((l) => !l.atrasada && !l.vencendo).length,
      vencendo: linhas.filter((l) => l.vencendo).length,
      atrasadas: linhas.filter((l) => l.atrasada).length,
      problemas: linhas.filter((l) => l.problema).length,
    }),
    [linhas]
  );

  function abrirForm(clienteId: string) {
    setOpenForm(clienteId);
    setStatus("ok");
    setAnotacao("");
    setProxima(addDaysISO(todayISO, 30));
    setChecks({});
    setFormError(null);
  }

  async function salvarRevisao(e: React.FormEvent) {
    e.preventDefault();
    if (!openForm) return;
    setSaving(true);
    setFormError(null);
    try {
      const res = await fetch("/api/admin/revisoes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cliente_id: openForm,
          status,
          anotacao,
          proxima_revisao: proxima,
          checklist: checks,
        }),
      });
      if (res.status === 401) return onUnauthorized();
      const data = await res.json();
      if (!res.ok) {
        setFormError(data.error || "Não foi possível salvar.");
        return;
      }
      setRevisoes((prev) => [data.revisao as Revisao, ...prev]);
      setOpenForm(null);
    } catch {
      setFormError("Erro de conexão ao salvar.");
    } finally {
      setSaving(false);
    }
  }

  async function marcarResolvido(r: Revisao) {
    const res = await fetch(`/api/admin/revisoes/${r.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "resolvido" }),
    });
    if (res.status === 401) return onUnauthorized();
    const data = await res.json();
    if (!res.ok) return setError(data.error || "Erro ao atualizar.");
    setRevisoes((prev) => prev.map((x) => (x.id === r.id ? (data.revisao as Revisao) : x)));
  }

  async function excluirRevisao(r: Revisao) {
    if (!window.confirm("Excluir este registro de revisão?")) return;
    const res = await fetch(`/api/admin/revisoes/${r.id}`, { method: "DELETE" });
    if (res.status === 401) return onUnauthorized();
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      return setError(data.error || "Erro ao excluir.");
    }
    setRevisoes((prev) => prev.filter((x) => x.id !== r.id));
  }

  async function salvarSite(clienteId: string) {
    const value = (siteEdit[clienteId] ?? sites[clienteId] ?? "").trim();
    const res = await fetch("/api/admin/revisoes/site", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cliente_id: clienteId, site_url: value }),
    });
    if (res.status === 401) return onUnauthorized();
    const data = await res.json();
    if (!res.ok) return setError(data.error || "Erro ao salvar o site.");
    setError(null);
    setSites((prev) => {
      const next = { ...prev };
      if (data.site?.site_url) next[clienteId] = data.site.site_url;
      else delete next[clienteId];
      return next;
    });
    setSiteEdit((prev) => {
      const next = { ...prev };
      delete next[clienteId];
      return next;
    });
  }

  async function checarAgora(clienteId: string) {
    setChecando(clienteId);
    try {
      const res = await fetch("/api/admin/revisoes/checar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cliente_id: clienteId }),
      });
      if (res.status === 401) return onUnauthorized();
      const data = await res.json();
      setResultados((prev) => ({
        ...prev,
        [clienteId]: res.ok
          ? data
          : { ok: false, erro: data.error || "Falha na checagem." },
      }));
    } catch {
      setResultados((prev) => ({
        ...prev,
        [clienteId]: { ok: false, erro: "Erro de conexão." },
      }));
    } finally {
      setChecando(null);
    }
  }

  const btn =
    "text-[#141413] hover:text-[#0047FF] transition-colors cursor-pointer disabled:opacity-50";

  return (
    <section className="space-y-6 pt-4" aria-labelledby="revisoes-titulo">
      <div className="pb-4 border-b border-[#141413]/12 space-y-1">
        <h2
          id="revisoes-titulo"
          className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]"
        >
          Revisão mensal
        </h2>
        <p className="text-sm text-[#5C5B56]">
          Uma vez por mês: abra o site, teste, e clique em <span className="font-medium text-[#141413]">Revisar</span> para registrar. A barra mostra os 30 dias do ciclo.
        </p>
      </div>

      {resumo.atrasadas > 0 && (
        <p
          className="text-sm font-medium text-[#B91C1C] border border-[#B91C1C]/30 bg-[#B91C1C]/5 px-4 py-3"
          role="status"
        >
          {resumo.atrasadas}{" "}
          {resumo.atrasadas === 1 ? "site sem revisão" : "sites sem revisão"} há mais
          de {DIAS_ATRASO} dias (ou nunca revisado).
        </p>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          ["Em dia", resumo.emDia, "text-[#15803D]"],
          ["Vencendo (≤7 dias)", resumo.vencendo, "text-[#0047FF]"],
          [`Atrasadas (>${DIAS_ATRASO} dias)`, resumo.atrasadas, "text-[#B91C1C]"],
          ["Com problema aberto", resumo.problemas, "text-[#B91C1C]"],
        ].map(([label, n, color]) => (
          <div key={String(label)} className="border-t border-[#141413]/12 pt-3">
            <p className={`font-display text-3xl font-semibold ${color}`}>{n}</p>
            <p className="text-[11px] uppercase tracking-[0.12em] text-[#5C5B56]">
              {label}
            </p>
          </div>
        ))}
      </div>

      {error && (
        <p className="text-sm text-[#B91C1C]" role="alert">
          {error}
        </p>
      )}

      {loading ? (
        <p className="text-sm text-[#5C5B56] py-6">Carregando revisões...</p>
      ) : linhas.length === 0 ? (
        <p className="text-sm text-[#5C5B56] py-6">
          Cadastre clientes ativos para começar as revisões.
        </p>
      ) : (
        <ul className="divide-y divide-[#141413]/12 border-y border-[#141413]/12">
          {linhas.map(({ cliente, ultima, dias, atrasada, vencendo }) => {
            const site = sites[cliente.id];
            const resultado = resultados[cliente.id];
            const historico = revisoes.filter((r) => r.cliente_id === cliente.id);
            return (
              <li key={cliente.id} className="py-6 space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 rounded-full shrink-0 ${
                          !ultima
                            ? "bg-[#B8B6AE]"
                            : ultima.status === "com_problema"
                              ? "bg-[#B91C1C]"
                              : atrasada
                                ? "bg-[#D97706]"
                                : "bg-[#15803D]"
                        }`}
                      />
                      <span className="font-display text-base font-semibold text-[#141413] truncate">
                        {cliente.nome}
                      </span>
                      <span
                        className={`px-2 py-0.5 text-[10px] font-medium tracking-wide ${
                          STATUS_CLASS[ultima ? ultima.status : "nunca"]
                        }`}
                      >
                        {ultima ? STATUS_LABEL[ultima.status] : "Nunca revisado"}
                      </span>
                    </div>
                    <p className="pl-[18px] text-xs text-[#5C5B56]">
                      {ultima
                        ? atrasada
                          ? `Revisão atrasada: última há ${dias} dias`
                          : vencendo
                            ? `Revisar em breve · até ${formatDateBR(ultima.proxima_revisao)}`
                            : `Revisado há ${dias} ${dias === 1 ? "dia" : "dias"} · próxima em ${formatDateBR(ultima.proxima_revisao)}`
                        : "Faça a primeira revisão deste site"}
                    </p>
                    {ultima?.anotacao && (
                      <p className="pl-[18px] text-sm text-[#141413]/80">{ultima.anotacao}</p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      openForm === cliente.id ? setOpenForm(null) : abrirForm(cliente.id)
                    }
                    className="btn-primary-pill !py-2 !px-4 !text-xs shrink-0"
                  >
                    {openForm === cliente.id ? "Fechar" : "Revisar"}
                  </button>
                </div>

                {/* Barra de 30 dias: quanto do ciclo já passou */}
                <div className="pl-[18px]" aria-hidden="true">
                  <div className="h-[3px] w-full bg-[#141413]/8">
                    <div
                      className={`h-full transition-all ${
                        atrasada ? "bg-[#B91C1C]" : vencendo ? "bg-[#0047FF]" : "bg-[#15803D]"
                      }`}
                      style={{
                        width: `${
                          dias === null ? 100 : Math.min(100, Math.round((dias / DIAS_ATRASO) * 100))
                        }%`,
                      }}
                    />
                  </div>
                </div>

                <div className="pl-[18px] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium">
                  <button
                    type="button"
                    disabled={!site || checando === cliente.id}
                    onClick={() => checarAgora(cliente.id)}
                    className={btn}
                    title={site ? "Testa se o site está no ar" : "Adicione o endereço do site em “Mais”"}
                  >
                    {checando === cliente.id ? "Checando..." : "Checar se está no ar"}
                  </button>
                  {site && (
                    <a
                      href={site}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#0047FF] hover:underline"
                    >
                      <span>Abrir site</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setOpenMore(openMore === cliente.id ? null : cliente.id)}
                    className="text-[#5C5B56] hover:text-[#141413] transition-colors cursor-pointer"
                  >
                    {openMore === cliente.id ? "Menos" : "Mais"}
                  </button>
                  {ultima?.status === "com_problema" && (
                    <button
                      type="button"
                      onClick={() => marcarResolvido(ultima)}
                      className="text-[#0047FF] hover:underline cursor-pointer"
                    >
                      Marcar como resolvido
                    </button>
                  )}
                </div>

                {resultado && (
                  <p
                    className={`pl-[18px] text-xs ${
                      resultado.ok ? "text-[#15803D]" : "text-[#B91C1C]"
                    }`}
                    role="status"
                  >
                    {resultado.ok
                      ? `No ar (HTTP ${resultado.statusHttp}) em ${resultado.tempoMs} ms.`
                      : `Fora do ar ou com erro${
                          resultado.statusHttp ? ` (HTTP ${resultado.statusHttp})` : ""
                        }${resultado.erro ? `: ${resultado.erro}` : "."}`}
                  </p>
                )}

                {openMore === cliente.id && (
                  <div className="pl-[18px] space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        type="url"
                        inputMode="url"
                        placeholder="Endereço do site: https://..."
                        value={siteEdit[cliente.id] ?? site ?? ""}
                        onChange={(e) =>
                          setSiteEdit({ ...siteEdit, [cliente.id]: e.target.value })
                        }
                        className="flex-1 min-w-[200px] bg-transparent border-b border-[#141413]/25 py-1.5 text-xs text-[#141413] focus:border-[#0047FF] focus:outline-none"
                        aria-label={`Endereço do site de ${cliente.nome}`}
                      />
                      {siteEdit[cliente.id] !== undefined &&
                        siteEdit[cliente.id] !== (site ?? "") && (
                          <button
                            type="button"
                            onClick={() => salvarSite(cliente.id)}
                            className="text-xs font-medium text-[#0047FF] cursor-pointer"
                          >
                            Salvar
                          </button>
                        )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setOpenHist(openHist === cliente.id ? null : cliente.id)}
                      className="text-xs font-medium text-[#5C5B56] hover:text-[#141413] transition-colors cursor-pointer"
                    >
                      {openHist === cliente.id ? "Esconder histórico" : `Ver histórico (${historico.length})`}
                    </button>
                  </div>
                )}

                {openForm === cliente.id && (
                  <form
                    onSubmit={salvarRevisao}
                    className="ml-[18px] bg-white/60 p-5 space-y-5 shadow-[0_1px_0_rgba(20,20,19,0.06)]"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#0047FF]">
                      Nova revisão · {cliente.nome}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <label className="space-y-1.5 block">
                        <span className="text-[11px] uppercase tracking-[0.14em] text-[#5C5B56]">
                          Status
                        </span>
                        <select
                          value={status}
                          onChange={(e) => setStatus(e.target.value as StatusRevisao)}
                          className="w-full bg-transparent border-b border-[#141413]/25 py-2 text-sm focus:border-[#0047FF] focus:outline-none"
                        >
                          <option value="ok">Tudo certo</option>
                          <option value="com_problema">Com problema</option>
                          <option value="resolvido">Resolvido</option>
                        </select>
                      </label>
                      <label className="space-y-1.5 block">
                        <span className="text-[11px] uppercase tracking-[0.14em] text-[#5C5B56]">
                          Próxima revisão
                        </span>
                        <input
                          type="date"
                          required
                          value={proxima}
                          onChange={(e) => setProxima(e.target.value)}
                          className="w-full bg-transparent border-b border-[#141413]/25 py-2 text-sm focus:border-[#0047FF] focus:outline-none"
                        />
                      </label>
                    </div>

                    <label className="space-y-1.5 block">
                      <span className="text-[11px] uppercase tracking-[0.14em] text-[#5C5B56]">
                        Anotação curta ({anotacao.length}/{ANOTACAO_MAX})
                      </span>
                      <textarea
                        value={anotacao}
                        maxLength={ANOTACAO_MAX}
                        rows={2}
                        onChange={(e) => setAnotacao(e.target.value)}
                        placeholder="O que encontrou, o que corrigiu..."
                        className="w-full bg-transparent border-b border-[#141413]/25 py-2 text-sm focus:border-[#0047FF] focus:outline-none resize-none"
                      />
                    </label>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {[
                        ["Visual e técnico", CHECKLIST_AUTOMATICO],
                        ["Conferir com o olho", CHECKLIST_MANUAL],
                      ].map(([titulo, itens]) => (
                        <fieldset key={String(titulo)} className="space-y-2">
                          <legend className="text-[11px] uppercase tracking-[0.14em] text-[#5C5B56] mb-1">
                            {String(titulo)}
                          </legend>
                          {(itens as readonly { key: string; label: string }[]).map(
                            (item) => (
                              <label
                                key={item.key}
                                className="flex items-start gap-2 text-sm text-[#141413] cursor-pointer"
                              >
                                <input
                                  type="checkbox"
                                  checked={Boolean(checks[item.key])}
                                  onChange={(e) =>
                                    setChecks({ ...checks, [item.key]: e.target.checked })
                                  }
                                  className="mt-1"
                                />
                                <span>{item.label}</span>
                              </label>
                            )
                          )}
                        </fieldset>
                      ))}
                    </div>

                    <p className="text-[11px] text-[#5C5B56]">
                      Nos testes, nunca criar pedido ou agendamento de verdade: só dado
                      fictício, parando antes do pagamento.
                    </p>

                    {formError && (
                      <p className="text-xs text-[#B91C1C]" role="alert">
                        {formError}
                      </p>
                    )}

                    <div className="flex items-center gap-4">
                      <button
                        type="submit"
                        disabled={saving}
                        className="btn-primary-pill !py-2.5 !px-5 !text-xs disabled:opacity-60"
                      >
                        {saving ? "Salvando..." : "Salvar revisão"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setOpenForm(null)}
                        className="text-xs font-medium text-[#5C5B56] hover:text-[#141413] transition-colors cursor-pointer"
                      >
                        Cancelar
                      </button>
                    </div>
                  </form>
                )}

                {openMore === cliente.id && openHist === cliente.id && (
                  <ul className="ml-[18px] border-l border-[#141413]/12 pl-4 space-y-3">
                    {historico.length === 0 && (
                      <li className="text-xs text-[#5C5B56]">Sem revisões ainda.</li>
                    )}
                    {historico.map((r) => (
                      <li key={r.id} className="text-xs space-y-0.5">
                        <p className="font-mono text-[#5C5B56]">
                          {formatDateBR(r.data_revisao)} ·{" "}
                          <span className="font-medium">{STATUS_LABEL[r.status]}</span>
                        </p>
                        {r.anotacao && <p className="text-[#141413]">{r.anotacao}</p>}
                        <button
                          type="button"
                          onClick={() => excluirRevisao(r)}
                          className="text-[#5C5B56] hover:text-[#B91C1C] cursor-pointer"
                        >
                          Excluir
                        </button>
                      </li>
                    ))}
                  </ul>
                )}

              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
