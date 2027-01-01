# Final landing page refinement

1 January 2027 · Completed and approved by Javali · Branch `feature/frontend-foundation`

## Summary

R-01 and the seventh report step now share eight complete demonstration languages. The video opens against a soft mint and pale blue background. The [original 42-second film](../../../frontend/public/videos/medimitra-introduction.mp4) remains unchanged. Javali approved this landing page demo. Authentication & Onboarding is the next milestone and has not started. Qualified clinical and language review is still pending.

## Translation scope and evidence

The prior implementation displayed an unavailable message for six selections. The new language registry links each native name and code directly to a typed resource in [locales](../../../frontend/src/features/landing/locales). The English resource defines the structure. Each additional locale must satisfy it at compile time. Both controls use the same selection for the lifetime of the report, including when opening and closing details or going back to earlier steps.

Each resource has 44 labels and instructional strings plus four explanations for each of three tests. These cover meaning, possible explanations, limits and a question for the doctor. Tests checked all **448 strings** for presence and expected script, and checked all 24 finding-language combinations. Selection also updates the accessible names, source labels, reference-range warnings, headings and report controls.

| Language | Code | Keys | R-01 | Explanation |
| --- | --- | --- | --- | --- |
| English | en | 56/56 | [Details](../../../frontend/screenshots/final-detail-en.png) | [Step seven](../../../frontend/screenshots/final-stage-en.png) |
| తెలుగు · Telugu | te | 56/56 | [Details](../../../frontend/screenshots/final-detail-te.png) | [Step seven](../../../frontend/screenshots/final-stage-te.png) |
| हिन्दी · Hindi | hi | 56/56 | [Details](../../../frontend/screenshots/final-detail-hi.png) | [Step seven](../../../frontend/screenshots/final-stage-hi.png) |
| தமிழ் · Tamil | ta | 56/56 | [Details](../../../frontend/screenshots/final-detail-ta.png) | [Step seven](../../../frontend/screenshots/final-stage-ta.png) |
| ಕನ್ನಡ · Kannada | kn | 56/56 | [Details](../../../frontend/screenshots/final-detail-kn.png) | [Step seven](../../../frontend/screenshots/final-stage-kn.png) |
| മലയാളം · Malayalam | ml | 56/56 | [Details](../../../frontend/screenshots/final-detail-ml.png) | [Step seven](../../../frontend/screenshots/final-stage-ml.png) |
| मराठी · Marathi | mr | 56/56 | [Details](../../../frontend/screenshots/final-detail-mr.png) | [Step seven](../../../frontend/screenshots/final-stage-mr.png) |
| বাংলা · Bengali | bn | 56/56 | [Details](../../../frontend/screenshots/final-detail-bn.png) | [Step seven](../../../frontend/screenshots/final-stage-bn.png) |

The report's measurements are constructed once in [data.ts](../../../frontend/src/features/landing/data.ts). Text resources never supply the measurements. Tests check the fixed values, units and bounds below.

| R-01 source | Result | Printed range |
| --- | --- | --- |
| Row 01 · Hgb | 10.2 g/dL | 12.0–15.5 g/dL |
| Row 02 · Hct | 31 % | 36–46 % |
| Row 03 · PLT | 240 × 10³/µL | 150–450 × 10³/µL |

**Review status** — All eight implementations are demo copy. English and Telugu retain the existing explanations. The other six use new translations of the same synthetic material. The UI marks review as pending. The script, key and integrity checks do not establish clinical accuracy or linguistic fluency. Native speakers and qualified clinical reviewers should check all copy before patient use. The report selector does not apply to the separate medication simulator. Its labels, example names, timings and review rules remain unchanged.

## Video presentation

The native dialog now uses a dimmed, blurred page backdrop, static sage and sky lighting, a white rim and a soft shadow around the 16:9 player. The short entrance and exit transitions are disabled for reduced motion. No effect runs over the video. The player still requires a user action, offers optional English captions and a transcript, and restores focus on dismissal.

Chrome loaded the local 1920 × 1080 H.264 MP4 (7,944,351 bytes), advanced playback, sought to 36 seconds and entered fullscreen without a media error. The media element accepted a volume change. The source is silent, so there is no audible volume test. Escape and the close button paused the video. The checks also exercised keyboard playback and all nine caption cues.

## Regression audit

| # | Feature | Result |
| --- | --- | --- |
| 1 | Hero and patient | Passed · Existing Ravi portrait and layout preserved |
| 2 | View Demo | Passed · Local film, poster, controls and transcript retained |
| 3–4 | Explore MediMitra and Try Demo | Passed · Both navigate to the demo-only authentication entry |
| 5 | Navigation | Passed · Our Story remains absent on desktop and mobile |
| 6 | Folded prescription | Passed · Three panels unfold on scroll, with a static alternative |
| 7–8 | Report details and selection | Passed · Both controls switch languages and preserve the source data |
| 9 | Document explorer | Passed · Laboratory, Prescriptions and Other Records only |
| 10–11 | Removed scenes | Passed · No standalone language or Future Vision scene |
| 12–14 | Comparison | Passed · Drag, touch and keyboard work. Before and After use the original orientation and equal crops. The Both button is absent |
| 15–16 | Six agents | Passed · Hover, selection, keyboard, panel reveal and return to the sequence work |
| 17 | Web App | Passed · Labelled dashboard concept remains visible |
| 18 | Business chat | Passed · Simulated conversation and consent prompt remain visible |
| 19 | Simulated call | Passed · Waveform runs, pauses, resumes and respects reduced motion |
| 20 | Curved footer | Passed · The curve expands at successive scroll positions and stays static with reduced motion |
| 21 | Cursor | Passed · Desktop pointer tint hides on touch and with reduced motion |
| 22 | Medication | Passed · Verified times reach the schedule. Both unresolved entries stay on hold. Acknowledgment records no dose |
| 23–24 | Mobile and motion preferences | Passed · Responsive controls, native scrolling and static alternatives verified |

## Test results and visual checks

| Command run from frontend | Result |
| --- | --- |
| `npm.cmd run lint` | Passed |
| `npm.cmd run typecheck` | Passed |
| `npm.cmd run format:check` | Passed |
| `npm.cmd run test` | 13 passed in 3 files |
| `npm.cmd run build` | Passed |
| `npm.cmd run test:e2e` | 40 passed across Chrome desktop and emulated Pixel 5 |

The final checkpoint reran all six commands from `frontend/`. Both framework checks passed from the project directory. `python scripts/validate_project.py` confirmed 12 skills and 7 rules. `python scripts/check_api_contract.py` checked the draft contract. Neither check tests a live backend. The four runtime portraits, poster, captions and MP4 matched the production output byte for byte.

The first typecheck exposed a widened string type for range status. The comparison now returns only the three valid keys. An early capture missed the seventh scroll step. Final screenshots use its actual scroll position. Visual checks also caught a long Malayalam heading and extra vertical scrolling in Tamil and Malayalam at 960 × 720. The compact layout was adjusted and retested.

At 1440 × 900, 1280 × 720, 960 × 720, 768 × 944, 390 × 844 and 320 × 730, the eight language selections produced no horizontal overflow or missing summaries. The final check found no unintended inner scrolling in the measured report sheet or stage controls. Long detail dialogs scroll intentionally. The final doctor question was reachable in all eight languages. No unexpected console or page errors appeared during the layout audit. Automated axe scans of the home page, introduction and Telugu details found no violations. The keyboard and touch checks cover selection, focus return, visible controls and reduced motion. Additional engines, physical devices, assistive technology and system font availability still need manual verification.

| Evidence | Local screenshots |
| --- | --- |
| Baseline | [baseline video](../../../frontend/screenshots/final-baseline-video.png) · [baseline r1](../../../frontend/screenshots/final-baseline-r1.png) · [baseline stage](../../../frontend/screenshots/final-baseline-stage.png) |
| Video | [video](../../../frontend/screenshots/final-video.png) · [playing](../../../frontend/screenshots/final-playing.png) · [mobile video](../../../frontend/screenshots/final-mobile-video.png) |
| Report | [dropdown](../../../frontend/screenshots/final-dropdown.png) · [mobile stage](../../../frontend/screenshots/final-mobile-stage.png) · [mobile paper](../../../frontend/screenshots/final-mobile-paper.png) · [mobile detail](../../../frontend/screenshots/final-mobile-detail.png) · [compact ta](../../../frontend/screenshots/final-compact-ta.png) · [compact ml](../../../frontend/screenshots/final-compact-ml.png) |
| Follow-up | [question kn](../../../frontend/screenshots/final-question-kn.png) · [question ta](../../../frontend/screenshots/final-question-ta.png) · [question ml](../../../frontend/screenshots/final-question-ml.png) |
| Story | [hero](../../../frontend/screenshots/final-hero.png) · [compare](../../../frontend/screenshots/final-compare.png) · [language agent](../../../frontend/screenshots/final-language-agent.png) · [footer](../../../frontend/screenshots/final-footer.png) |

## Files and Git

- In `frontend/src/features/landing/`, updated `Report.tsx`, `languages.ts`, `data.ts`, `report.css`, `story.css`, `Introduction.tsx`, `interactions.css` and `story.test.tsx`. The only changes to `LandingPage.tsx` and `agents.ts` update the old two-language descriptions.
- Added `locales/{en,te,hi,ta,kn,ml,mr,bn}.ts`. Updated `frontend/e2e/interactions.spec.ts` and `frontend/e2e/story.spec.ts`. Screenshots are in `frontend/screenshots/final-*.png`.
- Updated the frontend design system, motion system, storyboard and development state. No new dependencies, API calls, backend, AI or communication changes.
- The checkpoint is based on frontend foundation `f25f1cffef78f82f7bf92dacfe6d111242ddd035`. Its Git subject is `feat(frontend): complete MediMitra cinematic landing page`. Only frontend files and frontend documentation are in scope. Generated test output, builds, caches, unlinked QA captures and the separate slide deck are excluded.
