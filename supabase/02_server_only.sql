-- Functions only the Edge Functions (service role) may call.
grant execute on function public.portal_check(text, text) to service_role;

-- Counts one use and says if it is still under the cap, in one step (no double counting under load).
create or replace function public.bump_counter(p_key text, p_cap integer) returns boolean
language plpgsql security definer set search_path = public as $$
declare n integer;
begin
  insert into public.app_private (key, value) values (p_key, jsonb_build_object('n', 1))
  on conflict (key) do update set value = jsonb_build_object('n', coalesce((public.app_private.value ->> 'n')::int, 0) + 1), updated_at = now()
  returning (value ->> 'n')::int into n;
  delete from public.app_private where key like 'ai:%' and updated_at < now() - interval '10 days';
  return n <= p_cap;
end $$;
revoke all on function public.bump_counter(text, integer) from public, anon, authenticated;
grant execute on function public.bump_counter(text, integer) to service_role;
