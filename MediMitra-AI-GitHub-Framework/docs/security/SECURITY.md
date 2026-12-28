# Security, Privacy and Safety Baseline

This document is an engineering baseline, not a legal compliance certification.

## Secrets
- Use environment variables or a secret manager.
- Commit only `.env.example` with placeholders.
- Rotate credentials if exposed.
- Restrict provider keys to required scopes.

## Access control
- Enforce authorization server-side.
- Verify patient/caregiver relationship and consent for each access.
- Apply least privilege to service accounts.
- Separate development, test and production credentials.

## Data handling
- Use synthetic test data.
- Minimize collection and retention.
- Redact sensitive logs.
- Define consent, recording and deletion behavior.
- Protect backups and exports.

## Application security
- Validate inputs and webhook authenticity.
- Use secure transport in deployed environments.
- Review dependencies.
- Protect against injection and insecure object access.
- Rate-limit public and expensive endpoints where appropriate.

## Medical safety
- Do not present AI output as diagnosis.
- Do not prescribe or alter medication.
- Define escalation ownership and actual provider confirmation semantics.
- Do not claim emergency services have been contacted unless confirmed.

## Incident response
Document who to notify, credential rotation, evidence preservation and user-impact assessment before production use.
