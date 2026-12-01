-- 금솔 사이트: 팀 비밀번호 없이 누구나 보고 고칠 수 있게 바꾸기
create or replace function public.team_ok() returns boolean
language sql stable security definer set search_path = '' as $$
  select true;
$$;
