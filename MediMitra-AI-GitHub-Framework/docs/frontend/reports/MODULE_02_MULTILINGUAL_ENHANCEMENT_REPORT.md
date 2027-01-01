# Module 2 multilingual enhancement

**Owner** Javali · **Date** 1 January 2027 · **Status** Frontend owner approved Git checkpoint

## Summary and scope

Login, registration, recovery, role selection, consent, welcome and dashboard preview now have complete resources for English, Telugu, Hindi, Tamil, Kannada, Malayalam, Marathi and Bengali. The existing mock services and validation rules are unchanged. The report viewer and account layout share one preference and one select component. The landing page keeps its existing design and English narrative. Its report-language choice carries into account setup.

The current branch is `feature/authentication-onboarding` with base and current HEAD `b3c479d6da4b767b97dfb44137f2220f799cbc50`. At entry the earlier Module 2 source, tests, reports, documentation and screenshots were already uncommitted. Three `eleven-*.png` screenshots and the outer presentation were also untracked. All were preserved. No commit, push or branch change occurred.

## Architecture

The project already uses typed resource objects and an eight-language list in `features/landing/languages.ts`. The account layout previously selected from two resource objects and the report viewer kept its own component state. No i18n package was needed.

- `src/i18n/preference.ts` supplies a React external store. The sole preference key is `medimitra.language`. Storage events update other open tabs. A denied storage API uses memory so the journey remains usable.
- `src/i18n/LanguageSelector.tsx` renders native language names and is shared by account screens and both report views. The existing report wrapper retains its labels and review notice.
- `src/features/auth/locales/` has one resource file per language. English defines the `Copy` shape. The existing `copy.ts` exports remain compatible and register all eight dictionaries with no missing-key English fallback.
- `src/i18n/interpolate.ts` substitutes named values without translating them. The connection-error sample uses `{contact}`, with matching placeholders checked across dictionaries.
- `App` updates document language. The account main element and translated report regions declare their language. The English landing narrative has its own `lang="en"`.
- Language changes update resources in place, leaving form fields, validation IDs, role and current checkbox choices intact. Submitted credentials and consent events stay out of preference storage.

## Localization coverage

Each locale contains 78 account strings. Headings, labels, password controls, navigation, registration success, required and malformed-field errors, password guidance, password mismatch, invalid credentials, loading, simulated outage, service-unavailable state, recovery outcome, role descriptions, consent purposes, policy status, welcome and future dashboard entry are included.

User-entered names, contacts and passwords remain unchanged. MediMitra AI, WhatsApp and public synthetic credentials retain their identifiers. All required non-English resource values contain the corresponding native script.

Required demo acknowledgement remains distinct from optional document, WhatsApp and phone permissions. No option starts checked. The caregiver warning retains patient permission and verified access requirements. Recovery explicitly states that nothing was sent. Privacy and terms remain pending approval.

## Typography and accessibility

The existing account layout and semantic colors remain. Non-English headings use an Indic font stack and relaxed line height. System fallbacks include Nirmala UI and script-specific Noto families. Telugu continues to use the existing bundled Noto Sans Telugu font. No fonts were downloaded, bundled or licensed as part of this enhancement.

Translated content expands vertically. Labels and buttons wrap. The upper utility navigation can wrap without cutting off the selector. Input height accommodates script shaping. Field feedback has a polite live region, existing errors retain linked descriptions and server-style simulation errors retain their alert role.

| Check | Result |
|---|---|
| `npm.cmd run lint` | Passed |
| `npm.cmd run typecheck` | Passed |
| `npm.cmd run format:check` | Passed |
| `npm.cmd run test` | 30 passed across 5 files, including eight locale resource checks and two preference-store checks |
| `npm.cmd run build` | Passed with a 531.66 kB main JavaScript chunk, 160.66 kB gzip. Vite warns above 500 kB. The eight small dictionaries currently load together. No warning threshold was changed. |
| `npm.cmd run test:e2e` | 74 passed in 2.0 minutes across desktop Chrome and Pixel 5 emulation |
| Framework structure and draft API contract validators | Both passed |

The multilingual journeys cover all eight locales through registration, translated required and mismatch errors, patient selection, consent, welcome, returning to consent, reload to login and simulated recovery. A separate test switches through all eight languages with typed values and a displayed error, then checks a caregiver path in Malayalam and Hindi. Another follows a Kannada report choice into login and back, including reload.

Axe reported no violations on login and consent for each locale in both browser projects. Existing keyboard, reduced-motion, password visibility, simulated invalid credentials and outage, caregiver boundaries, consent review, no-credential-persistence, film and eight-language report regression tests passed.

After extending the layout assertions to login, registration errors, role selection, welcome and recovery, the focused multilingual suite passed all 20 runs in 3.9 minutes. These screens and consent were checked in all eight languages at 1440, 1280, 768, 390 and 320 px. The checked account content and controls had no horizontal overflow. Long consent text remains fully available through vertical scrolling. Lint, type checking and formatting passed for the extended tests.

Coverage tests compare exact key sets and named placeholders against English, reject empty strings, raw identifiers and unchanged English values in other locales, and require native-script characters. Tests also exercise cross-tab preference events and denied storage. No keys are resolved through an English fallback.

The initial unit run identified a report selector callback that was skipped by the new shared control. The shared selector now supports the existing controlled report interface. The report’s measurement and safety-text unit regression passed afterward.

## Screenshots

Browser evidence is saved under `frontend/screenshots/`. For each language the suite captures login on desktop and mobile, plus consent at 768 px and 320 px.

| Language | Login desktop | Login mobile | Consent tablet | Consent small mobile |
|---|---|---|---|---|
| en | [View](../../../frontend/screenshots/multilingual-en-login-desktop.png) | [View](../../../frontend/screenshots/multilingual-en-login-mobile.png) | [View](../../../frontend/screenshots/multilingual-en-consent-desktop.png) | [View](../../../frontend/screenshots/multilingual-en-consent-mobile.png) |
| te | [View](../../../frontend/screenshots/multilingual-te-login-desktop.png) | [View](../../../frontend/screenshots/multilingual-te-login-mobile.png) | [View](../../../frontend/screenshots/multilingual-te-consent-desktop.png) | [View](../../../frontend/screenshots/multilingual-te-consent-mobile.png) |
| hi | [View](../../../frontend/screenshots/multilingual-hi-login-desktop.png) | [View](../../../frontend/screenshots/multilingual-hi-login-mobile.png) | [View](../../../frontend/screenshots/multilingual-hi-consent-desktop.png) | [View](../../../frontend/screenshots/multilingual-hi-consent-mobile.png) |
| ta | [View](../../../frontend/screenshots/multilingual-ta-login-desktop.png) | [View](../../../frontend/screenshots/multilingual-ta-login-mobile.png) | [View](../../../frontend/screenshots/multilingual-ta-consent-desktop.png) | [View](../../../frontend/screenshots/multilingual-ta-consent-mobile.png) |
| kn | [View](../../../frontend/screenshots/multilingual-kn-login-desktop.png) | [View](../../../frontend/screenshots/multilingual-kn-login-mobile.png) | [View](../../../frontend/screenshots/multilingual-kn-consent-desktop.png) | [View](../../../frontend/screenshots/multilingual-kn-consent-mobile.png) |
| ml | [View](../../../frontend/screenshots/multilingual-ml-login-desktop.png) | [View](../../../frontend/screenshots/multilingual-ml-login-mobile.png) | [View](../../../frontend/screenshots/multilingual-ml-consent-desktop.png) | [View](../../../frontend/screenshots/multilingual-ml-consent-mobile.png) |
| mr | [View](../../../frontend/screenshots/multilingual-mr-login-desktop.png) | [View](../../../frontend/screenshots/multilingual-mr-login-mobile.png) | [View](../../../frontend/screenshots/multilingual-mr-consent-desktop.png) | [View](../../../frontend/screenshots/multilingual-mr-consent-mobile.png) |
| bn | [View](../../../frontend/screenshots/multilingual-bn-login-desktop.png) | [View](../../../frontend/screenshots/multilingual-bn-login-mobile.png) | [View](../../../frontend/screenshots/multilingual-bn-consent-desktop.png) | [View](../../../frontend/screenshots/multilingual-bn-consent-mobile.png) |

## Review checklist

Implementation and functional review are distinct from qualified language review.

- [x] Every locale has matching canonical keys, nonempty values, native-script text and matching placeholders.
- [x] Validation IDs stay language-independent and displayed errors update on a language change.
- [x] Sample contacts and typed values remain unchanged.
- [x] Role, optional choices and mock navigation retain their behavior.
- [ ] Native speakers review natural phrasing, terminology, gender and readability for older users in each language, including English and Telugu.
- [ ] Qualified healthcare reviewers compare AI limitations and professional-review guidance with the canonical meaning.
- [ ] Privacy and legal reviewers verify consent purposes, voluntary optional choices, pending policies and caregiver authorization in each locale.
- [ ] Reviewers record names, dates and approved wording. No such evidence was provided for this implementation.
- [ ] Validate font availability and assistive technology on physical Android, iOS and other supported operating systems.

## Changed files

This enhancement adds eight locale files, the preference store, shared selector, interpolation helper, locale unit tests and `e2e/multilingual.spec.ts`. It updates account resource registration, AuthEntry, AccountForms, account styles, App and report selection. The landing root receives an explicit English language attribute. Development state, frontend control and component registry record the enhancement. No dependency or lockfile change, backend, shared API contract or authentication service change was needed.

## Limitations and implementation handoff status

At the implementation handoff, all changes were local and unstaged on `feature/authentication-onboarding`. HEAD remains `b3c479d`. The staging area is empty. Earlier Module 2 work, the three pre-existing screenshots and outer presentation remain in place. Builds and browser artifacts remain ignored. No commit or push was attempted.

Translations are implementation resources awaiting the reviews above. Browser scans do not establish native-speaker, legal or medical approval. Testing uses local Chrome and device emulation. OS fallback fonts can vary across devices. The landing narrative and foundation pages keep their existing English copy. Account and report preference persistence does not imply whole-site narrative translation. Module 2 remains a synthetic demonstration and the dashboard remains a Module 3 preview.


The frontend owner subsequently approved the [Module 2 Git checkpoint](MODULE_02_GIT_CHECKPOINT.md). Qualified translation and consent review remains pending.
