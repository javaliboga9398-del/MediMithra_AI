# System Architecture

## Architectural style
Proposed modular architecture with a central FastAPI application, PostgreSQL persistence, a separately testable AI engine and communication adapters.

This is a design baseline, not proof that services have been implemented or deployed.

## Logical components

1. Frontend (`frontend/`): React user interface. Calls backend APIs only.
2. Backend (`backend/`): authentication, authorization, business workflows, persistence and integration orchestration.
3. Database: PostgreSQL, accessed only through backend services.
4. AI engine (`ai-engine/`): language handling, AI orchestration, safety validation and structured responses.
5. Communication (`communication/`): telephony, speech and WhatsApp provider adapters.

## Main flows

### Web
Patient -> React -> FastAPI -> AI service (if needed) -> FastAPI -> React.

### Voice
Caller -> telephony provider -> communication adapter/STT -> backend/AI contract -> response validation -> TTS/provider -> caller.

### WhatsApp
User -> WhatsApp platform webhook -> communication/backend adapter -> shared AI contract -> backend/provider send API -> user.

## Trust boundaries
- Browser is untrusted.
- Provider webhooks are untrusted until verified.
- LLM output is untrusted until parsed and validated.
- Patient data requires server-side authorization.
- Service-to-service calls require authenticated identity and least privilege.

## Deployment shape
For a hackathon, begin with a simple deployment topology. Do not introduce Kubernetes or distributed infrastructure unless there is a demonstrated need. Services may be deployed separately when provider callbacks, scaling or runtime requirements justify it.
