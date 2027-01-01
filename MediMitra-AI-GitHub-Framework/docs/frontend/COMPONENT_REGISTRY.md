# Frontend Component Registry

Purpose: provenance and acceptance record for externally sourced or adapted UI components.

## Acceptance rules

Every component must be Vite-compatible, source-editable, keyboard accessible, responsive and free of unclear licensing. Reject unsupported Next.js APIs, unapproved paid dependencies, unnecessary animation libraries and hardcoded themes that conflict with MediMitra. Motion requires reduced-motion behavior.

## M01 components

| Name | Source URL | Author | License | Revision | Local path | Dependencies | Modifications | Accessibility evidence | Test status |
|---|---|---|---|---|---|---|---|---|---|
| Button | [shadcn/ui](https://ui.shadcn.com/docs/components/button) | shadcn/ui community | Review required before external attribution is finalized | Current local implementation | `frontend/src/components/ui/button.tsx` | `class-variance-authority`, `clsx`, `tailwind-merge` | Tailwind v4 classes and teal focus treatment | Native button, focus ring, disabled state | Rendered in Vitest and browser smoke target |
| Card | [shadcn/ui](https://ui.shadcn.com/docs/components/card) | shadcn/ui community | Review required before external attribution is finalized | Current local implementation | `frontend/src/components/ui/card.tsx` | `clsx`, `tailwind-merge` | Minimal local composition | Semantic headings supplied by caller | Rendered in foundation screen |
| Input | [shadcn/ui](https://ui.shadcn.com/docs/components/input) | shadcn/ui community | Review required before external attribution is finalized | Current local implementation | `frontend/src/components/ui/input.tsx` | `clsx`, `tailwind-merge` | Minimal local composition | Native input and visible focus ring | Used in Module 2 browser validation and keyboard tests |

These are local, minimal, shadcn-compatible primitives. No 21st.dev component or MCP runtime was installed in M01. Before shipping externally sourced code, confirm the component's current license and record the exact source revision.

## Landing page · 29 December 2026

All story components are original local React, CSS and SVG in `frontend/src/features/landing/`. The M01 Button is reused for the reminder. Its original registry status remains unchanged. No paid template, 21st.dev component, remote registry code or new UI kit was imported. The diagram and beam paths are local SVG. The illustration prompts and screenshot evidence are in the [implementation report](reports/CINEMATIC_LANDING_PAGE_REPORT.md).

| Source and creator | Installed version and declared terms | Use and adaptation |
| --- | --- | --- |
| [GSAP by GreenSock](https://gsap.com/) | 3.15.1 · [Standard license](https://gsap.com/standard-license/) | Unmodified runtime and bundled ScrollTrigger in motion.ts. Local timelines, native scrolling, media cleanup via GSAP contexts. |
| [DM Sans](https://fontsource.org/fonts/dm-sans) and [Newsreader](https://fontsource.org/fonts/newsreader) project authors | Fontsource Variable 6.0.1 and 6.0.2 · OFL-1.1 | Local sans and editorial type, unchanged. |
| [Noto project](https://fontsource.org/fonts/noto-sans-telugu) | Fontsource 6.0.0 · OFL-1.1 | Telugu regular, unchanged. Inspected in Chrome. |
| [Lucide contributors](https://lucide.dev) | Existing lucide-react 1.96.0 · ISC per package | Icons paired with text or named controls, unchanged. |

Font and icon notices ship in [NOTICES.txt](../../frontend/public/story/NOTICES.txt). Desktop and mobile Playwright scans cover the composed story, with independent controls for all scroll-driven data. Upstream package terms remain applicable.

## Landing page refinement

The original report, schedule, reminder, document selector and range marker use local React state, CSS, Lucide and the existing Button. No new dependencies, paid templates or imported 21st.dev components. See [Documents.tsx](../../frontend/src/features/landing/Documents.tsx), [Report.tsx](../../frontend/src/features/landing/Report.tsx) and [Medication.tsx](../../frontend/src/features/landing/Medication.tsx).

| Generated visual | Local WebP | Provenance |
| --- | --- | --- |
| Ravi with papers | [ravi-home.webp](../../frontend/public/story/ravi-home.webp) | Original fictional identity created with the built-in OpenAI image generator |
| Ravi with phone | [ravi-phone.webp](../../frontend/public/story/ravi-phone.webp) | Generated with the first image as identity and setting reference |
| Ravi with daughter | [ravi-family.webp](../../frontend/public/story/ravi-family.webp) | Same generated reference and setting |

The three assets are synthetic editorial images. No third-party photograph, identifiable patient input, separate stock license or Creative Commons claim. Use is subject to the applicable OpenAI account terms. The original watercolors are preserved for historical evidence. The [refinement report](reports/COMPLETE_LANDING_PAGE_REFINEMENT_REPORT.md) records exact prompts and checks.

## Introduction and comparison revision

The [after portrait](../../frontend/public/story/ravi-black-phone.webp) is a local edit of [Ravi with papers](../../frontend/public/story/ravi-home.webp) made using OpenAI image generation. It preserves the original orientation and shows only the black case. The reminder scene continues to use its original phone portrait. The [introduction](../../frontend/public/videos/medimitra-introduction.mp4) uses these two aligned stills, the existing brand mark and fonts, and original motion graphics with synthetic data. No external footage, audio or new runtime packages. The shared native HTML language picker uses eight [typed demo resources](../../frontend/src/features/landing/locales). The final dialog adds CSS lighting behind the local video. See the [revision report](reports/LANDING_VIDEO_LANGUAGE_COMPARISON_REFINEMENT.md) and [approved landing page checkpoint](reports/FINAL_LANDING_PAGE_REFINEMENT_REPORT.md).

## Module 2 account components

Codex implemented these local components for Javali using the existing project dependencies. This revision builds on `b3c479d` without importing external component source or adding media. Existing license and attribution notes still apply.

| Component | Source under frontend/src | Reuse and behavior |
|---|---|---|
| Brand | `components/brand.tsx` | Extracted the landing page mark and wordmark with a configurable home link and accessible label. |
| AuthEntry | `pages/auth-entry.tsx` | React Router outlet, eight-language selector, heading focus, short transition and existing family portrait. |
| AccountForm and AccountField | `features/auth/AccountForms.tsx` | Input, Button, Lucide, labelled visibility toggles, linked errors and busy states for three forms. |
| Onboarding, Progress, RoleSelection, Consent and Welcome | `features/auth/Onboarding.tsx` | Native role and permission controls, step indication, review and exit links, future dashboard entry. |

See the [Module 2 report](reports/MODULE_02_AUTHENTICATION_ONBOARDING_REPORT.md) for accessibility and test evidence.

## Module 2 multilingual enhancement

The local `src/i18n/LanguageSelector.tsx` uses the existing native select and language catalog for the account layout and report viewer. The preference store persists only the language code. Account resources live in `src/features/auth/locales/`. No external i18n code, dependency or font was added. The existing Noto Sans Telugu and system Indic fallbacks remain in use. See [coverage, browser and translation review evidence](reports/MODULE_02_MULTILINGUAL_ENHANCEMENT_REPORT.md).

## Module 3 patient dashboard

The local `src/features/dashboard/` components reuse Brand, Card, Button, Lucide, the shared native LanguageSelector, semantic story tokens and existing licensed local fonts. DashboardLayout owns the sidebar, header and native modal navigation. DashboardHome and DashboardSections render typed synthetic summaries and states. DashboardPage sequences the mock journey and labels future destinations as previews. The existing fictional medication instruction fixtures are reused. No external component source, new dependency, font or media download was added.

See [Module 3 test and screenshot evidence](reports/MODULE_03_PATIENT_DASHBOARD_REPORT.md). The initial visual review identified inherited story typography, and the initial axe run identified decorative-label, landmark and alert-heading issues. Scoped dashboard styles and semantic corrections resolved them. Native-speaker, medical, privacy, physical-device and assistive-technology review remains pending.
