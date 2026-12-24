-- Revisão mensal dos sites dos clientes (painel /admin).
-- Rodar no SQL Editor do Supabase, uma vez. Não altera dados existentes.

alter table clientes_ativos add column if not exists site_url text;

create table if not exists revisoes_sites (
  id uuid primary key default gen_random_uuid(),
  cliente_id uuid not null references clientes_ativos(id) on delete cascade,
  data_revisao date not null default current_date,
  status text not null check (status in ('ok', 'com_problema', 'resolvido')),
  anotacao text check (anotacao is null or char_length(anotacao) <= 500),
  proxima_revisao date not null,
  checklist jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists revisoes_sites_cliente_data_idx
  on revisoes_sites (cliente_id, data_revisao desc, created_at desc);

-- Acesso só pelo servidor (service role). Sem policies públicas.
alter table revisoes_sites enable row level security;
alter table clientes_ativos enable row level security;
