# Implementation Plan: Phase II - Full-Stack Web Todo App

**Branch**: `004-todo-phase2` | **Date**: 2026-04-05 | **Spec**: [specs/004-todo-phase2/spec.md](specs/004-todo-phase2/spec.md)
**Input**: Feature specification from `/specs/004-todo-phase2/spec.md`

## Summary

Implement a full-stack web application for todo management with user authentication and persistent storage. The technical approach involves a FastAPI backend serving a REST API, a Next.js frontend for the web UI, Better Auth for identity management, and Neon Serverless PostgreSQL for data persistence.

## Technical Context

**Language/Version**: Python 3.11+ (Backend), TypeScript/Node.js (Frontend)
**Primary Dependencies**: FastAPI, SQLModel, Better Auth, Next.js, React
**Storage**: Neon Serverless PostgreSQL
**Testing**: pytest (Backend), Jest/React Testing Library (Frontend)
**Target Platform**: Web (Desktop + Mobile Responsive)
**Project Type**: Web Application (Frontend + Backend)
**Performance Goals**: API responses < 500ms, Dashboard load < 1s
**Constraints**: No AI/Agents, No background jobs, Phase isolation (Phase II only)
**Scale/Scope**: Single-user isolation, basic CRUD operations

## Backend Architecture Strategy

1. **Framework Responsibility**: FastAPI will handle all RESTful API requests, validation, and database orchestration. It will serve as the single source of truth for business logic.
2. **Routing & Controllers**: Routes will be modularized in `backend/src/api/v1/`. Each resource (Auth, Todos) will have its own router. Controllers/Services in `backend/src/services/` will contain the core logic to keep routes thin.
3. **Better Auth Integration**: The backend will use Better Auth's middleware to intercept requests, validate session tokens, and inject the `current_user` into the request context.
4. **Data Persistence**: SQLModel will define the schema and handle migrations. Neon PostgreSQL connection pooling will be used for efficiency.
5. **Ownership Handling**: Every database query for todos will explicitly include a `.where(Todo.user_id == current_user.id)` clause to prevent cross-user data leakage.
6. **Error Handling**: Global exception handlers will catch validation errors (422), unauthorized access (401), and resource not found (404), returning standardized JSON error responses.

## Frontend Architecture Strategy

1. **Next.js Structure**: Using the App Router (`frontend/src/app/`). `layout.tsx` will handle global providers (Auth, Theme). `page.tsx` for the main dashboard.
2. **Page Routing**: 
   - `/`: Protected Dashboard (requires auth).
   - `/login`, `/signup`: Public Auth pages.
3. **Components**:
   - `TodoList`: Renders items and handles empty states.
   - `TodoItem`: Individual task with toggle/delete controls.
   - `AuthForm`: Reusable form for login and signup.
4. **Communication**: Using a centralized `apiClient` (Fetch or Axios) with interceptors to include session headers.
5. **Auth State**: Handled via Better Auth's React hooks (`useSession`). Protected routes will use client-side redirects if no session is present.
6. **Responsive UI**: CSS Modules or Tailwind for layout. Flexbox/Grid for mobile-first responsiveness.

## Database Strategy

1. **User Model**: Managed by Better Auth, extended with local metadata if needed.
2. **Todo Model**: `id`, `description`, `is_complete`, `user_id` (FK), `created_at`.
3. **Relationships**: Many-to-one (Todos to User).
4. **Migrations**: Using Alembic (for SQLModel) or Neon's native schema management to ensure repeatable deployments.

## Integration Strategy

1. **Flow**: Frontend client → Next.js Proxy/API client → FastAPI Backend → Neon DB.
2. **Token Flow**: Better Auth handles session cookies/tokens. Frontend sends these with every request to the backend.
3. **Dev Setup**: Docker Compose (optional) or individual terminal processes for backend, frontend, and a local Postgres proxy for Neon.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] **Spec-Driven Development**: Is there an approved spec, and are tasks defined following Constitution → Specs → Plan → Tasks → Implement?
- [x] **Agent Behavior**: Does this plan align with the "no manual coding by humans," "no feature invention," and "no deviation from approved specifications" rules?
- [x] **Phase Governance**: Does this plan respect strict phase scoping, preventing future-phase features from leaking into earlier phases? Is architectural evolution aligned with updated specs and plans?
- [x] **Technology Constraints**: Does this plan adhere to the defined technology stack for the CURRENT phase? Does it strictly avoid technologies reserved for future phases (e.g., no Auth/Web/DB in Phase I; no AI/Agents until Phase III)?
- [x] **Quality Principles**: Does this plan reflect clean architecture, stateless services (where required), clear separation of concerns, and cloud-native readiness?

## Project Structure

### Documentation (this feature)

```text
specs/004-todo-phase2/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
└── tasks.md             # Phase 2 output
```

### Source Code (repository root)

```text
backend/
├── src/
│   ├── models/          # SQLModel definitions
│   ├── api/             # FastAPI routes
│   ├── core/            # Auth integration, DB config
│   └── services/        # Business logic
└── tests/

frontend/
├── src/
│   ├── app/             # Next.js App Router (pages/routes)
│   ├── components/      # UI components (Auth, Todo list)
│   ├── lib/             # API client, Auth state
│   └── types/           # TS definitions
└── tests/
```

**Structure Decision**: Option 2 (Web application) as defined in Phase II requirements.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | N/A | N/A |
