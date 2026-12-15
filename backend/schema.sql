-- For a fresh Supabase project. Existing projects should run migrate_browser_workspaces.sql.
create extension if not exists pgcrypto;

create table if not exists public.notes (
    id uuid primary key default gen_random_uuid(),
    workspace_id text not null,
    title text not null check (length(trim(title)) > 0),
    description text not null default '',
    status text not null default 'new' check (status in ('new', 'investigating', 'solved')),
    created_at timestamptz not null default now()
);
create index if not exists notes_workspace_created_idx
    on public.notes (workspace_id, created_at desc);
alter table public.notes enable row level security;
revoke all on table public.notes from anon, authenticated;
grant select, insert, update, delete on table public.notes to service_role;

create table if not exists public.chat_messages (
    id uuid primary key default gen_random_uuid(),
    workspace_id text not null,
    role text not null check (role in ('user', 'assistant')),
    content text not null check (length(content) between 1 and 20000),
    created_at timestamptz not null default now()
);
create index if not exists chat_messages_workspace_created_idx
    on public.chat_messages (workspace_id, created_at, id);
alter table public.chat_messages enable row level security;
revoke all on table public.chat_messages from anon, authenticated;
grant select, insert, delete on table public.chat_messages to service_role;
