# MediMitra AI Frontend Control

Status: M01 foundation in progress  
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

## Future landing page requirements

Future milestones may build a premium, cinematic, scroll-driven landing page with this narrative: human-centered hero, information complexity, report transformation, medication schedule, regional language, multi-agent coordination, web/voice/WhatsApp connectivity and final call to action. The report transformation is synthetic. Native scrolling, keyboard navigation, reduced motion and mobile fallbacks are required. M01 does not implement these scenes.

## Git checkpoint policy

Use focused feature branches. Review the actual diff before committing. Do not force-push or commit secrets. This M01 branch is not committed or pushed by this task.
