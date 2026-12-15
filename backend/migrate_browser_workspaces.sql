-- Apply once to the existing Supabase project before using the FastAPI deployment.
-- Existing rows are preserved. Rows without workspace_id are not shown to a browser.
alter table public.notes add column if not exists workspace_id text;
alter table public.notes alter column user_id drop default;
create index if not exists notes_workspace_created_idx
    on public.notes (workspace_id, created_at desc);
drop policy if exists notes_select_own on public.notes;
drop policy if exists notes_insert_own on public.notes;
drop policy if exists notes_update_own on public.notes;
drop policy if exists notes_delete_own on public.notes;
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
