# MediMitra AI landing page review

31 December 2026 · From Confusion to Clarity · For Javali

## Summary

Nine changes are complete. Two use the requested fallbacks while awaiting approved assets. Visitors can follow Ravi’s original prescription from its first fold through verification, compare both experiences, inspect the six roles and explore three simulated ways to ask for help. The introduction and sign-in screens explain what is available in this demo.

## Git at the start

The repository was on `feature/frontend-foundation` at `f25f1cffef78f82f7bf92dacfe6d111242ddd035`. The working tree already contained frontend documentation, routing, package and test configuration edits, the untracked landing implementation, local assets, earlier reports and captures. The unrelated presentation at the repository root was left alone. The baseline below records that local version.

## Changes and status

| # | Status | What to review |
| --- | --- | --- |
| 1 | Partially complete | **View Demo** opens a native dialog with Ravi’s poster, a coming-soon label and a text introduction. Escape and Close return focus. No approved video was found. The configured player uses native controls, user-initiated playback, captions and pause on close. Media playback awaits the file. |
| 2 | Complete | **Explore MediMitra** and **Try Demo** route to `/auth`. No authentication page existed. The demo entry offers a return link and a path to the sample report. It collects no credentials. |
| 3 | Complete | Removed Our Story from the shared desktop and mobile menu. Scroll to explore still leads to the prescription. |
| 4 | Complete | Prescription 01 opens along two horizontal creases, preserving the original example names and times. “Later” remains unresolved. |
| 5 | Complete | Removed the standalone language scene, anchor and dedicated styling. English and Telugu remain in the seven-stage report and its source-linked details. |
| 6 | Complete | Removed Radiology and its view. The explorer starts on Laboratory, with Prescriptions and Other Records available by keyboard or pointer. |
| 7 | Complete | Replaced Future Vision and its chest illustration with a split portrait and text about finding results, checking instructions and asking for help. The labelled range supports dragging, touch and arrow keys. Before, Both and After buttons work without dragging. |
| 8 | Complete | The Orchestrator coordinates five specialists. Hover or keyboard focus previews a role. Click, tap, Enter or Space keeps it selected. Return to story sequence resumes scroll updates. The panel describes purpose, inputs, role and review limits. |
| 9 | Partially complete | No working dashboard was available to capture. The Web App tablet explicitly shows a dashboard concept using existing synthetic data. The simulated business chat includes consent, timestamps, delivery marks and an illustrative composer. The call has a pausable waveform. No verified badge, real messaging, audio or microphone access. |
| 10 | Complete | The larger dark teal footer includes the brand, closing message, links, demo entry and medical disclaimer. A curved edge rises as the previous scene ends. |
| 11 | Complete | The soft desktop teal gradient follows the mouse with eased movement. It ignores clicks and leaves the system cursor intact. Touch and reduced motion disable the effect. |

## Story and motion

Home → prescription → simulated upload → blood count → documents → comparison → verified daily plan → reminder → coordination → assistance → care circle → family and footer. See the [storyboard](../LANDING_PAGE_STORYBOARD.md).

The supplied screenshots guided the split portrait and the order of the paper folds. The implementation uses the project’s existing fictional Ravi portraits and live HTML prescription content. No reference-site photographs, chart data or clinical outcome claims were imported.

- On motion-enabled screens at least 960 × 720, scroll progress rotates the top panel around its bottom edge, then the lower panel around its top edge. The middle stays in place as the perspective straightens and crease shading fades. Smaller screens and reduced motion show the open document.
- Desktop agent previews scale up to 1.5× with a glow, softer adjacent cards and staggered details. Narrow layouts reduce the scale or switch to a tap grid. The underlying text is available immediately.
- The call uses CSS bars while active and visible. Reduced motion keeps them still. The footer surface grows from 12% to full height as its top moves from the viewport bottom to 48%. Content enters in five groups. Reduced motion retains a static curve.
- GSAP smooths the cursor position over 0.48 seconds. Media queries and cleanup limit listeners and animation work. See the [motion notes](../MOTION_SYSTEM.md) and [design reference](../DESIGN_SYSTEM.md).

## Implementation inventory

Paths below are relative to `frontend/` unless indicated.

- Added in `src/features/landing/` — `Introduction.tsx`, `introductionMedia.ts`, `PrescriptionFold.tsx`, `agents.ts`, `Channels.tsx`, `interactions.css`. Added `src/pages/auth-entry.tsx` and `e2e/interactions.spec.ts`.
- Revised in the landing folder — `LandingPage.tsx`, `Reading.tsx` (Comparison), `Report.tsx`, `Documents.tsx`, `Network.tsx`, `data.ts`, `motion.ts`, `story.css`, `report.css`, `scenes.css`, `story.test.tsx`. Updated `src/app/router.tsx` and `e2e/story.spec.ts`.
- Reused the report, medication flow, prescription fixtures, reminder history, care circle, original portraits, local fonts, router, Lucide icons and GSAP. No additional package or third-party component was adopted. No backend, AI or communication service changes.
- Updated the storyboard, design and motion references and [development state](../DEVELOPMENT_STATE.md) under `docs/frontend/`. Added this report and the `screenshots/eleven-*.png` captures.

## Verification

| Command in frontend | Final result |
| --- | --- |
| `npm.cmd run lint` | Passed |
| `npm.cmd run typecheck` | Passed |
| `npm.cmd run format:check` | Passed |
| `npm.cmd run test` | 12 passed in 3 files |
| `npm.cmd run build` | Passed |
| `npm.cmd run test:e2e` | 36 passed across desktop Chrome and emulated Pixel 5 |

Browser checks cover native scrolling, navigation, dialog dismissal and focus, report source lookup, Telugu details, the timing review gate, reminders, comparison controls, agent selection, preview pause, footer links and reduced motion. Axe reported no violations in the tested landing, introduction and Telugu detail states. No page or console errors were detected during the scroll test. These checks do not establish full WCAG conformance.

The first formatting check required another formatting pass. Visual review caught a hidden poster, misaligned portrait and displaced mobile grid. Additional regression checks exposed overlapping default agent cards and a temporary preview overriding mobile selection. The fixes scope the poster styling, align the portrait crops, reset mobile positioning, resize the center card and require actual mouse movement for hover previews. The final suite passed with these checks enabled.

## Visual evidence

The baseline showed a loose stack of papers, a smaller role explanation, a simple channel card and a light footer. The new sequence shows the paper opening, persistent roles, simulated devices and a curved teal closing scene. The hero retains its portrait and typography. Final captures use the production build at 1440 × 900 and the four sizes below. No horizontal page overflow was observed. The cursor and waveform links are sequential stills.

| View | Local PNGs |
| --- | --- |
| Baseline | [base hero](../../../frontend/screenshots/eleven-base-hero.png) · [base paper](../../../frontend/screenshots/eleven-base-paper.png) · [base agents](../../../frontend/screenshots/eleven-base-agents.png) · [base channels](../../../frontend/screenshots/eleven-base-channels.png) · [base footer](../../../frontend/screenshots/eleven-base-footer.png) · [base mobile](../../../frontend/screenshots/eleven-base-mobile.png) |
| Opening | [hero](../../../frontend/screenshots/eleven-hero.png) · [intro](../../../frontend/screenshots/eleven-intro.png) · [auth](../../../frontend/screenshots/eleven-auth.png) |
| Cursor sequence | [blush left](../../../frontend/screenshots/eleven-blush-left.png) · [blush right](../../../frontend/screenshots/eleven-blush-right.png) |
| Three panels | [folded](../../../frontend/screenshots/eleven-folded.png) · [opening](../../../frontend/screenshots/eleven-opening.png) · [partial](../../../frontend/screenshots/eleven-partial.png) · [unfolded](../../../frontend/screenshots/eleven-unfolded.png) |
| Documents and comparison | [explorer](../../../frontend/screenshots/eleven-explorer.png) · [before](../../../frontend/screenshots/eleven-before.png) · [compare](../../../frontend/screenshots/eleven-compare.png) · [after](../../../frontend/screenshots/eleven-after.png) |
| Agent interactions | [agents](../../../frontend/screenshots/eleven-agents.png) · [hover](../../../frontend/screenshots/eleven-hover.png) · [selected](../../../frontend/screenshots/eleven-selected.png) · [panel](../../../frontend/screenshots/eleven-panel.png) |
| Channel previews | [web](../../../frontend/screenshots/eleven-web.png) · [chat](../../../frontend/screenshots/eleven-chat.png) · [call 1](../../../frontend/screenshots/eleven-call-1.png) · [call 2](../../../frontend/screenshots/eleven-call-2.png) · [paused](../../../frontend/screenshots/eleven-paused.png) |
| Footer transition | [curve](../../../frontend/screenshots/eleven-curve.png) · [footer](../../../frontend/screenshots/eleven-footer.png) |
| 1280 × 720 | [home 1280](../../../frontend/screenshots/eleven-home-1280.png) · [roles 1280](../../../frontend/screenshots/eleven-roles-1280.png) · [chat 1280](../../../frontend/screenshots/eleven-chat-1280.png) · [end 1280](../../../frontend/screenshots/eleven-end-1280.png) |
| 768 × 944 | [home 768](../../../frontend/screenshots/eleven-home-768.png) · [compare 768](../../../frontend/screenshots/eleven-compare-768.png) · [roles 768](../../../frontend/screenshots/eleven-roles-768.png) · [chat 768](../../../frontend/screenshots/eleven-chat-768.png) · [end 768](../../../frontend/screenshots/eleven-end-768.png) |
| 390 × 844 | [home 390](../../../frontend/screenshots/eleven-home-390.png) · [compare 390](../../../frontend/screenshots/eleven-compare-390.png) · [roles 390](../../../frontend/screenshots/eleven-roles-390.png) · [chat 390](../../../frontend/screenshots/eleven-chat-390.png) · [end 390](../../../frontend/screenshots/eleven-end-390.png) · [intro mobile](../../../frontend/screenshots/eleven-intro-mobile.png) · [paper mobile](../../../frontend/screenshots/eleven-paper-mobile.png) |
| 320 × 730 | [home 320](../../../frontend/screenshots/eleven-home-320.png) · [compare 320](../../../frontend/screenshots/eleven-compare-320.png) · [roles 320](../../../frontend/screenshots/eleven-roles-320.png) · [chat 320](../../../frontend/screenshots/eleven-chat-320.png) · [end 320](../../../frontend/screenshots/eleven-end-320.png) |

## Git at handoff and next actions

The branch and HEAD are unchanged. The working tree still contains earlier work alongside the edits and new files above. Nothing was staged, committed or pushed.

1. Supply an approved introduction video and timed captions. Set `src` and `captions` in `introductionMedia.ts`, then check real playback, captions and pause on dismissal.
2. When the dashboard exists, capture its synthetic-data view and replace the concept in `Channels.tsx`. Real sign-in and communication services remain outside this landing-page demo.
3. Before public release, review the clinical wording and Telugu copy with qualified reviewers. Check assistive technology, physical phones and browsers beyond Chrome.
