# MediMitra AI — GitHub & Antigravity Starter Framework

A modular, integration-first starter framework for the MediMitra AI hackathon project.

## Team ownership

| Member | Module | Primary responsibility |
|---|---|---|
| Javali | `frontend/` | React UI and frontend integration |
| Naresh | `backend/` | FastAPI, PostgreSQL, authentication, central APIs |
| Donny | `ai-engine/` | AI orchestration, multilingual processing, safety |
| Ruchitha | `communication/` | Telephony, speech, WhatsApp integrations |

> Names identify project ownership, not GitHub usernames or access permissions.

## Architecture

```mermaid
flowchart TB
  U[Patients / Caregivers / Professionals]
  WEB[React Frontend]
  VOICE[Voice / Speech Adapter]
  WA[WhatsApp Adapter]
  API[Central FastAPI Backend]
  DB[(PostgreSQL)]
  AI[Independent AI Engine]
  LLM[Approved LLM Provider]
  TEL[Telephony / STT / TTS Providers]
  META[WhatsApp Cloud API]

  U --> WEB
  U --> VOICE
  U --> WA
  WEB <--> API
  VOICE <--> API
  WA <--> API
  API <--> DB
  API <--> AI
  AI <--> LLM
  VOICE <--> TEL
  WA <--> META
```

The backend is the application coordination and data-access boundary. The frontend, AI service and communication adapters must not connect directly to PostgreSQL.

## Repository layout

- `AGENTS.md`: repository-wide agent instructions.
- `GEMINI.md`: short Gemini/Antigravity entry point.
- `.agents/rules/`: scoped development rules.
- `.agents/skills/`: reusable task skills.
- `.agents/workflows/`: human-readable project procedures; these are not assumed to be automatically executable by every agent.
- `docs/`: architecture, API contracts, memory, decisions, tasks and security documentation.
- `frontend/`, `backend/`, `ai-engine/`, `communication/`: module workspaces.
- `tests/`: shared integration and contract-test locations.
- `scripts/`: local validation helpers.
- `.github/`: pull request and CI templates.

## Getting started

1. Create or open the GitHub repository.
2. Copy this framework into the repository root.
3. Review `AGENTS.md`, `docs/architecture/system-architecture.md` and `docs/project-management/TEAM_RESPONSIBILITIES.md`.
4. Replace draft API decisions with approved contracts in `docs/api/API_CONTRACT.md`.
5. Assign module owners and GitHub permissions.
6. Each teammate should open Antigravity at the repository root so repository instructions can be discovered.
7. Before implementing a feature, use `.agents/skills/project-onboarding/SKILL.md`.
8. Run the repository checks:

   ```bash
   python scripts/validate_project.py
   python scripts/check_api_contract.py
   ```

## Important setup notes

- This package is a framework and scaffold, not a completed healthcare application.
- Module source directories contain starter READMEs and `.gitkeep` files.
- Provider selection, credentials, deployment targets and exact API schemas require team approval.
- Never commit `.env` files, API keys, patient data, call recordings or real medical records.
- Do not claim a feature is working until it has been tested in the target environment.

## Suggested first milestone

Naresh publishes the first reviewed API contract and OpenAPI specification. Javali, Donny and Ruchitha then implement against that contract. The initial API contract in this package is explicitly marked as a draft.
