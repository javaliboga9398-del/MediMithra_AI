---
name: code-review
description: >
  Review diffs for correctness, security, safety, maintainability and contract compatibility.
---


# Code Review

Review the actual diff, not just the author's summary.

Check:
- Correctness and edge cases.
- Architecture and module ownership.
- API and schema compatibility.
- Authentication and authorization.
- Privacy, secrets and logging.
- Input validation and error handling.
- Medical-safety boundaries.
- Test quality and regression risks.
- Dependency and migration impact.

Classify findings as Critical, High, Medium or Low. For each finding, provide file/line, evidence, impact and remediation. Do not modify code unless explicitly asked. Do not approve based on unrun tests.

