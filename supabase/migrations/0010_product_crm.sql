-- Segundo produto: CRM para academias. Leads, buscas e modelos de mensagem passam a ter produto.
alter table public.leads add column product text not null default 'site' check (product in ('site', 'crm'));
create index leads_owner_product_idx on public.leads (owner_id, product);
alter table public.apify_runs add column product text not null default 'site' check (product in ('site', 'crm'));
alter table public.message_templates add column product text not null default 'site' check (product in ('site', 'crm'));
