-- Prompts de site gerados (histórico por lead/cliente).
create table public.site_prompts (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users on delete cascade,
  lead_id uuid references public.leads on delete set null,
  client_id uuid references public.clients on delete set null,
  business_name text not null,
  direction text not null,
  input jsonb not null,
  prompt text not null,
  created_at timestamptz not null default now()
);
create index site_prompts_owner_created_idx on public.site_prompts (owner_id, created_at desc);
create index site_prompts_lead_idx on public.site_prompts (lead_id);
create index site_prompts_client_idx on public.site_prompts (client_id);
alter table public.site_prompts enable row level security;
create policy "owner_all" on public.site_prompts for all to authenticated
  using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
