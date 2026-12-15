# Case Notes: FastAPI, Supabase storage, and Vercel

The website has no email sign-in. It creates a random workspace key in browser storage and sends that key to the FastAPI API. FastAPI stores a hash of the key with each note and chat message in Supabase. The OpenAI key lives only on FastAPI.

Browser workspaces are convenient, but they are not accounts: anyone who obtains a workspace key can access that workspace, and clearing browser site data loses the key. Previous notes have no workspace key and remain in the database until intentionally assigned.

## Database

For this existing Supabase project, run `backend/migrate_browser_workspaces.sql` once in the SQL Editor. For a fresh project, use `backend/schema.sql` instead. The tables are accessed only with the backend's Supabase secret key. Do not put that key in frontend code or Git.

## Local setup

Create `backend/.env` using `backend/.env.example`. Set `SUPABASE_URL` and `SUPABASE_SECRET_KEY`. Add `OPENAI_API_KEY` when you have created a key in the OpenAI Platform. You can set `OPENAI_MODEL` to a model available to your API project. The default is `gpt-6-luna`.

From `backend`, create a virtual environment and install `requirements.txt`, then run `uvicorn main:app --reload --port 8000`.

Create `frontend/.env.local` with `NEXT_PUBLIC_API_URL=http://localhost:8000`. From `frontend`, run `npm install` and `npm run dev`. The frontend calls FastAPI directly.

## Vercel

Deploy the repository as two Vercel projects:

1. The existing Next.js project uses Root Directory `frontend`. Set `NEXT_PUBLIC_API_URL` to the FastAPI project's production URL and redeploy.
2. Import the same repository again as a FastAPI project with Root Directory `backend`. Add `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `OPENAI_API_KEY`, `OPENAI_MODEL`, and `FRONTEND_ORIGINS` as server environment variables. Set `FRONTEND_ORIGINS` to the frontend production origin. Do not prefix these secrets with `NEXT_PUBLIC_`.

The backend has `/health`, `/notes`, `/chat/messages`, and interactive docs at `/docs`. AI chat returns a clear configuration error until `OPENAI_API_KEY` is added. The public API can incur OpenAI usage charges, so set an OpenAI project budget and appropriate Vercel rate limits before sharing it widely.
