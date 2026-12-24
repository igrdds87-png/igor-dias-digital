import { NextResponse } from "next/server";
import dns from "node:dns/promises";
import net from "node:net";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

const TIMEOUT_MS = 10_000;
const MAX_REDIRECTS = 3;

function isPrivateIp(ip: string): boolean {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split(".").map(Number);
    return (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      a >= 224
    );
  }
  const v6 = ip.toLowerCase();
  if (v6.startsWith("::ffff:")) return isPrivateIp(v6.slice(7));
  return (
    v6 === "::" ||
    v6 === "::1" ||
    v6.startsWith("fc") ||
    v6.startsWith("fd") ||
    v6.startsWith("fe8") ||
    v6.startsWith("fe9") ||
    v6.startsWith("fea") ||
    v6.startsWith("feb")
  );
}

async function assertPublicHost(url: URL): Promise<void> {
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("Só http e https são permitidos.");
  }
  const host = url.hostname.replace(/^\[|\]$/g, "");
  if (host === "localhost" || host.endsWith(".localhost") || host.endsWith(".internal")) {
    throw new Error("Endereço não permitido.");
  }
  if (net.isIP(host)) {
    if (isPrivateIp(host)) throw new Error("Endereço não permitido.");
    return;
  }
  const records = await dns.lookup(host, { all: true });
  if (records.length === 0 || records.some((r) => isPrivateIp(r.address))) {
    throw new Error("Endereço não permitido.");
  }
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  try {
    const body = (await request.json()) as { cliente_id?: string };
    const cliente_id = String(body.cliente_id ?? "").trim();
    if (!cliente_id) {
      return NextResponse.json({ error: "Cliente obrigatório." }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const { data: cliente } = await supabase
      .from("clientes_ativos")
      .select("site_url")
      .eq("id", cliente_id)
      .maybeSingle();

    if (!cliente?.site_url) {
      return NextResponse.json(
        { error: "Cadastre o endereço do site deste cliente primeiro." },
        { status: 400 }
      );
    }

    const started = Date.now();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

    try {
      let current = new URL(cliente.site_url);
      for (let i = 0; i <= MAX_REDIRECTS; i++) {
        await assertPublicHost(current);
        const res = await fetch(current, {
          method: "GET",
          redirect: "manual",
          signal: controller.signal,
          headers: { "user-agent": "IGRDDS-Revisao/1.0" },
        });
        const location = res.headers.get("location");
        if (res.status >= 300 && res.status < 400 && location) {
          if (i === MAX_REDIRECTS) {
            return NextResponse.json({
              ok: false,
              statusHttp: res.status,
              tempoMs: Date.now() - started,
              erro: "Redirecionamentos demais.",
            });
          }
          current = new URL(location, current);
          continue;
        }
        await res.body?.cancel();
        return NextResponse.json({
          ok: res.status >= 200 && res.status < 400,
          statusHttp: res.status,
          tempoMs: Date.now() - started,
        });
      }
      return NextResponse.json({ ok: false, tempoMs: Date.now() - started });
    } catch (err) {
      const aborted = err instanceof Error && err.name === "AbortError";
      return NextResponse.json({
        ok: false,
        tempoMs: Date.now() - started,
        erro: aborted
          ? "Sem resposta em 10 segundos."
          : err instanceof Error
            ? err.message
            : "Falha ao acessar o site.",
      });
    } finally {
      clearTimeout(timer);
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : "Erro ao checar site.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
