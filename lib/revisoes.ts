export type StatusRevisao = "ok" | "com_problema" | "resolvido";

export interface Revisao {
  id: string;
  cliente_id: string;
  data_revisao: string;
  status: StatusRevisao;
  anotacao: string | null;
  proxima_revisao: string;
  checklist: Record<string, boolean>;
  created_at: string;
}

export const STATUS_VALIDOS: StatusRevisao[] = ["ok", "com_problema", "resolvido"];

export const CHECKLIST_AUTOMATICO = [
  { key: "abre", label: "Site abre sem erro" },
  { key: "links", label: "Sem link quebrado" },
  { key: "imagens", label: "Sem imagem faltando" },
  { key: "erro_tela", label: "Sem erro visível na tela" },
  { key: "celular", label: "Funciona bem no celular" },
] as const;

export const CHECKLIST_MANUAL = [
  { key: "whatsapp", label: "Botões de WhatsApp abrem a conversa certa" },
  {
    key: "fluxo",
    label: "Formulário, agendamento ou pedido funciona (só com dados fictícios)",
  },
  { key: "textos", label: "Textos, preços e contatos estão atualizados" },
  { key: "dominio", label: "Domínio e hospedagem sem aviso de vencimento" },
] as const;

export const CHECKLIST_KEYS: string[] = [
  ...CHECKLIST_AUTOMATICO,
  ...CHECKLIST_MANUAL,
].map((i) => i.key);

export const ANOTACAO_MAX = 500;
export const DIAS_ATRASO = 30;

const ISO_RE = /^\d{4}-\d{2}-\d{2}$/;

export function isIsoDate(value: unknown): value is string {
  if (typeof value !== "string" || !ISO_RE.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

export function daysBetween(fromIso: string, toIso: string): number {
  const [y1, m1, d1] = fromIso.split("-").map(Number);
  const [y2, m2, d2] = toIso.split("-").map(Number);
  const a = Date.UTC(y1, m1 - 1, d1);
  const b = Date.UTC(y2, m2 - 1, d2);
  return Math.round((b - a) / 86_400_000);
}

export function addDaysISO(iso: string, days: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

/** Data de hoje (AAAA-MM-DD) no fuso de Macapá. */
export function todayMacapaISO(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Belem",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function sanitizeChecklist(input: unknown): Record<string, boolean> {
  const out: Record<string, boolean> = {};
  if (input && typeof input === "object") {
    for (const key of CHECKLIST_KEYS) {
      out[key] = Boolean((input as Record<string, unknown>)[key]);
    }
  }
  return out;
}
