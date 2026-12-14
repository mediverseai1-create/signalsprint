-- SignalSprint schema. Run once in the Supabase SQL editor (safe to re-run).
create extension if not exists pgcrypto;

create table if not exists workspaces (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 80),
  owner_id uuid not null references auth.users(id) on delete cascade,
  brief_product text default '', brief_audience text default '', brief_tone text default '',
  slack_webhook text default '', webhook_url text default '',
  plan text not null default 'free' check (plan in ('free','base','pro','business')),
  trial_ends_at timestamptz,
  plan_renews_at timestamptz,
  created_at timestamptz not null default now()
);
create table if not exists members (
  workspace_id uuid not null references workspaces(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  email text not null default '',
  role text not null default 'member' check (role in ('owner','member')),
  created_at timestamptz not null default now(),
  primary key (workspace_id, user_id)
);
create table if not exists invites (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  email text not null, created_at timestamptz not null default now(),
  unique (workspace_id, email)
);
create table if not exists companies (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  name text not null, domain text, job_board text, notes text, research text,
  site_snapshot text, created_at timestamptz not null default now(),
  unique (workspace_id, id)
);
create unique index if not exists companies_domain on companies(workspace_id, domain) where domain is not null;
create table if not exists contacts (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  company_id uuid,
  first_name text not null, last_name text default '', email text, title text, phone text, linkedin_url text, notes text,
  status text not null default 'new' check (status in ('new','contacted','replied','meeting','disqualified')),
  created_at timestamptz not null default now(),
  unique (workspace_id, id),
  foreign key (workspace_id, company_id) references companies(workspace_id, id) on delete set null (company_id)
);
create unique index if not exists contacts_email on contacts(workspace_id, email);
create table if not exists signals (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  company_id uuid,
  type text not null check (type in ('hiring','news','website_change','product_event','manual')),
  title text not null, url text, created_at timestamptz not null default now(),
  foreign key (workspace_id, company_id) references companies(workspace_id, id) on delete cascade
);
create unique index if not exists signals_dedupe on signals(workspace_id, company_id, type, title) where type <> 'product_event';
create table if not exists sequences (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  name text not null, created_at timestamptz not null default now(),
  unique (workspace_id, id)
);
create table if not exists steps (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  sequence_id uuid not null,
  position int not null default 1,
  channel text not null check (channel in ('email','call','social')),
  delay_days int not null default 0 check (delay_days between 0 and 365),
  subject text default '', body text default '',
  foreign key (workspace_id, sequence_id) references sequences(workspace_id, id) on delete cascade
);
create table if not exists enrollments (
  workspace_id uuid not null references workspaces(id) on delete cascade,
  sequence_id uuid not null, contact_id uuid not null,
  created_at timestamptz not null default now(),
  primary key (sequence_id, contact_id),
  foreign key (workspace_id, sequence_id) references sequences(workspace_id, id) on delete cascade,
  foreign key (workspace_id, contact_id) references contacts(workspace_id, id) on delete cascade
);
create table if not exists tasks (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  contact_id uuid not null, sequence_id uuid,
  channel text not null check (channel in ('email','call','social')),
  subject text default '', body text default '',
  due_on date not null default current_date,
  status text not null default 'open' check (status in ('open','done','replied','skipped')),
  completed_at timestamptz, completed_by uuid,
  created_at timestamptz not null default now(),
  foreign key (workspace_id, contact_id) references contacts(workspace_id, id) on delete cascade,
  foreign key (workspace_id, sequence_id) references sequences(workspace_id, id) on delete cascade
);
create index if not exists tasks_due on tasks(workspace_id, status, due_on);
create table if not exists calls (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  contact_id uuid not null,
  outcome text not null check (outcome in ('connected','voicemail','no_answer','wrong_number','meeting')),
  notes text, user_id uuid default auth.uid(), created_at timestamptz not null default now(),
  foreign key (workspace_id, contact_id) references contacts(workspace_id, id) on delete cascade
);
create table if not exists plays (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  name text not null,
  signal_type text not null check (signal_type in ('hiring','news','website_change','product_event','manual')),
  sequence_id uuid not null, title_filter text default '',
  active boolean not null default true, last_run_at timestamptz, enrolled_total int not null default 0,
  created_at timestamptz not null default now(),
  foreign key (workspace_id, sequence_id) references sequences(workspace_id, id) on delete cascade
);
create table if not exists domain_checks (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  domain text not null, result jsonb not null, score int not null, created_at timestamptz not null default now()
);
create table if not exists messages (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  user_id uuid not null default auth.uid(),
  role text not null check (role in ('user','assistant')),
  content text not null, created_at timestamptz not null default now()
);
create table if not exists notifications (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  text text not null, read boolean not null default false, created_at timestamptz not null default now()
);
create table if not exists usage_events (
  id bigint generated always as identity primary key,
  workspace_id uuid not null references workspaces(id) on delete cascade,
  user_id uuid, action text not null, credits int not null, created_at timestamptz not null default now()
);
create table if not exists api_keys (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  key_hash text not null unique, prefix text not null, created_at timestamptz not null default now()
);
create table if not exists payment_requests (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  plan text not null check (plan in ('base','pro')),
  reference text not null, status text not null default 'pending', created_at timestamptz not null default now()
);
create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  kind text not null, name text not null, email text not null, company text, message text,
  created_at timestamptz not null default now()
);

create or replace function is_member(ws uuid) returns boolean
language sql stable security definer set search_path = public as
$$ select exists(select 1 from members where workspace_id = ws and user_id = auth.uid()) $$;
create or replace function is_owner(ws uuid) returns boolean
language sql stable security definer set search_path = public as
$$ select exists(select 1 from members where workspace_id = ws and user_id = auth.uid() and role = 'owner') $$;

do $$ declare t text; begin
  foreach t in array array['workspaces','members','invites','companies','contacts','signals','sequences','steps','enrollments','tasks','calls','plays','domain_checks','messages','notifications','usage_events','api_keys','payment_requests','leads'] loop
    execute format('alter table %I enable row level security', t);
    execute format('drop policy if exists p_all on %I', t);
    execute format('drop policy if exists p_read on %I', t);
    execute format('drop policy if exists p_write on %I', t);
    execute format('drop policy if exists p_add on %I', t);
  end loop;
  foreach t in array array['companies','contacts','signals','sequences','steps','enrollments','tasks','calls','plays','domain_checks','notifications'] loop
    execute format('create policy p_all on %I for all to authenticated using (is_member(workspace_id)) with check (is_member(workspace_id))', t);
  end loop;
end $$;

-- Table privileges. New Supabase projects do not grant these automatically; row-level security still applies.
grant usage on schema public to anon, authenticated, service_role;
grant select, insert, update, delete on workspaces, members, invites, companies, contacts, signals, sequences, steps, enrollments, tasks, calls, plays, domain_checks, messages, notifications, usage_events, api_keys, payment_requests, leads to authenticated, service_role;
grant insert on leads to anon;

-- Chat history is private to its author.
create policy p_all on messages for all to authenticated using (user_id = auth.uid() and is_member(workspace_id)) with check (user_id = auth.uid() and is_member(workspace_id));
create policy p_read on workspaces for select to authenticated using (is_member(id));
create policy p_write on workspaces for update to authenticated using (is_owner(id)) with check (is_owner(id));
-- Owners may edit settings only; plan and billing columns are changed by the service role.
revoke insert, update, delete on workspaces from anon, authenticated;
grant update (name, brief_product, brief_audience, brief_tone, slack_webhook, webhook_url) on workspaces to authenticated;
create policy p_read on members for select to authenticated using (is_member(workspace_id));
create policy p_write on members for delete to authenticated using (is_owner(workspace_id) and role <> 'owner');
create policy p_all on invites for all to authenticated using (is_owner(workspace_id)) with check (is_owner(workspace_id));
create policy p_read on usage_events for select to authenticated using (is_member(workspace_id));
create policy p_all on api_keys for all to authenticated using (is_owner(workspace_id)) with check (is_owner(workspace_id) and exists(select 1 from workspaces w where w.id = workspace_id and w.plan = 'business'));
create policy p_read on payment_requests for select to authenticated using (is_member(workspace_id));
create policy p_add on payment_requests for insert to authenticated with check (is_owner(workspace_id) and status = 'pending');
-- Public forms may add a lead; nobody can read them through the public API.
create policy p_add on leads for insert to anon, authenticated with check (char_length(name) <= 120 and char_length(email) <= 200 and char_length(coalesce(message,'')) <= 4000);

-- Returns the caller's workspace, accepting an invite or creating one on first use.
create or replace function bootstrap_workspace() returns uuid
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); em text; ws uuid; inv record; seat_count int;
begin
  if uid is null then raise exception 'not signed in'; end if;
  perform pg_advisory_xact_lock(hashtext(uid::text));
  -- Only a confirmed email address may claim an invitation.
  select lower(email) into em from auth.users where id = uid and email_confirmed_at is not null;
  for inv in select * from invites where lower(email) = em loop
    select count(*) into seat_count from members where workspace_id = inv.workspace_id;
    if seat_count < 3 or (select plan <> 'free' from workspaces where id = inv.workspace_id) then
      insert into members(workspace_id, user_id, email) values (inv.workspace_id, uid, em) on conflict do nothing;
      delete from invites where id = inv.id;
    end if;
  end loop;
  select workspace_id into ws from members where user_id = uid order by (role = 'member') desc, created_at desc limit 1;
  if ws is null then
    insert into workspaces(name, owner_id) values (coalesce(split_part(em, '@', 1), 'My') || ' workspace', uid) returning id into ws;
    insert into members(workspace_id, user_id, email, role) values (ws, uid, coalesce(em, ''), 'owner');
  end if;
  return ws;
end $$;

create or replace function effective_plan(ws uuid) returns text
language sql stable security definer set search_path = public as
$$ select case
     when plan <> 'free' and (plan_renews_at is null or plan_renews_at > now()) then plan
     when trial_ends_at > now() then 'pro'
     else 'free' end
   from workspaces where id = ws $$;

create or replace function plan_credits(ws uuid) returns int
language sql stable security definer set search_path = public as
$$ select case effective_plan(ws)
     when 'base' then 800 * (select count(*)::int from members where workspace_id = ws)
     when 'pro' then 2400 * (select count(*)::int from members where workspace_id = ws)
     when 'business' then 20000 else 100 end $$;

create or replace function used_credits(ws uuid) returns int
language sql stable security definer set search_path = public as
$$ select coalesce(sum(credits), 0)::int from usage_events where workspace_id = ws and is_member(ws) and created_at >= date_trunc('month', now()) $$;

-- Atomically spends credits. Returns the usage row id, or null when the balance is too low.
create or replace function consume_credits(ws uuid, amount int, what text) returns bigint
language plpgsql security definer set search_path = public as $$
declare used int; rid bigint;
begin
  if auth.uid() is not null and not is_member(ws) then raise exception 'forbidden'; end if;
  if amount <= 0 then raise exception 'bad amount'; end if;
  perform pg_advisory_xact_lock(hashtext(ws::text));
  select coalesce(sum(credits), 0) into used from usage_events where workspace_id = ws and created_at >= date_trunc('month', now());
  if used + amount > plan_credits(ws) then return null; end if;
  insert into usage_events(workspace_id, user_id, action, credits) values (ws, auth.uid(), what, amount) returning id into rid;
  return rid;
end $$;

create or replace function start_trial(ws uuid) returns boolean
language plpgsql security definer set search_path = public as $$
begin
  if not is_owner(ws) then raise exception 'forbidden'; end if;
  update workspaces set trial_ends_at = now() + interval '14 days' where id = ws and trial_ends_at is null and plan = 'free';
  return found;
end $$;

revoke all on function bootstrap_workspace(), consume_credits(uuid,int,text), start_trial(uuid), effective_plan(uuid), plan_credits(uuid), used_credits(uuid) from public, anon;
grant execute on function bootstrap_workspace(), consume_credits(uuid,int,text), start_trial(uuid), effective_plan(uuid), plan_credits(uuid), used_credits(uuid) to authenticated, service_role;
