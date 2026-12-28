# Communication Architecture

## Voice
Provider webhook/stream -> signature/authentication -> call/session state -> STT -> normalized AI request -> validated response -> TTS -> provider playback.

Verify provider support, local number requirements, regional language quality, pricing and latency before selection.

## WhatsApp
Meta webhook -> verification and event validation -> idempotency -> normalized AI request -> response policy/template check -> send API -> delivery-status event.

Respect opt-in, opt-out, template and messaging-window rules.

## Shared requirements
- Use the shared AI schema.
- Keep provider credentials server-side.
- Record provider IDs and confirmed status.
- Define consent and retention before recording/storing content.
- Handle retries and duplicate events safely.
