## Structure

- **backend/** — Node.js (Express) API: project CRUD, filters, status transitions, soft delete
- **frontend/** — React (Vite) dashboard: list, filters, search, project detail, status update

## Setup

### Backend

```bash
cd backend
npm install
npm run dev
```

API runs at **http://localhost:3001**.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

App runs at **http://localhost:5173**. The Vite dev server proxies `/api` to the backend, so the frontend talks to the same origin.

Run backend first so the frontend can load projects.

## API Documentation

Base URL: `http://localhost:3001` (or `/api` when using frontend dev proxy).

### Create project

- **POST** `/projects`
- Body: 
    `{"name": string, "clientName": string, "status"?: "active"|"on_hold"|"completed", "startDate"?: ISO date, "endDate"?: ISO date }`
- Validation: `name` and `clientName` required; `endDate` must be ≥ `startDate`; `status` must be one of the three values.
- Returns: created project (201).

### List projects

- **GET** `/projects`
- Query: `status`, `search` (name or clientName), `sortBy` (`createdAt` | `startDate`), `order` (`asc` | `desc`).
- Filters combine (status + search). Returns array of projects.

### Get project by ID

- **GET** `/projects/:id`
- Returns: project or 404.

### Update project status

- **PATCH** `/projects/:id/status`
- Body: `{ "status": "active"|"on_hold"|"completed" }`
- Allowed transitions: `active` → `on_hold` | `completed`; `on_hold` → `active` | `completed`; `completed` → none.
- Returns: updated project or 400 (invalid transition) / 404.

### Delete project

- **DELETE** `/projects/:id`
- Soft delete (sets `deletedAt`). Returns 204 or 404.

## Assumptions and trade-offs

- **Persistence:** In-memory store in the backend; data is lost on restart. Chosen for simplicity; can be swapped for SQLite/Postgres/Mongo by replacing the store.
- **Soft delete:** List and get exclude soft-deleted projects; no “restore” endpoint in this version.
- **Frontend proxy:** Dev server proxies `/api` to the backend; production would need the same origin or CORS and a configurable API base URL.
- **No auth:** No authentication or authorization; suitable for a take-home scope.

## AI usage (mandatory disclosure)

- **Which AI tools were used:** ChatGPT
- **For which parts:** 
    What to use for in-memory storage, picked up using Map()
    validateCreateProject logic
    transition logic
    Tailwind css for form, dashboard list
- **What you modified or rejected:**
- **What you understand fully vs partially:** 
    Fully understood about validation and transition logic
## Improvement 
- Can implement redux but it will over-complicate the project
- Why redux needed ?
    For now when you change the project status on detail page, it is not immediately updated in the list dashboard.