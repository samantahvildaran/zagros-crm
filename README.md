# Zagros CRM

Zagros CRM is a sales and operations system for customers, quotes, inventory, finance, campaigns, and support. This repository contains the current working applications:

| Folder | Role | Local URL |
| --- | --- | --- |
| `crm-backend` | NestJS API | `http://localhost:3000/api` |
| `crm-admin-panel` | Next.js admin panel | `http://localhost:3001` |
| `crm-user-panel` | React user application | `http://localhost:3002` |

Local deployment scripts, environment files, database exports, and start scripts that contain credentials are not included.

## Features

### Admin panel

- Customers, credits, quotes, sales, leads, and reservations
- Products, prices, packages, imports, and operations
- Sales employees, permissions, and settings
- Finance reports and wallets
- Campaigns, communications, and support
- Calendar, activities, and mobile admin views

### User application

- Sign-in and account pages
- CRM, sales documents, and ecommerce workflows
- Quotes, follow-ups, and customer tools
- Reports and dashboards

### Backend

- NestJS REST API with the `/api` prefix
- PostgreSQL and TypeORM migrations
- JWT authentication and admin permissions
- SMS providers, including IranPayamak, Kavenegar, MeliPayamak, and SMS.ir
- Wallet, loyalty, and AI credit flows
- VoIP endpoints
- Optional Redis connection

## Tech stack

| Layer | Technology |
| --- | --- |
| Admin panel | Next.js, React, TypeScript |
| User application | React, TypeScript, Vite |
| Backend | Node.js 22, NestJS, TypeORM |
| Database | PostgreSQL |

## Requirements

- Node.js 22
- PostgreSQL
- Redis, if enabled in the backend environment

## Local setup

### 1. Backend

```bash
cd crm-backend
cp .env.example .env
npm install
```

On Windows, use `copy` instead of `cp`.

Set the database, JWT, admin, SMS, and AI values in `crm-backend/.env`. Then run migrations and start the API:

```bash
npm run migration:run
npm run start:dev
```

The API listens on `http://localhost:3000/api` by default.

### 2. Admin panel

Create `crm-admin-panel/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
ADMIN_BACKEND_API_URL=http://localhost:3000/api
PORT=3001
```

Then:

```bash
cd crm-admin-panel
npm install
npm run dev -- -p 3001
```

### 3. User application

```bash
cd crm-user-panel
cp .env.example .env
npm install
npm run dev -- --port 3002
```

Set `VITE_API_URL` to `http://localhost:3000/api`.

You can also build all three applications with `Build-All-Zagros.bat`.

## Environment variables

### Backend

| Variable | Purpose |
| --- | --- |
| `PORT` | API port, default `3000` |
| `DB_*` | PostgreSQL connection |
| `JWT_SECRET` | Access-token secret |
| `JWT_REFRESH_SECRET` | Refresh-token secret |
| `ADMIN_API_KEY` | Admin API key |
| `IRANPAYAMAK_*` | SMS provider settings |
| `AI_API_KEY` | AI provider key |
| `REDIS_URL` | Redis connection |

### Admin panel

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | Public API URL |
| `ADMIN_BACKEND_API_URL` | Server-side admin API URL |
| `ADMIN_API_KEY` | Admin API key, kept server-side |

### User application

| Variable | Purpose |
| --- | --- |
| `VITE_API_URL` | API base URL, including `/api` |
| `VITE_DOCUMENT_COMPANY_NAME` | Company name shown on documents |

Keep real values only in local `.env` files. Do not commit them.

## Tests and builds

Backend:

```bash
cd crm-backend
npm test
npm run build
```

Admin panel:

```bash
cd crm-admin-panel
npm run build
```

User application:

```bash
cd crm-user-panel
npm test
npm run build
```

## Security

- Do not commit `.env` files, database dumps, or deployment credentials.
- Keep JWT secrets, SMS keys, and admin credentials on the server only.
- Change default administrator credentials after installation.
- Restrict CORS origins in a live environment.
