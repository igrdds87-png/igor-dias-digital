import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("clientes_ativos")
      .select("id, nome, whatsapp, data_fatura, valor, created_at")
      .order("nome", { ascending: true });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({
      clientes: data ?? [],
      pixKey: process.env.ADMIN_PIX_KEY?.trim() || "",
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Erro ao carregar clientes.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      nome?: string;
      whatsapp?: string;
      data_fatura?: string;
      valor?: number | string;
    };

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

    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("clientes_ativos")
      .insert({ nome, whatsapp, data_fatura, valor })
      .select("id, nome, whatsapp, data_fatura, valor, created_at")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ cliente: data }, { status: 201 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Erro ao cadastrar cliente.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
