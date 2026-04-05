# Finance Data Processing and Access Control Backend

A complete backend implementation for finance record management, dashboard analytics, and role-based access control.

## Tech Stack

- Node.js + TypeScript + Express
- Mongoose Models + MongoDB
- JWT authentication
- Zod validation
- Vitest + Supertest for API tests

## Features Implemented

- User and role management (`ADMIN`, `ANALYST`, `VIEWER`)
- Active/inactive users (`isActive` enforcement at login)
- Financial record management
  - Create, read, update, soft-delete
  - Filters by type, category, date range
  - Pagination for listing
- Dashboard summary APIs
  - Total income, expenses, net balance
  - Category-wise totals
  - Monthly trends (last 6 months)
  - Recent activity
- Backend access control middleware (auth + RBAC)
- Request validation and structured error responses
- Data persistence with MongoDB via Mongoose models
- Seed data for quick testing

## Role Access Rules

- `VIEWER`
  - Can access dashboard summary
  - Cannot access records APIs
  - Cannot manage users
- `ANALYST`
  - Can read/list records
  - Can access dashboard summary
  - Cannot create/update/delete records
  - Cannot manage users
- `ADMIN`
  - Full user management
  - Full records management
  - Can access dashboard summary

## Project Structure

```text
src/
  app.ts
  server.ts
  config/
  constants/
  lib/
  middleware/
  modules/
    auth/
    users/
    records/
    dashboard/
  routes/
  types/
  utils/
src/models/
  user.model.ts
  financialRecord.model.ts
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Configure environment:

```bash
copy .env.example .env

# Paste your MongoDB connection string in .env
# DATABASE_URL: mongodb+srv://... or mongodb://...
```

3. Seed initial data:

```bash
npm run db:seed
```

4. Start dev server:

```bash
npm run dev
```

Server default URL: `http://localhost:4000`

## Seed Users

- Admin: `admin@finance.local` / `Admin@123`
- Analyst: `analyst@finance.local` / `Analyst@123`
- Viewer: `viewer@finance.local` / `Viewer@123`

## API Endpoints

Base URL: `/api`

### Health

- `GET /health`

### Auth

- `POST /api/auth/login`
- `GET /api/auth/me` (authenticated)

### Users (Admin only)

- `POST /api/users`
- `GET /api/users`
- `GET /api/users/:id`
- `PATCH /api/users/:id`

### Records

- `GET /api/records` (ANALYST, ADMIN)
- `GET /api/records/:id` (ANALYST, ADMIN)
- `POST /api/records` (ADMIN)
- `PATCH /api/records/:id` (ADMIN)
- `DELETE /api/records/:id` (ADMIN, soft delete)

### Dashboard

- `GET /api/dashboard/summary` (VIEWER, ANALYST, ADMIN)

## Example Login Request

```bash
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@finance.local","password":"Admin@123"}'
```

## Error Response Shape

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed",
    "details": {}
  }
}
```

## Tests

Run:

```bash
npm test
```

Covers:

- Admin can create records
- Viewer cannot read records
- Viewer can access dashboard summary

## Assumptions and Tradeoffs

- JWT auth is intentionally simple for assessment purposes.
- Refresh tokens, email verification, and password reset are not implemented.
- Soft-delete is used for records to preserve historical integrity.
- MongoDB is used for cloud/local persistence and flexible document storage.
