# TraceView Backend (Phase 2)

Express + MongoDB Atlas API for TraceView.

## 1. Install

```bash
cd backend
npm install
```

## 2. Configure environment

```bash
cp .env.example .env
```

Then open `.env` and fill in:

- `MONGODB_URI` — from MongoDB Atlas: create a free cluster, click **Connect → Drivers**, copy the connection
  string, and replace `<username>`/`<password>` with a database user you create under **Database Access**.
  Also add your current IP (or `0.0.0.0/0` for local testing) under **Network Access**.
- `JWT_ACCESS_SECRET` / `JWT_REFRESH_SECRET` — generate two different random strings:
  `node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"`
- `WEBSITE_SEARCH_API_KEY` — the default provider (Clearbit Autocomplete) needs no key for light/testing use.
  Leave it blank to start; see `services/websiteSearchProvider.js` if you want to swap providers later.

## 3. Run

```bash
npm run dev
```

You should see `[db] Connected to MongoDB Atlas` and `[server] TraceView API listening on port 5000`.

Check it's alive: open `http://localhost:5000/api/health` in a browser — you should see
`{"success":true,"message":"TraceView API is running."}`.

## How auth works here (plain-language)

- Register hashes your password with bcrypt and saves the user. It does **not** log you in — it sends you to
  log in next, same as most real apps.
- Login checks the password, then sets two HTTP-only cookies: a short-lived `accessToken` (15 minutes) the
  browser sends with every request, and a longer-lived `refreshToken` (7 days) used only to quietly get a new
  access token when the old one expires.
- Every private route (`/api/urls`, `/api/analytics/*`, etc.) runs through `middleware/auth.js`, which checks
  the `accessToken` cookie before letting the request through.

## Testing the tracking flow once this is running

1. `POST /api/auth/register`, then `POST /api/auth/login` (use Postman/Insomnia, or wait for the Phase 3 frontend).
2. `POST /api/urls` with `{ "originalUrl": "https://www.pexels.com/" }` → copy the `trackingUrl` from the response.
3. Open that `trackingUrl` directly in a browser tab — it should redirect you to Pexels.
4. `GET /api/analytics/overview` and `GET /api/logs` should now show that one click.

## Routes implemented in this phase

```
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/logout
POST   /api/auth/refresh
GET    /api/auth/me

GET    /api/search/websites?q=

POST   /api/urls
GET    /api/urls
GET    /api/urls/:id
PUT    /api/urls/:id
PATCH  /api/urls/:id/status
DELETE /api/urls/:id

GET    /track/:trackingId        (public — not under /api)

GET    /api/analytics/overview
GET    /api/analytics/clicks
GET    /api/analytics/browsers
GET    /api/analytics/devices
GET    /api/analytics/locations
GET    /api/analytics/top-urls

GET    /api/logs
GET    /api/logs/:id
GET    /api/logs/export

POST   /api/permissions/test-event
GET    /api/permissions/logs
```

## Not yet built (coming in a later part)

Forgot/reset password and the Reports CSV-across-multiple-dimensions endpoint are straightforward extensions of
what's here (same pattern as `/api/logs/export`) — I left them out of this first backend drop to keep it
reviewable, and can add them next alongside the frontend in Phase 3, or now if you'd rather have them first.
