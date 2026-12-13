import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export interface ClienteAtivo {
  id: string;
  nome: string;
  whatsapp: string;
  data_fatura: string;
  valor: number;
  created_at: string;
}

export function getSupabaseAdmin(): SupabaseClient {
  const url = process.env.SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!url || !serviceKey) {
    throw new Error(
      "SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY não configurados no servidor."
    );
  }

  return createClient(url, serviceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
