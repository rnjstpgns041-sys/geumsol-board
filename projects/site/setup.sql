-- 금솔 순위판 웹사이트: 데이터 칸 만들기 (SQL Editor에 통째로 붙여 넣고 Run)
create schema if not exists private;
create table if not exists private.team (id int primary key default 1, key_hash text not null);
insert into private.team (id, key_hash) values (1, '<팀 비밀번호의 sha256 값>')
  on conflict (id) do update set key_hash = excluded.key_hash;
revoke all on schema private from anon, authenticated;

create or replace function public.team_ok() returns boolean
language sql stable security definer set search_path = '' as $$
  select coalesce(
    (select key_hash from private.team where id = 1)
      = (current_setting('request.headers', true)::json ->> 'x-team-key'),
    false);
$$;
grant execute on function public.team_ok() to anon, authenticated;

create table if not exists public.docs (
  coll text not null,
  id text not null,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (coll, id)
);
create index if not exists docs_updated on public.docs (updated_at);
alter table public.docs enable row level security;
drop policy if exists team_read on public.docs;
drop policy if exists team_write on public.docs;
create policy team_read on public.docs for select to anon, authenticated using (public.team_ok());
create policy team_write on public.docs for all to anon, authenticated using (public.team_ok()) with check (public.team_ok());
grant select, insert, update, delete on public.docs to anon, authenticated;

create or replace function public.docs_touch() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;
drop trigger if exists docs_touch on public.docs;
create trigger docs_touch before update on public.docs for each row execute function public.docs_touch();

-- 사진·캡처 보관함 (보기는 공개, 올리기는 팀 비밀번호)
insert into storage.buckets (id, name, public) values ('files', 'files', true)
  on conflict (id) do update set public = true;
drop policy if exists team_upload on storage.objects;
drop policy if exists team_update on storage.objects;
drop policy if exists team_delete on storage.objects;
create policy team_upload on storage.objects for insert to anon, authenticated with check (bucket_id = 'files' and public.team_ok());
create policy team_update on storage.objects for update to anon, authenticated using (bucket_id = 'files' and public.team_ok());
create policy team_delete on storage.objects for delete to anon, authenticated using (bucket_id = 'files' and public.team_ok());

select 'OK' as result;
