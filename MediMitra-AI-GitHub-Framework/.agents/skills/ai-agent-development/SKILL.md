---
name: ai-agent-development
description: >
  Build testable AI components with explicit schemas and safety boundaries.
---


# AI Agent Development

1. Read AI architecture, AI schema and medical-safety rules.
2. Define each agent's purpose, allowed inputs, outputs and failure behavior.
3. Prefer deterministic validation and rules for safety-critical boundaries.
4. Treat LLM responses as untrusted; parse and validate structured output.
5. Keep prompts, model settings and provider configuration versioned.
6. Do not expose chain-of-thought.
7. Add tests for malformed output, refusal, ambiguity, low confidence and adversarial input.
8. Evaluate latency, cost and quality on a documented test set.
9. Never invent clinical evidence or claim clinical validation.
10. Document known limitations.

