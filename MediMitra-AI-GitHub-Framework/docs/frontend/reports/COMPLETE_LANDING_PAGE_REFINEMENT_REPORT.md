# MediMitra AI · Complete landing page refinement

29 December 2026 · Frontend owner Javali · Verified locally, pending review

## Executive summary

Ravi now follows a single lab result from the original sheet to a question for his doctor. His two prescription slips demonstrate a separate decision. Four verified times can appear on his day plan. An unclear entry that appears twice stays on hold. Visitors can inspect each step using ordinary controls even when animation is disabled.

Try [R-01](http://127.0.0.1:5173/#report), [the document explorer](http://127.0.0.1:5173/#documents) and [the medication workflow](http://127.0.0.1:5173/#schedule). The original [M01 screen](http://127.0.0.1:5173/foundation) remains available.

## Baseline and visual changes

The [old hero](../../../frontend/screenshots/before-hero.png) and [mobile opening](../../../frontend/screenshots/before-mobile.png) used warm watercolors. Broad dark sections interrupted the reading flow. The [old report](../../../frontend/screenshots/before-report.png) offered short definitions with no printed intervals or follow-up questions. The [earlier schedule](../../../frontend/screenshots/before-schedule.png) gave little context for how entries reached the clock. A reminder response replaced the actions without showing a history.

The new opening, phone scene and family conclusion share a fictional character, a mint kurta, the same home and a pale blue file. The report, document explorer, imaging concept, language view, medications, six-agent diagram, simulated channels, caregiver controls and footer now share light surfaces. The anatomy diagram keeps a small dark viewing area. Twelve narrative scenes remain, with the explorer adding a thirteenth HTML section between report and diagram.

## Semantic palette

| Role | CSS custom properties | Values |
| --- | --- | --- |
| Reading surface and cards | --ivory, --card | #FAFCFB, #FFFFFF |
| Section surfaces | --mint, --blue | #F1F8F5, #EEF6FB |
| Accents and illustrations | --green, --sage, --sky, --mist | #5FAE9B, #A8D5C2, #8FC3E8, #DCEFF8 |
| Headings, body, secondary text | --ink, --body, --muted | #1F2A37, #44566A, #5B6B7A |
| Dividers | --line | #DCE7E2 |
| Primary action, secondary on white, hover | --teal, --forest, --hover | #0F766E, #115C56, #0A5C55 |
| Keyboard focus | --focus | #175A96 with white separation |
| Information and verified status | --info, --success | #24557B, #14604B |
| Review text and surface | --warning, --amber | #824611, #FFF4DD |
| Reserved error text | --error | #A32B32 |
| Panel elevation | --shadow | 18px and 2px soft blue-gray shadows |
| Hover, panel entrance, clock | --fast, --reveal, --roll | 200ms, 450ms, 650ms |

The [design reference](../DESIGN_SYSTEM.md) scopes these tokens to the story. M02 still requires separate review.

## Documents and patient education

The [storyboard](../LANDING_PAGE_STORYBOARD.md) follows the same records across scenes. All numbers and ranges below are synthetic examples printed on R-01. They are unsuitable as clinical defaults.

| Source on page 1 | Extracted result | Printed interval | Comparison |
| --- | --- | --- | --- |
| Row 01 · Hemoglobin | 10.2 g/dL | 12.0–15.5 g/dL | Below |
| Row 02 · Hematocrit | 31 % | 36–46 % | Below |
| Row 03 · Platelets | 240 × 10³/µL | 150–450 × 10³/µL | Within |

I revised the fictional hematocrit alongside the requested hemoglobin example to keep the example blood count coherent. The source, summaries, English and Telugu explanations and channel answer use the same underlying values. The supplied reference interval serves only this example.

Each result opens a native dialog with an exact source row, value, unit, interval, comparison, meaning, possible context, limitations and a question for a clinician. The marker is schematic. The comparison uses the printed bounds inclusively. The status is written out. The copy names possibilities and explains why a single value cannot establish a cause. The clinical education check used the National Library of Medicine guides to [hemoglobin](https://medlineplus.gov/lab-tests/hemoglobin-test/), [hematocrit](https://medlineplus.gov/lab-tests/hematocrit-test/), [platelets](https://medlineplus.gov/lab-tests/platelet-tests/) and [reading lab results](https://medlineplus.gov/lab-tests/how-to-understand-your-lab-results/). Professional and native Telugu review remain pending.

| Category | What visitors can explore | Boundary |
| --- | --- | --- |
| Laboratory | Interactive blood count with the three findings above | Glucose, thyroid, liver and kidney reports are examples of future coverage |
| Radiology | Synthetic X-01 preserves written findings and impression separately from the explanation. Ribs and spine link to corresponding sentences. | Written CT, MRI and ultrasound are examples. Independent scan analysis is a future concept requiring evaluation, clinical validation and professional review. |
| Prescriptions | Two doctors’ slips with written times, missing instructions and a potential duplicate | No dose, conflict resolution or individual treatment advice |
| Other records | ECG interpretation, discharge summary and pathology categories | Future examples only |

## Medication workflow and safety

1. Ravi opens slips 01 and 02. Extraction keeps the original identifier beside each example.
2. Both slips mention Example E. One says “Later” and the other has no instruction. The verification view highlights each reason and requests clinician review. No automatic deduplication or time assignment occurs.
3. Only preverified entries with a valid 24-hour time pass the local filter. Examples A–D appear at 08:00, 13:00, 18:00 and 21:00. These times come from the synthetic slips.
4. The phone preview selects the verified afternoon entry. Acknowledging and deferring change local status. Replay lets a visitor compare responses. History shows upcoming times and the verification hold separately from completed interactions. Acknowledgment confirms receipt only.
5. Local state resets on reload. No doses, uploads, actual reminders, calls, messages, remote approvals or family access are created. Consent, identity verification, clinician review and AI coordination are illustrated. The caregiver demo limits sharing to the schedule and supports revocation.

## Motion and responsive behavior

The [motion system](../MOTION_SYSTEM.md) retains native scrolling and GSAP cleanup. The sticky sheet advances through original, extraction, organization, comparison, context, professional follow-up and language access. Prescription, extraction and verification states precede the four clock positions. CSS staggers the rows. A single phone panel follows the schedule. Smaller or reduced-motion layouts show expanded content in normal flow, with explicit controls for earlier stages.

Production Chrome traversed 361 animation-frame intervals per viewport on this machine. At 1440 × 900 the median was 7.0 ms, the 95th percentile 7.5 ms and the maximum 41.5 ms. At 390 × 844 the corresponding values were 6.9, 7.2 and 41.8 ms. No sampled interval exceeded 50 ms. This local automated scroll is not a physical device benchmark. Desktop traversal observed all seven report states, seven prescription and time states, six roles and three channels. At 960 × 720 the Telugu report and clock fit the viewport. Reverse scrolling returned to the original sheet. Switching reduced motion on restored static positioning and the explained view.

## Verification evidence

Commands ran from the nested `frontend/` directory on Windows.

| Check | Final result |
| --- | --- |
| `npm.cmd run lint` | Passed with no remaining lint warnings |
| `npm.cmd run typecheck` | Passed |
| `npm.cmd run format:check` | Passed |
| `npm.cmd run test` | 11 passed across 3 files |
| `npm.cmd run build` | Passed with Vite 8.4.6 |
| `npm.cmd run test:e2e` | 24 passed in 30.2s, 3 workers, exit 0 |
| `git diff --check` | Passed |

The initial browser run passed 20 of 24. Two ambiguous selectors failed on both profiles. Tests now scope language checks and extraction buttons to the correct groups. The first attempt to start a second Vite development process encountered the existing project lock. Playwright now builds and serves an isolated preview on 5179. The test run exited cleanly and the port closed while the development preview continued to return HTTP 200 on 5173. A terminal color-variable warning had no effect on the checks.

Desktop and mobile Chrome tests cover the foundation, navigation, keyboard activation and focus return, all four document categories, language and source preservation, held entries, schedule times, reminders and history, communications, reduced motion and traversal to the footer. No browser page or console errors were detected on traversal. The original language controls inside the new dialog were too narrow. Scoping the close button sizing fixed that issue. Both landing scans and both Telugu dialog scans returned zero axe violations. The foundation scans passed the critical and serious checks. The UI uses grouped pressed buttons, a native dialog, visible focus and live status messages. There are no custom ARIA tab or accordion widgets.

Numeric width checks passed at 1440, 1280, 768, 390 and 320 CSS pixels. The screenshot set includes desktop, short laptop, tablet, phone and narrow phone views. Full assistive technology coverage, other browser engines and physical-device testing remain open.

## Browser screenshots

The 34 production captures below are under `frontend/screenshots/`. Four baseline captures are linked above.

| Scene | Evidence |
| --- | --- |
| Opening | [hero](../../../frontend/screenshots/refined-hero.png) · [hero 1280](../../../frontend/screenshots/refined-hero-1280.png) · [hero 768](../../../frontend/screenshots/refined-hero-768.png) · [hero 390](../../../frontend/screenshots/refined-hero-390.png) · [hero 320](../../../frontend/screenshots/refined-hero-320.png) · [confusion](../../../frontend/screenshots/refined-confusion.png) |
| R-01 | [original](../../../frontend/screenshots/refined-original.png) · [comparison](../../../frontend/screenshots/refined-comparison.png) · [context](../../../frontend/screenshots/refined-context.png) · [explanation](../../../frontend/screenshots/refined-explanation.png) · [follow up](../../../frontend/screenshots/refined-follow-up.png) · [language](../../../frontend/screenshots/refined-language.png) · [details te](../../../frontend/screenshots/refined-details-te.png) · [telugu](../../../frontend/screenshots/refined-telugu.png) |
| Responsive report | [report 1280](../../../frontend/screenshots/refined-report-1280.png) · [report 390](../../../frontend/screenshots/refined-report-390.png) · [report 320](../../../frontend/screenshots/refined-report-320.png) · [detail 390](../../../frontend/screenshots/refined-detail-390.png) · [detail 320](../../../frontend/screenshots/refined-detail-320.png) |
| X-01 | [radiology](../../../frontend/screenshots/refined-radiology.png) · [imaging](../../../frontend/screenshots/refined-imaging.png) |
| Prescriptions | [verification](../../../frontend/screenshots/refined-verification.png) · [check 1280](../../../frontend/screenshots/refined-check-1280.png) · [timeline](../../../frontend/screenshots/refined-timeline.png) · [timeline 390](../../../frontend/screenshots/refined-timeline-390.png) · [timeline 320](../../../frontend/screenshots/refined-timeline-320.png) |
| Reminder | [reminder](../../../frontend/screenshots/refined-reminder.png) · [reminder 390](../../../frontend/screenshots/refined-reminder-390.png) · [reminder 320](../../../frontend/screenshots/refined-reminder-320.png) · [history](../../../frontend/screenshots/refined-history.png) |
| Support and home | [agents](../../../frontend/screenshots/refined-agents.png) · [channels](../../../frontend/screenshots/refined-channels.png) · [care](../../../frontend/screenshots/refined-care.png) · [closing](../../../frontend/screenshots/refined-closing.png) |

## Implementation and provenance

No dependency versions or service contracts changed in this refinement. The existing React, Tailwind v4, Button, Lucide and GSAP stack remains. The [component registry](../COMPONENT_REGISTRY.md) records existing licenses. No external component was adopted. The [Ondea reference](https://ondea-longevity-clinic-v12.21st.app/) informed the original motion direction only.

Vite separates the stable motion dependency from the application for caching. The initial single 508.43 kB chunk triggered a size warning. The final build emitted 394.61 kB application JS, 113.26 kB motion JS and 47.77 kB CSS, respectively 126.14, 44.27 and 11.71 kB gzip. Both JS chunks still load for the story.

Paths start at the nested framework directory.

- Added `frontend/src/features/landing/Documents.tsx` and `instructions.ts`.
- Updated the same folder’s `LandingPage.tsx`, `Report.tsx`, `Reading.tsx`, `Medication.tsx`, `Network.tsx`, `data.ts`, `motion.ts`, `story.css`, `report.css`, `scenes.css` and `story.test.tsx`.
- Updated `frontend/index.html`, `frontend/vite.config.ts`, `frontend/playwright.config.ts` and `frontend/e2e/story.spec.ts`. Added the new captures and three images.
- Added `docs/frontend/DESIGN_SYSTEM.md` and this report. Updated the storyboard, motion system, component registry and development state. The earlier reports remain historical records.

## Git and handoff

The branch remains `feature/frontend-foundation` at `f25f1cffef78f82f7bf92dacfe6d111242ddd035`. The starting worktree already contained the uncommitted cinematic page, foundation-related edits, a modified commit ledger and the untracked five-slide deck. The refinement builds on the landing files. The ledger, deck, previous screenshots and original images are preserved. No branch switch, staging, commit or push occurred. No backend, AI, communication or database changes.

Ready for Javali’s local review. Before broader release, review the Telugu text and fictional ranges with qualified readers, observe older users navigating the source and verification controls, and test physical phones with screen readers. M01 remains the last closed milestone.

## Generated image record

The built-in OpenAI image generation tool produced all three images. The first generated image provided the visual reference for the other two. They depict fictional people and the footer discloses their origin. Chrome encoded the output as WebP. No patient photo, stock license or third-party template asset was used. The applicable account agreement governs output use. See the [OpenAI terms on content](https://openai.com/policies/terms-of-use/) for the individual terms and their limits on uniqueness.

### [ravi-home.webp](../../../frontend/public/story/ravi-home.webp) · 132,530 bytes

> Photorealistic editorial photograph, wide horizontal 16:9 full bleed homepage hero. A candid moment at home in South India. Composition crucial: the LEFT 43% is an empty, bright, nearly white softly out-of-focus sunlit off-white wall, negative space for a future heading. On the RIGHT a close waist-up view of a fictional 70-year-old South Indian man, Ravi, medium brown skin, expressive weathered face with real pores and creases, thick naturally silver hair brushed to one side, trimmed silver moustache, clean-shaven chin, thin dark oval reading glasses. Wearing a soft light mint cotton kurta with a band collar and rolled sleeves. His face is at x=73%, y=34%, with clear headroom. He is seated at his wooden dining table, turned slightly toward the left. Brows slightly knit in quiet uncertainty as he looks DOWN, studying the pale paper lab report held naturally in his hands. Several separate prescription papers and a pale blue file on the table, a ceramic tea cup nearby. No readable words. Authentic modest home interior behind him on the right, teak framed window with sheer curtains, leafy plants, soft Indian late-morning daylight, pale cool shades, natural tones. Human documentary realism, tactile fine detail, subtle depth of field. No exaggerated emotion, advertising smile, artificial plastic skin, illustration, text overlays or logos. Keep the man, hands and key objects within the right 56 percent. Single photo only.

### [ravi-phone.webp](../../../frontend/public/story/ravi-phone.webp) · 227,224 bytes

> Photorealistic editorial photograph in the same series as reference, square. Preserve this fictional man Ravi exactly, same face and age, skin texture, moustache and hair, glasses, watch and mint kurta. Midday, seated at this same table, leaning forward, carefully reading a notification on his dark smartphone held naturally in one hand (screen faces him). Relaxed, focused expression. His other hand rests on a neatly organized pale blue file with papers. The tea cup and lush window light behind. Candid documentary photography, no legible text, no logos. Face and smartphone both visible.

### [ravi-family.webp](../../../frontend/public/story/ravi-family.webp) · 145,824 bytes

> Wide 16:9 editorial photograph, conclusion to the reference, same fictional man Ravi, preserve identity, face, moustache, silver hair, glasses, mint kurta, watch, home and photographic style. Late afternoon light in this same room, calm candid small smile as he shares his phone screen with his adult Indian daughter in a pale blue cotton saree who leans beside him. Same table with one neatly closed pale blue document folder. Keep BOTH people close together entirely in the RIGHT half of the composition, heads with some room above, phone angled naturally towards them, both looking down at phone. The LEFT 44% of frame is a nearly white empty softly lit wall for future typography. Natural skin texture and gentle expressions, no glossy advertising, no text or graphics.
