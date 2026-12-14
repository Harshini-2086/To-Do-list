-- For a fresh Supabase project. Existing projects should run migrate_user_notes.sql.
create extension if not exists pgcrypto;

create table if not exists public.notes (
    id uuid primary key default gen_random_uuid(),
    user_id uuid references auth.users(id) on delete cascade default auth.uid(),
    title text not null check (length(trim(title)) > 0),
    description text not null default '',
    status text not null default 'new' check (status in ('new', 'investigating', 'solved')),
    created_at timestamptz not null default now()
);

create index if not exists notes_user_id_created_at_idx on public.notes (user_id, created_at desc);
alter table public.notes enable row level security;

revoke all on table public.notes from anon;
grant select, insert, update, delete on table public.notes to authenticated;
grant select, insert, update, delete on table public.notes to service_role;

create policy notes_select_own on public.notes for select to authenticated
    using ((select auth.uid()) = user_id);
create policy notes_insert_own on public.notes for insert to authenticated
    with check ((select auth.uid()) = user_id);
create policy notes_update_own on public.notes for update to authenticated
    using ((select auth.uid()) = user_id)
    with check ((select auth.uid()) = user_id);
create policy notes_delete_own on public.notes for delete to authenticated
    using ((select auth.uid()) = user_id);