create table if not exists public.admin_login_attempts (
  id uuid primary key default gen_random_uuid(),
  ip text not null,
  attempted_at timestamptz not null default now()
);

create index if not exists idx_admin_login_attempts_ip_time
  on public.admin_login_attempts (ip, attempted_at desc);

alter table public.admin_login_attempts enable row level security;
grant usage on schema public to service_role;
grant all on table public.admin_login_attempts to service_role;
revoke all on table public.admin_login_attempts from anon, authenticated;
