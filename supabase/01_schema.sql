-- Little Farm Childcare: database for the real (non demo) mode.
-- Roles: owner (everything) and teacher (daily work, never money). Parents never read tables:
-- they go through portal_* functions that check the family link and PIN on the server.
-- Every table has row level security on. Only the functions below can write.

create extension if not exists pgcrypto schema extensions;

-- ---------- staff ----------
create table public.staff_members (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  name text not null default '',
  role text not null check (role in ('owner', 'teacher')),
  created_at timestamptz not null default now()
);
create table public.staff_invites (
  email text primary key check (email = lower(email)),
  role text not null check (role in ('owner', 'teacher')),
  name text not null default '',
  invited_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);
alter table public.staff_members enable row level security;
alter table public.staff_invites enable row level security;

create or replace function public.my_role() returns text
language sql stable security definer set search_path = public as
$$ select role from public.staff_members where user_id = auth.uid() $$;
create or replace function public.is_staff() returns boolean
language sql stable security definer set search_path = public as
$$ select exists (select 1 from public.staff_members where user_id = auth.uid()) $$;
create or replace function public.is_owner() returns boolean
language sql stable security definer set search_path = public as
$$ select exists (select 1 from public.staff_members where user_id = auth.uid() and role = 'owner') $$;

create policy staff_read on public.staff_members for select using (public.is_staff());
create policy invites_read on public.staff_invites for select using (public.is_owner());

-- The owner claims the center once with a one-time setup code (created at install, deleted after use).
-- Without the code nobody can make themselves owner, even if they find the admin page first.
create or replace function public.claim_owner(p_name text, p_code text) returns text
language plpgsql security definer set search_path = public, extensions as $$
declare v_email text; v_hash text;
begin
  if auth.uid() is null then raise exception 'login required'; end if;
  perform pg_advisory_xact_lock(4242);
  if exists (select 1 from public.staff_members where role = 'owner') then return public.my_role(); end if;
  select value ->> 'hash' into v_hash from public.app_private where key = 'setup_code';
  if v_hash is null or v_hash <> public.sha256_hex(coalesce(p_code, '')) then return 'bad_code'; end if;
  select email into v_email from auth.users where id = auth.uid();
  insert into public.staff_members (user_id, email, name, role) values (auth.uid(), lower(coalesce(v_email, '')), left(coalesce(p_name, ''), 80), 'owner');
  delete from public.app_private where key = 'setup_code';
  return 'owner';
end $$;

-- An invited person signs up with the invited email, then calls this to join.
create or replace function public.join_center() returns text
language plpgsql security definer set search_path = public as $$
declare v_email text; v_inv public.staff_invites;
begin
  if auth.uid() is null then raise exception 'login required'; end if;
  if public.is_staff() then return public.my_role(); end if;
  select lower(email) into v_email from auth.users where id = auth.uid();
  select * into v_inv from public.staff_invites where email = v_email;
  if not found then return null; end if;
  insert into public.staff_members (user_id, email, name, role) values (auth.uid(), v_email, v_inv.name, v_inv.role);
  delete from public.staff_invites where email = v_email;
  return v_inv.role;
end $$;

create or replace function public.invite_staff(p_email text, p_name text, p_role text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_owner() then raise exception 'owner only'; end if;
  if p_role not in ('owner', 'teacher') then raise exception 'bad role'; end if;
  if p_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'bad email'; end if;
  insert into public.staff_invites (email, role, name, invited_by) values (lower(trim(p_email)), p_role, left(coalesce(p_name, ''), 80), auth.uid())
  on conflict (email) do update set role = excluded.role, name = excluded.name;
end $$;

create or replace function public.remove_staff(p_user uuid, p_email text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_owner() then raise exception 'owner only'; end if;
  if p_user = auth.uid() then raise exception 'cannot remove yourself'; end if;
  if p_user is not null then delete from public.staff_members where user_id = p_user; end if;
  if p_email is not null then delete from public.staff_invites where email = lower(p_email); end if;
end $$;

-- ---------- center data ----------
-- 'ops' = daily work (kids, attendance, notes, menu...). 'money' = ledger, expenses, pay rates.
create table public.sections (
  key text primary key check (key in ('ops', 'money')),
  data jsonb not null default '{}'::jsonb,
  version integer not null default 0,
  updated_at timestamptz not null default now(),
  updated_by uuid
);
alter table public.sections enable row level security;
create policy sections_read on public.sections for select
  using ((key = 'ops' and public.is_staff()) or (key = 'money' and public.is_owner()));
insert into public.sections (key) values ('ops'), ('money');

-- Save only if nobody saved in between (expected version). Returns the new version, or -1 on conflict.
create or replace function public.save_section(p_key text, p_data jsonb, p_version integer) returns integer
language plpgsql security definer set search_path = public as $$
declare v integer;
begin
  if p_key = 'ops' and not public.is_staff() then raise exception 'staff only'; end if;
  if p_key = 'money' and not public.is_owner() then raise exception 'owner only'; end if;
  if p_key not in ('ops', 'money') then raise exception 'bad key'; end if;
  if octet_length(p_data::text) > 15000000 then raise exception 'too big'; end if;
  update public.sections set data = p_data, version = version + 1, updated_at = now(), updated_by = auth.uid()
   where key = p_key and version = p_version returning version into v;
  return coalesce(v, -1);
end $$;

create or replace function public.section_versions() returns jsonb
language sql stable security definer set search_path = public as $$
  select case when public.is_staff() then
    (select jsonb_object_agg(key, version) from public.sections where key = 'ops' or public.is_owner()) end
$$;

-- ---------- parent portal ----------
create table public.family_views (
  family_id text primary key,
  token_hash text unique not null,
  pin_hash text not null,
  view_ops jsonb not null default '{}'::jsonb,
  view_money jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
create table public.portal_attempts (
  token_hash text primary key,
  fails integer not null default 0,
  locked_until timestamptz
);
create table public.family_inbox (
  id bigserial primary key,
  family_id text not null,
  kind text not null,
  payload jsonb not null,
  created_at timestamptz not null default now(),
  processed_at timestamptz,
  processed_by uuid
);
create index family_inbox_open on public.family_inbox (created_at) where processed_at is null;
create index family_inbox_fam on public.family_inbox (family_id, created_at);
alter table public.family_views enable row level security;
alter table public.portal_attempts enable row level security;
alter table public.family_inbox enable row level security;
create policy inbox_read on public.family_inbox for select using (public.is_staff());

create or replace function public.sha256_hex(t text) returns text
language sql immutable set search_path = public, extensions as
$$ select encode(extensions.digest(convert_to(t, 'UTF8'), 'sha256'), 'hex') $$;

-- Staff publish what each family can see. Teachers publish the daily part, the owner the money part.
create or replace function public.publish_family(p_family text, p_token text, p_pin text, p_ops jsonb, p_money jsonb) returns void
language plpgsql security definer set search_path = public, extensions as $$
declare v_th text := public.sha256_hex(p_token);
begin
  if not public.is_staff() then raise exception 'staff only'; end if;
  if p_money is not null and not public.is_owner() then raise exception 'owner only'; end if;
  if length(coalesce(p_token, '')) < 16 then raise exception 'weak token'; end if;
  if coalesce(p_pin, '') !~ '^[0-9]{4,6}$' then raise exception 'bad pin'; end if;
  if octet_length(coalesce(p_ops, '{}')::text) + octet_length(coalesce(p_money, '{}')::text) > 3000000 then raise exception 'too big'; end if;
  delete from public.family_views where family_id <> p_family and token_hash = v_th;
  insert into public.family_views (family_id, token_hash, pin_hash, view_ops, view_money)
  values (p_family, v_th, extensions.crypt(p_pin, extensions.gen_salt('bf', 8)), coalesce(p_ops, '{}'), coalesce(p_money, '{}'))
  on conflict (family_id) do update set
    token_hash = excluded.token_hash,
    pin_hash = case when extensions.crypt(p_pin, public.family_views.pin_hash) = public.family_views.pin_hash
                    then public.family_views.pin_hash else excluded.pin_hash end,
    view_ops = case when p_ops is null then public.family_views.view_ops else excluded.view_ops end,
    view_money = case when p_money is null then public.family_views.view_money else excluded.view_money end,
    updated_at = now();
end $$;

create or replace function public.unpublish_family(p_family text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_owner() then raise exception 'owner only'; end if;
  delete from public.family_views where family_id = p_family;
end $$;

-- Checks link + PIN, counts failures (5 wrong = locked 15 minutes). Returns family_id or null.
create or replace function public.portal_check(p_token text, p_pin text, out family_id text, out err text, out tries_left integer)
language plpgsql security definer set search_path = public, extensions as $$
declare v_th text := public.sha256_hex(coalesce(p_token, '')); v_att public.portal_attempts; v_fv public.family_views;
begin
  select * into v_att from public.portal_attempts a where a.token_hash = v_th for update;
  if v_att.locked_until is not null and v_att.locked_until > now() then err := 'locked'; tries_left := 0; return; end if;
  select * into v_fv from public.family_views f where f.token_hash = v_th;
  if not found then err := 'link'; return; end if;
  if coalesce(p_pin, '') <> '' and extensions.crypt(p_pin, v_fv.pin_hash) = v_fv.pin_hash then
    delete from public.portal_attempts a where a.token_hash = v_th;
    family_id := v_fv.family_id; return;
  end if;
  insert into public.portal_attempts (token_hash, fails) values (v_th, 1)
  on conflict (token_hash) do update set fails = case when public.portal_attempts.locked_until is not null then 1 else public.portal_attempts.fails + 1 end, locked_until = null
  returning * into v_att;
  if v_att.fails >= 5 then
    update public.portal_attempts a set locked_until = now() + interval '15 minutes' where a.token_hash = v_th;
    err := 'locked'; tries_left := 0; return;
  end if;
  err := 'pin'; tries_left := 5 - v_att.fails;
end $$;
revoke all on function public.portal_check(text, text) from public, anon, authenticated;

create or replace function public.portal_open(p_token text, p_pin text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare c record; v public.family_views;
begin
  select * into c from public.portal_check(p_token, p_pin);
  if c.family_id is null then return jsonb_build_object('error', c.err, 'left', c.tries_left); end if;
  select * into v from public.family_views where family_id = c.family_id;
  return jsonb_build_object('family', c.family_id, 'ops', v.view_ops, 'money', v.view_money, 'updated', v.updated_at,
    'pending', (select coalesce(jsonb_agg(jsonb_build_object('id', i.id, 'kind', i.kind, 'payload', i.payload, 'at', i.created_at) order by i.id), '[]'::jsonb)
                from public.family_inbox i where i.family_id = c.family_id and i.processed_at is null));
end $$;

-- What parents can send. Staff review and apply each item.
create or replace function public.portal_post(p_token text, p_pin text, p_kind text, p_payload jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare c record; n integer; v_id bigint;
begin
  if p_kind not in ('message', 'notice', 'people', 'sign', 'read', 'med_request', 'agreement', 'lang') then raise exception 'bad kind'; end if;
  if octet_length(coalesce(p_payload, 'null')::text) > 400000 then raise exception 'too big'; end if;
  select * into c from public.portal_check(p_token, p_pin);
  if c.family_id is null then return jsonb_build_object('error', c.err, 'left', c.tries_left); end if;
  select count(*) into n from public.family_inbox where family_id = c.family_id and created_at > now() - interval '1 hour';
  if n >= 60 then return jsonb_build_object('error', 'rate'); end if;
  insert into public.family_inbox (family_id, kind, payload) values (c.family_id, p_kind, p_payload) returning id into v_id;
  return jsonb_build_object('ok', true, 'id', v_id);
end $$;

create or replace function public.inbox_done(p_ids bigint[]) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_staff() then raise exception 'staff only'; end if;
  update public.family_inbox set processed_at = now(), processed_by = auth.uid() where id = any(p_ids) and processed_at is null;
  delete from public.family_inbox where processed_at < now() - interval '90 days';
end $$;

-- ---------- push notifications ----------
create table public.push_subs (
  endpoint text primary key,
  p256dh text not null,
  auth text not null,
  family_id text,
  user_id uuid references auth.users(id) on delete cascade,
  lang text not null default 'es',
  created_at timestamptz not null default now(),
  check ((family_id is null) <> (user_id is null))
);
alter table public.push_subs enable row level security;

create or replace function public.portal_push(p_token text, p_pin text, p_endpoint text, p_p256dh text, p_auth text, p_lang text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare c record;
begin
  if p_endpoint !~ '^https://' or length(p_endpoint) > 800 then raise exception 'bad endpoint'; end if;
  select * into c from public.portal_check(p_token, p_pin);
  if c.family_id is null then return jsonb_build_object('error', c.err, 'left', c.tries_left); end if;
  if (select count(*) from public.push_subs where family_id = c.family_id) >= 10 then
    delete from public.push_subs where endpoint = (select endpoint from public.push_subs where family_id = c.family_id order by created_at limit 1);
  end if;
  insert into public.push_subs (endpoint, p256dh, auth, family_id, lang) values (p_endpoint, left(p_p256dh, 200), left(p_auth, 100), c.family_id, case when p_lang = 'en' then 'en' else 'es' end)
  on conflict (endpoint) do update set family_id = excluded.family_id, user_id = null, p256dh = excluded.p256dh, auth = excluded.auth, lang = excluded.lang;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.staff_push(p_endpoint text, p_p256dh text, p_auth text, p_lang text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_staff() then raise exception 'staff only'; end if;
  if p_endpoint !~ '^https://' or length(p_endpoint) > 800 then raise exception 'bad endpoint'; end if;
  insert into public.push_subs (endpoint, p256dh, auth, user_id, lang) values (p_endpoint, left(p_p256dh, 200), left(p_auth, 100), auth.uid(), case when p_lang = 'en' then 'en' else 'es' end)
  on conflict (endpoint) do update set user_id = excluded.user_id, family_id = null, p256dh = excluded.p256dh, auth = excluded.auth, lang = excluded.lang;
end $$;

-- Keys and counters only the Edge Functions (service role) can touch.
create table public.app_private (key text primary key, value jsonb not null, updated_at timestamptz not null default now());
alter table public.app_private enable row level security;

-- ---------- online enrollment ----------
create table public.public_info (id integer primary key check (id = 1), data jsonb not null default '{}'::jsonb, updated_at timestamptz not null default now());
alter table public.public_info enable row level security;
create policy public_info_read on public.public_info for select using (true);
insert into public.public_info (id, data) values (1, '{"enrollOpen": false}');

create or replace function public.set_public_info(p_data jsonb) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_owner() then raise exception 'owner only'; end if;
  if octet_length(p_data::text) > 60000 then raise exception 'too big'; end if;
  update public.public_info set data = p_data, updated_at = now() where id = 1;
end $$;

create table public.applications (
  id uuid primary key default extensions.gen_random_uuid(),
  created_at timestamptz not null default now(),
  status text not null default 'new' check (status in ('new', 'review', 'accepted', 'declined', 'archived')),
  payload jsonb not null,
  ip text,
  note text not null default ''
);
create index applications_ip on public.applications (ip, created_at);
alter table public.applications enable row level security;
create policy applications_read on public.applications for select using (public.is_owner());

create or replace function public.submit_application(p_payload jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare v_ip text; n integer; v_id uuid;
begin
  if not coalesce((select (data ->> 'enrollOpen')::boolean from public.public_info where id = 1), false) then return jsonb_build_object('error', 'closed'); end if;
  if octet_length(p_payload::text) > 900000 then return jsonb_build_object('error', 'too_big'); end if;
  if coalesce(p_payload ->> 'signature', '') = '' or coalesce(p_payload #>> '{child,first}', '') = '' then return jsonb_build_object('error', 'incomplete'); end if;
  v_ip := coalesce(nullif(current_setting('request.headers', true), '')::json ->> 'cf-connecting-ip',
                   split_part(nullif(current_setting('request.headers', true), '')::json ->> 'x-forwarded-for', ',', 1), 'unknown');
  perform pg_advisory_xact_lock(4343);
  select count(*) into n from public.applications where ip = v_ip and created_at > now() - interval '1 hour';
  if n >= 3 then return jsonb_build_object('error', 'rate'); end if;
  select count(*) into n from public.applications where created_at > now() - interval '1 day';
  if n >= 40 then return jsonb_build_object('error', 'rate'); end if;
  insert into public.applications (payload, ip) values (p_payload, v_ip) returning id into v_id;
  return jsonb_build_object('ok', true, 'id', v_id);
end $$;

create or replace function public.set_application(p_id uuid, p_status text, p_note text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_owner() then raise exception 'owner only'; end if;
  update public.applications set status = p_status, note = left(coalesce(p_note, ''), 2000) where id = p_id;
  -- documents in declined or archived applications are erased after 60 days
  update public.applications set payload = payload - 'immunization' where status in ('declined', 'archived') and created_at < now() - interval '60 days';
end $$;

-- ---------- grants: API roles call functions, never write tables directly ----------
revoke all on all tables in schema public from anon, authenticated;
grant select on public.sections, public.family_inbox, public.staff_members, public.staff_invites, public.applications to authenticated;
grant select on public.public_info to anon, authenticated;
revoke execute on all functions in schema public from public, anon;
grant execute on function public.portal_open(text, text), public.portal_post(text, text, text, jsonb),
  public.portal_push(text, text, text, text, text, text), public.submit_application(jsonb) to anon, authenticated;
grant execute on function public.my_role(), public.is_staff(), public.is_owner(), public.claim_owner(text, text), public.join_center(),
  public.invite_staff(text, text, text), public.remove_staff(uuid, text), public.save_section(text, jsonb, integer), public.section_versions(),
  public.publish_family(text, text, text, jsonb, jsonb), public.unpublish_family(text), public.inbox_done(bigint[]),
  public.staff_push(text, text, text, text), public.set_public_info(jsonb), public.set_application(uuid, text, text) to authenticated;
revoke execute on function public.portal_check(text, text), public.sha256_hex(text) from authenticated;
