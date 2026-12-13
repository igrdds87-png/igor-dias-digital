import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

function addOneMonth(isoDate: string): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  const targetMonth = m; // 0-indexed next month (since m is 1..12)
  const next = new Date(Date.UTC(y, targetMonth, 1));
  const lastDayOfNextMonth = new Date(
    Date.UTC(next.getUTCFullYear(), next.getUTCMonth() + 1, 0)
  ).getUTCDate();
  const safeDay = Math.min(d, lastDayOfNextMonth);
  const year = next.getUTCFullYear();
  const month = String(next.getUTCMonth() + 1).padStart(2, "0");
  const day = String(safeDay).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = (await request.json()) as {
      avancarMes?: boolean;
      nome?: string;
      whatsapp?: string;
      data_fatura?: string;
      valor?: number | string;
    };

    const supabase = getSupabaseAdmin();

    if (body.avancarMes) {
      const { data: current, error: fetchError } = await supabase
        .from("clientes_ativos")
        .select("data_fatura")
        .eq("id", id)
        .single();

      if (fetchError || !current) {
        return NextResponse.json(
          { error: "Cliente não encontrado." },
          { status: 404 }
        );
      }

      const novaData = addOneMonth(current.data_fatura);
      const { data, error } = await supabase
        .from("clientes_ativos")
        .update({ data_fatura: novaData })
        .eq("id", id)
        .select("id, nome, whatsapp, data_fatura, valor, created_at")
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }

      return NextResponse.json({ cliente: data });
    }

    const nome = String(body.nome ?? "").trim();
    const whatsapp = String(body.whatsapp ?? "").replace(/\D/g, "");
    const data_fatura = String(body.data_fatura ?? "").trim();
    const valor = Number(String(body.valor ?? "").replace(",", "."));

    if (!nome || !whatsapp || !data_fatura || Number.isNaN(valor) || valor < 0) {
      return NextResponse.json(
        { error: "Preencha nome, WhatsApp, data da fatura e valor válidos." },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from("clientes_ativos")
      .update({ nome, whatsapp, data_fatura, valor })
      .eq("id", id)
      .select("id, nome, whatsapp, data_fatura, valor, created_at")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ cliente: data });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Erro ao atualizar cliente.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const supabase = getSupabaseAdmin();
    const { error } = await supabase
      .from("clientes_ativos")
      .delete()
      .eq("id", id);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Erro ao excluir cliente.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
