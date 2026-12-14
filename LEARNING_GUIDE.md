# Case Notes: learning guide

## Set up and run

You need Node.js 20.9 or newer, Python 3.11 or newer, and a Supabase project. These commands use PowerShell and start from this repository's root. Use the Python executable installed on your machine; `python` works on this workspace.

1. In the Supabase dashboard, open **SQL Editor**, paste `backend/schema.sql`, and run it.
2. Copy the example environment files:

   ```powershell
   Copy-Item backend/.env.example backend/.env
   Copy-Item frontend/.env.example frontend/.env.local
   ```

3. Edit `backend/.env`. Set `SUPABASE_URL` to your project URL and `SUPABASE_SERVICE_ROLE_KEY` to its service role key. Find these in your Supabase project's API settings. Keep this file private. Leave `FRONTEND_ORIGIN` as `http://localhost:3000` unless your Next.js port differs. `frontend/.env.local` only needs the public FastAPI URL.
4. In one terminal, run the API:

   ```powershell
   cd backend
   python -m venv .venv
   .\.venv\Scripts\python.exe -m pip install -r requirements.txt
   .\.venv\Scripts\python.exe -m uvicorn main:app --reload --port 8000
   ```

5. In a second terminal, run the frontend:

   ```powershell
   cd frontend
   npm install
   npm run dev
   ```

Open `http://localhost:3000`. Check `http://localhost:8000/health` and the interactive API docs at `http://localhost:8000/docs`. Run `npm run build` from `frontend` to check the UI. Run `.\.venv\Scripts\python.exe -m pytest -q` from `backend` to check API validation.

The project does not include database credentials or sample notes. Until you configure Supabase, `/health` works but note requests return HTTP 503.

## How the pieces connect

Next.js runs the web app and maps `frontend/app/page.jsx` to `/` through the **App Router**. React builds the interactive interface inside that page. The `"use client"` line lets that component use browser state, effects, and events. `frontend/app/layout.jsx` supplies the HTML shell; `frontend/app/globals.css` styles it with plain CSS. The frontend files use JavaScript and JSX.

The page uses **components**: `NoteForm` renders the fields and `NoteCard` renders one case. Their **props** carry notes, request state, and callbacks from `Home`. `useState` remembers notes, form values, the filter, loading, and errors. `useEffect` loads notes once when the page first appears. Form `onSubmit`, field `onChange`, and button `onClick` are **events** that trigger changes.

All browser requests live in `frontend/lib/api.js`. Its `fetch()` calls go directly to FastAPI in `backend/main.py`. FastAPI uses the Supabase Python client to read and write the `notes` table created by `backend/schema.sql`. Supabase returns rows to FastAPI, FastAPI returns JSON, and React calls `setNotes` to redraw the screen. Filtering on the page happens in React so the counts and cards update immediately; `GET /notes?status=solved` also supports server-side filtering for learning.

## HTTP and JSON

| Action | Request | Success |
| --- | --- | --- |
| List | `GET /notes` | `200` plus a JSON array |
| Create | `POST /notes` with a JSON body | `201` plus the new note |
| Edit | `PATCH /notes/{id}` with changed fields in JSON | `200` plus the updated note |
| Delete | `DELETE /notes/{id}` | `204` with no body |

A create body looks like `{"title":"Missing letter","description":"Found a clue","status":"new"}`. A note response also includes `id` and `created_at`, which the database supplies. FastAPI returns `404` when an edited or deleted ID does not exist, `422` for invalid input, and `503` if the database is not configured or reachable. `frontend/lib/api.js` checks the HTTP status and turns errors into messages for the page.

Pydantic models in `backend/main.py` validate request data before the database call. `NoteCreate` requires a title, trims whitespace, and rejects a blank title. `NoteUpdate` validates edited fields. `NoteStatus` allows only `new`, `investigating`, or `solved`. The SQL constraints in `backend/schema.sql` provide a second guard at the database level.

## Follow “Add note”

1. Click **Add note** in `NoteForm` (`frontend/app/page.jsx`). Its submit handler stops the browser's normal form submission, checks the title, and calls `Home.saveNote` through a prop.
2. `saveNote` calls `api.createNote` in `frontend/lib/api.js`, which sends JSON with `POST /notes` to FastAPI.
3. `create_note` in `backend/main.py` gets a validated `NoteCreate`, then inserts it with the Supabase client. The database adds `id` and `created_at` using defaults in `backend/schema.sql`.
4. FastAPI returns the inserted row as JSON with status `201`. The API helper parses it as a `Note`.
5. `saveNote` adds that note to React state using `setNotes`. React renders a new card and updates the counts without reloading the page.

## Environment and access

`NEXT_PUBLIC_API_URL` in `frontend/.env.local` is visible to the browser; it contains only the API address. `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` live only in `backend/.env`. Never put the service role key in a `NEXT_PUBLIC_` variable, commit it, or send it to the browser. The backend uses the service role to access Supabase; the table has row level security (RLS) enabled and no anonymous access policy.

CORS in `backend/main.py` lets a page served from `FRONTEND_ORIGIN` call FastAPI from the browser. CORS is a browser rule, not authentication. This unauthenticated API is for local learning. Add authentication and authorization before exposing it publicly; otherwise anyone who can reach the API could change or delete notes.

## Five exercises

1. Add a `priority` field to the SQL table, Pydantic models, form, and cards.
2. Add a title search box using `useState` and filter the displayed notes in React.
3. Show the exact creation time as well as the date on each card.
4. Add a **Clear filter** button that sets the filter to `all`.
5. Add a **Refresh** button that calls `api.listNotes()` again and shows a loading state.
