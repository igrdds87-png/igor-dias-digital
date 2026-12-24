import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import {
  ANOTACAO_MAX,
  STATUS_VALIDOS,
  isIsoDate,
  sanitizeChecklist,
  todayMacapaISO,
  addDaysISO,
  type StatusRevisao,
} from "@/lib/revisoes";

const COLS =
  "id, cliente_id, data_revisao, status, anotacao, proxima_revisao, checklist, created_at";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  try {
    const supabase = getSupabaseAdmin();
    const [rev, sites] = await Promise.all([
      supabase
        .from("revisoes_sites")
        .select(COLS)
        .order("data_revisao", { ascending: false })
        .order("created_at", { ascending: false }),
      supabase.from("clientes_ativos").select("id, site_url"),
    ]);

    if (rev.error) {
      return NextResponse.json({ error: rev.error.message }, { status: 500 });
    }
    if (sites.error) {
      return NextResponse.json({ error: sites.error.message }, { status: 500 });
    }

    return NextResponse.json({
      revisoes: rev.data ?? [],
      sites: sites.data ?? [],
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Erro ao carregar revisões.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      cliente_id?: string;
      status?: string;
      anotacao?: string;
      proxima_revisao?: string;
      data_revisao?: string;
      checklist?: unknown;
    };

    const cliente_id = String(body.cliente_id ?? "").trim();
    const status = body.status as StatusRevisao;
    const anotacao = String(body.anotacao ?? "").trim();
    const data_revisao = body.data_revisao ?? todayMacapaISO();
    const proxima_revisao =
      body.proxima_revisao ?? addDaysISO(data_revisao, 30);

    if (!cliente_id) {
      return NextResponse.json({ error: "Cliente obrigatório." }, { status: 400 });
    }
    if (!STATUS_VALIDOS.includes(status)) {
      return NextResponse.json({ error: "Status inválido." }, { status: 400 });
    }
    if (anotacao.length > ANOTACAO_MAX) {
      return NextResponse.json(
        { error: `A anotação pode ter no máximo ${ANOTACAO_MAX} caracteres.` },
        { status: 400 }
      );
    }
    if (!isIsoDate(data_revisao) || !isIsoDate(proxima_revisao)) {
      return NextResponse.json({ error: "Data inválida." }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const { data: cliente } = await supabase
      .from("clientes_ativos")
      .select("id")
      .eq("id", cliente_id)
      .maybeSingle();
    if (!cliente) {
      return NextResponse.json({ error: "Cliente não encontrado." }, { status: 404 });
    }

    const { data, error } = await supabase
      .from("revisoes_sites")
      .insert({
        cliente_id,
        data_revisao,
        status,
        anotacao: anotacao || null,
        proxima_revisao,
        checklist: sanitizeChecklist(body.checklist),
      })
      .select(COLS)
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ revisao: data }, { status: 201 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Erro ao registrar revisão.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
