import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_MAX_AGE,
  ADMIN_COOKIE_NAME,
  createSessionToken,
  getSessionSecret,
  isAdminAuthenticated,
  verifyPassword,
} from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

const MAX_FAILED_ATTEMPTS = 5;
const WINDOW_MINUTES = 15;

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "unknown";
}

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json({ authenticated });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { password?: string };
    const password = typeof body.password === "string" ? body.password : "";

    if (!process.env.ADMIN_PASSWORD?.trim()) {
      return NextResponse.json(
        { error: "ADMIN_PASSWORD não configurada no servidor." },
        { status: 500 }
      );
    }

    const sessionSecret = getSessionSecret();
    if (!sessionSecret) {
      return NextResponse.json(
        { error: "ADMIN_SESSION_SECRET não configurada no servidor." },
        { status: 500 }
      );
    }

    const ip = getClientIp(request);
    const windowStart = new Date(
      Date.now() - WINDOW_MINUTES * 60 * 1000
    ).toISOString();

    const supabase = getSupabaseAdmin();

    const { count, error: countError } = await supabase
      .from("admin_login_attempts")
      .select("id", { count: "exact", head: true })
      .eq("ip", ip)
      .gte("attempted_at", windowStart);

    if (countError) {
      return NextResponse.json(
        { error: "Erro ao verificar limite de tentativas." },
        { status: 500 }
      );
    }

    if ((count ?? 0) >= MAX_FAILED_ATTEMPTS) {
      return NextResponse.json(
        {
          error:
            "Muitas tentativas de login. Aguarde 15 minutos e tente novamente.",
        },
        { status: 429 }
      );
    }

    if (!verifyPassword(password)) {
      await supabase.from("admin_login_attempts").insert({ ip });
      return NextResponse.json(
        { error: "Senha incorreta." },
        { status: 401 }
      );
    }

    // Limpa tentativas antigas desse IP após login bem-sucedido
    await supabase.from("admin_login_attempts").delete().eq("ip", ip);

    const token = createSessionToken(sessionSecret);
    const response = NextResponse.json({ authenticated: true });

    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: ADMIN_COOKIE_MAX_AGE,
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "Requisição inválida." },
      { status: 400 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ authenticated: false });
  response.cookies.set(ADMIN_COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return response;
}
