-- Progresso do app SES-DF Fisioterapia. Uma linha por usuário.
-- Fica no mesmo projeto Supabase do app do SARAH, em tabela separada,
-- porque study_progress também tem só uma linha por usuário.
create table if not exists public.study_progress_ses_df (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null,
  schema_version integer not null default 1,
  client_updated_at bigint not null default 0,
  updated_at timestamptz not null default now()
);

alter table public.study_progress_ses_df enable row level security;

revoke all on public.study_progress_ses_df from anon, authenticated;
grant select, insert, update on public.study_progress_ses_df to authenticated;

create policy "ses_df own progress select" on public.study_progress_ses_df
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "ses_df own progress insert" on public.study_progress_ses_df
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "ses_df own progress update" on public.study_progress_ses_df
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create function public.touch_study_progress_ses_df() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger study_progress_ses_df_touch before update on public.study_progress_ses_df
  for each row execute function public.touch_study_progress_ses_df();
