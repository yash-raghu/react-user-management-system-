# User Management Dashboard

A full-stack dashboard project for managing user records, featuring a React frontend and an Express/MySQL backend.

> **Repository status:** The application source has been restored into `src/`, `backend/` and `public/` from the original [source reference](PROJECT_CODE_REFERENCE.txt). A local MySQL database and private environment configuration are required.

## Features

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

## Running locally

**Prerequisites:** Node.js (compatible with the installed Vite version), npm, and MySQL.

1. Clone the project and install dependencies:

   ```bash
   git clone https://github.com/yash-raghu/react-user-management-system-.git
   cd react-user-management-system-
   npm ci
   cd backend
   npm install
   ```

2. Create a dedicated local MySQL database using `backend/schema.sql`. The legacy `backend/database.sql` is preserved for reference but is not used by the current authentication implementation.
3. Copy `backend/.env.example` to `backend/.env` and enter your own local database credentials and a long random JWT secret. Never commit the `.env` file.
4. Start the backend from `backend/` with `npm start`.
5. In another terminal, run `npm run dev` in the root and open the local URL printed by Vite.

## Repository layout

```text
├── backend/    # Express API, MySQL schema, environment example
├── src/        # React pages, components, styles and API client
├── public/     # Static assets
└── PROJECT_CODE_REFERENCE.txt  # Original source snapshot
```

## Project status

The source is restored and setup documentation is included. A full end-to-end test with a configured database has not yet been completed. Treat the application as a development portfolio project rather than a production-ready deployment.
