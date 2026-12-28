---
name: whatsapp-integration
description: >
  Implement WhatsApp messaging through approved Business Platform interfaces.
---


# WhatsApp Integration

1. Verify current Meta platform setup, template and messaging rules from official documentation.
2. Confirm business account, phone number and webhook configuration with the human owner.
3. Verify webhook challenge/signature as applicable.
4. Validate payloads and deduplicate webhook events.
5. Respect opt-in, opt-out, template and conversation-window rules.
6. Normalize incoming text/media metadata to the shared AI request schema.
7. Send only approved response content.
8. Track provider message IDs and delivery status separately from send requests.
9. Never claim delivery until a delivery status confirms it.
10. Test with sandbox/test recipients and synthetic content.

