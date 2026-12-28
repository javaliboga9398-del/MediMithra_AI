# AI Engine Architecture

Proposed components:
- Input normalization and language metadata.
- Orchestrator.
- Medical-information workflow.
- Medication-information workflow with strict limitations.
- Urgency/safety checks.
- Response generation.
- Output schema validation and safety filtering.
- Evaluation harness.

Do not assume that a multi-agent design is automatically more accurate. Begin with the simplest testable workflow; add specialized agents only when they improve measured quality or maintainability.

Safety principles:
- No definitive diagnosis.
- No prescribing or dosage modification.
- Urgent warning handling must not be blocked by lengthy model calls.
- Validate generated output.
- Provide understandable uncertainty and professional-care guidance.
- Do not expose hidden reasoning.
