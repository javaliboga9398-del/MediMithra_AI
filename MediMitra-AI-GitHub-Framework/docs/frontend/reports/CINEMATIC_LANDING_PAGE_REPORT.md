# MediMitra AI · From confusion to clarity

29 December 2026 · Frontend owner Javali · Ready for local review

All 12 scenes are implemented. No landing scene remains incomplete. Start at [the homepage](http://127.0.0.1:5173/), select **View Demo**, switch to **Explained** and open the platelet row. The value links back to R-01, page 1, row 03. The same result stays intact in Telugu. Later, the missing time on Example E shows why a reminder sometimes needs to wait.

## Scope and starting point

Work stayed on `feature/frontend-foundation` at `f25f1cffef78f82f7bf92dacfe6d111242ddd035`. The initial worktree contained an existing change to `docs/frontend/COMMIT_LEDGER.md` and the untracked Git-root `MediMitra_AI_Hackathon_5Slides.pptx`. Both were preserved. The requested first-round filename was absent. The available five-slide presentation and supplied brief informed the demo.

The final worktree includes those two items and the unstaged changes listed below. No staging, branch switch, commit or push. Shared modules and backend files are unchanged.

M01 provided React, TypeScript, Vite, Tailwind, routing, the existing Button for reminder actions, Lucide icons, global reduced-motion styles and the testing setup. The mock service boundary stays intact. The story passed its preview checks at `/story` before moving to `/`. The original [foundation screen](http://127.0.0.1:5173/foundation) and fallback route retain the existing layout. M02 was unavailable. Story typography, colors and illustrations remain local design choices.

## Design and scene inventory

Morning and evening illustrations frame one ordinary day. Loose prescriptions surround a single lab sheet. As the stack settles, its test names become readable explanations. The same record number connects the lab sheet, language switch, simulated conversation and closing folder. Newsreader headings, DM Sans controls and Noto Sans Telugu sit on warm paper, sage and deep teal backgrounds.

| Scene | Implemented experience | Evidence |
| --- | --- | --- |
| 01 · Home | Ravi studies his papers. Explore enters the story and View Demo jumps to R-01. | [Hero](../../../frontend/screenshots/story-desktop.png) |
| 02 · Confusion | Two prescription slips crowd the tilted report. Technical terms stand out. | [Paper stack](../../../frontend/screenshots/story-chaos.png) |
| 03 · Turning point | The slips align and clear away. Simulate report upload leads to the same sheet. No file is collected. | [Transition plan](../LANDING_PAGE_STORYBOARD.md) |
| 04 · Explanation | Six scroll states, manual steps, Original and Explained views, and expandable source rows. | [Report](../../../frontend/screenshots/story-report.png) · [Mobile](../../../frontend/screenshots/story-mobile-report.png) |
| 05 · Future imaging | Selecting ribs or spine highlights an original SVG and changes the example written note and explanation. | [Concept](../../../frontend/screenshots/story-imaging.png) |
| 06 · Language | Switch all three explanations between English and Telugu. Labels, values and units remain stable. | [Telugu](../../../frontend/screenshots/story-telugu.png) |
| 07 · Schedule | The two slips feed four selectable verified example times. The fifth entry stays on hold. | [Clock](../../../frontend/screenshots/story-timeline.png) |
| 08 · Reminder | Ravi sees a 13:00 example on the veranda. Acknowledge, postpone and replay change the local message. | [Reminder](../../../frontend/screenshots/story-reminder.png) |
| 09 · Agents | The central Orchestrator coordinates Report Analysis, Prescription, Safety & Validation, Regional Language and Medication Schedule. The safety selection highlights professional review. | [Network](../../../frontend/screenshots/story-agents.png) |
| 10 · Channels | Web, WhatsApp and AI phone mockups repeat one question and answer from R-01. A decorative waveform identifies the call. | [Phone](../../../frontend/screenshots/story-phone.png) |
| 11 · Support | Grant and revoke the daughter’s schedule access. The report stays private. A clinician review request remains visible. | [Care circle](../../../frontend/screenshots/story-care.png) |
| 12 · Resolution | Ravi and his daughter look at the phone together. The demo chooser, schedule and footer links let visitors revisit key steps. | [Closing](../../../frontend/screenshots/story-closing.png) |

## Motion inventory

The [motion system](../MOTION_SYSTEM.md) specifies playback and fallback behavior. The implementation uses native scroll, CSS sticky positioning and scoped [GSAP matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia/) contexts with [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/). The contexts revert on teardown. There is no scroll interception.

1. The opening art scales slightly and travels 4% on scroll. Opposing slips enter with staggered offsets, the sheet rotates from 5 to −3 degrees, terms highlight, the slips exit, the sheet straightens and the background turns sage.
2. The report remains real DOM text on a sticky rail. Six progress ranges move from original to field identification, organized rows, definitions, source checking and a linked explanation. Buttons provide direct access. The selected diagram region and translation change independently.
3. The two prescription slips enter at opposing angles. Time rows arrive in order. The clock moves one row per selection. The phone rises into view and the reminder announces the local response.
4. The hub and five branches activate across six ranges. Focus, click, touch and deliberate mouse movement select a node. Passing under a stationary pointer no longer changes the selection.
5. The channel panel enters from the side and switches through three views. The permission panel rises and the closing family illustration settles from 1.09 scale.

Only viewports at least 960 × 720 with motion allowed use the long tracks. Other layouts start with the explained report, keep all times printed and use direct controls. React updates on stage changes. The sticky offset accounts for the 76px desktop header.

## Sources, packages and rights

The [live Ondea reference](https://ondea-longevity-clinic-v12.21st.app/) informed the pacing of progressive reveals and clock motion. The [21st.dev scroll examples](https://21st.dev/community/components/explore/scroll-animation-component), [timeline examples](https://21st.dev/community/components/explore/timeline-react-component) and [Aceternity timeline listing](https://mcp.21st.dev/%40manuarora700/components/timeline) were design references. **21st.dev components adopted — zero.** The scroll logic, diagram, hub, brand SVG and layouts were authored locally. No commercial template, source or artwork was purchased or copied.

The [component registry](../COMPONENT_REGISTRY.md) records creators, URLs, adaptations and terms. New direct dependencies are pinned in the manifest and lockfile.

| Package | Version | Terms |
| --- | --- | --- |
| gsap including ScrollTrigger | 3.15.1 | [GSAP Standard License](https://gsap.com/standard-license/) |
| @fontsource-variable/dm-sans | 6.0.1 | [DM Sans](https://fontsource.org/fonts/dm-sans) · OFL-1.1 |
| @fontsource-variable/newsreader | 6.0.2 | [Newsreader](https://fontsource.org/fonts/newsreader) · OFL-1.1 |
| @fontsource/noto-sans-telugu | 6.0.0 | [Noto Sans Telugu](https://fontsource.org/fonts/noto-sans-telugu) · OFL-1.1 |

Fonts are self-hosted. The existing Lucide package and fonts have [local notices](../../../frontend/public/story/NOTICES.txt). The M01 primitive attribution follow-up is still open.

## Verification

Run the following from the nested `frontend/` directory. The final rerun used Windows, Chrome, Vite 8.4.6 and Vitest 5.1.2.

| Command | Result |
| --- | --- |
| `npm.cmd run lint` | Passed |
| `npm.cmd run typecheck` | Passed |
| `npm.cmd run format:check` | Passed |
| `npm.cmd run test` | 9 passed in 3 files, including 5 story tests |
| `npm.cmd run build` | Passed, production bundle generated |
| `npm.cmd run test:e2e` | 18 passed in 24.9s across two Chrome profiles, exit 0 |

The browser suite exercised all 12 sections, navigation, demo dialog and focus return, mobile menu, English and Telugu, source lookup, reminders, agent selection, channels, reduced motion, full scroll and overflow. No page or console errors were caught during traversal. The terminal printed a color environment warning. Playwright can reuse the running development server.

Both full landing axe scans returned zero violations. The foundation scans passed their critical and serious checks. During development the report contrast, sticky offset and fading controls were corrected. The page includes a skip link, keyboard-operable controls, labeled selections, text alternatives and live feedback. Automated scans cover the tested states only. A full WCAG 2.2 AA assessment and assistive technology review remain open.

From the framework directory, `python scripts/validate_project.py` passed the scaffold check for 12 skills and 7 rules. `python scripts/check_api_contract.py` passed the draft document sanity check. Neither script exercises a live API.

### Responsive evidence

All five tested widths passed numeric overflow assertions after fonts loaded. The browser profiles use 1280 × 800 and 390 × 844. The width sweep uses a height of 840. The separate production screenshot set is in `frontend/screenshots/` with 11 intermediate and closing captures linked above and the following five opening views.

| Viewport | Screenshot |
| --- | --- |
| 1440 × 900 | [Desktop](../../../frontend/screenshots/story-desktop.png) |
| 1280 × 720 | [Laptop](../../../frontend/screenshots/story-laptop.png) |
| 768 × 950 | [Tablet](../../../frontend/screenshots/story-768.png) |
| 390 × 844 | [Phone](../../../frontend/screenshots/story-390.png) |
| 320 × 730 | [Small phone](../../../frontend/screenshots/story-320.png) |

### Measured performance

Local headless Chrome loaded the production build with fonts ready. The measurement advanced from top to bottom in 360 equal scroll increments and sampled 361 animation frame intervals per viewport. These figures describe the local machine and browser. They do not establish performance on a physical mid-range phone or a slow network.

| Viewport | Median | 95th percentile | Longest | Over 50 ms |
| --- | --- | --- | --- | --- |
| 1440 × 900 | 7.0 ms | 7.2 ms | 20.9 ms | 0 |
| 390 × 844 | 6.9 ms | 7.1 ms | 7.2 ms | 0 |

The desktop run observed six report stages, four time slots, six agents and three channels. The compact run kept one stable selection per control until interaction. Vite reported 495.33 kB JS (166.50 kB gzip) and 39.47 kB CSS (10.15 kB gzip). The opening WebP gets high fetch priority. The two later illustrations load lazily. No frame sequences or continuously running canvas loops are used.

## Healthcare safety and scope

The fictional R-01 record holds hemoglobin 14.0 g/dL, hematocrit 42 % and platelets 240 × 10³/µL. One data module supplies the original numbers, language view and channel example. General definitions were checked against the [MedlinePlus CBC guide](https://medlineplus.gov/lab-tests/complete-blood-count-cbc/). The demo gives no individual diagnosis or normality judgment. The Telugu explanations require qualified language and clinical review.

The time filter requires both a verified flag and a known time. Example E has neither and stays off the schedule until professional clarification. Acknowledgment records no dose. Postponement sends no notification. The team diagram illustrates a proposed workflow. Imaging illustrates how a written note could be explained after validation. It performs no scan interpretation.

The UI uses local synthetic data. Upload, saving, permissions, clinician review, consent checks, identity verification, calls, messaging and AI coordination are simulations. No records are persisted, no patient data is collected and no live integrations were added. The footer directs urgent concerns to local emergency services and reserves clinical decisions for qualified professionals.

## Files changed

Paths below start in the nested framework directory.

- Added in `frontend/src/features/landing/` — `LandingPage.tsx`, `Report.tsx`, `Reading.tsx`, `Medication.tsx`, `Network.tsx`, `data.ts`, `motion.ts`, `story.css`, `report.css`, `scenes.css` and `story.test.tsx`.
- Added in `frontend/` — `.gitignore`, `e2e/story.spec.ts`, the 16 linked screenshots and `public/story/` with three WebP files and `NOTICES.txt`.
- Updated in `frontend/` — `src/app/router.tsx`, `src/pages/home-page.tsx`, `index.html`, `package.json`, `package-lock.json`, `playwright.config.ts`, `e2e/foundation.spec.ts` and `e2e/accessibility.spec.ts`.
- Added in `docs/frontend/` — `LANDING_PAGE_STORYBOARD.md`, `MOTION_SYSTEM.md` and `reports/CINEMATIC_LANDING_PAGE_REPORT.md`. Updated `COMPONENT_REGISTRY.md` and `DEVELOPMENT_STATE.md`.

## Handoff

No blocker remains for local demo review. Before broader use, arrange clinical and native Telugu review, observe older readers using the comparison and consent controls, test screen readers and zoom, then profile a physical Android phone and iOS Safari. Review the initial JS cost on a throttled connection before deciding whether to split the motion code.

**Recommended next milestone** — Javali reviews the landing page, then M02 can formalize the approved typography, tokens, illustration direction, controls and motion patterns. M01 remains the last closed milestone. The draft API contract, production localization and real consent model are outside this delivery.

## Illustration provenance

The built-in image generation tool created three original fictional illustrations. The first image served as the visual reference for the other two. Chrome encoded the local WebP versions. The generation prompts follow.

### report.webp · 274,808 bytes

> Use case: illustration-story. Wide 16:9 panoramic edge-to-edge hand painted editorial watercolor and colored pencil illustration, for the background of a premium Indian healthcare website. Artwork ONLY. Absolutely no typography, UI, logo, lettering or watermark. Asymmetric composition is essential: leftmost 45 percent of the entire canvas is completely empty unpainted warm ivory paper #fbf8ee, softly blending to the scene with irregular dry brush edges in the middle, reserved for future typesetting. On the RIGHT half a LARGE beautifully rendered elderly South Indian man Ravi, warm brown skin, silver swept back wavy hair, neat full white moustache, thin rounded dark reading glasses, wearing a pale sage teal linen kurta with rolled sleeves. He sits at his wooden dining table, head tilted downward, eyebrows slightly furrowed, pensively studying several off-white lab report papers held in his hands, delicate pale teal ruled lines on papers, NO legible writing. Three-quarter portrait facing LEFT. His face centered at x=73%, y=35%, top of hair at y=16%, hands and papers at x=62% y=66%. Realistic proportions, expressive gentle nuanced features, fine etched pen details and richly modeled shadows, sophisticated literary illustration. Sunlight pours through a wood framed window behind him at right with softly painted green leaves, distant warm Indian tiled roofs, muted golden cream curtains, hints of a homely interior, framed photo. Lower foreground at right includes scattered papers and small amber pill bottle, and a ceramic teal tea cup, lush dark green houseplant at far right edge. Lower left stays completely empty. Highly crafted luminous gouache washes with visible grain, warm honey gold and soft turquoise shadows, rich dark viridian accents. Painterly detail on face and hands, softly atmospheric background. No hard panel edges, no borders, no photorealism, no cartoon.

### veranda.webp · 533,072 bytes

> Illustration-story. Second scene in the same illustrated book. Keep this exact fictional character Ravi, silver hair, brown skin, moustache, glasses and sage kurta, same watercolor gouache style and palette. Square composition, filled edge to edge. He is outside on his plant-filled sunny veranda in a cane chair, relaxed and smiling gently, checking his dark smartphone, screen facing him. Mid shot with phone clearly visible in his hand. Afternoon light, tea and neatly folded newspaper. No writing, no UI, no watermark.

### family.webp · 289,742 bytes

> Illustration-story. Final scene of the same story. Use the identical elderly Indian man, Ravi, glasses, hair, silver moustache and sage kurta and the same detailed watercolor illustration style. Wide 16:9. On the RIGHT HALF Ravi now smiles, relaxed and confident as he shares his neatly filed teal folder and phone with his affectionate adult Indian daughter in a warm marigold sari leaning beside him, at home by the window at golden hour. Faces close, both looking at phone. Keep both people entirely in right half. LEFT 45 percent completely empty warm ivory paper fading into the detailed scene organically, just as reference. No writing, no UI, no watermark.
