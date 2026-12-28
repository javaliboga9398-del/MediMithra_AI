# Frontend Architecture

Proposed stack: React + Vite. Confirm actual language, styling, routing and state-management dependencies from the repository before implementation.

Suggested separation:
- `pages/`: route-level screens.
- `components/`: reusable UI.
- `layouts/`: shared page layouts.
- `services/`: API clients.
- `hooks/`: reusable hooks.
- `types/`: API and domain types.
- `context/` or approved state solution: shared client state.

Requirements:
- Responsive and accessible UI.
- Clear loading/error/empty states.
- No direct database access.
- No secrets in browser code.
- Do not display AI content as a diagnosis.
- Minimize sensitive data in local storage and logs.
