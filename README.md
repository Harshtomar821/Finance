# Finance Processing API

Production-ready backend API for finance record management with JWT authentication, role-based authorization, and analytics dashboard endpoints.

## Highlights

- Type-safe Node.js backend using TypeScript and Express
- MongoDB persistence via Mongoose models
- JWT auth with RBAC (`ADMIN`, `ANALYST`, `VIEWER`)
- Records CRUD with filtering, pagination, and soft-delete
- Dashboard analytics: totals, category breakdown, monthly trends, recent activity
- Centralized validation and error handling
- Railway-friendly deployment setup

## Tech Stack

- Node.js
- TypeScript
- Express
- MongoDB + Mongoose
- JWT (`jsonwebtoken`)
- Zod
- Vitest + Supertest

## Role Matrix

| Role    | Users APIs | Records Read | Records Write | Dashboard |
| ------- | ---------- | ------------ | ------------- | --------- |
| VIEWER  | No         | No           | No            | Yes       |
| ANALYST | No         | Yes          | No            | Yes       |
| ADMIN   | Yes        | Yes          | Yes           | Yes       |

## Project Structure

```text
src/
  app.ts
  server.ts
  config/
    env.ts
  constants/
  lib/
    mongoose.ts
    jwt.ts
  middleware/
  models/
    user.model.ts
    financialRecord.model.ts
  modules/
    auth/
    users/
    records/
    dashboard/
  routes/
  scripts/
    seed.ts
  types/
  utils/
```

## Environment Variables

Create `.env` from `.env.example` and configure:

```env
DATABASE_URL=mongodb+srv://<user>:<password>@<cluster>/<db>?retryWrites=true&w=majority
PORT=4000
JWT_SECRET=change_me_to_a_secure_secret
JWT_EXPIRES_IN=1d
```

## Local Development

1. Install dependencies

```bash
npm install
```

2. Seed initial data

```bash
npm run db:seed
```

3. Run development server

```bash
npm run dev
```

Health check:

```bash
GET /health
```

## Available Scripts

```bash
npm run dev         # Run in watch mode
npm run build       # Compile TypeScript to dist
npm start           # Run production build
npm run db:seed     # Seed users and sample financial records
npm test            # Run tests
```

## Default Seed Accounts

- Admin: `admin@finance.local` / `Admin@123`
- Analyst: `analyst@finance.local` / `Analyst@123`
- Viewer: `viewer@finance.local` / `Viewer@123`

## API Overview

Base path: `/api`

### Auth

- `POST /api/auth/login`
- `GET /api/auth/me`

### Users (Admin only)

- `POST /api/users`
- `GET /api/users`
- `GET /api/users/:id`
- `PATCH /api/users/:id`

### Records

- `GET /api/records` (`ANALYST`, `ADMIN`)
- `GET /api/records/:id` (`ANALYST`, `ADMIN`)
- `POST /api/records` (`ADMIN`)
- `PATCH /api/records/:id` (`ADMIN`)
- `DELETE /api/records/:id` (`ADMIN`, soft-delete)

### Dashboard

- `GET /api/dashboard/summary` (`VIEWER`, `ANALYST`, `ADMIN`)

## Example Login Request

```bash
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@finance.local","password":"Admin@123"}'
```

## Response Format

Success:

```json
{
  "success": true,
  "data": {}
}
```

Error:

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

## Deployment (Railway)

Recommended Railway settings:

- Build command: `npm run build`
- Start command: `npm start`
- Health check path: `/health`

Required Railway environment variables:

- `DATABASE_URL`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`

Note: Railway injects `PORT` automatically.

## Current Limitations

- No refresh token flow
- No email verification or password reset
- No API versioning yet
- No CI pipeline configured yet

## License

ISC
