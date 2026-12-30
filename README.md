# CivicPulse — Smart City Issue Reporting & Resolution Platform

A React single-page application built against the supplied capstone assignment. It demonstrates citizen reporting, role-based workflows, complaint discovery, community interaction, city mapping, analytics and notifications.

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm install
# Windows PowerShell
Copy-Item .env.example .env   # optional; default API is http://localhost:3001
```

Open **two terminals** in this folder:

```bash
npm run api
```

```bash
npm run dev
```

Open the Vite URL printed in the terminal (normally http://localhost:5173).

## Demo accounts

| Role | Email | Password |
|---|---|---|
| Citizen | citizen@civicpulse.demo | demo123 |
| Administrator | admin@civicpulse.demo | admin123 |
| Field officer | officer@civicpulse.demo | officer123 |

New citizen registration is also available. Demo passwords are stored in `db.json` only to teach mock authentication. This is **not production security**.

## Features

- Citizen/admin/officer demo roles, registration, login, protected routes and persistent session.
- Citizen dashboard with report totals, recent reports and support votes.
- Four-step issue form with validation, evidence image preview, draft persistence and browser geolocation.
- Complaint explorer with debounced search, multi-filter, sort, pagination, grid/list layout and URL query parameters.
- OpenStreetMap-based interactive map with report markers and current-location action.
- Dynamic complaint detail routes, comments, voting, sharing and comment deletion by author/admin.
- Administrator Kanban workflow with drag/drop status updates, priorities and officer assignment.
- Data-driven Recharts analytics and CSV export.
- Notifications, polling, mark-as-read, light/dark theme and profile settings.
- Loading/error/empty states, reusable components, custom hooks, lazy routes and Vitest component tests.

## Architecture

`context/` contains authentication and theme providers. Redux Toolkit stores the complaint collection used by the administrator workflow. `services/api.js` centralizes Axios requests. `hooks/` contains reusable data, debounce, pagination, geolocation, online-status, local-storage and polling hooks. `pages/` holds route-level screens; shared UI is in `components/`.

## Mock API

JSON Server reads `db.json` and exposes `/users`, `/complaints`, `/comments`, `/officers`, `/bookmarks`, `/notifications` and `/activityLogs`. Data is local demo data; JSON Server persists changes to the file. It is not a real civic backend. Do not expose this demo publicly with real personal data.

## Tests and build

```bash
npm test
npm run build
npm run preview
```

## GitHub

```bash
git init
git add .
git commit -m "Build CivicPulse React capstone"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/CivicPulse-React-Capstone.git
git push -u origin main
```

## Important limitations / next steps

This is a complete learning starter implementation, not a production service. Authentication is simulated; credentials are plain text in JSON Server. Field officer assignment UI is demo-oriented. For a real deployment, host JSON Server separately, configure `VITE_API_URL`, add secure server-side authentication/authorization, validate uploads, and use a real database. OpenStreetMap/Nominatim usage limits must be respected. Add more integration tests and review all workflows before submission.

## Suggested viva topics

Explain controlled form state and `useReducer`; Context vs Redux; protected routes; debounced derived filters; effect cleanup and polling; async API loading/error states; map/geolocation fallback; optimistic vs confirmed updates; lazy loading/Suspense; and why demo authentication is not secure.
