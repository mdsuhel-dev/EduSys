# EduSys

EduSys is a React, Express, PostgreSQL, and Kysely monorepo for authentication and future education modules.

## Project structure

```text
EduSys/
├── frontend/                 React 19 + Vite frontend
│   └── src/
│       ├── api/              HTTP API clients
│       ├── components/       Reusable UI components
│       ├── context/          Application providers
│       ├── pages/            Route-level screens
│       ├── routes/           Protected and guest route guards
│       └── styles/           Global styles and themes
├── backend/                  Express API
│   └── src/
│       ├── api/              HTTP route and response boundary
│       ├── common/           JWT and password utilities
│       ├── config/           Environment and database configuration
│       ├── database/         Kysely types and repositories
│       ├── middleware/       Authentication and authorization middleware
│       └── modules/          Feature modules
│           ├── auth/         Login, signup, session, and verification
│           └── email/        SMTP and OTP implementation
└── shared/                   Contracts used by frontend and backend
    └── src/
        ├── api/              API routes and response types
        └── auth/             Auth DTOs, schemas, and user types
```

## Prerequisites

- Node.js 24 or newer
- npm 11 or newer
- PostgreSQL 17 or newer
- A Gmail account with an app password for email verification

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy the environment templates:

   ```bash
   copy backend\.env.example backend\.env
   copy frontend\.env.example frontend\.env
   ```

3. Create the PostgreSQL database and `users` table. The application expects the `users` table shape described by `backend/src/database/db.types.ts`.

4. Start the backend:

   ```bash
   npm run dev --workspace=backend
   ```

5. Start the frontend:

   ```bash
   npm run dev --workspace=frontend
   ```

Frontend: `http://localhost:5173`

Backend: `http://localhost:5000`

## Available auth endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/api/auth/login` | Authenticate a user |
| POST | `/api/auth/signup` | Create a user |
| POST | `/api/auth/logout` | Clear the authentication cookie |
| GET | `/api/auth/me` | Restore the current session |
| POST | `/api/auth/email/send-verification` | Send a six-digit verification OTP |
| POST | `/api/auth/email/verify` | Verify the current user's email |

Authentication uses an HTTP-only cookie named by `COOKIE_NAME`. Protected server routes can use `authenticate` middleware and `authorize` for role checks.

## Shared contracts

Types and Zod schemas used by both applications live in `shared/`. Frontend and backend import contracts through `@saas/shared`. This prevents route, DTO, role, status, and response types from drifting between applications.

## Production checklist

- Replace every example secret with a cryptographically secure value.
- Use HTTPS and set `NODE_ENV=production`.
- Restrict CORS to an explicit production frontend origin.
- Configure PostgreSQL credentials outside source control.
- Replace the in-memory OTP cache with Redis or a database-backed store.
- Add migrations and automated database setup.
- Add rate limiting, security headers, request logging, and refresh-token rotation before production.
