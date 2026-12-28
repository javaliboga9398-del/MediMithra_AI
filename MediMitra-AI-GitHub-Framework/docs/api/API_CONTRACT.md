# MediMitra AI — API Contract (Draft)

Status: DRAFT — Naresh and affected module owners must review and approve before implementation.
Version: v1
Base path: `/api/v1`

Do not treat these proposed paths as existing endpoints until they appear in the backend OpenAPI document.

## Contract principles
- JSON over HTTPS in deployed environments.
- Explicit request and response schemas.
- Server-side authentication and resource authorization.
- Stable identifiers for users, conversations and events.
- Explicit language and channel codes.
- Consistent error structure.
- Idempotency for provider webhooks and retryable actions.

## Proposed route groups

| Capability | Proposed route group | Owner |
|---|---|---|
| Authentication | `/auth/*` | Naresh |
| Patient profiles | `/patients/*` | Naresh |
| Medical records | `/medical-records/*` | Naresh |
| Medications/reminders | `/medications/*` | Naresh |
| Appointments | `/appointments/*` | Naresh |
| AI conversations | `/ai/*` | Naresh + Donny |
| Voice events | `/voice/*` | Naresh + Ruchitha |
| WhatsApp webhook | `/whatsapp/webhook` | Naresh + Ruchitha |
| Interaction history | `/interactions/*` | Naresh |

## Draft AI request

```json
{
  "schema_version": "1.0",
  "conversation_id": "example-conversation-id",
  "message": "Example user message",
  "preferred_language": "te",
  "channel": "web",
  "context_reference": null
}
```

`context_reference` must refer to authorized backend-held context; do not accept arbitrary patient records supplied by an untrusted client.

## Draft AI response

```json
{
  "schema_version": "1.0",
  "conversation_id": "example-conversation-id",
  "response_text": "Example response text",
  "response_language": "te",
  "intent": "general_health_information",
  "urgency": "normal",
  "requires_escalation": false,
  "follow_up_questions": [],
  "limitations": ["Not a medical diagnosis"]
}
```

These are examples, not finalized schemas. Define allowed enum values, validation constraints, provenance, timestamps and escalation semantics before implementation.

## Draft error format

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "The request could not be processed.",
    "request_id": "example-request-id"
  }
}
```

Do not expose stack traces, credentials or sensitive patient data in errors.

## Contract approval checklist
- [ ] Authentication method agreed
- [ ] Role and patient authorization model agreed
- [ ] Exact paths and methods approved
- [ ] Request/response schemas approved
- [ ] Language code list approved
- [ ] Urgency/escalation semantics approved
- [ ] Retry and idempotency behavior approved
- [ ] OpenAPI generated and reviewed
- [ ] Contract tests added
