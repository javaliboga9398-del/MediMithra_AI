# Database Schema — Initial Proposal

Status: conceptual only; not a migration or approved schema.

Potential entities:
- users
- patient_profiles
- caregiver_relationships
- healthcare_professionals (if required)
- medical_records
- allergies
- medications
- medication_reminders
- appointments
- conversations
- messages
- voice_calls
- whatsapp_messages
- emergency_events
- consent_records
- audit_events

Before implementation, define:
- data owner and access policy for each entity
- primary/foreign keys and tenant/patient boundaries
- retention/deletion rules
- audit requirements
- indexes and constraints
- whether content is stored or only provider references/metadata
- encryption and backup approach

Avoid collecting data that is not necessary for the agreed product scope.
