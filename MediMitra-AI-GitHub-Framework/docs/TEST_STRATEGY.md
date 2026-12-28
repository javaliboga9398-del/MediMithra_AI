# Test Strategy

## Frontend
- Component and interaction tests.
- API service tests with mocked boundaries.
- Accessibility and responsive checks.
- Error/loading/empty-state checks.

## Backend
- Unit tests for services.
- API tests for validation and authorization.
- Database integration tests using isolated test databases.
- Migration tests.
- Webhook signature and idempotency tests.

## AI engine
- Schema validation tests.
- Prompt/model regression suite.
- Multilingual and code-switching cases.
- Ambiguous, adversarial and malformed inputs.
- Safety and refusal cases.
- Latency/cost tracking.

## Communication
- Provider sandbox tests.
- STT/TTS quality tests for target languages.
- Webhook authenticity and duplicate-event tests.
- Delivery-status and retry tests.
- Consent and opt-out tests.

## End-to-end
- Web -> backend -> AI -> web.
- Voice -> STT -> backend/AI -> TTS -> caller.
- WhatsApp -> webhook -> backend/AI -> send -> delivery status.

Use synthetic data. Record exact commands, environment and results. A passing mock test does not prove a live provider integration works.
