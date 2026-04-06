---
id: 0002
title: Update global constitution for Phase II requirements
stage: constitution
date: 2026-04-05
surface: agent
model: gemini-2.0-flash-exp
feature: none
branch: main
user: current
command: /sp.constitution
labels: [constitution, phase-ii, tech-matrix]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - .specify/memory/constitution.md
 - .specify/templates/plan-template.md
tests:
---

## Prompt

/sp.constitution Amend the global constitution technology matrix to reflect Phase II requirements as follows:

Phase II:
- Backend: Python REST API
- Database: Neon Serverless PostgreSQL
- ORM/Data layer: SQLModel or equivalent
- Frontend: Next.js (React, TypeScript)
- Authentication: Better Auth (signup/signin)
- Architecture: Full-stack web application

Phase I remains:
- In-memory console application only

Phase III and later:
- Advanced cloud infrastructure, agents, AI, orchestration

Rules:
- Authentication is allowed starting Phase II
- Web frontend is allowed starting Phase II
- Neon PostgreSQL is allowed starting Phase II
- No AI or agent frameworks until later phases

This amendment must preserve phase isolation and act as the authoritative technology policy.

## Response snapshot

The global constitution was updated to version 0.2.0, incorporating the Phase II technology matrix and strict phase isolation rules. Principle IV (Technology Constraints) now explicitly defines stacks for Phases I, II, and III+. Phase-specific rules were added to prohibit Auth, Web Frontends, and Neon DB in Phase I, and AI/Agent frameworks until Phase III. The `plan-template.md` was also updated to align its "Constitution Check" with these new rules.

## Outcome

- ✅ Impact: Major (Constitution v0.2.0)
- 🧪 Tests: N/A
- 📁 Files: Updated constitution and plan template.
- 🔁 Next prompts: Continue with Phase I or start Phase II planning.
- 🧠 Reflection: The phase-based structure in the constitution provides clear guardrails for agents.

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): PASS
- Prompt variant (if applicable): null
- Next experiment (smallest change to try): null
