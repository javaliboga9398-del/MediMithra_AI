---
trigger: glob
globs: "communication/**/*.{py,ts,js,json,yaml,yml}"
description: Telephony, speech, WhatsApp, webhook and channel integration constraints.
---

# Communication Rules

- Use only provider capabilities verified in current provider documentation and sandbox tests.
- Keep provider credentials server-side in environment/secret management.
- Verify webhook signatures/tokens according to provider documentation.
- Handle duplicate webhook delivery idempotently.
- Validate payloads and reject malformed or unexpected events safely.
- Use bounded retries, timeouts and clear failure states.
- Respect consent, opt-in, opt-out and provider messaging policies.
- Obtain appropriate consent before recording calls; define retention and deletion policy.
- Do not claim a call transfer, emergency notification or message delivery succeeded without provider confirmation.
- Normalize channel input to the approved AI request schema.
- Do not implement a separate medical reasoning engine in the communication module.
