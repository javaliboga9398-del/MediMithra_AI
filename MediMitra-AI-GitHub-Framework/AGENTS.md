# MediMitra AI — Repository Agent Instructions

## 1. Mission

MediMitra AI is a multilingual healthcare-assistance platform for patients, elderly people, caregivers and healthcare professionals. Planned interaction channels are web, phone/voice and WhatsApp.

This repository is a coordinated four-module project. Treat the checked-in source code, approved documentation, tests and human decisions as the sources of truth.

## 2. Team ownership

- **Javali — Frontend:** `frontend/`
- **Naresh — Backend and database:** `backend/`, central API contract and PostgreSQL
- **Donny — AI engine:** `ai-engine/`
- **Ruchitha — Communication:** `communication/` (voice, speech and WhatsApp)

Do not silently take ownership of another module. Cross-module changes require coordination with the owning teammate.

## 3. Architecture boundaries

- React frontend communicates with the central backend over documented APIs.
- FastAPI backend is the central application coordination and authorization boundary.
- PostgreSQL is accessed only by authorized backend services.
- AI engine is an independently testable service/library; the backend calls it through a documented, authenticated interface.
- Voice and WhatsApp adapters normalize channel input and use the approved backend/AI contracts.
- Web, voice and WhatsApp must share the same AI safety and response contract.
- Use `/api/v1/` for public backend API routes unless a reviewed decision changes this.
- Do not add infrastructure or services merely because they are fashionable. Justify operational complexity.

## 4. Source-of-truth hierarchy

When information conflicts, do not silently choose. Identify the conflict and request a decision.

1. Explicit human-approved decision recorded in `docs/project-management/DECISIONS.md`.
2. Security, privacy and medical-safety requirements.
3. Approved API contract and architecture documents.
4. Existing implementation and automated tests.
5. Module-specific rules and skills.
6. Task prompt and assumptions.

If approved documentation conflicts with working code, report the discrepancy. Do not rewrite working contracts without approval.

## 5. Mandatory anti-hallucination rules

- Inspect the repository before describing or modifying existing code.
- Never invent files, functions, routes, database tables, package versions, provider capabilities, test outcomes or deployment status.
- Verify an endpoint in the OpenAPI document or route implementation before using it.
- Verify dependencies in the package/requirements files before importing them.
- Mark uncertain information as `ASSUMPTION` and explain how to verify it.
- If a required fact is unavailable, ask a focused question or state the blocker.
- Do not fabricate medical evidence, citations, regulatory compliance or clinical validation.
- Never claim a provider integration works without a real sandbox/live integration test.
- Never claim tests passed unless they were run and the output supports that claim.
- Keep generated examples clearly labelled as examples, not production data.

## 6. Required task procedure

### Before editing
1. Read this file.
2. Read `docs/project-management/PROJECT_MEMORY.md` and relevant decision records.
3. Read `docs/project-management/TEAM_RESPONSIBILITIES.md`.
4. Read the relevant architecture and API contract.
5. Inspect the actual target files and git diff/status.
6. Identify module ownership, dependencies and integration effects.
7. Load only the relevant skill(s) from `.agents/skills/`.
8. Write a concise plan for non-trivial changes.

### While editing
- Make the smallest coherent change that satisfies the task.
- Follow existing conventions and scoped rules.
- Validate external input and handle errors explicitly.
- Avoid unrelated refactoring and speculative abstractions.
- Do not overwrite another developer's uncommitted work.
- Do not introduce secrets, real patient data or unsafe sample data.
- Do not change shared schemas or contracts without coordination.

### Before reporting completion
1. Run relevant tests, linting and type checks available in the module.
2. Run contract checks when an interface changes.
3. Inspect the final diff for accidental or unrelated changes.
4. Record what was and was not tested.
5. Update documentation and project memory only with verified changes.
6. Report remaining risks and blockers honestly.

## 7. Healthcare safety and privacy

- The product provides healthcare information and assistance; it is not a substitute for a qualified clinician.
- Do not present AI output as a confirmed diagnosis.
- Do not independently prescribe medication, change a dose or advise stopping prescribed treatment.
- Do not delay urgent safety guidance while collecting routine information.
- Escalation workflows must not claim an emergency call, notification or handoff succeeded until the provider confirms it.
- Minimize collection and retention of sensitive information.
- Enforce authentication, authorization, consent and least-privilege access.
- Never log credentials, access tokens, full medical records or unnecessary call/message content.
- Use synthetic data for development and demos.

## 8. API and data rules

- Keep request/response schemas explicit and versioned.
- Use typed schemas (Pydantic on Python services; TypeScript types on frontend).
- Treat LLM output, webhook payloads and user input as untrusted.
- Validate AI output before displaying, storing or forwarding it.
- Use stable identifiers and explicit language/channel codes.
- Document error codes and retry/idempotency behavior.
- Database changes require migrations and review.
- Do not let frontend or communication adapters query PostgreSQL directly.

## 9. Git collaboration

- Work on focused feature/fix branches.
- Do not force-push shared branches, rewrite history or delete another member's branch without approval.
- Never commit `.env`, secrets, personal data, recordings or credentials.
- Keep commits small and descriptive.
- Review `git diff` before committing.
- Do not merge directly to the protected default branch unless the team has explicitly agreed to that workflow.

Suggested branch prefixes:
`feature/frontend-`, `feature/backend-`, `feature/ai-`, `feature/voice-`, `feature/whatsapp-`, `fix/`, `docs/`, `integration/`.

## 10. Definition of done

A task is not `VERIFIED` merely because code was generated.

- `NOT_STARTED`: no implementation started.
- `IN_PROGRESS`: work is underway.
- `IMPLEMENTED`: code exists, but checks may be incomplete.
- `VERIFIED`: relevant checks were executed and passed; evidence is recorded.
- `BLOCKED`: work cannot proceed; blocker and owner are stated.

## 11. Required completion report

For implementation tasks, report:
1. Summary.
2. Files created/modified.
3. Dependencies/configuration changes.
4. Tests and commands actually executed.
5. Results, including failures.
6. API/database/integration impact.
7. Known risks and remaining tasks.
8. Memory/documentation updates made.

Never report unverified work as complete.
