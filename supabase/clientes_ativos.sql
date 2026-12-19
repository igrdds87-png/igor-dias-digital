create table if not exists clientes_ativos (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  whatsapp text not null,
  data_fatura date not null,
  valor numeric(10,2) not null,
  created_at timestamptz not null default now()
);
