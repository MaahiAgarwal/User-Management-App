# Healthcare & User Management Capstone Project

A full-stack healthcare and user management platform built with a **Next.js (App Router) + TypeScript + Tailwind CSS** frontend and **Node.js + NestJS + TypeScript** backend services backed by **MongoDB (Mongoose)** and **Redis**, with support for AI-assisted FAQ workflows, authentication, CRUD operations, and cloud deployment.

## Architecture Overview

- **Frontend (`Next.js App Router`):** Uses thin entry files (`page.tsx`, `layout.tsx`, `route.ts`), dot-named functional/page modules, Server and Client Component boundaries, reusable UI components, loading/error boundaries (`loading.tsx`, `error.tsx`), custom `404` handling, and SEO metadata.
- **Backend (`NestJS`):** Structured into modular domains (Users/Auth, Directory/CRUD modules, Lab Reports, FAQ / AI FAQ Assistant) using Controllers, Services, DTOs (`class-validator` / `class-transformer`), Guards, Interceptors, Exception Filters, and Swagger/OpenAPI documentation where enabled.
- **Data & Caching Layer:** **MongoDB** (via Mongoose schemas, indexes, pagination, and filtering) for persistent records, and **Redis** (Cache-Aside pattern with TTL and cache invalidation) for caching repeated queries and reducing redundant database or external AI calls.

## Key Features

### Frontend (Next.js App Router)
- **Authentication & Session Handling:** Login and logout flows connected to the backend authentication API, storing session tokens in `httpOnly` cookies, redirecting unauthenticated users away from `/dashboard`, and displaying clear invalid-credential or expired-session feedback.
- **User Directory & CRUD Workflows:** Paginated and searchable user listing, dynamic detail views, user creation/registration, inline editing (`PATCH` / `PUT`), deletion (`DELETE`), confirmation modals, and global notifications.
- **FAQ & Question Assistant (`/faqs`):** Integrates with the FAQ backend service (`FAQ_API_URL`), normalizes responses, deduplicates entries, supports search and category filtering, and allows submitting new questions.
- **Dashboard Workspace (`/dashboard`):** Nested dashboard layout with sidebar navigation, filtering controls, interactive components, and keyboard-accessible focus states.
- **Consistent Navigation & Pastel Theme:** Shared top navigation and dashboard sidebar ordered as `Home`, `About`, `Contact`, `Users` (Directory), `FAQs`, and `Dashboard`, styled with light pastel tokens (`#e8f9fd`, `#fff0f0`, `#effaf3`).
- **States, Error Boundaries & SEO:** Segment loading and error states (`loading.tsx`, `error.tsx`), custom `404` page, route/dynamic metadata, and search indexing support.

### Backend (NestJS, MongoDB & Redis)
- **Auth & Access Control:** Password hashing, JWT-based authentication, route guards, and ownership/role checks.
- **REST APIs & Validation:** Modular CRUD endpoints with DTO validation, query filtering, pagination, unique indexes, and consistent error formatting.
- **AI FAQ & Caching:** AI-powered FAQ answer generation paired with Redis caching (normalized keys, TTL, and list cache invalidation on updates) and graceful fallback when cache or upstream services are unavailable.

## Project Structure (High-Level)

- `app/` — Next.js App Router pages, layouts, route handlers, loading/error boundaries, metadata, and global styles (`globals.css`).
- `components/` — Reusable UI components, navigation/sidebar components, modals, forms, and dot-named feature modules.
- `lib/` — API clients, data normalization and deduplication utilities, validation schemas, and shared types.
- Backend services (NestJS) — Feature modules, controllers, services, DTOs, schemas/entities, guards, interceptors, and exception filters.

## Environment Variables

Set the required variable **names** in `.env.local` (for local frontend development), backend `.env` files, and your hosting/deployment dashboards (never commit secret values to Git):

### Frontend Environment Variables
- `NEXT_PUBLIC_API_BASE_URL` — Base URL for the main backend REST API (authentication and CRUD endpoints).
- `FAQ_API_URL` — Endpoint URL for the FAQ backend service.
- `AUTH_COOKIE_NAME` — Name of the session cookie storing authentication tokens (if configurable).
- `SESSION_SECRET` — Secret used for server-side session/token verification (if applicable).

### Backend Environment Variables (as applicable)
- `PORT` — Port on which the backend service listens.
- `NODE_ENV` — Runtime environment (`development` or `production`).
- `MONGODB_URI` / `MONGO_CONNECTION_STRING` — MongoDB connection string.
- `JWT_SECRET` — Secret key for signing and verifying JWT tokens.
- `REDIS_HOST` / `REDIS_PORT` (or Redis connection URL) — Redis cache configuration.
- `GEMINI_API_KEY` — API key for AI FAQ generation (if enabled).

*(Check `.env.example` in the repository for the exact template keys.)*

## Local Setup & Installation

1. **Install dependencies:**

   ```bash
   npm install