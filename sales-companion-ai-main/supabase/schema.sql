create table if not exists public.clients (
  id text primary key,
  name text not null,
  company text not null,
  email text not null,
  phone text not null,
  industry text not null,
  value numeric not null default 0,
  stage text not null check (
    stage in (
      'New Lead',
      'Contacted',
      'Qualified',
      'Demo Scheduled',
      'Proposal Sent',
      'Negotiation',
      'Won',
      'Lost'
    )
  ),
  owner text not null,
  priority text not null check (priority in ('High', 'Medium', 'Low')),
  source text not null,
  last_contact text not null,
  avatar_color text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists clients_set_updated_at on public.clients;

create trigger clients_set_updated_at
before update on public.clients
for each row
execute function public.set_updated_at();
