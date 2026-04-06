<!--
Version change: 0.1.0 --> 0.2.0
Modified principles:
  - IV. Technology Constraints (Expanded with Phase-specific matrices)
  - III. Phase Governance (Clarified phase isolation)
Added sections:
  - Phase-Specific Technology Matrix
  - Phase-Specific Rules
Templates requiring updates:
  - .specify/templates/plan-template.md: ✅ updated (aligned "Technology Constraints" section)
  - .specify/templates/spec-template.md: ✅ updated (no changes needed)
  - .specify/templates/tasks-template.md: ✅ updated (no changes needed)
Follow-up TODOs:
  - None
-->
# Evolution of Todo Constitution

## Core Principles

### I. Spec-Driven Development (Mandatory)
No agent may write code without approved specs and tasks. All work must follow: Constitution → Specs → Plan → Tasks → Implement.

### II. Agent Behavior Rules
No manual coding by humans. No feature invention. No deviation from approved specifications. Refinement must occur at spec level, not code level.

### III. Phase Governance
Each phase is strictly scoped by its specification. Future-phase features must never leak into earlier phases. Architecture may evolve only through updated specs and plans. Phase isolation is mandatory; features from Phase N+1 cannot be implemented in Phase N.

### IV. Technology Constraints
The project follows a strict phase-based technology evolution. Agents MUST NOT use technologies designated for later phases in earlier ones.

#### Phase I: In-Memory Console
- **Architecture**: Single-process console application.
- **Storage**: In-memory only (no persistence).
- **Frontend**: CLI / Terminal.
- **Backend**: Python standard library.

#### Phase II: Full-Stack Web
- **Architecture**: Full-stack web application.
- **Backend**: Python REST API (FastAPI preferred).
- **Database**: Neon Serverless PostgreSQL.
- **ORM/Data Layer**: SQLModel or equivalent.
- **Frontend**: Next.js (React, TypeScript).
- **Authentication**: Better Auth (signup/signin).

#### Phase III and later: Advanced & AI
- **Architecture**: Distributed cloud infrastructure.
- **Intelligence**: Agents, AI orchestration, OpenAI Agents SDK, MCP.
- **Infrastructure**: Docker, Kubernetes, Kafka, Dapr.

### V. Quality Principles
Clean architecture. Stateless services where required. Clear separation of concerns. Cloud-native readiness.

## Phase-Specific Rules

1. **Authentication**: Strictly prohibited in Phase I. Allowed starting Phase II.
2. **Web Frontend**: Strictly prohibited in Phase I. Allowed starting Phase II.
3. **Neon PostgreSQL**: Strictly prohibited in Phase I. Allowed starting Phase II.
4. **AI/Agent Frameworks**: Strictly prohibited in Phase I and Phase II. Allowed starting Phase III.

## Governance
This Constitution supersedes all other project practices and documentation. Amendments require formal documentation, approval by project stakeholders, and a clear migration plan for any affected systems or processes. All pull requests and code reviews must verify compliance with these principles. Justification is required for any perceived complexity.

**Version**: 0.2.0 | **Ratified**: 2026-03-31 | **Last Amended**: 2026-04-05