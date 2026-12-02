# CampusConnect React frontend

This Vite + React app uses the existing FastAPI API. FastAPI remains the only layer that talks to Supabase, so keep `SUPABASE_URL` and `SUPABASE_KEY` in `backend/.env`; do not put those secrets in the browser.

## Start the app

1. Start the backend from the project root:

   ```powershell
   cd backend
   .\venv\Scripts\Activate.ps1
   uvicorn app.main:app --reload
   ```

2. In another terminal, start the frontend:

   ```powershell
   cd frontend
   Copy-Item .env.example .env.local
   npm install
   npm run dev
   ```

During local development, Vite proxies `/api` requests to `http://127.0.0.1:8000`. Set `VITE_API_URL` in `frontend/.env.local` to the backend origin when the frontend is hosted separately, and set `VITE_STUDENT_ID` to use a different student. These Vite variables are public browser configuration, not secrets.

The current database schema only includes event title, capacity, and status; the interface sticks to those fields. Event browsing, detail, registration, and registration history use the existing `/api` endpoints.
