---
trigger: glob
globs: "ai-engine/**/*.{py,md,json,yaml,yml}"
description: AI orchestration, model output validation, multilingual handling and healthcare safety.
---

# AI Engine Rules

- Keep agent responsibilities explicit and testable.
- Treat model output as untrusted until validated against a schema and safety policy.
- Use typed input/output contracts and version them.
- Do not expose hidden reasoning or private chain-of-thought; provide concise user-facing rationale where appropriate.
- Do not claim diagnostic certainty.
- Do not prescribe, initiate, stop or change medication or dosage.
- Ensure potentially urgent warning signs receive prompt safety guidance.
- Never allow a low-confidence model answer to suppress an emergency escalation rule.
- Keep language and channel metadata explicit.
- Do not fabricate sources, medical facts or confidence scores.
- Evaluate with representative multilingual, mixed-language, ambiguous and adversarial test cases.
- Log operational metadata without unnecessary sensitive content.
