# TraceView Frontend (Phase 3)

React + Vite + Tailwind dashboard, wired to the real Phase 2 backend (no mock data).

## 1. Install

```bash
cd frontend
npm install
```

## 2. Configure

```bash
cp .env.example .env
```

`VITE_API_URL` should point at your running backend — `http://localhost:5000` by default.

## 3. Run

Make sure the backend (Phase 2) is already running on port 5000, then:

```bash
npm run dev
```

Open the printed URL, usually `http://localhost:5173`.

## Test the full flow end to end

1. Go to `/register`, create an account → you're sent to `/login` (not auto-logged-in, matching the spec).
2. Log in → lands on `/dashboard`.
3. Go to **URL Management**, search a website (e.g. "Pexels") or paste a URL, click **Generate tracking URL**.
4. Copy the tracking URL and open it in a new tab (or incognito) — it should redirect you to the real site.
5. Back in TraceView, **Overview** and **Visitor Logs** should now show that click.
6. Try **Browser/Device/Location Analytics**, **Reports** (CSV export button), and **Permission Center**
   (each test only runs after you click its button — try granting and denying to see both states).

## What's real vs. not yet wired

- Everything above calls real backend endpoints — nothing here is mock data.
- **Profile** and **Settings** pages are built and show your real logged-in user, but their save actions are
  placeholders, because the backend doesn't have `update-profile` / `change-password` / `forgot-password` routes
  yet (noted in the Phase 2 backend README as "not yet built"). Say the word and I'll add those routes plus wire
  these buttons next.

## Folder structure

```
src/
├── components/   Sidebar, Topbar, WebsiteSearch, charts, shared ui.jsx
├── context/      AuthContext (holds the logged-in user)
├── hooks/        useAsync (fetch+loading+error), useDebounce
├── layouts/      AppLayout (sidebar+topbar shell, redirects to /login if signed out)
├── pages/        one file per route
└── services/     one file per backend resource — the only files that call axios
```
