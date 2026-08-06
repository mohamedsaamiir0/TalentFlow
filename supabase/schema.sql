-- TalentFlow database schema
create extension if not exists "uuid-ossp";

create table if not exists companies (
 id uuid primary key default uuid_generate_v4(),
 owner_id uuid,
 name text not null,
 email text unique not null,
 phone text,
 city text,
 plan text default 'basic',
 status text default 'active',
 created_at timestamptz default now()
);

create table if not exists candidates (
 id uuid primary key default uuid_generate_v4(),
 code text unique not null,
 first_name text not null,
 city text,
 job_title text not null,
 work_type text,
 gender text,
 experience_years int default 0,
 degree text,
 expected_salary numeric default 0,
 skills text[] default '{}',
 languages text[] default '{}',
 email text,
 phone text,
 cv_url text,
 status text default 'available',
 created_at timestamptz default now(),
 updated_at timestamptz default now()
);

create table if not exists searches (
 id uuid primary key default uuid_generate_v4(),
 company_id uuid references companies(id) on delete cascade,
 criteria jsonb not null,
 results_count int default 0,
 created_at timestamptz default now()
);

create table if not exists contact_requests (
 id uuid primary key default uuid_generate_v4(),
 company_id uuid references companies(id) on delete cascade,
 candidate_id uuid references candidates(id) on delete cascade,
 payment_status text default 'pending',
 approval_status text default 'pending',
 amount numeric default 0,
 created_at timestamptz default now()
);

create table if not exists notifications (
 id uuid primary key default uuid_generate_v4(),
 user_id uuid,
 title text not null,
 body text not null,
 read boolean default false,
 created_at timestamptz default now()
);

alter table companies enable row level security;
alter table candidates enable row level security;
alter table searches enable row level security;
alter table contact_requests enable row level security;
alter table notifications enable row level security;

create policy "Authenticated users view candidates" on candidates for select to authenticated using (true);
create policy "Companies manage own searches" on searches for all to authenticated using (company_id in (select id from companies where owner_id=auth.uid())) with check (company_id in (select id from companies where owner_id=auth.uid()));
create policy "Companies manage own requests" on contact_requests for all to authenticated using (company_id in (select id from companies where owner_id=auth.uid())) with check (company_id in (select id from companies where owner_id=auth.uid()));
