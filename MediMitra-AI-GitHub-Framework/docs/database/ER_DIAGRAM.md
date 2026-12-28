# Conceptual ER Diagram

This is a starting point, not an approved database schema.

```mermaid
erDiagram
  USERS ||--o| PATIENT_PROFILES : has
  USERS ||--o{ CONVERSATIONS : starts
  CONVERSATIONS ||--o{ MESSAGES : contains
  PATIENT_PROFILES ||--o{ MEDICAL_RECORDS : has
  PATIENT_PROFILES ||--o{ MEDICATIONS : has
  PATIENT_PROFILES ||--o{ APPOINTMENTS : books
  PATIENT_PROFILES ||--o{ CONSENT_RECORDS : grants
  USERS ||--o{ CAREGIVER_RELATIONSHIPS : participates
  CONVERSATIONS ||--o| VOICE_CALLS : may_have
  CONVERSATIONS ||--o{ WHATSAPP_MESSAGES : may_have
```

Naresh must refine relationships, cardinalities, ownership, keys, retention and access constraints before creating migrations.
