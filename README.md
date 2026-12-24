# Case Notes

A detective-themed to-do list with an AI assistant that can read your notes. Each task is a "case" that moves from new to investigating to solved. This is a passion project I built to learn full-stack development with FastAPI, Next.js and Supabase.

**Live demo:** [to-do-list-nine-gamma-31.vercel.app](https://to-do-list-nine-gamma-31.vercel.app)

## Features

- Create, edit and track cases by status.
- Ask the AI assistant about your saved cases. It replies in the style of an investigative report and separates recorded details from guesses.
- Start without signing up: each browser gets its own private workspace key, and the server stores only a hash of it.
- Chat history is saved with the workspace.

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | Next.js, React |
| Backend | Python, FastAPI |
| Database | Supabase (PostgreSQL) |
| AI | OpenAI API |
| Hosting | Vercel |

## Getting started

1. Create a Supabase project and run `backend/schema.sql` in its SQL Editor.
2. Copy `backend/.env.example` to `backend/.env` and add your keys.
3. Start the API:

   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate      # Windows: venv\Scripts\activate
   pip install -r requirements.txt
   uvicorn main:app --reload --port 8000
   ```

4. Create `frontend/.env.local` with `NEXT_PUBLIC_API_URL=http://localhost:8000`, then start the website:

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

See [LEARNING_GUIDE.md](LEARNING_GUIDE.md) for deployment steps and design notes.

## Limitations

A workspace key isn't an account. Clearing your browser data loses access to your cases, so don't store anything sensitive.
