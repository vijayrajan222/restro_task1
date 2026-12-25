# TableCraft — Restaurant Listing Platform

A full-stack Restaurant Listing Platform built with **Node.js, Express, Sequelize, PostgreSQL, React (Vite), Material-UI, and Axios**.

This project allows users to view, search, filter, add, edit, and delete restaurants with full PostgreSQL persistence, database migrations, request validation, automated API tests, and a clean Material-UI interface (**without Redux** and **without MongoDB**).

---

## Assignment Requirements Checklist

| Requirement | Implementation |
| --- | --- |
| **Show Restaurants** | Responsive Card Grid & Table views displaying name, address, contact, cuisine, email, and rating. |
| **Add New Restaurants** | Material-UI modal form with client-side & server-side validation stored in PostgreSQL via `POST /api/restaurants`. |
| **Update Restaurants** | Pre-filled Edit modal persisting updates to PostgreSQL via `PUT /api/restaurants/:id`. |
| **Delete Restaurants** | Confirmation dialog removing records from PostgreSQL via `DELETE /api/restaurants/:id`. |
| **UI Design** | Material-UI (`@mui/material` v6) custom theme, responsive layout, skeleton loaders, empty states, and Snackbar toasts. |
| **API Calls** | Dedicated Axios service layer (`frontend/src/services/api.js`, `restaurantService.js`). |
| **No Redux** | Managed purely with React Hooks (`useState`, `useEffect`, `useCallback`, `useMemo`). |
| **Database & ORM** | PostgreSQL with Sequelize ORM (`pg` + `pg-hstore`). |
| **Migrations** | `sequelize-cli` migrations and seeders under `backend/src/migrations` and `backend/src/seeders`. |
| **Git History** | Clean, phase-by-phase conventional commits documenting each step. |
| **Testing** | Automated Express API tests using Node's test runner and Supertest (`npm test`). |
| **Deployment Ready** | Supports `DATABASE_URL` with SSL, configurable `CORS_ORIGIN`, `VITE_API_URL`, and `frontend/vercel.json`. |

> **Database Note:** The assignment prompt mentions *"MySQL or PostgreSQL"* in the introduction and first guideline, and later has a line saying *"work solely with MySQL"*. Per project direction, this implementation uses **PostgreSQL** with Sequelize.

---

## Tech Stack

- **Frontend:** React 18, Vite 6, Material-UI (MUI v6), `@mui/icons-material`, Axios
- **Backend:** Node.js, Express 4, `express-validator`, `helmet`, `cors`, `morgan`, `dotenv`
- **Database & ORM:** PostgreSQL, Sequelize 6, `sequelize-cli`, `pg`, `pg-hstore`
- **Testing:** Node.js built-in test runner (`node --test`), Supertest

---

## Project Structure

```text
Restro/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── config.js                           # Sequelize PostgreSQL config (local & DATABASE_URL/SSL)
│   │   ├── controllers/
│   │   │   └── restaurantController.js             # CRUD request handlers + search/cuisine filters
│   │   ├── middleware/
│   │   │   ├── errorHandler.js                     # Centralized error & 404 handling
│   │   │   └── validators.js                       # express-validator rules for params, query, body
│   │   ├── migrations/
│   │   │   └── 20261225000001-create-restaurants.js # Creates restaurants table + indexes
│   │   ├── models/
│   │   │   ├── index.js                            # Sequelize loader
│   │   │   └── restaurant.js                       # Restaurant model & validations
│   │   ├── routes/
│   │   │   └── restaurantRoutes.js                 # /api/restaurants routes
│   │   ├── seeders/
│   │   │   └── 20261225000001-demo-restaurants.js  # Sample restaurant records
│   │   ├── app.js                                  # Express app configuration (testable without listening)
│   │   └── server.js                               # DB auth check, HTTP server, graceful shutdown
│   ├── tests/
│   │   └── restaurant.api.test.js                  # Supertest CRUD & validation test suite
│   ├── .env.example
│   ├── .sequelizerc
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── DeleteConfirmDialog.jsx             # Confirm delete modal
│   │   │   ├── Navbar.jsx                          # Sticky top header with Add CTA
│   │   │   ├── RestaurantCard.jsx                  # Card view item
│   │   │   ├── RestaurantFormDialog.jsx            # Shared Add/Edit modal with validation
│   │   │   └── RestaurantTable.jsx                 # Compact table view
│   │   ├── services/
│   │   │   ├── api.js                              # Configured Axios instance & error interceptor
│   │   │   └── restaurantService.js                # CRUD API helper methods
│   │   ├── App.jsx                                 # Main state, search/filter, layout, toasts
│   │   ├── main.jsx                                # MUI ThemeProvider & entry point
│   │   └── theme.js                                # Custom Material-UI theme
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── vercel.json                                 # SPA rewrite rules for Vercel deployment
│   └── vite.config.js                              # Dev server & /api proxy to backend
├── .gitignore
└── README.md
```

---

## Step-by-Step Phases Followed

### Phase 1: Initialize Repository & Backend Structure
- Initialized Git on branch `main`.
- Added root `.gitignore` to exclude `node_modules/`, `.env` files, build outputs, and logs.
- Created `backend/package.json` with Express, Sequelize, `pg`, `pg-hstore`, `sequelize-cli`, validation, and security packages.
- Added `backend/.env.example` and `backend/.sequelizerc` pointing Sequelize CLI to `src/`.
- **Commit:** `chore: initialize repository and backend configuration`

### Phase 2: Configure Sequelize, PostgreSQL Model, Migration & Seeder
- Built `backend/src/config/config.js` supporting both local PostgreSQL credentials (`DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`) and cloud `DATABASE_URL` with optional SSL.
- Designed the `Restaurant` model (`backend/src/models/restaurant.js`) with snake_case DB columns (`underscored: true`), timestamps, and strict field validations (`name`, `address`, `contact`, optional `email`, `cuisine`, `description`, `rating`).
- Created Sequelize migration `20261225000001-create-restaurants.js` creating the `restaurants` table and indexes on `name` and `cuisine`, with a reversible `down` method.
- Created sample seeder `20261225000001-demo-restaurants.js` with 5 realistic restaurants.
- **Commit:** `feat(db): add Sequelize PostgreSQL config, Restaurant model, migration, and seeder`

### Phase 3: Build REST API CRUD Endpoints
- Implemented `validators.js` using `express-validator` for ID params, query filters, and request bodies.
- Implemented `restaurantController.js` supporting:
  - List all restaurants with case-insensitive PostgreSQL `ILIKE` search (`name`, `address`, `contact`, `cuisine`) and cuisine filtering.
  - Get single restaurant by ID.
  - Create restaurant with normalized optional fields.
  - Update existing restaurant.
  - Delete restaurant.
- Added centralized `errorHandler.js` (handling Sequelize validation/database errors, malformed JSON, CORS rejections, and 404 routes).
- Separated `app.js` from `server.js` for clean automated testing and graceful shutdown.
- **Commit:** `feat(api): implement Express CRUD endpoints, validation, and error handling`

### Phase 4: Scaffold React Frontend with Material-UI & Axios
- Configured Vite + React 18 with a dev proxy (`/api` → `http://localhost:5000`).
- Created a custom Material-UI theme (`frontend/src/theme.js`) using a warm terracotta primary palette and clean slate neutrals.
- Configured Axios instance (`frontend/src/services/api.js`) with unified error formatting (extracting backend validation field errors) and CRUD helpers (`restaurantService.js`).
- **Commit:** `feat(frontend): scaffold Vite React app with MUI theme and Axios API client`

### Phase 5: Build Restaurant Management UI (No Redux)
- Built `Navbar`, `RestaurantCard`, `RestaurantTable`, `RestaurantFormDialog` (Add & Edit), and `DeleteConfirmDialog`.
- Built `App.jsx` using React hooks only, featuring:
  - Debounced search bar and dynamic cuisine filter dropdown.
  - Card Grid / Table view toggle.
  - Skeleton loading states, empty states with CTA, error retry banner, and Snackbar toast feedback.
  - Client-side validation paired with server-side field-level error display.
- **Commit:** `feat(ui): build Material-UI restaurant list, table, search, and CRUD dialogs`

### Phase 6: Automated Testing & Build Verification
- Added `backend/tests/restaurant.api.test.js` covering health check, list, search/cuisine filtering, get by ID, invalid ID (`400`), missing record (`404`), create (`201`), validation failures (`400`), update (`200`), delete (`200`), and unknown route (`404`).
- Installed dependencies for both `backend` and `frontend`.
- Verified backend API tests (`npm test`) and frontend production build (`npm run build`).
- **Commit:** `test(api): add Supertest CRUD and validation test suite`

### Phase 7: Documentation, Deployment Config & Push to GitHub
- Added `frontend/vercel.json` for SPA routing on Vercel/static hosts.
- Wrote this `README.md` with setup, migration, API, testing, Git workflow, and deployment steps.
- **Commit:** `docs: add comprehensive README and deployment configuration`

---

## Local Setup Guide

### Prerequisites
- **Node.js** v18+ (tested with v24.18.0) and **npm**
- **PostgreSQL** 14+ (either installed locally OR a free cloud database from [Neon](https://neon.tech), [Supabase](https://supabase.com), or [Render](https://render.com))
- **Git**

### 1. Set Up PostgreSQL Database

**Option A: Local PostgreSQL**
Create a database named `restro_db` using `psql` or pgAdmin:
```sql
CREATE DATABASE restro_db;
```

**Option B: Free Cloud PostgreSQL (e.g., Neon)**
1. Create a free project on Neon.
2. Copy the PostgreSQL connection string (`postgresql://...`).
3. Set `DATABASE_URL` and `DB_SSL=true` in `backend/.env`.

### 2. Configure & Start Backend

```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env` with your PostgreSQL credentials (either `DB_*` variables or `DATABASE_URL`).

Run migrations and seed sample data:
```bash
npm run db:migrate
npm run db:seed
```

Start the backend server:
```bash
npm run dev
```
The API will run at `http://localhost:5000` (health check: `http://localhost:5000/api/health`).

### 3. Configure & Start Frontend

Open a new terminal:
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## Database Schema (`restaurants`)

| Column | Type | Constraints | Description |
| --- | --- | --- | --- |
| `id` | `INTEGER` | `PRIMARY KEY`, `AUTO INCREMENT` | Unique identifier |
| `name` | `VARCHAR(120)` | `NOT NULL`, indexed | Restaurant name |
| `address` | `TEXT` | `NOT NULL` | Full address |
| `contact` | `VARCHAR(30)` | `NOT NULL` | Contact phone number |
| `email` | `VARCHAR(150)` | `NULL` | Optional email address |
| `cuisine` | `VARCHAR(80)` | `NULL`, indexed | Optional cuisine category |
| `description` | `TEXT` | `NULL` | Optional short description |
| `rating` | `DECIMAL(2,1)` | `NULL` (0.0 – 5.0) | Optional rating |
| `created_at` | `TIMESTAMP` | `NOT NULL`, default now | Creation timestamp |
| `updated_at` | `TIMESTAMP` | `NOT NULL`, default now | Last update timestamp |

### Useful Sequelize Migration Commands (run inside `backend/`)
```bash
npm run db:migrate          # Apply pending migrations
npm run db:migrate:status   # Check migration status
npm run db:migrate:undo     # Roll back the most recent migration
npm run db:seed             # Seed sample restaurant records
npm run db:seed:undo        # Remove seeded records
```

---

## REST API Reference

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/health` | Server health check |
| `GET` | `/restaurants` | List all restaurants (supports `?search=` and `?cuisine=`) |
| `GET` | `/restaurants/:id` | Get a single restaurant by ID |
| `POST` | `/restaurants` | Create a new restaurant |
| `PUT` | `/restaurants/:id` | Update an existing restaurant |
| `DELETE` | `/restaurants/:id` | Delete a restaurant by ID |

### Sample Request Body (`POST` / `PUT`)
```json
{
  "name": "Saffron Courtyard",
  "address": "42 MG Road, Indiranagar, Bengaluru, KA 560038",
  "contact": "+91 80 4123 7890",
  "email": "hello@saffroncourtyard.in",
  "cuisine": "Indian",
  "rating": 4.6,
  "description": "Contemporary North & South Indian dining."
}
```

---

## Testing

Run backend automated API tests:
```bash
cd backend
npm test
```

Verify frontend production build:
```bash
cd frontend
npm run build
```

---

## Pushing to GitHub

1. Create a new empty repository on GitHub (do **not** initialize with a README).
2. Add the remote and push your branch with all phase commits:
```bash
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

---

## Deployment Guide (Live Link)

### 1. Database — Neon / Render PostgreSQL
- Provision a free PostgreSQL database and copy the **External/Pooled `DATABASE_URL`**.

### 2. Backend — Render Web Service
- Connect your GitHub repo and create a **Web Service**:
  - **Root Directory:** `backend`
  - **Build Command:** `npm install`
  - **Start Command:** `npm run db:migrate && npm start`
  - **Environment Variables:**
    - `NODE_ENV=production`
    - `DATABASE_URL=<your-postgres-connection-string>`
    - `DB_SSL=true`
    - `CORS_ORIGIN=https://<your-frontend-domain>`
- *(Optional)* Run `npm run db:seed` once from the Render Shell to populate sample restaurants.

### 3. Frontend — Vercel (or Netlify / Render Static Site)
- Import your GitHub repo into Vercel:
  - **Root Directory:** `frontend`
  - **Framework Preset:** `Vite`
  - **Build Command:** `npm run build`
  - **Output Directory:** `dist`
  - **Environment Variable:**
    - `VITE_API_URL=https://<your-backend-domain>/api`
- After deployment, update `CORS_ORIGIN` on the backend to match your exact Vercel URL.

---

## License
MIT
