<div align="center">

# Express API Starter

**Production-ready Express + TypeScript API starter with JWT authentication, Zod validation, and Prisma ORM.**

[![Node](https://img.shields.io/badge/Node-26+-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)](https://expressjs.com)
[![Zod](https://img.shields.io/badge/Zod-3-2295F9?logo=zod&logoColor=white)](https://zod.dev)
[![Prisma](https://img.shields.io/badge/Prisma-5-2D3748?logo=prisma&logoColor=white)](https://prisma.io)
[![Vitest](https://img.shields.io/badge/Tests-Vitest-6E2C00?logo=vitest&logoColor=white)](https://vitest.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

</div>

## Why this starter

A solid, opinionated foundation for building REST APIs. It gets the boring parts right — type-safe validation, secure password hashing, JWT auth middleware, and a clean layered structure — so you can focus on your business logic, not boilerplate.

## Features

- **TypeScript from day one** — strict mode, ES2022 target, declarative routes and error handling
- **JWT authentication** — register/login issuing 7-day tokens; `authenticate` middleware protects routes
- **Zod request validation** — body, query, and params validated in one place with clear 400 error responses
- **Prisma + PostgreSQL** — typed database access with a single `User` model
- **Security basics** — bcrypt hashing (cost 10), `dotenv` secrets, consistent JSON error shape
- **Health check** — `/health` exposes status, uptime, and timestamp for load balancers and monitors
- **Testing included** — Vitest + Supertest with a passing health suite

## Tech stack

| Layer       | Technology              | Notes                                       |
| ----------- | ----------------------- | ------------------------------------------- |
| Runtime     | Node.js 26+             | ES2022 target, CommonJS build               |
| Language    | TypeScript 5.6          | Strict mode enabled                         |
| Web framework | Express 4              | Lightweight, unopinionated routing          |
| Validation  | Zod 3                   | Schema-first input validation               |
| ORM         | Prisma 5                | PostgreSQL, type-safe client                |
| Auth        | jsonwebtoken, bcryptjs  | JWT (7d), bcrypt cost 10                    |
| Config      | dotenv                  | `.env` loading                              |
| Testing     | Vitest, Supertest       | Unit/integration tests                      |

## Project structure

```
express-api-starter/
├── src/
│   ├── index.ts              # App setup, routes, 404 + error handlers
│   ├── routes/
│   │   ├── auth.ts           # Register, login, me
│   │   ├── users.ts          # Users (list + current profile)
│   │   └── health.ts         # Health check
│   ├── middleware/
│   │   ├── validate.ts       # Zod middleware
│   │   └── auth.ts           # authenticate + signToken
│   └── schemas/
│       └── auth.ts           # Zod schemas for auth endpoints
├── prisma/
│   └── schema.prisma         # Prisma schema (User model)
├── tests/
│   └── health.test.ts        # Health route tests
└── package.json
```

## API endpoints

All responses are JSON. Error responses use `{ "error": "..." }` or `{ "error": "Validation failed", "details": {...} }`.

| Method | Path             | Auth      | Description                                     |
| ------ | ---------------- | --------- | ----------------------------------------------- |
| GET    | `/health`        | Public    | Returns `{ status, uptime, timestamp }`         |
| POST   | `/auth/register` | Public    | Create a user; returns token and user           |
| POST   | `/auth/login`    | Public    | Authenticate; returns token and user            |
| GET    | `/auth/me`       | Required  | Current user profile (`Authorization: Bearer`)  |
| GET    | `/users`         | Public    | List all users (id, email, name, createdAt)     |
| GET    | `/users/me`      | Required  | Current user profile                            |

### Examples

Register:

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"ada@example.com","password":"supersecret123","name":"Ada"}'
```

Login:

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"ada@example.com","password":"supersecret123"}'
```

Get current user:

```bash
curl http://localhost:3000/auth/me \
  -H "Authorization: Bearer <TOKEN>"
```

### Request shapes

Register (`/auth/register`):

```json
{ "email": "string", "password": "min 8 chars", "name": "string optional" }
```

Login (`/auth/login`):

```json
{ "email": "string", "password": "string" }
```

Validation errors return HTTP 400 with flattened Zod issues under `details`.

## Quick start

### 1. Install

```bash
git clone <repo-url> express-api-starter
cd express-api-starter
npm install
```

### 2. Build

```bash
npm run build
```

Compiles TypeScript to `dist/`.

### 3. Start

```bash
npm start
# Server running on port 3000
```

For development with auto-reload:

```bash
npm run dev
```

## Prisma setup

The app uses PostgreSQL. Configure a database and run migrations:

```bash
# 1. Create/configure a PostgreSQL database and set DATABASE_URL in .env
cp .env.example .env

# 2. Generate the Prisma client
npm run prisma:generate

# 3. Create and apply the initial migration (requires a running PostgreSQL)
npm run prisma:migrate
```

Ensure `DATABASE_URL` points to a reachable Postgres instance, e.g.:

```
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/express_api?schema=public"
```

The Prisma client is generated into `node_modules/.prisma/client` and is required before the app can query the database.

## Environment variables

| Variable        | Required | Default                | Description                                   |
| --------------- | -------- | ---------------------- | --------------------------------------------- |
| `DATABASE_URL`  | Yes      | —                      | PostgreSQL connection string                  |
| `JWT_SECRET`    | Yes      | `dev-secret`           | Secret for signing/verifying JWTs (set a strong value in production) |
| `PORT`          | No       | `3000`                 | HTTP server port                              |
| `NODE_ENV`      | No       | —                      | Environment name (e.g. `development`)          |

Copy `.env.example` to `.env` and fill in real values. Never commit `.env` (it's gitignored).

## Testing

```bash
npm test
```

Runs the Vitest suite (`tests/**/*.test.ts`). The health test verifies `/health` returns 200 with the expected payload, is unauthenticated, and confirms unknown routes return 404 JSON.

## License

MIT
---

## Keywords

express, typescript, nodejs, api, rest, prisma, zod, jwt, authentication, middleware, validation, starter-template, backend, web-api
