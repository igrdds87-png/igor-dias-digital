create table if not exists clientes_ativos (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  whatsapp text not null,
  data_fatura date not null,
  valor numeric(10,2) not null,
  created_at timestamptz not null default now()
);

insert into clientes_ativos (nome, whatsapp, data_fatura, valor)
select 'Rafael Reis', '96991062431', '2027-01-09', 50.00
where not exists (select 1 from clientes_ativos where whatsapp = '96991062431');
