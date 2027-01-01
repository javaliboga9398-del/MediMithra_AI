# Module 3 · Multilingual Patient Dashboard

**Owner** Javali · **Status** Ready for frontend review

**Branch** `feature/patient-dashboard`

**Starting and current commit** `ebdbefb3dd714042c2397b1584c08d856f9524e5`

## Summary

Module 3 adds an eight-language patient dashboard to the existing mock onboarding journey. The UI uses the established white, mint, pale blue and dark teal palette. It includes document summaries, verified example schedules, reminder interactions, clarification items, activity and quick actions. It provides labelled previews for future modules.

The branch and base matched the brief. The working tree was clean at entry. No branch switch, stash restore, commit or push was performed.

To review locally, start Vite from `frontend/` with `npm.cmd run dev -- --host 127.0.0.1 --port 5182` and open [login](http://127.0.0.1:5182/auth/login). Continue with the demo profile, choose Patient, acknowledge the demo limits and select Go to Dashboard. Changing the language before or after onboarding uses the same saved preference.

## Routes and integration

| Route | Behavior |
|---|---|
| `/dashboard` | Patient overview after the in-memory mock journey. |
| `/dashboard/reports` | Medical Reports preview, including the upload entry. No file collection or processing. |
| `/dashboard/medications` | Future medication management preview. The dashboard home already displays the example schedule. |
| `/dashboard/assistant` | Explains the planned document-question workflow and states that no model is connected. |
| `/dashboard/history` | Future history preview. |
| `/dashboard/caregivers` | Patient permission and verified backend authorization requirements. No record sharing. |
| `/dashboard/profile` | Fixed fictional profile and future account/settings preview. |
| `/onboarding/dashboard-preview` | Compatibility redirect to `/dashboard`. |

The existing AuthEntry owns the journey across authentication, onboarding and dashboard routes. The welcome link now enters the dashboard. Direct links without a demo identity return to login, missing roles return to role selection and missing acknowledgement returns to consent. These are UI sequence checks, with no production access-control claim.

Caregiver selection produces an authorization preview on all dashboard destinations and never mounts the patient overview or loads its data. Exit demo and home links leave the journey. A reload discards the mock identity and returns to login while retaining only the language preference.

The previous account browser assertion for the Module 3 placeholder now expects the implemented greeting and demo notice. Other landing and account tests remain intact.

## Components and reuse

| Component | Source under `frontend/src/features/dashboard/` |
|---|---|
| DashboardLayout | Sidebar, top header, shared language selector, skip link, mobile modal drawer, exit and home links |
| DashboardPage | Route sequencing, patient/caregiver boundary and future destination previews |
| DashboardHome | Service lifecycle, demo scenario selection, overview counts, quick actions, reminder and review panels |
| Documents, Medications, Activity | Typed summary lists with localized statuses and source identifiers |
| QuickActions | Upload, documents, schedule and assistant entries |
| Navigation catalog | Destination definitions for the sidebar and mobile drawer |

The implementation reuses Brand, Card, Button, the eight-language catalog, `useLanguage`, LanguageSelector, interpolation, account copy for shared labels, local fonts, Lucide icons and semantic story tokens. No package or lockfile change was needed. Dashboard styles are scoped so the landing typography and dialog rules do not affect the application layout.

## Data and service design

The API contract remains draft and contains proposed groups without an approved dashboard schema. `types/dashboard.ts` defines the local DashboardOverview, document, medication, reminder, activity and review view models. `services/api/dashboard.ts` is the future service interface. No shared backend contract was edited.

`services/mock/dashboard-data.ts` creates independent synthetic snapshots. It uses the existing landing instructions for Examples A–D at 08:00, 13:00, 18:00 and 21:00. The two unresolved Example E sources become one clarification item with no time and no scheduled reminder.

The fixed synthetic profile is Ravi, and the demo day is 1 January 2027. The greeting is independent of login credentials and live clock time. Document identifiers and statuses are static fixtures. No AI or actual upload is claimed. Dates use localized presentation with Latin digits. Medicine labels, values and identifiers are preserved.

`services/mock/dashboard.ts` supports sample, empty and simulated error outcomes, a short loading delay and AbortSignal cancellation. Real mode returns an unconfigured result. React ignores aborted or stale results. The accessible Preview data states control exercises these states. Try again restores the sample scenario in mock mode.

Acknowledging or deferring the next reminder updates its status, the upcoming count and the local activity list. It never records ingestion or changes prescription instructions. An unverified item cannot receive either transition. These changes last while the overview is mounted and are reset by navigating away, restoring sample data or ending the journey. No dashboard data, activity or credentials are written to storage.

## Dashboard content

- The overview shows four documents, four verified schedules, two upcoming reminders and one clarification item. These are counts, with no clinical health score.
- Document summaries include localized category names, stable IDs, addition dates, uploaded/processing/explanation/review statuses and preview links.
- The medication list distinguishes upcoming, acknowledged, deferred and needs-verification states. Reminder acknowledgement explicitly does not confirm taking medicine.
- The next reminder panel allows acknowledgement and deferral. On compact layouts, reminder and clarification panels appear before the document/activity column.
- Quick actions link to working, clearly identified preview destinations. Full document upload, medication management and AI assistant modules are outside this task.
- Activity displays synthetic source references and fixed demonstration times. Patient records cannot be exposed through a caregiver choice.

## Language coverage and typography

Dashboard-owned text has 77 keys per locale for English, Telugu, Hindi, Tamil, Kannada, Malayalam, Marathi and Bengali. Unit tests compare exact key sets with English, reject empty or unchanged English values in other locales, check native scripts and match named placeholders. Greeting interpolation preserves `Ravi`. Shared labels reuse the account resources.

Selected language follows the existing report and onboarding preference. Language changes do not reload or reset dashboard state. Document and medicine identifiers remain unchanged. Local Noto Sans Telugu and system Indic fallback families handle the scripts. No additional font downloads were made.

Native-speaker and qualified medical/privacy review remains pending. Functional coverage and visual inspection do not establish translation approval.

## Verification

All six required frontend scripts were run from the actual `frontend/` directory.

| Check | Final result |
|---|---|
| `npm.cmd run lint` | Passed |
| `npm.cmd run typecheck` | Passed |
| `npm.cmd run format:check` | Passed |
| `npm.cmd run test` | 41 passed across 6 files |
| `npm.cmd run build` | Passed. Main JavaScript chunk 598.38 kB, with the existing Vite warning above 500 kB. No warning threshold was changed. |
| `npm.cmd run test:e2e` | 96 passed in 2.8 minutes |
| Framework structure and draft API contract validators | Both passed. These do not validate running backend integration. |

The eleven new unit cases cover all eight locale dictionaries, service outcomes, cancellation and the unverified-reminder boundary. The twenty-two new browser runs exercise all eight dashboards, onboarding entry, data states, reminders, navigation, five viewport widths, caregiver restrictions and keyboard operation. The existing 74 landing and account regressions passed. A final focused dashboard run also passed all 22 tests in 1.0 minute after adding explicit checks that a language switch preserves a reminder acknowledgement and translates its feedback.

Axe found zero violations on the tested dashboard, empty/error and mobile drawer states. Responsive assertions checked document width and content/control bounds at 1440, 1280, 768, 390 and 320 px for every locale. Keyboard checks cover skip navigation, reminder actions, sidebar entry, modal dismissal and focus return. Reduced motion keeps the loader static.

The first browser run exposed an invalid decorative-icon label, indistinguishable complementary landmarks and an unsupported alert role on a heading. These were corrected without suppressing rules. Visual inspection also caught inherited landing heading styles. Dashboard-specific selectors now preserve the compact card hierarchy.

## Screenshots and visual review

The 26 final captures are local Chrome screenshots using desktop and Pixel 5 emulation. Native scripts, long text, status wrapping, focus, card hierarchy and empty/error layouts were inspected.

| Language | Desktop | Mobile |
|---|---|---|
| en | [Desktop](../../../frontend/screenshots/dashboard-en-desktop.png) | [Mobile](../../../frontend/screenshots/dashboard-en-mobile.png) |
| te | [Desktop](../../../frontend/screenshots/dashboard-te-desktop.png) | [Mobile](../../../frontend/screenshots/dashboard-te-mobile.png) |
| hi | [Desktop](../../../frontend/screenshots/dashboard-hi-desktop.png) | [Mobile](../../../frontend/screenshots/dashboard-hi-mobile.png) |
| ta | [Desktop](../../../frontend/screenshots/dashboard-ta-desktop.png) | [Mobile](../../../frontend/screenshots/dashboard-ta-mobile.png) |
| kn | [Desktop](../../../frontend/screenshots/dashboard-kn-desktop.png) | [Mobile](../../../frontend/screenshots/dashboard-kn-mobile.png) |
| ml | [Desktop](../../../frontend/screenshots/dashboard-ml-desktop.png) | [Mobile](../../../frontend/screenshots/dashboard-ml-mobile.png) |
| mr | [Desktop](../../../frontend/screenshots/dashboard-mr-desktop.png) | [Mobile](../../../frontend/screenshots/dashboard-mr-mobile.png) |
| bn | [Desktop](../../../frontend/screenshots/dashboard-bn-desktop.png) | [Mobile](../../../frontend/screenshots/dashboard-bn-mobile.png) |

Focused evidence includes [sidebar](../../../frontend/screenshots/dashboard-sidebar.png), [mobile navigation](../../../frontend/screenshots/dashboard-navigation.png), [recent reports](../../../frontend/screenshots/dashboard-documents.png), [medication schedule](../../../frontend/screenshots/dashboard-medications.png), [quick actions](../../../frontend/screenshots/dashboard-quick-actions.png) and [activity](../../../frontend/screenshots/dashboard-activity.png).

State evidence includes [empty desktop](../../../frontend/screenshots/dashboard-empty-desktop.png), [empty mobile](../../../frontend/screenshots/dashboard-empty-mobile.png), [error desktop](../../../frontend/screenshots/dashboard-error-desktop.png) and [error mobile](../../../frontend/screenshots/dashboard-error-mobile.png).

## Future backend requirements

Naresh must supply approved request and response schemas for authorized profile summaries, document categories and processing states, verified source instructions, reminder states, professional-review references and activity. The existing proposed patient, medical-record and medication route groups may support these capabilities. An aggregate dashboard response is a coordination decision. No new endpoint is assumed implemented.

The backend must own authentication, patient and caregiver grants, record access checks, instruction verification, persisted reminder acknowledgements and provenance. Acknowledgement must remain distinct from ingestion. Recovery and AI responses remain in their respective services. Agree pagination, timestamps, preferred language, error behavior and cancellation before replacing the mock adapter.

## Changed files and Git status

New code is under `src/features/dashboard/`, `src/types/dashboard.ts`, `src/services/api/dashboard.ts`, `src/services/mock/dashboard.ts`, `src/services/mock/dashboard-data.ts` and `e2e/dashboard.spec.ts`. The feature includes eight locale files, seven component/style/catalog files and its unit tests.

Existing changes are limited to AuthEntry, the route configuration, the welcome destination and the account test expectation for the completed dashboard. Frontend development state, control and component registry are updated with this report and evidence.

All changes remain local for Javali’s review. The branch is still `feature/patient-dashboard` at `ebdbefb`. No commit, push, stash restore or backend/AI/shared-contract modification was performed.

## Remaining limitations

The dashboard is a mock demonstration. All future navigation destinations are previews. No real file upload, account session, AI inference, database, caregiver grant, clinical verification or reminder delivery exists. Browser and device emulation do not replace physical-device or assistive-technology testing. Translations and medical terminology await qualified review. The main bundle retains a size warning. No implementation blocker remains for frontend review.
