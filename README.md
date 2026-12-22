# User Management Dashboard

A full-stack dashboard project for managing user records, featuring a React frontend and an Express/MySQL backend in the included source snapshot.

> **Repository status:** The application source is currently bundled in [PROJECT_CODE_REFERENCE.txt](PROJECT_CODE_REFERENCE.txt), rather than checked in as a complete runnable file tree. The root contains frontend configuration files, but the `src/` and `backend/` directories must be restored before the application can be run.

## Features shown in the source snapshot

- Account registration and login using hashed passwords and JWT-based authentication.
- Protected dashboard routes.
- Create, view, update, and delete user records.
- Search, filter, and paginate users.
- Reusable React components for forms, lists, cards, and pagination.
- MySQL persistence through an Express REST API.

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React, Vite, React Router |
| Backend | Node.js, Express |
| Database | MySQL, mysql2 |
| Authentication | bcryptjs, JSON Web Tokens |
| Tooling | ESLint, npm |

## Architecture

```mermaid
flowchart LR
    A[React dashboard] -->|HTTP requests| B[Express REST API]
    B --> C[JWT authentication]
    C --> D[(MySQL)]
```

## API overview

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/register` | Create an account |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/users` | List users |
| POST | `/api/users` | Create a user |
| PUT | `/api/users/:id` | Update a user |
| DELETE | `/api/users/:id` | Delete a user |

The user-management endpoints require a valid JWT in the source implementation.

## Running locally — prerequisites and restoration

1. Restore the source files from `PROJECT_CODE_REFERENCE.txt` into their original paths. Restore or replace the omitted image asset referenced by the source.
2. Install frontend dependencies with `npm install` from the repository root, then backend dependencies with `npm install` in `backend/`.
3. Set up a local MySQL database with the `users` and `auth_users` tables described in the source reference. The included older SQL schema does not match the current authentication implementation.
4. Create a local backend configuration file using the environment variable names documented in the reference. Use your own database credentials and a private JWT secret.
5. Start the backend with `node server.js` from `backend/`, and the frontend with `npm run dev` from the root.

The current checkout is not runnable without these restoration steps. No live demo or successful build is claimed.

## Next improvements

- Check in the complete source tree and required assets.
- Provide a current database migration and an environment example with placeholders.
- Add automated tests and verify an end-to-end local build.
