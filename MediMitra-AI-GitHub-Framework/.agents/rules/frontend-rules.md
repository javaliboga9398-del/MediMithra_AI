---
trigger: glob
globs: "frontend/**/*.{ts,tsx,js,jsx,css}"
description: React frontend rules for component design, accessibility, API calls and privacy.
---

# Frontend Rules

- Use the existing frontend framework and conventions; inspect package files first.
- Keep network calls in a service/API layer, not scattered through presentation components.
- Use typed request/response models and the approved API contract.
- Never connect directly to PostgreSQL or expose service credentials.
- Use environment variables for public configuration; never put secrets in browser bundles.
- Implement loading, error, empty and success states.
- Make critical controls keyboard accessible and usable on small screens.
- Use clear language, readable typography and appropriately large controls for older users.
- Do not present AI output as a confirmed diagnosis.
- Avoid logging sensitive patient content in browser console or analytics.
- Add or update tests for meaningful behavior changes.
