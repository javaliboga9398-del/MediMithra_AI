---
trigger: glob
globs: "**/*.{py,ts,tsx,js,jsx,json,yaml,yml,env,md}"
description: Security and privacy rules for the full repository.
---

# Security and Privacy Rules

- Never commit API keys, passwords, tokens, private certificates or production connection strings.
- Never use real patient data in local fixtures, screenshots or demo seed data.
- Apply least privilege and deny access by default.
- Verify authorization server-side; hiding a UI element is not access control.
- Validate and normalize external inputs.
- Protect against injection, insecure direct object references and unsafe file handling.
- Redact sensitive values from logs and error responses.
- Use secure transport in deployed environments.
- Document data collection, purpose, retention and deletion.
- Review dependencies and avoid unmaintained or unnecessary packages.
- Treat webhooks and model outputs as untrusted input.
- Escalate suspected security incidents to a human; do not conceal them.
