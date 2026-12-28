# MediMitra AI — Project Memory

Last reviewed: YYYY-MM-DD
Status: Initial scaffold; implementation status must be verified.

## Purpose
Multilingual healthcare-assistance platform for patients, elderly people, caregivers and healthcare professionals, with planned web, voice and WhatsApp channels.

## Approved team ownership
- Javali: frontend
- Naresh: backend and database
- Donny: AI engine
- Ruchitha: voice, speech and WhatsApp

## Architecture baseline
- React frontend.
- Central FastAPI backend.
- PostgreSQL accessed only by backend services.
- Independently testable AI engine.
- Communication adapters for voice and WhatsApp.
- Shared, versioned API and AI request/response contracts.

## Verified implementation
No application functionality is verified by this scaffold alone. Update this section only after inspecting code and running relevant checks.

| Module | Status | Evidence |
|---|---|---|
| Frontend | NOT_STARTED | Not yet inspected |
| Backend | NOT_STARTED | Not yet inspected |
| AI engine | NOT_STARTED | Not yet inspected |
| Communication | NOT_STARTED | Not yet inspected |
| End-to-end integration | NOT_STARTED | Not yet tested |

## Open questions
- Which LLM provider and model will be used?
- Which telephony provider is available and suitable for India?
- Which STT/TTS providers support the target languages at acceptable quality?
- Is Meta WhatsApp Business Platform access configured?
- Which languages are in the first demonstrable release?
- What are the data retention, consent and emergency escalation policies?
- What deployment environment and budget are available?

## Memory update policy
Record concise, verified facts only. Include date and evidence/reference. Distinguish proposal, assumption, approved decision and implemented/verified state. Never store credentials, patient data or raw conversation transcripts.
