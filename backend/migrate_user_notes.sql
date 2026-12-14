-- Run once in the existing To-Do-list Supabase project's SQL Editor.
-- Existing notes remain intact with user_id = NULL until an owner is assigned.
alter table public.notes
    add column if not exists user_id uuid references auth.users(id) on delete cascade default auth.uid();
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