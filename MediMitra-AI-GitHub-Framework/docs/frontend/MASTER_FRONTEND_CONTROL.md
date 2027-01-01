# MediMitra AI Frontend Control

Status: Module 3 Patient Dashboard ready for frontend review

Owner: Javali  
Scope: `MediMitra-AI-GitHub-Framework/frontend/`

## Authority and ownership

Frontend work follows the repository `AGENTS.md`, frontend and security rules, project memory, approved decisions, frontend architecture and API contract. The API contract remains draft. Frontend changes stay inside `frontend/` unless an integration decision is approved. Synthetic data is mandatory during development.

## Workflow and gates

1. Inspect the actual repository and relevant contracts before editing.
2. Implement the smallest typed change inside the frontend boundary.
3. Keep network access in `services/`, use explicit loading/error/empty/success states and protect sensitive content.
4. Run format, lint, typecheck, unit, build and applicable browser/accessibility checks.
5. Record evidence in `DEVELOPMENT_STATE.md`, `COMMIT_LEDGER.md` and milestone reports.
6. A milestone is `VERIFIED` only when its checks have run and evidence is recorded.

## Mock-first development

M01 defaults to `VITE_API_MODE=mock`. Real API mode must fail clearly until an approved backend contract and implementation exist. Mock data is deterministic and synthetic. The frontend must not invent backend routes, query PostgreSQL or present AI output as diagnosis.

## 21st.dev component policy

Use editable source from shadcn/ui or reviewed 21st.dev components. Record source, author, license, revision, dependencies, modifications, accessibility evidence and tests in `COMPONENT_REGISTRY.md`. Reject unclear licenses, unsupported Next.js APIs, paid dependencies without approval, unnecessary animation libraries, hardcoded conflicting themes and inaccessible or non-responsive components.

## Healthcare safety and accessibility

Use plain language, large controls, visible focus, keyboard operation and responsive layouts. Honor `prefers-reduced-motion` and provide static mobile fallbacks. Never make diagnosis, prescription, emergency handoff or clinical-validation claims. Keep health content synthetic and minimize logs and browser storage.

## Current frontend scope

The approved public story remains at `/`. Preserve its scenes, eight report languages, local assets and keyboard and reduced-motion paths. The M01 foundation remains at `/foundation`.

The [Module 2 journey](reports/MODULE_02_AUTHENTICATION_ONBOARDING_REPORT.md) starts at `/auth/login`. The [multilingual enhancement](reports/MODULE_02_MULTILINGUAL_ENHANCEMENT_REPORT.md) shares the eight report languages and saves only the selected language. Keep demo identities, role and consent in memory only. Frontend route sequencing provides no authorization. The team must agree the FastAPI contract and policies before connecting accounts, recovery, consent or caregiver access. The [Module 3 dashboard](reports/MODULE_03_PATIENT_DASHBOARD_REPORT.md) is implemented with synthetic data and preview destinations. Its reminder interactions never confirm ingestion. Caregiver selection remains an authorization preview without patient records.

## Git checkpoint policy

Use focused feature branches. Review the actual diff before committing. Do not force-push or commit secrets. Javali explicitly approved the Module 2 commit and push to `feature/authentication-onboarding`. The [checkpoint record](reports/MODULE_02_GIT_CHECKPOINT.md) lists its scope.

## Module 3 review boundary

The dashboard branch stays at `feature/patient-dashboard` until Javali reviews the completed implementation. No commit or push is authorized for this implementation task. Landing, account and dashboard languages share the existing preference. Backend contracts and future full feature modules remain separate work.
