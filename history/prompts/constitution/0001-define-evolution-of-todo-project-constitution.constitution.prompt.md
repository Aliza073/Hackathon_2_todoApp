---
id: 0001
title: Define Evolution of Todo Project Constitution
stage: constitution
date: 2026-03-31
surface: agent
model: unspecified
feature: none
branch: (not a git repository based on initial context. Assuming current branch is main for placeholder)
user: TEXON-WARE
command: /sp.constitution
labels: ["constitution", "project-setup"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - .specify/memory/constitution.md
  - .specify/templates/plan-template.md
tests:
  - none
---

## Prompt

/sp.constitution Create a single global constitution for the entire "Evolution of Todo" project
covering Phase I through Phase V.

This constitution must define:

1. Spec-Driven Development as mandatory
   - No agent may write code without approved specs and tasks
   - All work must follow: Constitution → Specs → Plan → Tasks → Implement

2. Agent Behavior Rules
   - No manual coding by humans
   - No feature invention
   - No deviation from approved specifications
   - Refinement must occur at spec level, not code level

3. Phase Governance
   - Each phase is strictly scoped by its specification
   - Future-phase features must never leak into earlier phases
   - Architecture may evolve only through updated specs and plans

4. Technology Constraints
   - Python for backend
   - Next.js for frontend (later phases)
   - FastAPI, SQLModel, Neon DB
   - OpenAI Agents SDK, MCP
   - Docker, Kubernetes, Kafka, Dapr (later phases)

5. Quality Principles
   - Clean architecture
   - Stateless services where required
   - Clear separation of concerns
   - Cloud-native readiness

This constitution must remain stable across all phases
and act as the supreme governing document for all agents.

## Response snapshot

The constitution for the "Evolution of Todo" project has been created and the relevant templates have been updated.

## Outcome

- ✅ Impact: The global constitution for the "Evolution of Todo" project has been successfully defined, outlining core principles, agent behavior rules, phase governance, technology constraints, and quality principles. The `plan-template.md` was updated to include a "Constitution Check" section reflecting these new principles.
- 🧪 Tests: none
- 📁 Files:
  - .specify/memory/constitution.md
  - .specify/templates/plan-template.md
- 🔁 Next prompts: Continue with project development based on the defined constitution.
- 🧠 Reflection: The process successfully defined the project constitution and propagated the changes to a key template. The failure of the bash script highlighted the need to robustly implement agent-native fallbacks for script execution.

## Evaluation notes (flywheel)

- Failure modes observed: The `create-phr.sh` bash script failed on a Windows environment, requiring fallback to agent-native PHR creation.
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): Enhance `create-phr.sh` to be platform-agnostic or ensure the agent always uses the agent-native fallback for PHR creation when `run_shell_command` with `.sh` scripts fails on non-Unix environments.
