---

description: "Actionable, dependency-ordered tasks.md for the 'Evolution of Todo Phase I' feature."
---

# Tasks: Evolution of Todo Phase I

**Input**: Design documents from `/specs/003-todo-phase1/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, quickstart.md

**Tests**: This task list includes test tasks, as `pytest` was recommended for this project.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root
- Paths shown below assume single project - adjust based on plan.md structure

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure as per `plan.md`.

- [x] T001 Create project root directories: `src/` and `tests/`
- [x] T002 [P] Create `src/core/` for core application logic, `src/cli/` for CLI interaction, and `src/utils/` for helper functions
- [x] T003 Initialize Python environment and install `pytest` for testing
- [x] T004 [P] Create `tests/unit/` for unit tests
- [x] T005 Create `src/main.py` as the application entry point

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [x] T006 [P] Define `Task` dataclass in `src/core/task.py` with `id` (int), `description` (str), `is_complete` (bool)
- [x] T007 Create `src/core/task_manager.py` to manage task collection and ID generation
- [x] T008 Implement `TaskManager` initialization in `src/core/task_manager.py` to hold tasks in a `dict`
- [x] T009 Implement `_generate_unique_id` method in `src/core/task_manager.py` to create unique, positive integer IDs
- [x] T010 [P] Create `tests/unit/test_task.py` for unit tests of the `Task` dataclass
- [x] T011 Create `tests/unit/test_task_manager.py` for unit tests of `TaskManager` initialization and ID generation
- [x] T012 Add basic input validation utility in `src/utils/validation.py` (e.g., for non-empty strings)

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Add Task (Priority: P1) 🎯 MVP

**Goal**: As a user, I want to add a new task to my to-do list so that I can keep track of my work.

**Independent Test**: The system should allow a user to add a task and verify its presence in the task list.

### Tests for User Story 1

- [x] T013 [P] [US1] Create unit test for `TaskManager.add_task` in `tests/unit/test_task_manager.py` covering valid and invalid descriptions
- [x] T014 [US1] Create integration test for CLI "add task" flow in `tests/integration/test_cli.py`

### Implementation for User Story 1

- [x] T015 [US1] Implement `add_task(description: str) -> Task` method in `src/core/task_manager.py`
    - Should generate unique ID, set `is_complete` to `False`.
    - Should validate `description` (non-empty) using `src/utils/validation.py`.
- [x] T016 [US1] Implement CLI function handle_add_task() in src/cli/menu.py
    - Prompts user for task description.
    - Calls `TaskManager.add_task`.
    - Handles successful addition and displays task ID/description.
    - Handles validation errors gracefully.
- [x] T017 [US1] Integrate `handle_add_task()` into the main application loop in `src/main.py`

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - View Task List (Priority: P1)

**Goal**: As a user, I want to view all my tasks so I can see what I need to do.

**Independent Test**: The system should display all added tasks when requested, or a message indicating an empty list.

### Tests for User Story 2

- [x] T018 [P] [US2] Create unit test for TaskManager.get_all_tasks in tests/unit/test_task_manager.py
- [x] T019 [P] [US2] Create integration test for CLI "view task list" flow in `tests/integration/test_cli.py` covering empty and non-empty lists

### Implementation for User Story 2

- [x] T020 [US2] Implement `get_all_tasks() -> List[Task]` method in `src/core/task_manager.py`
    - Should return a list of all tasks currently in memory.
    - Should return an empty list if no tasks exist.
- [ ] T021 [US2] Implement CLI function `handle_view_tasks()` in `src/cli/menu.py`
    - Calls `TaskManager.get_all_tasks`.
    - Formats and displays task details (ID, description, status).
    - Displays a message if the task list is empty.
- [ ] T022 [US2] Integrate `handle_view_tasks()` into the main application loop in `src/main.py`

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Update Task (Priority: P1)

**Goal**: As a user, I want to update an existing task so I can correct or modify its details.

**Independent Test**: The system should allow selecting a task by its ID and changing its description.

### Tests for User Story 3

- [x] T023 [P] [US3] Create unit test for `TaskManager.update_task_description` in `tests/unit/test_task_manager.py` covering valid/invalid IDs and valid/invalid descriptions
- [x] T029 [P] [US4] Create integration test for CLI "delete task" flow in `tests/integration/test_cli.py` covering success and error cases

### Implementation for User Story 3

- [x] T025 [US3] Implement `update_task_description(task_id: int, new_description: str) -> bool` method in `src/core/task_manager.py`
    - Should find task by ID and update its description.
    - Should validate `new_description` (non-empty) using `src/utils/validation.py`.
    - Should return `True` on success, `False` if task not found or validation fails.
- [x] T026 [US3] Implement CLI function `handle_update_task()` in `src/cli/menu.py`
    - Prompts user for task ID and new description.
    - Calls `TaskManager.update_task_description`.
    - Handles success/failure messages (e.g., "Task updated", "Task not found", "Description cannot be empty").
- [x] T027 [US3] Integrate `handle_update_task()` into the main application loop in `src/main.py`

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: User Story 4 - Delete Task (Priority: P1)

**Goal**: As a user, I want to delete a task so I can remove completed or irrelevant items.

**Independent Test**: The system should allow removing a task from the list by its ID.

### Tests for User Story 4

- [x] T028 [P] [US4] Create unit test for `TaskManager.delete_task` in `tests/unit/test_task_manager.py` covering valid/invalid IDs
- [x] T029 [P] [US4] Create integration test for CLI "delete task" flow in `tests/integration/test_cli.py` covering success and error cases

### Implementation for User Story 4

- [ ] T030 [US4] Implement `delete_task(task_id: int) -> bool` method in `src/core/task_manager.py`
    - Should find task by ID and remove it.
    - Should return `True` on success, `False` if task not found.
- [ ] T031 [US4] Implement CLI function `handle_delete_task()` in `src/cli/menu.py`
    - Prompts user for task ID to delete.
    - Calls `TaskManager.delete_task`.
    - Handles success/failure messages (e.g., "Task deleted", "Task not found").
- [ ] T032 [US4] Integrate `handle_delete_task()` into the main application loop in `src/main.py`

**Checkpoint**: All user stories should now be independently functional

---

## Phase 7: User Story 5 - Mark Task Complete / Incomplete (Priority: P1)

**Goal**: As a user, I want to mark tasks as complete or incomplete so I can track my progress.

**Independent Test**: The system should allow toggling the completion status of a task by its ID.

### Tests for User Story 5

- [ ] T033 [P] [US5] Create unit test for `TaskManager.mark_task_complete` and `mark_task_incomplete` in `tests/unit/test_task_manager.py` covering valid/invalid IDs
- [ ] T034 [P] [US5] Create integration test for CLI "mark task status" flow in `tests/integration/test_cli.py` covering success and error cases

### Implementation for User Story 5

- [ ] T035 [US5] Implement `mark_task_complete(task_id: int) -> bool` method in `src/core/task_manager.py`
    - Should find task by ID and set `is_complete` to `True`.
    - Should return `True` on success, `False` if task not found.
- [ ] T036 [US5] Implement `mark_task_incomplete(task_id: int) -> bool` method in `src/core/task_manager.py`
    - Should find task by ID and set `is_complete` to `False`.
    - Should return `True` on success, `False` if task not found.
- [ ] T037 [US5] Implement CLI function `handle_toggle_task_status()` in `src/cli/menu.py`
    - Prompts user for task ID and desired status (complete/incomplete).
    - Calls appropriate `TaskManager` method (`mark_task_complete` or `mark_task_incomplete`).
    - Handles success/failure messages.
- [ ] T038 [US5] Integrate `handle_toggle_task_status()` into the main application loop in `src/main.py`

**Checkpoint**: All user stories should now be independently functional

---

## Final Phase: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories and overall application quality.

- [ ] T039 Implement main application loop and menu display in `src/main.py` using best practices from `research.md` (e.g., clear screen, robust input).
- [ ] T040 Refine CLI input handling in `src/cli/menu.py` for user-friendliness and error messages.
- [ ] T041 Review and refine error handling across `src/core/` and `src/cli/` modules.
- [ ] T042 Ensure all user-facing messages are clear and consistent.
- [ ] T043 Update `quickstart.md` with any final details if necessary.
- [ ] T044 Run all unit and integration tests to ensure full coverage and functionality.
- [ ] T045 Perform a final code review for style, readability, and adherence to Python best practices.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P1)**: Can start after Foundational (Phase 2) - May integrate with US1 but should be independently testable
- **User Story 3 (P1)**: Can start after Foundational (Phase 2) - May integrate with US1/US2 but should be independently testable
- **User Story 4 (P1)**: Can start after Foundational (Phase 2) - May integrate with US1/US2/US3 but should be independently testable
- **User Story 5 (P1)**: Can start after Foundational (Phase 2) - May integrate with US1/US2/US3/US4 but should be independently testable

### Within Each User Story

- Tests MUST be written and FAIL before implementation
- Models before services
- Services before endpoints (or CLI handlers in this case)
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- All tests for a user story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch all tests for User Story 1 together:
Task: "Create unit test for `TaskManager.add_task` in `tests/unit/test_task_manager.py` covering valid and invalid descriptions"
Task: "Create integration test for CLI "add task" flow in `tests/integration/test_cli.py`"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Add User Story 4 → Test independently → Deploy/Demo
6. Add User Story 5 → Test independently → Deploy/Demo
7. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
   - Developer D: User Story 4
   - Developer E: User Story 5
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify tests fail before implementing
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
