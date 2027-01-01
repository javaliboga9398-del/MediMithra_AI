# Module 2 · Authentication & Onboarding

**Frontend owner** Javali · 1 January 2027 · Frontend owner approved Git checkpoint

**Branch** `feature/authentication-onboarding` in [MediMithra_AI](https://github.com/javaliboga9398-del/MediMithra_AI)

**Base and current HEAD** `b3c479d6da4b767b97dfb44137f2220f799cbc50`

## Executive summary

Both landing calls to action open a working, explicitly simulated account journey. Visitors can still use the public story without registering. Login, registration and a one-click demo lead to role selection, separate consent choices, welcome and a clearly labelled dashboard preview. Recovery demonstrates the next step without sending anything. No backend or patient dashboard was built.

The frontend owner subsequently approved the [Git checkpoint](MODULE_02_GIT_CHECKPOINT.md).

**To review**, open [login](http://127.0.0.1:5182/auth/login) while the local preview is running. Choose **Continue with demo profile**, select a role and accept only the demo acknowledgement. Review the choices from Welcome or continue to the preview. **End demo** returns home. To start locally from `frontend/`, run `npm.cmd run dev -- --host 127.0.0.1 --port 5182`.

## Journey and screen evidence

| Route | What to check | Chrome screenshots |
|---|---|---|
| `/` | Explore MediMitra and Try Demo open login. View Demo still opens the film. | [Landing](../../../frontend/screenshots/module2-landing.png) |
| `/auth/login` | Returning user, visibility toggle, test details, registration and recovery links. The old `/auth` link redirects here. | [Desktop](../../../frontend/screenshots/module2-login.png) · [Tablet](../../../frontend/screenshots/module2-tablet.png) · [Mobile](../../../frontend/screenshots/module2-login-mobile.png) · [320 px](../../../frontend/screenshots/module2-small.png) |
| `/auth/register` | Sample name, contact, password and confirmation. No health history. | [Desktop](../../../frontend/screenshots/module2-register.png) · [Mobile](../../../frontend/screenshots/module2-register-mobile.png) · [Errors](../../../frontend/screenshots/module2-errors.png) |
| `/auth/forgot-password` | Sample contact and a simulation explicitly stating that no message was sent. | [Form](../../../frontend/screenshots/module2-recovery.png) · [Outcome](../../../frontend/screenshots/module2-recovery-result.png) |
| `/onboarding/role` | Radio cards have no default selection. Back from privacy keeps the chosen role. | [Patient](../../../frontend/screenshots/module2-patient.png) · [Caregiver](../../../frontend/screenshots/module2-caregiver.png) |
| `/onboarding/consent` | Review, acknowledge, opt in separately, go back or decline and exit. | [English](../../../frontend/screenshots/module2-consent.png) · [Telugu](../../../frontend/screenshots/module2-telugu.png) |
| `/onboarding/welcome` | Selected role, review link and dashboard entry. | [Welcome](../../../frontend/screenshots/module2-welcome.png) |
| `/onboarding/dashboard-preview` | Module 3 placeholder with public sample report and reminder links. | [Preview](../../../frontend/screenshots/module2-preview.png) |

## Architecture and files changed

The existing React, TypeScript, Vite, React Router, Input and Button primitives, Lucide icons, story tokens, local fonts, language list and family portrait are reused. No new dependencies, lockfile changes or media downloads were required. Form validation uses a small typed function and native controls.

| Paths under `frontend/` | Responsibility |
|---|---|
| `src/app/router.tsx`, `src/pages/auth-entry.tsx` | Nested routes and AuthEntry layout. Route changes focus the heading and clear previous form state. |
| `src/components/brand.tsx`, `src/features/landing/LandingPage.tsx`, `src/features/landing/interactions.css` | Extracted the existing Brand, updated entry links and removed obsolete placeholder styling. |
| `src/features/auth/AccountForms.tsx`, `validation.ts` | AccountForm and AccountField handle visibility, busy state, field guidance, errors and recovery. |
| `src/features/auth/Onboarding.tsx`, `flow.ts` | Progress, RoleSelection, Consent, Welcome, route sequencing and typed outlet context. |
| `src/features/auth/copy.ts`, `account.css` | English and Telugu strings and responsive account styling. |
| `src/types/account.ts`, `src/services/api/account.ts`, `src/services/mock/account.ts` | Synthetic identity, role, consent event, local service interface and mock implementation. |
| `src/features/auth/account.test.ts`, `e2e/account.spec.ts`, `e2e/interactions.spec.ts` | New unit and browser coverage plus updated CTA expectations. |
| `screenshots/module2-*.png` | 16 local browser captures linked above. |

Documentation updates include this report, [development state](../DEVELOPMENT_STATE.md), [frontend control](../MASTER_FRONTEND_CONTROL.md), [registry](../COMPONENT_REGISTRY.md) and [Javali’s tracker section](../../project-management/TASK_TRACKER.md).

## Form and mock behavior

- Contact accepts a syntactically valid email or a 10-digit Indian mobile number starting with 6–9. A number can exercise validation, registration and recovery. The sole successful returning-user fixture uses email.
- Registration checks a 2–80 character name with letters, a password of at least 10 characters with a letter and number, and exact confirmation. Login requires a nonblank password. The first invalid field gets focus and its message is associated by ID.
- **View demo login details** exposes the public synthetic pair `ravi@example.test` and `DemoOnly123!`. A different valid pair shows a mismatch. Use `offline@example.test` to simulate a connection failure. Requests have a 500 ms simulated delay and disable form controls while pending.
- Registration returns a fixed synthetic identity. It cannot create reusable credentials. Passwords stay within the transient form and mock call. The app writes no account data to browser storage, URLs or logs and creates no token. Browser password managers are outside app control. Use fictional details only.
- A refresh or exit discards the journey. Direct onboarding links without a demo identity return to login. These client-side checks only sequence screens. Real mode reports that the service is unavailable.

## Consent and access

All four controls start unchecked. Only acknowledging the limits of the demo is required. Document processing, WhatsApp reminders and phone calls are independent and optional. The screen describes sensitive reports, prescriptions, AI limitations, patient permission and identity checks. Privacy and terms are labelled pending approval.

The in-memory event contains a synthetic subject, selected role, acknowledgement, three preference flags, ISO timestamp and simulation flag. Users can review submitted choices. Edits invalidate the earlier event and switching roles clears it. Caregiver selection provides no access to records. No documents, messages or calls are processed.

## Verification

All six frontend commands ran from `frontend/` on 1 January 2027.

| Check | Final result |
|---|---|
| `npm.cmd run lint` | Passed |
| `npm.cmd run typecheck` | Passed |
| `npm.cmd run format:check` | Passed |
| `npm.cmd run test` | 20 passed across 4 files, including 7 new account tests |
| `npm.cmd run build` | Production build passed |
| `npm.cmd run test:e2e` | 54 passed in 1.1 minutes, including 14 new account runs and 40 existing regression runs |
| `python scripts/validate_project.py` and `python scripts/check_api_contract.py` from the project root | Both passed. These validate the framework and draft contract only. |

Playwright ran Chrome desktop and Pixel 5 emulation. The responsive assertions checked registration errors, login, role selection, consent and welcome at 1440, 1280, 768, 390 and 320 px. No horizontal overflow was detected in the checked controls. Long forms scroll vertically. Browser checks covered keyboard-only onboarding, reduced motion, error recovery, consent review and decline, role changes and refresh. Synthetic login values were absent from the inspected storage, cookies, URL, history state, requests and console.

Axe reported zero violations on the tested account states, including login, registration with and without errors, recovery, role selection, consent in both languages, welcome and dashboard preview. This is automated evidence only.

Earlier runs exposed a reset during navigation, a transient Continue button contrast issue and a Telugu accessible-name mismatch. The reset now runs when leaving setup, the button changes colors immediately and the Telugu link name includes the visible brand. An existing desktop report-language test also timed out once and passed on both subsequent full runs without changing that scene or its test.

The English and Telugu selector keeps the chosen language across account steps. All account keys have Telugu text and use the local Noto Sans Telugu font. The public report retains its eight languages. Telugu copy still needs qualified language review. The account selector is local to this journey.

## Production dependencies and limitations

The [draft contract](../../api/API_CONTRACT.md) proposes an authentication route group without approved account, recovery, session, role or consent schemas. The typed service is a local interface. No API paths were invented and the shared contract was left unchanged.

Naresh’s FastAPI implementation must own user creation, password verification, sessions and token or cookie handling, authorization, recovery, caregiver grants and consent persistence. Agree request and response types, error handling, identity checks, consent versioning and withdrawal before integration. Approved privacy and terms documents, reviewed translations, physical-device and assistive-technology checks remain outstanding. Module 3 owns the patient dashboard.

## Implementation handoff status before Git checkpoint

Changes remain local and unstaged for Javali’s review. No branch switch, commit or push. Three existing `screenshots/eleven-*.png` files (aligned, grid, poster) and the outer `MediMitra_AI_Hackathon_5Slides.pptx` were already untracked and were left alone.
