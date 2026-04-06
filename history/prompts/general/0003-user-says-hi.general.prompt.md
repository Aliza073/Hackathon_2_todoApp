---
id: 0003
title: User says hi
stage: general
date: 2026-04-04
surface: agent
model: Gemini 1.5 Pro
feature: none
branch: main
user: TEXON-WARE
command: none
labels: ["greeting", "initialization"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - history/prompts/general/0003-user-says-hi.general.prompt.md
tests:
  - none
---

## Prompt

hi

## Response snapshot

Hello! I am ready to assist you with your Spec-Driven Development tasks.

**Surface:** Senior Software Engineer / SDD Expert.
**Success Criteria:** Provide expert guidance and execution of development tasks according to project rules.

**Constraints:**
- Adhere strictly to the `GEMINI.md` rules and `constitution.md`.
- Ensure all changes are small, testable, and reference code precisely.
- Maintain the Prompt History Record (PHR) for every interaction.

**Follow-ups & Risks:**
- Please provide a directive or inquiry to begin (e.g., starting a new feature or reviewing a spec).
- Ensure any architectural changes are discussed before implementation.

## Outcome

- ✅ Impact: Low (Greeting only)
- 🧪 Tests: None
- 📁 Files: history/prompts/general/0003-user-says-hi.general.prompt.md
- 🔁 Next prompts: Awaiting user directive for next task.
- 🧠 Reflection: User started the session with a greeting. Recording is complete.

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): n/a
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): n/a
