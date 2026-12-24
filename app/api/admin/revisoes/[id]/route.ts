import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import {
  ANOTACAO_MAX,
  STATUS_VALIDOS,
  isIsoDate,
  type StatusRevisao,
} from "@/lib/revisoes";

const COLS =
  "id, cliente_id, data_revisao, status, anotacao, proxima_revisao, checklist, created_at";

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
      status?: string;
      anotacao?: string;
      proxima_revisao?: string;
    };

    const update: Record<string, unknown> = {};

    if (body.status !== undefined) {
      if (!STATUS_VALIDOS.includes(body.status as StatusRevisao)) {
        return NextResponse.json({ error: "Status inválido." }, { status: 400 });
      }
      update.status = body.status;
    }
    if (body.anotacao !== undefined) {
      const anotacao = String(body.anotacao).trim();
      if (anotacao.length > ANOTACAO_MAX) {
        return NextResponse.json(
          { error: `A anotação pode ter no máximo ${ANOTACAO_MAX} caracteres.` },
          { status: 400 }
        );
      }
      update.anotacao = anotacao || null;
    }
    if (body.proxima_revisao !== undefined) {
      if (!isIsoDate(body.proxima_revisao)) {
        return NextResponse.json({ error: "Data inválida." }, { status: 400 });
      }
      update.proxima_revisao = body.proxima_revisao;
    }

    if (Object.keys(update).length === 0) {
      return NextResponse.json({ error: "Nada para atualizar." }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("revisoes_sites")
      .update(update)
      .eq("id", id)
      .select(COLS)
      .single();

    if (error || !data) {
      return NextResponse.json(
        { error: error?.message || "Revisão não encontrada." },
        { status: error ? 500 : 404 }
      );
    }
    return NextResponse.json({ revisao: data });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Erro ao atualizar revisão.";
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
    const { error } = await supabase.from("revisoes_sites").delete().eq("id", id);
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Erro ao excluir revisão.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
