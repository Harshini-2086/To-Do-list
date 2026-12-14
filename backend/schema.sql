-- Run this once in your Supabase project's SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.notes (
    id uuid primary key default gen_random_uuid(),
    title text not null check (length(trim(title)) > 0),
    description text not null default '',
    status text not null default 'new' check (status in ('new', 'investigating', 'solved')),
    created_at timestamptz not null default now()
);

-- There are deliberately no anon or authenticated access policies.
-- Only the backend's service role key can access this table through Supabase.
alter table public.notes enable row level security;
