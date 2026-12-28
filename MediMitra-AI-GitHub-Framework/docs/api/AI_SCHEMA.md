# AI Service Schema — Draft

Status: DRAFT. Donny and Naresh must approve the actual Pydantic/JSON Schema definitions.

## Request fields to settle
- schema version
- request/correlation ID
- conversation ID
- message text or supported media reference
- preferred response language
- detected language (optional/untrusted hint)
- channel (`web`, `voice`, `whatsapp`)
- authorized context reference
- consent/context scope where applicable

## Response fields to settle
- schema version
- request and conversation IDs
- response text
- response language
- intent/category
- urgency enum
- escalation recommendation and reason code
- follow-up questions
- limitations/disclaimer
- validated structured facts, if any

## Safety
- Do not include hidden chain-of-thought.
- Do not output diagnosis as certainty.
- Do not prescribe or change medication/dose.
- Validate every model response.
- Keep urgent deterministic safety handling outside reliance on free-form model text alone.
- Define what each urgency/escalation value means operationally.
