---
trigger: glob
globs: "backend/**/*.py"
description: FastAPI, authorization, database, migration and API contract rules.
---

# Backend Rules

- Inspect existing application structure and dependencies before coding.
- Separate routers, schemas, services, models and integration adapters.
- Use Pydantic validation for request/response boundaries.
- Enforce authorization on every patient-specific resource; do not trust a client-supplied patient ID.
- Use SQLAlchemy according to existing project conventions.
- Use migrations for schema changes; do not rely on manual production SQL edits.
- Use transactions for multi-step data changes where appropriate.
- Keep secrets in environment/configuration management.
- Use consistent HTTP status and error formats.
- Document routes in OpenAPI and update `docs/api/API_CONTRACT.md`.
- Add tests for validation, authorization and expected failure paths.
- Never log secrets or unnecessary medical content.
