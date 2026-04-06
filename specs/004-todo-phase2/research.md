# Research: Phase II - Full-Stack Web Todo App

## Decision: Backend Framework & Structure
- **Decision**: FastAPI with SQLModel.
- **Rationale**: Constitution mandates Python REST API. FastAPI is high-performance, follows REST standards, and integrates natively with SQLModel for type safety across API and DB.
- **Alternatives considered**: Flask (rejected for lack of native async and slower dev speed for APIs).

## Decision: Database & Persistence
- **Decision**: Neon Serverless PostgreSQL.
- **Rationale**: Mandated by constitution for Phase II. Provides scalable, cloud-native SQL storage.
- **Alternatives considered**: None (mandated).

## Decision: Authentication
- **Decision**: Better Auth.
- **Rationale**: Mandated by constitution for Phase II. Provides modern, full-stack auth with sign-up/sign-in and session management.
- **Alternatives considered**: None (mandated).

## Decision: Frontend Framework
- **Decision**: Next.js (TypeScript).
- **Rationale**: Mandated by constitution for Phase II. Offers responsive, interactive UI with built-in routing and SEO readiness (even if not strictly needed).
- **Alternatives considered**: None (mandated).

## Decision: Data Ownership
- **Decision**: Filter todos by `user_id` at the database level in all queries.
- **Rationale**: Simplest and most secure way to enforce ownership in a single-tenant data model as required by the spec.
- **Alternatives considered**: Row Level Security (RLS) in Postgres (rejected as overkill for current phase).
