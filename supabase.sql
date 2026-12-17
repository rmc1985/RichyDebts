-- Pega esto en Supabase: SQL Editor > New query > Run

create table if not exists public.medeben (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  data       jsonb       not null default '[]',
  version    bigint      not null default 1,
  updated_at timestamptz not null default now()
);

alter table public.medeben enable row level security;

-- Cada usuario solo ve y modifica su propia fila
create policy "ver lo mio"    on public.medeben for select to authenticated using ((select auth.uid()) = user_id);
create policy "crear lo mio"  on public.medeben for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "editar lo mio" on public.medeben for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

grant select, insert, update on public.medeben to authenticated;
