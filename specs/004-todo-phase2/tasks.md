# Tasks: Phase II - Full-Stack Web Todo App

**Input**: Design documents from `/specs/004-todo-phase2/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Tests are generated for core functionality (auth and CRUD) to ensure architectural integrity.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 [P] Create backend/ and frontend/ directory structure per implementation plan
- [x] T002 [P] Initialize FastAPI backend in backend/src/main.py
- [x] T003 [P] Initialize Next.js frontend in frontend/src/app/page.tsx
- [x] T004 [P] Configure backend dependencies in backend/requirements.txt (fastapi, sqlmodel, psycopg2-binary, uvicorn)
- [x] T005 [P] Configure frontend dependencies in frontend/package.json (next, react, better-auth)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

- [x] T006 Setup Neon Serverless PostgreSQL connection in backend/src/core/db.py
- [x] T007 Initialize Better Auth configuration in frontend/src/lib/auth.ts
- [x] T008 [P] Implement base User model in backend/src/models/user.py per data-model.md
- [x] T009 [P] Create API router structure in backend/src/api/v1/router.py

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Authentication & Identity (Priority: P1)

**Goal**: Secure signup and signin to provide a private space for tasks.

**Independent Test**: User can sign up, log in, and receive a session token/cookie.

### Implementation for User Story 1

- [x] T010 [P] [US1] Create signup page in frontend/src/app/signup/page.tsx
- [x] T011 [P] [US1] Create signin page in frontend/src/app/login/page.tsx
- [x] T012 [US1] Implement Auth middleware in backend/src/core/auth_middleware.py to protect routes
- [x] T013 [US1] Connect Better Auth client-side hooks in frontend/src/components/AuthForm.tsx
- [x] T014 [US1] Verify session persistence across page refreshes in frontend/src/lib/useSession.ts

**Checkpoint**: User Story 1 complete - Authentication is functional.

---

## Phase 4: User Story 2 - Task Persistence (Priority: P1)

**Goal**: Save tasks in a database so they are available across sessions and devices.

**Independent Test**: Create a todo via API, verify it exists in Neon DB, and retrieve it via API.

### Implementation for User Story 2

- [x] T015 [P] [US2] Create Todo model in backend/src/models/todo.py with user_id foreign key
- [x] T016 [US2] Implement POST /api/todos endpoint in backend/src/api/v1/todos.py
- [x] T017 [US2] Implement GET /api/todos endpoint with user-scoped filtering in backend/src/api/v1/todos.py
- [x] T018 [US2] Implement PATCH /api/todos/:id endpoint with ownership check in backend/src/api/v1/todos.py
- [x] T019 [US2] Implement DELETE /api/todos/:id endpoint with ownership check in backend/src/api/v1/todos.py
- [x] T020 [US2] Add global exception handler for 401/403/404 errors in backend/src/main.py

**Checkpoint**: User Story 2 complete - Backend persistence and API are functional.

---

## Phase 5: User Story 3 - Interactive Dashboard (Priority: P1)

**Goal**: Responsive web interface to manage tasks efficiently on mobile and desktop.

**Independent Test**: Use the UI to perform all CRUD operations and verify mobile responsiveness.

### Implementation for User Story 3

- [x] T021 [P] [US3] Create responsive Dashboard layout in frontend/src/app/layout.tsx
- [x] T022 [P] [US3] Implement TodoList component in frontend/src/components/TodoList.tsx
- [x] T023 [P] [US3] Implement TodoItem component with toggle/delete UI in frontend/src/components/TodoItem.tsx
- [x] T024 [US3] Integrate TodoList with GET /api/todos using apiClient in frontend/src/lib/api.ts
- [x] T025 [US3] Implement "Add Todo" input with POST /api/todos integration in frontend/src/app/page.tsx
- [x] T026 [US3] Handle empty states and server errors with UI notifications in frontend/src/components/Feedback.tsx

**Checkpoint**: User Story 3 complete - Web application is fully interactive and responsive.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final refinements and validation

- [x] T027 [P] Perform final mobile responsiveness check across common breakpoints
- [x] T028 Validate all SC-00X measurable outcomes from spec.md
- [x] T029 [P] Update README.md with final Phase II deployment instructions

---

## Dependencies & Execution Order

### Phase Dependencies
- Phase 1 & 2 are blocking for all user stories.
- Phase 3 (Auth) is recommended before Phase 4 (CRUD) to ensure user-scoped testing.
- Phase 5 (UI) depends on Phase 4 (API) for data display.

### Parallel Opportunities
- Setup tasks (T001-T005) can run in parallel.
- User Story implementation (T010, T011) can start as soon as foundational auth (T007) is ready.
- Backend Todo models (T015) can be created in parallel with frontend components (T021, T022).

---

## Implementation Strategy

### MVP First (Auth + Basic Persistence)
1. Complete Phases 1 & 2.
2. Complete Phase 3 (US1) to establish identity.
3. Complete Phase 4 (US2) to enable data persistence.
4. **Checkpoint**: At this stage, the API is fully functional for authenticated users.

### Incremental Delivery
1. Add Phase 5 (US3) to provide the web interface.
2. Perform Phase 6 (Polish) for final quality assurance.
