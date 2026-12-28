-- Progresso do app SES-DF Fisioterapia. Uma linha por usuário.
-- Projeto Supabase exclusivo: estudos-ses-df-fisioterapia.
create table public.study_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null,
  schema_version integer not null default 1,
  client_updated_at bigint not null default 0,
  updated_at timestamptz not null default now()
);

alter table public.study_progress enable row level security;

revoke all on public.study_progress from anon, authenticated;
grant select, insert, update on public.study_progress to authenticated;

create policy "own progress select" on public.study_progress
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "own progress insert" on public.study_progress
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "own progress update" on public.study_progress
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create function public.touch_study_progress() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger study_progress_touch before update on public.study_progress
  for each row execute function public.touch_study_progress();
