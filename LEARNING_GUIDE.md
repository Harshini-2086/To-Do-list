# Case Notes: setup and deployment

Case Notes is a Next.js and Supabase app. The hosted frontend uses Supabase email/password authentication and row level security so each signed-in user can access only their own notes.

## Supabase database

For a new Supabase project, run `backend/schema.sql` once in the SQL Editor. For the existing To-Do-list project, run `backend/migrate_user_notes.sql` once instead. The migration keeps existing notes, including notes created by the earlier local API. Those older rows have no `user_id` and will not appear in a signed-in account until an owner is assigned.

In Authentication > Sign In / Providers, enable Email and Allow new users to sign up. Keep Confirm email enabled. In Authentication > URL Configuration, set Site URL to the deployed Vercel URL and allow that URL as a redirect. Add your local URL as a redirect if you want to test email confirmation locally.

## Run locally

From `frontend`, run `npm install` and copy `.env.example` to `.env.local`. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` to the project values from Supabase API Keys. Then run `npm run dev`. The browser will show a sign-in form. Confirm your account through the email link before signing in.

Only the publishable key belongs in `NEXT_PUBLIC_` variables. Never put the Supabase secret key in the frontend, Vercel frontend project, or Git.

## Deploy on Vercel

Import the GitHub repository into Vercel as a Next.js project, setting **Root Directory** to `frontend`. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` for Production and Preview. Deploy, then set the final production URL in Supabase Auth URL Configuration. The older Python backend is a local learning API and is not used by the hosted site.

Supabase's default email sender is intended for limited testing. Configure custom SMTP before inviting many users.

## How notes stay private

The browser signs in with Supabase Auth. `frontend/lib/api.js` uses the signed-in session to read and write `public.notes`. The `user_id` on each new note identifies its owner. The database policies allow SELECT, INSERT, UPDATE, and DELETE only when `auth.uid()` matches that ID. Anonymous visitors have no table privileges.

The old `backend/main.py` uses a server secret for local learning and bypasses row level security. Do not deploy that API as a public service.