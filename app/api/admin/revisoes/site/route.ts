import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export async function PATCH(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      cliente_id?: string;
      site_url?: string;
    };
    const cliente_id = String(body.cliente_id ?? "").trim();
    const raw = String(body.site_url ?? "").trim();

    if (!cliente_id) {
      return NextResponse.json({ error: "Cliente obrigatório." }, { status: 400 });
    }

    let site_url: string | null = null;
    if (raw) {
      let parsed: URL;
      try {
        parsed = new URL(raw);
      } catch {
        return NextResponse.json({ error: "URL inválida." }, { status: 400 });
      }
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
        return NextResponse.json(
          { error: "A URL deve começar com http:// ou https://" },
          { status: 400 }
        );
      }
      site_url = parsed.toString();
    }

    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("clientes_ativos")
      .update({ site_url })
      .eq("id", cliente_id)
      .select("id, site_url")
      .single();

    if (error || !data) {
      return NextResponse.json(
        { error: error?.message || "Cliente não encontrado." },
        { status: error ? 500 : 404 }
      );
    }
    return NextResponse.json({ site: data });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Erro ao salvar site.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
