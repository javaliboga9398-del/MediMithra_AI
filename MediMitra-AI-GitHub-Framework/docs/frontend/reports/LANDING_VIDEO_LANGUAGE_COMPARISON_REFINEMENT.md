# Landing page revision · Video, languages and comparison

31 December 2026 · Javali · Local frontend review

[Play the introduction](../../../frontend/public/videos/medimitra-introduction.mp4) · [Poster](../../../frontend/public/videos/medimitra-introduction-poster.webp) · [English captions](../../../frontend/public/videos/medimitra-introduction.vtt)

## Assessment and delivery

| Requirement | Status | Result |
| --- | --- | --- |
| 1. Produce and integrate the introduction | Complete | The original dialog had a coming-soon poster. View Demo now loads a real, local 42-second MP4, with native controls, optional English captions and an expandable transcript. |
| 2. Multilingual selectors and availability | Complete | A shared native select replaces both two-button groups in the R-01 source dialog and step 07 of the same report. Selecting a language in either location updates both. |
| 3. Before and After | Complete | Removed the Both action and the old mirror transform. The registered portrait edit shows a plain black case while Ravi holds the phone, following Javali’s clarification. The film shows the interface separately. |
| 4. Preserve surrounding features | Complete | The existing scroll scenes, report fixtures, verification, reminder, agent and channel interactions, navigation, footer and cursor behavior remain in place. No new standalone translation scene. |
| Verification and evidence | Complete | All six required scripts passed. Browser and visual evidence appears below. |

## Film production and playback

The repository had original fictional portraits and synthetic examples. No authorized moving footage or implemented dashboard was available. I created a silent motion-graphics film using two stills, controlled camera moves, transitions, animated interface examples, local Newsreader and DM Sans type, and the project mark. The patient is represented by photographs generated for the project. The film makes no claim of live patient footage. The dashboard is labelled as a concept.

| Time | Sequence |
| --- | --- |
| 00–07 s | Ravi brings home a report he finds hard to read. |
| 07–13 s | The hemoglobin result and two entries for Example E raise questions. |
| 13–19 s | A separate smartphone concept opens his blood count. |
| 19–28 s | R-01 row 01 retains 10.2 g/dL and the printed 12.0–15.5 g/dL range. The explanation, uncertainty and question for his doctor appear in sequence. |
| 28–35 s | Verified Example B becomes a simulated 13:00 reminder. Example E stays on hold. Acknowledgment records no dose. |
| 35–42 s | Ravi looks at his phone with a gentle smile. The film closes on the project mark and tagline. |

A temporary local renderer drew frames in Chrome Canvas. FFmpeg with libx264 encoded the frames into [medimitra-introduction.mp4](../../../frontend/public/videos/medimitra-introduction.mp4) with fast start. The website plays this file directly. No app dependency, remote player or audio service was added.

**Verified media** — 7,944,351 bytes, H.264 High (AVC1), 1920 × 1080, 16:9, 24 fps, 42.00 seconds, 1,008 decoded frames. FFmpeg decoded the entire stream. Chrome reached 42 seconds with the ended flag set, all 1,008 frames reported and no media error. The native video entered and exited fullscreen. Playback requires a user action.

## Language scope

| Display | Code | Demo availability and review |
| --- | --- | --- |
| English | en | Existing prototype source, qualified review pending |
| తెలుగు — Telugu | te | Existing demo translation, native and clinical review pending |
| हिन्दी — Hindi | hi | Unavailable, no reviewed translation supplied |
| தமிழ் — Tamil | ta | Unavailable, no reviewed translation supplied |
| ಕನ್ನಡ — Kannada | kn | Unavailable, no reviewed translation supplied |
| മലയാളം — Malayalam | ml | Unavailable, no reviewed translation supplied |
| मराठी — Marathi | mr | Unavailable, no reviewed translation supplied |
| বাংলা — Bengali | bn | Unavailable, no reviewed translation supplied |

The six expanded options display an explicit availability notice in place of explanatory prose. The original row, measurement, unit and laboratory range remain visible. The picker describes demo content only. No production translation support or clinical validation is implied.

## Portrait alignment

The [original](../../../frontend/public/story/ravi-home.webp) is the Before image. I edited that exact fictional portrait with the built-in image tool to make the [After image](../../../frontend/public/story/ravi-black-phone.webp). The screen faces Ravi. Both assets measure 1672 × 941 and use the same 4:5 crop, position and scale. I inspected the eyes, hairline, glasses, shoulders, window and table at the endpoints and during the wipe. A 30% starting split keeps the phone visible. The animated endpoints respect reduced motion. Keyboard arrows, touch, dragging and the two view buttons are supported.

## Implementation and checks

Under `frontend/src/features/landing/`, changes cover `Introduction.tsx`, `introductionMedia.ts`, `Report.tsx`, new `languages.ts`, `Reading.tsx`, `interactions.css`, `report.css` and `story.test.tsx`. Browser coverage is in `frontend/e2e/story.spec.ts` and `frontend/e2e/interactions.spec.ts`. Updated the component registry, storyboard, motion notes and development state. All new runtime assets are linked above.

| Command from frontend | Result |
| --- | --- |
| `npm.cmd run lint` | Passed |
| `npm.cmd run typecheck` | Passed |
| `npm.cmd run format:check` | Passed after formatting the final modal edit |
| `npm.cmd run test` | 12 passed in 3 files |
| `npm.cmd run build` | Passed |
| `npm.cmd run test:e2e` | 40 passed in desktop Chrome and mobile Pixel 5 emulation |

The first full browser run passed 39 of 40 checks. Escape restored focus before the queued close event paused playback on desktop. Both dismissal paths now pause immediately, with a close-event fallback. The rerun covered both paths, Space to play and pause, seeking, nine caption cues, shared selection, keyboard and touch, unavailable languages, image dimensions and orientation, and the retained story regressions.

Axe found no violations in the scanned landing page, introduction and Telugu detail states. Native scrolling produced no unexpected console or page errors. No horizontal page overflow was observed at 1440, 1280, 768, 390 or 320 pixels. These are Chrome checks. Physical phones, additional browser engines, screen readers and qualified content review remain unverified.

## Visual evidence

| Area | Captures |
| --- | --- |
| Baseline | [base intro](../../../frontend/screenshots/revision-base-intro.png) · [base report](../../../frontend/screenshots/revision-base-report.png) · [base stage](../../../frontend/screenshots/revision-base-stage.png) · [base compare](../../../frontend/screenshots/revision-base-compare.png) |
| Introduction | [modal](../../../frontend/screenshots/revision-modal.png) · [opening](../../../frontend/screenshots/revision-opening.png) · [fullscreen](../../../frontend/screenshots/revision-fullscreen.png) · [transcript](../../../frontend/screenshots/revision-transcript.png) |
| Film sequence | [question](../../../frontend/screenshots/revision-question.png) · [concept](../../../frontend/screenshots/revision-concept.png) · [result](../../../frontend/screenshots/revision-result.png) · [reminder](../../../frontend/screenshots/revision-reminder.png) · [smile](../../../frontend/screenshots/revision-smile.png) · [final](../../../frontend/screenshots/revision-final.png) · [ended](../../../frontend/screenshots/revision-ended.png) |
| Language selection | [report](../../../frontend/screenshots/revision-report.png) · [stage](../../../frontend/screenshots/revision-stage.png) · [stage te](../../../frontend/screenshots/revision-stage-te.png) · [unavailable](../../../frontend/screenshots/revision-unavailable.png) |
| Comparison | [before](../../../frontend/screenshots/revision-before.png) · [compare](../../../frontend/screenshots/revision-compare.png) · [after](../../../frontend/screenshots/revision-after.png) · [compare 1280](../../../frontend/screenshots/revision-compare-1280.png) · [compare 768](../../../frontend/screenshots/revision-compare-768.png) |
| 390 px | [modal 390](../../../frontend/screenshots/revision-modal-390.png) · [report 390](../../../frontend/screenshots/revision-report-390.png) · [stage 390](../../../frontend/screenshots/revision-stage-390.png) · [before 390](../../../frontend/screenshots/revision-before-390.png) · [compare 390](../../../frontend/screenshots/revision-compare-390.png) · [after 390](../../../frontend/screenshots/revision-after-390.png) |
| 320 px | [modal 320](../../../frontend/screenshots/revision-modal-320.png) · [report 320](../../../frontend/screenshots/revision-report-320.png) · [stage 320](../../../frontend/screenshots/revision-stage-320.png) · [compare 320](../../../frontend/screenshots/revision-compare-320.png) |

## Git and remaining work

Branch `feature/frontend-foundation` remained at `f25f1cffef78f82f7bf92dacfe6d111242ddd035`. Existing unstaged and untracked work was preserved, including the earlier landing files and presentation. No staging, commit, push, backend, database, AI engine or communication module changes. No blockers remain for the requested demo. Six translations still need qualified content before they can be enabled.
