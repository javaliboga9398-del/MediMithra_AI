---
name: voice-integration
description: >
  Implement provider-backed phone and voice workflows with verified delivery states.
---


# Voice Integration

1. Verify provider support, regional number requirements, pricing and sandbox access from current official documentation.
2. Document call lifecycle and webhook events.
3. Keep credentials server-side.
4. Verify webhook authenticity and deduplicate events.
5. Define consent, recording and retention behavior before recording audio.
6. Use explicit call/session identifiers.
7. Handle silence, interruption, transcription uncertainty, timeout and provider failure.
8. Send normalized text to the shared AI contract.
9. Convert only validated response text to speech.
10. Test with synthetic scenarios and report provider-confirmed outcomes.

