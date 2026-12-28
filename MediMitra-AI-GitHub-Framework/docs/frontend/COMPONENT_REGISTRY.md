# Frontend Component Registry

Purpose: provenance and acceptance record for externally sourced or adapted UI components.

## Acceptance rules

Every component must be Vite-compatible, source-editable, keyboard accessible, responsive and free of unclear licensing. Reject unsupported Next.js APIs, unapproved paid dependencies, unnecessary animation libraries and hardcoded themes that conflict with MediMitra. Motion requires reduced-motion behavior.

## M01 components

| Name | Source URL | Author | License | Revision | Local path | Dependencies | Modifications | Accessibility evidence | Test status |
|---|---|---|---|---|---|---|---|---|---|
| Button | [shadcn/ui](https://ui.shadcn.com/docs/components/button) | shadcn/ui community | Review required before external attribution is finalized | Current local implementation | `frontend/src/components/ui/button.tsx` | `class-variance-authority`, `clsx`, `tailwind-merge` | Tailwind v4 classes and teal focus treatment | Native button, focus ring, disabled state | Rendered in Vitest and browser smoke target |
| Card | [shadcn/ui](https://ui.shadcn.com/docs/components/card) | shadcn/ui community | Review required before external attribution is finalized | Current local implementation | `frontend/src/components/ui/card.tsx` | `clsx`, `tailwind-merge` | Minimal local composition | Semantic headings supplied by caller | Rendered in foundation screen |
| Input | [shadcn/ui](https://ui.shadcn.com/docs/components/input) | shadcn/ui community | Review required before external attribution is finalized | Current local implementation | `frontend/src/components/ui/input.tsx` | `clsx`, `tailwind-merge` | Minimal local composition | Native input and visible focus ring | Foundation primitive smoke coverage pending |

These are local, minimal, shadcn-compatible primitives. No 21st.dev component or MCP runtime was installed in M01. Before shipping externally sourced code, confirm the component's current license and record the exact source revision.
