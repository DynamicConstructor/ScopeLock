create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  company_name text,
  created_at timestamp with time zone default now()
);

create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  client_name text not null,
  original_scope text,
  project_value numeric default 0,
  status text default 'active' check (status in ('active', 'paused', 'completed')),
  start_date date,
  deadline date,
  created_at timestamp with time zone default now()
);

create table if not exists change_requests (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) on delete set null,
  user_id uuid not null references auth.users(id) on delete cascade,
  project_name text,
  title text not null,
  description text not null,
  requested_by text,
  estimated_hours numeric default 0,
  hourly_rate numeric default 0,
  fixed_price numeric default 0,
  classification text default 'needs_review' check (classification in ('needs_review', 'in_scope', 'out_of_scope')),
  impact_level text default 'medium' check (impact_level in ('low', 'medium', 'high')),
  status text default 'draft' check (status in ('draft', 'pending', 'approved', 'rejected')),
  ai_reason text,
  ai_client_message text,
  ai_confidence numeric,
  timeline_impact text,
  created_at timestamp with time zone default now()
);

create table if not exists approvals (
  id uuid primary key default gen_random_uuid(),
  change_request_id uuid not null references change_requests(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  approved_by text,
  approval_status text default 'pending' check (approval_status in ('pending', 'approved', 'rejected')),
  approved_at timestamp with time zone,
  notes text,
  created_at timestamp with time zone default now()
);

alter table profiles enable row level security;
alter table projects enable row level security;
alter table change_requests enable row level security;
alter table approvals enable row level security;

drop policy if exists "Users can view own profile" on profiles;
drop policy if exists "Users can insert own profile" on profiles;
drop policy if exists "Users can update own profile" on profiles;

create policy "Users can view own profile"
on profiles for select
using (auth.uid() = id);

create policy "Users can insert own profile"
on profiles for insert
with check (auth.uid() = id);

create policy "Users can update own profile"
on profiles for update
using (auth.uid() = id)
with check (auth.uid() = id);

drop policy if exists "Users can manage own projects" on projects;

create policy "Users can manage own projects"
on projects for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Users can manage own change requests" on change_requests;

create policy "Users can manage own change requests"
on change_requests for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Users can manage own approvals" on approvals;

create policy "Users can manage own approvals"
on approvals for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);